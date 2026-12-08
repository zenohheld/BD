module.exports = (db) => {
  // BookCategory self-reference (иерархия категорий книг)
  db.bookCategories.hasMany(db.bookCategories, {
    foreignKey: "parentCategoryId",
    as: "subCategories",
    onDelete: "SET NULL"
  });
  db.bookCategories.belongsTo(db.bookCategories, {
    foreignKey: "parentCategoryId",
    as: "parentCategory",
    onDelete: "SET NULL"
  });

  // Book -> BookCategory (1:N)
  db.bookCategories.hasMany(db.books, {
    foreignKey: "categoryId",
    onDelete: "RESTRICT"
  });
  db.books.belongsTo(db.bookCategories, {
    foreignKey: "categoryId",
    onDelete: "RESTRICT"
  });

  // Order -> Customer (1:N)
  db.customers.hasMany(db.orders, {
    foreignKey: "customerId",
    onDelete: "RESTRICT"
  });
  db.orders.belongsTo(db.customers, {
    foreignKey: "customerId",
    onDelete: "RESTRICT"
  });

  // Order -> Pricelist (1:N)
  db.pricelists.hasMany(db.orders, {
    foreignKey: "pricelistId",
    onDelete: "RESTRICT"
  });
  db.orders.belongsTo(db.pricelists, {
    foreignKey: "pricelistId",
    onDelete: "RESTRICT"
  });

  // PricelistItem -> Pricelist & Book (M:N через связующую таблицу)
  db.pricelists.hasMany(db.pricelistItems, {
    foreignKey: "pricelistId",
    onDelete: "RESTRICT"
  });
  db.pricelistItems.belongsTo(db.pricelists, {
    foreignKey: "pricelistId",
    onDelete: "RESTRICT"
  });

  db.books.hasMany(db.pricelistItems, {
    foreignKey: "bookId",
    onDelete: "RESTRICT"
  });
  db.pricelistItems.belongsTo(db.books, {
    foreignKey: "bookId",
    onDelete: "RESTRICT"
  });

  // OrderItem -> Order & Book (M:N через связующую таблицу)
  db.orders.hasMany(db.orderItems, {
    foreignKey: "orderId",
    onDelete: "RESTRICT"
  });
  db.orderItems.belongsTo(db.orders, {
    foreignKey: "orderId",
    onDelete: "RESTRICT"
  });

  db.books.hasMany(db.orderItems, {
    foreignKey: "bookId",
    onDelete: "RESTRICT"
  });
  db.orderItems.belongsTo(db.books, {
    foreignKey: "bookId",
    onDelete: "RESTRICT"
  });
};
