const { Server } = require("socket.io");

let io;

function initSocket(server) {

  io = new Server(server, {
    cors: {
      origin: "*"
    }
  });

  console.log("Socket.IO initialized");

  return io;
}

function getIO() {

  if (!io) {
    throw new Error("Socket not initialized");
  }

  return io;
}

module.exports = {
  initSocket,
  getIO
};