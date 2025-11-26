import { DataTypes, Model, Optional } from 'sequelize';
import sequelize from '../config/database';

interface BookingAttributes {
  id: number;
  roomId: number;
  userId: number;
  startTime: Date;
  endTime: Date;
  description: string;
  createdAt?: Date;
  updatedAt?: Date;
}

interface BookingCreationAttributes extends Optional<BookingAttributes, 'id'> {}

class Booking extends Model<BookingAttributes, BookingCreationAttributes> implements BookingAttributes {
  public id!: number;
  public roomId!: number;
  public userId!: number;
  public startTime!: Date;
  public endTime!: Date;
  public description!: string;
  public readonly createdAt!: Date;
  public readonly updatedAt!: Date;
}

Booking.init(
  {
    id: {
      type: DataTypes.INTEGER,
      autoIncrement: true,
      primaryKey: true
    },

    roomId: {
      type: DataTypes.INTEGER,
      allowNull: false,
      references: {
        model: 'rooms',
        key: 'id'
      },

      onDelete: 'CASCADE'
    },

    userId: {
      type: DataTypes.INTEGER,
      allowNull: false,
      references: {
        model: 'users',
        key: 'id'
      },

      onDelete: 'CASCADE'
    },

    startTime: {
      type: DataTypes.DATE,
      allowNull: false
    },

    endTime: {
      type: DataTypes.DATE,
      allowNull: false,

      validate: {
        isAfterStart(this: Booking, value: Date) {
          if (value <= this.startTime) {
            throw new Error('End time must be after start time');
          }
        }
      }
    },

    description: {
      type: DataTypes.TEXT,
      allowNull: false,
      defaultValue: ''
    }
  },
  
  {
    sequelize,
    tableName: 'bookings',
    timestamps: true
  }
);

export default Booking;
