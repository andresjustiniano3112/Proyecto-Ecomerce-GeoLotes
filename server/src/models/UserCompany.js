import { DataTypes } from 'sequelize';
import sequelize from '../config/database.js';

const UserCompany = sequelize.define('UserCompany', {
  id: {
    type: DataTypes.UUID,
    defaultValue: DataTypes.UUIDV4,
    primaryKey: true
  },
  role: {
    type: DataTypes.ENUM('owner', 'advisor', 'manager'),
    allowNull: false,
    defaultValue: 'owner'
  }
});

export default UserCompany;
