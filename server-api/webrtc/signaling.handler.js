const roomStore = require("../memory/room.store");

function signalingHandler(io, socket) {

  socket.on("join-room", ({ roomId, userId, name }) => {

    socket.join(roomId);

    roomStore.addUser(roomId, socket.id, { userId, name });

    const users = roomStore.getUsers(roomId);

    socket.emit("existing-users", users);

    socket.to(roomId).emit("user-joined", {
      socketId: socket.id,
      userId,
      name
    });

  });


  socket.on("offer", ({ target, sdp }) => {

    io.to(target).emit("offer", {
      from: socket.id,
      sdp
    });

  });


  socket.on("answer", ({ target, sdp }) => {

    io.to(target).emit("answer", {
      from: socket.id,
      sdp
    });

  });


  socket.on("ice-candidate", ({ target, candidate }) => {

    io.to(target).emit("ice-candidate", {
      from: socket.id,
      candidate
    });

  });

}

module.exports = signalingHandler;