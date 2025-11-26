import { Room, RoomUser, User } from '../models';
import { RoomUserRole } from '../models/RoomUser';

export class RoomService {
  async getAllRooms(userId: number) {
    const rooms = await Room.findAll({
      include: [
        {
          model: User,
          as: 'users',
          through: {
            attributes: ['role']
          },

          attributes: ['id', 'name', 'email']
        }
      ],

      order: [['createdAt', 'DESC']]
    });

    return rooms;
  }

  async getRoomById(roomId: number, userId: number) {
    const room = await Room.findByPk(roomId, {
      include: [
        {
          model: User,
          as: 'users',
          through: {
            attributes: ['role']
          },
          
          attributes: ['id', 'name', 'email']
        }
      ]
    });

    if (!room) {
      throw new Error('Кімнату не знайдено');
    }

    return room;
  }

  async createRoom(name: string, description: string, userId: number) {
    const room = await Room.create({ name, description });

    await RoomUser.create({
      roomId: room.id,
      userId,
      role: RoomUserRole.ADMIN
    });

    return this.getRoomById(room.id, userId);
  }

  async updateRoom(roomId: number, userId: number, name?: string, description?: string) {
    const room = await Room.findByPk(roomId);

    if (!room) {
      throw new Error('Кімнату не знайдено');
    }

    const roomUser = await RoomUser.findOne({
      where: { roomId, userId, role: RoomUserRole.ADMIN }
    });

    if (!roomUser) {
      throw new Error('У вас немає прав для редагування цієї кімнати');
    }

    if (name !== undefined) room.name = name;
    if (description !== undefined) room.description = description;

    await room.save();

    return this.getRoomById(roomId, userId);
  }

  async deleteRoom(roomId: number, userId: number) {
    const room = await Room.findByPk(roomId);

    if (!room) {
      throw new Error('Кімнату не знайдено');
    }

    const roomUser = await RoomUser.findOne({
      where: { roomId, userId, role: RoomUserRole.ADMIN }
    });

    if (!roomUser) {
      throw new Error('У вас немає прав для видалення цієї кімнати');
    }

    await room.destroy();
  }

  async addUserToRoom(roomId: number, requesterId: number, userEmail: string, role: RoomUserRole) {
    const room = await Room.findByPk(roomId);

    if (!room) {
      throw new Error('Кімнату не знайдено');
    }

    const requesterAccess = await RoomUser.findOne({
      where: { roomId, userId: requesterId, role: RoomUserRole.ADMIN }
    });

    if (!requesterAccess) {
      throw new Error('У вас немає прав для додавання користувачів до цієї кімнати');
    }

    const user = await User.findOne({ where: { email: userEmail } });

    if (!user) {
      throw new Error('Користувача не знайдено');
    }

    const existingAccess = await RoomUser.findOne({
      where: { roomId, userId: user.id }
    });

    if (existingAccess) {
      if (existingAccess.role !== role) {
        existingAccess.role = role;
        await existingAccess.save();
      }
      return existingAccess;
    }

    const roomUser = await RoomUser.create({
      roomId,
      userId: user.id,
      role
    });

    return roomUser;
  }

  async getUserRoleInRoom(roomId: number, userId: number): Promise<RoomUserRole | null> {
    const roomUser = await RoomUser.findOne({
      where: { roomId, userId }
    });

    return roomUser ? roomUser.role : null;
  }

  async removeUserFromRoom(roomId: number, requesterId: number, userIdToRemove: number) {
    const room = await Room.findByPk(roomId);

    if (!room) {
      throw new Error('Кімнату не знайдено');
    }

    const requesterAccess = await RoomUser.findOne({
      where: { roomId, userId: requesterId, role: RoomUserRole.ADMIN }
    });

    if (!requesterAccess) {
      throw new Error('У вас немає прав для видалення користувачів з цієї кімнати');
    }

    if (requesterId === userIdToRemove) {
      const adminCount = await RoomUser.count({
        where: { roomId, role: RoomUserRole.ADMIN }
      });

      if (adminCount <= 1) {
        throw new Error('Неможливо видалити останнього адміністратора з кімнати');
      }
    }

    const deleted = await RoomUser.destroy({
      where: { roomId, userId: userIdToRemove }
    });

    if (!deleted) {
      throw new Error('Користувача не знайдено в цій кімнаті');
    }
  }

  async updateUserRole(roomId: number, requesterId: number, userIdToUpdate: number, newRole: RoomUserRole) {
    const room = await Room.findByPk(roomId);

    if (!room) {
      throw new Error('Кімнату не знайдено');
    }

    const requesterAccess = await RoomUser.findOne({
      where: { roomId, userId: requesterId, role: RoomUserRole.ADMIN }
    });

    if (!requesterAccess) {
      throw new Error('У вас немає прав для зміни ролей користувачів у цій кімнаті');
    }

    if (requesterId === userIdToUpdate && newRole !== RoomUserRole.ADMIN) {
      const adminCount = await RoomUser.count({
        where: { roomId, role: RoomUserRole.ADMIN }
      });

      if (adminCount <= 1) {
        throw new Error('Неможливо забрати роль адміністратора в останнього адміна');
      }
    }

    const roomUser = await RoomUser.findOne({
      where: { roomId, userId: userIdToUpdate }
    });

    if (!roomUser) {
      throw new Error('Користувача не знайдено в цій кімнаті');
    }

    roomUser.role = newRole;
    await roomUser.save();

    return roomUser;
  }
}

export default new RoomService();
