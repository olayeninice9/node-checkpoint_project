// Step 1: Import the file system module
const fs = require('fs');

// PART 1: Create welcome.txt
console.log('Creating welcome.txt...');

fs.writeFile('welcome.txt', 'Hello Node', (err) => {
  if (err) {
    console.log('Error creating file:', err);
    return;
  }
  
  console.log('✓ welcome.txt created successfully with content: "Hello Node"');
  
  // PART 2: Read from hello.txt
  console.log('\nAttempting to read hello.txt...');
  
  fs.readFile('hello.txt', 'utf8', (err, data) => {
    if (err) {
      console.log('✗ hello.txt not found. Creating a sample hello.txt...');
      
      // Create hello.txt if it doesn't exist
      fs.writeFile('hello.txt', 'This is a sample hello.txt file!', (err) => {
        if (err) {
          console.log('Error creating hello.txt:', err);
        } else {
          console.log('✓ hello.txt created!');
          console.log('Please run the program again to read it.');
        }
      });
    } else {
      console.log('✓ Successfully read hello.txt!');
      console.log('Content:', data);
    }
  });
});

console.log('Program is running... (check the results above)');