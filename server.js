require('dotenv').config();
const express = require('express');
const bodyParser = require('body-parser');
const configViewEngine = require('./src/config/viewEngine');
const initWebRoutes = require('./src/route/web');
const connectDB = require('./src/config/connectDB');

const app = express();
const port = process.env.PORT || 8080;

app.use(bodyParser.json());
app.use(bodyParser.urlencoded({ extended: true }));

configViewEngine(app);
initWebRoutes(app);

connectDB();

app.listen(port, () => {
  console.log(`Server chạy tại http://localhost:${port}`);
});
