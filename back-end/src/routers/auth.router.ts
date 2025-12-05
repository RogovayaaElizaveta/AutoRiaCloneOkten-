import { Router } from "express";
import { commonMiddleware } from "../middlewares/common.middleware";
import { userValidator } from "../validators/user.validators";
import { authController } from "../controllers/auth.controller";
import { authMiddleware } from "../middlewares/auth.middleware";
import { AuthValidator } from "../validators/auth.validator";
import { RecoveryValidator } from "../validators/recovery.validator";


const router =Router();

router.post(
    "sign-up",
    commonMiddleware.validateBody(userValidator.create) ,authController.signUp
);

router.put("/:id",
  authMiddleware.checkAccessToken,
  commonMiddleware.isIdValidate("id "),
  commonMiddleware.validateBody(userValidator.update),

  userController.updateById);

router.post("/sign-in",authController.signIn);
router.post("/refresh",
    commonMiddleware.validateBody(AuthValidator.refreshToken),
    authMiddleware.checkRefreshToken,
    authController.refresh
);

router.get("/me",commonMiddleware.validateBody(AuthValidator.refreshToken));

router.get("/me",authMiddleware.checkAccessToken,authController.me);


router.patch("/activate/:token",authController.activate);

router.post("/recovery",commonMiddleware.validateBody(RecoveryValidator.emailSchema),authController.recoveryRequest);

router.post("/recovery/:token",commonMiddleware.validateBody(AuthValidator.validatePassword),authController.recoveryPassword);
export const authRouter =router

