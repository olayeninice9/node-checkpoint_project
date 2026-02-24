// Step 1: Import the generate-password package
const generator = require('generate-password');

// Step 2: Create a function that generates a password
function generateSinglePassword() {
  console.log('=== Generating Single Password ===');
  
  const password = generator.generate({
    length: 12,           // Password length
    numbers: true,        // Include numbers
    symbols: true,        // Include special characters
    uppercase: true,      // Include uppercase letters
    lowercase: true,      // Include lowercase letters
    excludeSimilarCharacters: true // Avoid confusing characters like i, l, 1, L, o, 0, O
  });
  
  console.log('Generated Password:', password);
  console.log('Password length:', password.length);
  console.log('-----------------------------------\n');
  
  return password;
}

// Step 3: Create a function that generates multiple passwords
function generateMultiplePasswords(count) {
  console.log(`=== Generating ${count} Passwords ===`);
  
  const passwords = generator.generateMultiple(count, {
    length: 10,
    numbers: true,
    symbols: true,
    uppercase: true,
    strict: true
  });
  
  passwords.forEach((password, index) => {
    console.log(`Password ${index + 1}: ${password}`);
  });
  
  console.log('-----------------------------------\n');
}

// Step 4: Call the functions to see them work
console.log('PASSWORD GENERATOR PROGRAM\n');

// Generate a single password
generateSinglePassword();

// Generate multiple passwords
generateMultiplePasswords(3);

// Generate a simple password (no symbols)
console.log('=== Simple Password (no symbols) ===');
const simplePassword = generator.generate({
  length: 8,
  numbers: true,
  symbols: false,
  uppercase: true
});
console.log('Simple Password:', simplePassword);