// Step 1: Import the http module (built-in, no installation needed)
const http = require('http');

// Step 2: Create the server
const server = http.createServer((req, res) => {
    // This function runs whenever someone visits the server

    // Set the response header (tell browser it's HTML)
    res.writeHead(200, { 'Content-Type': 'text/html' });

    // Send the response
    res.end('<h1>Hello Node!!!!</h1>\n');
});

// Step 3: Start the server on port 3000
server.listen(3000, () => {
    console.log('Server is running on http://localhost:3000');
});