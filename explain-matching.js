console.log('🎯 WHY ORGAN MATCHING PRIORITIZES URGENCY OVER WAITING TIME');
console.log('================================================================\n');

console.log('❌ PROBLEM WITH PURE FCFS (First Come, First Served):');
console.log('   Patient A: Waiting 2 years, stable condition');
console.log('   Patient B: Just arrived, critical condition, will die in 2 days');
console.log('   Result: Patient A gets organ, Patient B dies waiting');
console.log('   This is WRONG! We\'re letting someone die!\n');

console.log('✅ SOLUTION: URGENCY-BASED PRIORITY SYSTEM');
console.log('   🚨 CRITICAL patients: ALWAYS get priority (will die without organ)');
console.log('   🏥 HIGH urgency patients: Get priority over stable patients');
console.log('   ⚖️ EQUAL urgency patients: Then waiting time matters');
console.log('   💡 This saves more lives!\n');

console.log('📊 REAL SCORING SYSTEM:');
console.log('   1. Blood Compatibility: 40 points (Foundation for survival)');
console.log('   2. Age Compatibility: 20 points (Physical fit)');
console.log('   3. Urgency Level: 40 points (LIFE OR DEATH priority)');
console.log('   4. Waiting Time: 0-15 points (Fairness for EQUAL urgency)\n');

console.log('🎯 KEY RULES:');
console.log('   • Critical patients NEVER wait in line');
console.log('   • Waiting time only matters for EQUAL urgency levels');
console.log('   • Blood compatibility is always required');
console.log('   • This system saves more lives than pure FCFS\n');

console.log('📋 EXAMPLE SCENARIOS:\n');

// Scenario 1: Critical vs Long Wait
console.log('📊 SCENARIO 1: Critical Patient vs Long Wait Patient');
console.log('─'.repeat(50));
console.log('Donor: O+ blood, 30 years old, Heart available');
console.log('');
console.log('Patient A: O+ blood, 35 years old, CRITICAL urgency, 0 days wait');
console.log('   Score: 40 (blood) + 20 (age) + 40 (critical) + 0 (wait) = 100%');
console.log('');
console.log('Patient B: O+ blood, 40 years old, normal urgency, 730 days wait (2 years)');
console.log('   Score: 40 (blood) + 15 (age) + 10 (normal) + 15 (wait) = 80%');
console.log('');
console.log('🎯 WINNER: Patient A (Critical) - Urgency overrides waiting time!\n');

// Scenario 2: Same Urgency, Different Wait
console.log('📊 SCENARIO 2: Same Urgency, Different Wait Times');
console.log('─'.repeat(50));
console.log('Donor: O+ blood, 30 years old, Kidney available');
console.log('');
console.log('Patient C: O+ blood, 35 years old, HIGH urgency, 30 days wait');
console.log('   Score: 40 (blood) + 20 (age) + 30 (high) + 5 (wait) = 95%');
console.log('');
console.log('Patient D: O+ blood, 40 years old, HIGH urgency, 365 days wait (1 year)');
console.log('   Score: 40 (blood) + 15 (age) + 30 (high) + 15 (wait) = 100%');
console.log('');
console.log('🎯 WINNER: Patient D - Same urgency, so waiting time matters!\n');

console.log('🔑 WHY THIS SYSTEM IS BETTER:');
console.log('   ✅ Saves more lives (critical patients don\'t wait)');
console.log('   ✅ Fair for patients with same urgency levels');
console.log('   ✅ Prevents deaths from waiting too long');
console.log('   ✅ Used by real hospitals worldwide');
console.log('   ✅ Balances urgency and fairness\n');

console.log('💡 REAL-WORLD EXAMPLE:');
console.log('   Imagine you have 1 heart available:');
console.log('   • Person A: Been waiting 5 years, stable condition');
console.log('   • Person B: Just arrived, critical condition, will die in 1 week');
console.log('   • Who should get the heart? Person B (critical) saves a life!');
console.log('   • Person A can wait longer, Person B cannot!\n');

console.log('🎉 CONCLUSION:');
console.log('   Waiting time is important for FAIRNESS');
console.log('   But urgency is critical for SURVIVAL');
console.log('   The system balances both to save maximum lives!');
