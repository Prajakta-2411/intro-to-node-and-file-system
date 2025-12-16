let http = require("http");
let fs = require("fs");

const server = http.createServer((req, res) => {
  res.writeHead(200, { "Content-Type": "text/html" });
  res.write("<h1>Random Number Generator</h1>");

  const intervalId = setInterval(() => {
    const randomNumber = Math.floor(Math.random() * 100);
    const logMsg = `Generated Random Number: ${randomNumber}\n`;
    res.write(`<p>Random Number: ${randomNumber}</p>`);
    fs.appendFile("server.log", logMsg, (err) => {
      if (err) console.log("Error :", err);
      console.log("Logged to server.log :", logMsg);
    });
  }, 2000);

  req.on("close", () => {
    clearInterval(intervalId);
    res.end();
  });
});

server.listen(3000, () => {
  console.log("Server running at http://localhost:3000");
});
