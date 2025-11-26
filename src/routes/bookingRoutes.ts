import { Router } from 'express';
import bookingController from '../controllers/bookingController';
import { authenticate } from '../middleware/auth';
import {
  createBookingValidator,
  updateBookingValidator
} from '../validators/bookingValidator';

const router = Router();

router.use(authenticate);

router.get('/', bookingController.getAllBookings);
router.post('/', createBookingValidator, bookingController.createBooking);
router.get('/room/:roomId', bookingController.getBookingsByRoom);
router.get('/:id', bookingController.getBookingById);
router.put('/:id', updateBookingValidator, bookingController.updateBooking);
router.delete('/:id', bookingController.deleteBooking);

export default router;
