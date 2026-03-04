const signalingHandler = require("./signaling.handler");
const roomStore = require("../memory/room.store");

function initWebRTC(io) {

  io.on("connection", (socket) => {
    console.log("User connected:", socket.id);
    signalingHandler(io, socket);
    socket.on("disconnecting", () => {
      socket.rooms.forEach(roomId => {
        roomStore.removeUser(roomId, socket.id);
        socket.to(roomId).emit("user-left", {
          socketId: socket.id
        });
      });
    });
  });

}

module.exports = initWebRTC;