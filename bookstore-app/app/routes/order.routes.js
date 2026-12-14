/**
 * @swagger
 * components:
 *   schemas:
 *     Order:
 *       type: object
 *       required: [customerId, pricelistId]
 *       properties:
 *         id: { type: integer, example: 1 }
 *         customerId: { type: integer, example: 1 }
 *         pricelistId: { type: integer, example: 1 }
 *         orderDate: { type: string, format: date, example: "2026-12-10" }
 *         createdTime: { type: string, example: "11:30:00" }
 *         paymentTime: { type: string, nullable: true, example: "11:35:00" }
 *         deliveryTime: { type: string, nullable: true, example: "16:00:00" }
 *         deliveryMethod: { type: string, example: "Курьер" }
 *         status: { type: string, example: "Оплачен" }
 * tags:
 *   name: Orders
 *   description: Управление заказами покупателей
 */
module.exports = app => {
  const orders = require("../controllers/order.controller.js");
  const router = require("express").Router();

  /**
   * @swagger
   * /api/orders:
   *   post:
   *     summary: Создать заказ
   *     tags: [Orders]
   *     requestBody:
   *       required: true
   *       content:
   *         application/json:
   *           schema:
   *             $ref: '#/components/schemas/Order'
   *     responses:
   *       201: { description: Заказ создан }
   *   get:
   *     summary: Получить все заказы
   *     tags: [Orders]
   *     responses:
   *       200: { description: Список заказов }
   *   delete:
   *     summary: Удалить все заказы
   *     tags: [Orders]
   *     responses:
   *       200: { description: Заказы удалены }
   */
  router.post("/", orders.create);
  router.get("/", orders.findAll);

  /**
   * @swagger
   * /api/orders/by-customer/{customerId}:
   *   get:
   *     summary: Получить все заказы покупателя (raw SQL)
   *     tags: [Orders]
   *     parameters:
   *       - { in: path, name: customerId, required: true, schema: { type: integer } }
   *     responses:
   *       200: { description: Заказы покупателя }
   */
  router.get("/by-customer/:customerId", orders.findByCustomer);

  /**
   * @swagger
   * /api/orders/{id}/details:
   *   get:
   *     summary: Получить детализацию состава заказа с расчётом суммы (raw SQL)
   *     tags: [Orders]
   *     parameters:
   *       - { in: path, name: id, required: true, schema: { type: integer } }
   *     responses:
   *       200: { description: Позиции заказа с ценами и суммами }
   */
  router.get("/:id/details", orders.getOrderDetails);

  /**
   * @swagger
   * /api/orders/{id}:
   *   get:
   *     summary: Получить заказ по ID
   *     tags: [Orders]
   *     parameters:
   *       - { in: path, name: id, required: true, schema: { type: integer } }
   *     responses:
   *       200: { description: Объект заказа }
   *   put:
   *     summary: Обновить заказ по ID
   *     tags: [Orders]
   *     parameters:
   *       - { in: path, name: id, required: true, schema: { type: integer } }
   *     requestBody:
   *       required: true
   *       content:
   *         application/json:
   *           schema:
   *             $ref: '#/components/schemas/Order'
   *     responses:
   *       200: { description: Заказ обновлён }
   *   delete:
   *     summary: Удалить заказ по ID
   *     tags: [Orders]
   *     parameters:
   *       - { in: path, name: id, required: true, schema: { type: integer } }
   *     responses:
   *       200: { description: Заказ удалён }
   */
  router.get("/:id", orders.findOne);
  router.put("/:id", orders.update);
  router.delete("/:id", orders.delete);
  router.delete("/", orders.deleteAll);

  app.use("/api/orders", router);
};
