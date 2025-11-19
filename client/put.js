const http = require("http");

const data = JSON.stringify({
  quantidade: 99
});

const id = 123; // <-- coloque o ID real aqui

const options = {
  hostname: "localhost",
  port: 3000,
  path: `/items/${id}`,
  method: "PUT",
  headers: {
    "Content-Type": "application/json",
    "Content-Length": Buffer.byteLength(data)
  }
};

const req = http.request(options, res => {
  let response = "";
  res.on("data", chunk => (response += chunk));
  res.on("end", () => console.log("PUT:", response));
});

req.write(data);
req.end();
