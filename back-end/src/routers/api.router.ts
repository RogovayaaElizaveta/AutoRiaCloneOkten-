import { Router } from "express";
import { userRouter } from "./user.router";
import { authRouter } from "./auth.router";
import { carRouter } from "./car.router";


const router =Router();
router.use("/users" , userRouter);

router.use("/auth" ,authRouter);

router.use("/cars",carRouter);
export const apiRouter =router