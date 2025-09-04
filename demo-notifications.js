const { sendMatchNotifications } = require('./services/emailService');
const { sendMatchNotificationSMS } = require('./services/smsService');

console.log('🎯 ORGAN DONATION NOTIFICATION DEMO');
console.log('=====================================\n');

// Sample match data
const sampleMatch = {
    donor: {
        name: 'John Smith',
        age: 35,
        blood_group: 'O+',
        organ_to_donate: 'Kidney',
        email: 'john.smith@example.com',
        contact_number: '+1234567890'
    },
    recipient: {
        name: 'Sarah Johnson',
        age: 42,
        blood_group: 'O+',
        organ_needed: 'Kidney',
        urgency_level: 'critical',
        email: 'sarah.johnson@example.com',
        contact_number: '+1987654321'
    },
    match_score: 95
};

console.log('📋 Sample Match Details:');
console.log(`   🫀 Donor: ${sampleMatch.donor.name} (${sampleMatch.donor.age} years, ${sampleMatch.donor.blood_group})`);
console.log(`   🏥 Recipient: ${sampleMatch.recipient.name} (${sampleMatch.recipient.age} years, ${sampleMatch.recipient.blood_group})`);
console.log(`   🎯 Organ: ${sampleMatch.donor.organ_to_donate}`);
console.log(`   📊 Match Score: ${sampleMatch.match_score}%\n`);

async function demonstrateNotifications() {
    try {
        console.log('📧 Sending Email Notifications...');
        console.log('─'.repeat(50));
        
        const emailResult = await sendMatchNotifications(
            sampleMatch.donor.email,
            sampleMatch.recipient.email,
            sampleMatch.donor.name,
            sampleMatch.recipient.name,
            sampleMatch.donor.age,
            sampleMatch.recipient.age,
            sampleMatch.donor.blood_group,
            sampleMatch.recipient.blood_group,
            sampleMatch.donor.organ_to_donate,
            sampleMatch.match_score
        );
        
        if (emailResult.donor && emailResult.donor.success) {
            console.log('✅ Email sent to donor successfully');
        } else {
            console.log('❌ Failed to send email to donor:', emailResult.donor?.error);
        }
        
        if (emailResult.recipient && emailResult.recipient.success) {
            console.log('✅ Email sent to recipient successfully');
        } else {
            console.log('❌ Failed to send email to recipient:', emailResult.recipient?.error);
        }
        
        console.log('\n📱 Sending SMS Notifications...');
        console.log('─'.repeat(50));
        
        const smsResult = await sendMatchNotificationSMS(
            sampleMatch.donor.contact_number,
            sampleMatch.recipient.contact_number,
            sampleMatch.donor.name,
            sampleMatch.recipient.name,
            sampleMatch.donor.organ_to_donate,
            sampleMatch.match_score
        );
        
        if (smsResult.donor && smsResult.donor.success) {
            console.log('✅ SMS sent to donor successfully');
        } else {
            console.log('❌ Failed to send SMS to donor:', smsResult.donor?.error);
        }
        
        if (smsResult.recipient && smsResult.recipient.success) {
            console.log('✅ SMS sent to recipient successfully');
        } else {
            console.log('❌ Failed to send SMS to recipient:', smsResult.recipient?.error);
        }
        
        console.log('\n🎉 Notification Demo Completed!');
        console.log('\n📝 What Happens Next:');
        console.log('   1. Donor receives email + SMS about the match');
        console.log('   2. Recipient receives urgent email + SMS about available organ');
        console.log('   3. Both parties must contact the hospital within specified time');
        console.log('   4. System tracks responses and sends reminders if needed');
        
    } catch (error) {
        console.error('❌ Error in notification demo:', error);
    }
}

// Run the demo
demonstrateNotifications();
