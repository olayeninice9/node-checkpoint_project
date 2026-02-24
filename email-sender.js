// Step 1: Import nodemailer
const nodemailer = require('nodemailer');

console.log('EMAIL SENDER PROGRAM');
console.log('====================\n');

// Step 2: Create transporter (configure email service)
// IMPORTANT: Replace the placeholders below with your actual details
const transporter = nodemailer.createTransport({
  service: 'gmail', // Use 'gmail', 'yahoo', 'hotmail', etc.
  auth: {
    user: 'xxxxxxxxxx@gmail.com',     // MY EMAIL
    pass: 'girz wqou vzuo mtay'          // APP PASSWORD
  }
});

// Step 3: Define email options
const mailOptions = {
  from: 'xxxxxxxxxx@gmail.com',        // MY EMAIL
  to: 'xxxxxxxxxxxxxx@gmail.com',     // EMAIL I WANT TO SEND 
  subject: 'Test Email from Node.js',
  text: 'Hello!\n\nThis is a test email sent from my Node.js application.\n\nBest regards,\nNode.js Learner',
  html: '<h3>Hello!</h3><p>This is a test email sent from my <b>Node.js</b> application.</p><p>Best regards,<br>Node.js Learner</p>'
};

console.log('Attempting to send email...');
console.log(`From: ${mailOptions.from}`);
console.log(`To: ${mailOptions.to}`);
console.log(`Subject: ${mailOptions.subject}\n`);

// Step 4: Send the email
transporter.sendMail(mailOptions, (error, info) => {
  if (error) {
    console.log('❌ Error occurred:');
    console.log(error);
  } else {
    console.log('✅ Email sent successfully!');
    console.log('Message ID:', info.messageId);
    console.log('Response:', info.response);
  }
});