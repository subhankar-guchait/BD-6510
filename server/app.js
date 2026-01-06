const http = require("http");

const server = http.createServer((req, res) => {
  if (req.url == "/all") {
    res.write(`<h1> /all endpoint working</h1>`);
  } else {
    res.end("end point not exists");
    return;
  }
  res.end();
});

const startServer = (port) => {
  server.listen(port, () => {
    console.log(`server started on ${port}`);
  });
};

startServer(3000);
