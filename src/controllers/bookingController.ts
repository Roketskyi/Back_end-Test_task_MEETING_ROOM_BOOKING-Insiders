import { Response } from 'express';
import { validationResult } from 'express-validator';
import { AuthRequest } from '../middleware/auth';
import bookingService from '../services/bookingService';

export class BookingController {
  async getAllBookings(req: AuthRequest, res: Response): Promise<void> {
    try {
      const bookings = await bookingService.getAllBookings(req.userId!);

      res.status(200).json(bookings);
    } catch (error: any) {
      res.status(500).json({ error: error.message });
    }
  }

  async getBookingById(req: AuthRequest, res: Response): Promise<void> {
    try {
      const bookingId = parseInt(req.params.id);
      const booking = await bookingService.getBookingById(bookingId, req.userId!);

      res.status(200).json(booking);
    } catch (error: any) {
      res.status(404).json({ error: error.message });
    }
  }

  async createBooking(req: AuthRequest, res: Response): Promise<void> {
    try {
      const errors = validationResult(req);

      if (!errors.isEmpty()) {
        res.status(400).json({ errors: errors.array() });
        return;
      }

      const { roomId, startTime, endTime, description } = req.body;

      const booking = await bookingService.createBooking(
        roomId,
        req.userId!,
        startTime,
        endTime,
        description || ''
      );

      res.status(201).json(booking);
    } catch (error: any) {
      res.status(400).json({ error: error.message });
    }
  }

  async updateBooking(req: AuthRequest, res: Response): Promise<void> {
    try {
      const errors = validationResult(req);

      if (!errors.isEmpty()) {
        res.status(400).json({ errors: errors.array() });
        return;
      }

      const bookingId = parseInt(req.params.id);
      const { startTime, endTime, description } = req.body;

      const booking = await bookingService.updateBooking(
        bookingId,
        req.userId!,
        startTime,
        endTime,
        description
      );

      res.status(200).json(booking);
    } catch (error: any) {
      res.status(400).json({ error: error.message });
    }
  }

  async deleteBooking(req: AuthRequest, res: Response): Promise<void> {
    try {
      const bookingId = parseInt(req.params.id);
      await bookingService.deleteBooking(bookingId, req.userId!);

      res.status(204).send();
    } catch (error: any) {
      res.status(400).json({ error: error.message });
    }
  }

  async getBookingsByRoom(req: AuthRequest, res: Response): Promise<void> {
    try {
      const roomId = parseInt(req.params.roomId);
      const bookings = await bookingService.getBookingsByRoom(roomId, req.userId!);
      
      res.status(200).json(bookings);
    } catch (error: any) {
      res.status(500).json({ error: error.message });
    }
  }
}

export default new BookingController();
