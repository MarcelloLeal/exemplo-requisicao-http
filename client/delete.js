const http = require("http");

const id = 1763578049669; // <-- coloque o ID real

const options = {
  hostname: "localhost",
  port: 3000,
  path: `/items/${id}`,
  method: "DELETE"
};

const req = http.request(options, res => {
  let data = "";
  res.on("data", chunk => (data += chunk));
  res.on("end", () => console.log("DELETE:", data));
});

req.end();
