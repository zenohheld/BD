/**
 * @swagger
 * components:
 *   schemas:
 *     OrderItem:
 *       type: object
 *       required: [orderId, bookId, qty]
 *       properties:
 *         orderId: { type: integer, example: 1 }
 *         bookId: { type: integer, example: 1 }
 *         qty: { type: integer, example: 2 }
 * tags:
 *   name: OrderItems
 *   description: Позиции книг в заказах (составной ключ orderId + bookId)
 */
module.exports = app => {
  const orderItems = require("../controllers/order-item.controller.js");
  const router = require("express").Router();

  /**
   * @swagger
   * /api/orderitems:
   *   post:
   *     summary: Добавить книгу в заказ
   *     tags: [OrderItems]
   *     requestBody:
   *       required: true
   *       content:
   *         application/json:
   *           schema:
   *             $ref: '#/components/schemas/OrderItem'
   *     responses:
   *       201: { description: Позиция заказа создана }
   *   get:
   *     summary: Получить все позиции заказов
   *     tags: [OrderItems]
   *     responses:
   *       200: { description: Список позиций }
   *   delete:
   *     summary: Удалить все позиции заказов
   *     tags: [OrderItems]
   *     responses:
   *       200: { description: Позиции удалены }
   */
  router.post("/", orderItems.create);
  router.get("/", orderItems.findAll);

  /**
   * @swagger
   * /api/orderitems/{orderId}/{bookId}:
   *   get:
   *     summary: Получить позицию заказа по составному ключу
   *     tags: [OrderItems]
   *     parameters:
   *       - { in: path, name: orderId, required: true, schema: { type: integer } }
   *       - { in: path, name: bookId, required: true, schema: { type: integer } }
   *     responses:
   *       200: { description: Объект позиции заказа }
   *   put:
   *     summary: Изменить количество книг в заказе
   *     tags: [OrderItems]
   *     parameters:
   *       - { in: path, name: orderId, required: true, schema: { type: integer } }
   *       - { in: path, name: bookId, required: true, schema: { type: integer } }
   *     requestBody:
   *       required: true
   *       content:
   *         application/json:
   *           schema:
   *             $ref: '#/components/schemas/OrderItem'
   *     responses:
   *       200: { description: Позиция заказа обновлена }
   *   delete:
   *     summary: Удалить позицию заказа
   *     tags: [OrderItems]
   *     parameters:
   *       - { in: path, name: orderId, required: true, schema: { type: integer } }
   *       - { in: path, name: bookId, required: true, schema: { type: integer } }
   *     responses:
   *       200: { description: Позиция заказа удалена }
   */
  router.get("/:orderId/:bookId", orderItems.findOne);
  router.put("/:orderId/:bookId", orderItems.update);
  router.delete("/:orderId/:bookId", orderItems.delete);
  router.delete("/", orderItems.deleteAll);

  app.use("/api/orderitems", router);
};
