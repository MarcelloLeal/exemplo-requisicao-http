const http = require("http");

const options = {
  hostname: "localhost",
  port: 3000,
  path: "/items",
  method: "GET"
};

const req = http.request(options, res => {
  let data = "";
  res.on("data", chunk => (data += chunk));
  res.on("end", () => console.log("GET:", data));
});

req.end();
