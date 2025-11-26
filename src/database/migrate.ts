import sequelize from '../config/database';
import { User, Room, Booking, RoomUser } from '../models';

const migrate = async () => {
  try {
    console.log('🔄 Starting database migration...');
    
    console.log('📦 Models loaded:', { User, Room, Booking, RoomUser });

    await sequelize.sync({ force: false, alter: true });

    console.log('✅ Database migration completed successfully');
    process.exit(0);
  } catch (error) {
    console.error('❌ Migration failed:', error);
    process.exit(1);
  }
};

migrate();
