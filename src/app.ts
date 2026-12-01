import express from "express";
import type { NextFunction, Request, Response } from "express";
import cors from "cors";
import cookieParser from 'cookie-parser'
import swaggerUi from 'swagger-ui-express';
import swaggerDocument from './swagger-output.json' with { type: "json" };
import { ApiError } from "./utils/ApiError.js";

const app = express();

app.set("trust proxy", 1);

const allowedOrigins = (process.env.CORS_ORIGIN ?? "")
    .split(",")
    .map((origin) => origin.trim().replace(/\/+$/, ""))
    .filter(Boolean);

app.use(cors({
    origin: (origin, callback) => {
        if (!origin) return callback(null, true);
        if (allowedOrigins.includes("*")) return callback(null, true);

        const normalizedOrigin = origin.replace(/\/+$/, "");
        if (allowedOrigins.includes(normalizedOrigin)) {
            return callback(null, true);
        }

        return callback(new ApiError(403, `CORS origin not allowed: ${origin}`));
    },
    credentials: true
}));

app.use(express.json({limit: "16kb"}));
app.use(express.urlencoded({extended: true, limit: "16kb"}));
app.use(cookieParser());

import userRouter from './routes/user.route.js'
import investmentRouter from './routes/investment.routes.js'
import roiRouter from './routes/roiHistory.route.js'
import rliRouter from './routes/referrelLevel.routes.js'

app.use("/api/v1/users", userRouter);
app.use("/api/v1/investments",investmentRouter);
app.use("/api/v1/ROI", roiRouter);
app.use("/api/v1/RLI",rliRouter)


app.get('/', (_req: Request, res: Response) => {
    res.send('Welcome to the backend server!');
});

const { host: _swaggerHost, ...swaggerSpec } = swaggerDocument;
app.use('/api-docs', swaggerUi.serve, swaggerUi.setup(swaggerSpec));



export { app }