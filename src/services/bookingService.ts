import { Booking, Room, User, RoomUser } from '../models';
import { RoomUserRole } from '../models/RoomUser';
import { Op } from 'sequelize';

export class BookingService {
  async getAllBookings(userId: number) {
    const bookings = await Booking.findAll({
      include: [
        {
          model: Room,
          as: 'room',
          attributes: ['id', 'name', 'description']
        },

        {
          model: User,
          as: 'user',
          attributes: ['id', 'name', 'email']
        }
      ],

      order: [['startTime', 'ASC']]
    });

    return bookings;
  }

  async getBookingById(bookingId: number, userId: number) {
    const booking = await Booking.findByPk(bookingId, {
      include: [
        {
          model: Room,
          as: 'room',
          attributes: ['id', 'name', 'description']
        },

        {
          model: User,
          as: 'user',
          attributes: ['id', 'name', 'email']
        }
      ]
    });

    if (!booking) {
      throw new Error('Бронювання не знайдено');
    }

    return booking;
  }

  async createBooking(
    roomId: number,
    userId: number,
    startTime: Date,
    endTime: Date,
    description: string
  ) {
    const room = await Room.findByPk(roomId);

    if (!room) {
      throw new Error('Кімнату не знайдено');
    }

    const roomUser = await RoomUser.findOne({
      where: { roomId, userId }
    });

    if (!roomUser) {
      throw new Error('У вас немає доступу до цієї кімнати');
    }

    const start = new Date(startTime);
    const end = new Date(endTime);

    if (start >= end) {
      throw new Error('Час закінчення має бути після часу початку');
    }

    if (start < new Date()) {
      throw new Error('Неможливо створити бронювання в минулому');
    }

    const hasConflict = await this.checkTimeConflict(roomId, start, end);

    if (hasConflict) {
      throw new Error('Цей часовий проміжок вже заброньовано');
    }

    const booking = await Booking.create({
      roomId,
      userId,
      startTime: start,
      endTime: end,
      description
    });

    return this.getBookingById(booking.id, userId);
  }

  async updateBooking(
    bookingId: number,
    userId: number,
    startTime?: Date,
    endTime?: Date,
    description?: string
  ) {
    const booking = await Booking.findByPk(bookingId);

    if (!booking) {
      throw new Error('Бронювання не знайдено');
    }

    const canEdit = await this.canUserEditBooking(booking, userId);

    if (!canEdit) {
      throw new Error('У вас немає прав для редагування цього бронювання');
    }

    const newStartTime = startTime ? new Date(startTime) : booking.startTime;
    const newEndTime = endTime ? new Date(endTime) : booking.endTime;

    if (newStartTime >= newEndTime) {
      throw new Error('Час закінчення має бути після часу початку');
    }

    const hasConflict = await this.checkTimeConflict(
      booking.roomId,
      newStartTime,
      newEndTime,
      bookingId
    );

    if (hasConflict) {
      throw new Error('Цей часовий проміжок вже заброньовано');
    }

    booking.startTime = newStartTime;
    booking.endTime = newEndTime;
    if (description !== undefined) booking.description = description;

    await booking.save();

    return this.getBookingById(bookingId, userId);
  }

  async deleteBooking(bookingId: number, userId: number) {
    const booking = await Booking.findByPk(bookingId);

    if (!booking) {
      throw new Error('Бронювання не знайдено');
    }

    const canDelete = await this.canUserEditBooking(booking, userId);

    if (!canDelete) {
      throw new Error('У вас немає прав для видалення цього бронювання');
    }

    await booking.destroy();
  }

  async getBookingsByRoom(roomId: number, userId: number) {
    const bookings = await Booking.findAll({
      where: { roomId },

      include: [
        {
          model: User,
          as: 'user',
          attributes: ['id', 'name', 'email']
        }
      ],

      order: [['startTime', 'ASC']]
    });

    return bookings;
  }

  private async checkTimeConflict(
    roomId: number,
    startTime: Date,
    endTime: Date,
    excludeBookingId?: number
  ): Promise<boolean> {
    const whereClause: any = {
      roomId,
      [Op.or]: [
        {
          startTime: {
            [Op.between]: [startTime, endTime]
          }
        },

        {
          endTime: {
            [Op.between]: [startTime, endTime]
          }
        },
        
        {
          [Op.and]: [
            { startTime: { [Op.lte]: startTime } },
            { endTime: { [Op.gte]: endTime } }
          ]
        }
      ]
    };

    if (excludeBookingId) {
      whereClause.id = { [Op.ne]: excludeBookingId };
    }

    const conflictingBooking = await Booking.findOne({ where: whereClause });

    return !!conflictingBooking;
  }

  private async canUserEditBooking(booking: Booking, userId: number): Promise<boolean> {
    const roomUser = await RoomUser.findOne({
      where: {
        roomId: booking.roomId,
        userId,
        role: RoomUserRole.ADMIN
      }
    });

    return !!roomUser;
  }
}

export default new BookingService();
