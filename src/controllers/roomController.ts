import { Response } from 'express';
import { validationResult } from 'express-validator';
import { AuthRequest } from '../middleware/auth';
import roomService from '../services/roomService';

export class RoomController {
  async getAllRooms(req: AuthRequest, res: Response): Promise<void> {
    try {
      const rooms = await roomService.getAllRooms(req.userId!);

      res.status(200).json(rooms);
    } catch (error: any) {
      res.status(500).json({ error: error.message });
    }
  }

  async getRoomById(req: AuthRequest, res: Response): Promise<void> {
    try {
      const roomId = parseInt(req.params.id);
      const room = await roomService.getRoomById(roomId, req.userId!);

      res.status(200).json(room);
    } catch (error: any) {
      res.status(404).json({ error: error.message });
    }
  }

  async createRoom(req: AuthRequest, res: Response): Promise<void> {
    try {
      const errors = validationResult(req);

      if (!errors.isEmpty()) {
        res.status(400).json({ errors: errors.array() });
        return;
      }

      const { name, description } = req.body;
      const room = await roomService.createRoom(name, description, req.userId!);

      res.status(201).json(room);
    } catch (error: any) {
      res.status(400).json({ error: error.message });
    }
  }

  async updateRoom(req: AuthRequest, res: Response): Promise<void> {
    try {
      const errors = validationResult(req);

      if (!errors.isEmpty()) {
        res.status(400).json({ errors: errors.array() });
        return;
      }

      const roomId = parseInt(req.params.id);
      const { name, description } = req.body;

      const room = await roomService.updateRoom(roomId, req.userId!, name, description);

      res.status(200).json(room);
    } catch (error: any) {
      res.status(400).json({ error: error.message });
    }
  }

  async deleteRoom(req: AuthRequest, res: Response): Promise<void> {
    try {
      const roomId = parseInt(req.params.id);
      await roomService.deleteRoom(roomId, req.userId!);

      res.status(204).send();
    } catch (error: any) {
      res.status(400).json({ error: error.message });
    }
  }

  async addUserToRoom(req: AuthRequest, res: Response): Promise<void> {
    try {
      const errors = validationResult(req);

      if (!errors.isEmpty()) {
        res.status(400).json({ errors: errors.array() });
        return;
      }

      const roomId = parseInt(req.params.id);
      const { email, role } = req.body;

      const roomUser = await roomService.addUserToRoom(roomId, req.userId!, email, role);

      res.status(201).json(roomUser);
    } catch (error: any) {
      res.status(400).json({ error: error.message });
    }
  }

  async removeUserFromRoom(req: AuthRequest, res: Response): Promise<void> {
    try {
      const roomId = parseInt(req.params.id);
      const userIdToRemove = parseInt(req.params.userId);

      await roomService.removeUserFromRoom(roomId, req.userId!, userIdToRemove);

      res.status(204).send();
    } catch (error: any) {
      res.status(400).json({ error: error.message });
    }
  }

  async updateUserRole(req: AuthRequest, res: Response): Promise<void> {
    try {
      const errors = validationResult(req);
      
      if (!errors.isEmpty()) {
        res.status(400).json({ errors: errors.array() });
        return;
      }

      const roomId = parseInt(req.params.id);
      const userIdToUpdate = parseInt(req.params.userId);
      const { role } = req.body;

      const roomUser = await roomService.updateUserRole(roomId, req.userId!, userIdToUpdate, role);

      res.status(200).json(roomUser);
    } catch (error: any) {
      res.status(400).json({ error: error.message });
    }
  }
}

export default new RoomController();
