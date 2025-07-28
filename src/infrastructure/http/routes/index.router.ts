import { Router } from "express";
import { MetricsController } from "../controllers/Metrics.controller";

const indexRouter = Router();

indexRouter.get("/metrics", MetricsController);

/**
 * @swagger
 * /test:
 *   get:
 *     summary: Test endpoint
 *     description: This endpoint is used to test if the server is running correctly.
 *     responses:
 *       200:
 *         description: Successful response
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 status:
 *                   type: boolean
 *                 message:
 *                   type: string
 *                   example: "Hello world"
 *                 body:
 *                  type: null
 *                  example: null
 */
indexRouter.get("/", (_, res) => {
    res.status(200).json({
        status: true,
        message: "Hello world",
        body: null,
    });
});

export default indexRouter;
