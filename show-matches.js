const sqlite3 = require('sqlite3').verbose();
const db = new sqlite3.Database('./database/organ_donation.db');

console.log('🎯 ORGAN DONATION MATCHES REPORT');
console.log('================================\n');

// Get all matches with donor and recipient details
db.all(`
    SELECT 
        m.*, 
        d.name as donor_name, 
        d.blood_group as donor_blood, 
        d.organ_to_donate,
        r.name as recipient_name, 
        r.blood_group as recipient_blood,
        r.organ_needed
    FROM matches m 
    JOIN donors d ON m.donor_id = d.id 
    JOIN recipients r ON m.recipient_id = r.id
    ORDER BY m.match_date DESC
`, (err, rows) => {
    if (err) {
        console.error('Error:', err);
    } else {
        if (rows.length === 0) {
            console.log('❌ No matches found in the database.');
        } else {
            console.log(`✅ Found ${rows.length} match(es):\n`);
            
            rows.forEach((match, index) => {
                console.log(`📋 MATCH #${index + 1}:`);
                console.log(`   🫀 Donor: ${match.donor_name} (ID: ${match.donor_id})`);
                console.log(`      Blood Group: ${match.donor_blood}`);
                console.log(`      Organ to Donate: ${match.organ_to_donate}`);
                console.log(`   🏥 Recipient: ${match.recipient_name} (ID: ${match.recipient_id})`);
                console.log(`      Blood Group: ${match.recipient_blood}`);
                console.log(`      Organ Needed: ${match.organ_needed}`);
                console.log(`   🎯 Match Details:`);
                console.log(`      Organ Matched: ${match.organ_matched}`);
                console.log(`      Match Score: ${match.match_score}%`);
                console.log(`      Match Date: ${match.match_date}`);
                console.log(`      Status: ${match.status}`);
                console.log('   ' + '─'.repeat(50));
            });
        }
    }
    
    // Also show notifications
    console.log('\n🔔 NOTIFICATIONS:');
    console.log('==================\n');
    
    db.all('SELECT * FROM notifications ORDER BY created_date DESC', (err, notifications) => {
        if (err) {
            console.error('Error:', err);
        } else {
            if (notifications.length === 0) {
                console.log('❌ No notifications found.');
            } else {
                console.log(`✅ Found ${notifications.length} notification(s):\n`);
                
                notifications.forEach((notification, index) => {
                    console.log(`📢 Notification #${index + 1}:`);
                    console.log(`   User Type: ${notification.user_type}`);
                    console.log(`   User ID: ${notification.user_id}`);
                    console.log(`   Title: ${notification.title}`);
                    console.log(`   Message: ${notification.message}`);
                    console.log(`   Date: ${notification.created_date}`);
                    console.log(`   Read: ${notification.is_read ? 'Yes' : 'No'}`);
                    console.log('   ' + '─'.repeat(50));
                });
            }
        }
        
        db.close();
        console.log('\n✅ Report completed!');
    });
});
