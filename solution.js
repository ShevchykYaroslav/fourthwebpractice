const http = require('http');

// Get the port from the first command-line argument
// process.argv[0] is node, [1] is the filename, [2] is the first argument
const port = process.argv[2];

const server = http.createServer((req, res) => {
  // Check if the request is a GET method to the root path
  if (req.method === 'GET' && req.url === '/') {
    
    // 1. Respond with status code 200
    res.statusCode = 200;

    // 2. Set the header Content-Type to text/plain
    res.setHeader('Content-Type', 'text/plain');

    // 3. Send the response body
    res.end('Welcome to Manual HTTP Router');
  } else {
    // Basic handling for other routes (optional, but good practice)
    res.statusCode = 404;
    res.end('Not Found');
  }
});

// Listen on the provided port
server.listen(port, () => {
  console.log(`Server is running on port ${port}`);
});