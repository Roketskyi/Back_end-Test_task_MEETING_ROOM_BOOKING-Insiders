import { DataTypes, Model, Optional } from 'sequelize';
import sequelize from '../config/database';

interface RoomAttributes {
  id: number;
  name: string;
  description: string;
  createdAt?: Date;
  updatedAt?: Date;
}

interface RoomCreationAttributes extends Optional<RoomAttributes, 'id'> {}

class Room extends Model<RoomAttributes, RoomCreationAttributes> implements RoomAttributes {
  public id!: number;
  public name!: string;
  public description!: string;
  public readonly createdAt!: Date;
  public readonly updatedAt!: Date;
}

Room.init(
  {
    id: {
      type: DataTypes.INTEGER,
      autoIncrement: true,
      primaryKey: true
    },

    name: {
      type: DataTypes.STRING(100),
      allowNull: false
    },

    description: {
      type: DataTypes.TEXT,
      allowNull: false,
      defaultValue: ''
    }
  },
  
  {
    sequelize,
    tableName: 'rooms',
    timestamps: true
  }
);

export default Room;
