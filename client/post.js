const http = require("http");

const data = JSON.stringify({
  nome: "Caderno",
  quantidade: 10
});

const options = {
  hostname: "localhost",
  port: 3000,
  path: "/items",
  method: "POST",
  headers: {
    "Content-Type": "application/json",
    "Content-Length": Buffer.byteLength(data)
  }
};

const req = http.request(options, res => {
  let response = "";
  res.on("data", chunk => (response += chunk));
  res.on("end", () => console.log("POST:", response));
});

req.write(data);
req.end();
