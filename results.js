const sqlite3 = require('sqlite3').verbose();
const db = new sqlite3.Database('./database/organ_donation.db');

console.log('🎯 ORGAN DONATION MATCHES RESULTS');
console.log('==================================\n');

// Get matches with names
db.all(`
    SELECT 
        m.*, 
        d.name as donor_name, 
        d.blood_group as donor_blood,
        r.name as recipient_name, 
        r.blood_group as recipient_blood
    FROM matches m 
    JOIN donors d ON m.donor_id = d.id 
    JOIN recipients r ON m.recipient_id = r.id
`, (err, rows) => {
    if (err) {
        console.error('Error:', err);
    } else {
        console.log(`✅ Found ${rows.length} match(es):\n`);
        
        rows.forEach((match, index) => {
            console.log(`📋 MATCH #${index + 1}:`);
            console.log(`   🫀 Donor ID ${match.donor_id}: ${match.donor_name} (${match.donor_blood})`);
            console.log(`   🏥 Recipient ID ${match.recipient_id}: ${match.recipient_name} (${match.recipient_blood})`);
            console.log(`   🎯 Organ: ${match.organ_type}`);
            console.log(`   📊 Match Score: ${match.match_score}%`);
            console.log(`   📅 Date: ${match.match_date}`);
            console.log(`   📋 Status: ${match.status}`);
            console.log('   ' + '─'.repeat(50));
        });
    }
    
    // Show notifications
    console.log('\n🔔 NOTIFICATIONS SENT:');
    console.log('========================\n');
    
    db.all('SELECT * FROM notifications ORDER BY created_date DESC', (err, notifications) => {
        if (err) {
            console.error('Error:', err);
        } else {
            console.log(`✅ Found ${notifications.length} notification(s):\n`);
            
            notifications.forEach((notification, index) => {
                console.log(`📢 Notification #${index + 1}:`);
                console.log(`   👤 User Type: ${notification.user_type}`);
                console.log(`   🆔 User ID: ${notification.user_id}`);
                console.log(`   📝 Title: ${notification.title}`);
                console.log(`   💬 Message: ${notification.message}`);
                console.log(`   📅 Date: ${notification.created_date}`);
                console.log('   ' + '─'.repeat(50));
            });
        }
        
        db.close();
        console.log('\n✅ Results completed!');
    });
});
