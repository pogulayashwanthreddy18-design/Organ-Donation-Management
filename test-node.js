// Simple Node.js test script
console.log('=== Node.js Test Script ===');
console.log('');

// Test 1: Basic Node.js functionality
console.log('✅ Node.js is working!');
console.log('Version:', process.version);
console.log('Platform:', process.platform);
console.log('Architecture:', process.arch);
console.log('');

// Test 2: Check if we can require modules
try {
    const path = require('path');
    const fs = require('fs');
    console.log('✅ Core modules are working');
    console.log('Current directory:', process.cwd());
    console.log('');
} catch (error) {
    console.log('❌ Core modules test failed:', error.message);
    console.log('');
}

// Test 3: Check if package.json exists
try {
    const fs = require('fs');
    const packagePath = path.join(__dirname, 'package.json');
    
    if (fs.existsSync(packagePath)) {
        const packageData = JSON.parse(fs.readFileSync(packagePath, 'utf8'));
        console.log('✅ package.json found');
        console.log('Project name:', packageData.name);
        console.log('Version:', packageData.version);
        console.log('');
    } else {
        console.log('❌ package.json not found');
        console.log('');
    }
} catch (error) {
    console.log('❌ package.json test failed:', error.message);
    console.log('');
}

// Test 4: Check if node_modules exists
try {
    const fs = require('fs');
    const nodeModulesPath = path.join(__dirname, 'node_modules');
    
    if (fs.existsSync(nodeModulesPath)) {
        console.log('✅ node_modules directory exists');
        console.log('');
    } else {
        console.log('⚠️  node_modules directory not found');
        console.log('Run "npm install" to install dependencies');
        console.log('');
    }
} catch (error) {
    console.log('❌ node_modules test failed:', error.message);
    console.log('');
}

console.log('=== Test Complete ===');
console.log('');
console.log('If you see ✅ marks, Node.js is working correctly!');
console.log('If you see ❌ marks, there might be an issue to resolve.');
console.log('');
console.log('Next steps:');
console.log('1. If all tests pass, try running: npm install');
console.log('2. Then run: npm run init-db');
console.log('3. Finally run: npm start');
