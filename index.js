const app = require('./app');

const port = process.env.PORT || 3000;

app.listen(port, () => {
  console.log(`To-Do List API listening on http://localhost:${port}`);
});
