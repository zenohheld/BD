const { DataTypes } = require("sequelize");

module.exports = (sequelize, Sequelize) => {
  const Pricelist = sequelize.define("pricelist", {
    category: {
      type: Sequelize.STRING(50),
      allowNull: false
    },
    plDate: {
      type: DataTypes.DATEONLY,
      allowNull: false
    },
    isActive: {
      type: DataTypes.BOOLEAN,
      allowNull: false,
      defaultValue: true
    }
  });

  return Pricelist;
};
