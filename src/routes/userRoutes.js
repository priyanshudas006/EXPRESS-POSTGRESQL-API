import express from "express";
import { createUser, getAllUsers, getUserById, updateUserById, deleteUserById } from "../controller/userController.js";
import { validateUser, validateUserId } from "../middlewares/inputValidator.js";
const router = express.Router();

router.post("/user", validateUser, createUser);
router.get("/user", getAllUsers);
router.get("/user/:id", validateUserId, getUserById);
router.put("/user/:id", validateUserId, validateUser, updateUserById);
router.delete("/user/:id", validateUserId, deleteUserById);

export default router;
