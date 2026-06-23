// Imports
let express = require("express");

// Create the Express app
let server = express();

// Define a simple route
server.get("/", (req, res) => {
  res.send("Hello, World!");
});

server.get("/test", (req, res) => {
  res.header("Content-Type", "text/html");
  res.status(200);
  res.send("my test route");
});
// Start the server
server.listen(3000, () => {
  console.log("Server is running on http://localhost:3000");
});
