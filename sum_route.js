const http = require('http');
const { URL } = require('url');

const port = process.argv[2];

const server = http.createServer((req, res) => {
  const fullUrl = new URL(req.url, `http://localhost:${port}`);

  if (req.method === 'GET' && fullUrl.pathname === '/sum') {
    const aStr = fullUrl.searchParams.get('a');
    const bStr = fullUrl.searchParams.get('b');

    // Перетворюємо в числа
    const a = parseFloat(aStr);
    const b = parseFloat(bStr);

    // Перевірка: чи є обидва значення числами (Number.isNaN) та чи вони взагалі були передані
    if (aStr === null || bStr === null || Number.isNaN(a) || Number.isNaN(b)) {
      res.statusCode = 400;
      res.setHeader('Content-Type', 'application/json');
      return res.end(JSON.stringify({ error: "Invalid numbers" }));
    }

    // Успішний результат
    res.statusCode = 200;
    res.setHeader('Content-Type', 'application/json');
    res.end(JSON.stringify({ sum: a + b }));
  } else {
    res.statusCode = 404;
    res.end();
  }
});

server.listen(port, () => {
  console.log(`Sum server is running on port ${port}`);
});