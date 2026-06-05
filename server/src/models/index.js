import sequelize from '../config/database.js';
import User from './User.js';
import Company from './Company.js';
import UserCompany from './UserCompany.js';

User.belongsToMany(Company, {
  through: UserCompany,
  foreignKey: 'userId',
  otherKey: 'companyId',
  as: 'companies'
});

Company.belongsToMany(User, {
  through: UserCompany,
  foreignKey: 'companyId',
  otherKey: 'userId',
  as: 'users'
});

UserCompany.belongsTo(User, { foreignKey: 'userId' });
UserCompany.belongsTo(Company, { foreignKey: 'companyId' });

export { sequelize, User, Company, UserCompany };
