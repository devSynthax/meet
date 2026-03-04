const rooms = new Map();

function addUser(roomId, socketId, user) {

  if (!rooms.has(roomId)) {
    rooms.set(roomId, new Map());
  }

  rooms.get(roomId).set(socketId, user);
}

function removeUser(roomId, socketId) {

  if (!rooms.has(roomId)) return;

  rooms.get(roomId).delete(socketId);

  if (rooms.get(roomId).size === 0) {
    rooms.delete(roomId);
  }
}

function getUsers(roomId) {

  if (!rooms.has(roomId)) return [];

  return [...rooms.get(roomId).entries()];
}

module.exports = {
  addUser,
  removeUser,
  getUsers
};