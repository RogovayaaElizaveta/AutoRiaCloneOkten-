import { Router } from "express";
import { carController } from "../controllers/car.controller";
import { commonMiddleware } from "../middlewares/common.middleware";
import { CarValidator } from "../validators/car.validator";
import { authMiddleware } from "../middlewares/auth.middleware";

const  router =Router();

router.get("/",  authMiddleware.checkAccessToken               ,carController.getAll);
router.post("/", authMiddleware.checkAccessToken    ,commonMiddleware.validateBody(CarValidator.create) ,carController.create);


export const carRouter =router;