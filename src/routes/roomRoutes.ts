import { Router } from 'express';
import roomController from '../controllers/roomController';
import { authenticate } from '../middleware/auth';
import {
  createRoomValidator,
  updateRoomValidator,
  addUserToRoomValidator,
  updateUserRoleValidator
} from '../validators/roomValidator';

const router = Router();

router.use(authenticate);

router.get('/', roomController.getAllRooms);
router.post('/', createRoomValidator, roomController.createRoom);
router.get('/:id', roomController.getRoomById);
router.put('/:id', updateRoomValidator, roomController.updateRoom);
router.delete('/:id', roomController.deleteRoom);
router.post('/:id/users', addUserToRoomValidator, roomController.addUserToRoom);
router.delete('/:id/users/:userId', roomController.removeUserFromRoom);
router.put('/:id/users/:userId', updateUserRoleValidator, roomController.updateUserRole);

export default router;
