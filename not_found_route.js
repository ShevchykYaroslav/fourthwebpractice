const http = require('http');

const port = process.argv[2];

const server = http.createServer((req, res) => {
  // У цьому конкретному завданні нас цікавить лише обробка "невідомих" шляхів.
  // Зазвичай тут була б логіка для /time, /echo тощо. 
  // Оскільки завдання вимагає обробник для БУДЬ-ЯКОГО невідомого шляху чи методу:

  // Встановлюємо статус 404
  res.statusCode = 404;

  // Встановлюємо заголовок Content-Type для JSON
  res.setHeader('Content-Type', 'application/json');

  // Надсилаємо тіло відповіді з помилкою
  const responseData = {
    error: "Not found"
  };

  res.end(JSON.stringify(responseData));
});

server.listen(port, () => {
  console.log(`404 handler server is running on port ${port}`);
});