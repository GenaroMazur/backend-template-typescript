import basicAuth from "basic-auth";
import { Request, Response, NextFunction } from "express";

export const swaggerAuth = (
    req: Request,
    res: Response,
    next: NextFunction
) => {
    const user = basicAuth(req);

    const username = process.env.SWAGGER_USER || "admin";
    const password = process.env.SWAGGER_PASS || "admin";

    if (!user || user.name !== username || user.pass !== password) {
        res.set("WWW-Authenticate", 'Basic realm="Swagger UI"');
        return res.status(401).send("Authentication required.");
    }

    next();
};
