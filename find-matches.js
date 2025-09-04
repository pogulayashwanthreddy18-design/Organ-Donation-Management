const sqlite3 = require('sqlite3').verbose();
const db = new sqlite3.Database('./database/organ_donation.db');
const { sendMatchNotifications } = require('./services/emailService');
const { sendMatchNotificationSMS } = require('./services/smsService');

// Function to calculate match score
function calculateMatchScore(donor, recipient) {
    let score = 0;
    
    // Blood group compatibility (40%)
    if (donor.blood_group === recipient.blood_group) {
        score += 40;
    } else if (
        (donor.blood_group === 'O-' && recipient.blood_group !== 'AB+') ||
        (donor.blood_group === 'O+' && ['O+', 'A+', 'B+', 'AB+'].includes(recipient.blood_group)) ||
        (donor.blood_group === 'A-' && ['A-', 'A+', 'AB-', 'AB+'].includes(recipient.blood_group)) ||
        (donor.blood_group === 'A+' && ['A+', 'AB+'].includes(recipient.blood_group)) ||
        (donor.blood_group === 'B-' && ['B-', 'B+', 'AB-', 'AB+'].includes(recipient.blood_group)) ||
        (donor.blood_group === 'B+' && ['B+', 'AB+'].includes(recipient.blood_group)) ||
        (donor.blood_group === 'AB-' && ['AB-', 'AB+'].includes(recipient.blood_group)) ||
        (donor.blood_group === 'AB+' && recipient.blood_group === 'AB+')
    ) {
        score += 30;
    }
    
    // Age compatibility (20%)
    const ageDiff = Math.abs(donor.age - recipient.age);
    if (ageDiff <= 10) score += 20;
    else if (ageDiff <= 20) score += 15;
    else if (ageDiff <= 30) score += 10;
    else if (ageDiff <= 40) score += 5;
    
    // Urgency level (25%)
    if (recipient.urgency_level === 'critical') score += 25;
    else if (recipient.urgency_level === 'high') score += 20;
    else if (recipient.urgency_level === 'medium') score += 15;
    else score += 10;
    
    // Waiting time (15%) - simplified for this example
    score += 15;
    
    return Math.min(score, 100);
}

// Function to find and create matches
function findAndCreateMatches() {
    console.log('🔍 Finding potential matches...\n');
    
    db.all('SELECT * FROM donors', (err, donors) => {
        if (err) {
            console.error('Error fetching donors:', err);
            return;
        }
        
        db.all('SELECT * FROM recipients', (err, recipients) => {
            if (err) {
                console.error('Error fetching recipients:', err);
                return;
            }
            
            const potentialMatches = [];
            
            // Find all potential matches
            donors.forEach(donor => {
                recipients.forEach(recipient => {
                    if (donor.organ_to_donate === recipient.organ_needed) {
                        const score = calculateMatchScore(donor, recipient);
                        if (score >= 70) { // Only high compatibility matches
                            potentialMatches.push({
                                donor: donor,
                                recipient: recipient,
                                score: score
                            });
                        }
                    }
                });
            });
            
            console.log(`✅ Found ${potentialMatches.length} potential matches with score >= 70%:\n`);
            
            // Sort by score (highest first)
            potentialMatches.sort((a, b) => b.score - a.score);
            
            potentialMatches.forEach((match, index) => {
                console.log(`🎯 Potential Match #${index + 1}:`);
                console.log(`   🫀 Donor: ${match.donor.name} (ID: ${match.donor.id})`);
                console.log(`      Age: ${match.donor.age}, Blood: ${match.donor.blood_group}, Organ: ${match.donor.organ_to_donate}`);
                console.log(`   🏥 Recipient: ${match.recipient.name} (ID: ${match.recipient.id})`);
                console.log(`      Age: ${match.recipient.age}, Blood: ${match.recipient.blood_group}, Organ: ${match.recipient.organ_needed}, Urgency: ${match.recipient.urgency_level}`);
                console.log(`   📊 Match Score: ${match.score}%`);
                console.log('   ──────────────────────────────────────────────────\n');
            });
            
            // Check which matches already exist
            db.all('SELECT donor_id, recipient_id FROM matches', (err, existingMatches) => {
                if (err) {
                    console.error('Error fetching existing matches:', err);
                    return;
                }
                
                const newMatches = potentialMatches.filter(match => {
                    return !existingMatches.some(existing => 
                        existing.donor_id === match.donor.id && 
                        existing.recipient_id === match.recipient.id
                    );
                });
                
                console.log(`🆕 Found ${newMatches.length} NEW matches to create:\n`);
                
                if (newMatches.length === 0) {
                    console.log('All potential matches already exist in the database!');
                    db.close();
                    return;
                }
                
                // Create new matches
                let createdCount = 0;
                newMatches.forEach((match, index) => {
                    const matchData = {
                        donor_id: match.donor.id,
                        recipient_id: match.recipient.id,
                        organ_type: match.donor.organ_to_donate,
                        match_score: match.score,
                        match_date: new Date().toISOString(),
                        status: 'pending'
                    };
                    
                    db.run('INSERT INTO matches (donor_id, recipient_id, organ_type, match_score, match_date, status) VALUES (?, ?, ?, ?, ?, ?)',
                        [matchData.donor_id, matchData.recipient_id, matchData.organ_type, matchData.match_score, matchData.match_date, matchData.status],
                        function(err) {
                            if (err) {
                                console.error(`❌ Error creating match ${index + 1}:`, err);
                            } else {
                                const matchId = this.lastID;
                                console.log(`✅ Created Match #${index + 1} (ID: ${matchId}):`);
                                console.log(`   ${match.donor.name} → ${match.recipient.name} (${match.score}%)`);
                                
                                // Create notifications for both donor and recipient
                                createNotifications(matchId, match.donor, match.recipient, match.score);
                                
                                // Send email and SMS notifications
                                sendAllNotifications(match.donor, match.recipient, match.score);
                                
                                createdCount++;
                                
                                if (createdCount === newMatches.length) {
                                    console.log(`\n🎉 Successfully created ${createdCount} new matches!`);
                                    console.log('📧 Email and SMS notifications have been sent!');
                                    console.log('Check the database for new notifications!');
                                    db.close();
                                }
                            }
                        }
                    );
                });
            });
        });
    });
}

// Function to create notifications in database
function createNotifications(matchId, donor, recipient, score) {
    // Notification for donor
    const donorMessage = `Great news! Your ${donor.organ_to_donate} donation has been matched with ${recipient.name} (${recipient.age} years old, ${recipient.blood_group}). Match score: ${score}%. Please contact the hospital for further details.`;
    
    db.run('INSERT INTO notifications (user_id, user_type, title, message, type, is_read, created_date, related_match_id) VALUES (?, ?, ?, ?, ?, ?, ?, ?)',
        [donor.id, 'donor', 'Organ Match Found!', donorMessage, 'match', 0, new Date().toISOString(), matchId],
        function(err) {
            if (err) {
                console.error('Error creating donor notification:', err);
            } else {
                console.log(`   📧 Created notification for donor ${donor.name}`);
            }
        }
    );
    
    // Notification for recipient
    const recipientMessage = `Excellent news! A ${donor.organ_to_donate} donor has been found for you. Donor: ${donor.name} (${donor.age} years old, ${donor.blood_group}). Match score: ${score}%. Please contact the hospital immediately.`;
    
    db.run('INSERT INTO notifications (user_id, user_type, title, message, type, is_read, created_date, related_match_id) VALUES (?, ?, ?, ?, ?, ?, ?, ?)',
        [recipient.id, 'recipient', 'Organ Match Found!', recipientMessage, 'match', 0, new Date().toISOString(), matchId],
        function(err) {
            if (err) {
                console.error('Error creating recipient notification:', err);
            } else {
                console.log(`   📧 Created notification for recipient ${recipient.name}`);
            }
        }
    );
}

// Function to send all types of notifications
async function sendAllNotifications(donor, recipient, score) {
    try {
        console.log(`\n📧 Sending email notifications...`);
        
        // Send email notifications
        const emailResult = await sendMatchNotifications(
            donor.email || 'test@example.com',
            recipient.email || 'test@example.com',
            donor.name,
            recipient.name,
            donor.age,
            recipient.age,
            donor.blood_group,
            recipient.blood_group,
            donor.organ_to_donate,
            score
        );
        
        if (emailResult.donor && emailResult.donor.success) {
            console.log(`   ✅ Email sent to donor ${donor.name}`);
        }
        if (emailResult.recipient && emailResult.recipient.success) {
            console.log(`   ✅ Email sent to recipient ${recipient.name}`);
        }
        
        console.log(`📱 Sending SMS notifications...`);
        
        // Send SMS notifications
        const smsResult = await sendMatchNotificationSMS(
            donor.contact_number || '+1234567890',
            recipient.contact_number || '+1234567890',
            donor.name,
            recipient.name,
            donor.organ_to_donate,
            score
        );
        
        if (smsResult.donor && smsResult.donor.success) {
            console.log(`   ✅ SMS sent to donor ${donor.name}`);
        }
        if (smsResult.recipient && smsResult.recipient.success) {
            console.log(`   ✅ SMS sent to recipient ${recipient.name}`);
        }
        
        console.log(`\n🎯 All notifications sent successfully for ${donor.name} ↔ ${recipient.name}!`);
        
    } catch (error) {
        console.error('❌ Error sending notifications:', error);
    }
}

// Run the matching process
findAndCreateMatches();
