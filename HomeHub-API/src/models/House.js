const { DataTypes } = require('sequelize');
const sequelize = require('./index');

const House = sequelize.define('House', {
  title: { type: DataTypes.STRING, allowNull: false },
  description: { type: DataTypes.TEXT },
  price: { type: DataTypes.FLOAT, allowNull: false },
  address: { type: DataTypes.STRING, allowNull: false },
});

module.exports = House;