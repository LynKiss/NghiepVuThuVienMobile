const express = require("express");
const router = express.Router();
const trangThaiController = require("../controllers/trang_thai_nguoi_dung.controller");
const { authenticate, authorizeRoles } = require("../middlewares/authMiddleware");

router.get("/", trangThaiController.getAll);
router.get("/:id",  trangThaiController.getById);
router.post("/",  trangThaiController.insert);
router.put("/:id",  trangThaiController.update);
router.delete("/:id", trangThaiController.delete);

module.exports = router;
