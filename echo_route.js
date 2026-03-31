const http = require('http');
const { URL } = require('url');

const port = process.argv[2];

const server = http.createServer((req, res) => {
  // Створюємо об'єкт URL для зручного парсингу параметрів
  // Другий аргумент потрібен для формування повної адреси
  const fullUrl = new URL(req.url, `http://localhost:${port}`);

  if (req.method === 'GET' && fullUrl.pathname === '/echo') {
    // Отримуємо значення параметра 'msg'
    const msg = fullUrl.searchParams.get('msg') || '';

    res.statusCode = 200;
    res.setHeader('Content-Type', 'text/plain');
    
    // Повертаємо значення msg або порожній рядок
    res.end(msg);
  } else {
    res.statusCode = 404;
    res.end();
  }
});

server.listen(port, () => {
  console.log(`Echo server is running on port ${port}`);
});