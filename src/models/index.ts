import User from './User';
import Room from './Room';
import Booking from './Booking';
import RoomUser from './RoomUser';

User.hasMany(Booking, { foreignKey: 'userId', as: 'bookings' });
Booking.belongsTo(User, { foreignKey: 'userId', as: 'user' });

Room.hasMany(Booking, { foreignKey: 'roomId', as: 'bookings' });
Booking.belongsTo(Room, { foreignKey: 'roomId', as: 'room' });

User.belongsToMany(Room, { through: RoomUser, foreignKey: 'userId', as: 'rooms' });
Room.belongsToMany(User, { through: RoomUser, foreignKey: 'roomId', as: 'users' });

RoomUser.belongsTo(User, { foreignKey: 'userId', as: 'user' });
RoomUser.belongsTo(Room, { foreignKey: 'roomId', as: 'room' });

export { User, Room, Booking, RoomUser };
