import { Router } from "express";
import userAccountController from "../controllers/userAccount.controller.js";
import validate from "../middlewares/account.validation.js";


const router = Router();

router.post("/register", validate('createAccount'), userAccountController.register);
router.post("/login", userAccountController.login);
router.delete("/user/:login", userAccountController.deleteUser);
router.patch("/user/:login",validate('updateAccount'), userAccountController.updateUser);
router.patch("/user/:login/role/:role",validate('addRole','params'), userAccountController.addRole);
router.delete("/user/:login/role/:role",validate('deleteRole','params'), userAccountController.deleteRole);
router.patch("/password", userAccountController.changePassword);
router.get("/user/:login", userAccountController.getUser);

export default router;