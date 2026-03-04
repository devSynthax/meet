class RoomController {
    static async createRoom(req, res) {
        // Logic to create a new room
        const roomId = Math.random().toString(36).substring(2, 8); // Generate a random room ID
        res.json({ message: 'Room created successfully', roomId });
    }

    static async getRoomDetails(req, res) {
        const { roomId } = req.params;
        // Logic to fetch room details based on roomId
        res.json({ message: `Details for room ${roomId}`, roomId });
    }
}

module.exports = RoomController;