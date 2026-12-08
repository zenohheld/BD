const { DataTypes } = require("sequelize");

module.exports = (sequelize, Sequelize) => {
  const Order = sequelize.define("order", {
    customerId: {
      type: Sequelize.INTEGER,
      allowNull: false
    },
    pricelistId: {
      type: Sequelize.INTEGER,
      allowNull: false
    },
    orderDate: {
      type: DataTypes.DATEONLY,
      allowNull: false
    },
    createdTime: {
      type: DataTypes.TIME,
      allowNull: false
    },
    paymentTime: {
      type: DataTypes.TIME
    },
    deliveryTime: {
      type: DataTypes.TIME
    },
    deliveryMethod: {
      type: Sequelize.STRING(30),
      allowNull: false
    },
    status: {
      type: Sequelize.STRING(30),
      allowNull: false
    }
  });

  return Order;
};
