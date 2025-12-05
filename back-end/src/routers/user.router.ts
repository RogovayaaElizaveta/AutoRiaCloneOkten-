import { Router } from "express";
import { upload } from "../configs/multer.config";
import { userController } from "../controllers/user.controller";
import { commonMiddleware } from "../middlewares/common.middleware";
import { authMiddleware } from "../middlewares/auth.middleware";
import { userValidator } from "../validators/user.validators";
export const router =Router();

////Main Api 
router.get("/", commonMiddleware.query(userValidator.query),userController.getAll );


//router.post("/", 
 // commonMiddleware.validateBody(userValidator.create),
 // userController.create);

router.get("/:id", 

  commonMiddleware.isIdValidate("id"),
  userController.getById);

router.put("/:id",
authMiddleware.checkAccessToken,
commonMiddleware.isIdValidate("id"),
commonMiddleware.validateBody(userValidator.update),
userController.updateById,

);
router.delete("/:id",
  authMiddleware.checkAccessToken,
  commonMiddleware.isIdValidate("id")
  userController.deleteById);


  router.patch("/:id/block",

    authMiddleware.checkAccessToken,
    authMiddleware.isAdmin,
    userController.blockUser,
  );
router.patch('/upload-avatar/:id',
  authMiddleware.checkAccessToken,
    upload.single('avatar'),
  commonMiddleware.isFileExist()                         
  ,
  userController.uploadAvatar
);

export const userRouter =router