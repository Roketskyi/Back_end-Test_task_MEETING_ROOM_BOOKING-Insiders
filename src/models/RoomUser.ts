import { DataTypes, Model, Optional } from 'sequelize';
import sequelize from '../config/database';

export enum RoomUserRole {
  ADMIN = 'admin',
  USER = 'user'
}

interface RoomUserAttributes {
  id: number;
  roomId: number;
  userId: number;
  role: RoomUserRole;
  createdAt?: Date;
  updatedAt?: Date;
}

interface RoomUserCreationAttributes extends Optional<RoomUserAttributes, 'id'> {}

class RoomUser extends Model<RoomUserAttributes, RoomUserCreationAttributes> implements RoomUserAttributes {
  public id!: number;
  public roomId!: number;
  public userId!: number;
  public role!: RoomUserRole;
  public readonly createdAt!: Date;
  public readonly updatedAt!: Date;
}

RoomUser.init(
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

    role: {
      type: DataTypes.ENUM(...Object.values(RoomUserRole)),
      allowNull: false,
      defaultValue: RoomUserRole.USER
    }
  },
  
  {
    sequelize,
    tableName: 'room_users',
    timestamps: true,
    indexes: [
      {
        unique: true,
        fields: ['roomId', 'userId']
      }
    ]
  }
);

export default RoomUser;
