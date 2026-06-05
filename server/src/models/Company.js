import { DataTypes } from 'sequelize';
import sequelize from '../config/database.js';

const Company = sequelize.define('Company', {
  id: {
    type: DataTypes.UUID,
    defaultValue: DataTypes.UUIDV4,
    primaryKey: true
  },
  name: {
    type: DataTypes.STRING(160),
    allowNull: false
  },
  slug: {
    type: DataTypes.STRING(180),
    allowNull: false,
    unique: true
  },
  status: {
    type: DataTypes.ENUM('pending', 'active', 'paused'),
    allowNull: false,
    defaultValue: 'pending'
  }
});

export default Company;
