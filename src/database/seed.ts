import sequelize from '../config/database';
import { User, Room, Booking, RoomUser } from '../models';
import { RoomUserRole } from '../models/RoomUser';

const seed = async () => {
  try {
    console.log('Starting database seeding...');

    const admin = await User.create({
      name: 'Admin User',
      email: 'admin@example.com',
      password: 'password123'
    });

    const user1 = await User.create({
      name: 'John Doe',
      email: 'user@example.com',
      password: 'password123'
    });

    const user2 = await User.create({
      name: 'Jane Smith',
      email: 'jane@example.com',
      password: 'password123'
    });

    console.log('✅ Users created');

    const room1 = await Room.create({
      name: 'Conference Room A',
      description: 'Large conference room with projector and whiteboard'
    });

    const room2 = await Room.create({
      name: 'Meeting Room B',
      description: 'Small meeting room for 4-6 people'
    });

    const room3 = await Room.create({
      name: 'Board Room',
      description: 'Executive board room with video conferencing'
    });

    console.log('✅ Rooms created');

    await RoomUser.create({
      roomId: room1.id,
      userId: admin.id,
      role: RoomUserRole.ADMIN
    });

    await RoomUser.create({
      roomId: room1.id,
      userId: user1.id,
      role: RoomUserRole.USER
    });

    await RoomUser.create({
      roomId: room2.id,
      userId: admin.id,
      role: RoomUserRole.ADMIN
    });

    await RoomUser.create({
      roomId: room2.id,
      userId: user2.id,
      role: RoomUserRole.USER
    });

    await RoomUser.create({
      roomId: room3.id,
      userId: admin.id,
      role: RoomUserRole.ADMIN
    });

    console.log('✅ Room users created');

    const now = new Date();
    const tomorrow = new Date(now);
    
    tomorrow.setDate(tomorrow.getDate() + 1);

    await Booking.create({
      roomId: room1.id,
      userId: admin.id,
      startTime: new Date(tomorrow.setHours(10, 0, 0, 0)),
      endTime: new Date(tomorrow.setHours(11, 0, 0, 0)),
      description: 'Team standup meeting'
    });

    await Booking.create({
      roomId: room1.id,
      userId: user1.id,
      startTime: new Date(tomorrow.setHours(14, 0, 0, 0)),
      endTime: new Date(tomorrow.setHours(15, 30, 0, 0)),
      description: 'Client presentation'
    });

    await Booking.create({
      roomId: room2.id,
      userId: user2.id,
      startTime: new Date(tomorrow.setHours(9, 0, 0, 0)),
      endTime: new Date(tomorrow.setHours(10, 0, 0, 0)),
      description: 'One-on-one meeting'
    });

    console.log('✅ Bookings created');
    console.log('\n📝 Test credentials:');
    console.log('Admin: admin@example.com / password123');
    console.log('User: user@example.com / password123');
    console.log('User: jane@example.com / password123');

    process.exit(0);
  } catch (error) {
    console.error('❌ Seeding failed:', error);
    process.exit(1);
  }
};

seed();
