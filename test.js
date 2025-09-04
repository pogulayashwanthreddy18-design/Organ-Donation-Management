const { db } = require('./database/init');

// Simple test to verify database connection and basic functionality
async function testDatabase() {
    console.log('Testing database connection...');
    
    // Test donors table
    db.get("SELECT COUNT(*) as count FROM donors", [], (err, row) => {
        if (err) {
            console.error('Error testing donors table:', err);
        } else {
            console.log(`Donors table: ${row.count} records`);
        }
    });
    
    // Test recipients table
    db.get("SELECT COUNT(*) as count FROM recipients", [], (err, row) => {
        if (err) {
            console.error('Error testing recipients table:', err);
        } else {
            console.log(`Recipients table: ${row.count} records`);
        }
    });
    
    // Test hospitals table
    db.get("SELECT COUNT(*) as count FROM hospitals", [], (err, row) => {
        if (err) {
            console.error('Error testing hospitals table:', err);
        } else {
            console.log(`Hospitals table: ${row.count} records`);
        }
    });
    
    console.log('Database test completed!');
}

// Run the test
testDatabase();
