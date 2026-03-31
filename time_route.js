const http = require('http');

// Отримуємо порт із аргументів командного рядка
const port = process.argv[2];

const server = http.createServer((req, res) => {
  // Перевіряємо, чи це GET-запит на маршрут /time
  if (req.method === 'GET' && req.url === '/time') {
    
    // 1. Встановлюємо статус 200
    res.statusCode = 200;

    // 2. Встановлюємо заголовок Content-Type для JSON
    res.setHeader('Content-Type', 'application/json');

    // 3. Створюємо об'єкт із часом у форматі ISO
    const responseData = {
      now: new Date().toISOString()
    };

    // 4. Перетворюємо об'єкт у рядок JSON та відправляємо
    res.end(JSON.stringify(responseData));
  } else {
    // Обробка інших випадків (наприклад, 404)
    res.statusCode = 404;
    res.end();
  }
});

// Запуск сервера на вказаному порту
server.listen(port, () => {
  console.log(`Server listening on port ${port}`);
});