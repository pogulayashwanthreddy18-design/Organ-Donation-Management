const sqlite3 = require('sqlite3').verbose();
const db = new sqlite3.Database('./database/organ_donation.db');

console.log('🫀 DONORS:');
db.all('SELECT id, name, age, blood_group, organ_to_donate FROM donors', (err, rows) => {
    if (err) {
        console.error(err);
    } else {
        rows.forEach(row => {
            console.log(`ID: ${row.id}, Name: ${row.name}, Age: ${row.age}, Blood: ${row.blood_group}, Organ: ${row.organ_to_donate}`);
        });
    }
    
    console.log('\n🏥 RECIPIENTS:');
    db.all('SELECT id, name, age, blood_group, organ_needed, urgency_level FROM recipients', (err, rows) => {
        if (err) {
            console.error(err);
        } else {
            rows.forEach(row => {
                console.log(`ID: ${row.id}, Name: ${row.name}, Age: ${row.age}, Blood: ${row.blood_group}, Organ: ${row.organ_needed}, Urgency: ${row.urgency_level}`);
            });
        }
        
        console.log('\n🔔 NOTIFICATIONS:');
        db.all('SELECT * FROM notifications', (err, rows) => {
            if (err) {
                console.error(err);
            } else {
                console.log(`Total notifications: ${rows.length}`);
                rows.forEach(row => {
                    console.log(`ID: ${row.id}, User: ${row.user_type} ${row.user_id}, Title: ${row.title}, Match ID: ${row.related_match_id}`);
                });
            }
            
            console.log('\n🎯 MATCHES:');
            db.all('SELECT * FROM matches', (err, rows) => {
                if (err) {
                    console.error(err);
                } else {
                    console.log(`Total matches: ${rows.length}`);
                    rows.forEach(row => {
                        console.log(`Match ID: ${row.id}, Donor: ${row.donor_id}, Recipient: ${row.recipient_id}, Score: ${row.match_score}%, Status: ${row.status}`);
                    });
                }
                db.close();
            });
        });
    });
});
