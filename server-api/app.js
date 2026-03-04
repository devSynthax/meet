var createError = require('http-errors');
var express = require('express');
var path = require('path');
var cookieParser = require('cookie-parser');
var logger = require('morgan');

var roomRoutes = require('./routes/roomRoutes');
const { timeStamp } = require('console');

var app = express();

// view engine setup
// app.set('views', path.join(__dirname, 'views'));
// app.set('view engine', 'jade');

app.use(logger('dev'));
app.use(express.json());
app.use(express.urlencoded({ extended: false }));
app.use(cookieParser());
// app.use(express.static(path.join(__dirname, 'public')));

app.get('/health', (req, res) => {
  res.status(200).json({ timeStamp: new Date().toISOString(), status: 'ok' });
});

app.use('/api/v1/rooms', roomRoutes);

async function startServer() {
  await initDB();
  await initRedis();
  const server = http.createServer(app);
  const io = initSocket(server);
  initWebRTC(io);
  server.listen(5000, () => {
    console.log("Server running on port 5000");
  });
}

// startServer().catch(err => {
//   console.error("Failed to start server:", err);
//   process.exit(1);
// });

// error handler
app.use(function(err, req, res, next) {
  // set locals, only providing error in development
  res.locals.message = err.message;
  res.locals.error = req.app.get('env') === 'development' ? err : {};

  // render the error page
  res.status(err.status || 500);
  res.render('error');
});

module.exports = app;
