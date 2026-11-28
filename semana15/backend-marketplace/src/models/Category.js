const { DataTypes } = require('sequelize');
const sequelize = require('../config/database');

const Category = sequelize.define('Category', {
  nombre: {
    type: DataTypes.STRING(60),
    allowNull: false,
    validate: {
      notEmpty: true
    }
  }
}, {
  tableName: 'categories',
  timestamps: false,
  indexes: [{ name: 'categories_nombre_unique', unique: true, fields: ['nombre'] }]
});

module.exports = Category;
