const express = require('express');
const router = express.Router();
const userController = require('../../controllers/admin/user.controller');


router.get("/", userController.getAllUsers);
router.get("/:user",userController.findUser);
router.post("/",userController.addUser);
router.post("/login",userController.login);
router.put("/block",userController.blockUser);
router.delete("/",userController.deleteUser);
router.put("/changeRoles",userController.changeRoles);
router.put("/changePass",userController.updatePass);

module.exports =  router;