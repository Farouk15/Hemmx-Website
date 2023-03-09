const express = require('express');
const router = express.Router();
const permissionController = require('../../controllers/admin/permission.controller');

router.get("/", permissionController.getAllPermissions);
router.post("/", permissionController.addPermissions);
router.delete("/", permissionController.deletePermissions);


module.exports =  router;