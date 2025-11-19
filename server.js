const http = require("http");

let items = []; // base de dados em memória

const server = http.createServer((req, res) => {
  res.setHeader("Content-Type", "application/json");

  // GET /items → lista todos
  if (req.method === "GET" && req.url === "/items") {
    return res.end(JSON.stringify(items));
  }

  // POST /items → cria item
  if (req.method === "POST" && req.url === "/items") {
    let body = "";

    req.on("data", chunk => (body += chunk));

    req.on("end", () => {
      const data = JSON.parse(body);
      data.id = Date.now();
      items.push(data);

      res.statusCode = 201;
      res.end(JSON.stringify({ message: "Item criado", item: data }));
    });

    return;
  }

  // PUT /items/:id → atualiza item
  if (req.method === "PUT" && req.url.startsWith("/items/")) {
    const id = req.url.split("/")[2];
    let body = "";

    req.on("data", chunk => (body += chunk));

    req.on("end", () => {
      const newData = JSON.parse(body);
      const index = items.findIndex(i => i.id == id);

      if (index === -1) {
        res.statusCode = 404;
        return res.end(JSON.stringify({ error: "Item não encontrado" }));
      }

      items[index] = { ...items[index], ...newData };

      res.end(JSON.stringify({ message: "Item atualizado", item: items[index] }));
    });

    return;
  }

  // DELETE /items/:id → remove item
  if (req.method === "DELETE" && req.url.startsWith("/items/")) {
    const id = req.url.split("/")[2];
    const index = items.findIndex(i => i.id == id);

    if (index === -1) {
      res.statusCode = 404;
      return res.end(JSON.stringify({ error: "Item não encontrado" }));
    }

    const removed = items.splice(index, 1);

    res.end(JSON.stringify({ message: "Item deletado", removed }));
    return;
  }

  // se chegou aqui → rota não existe
  res.statusCode = 404;
  res.end(JSON.stringify({ error: "Rota não encontrada" }));
});

server.listen(3000, () => {
  console.log("Servidor rodando em http://localhost:3000");
});
