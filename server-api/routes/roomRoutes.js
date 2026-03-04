var express = require('express');
var router = express.Router();
const RoomController = require('../controllers/roomController');

router.post('/create', RoomController.createRoom);
router.get('/:roomId', RoomController.getRoomDetails);

module.exports = router;
