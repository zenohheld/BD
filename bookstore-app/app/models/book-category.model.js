module.exports = (sequelize, Sequelize) => {
  const BookCategory = sequelize.define("bookcategory", {
    name: {
      type: Sequelize.STRING(100),
      allowNull: false,
      unique: true
    },
    description: {
      type: Sequelize.STRING(256)
    },
    parentCategoryId: {
      type: Sequelize.INTEGER
    }
  });

  BookCategory.belongsTo(BookCategory, {
    foreignKey: "parentCategoryId",
    as: "parentCategory"
  });

  return BookCategory;
};
