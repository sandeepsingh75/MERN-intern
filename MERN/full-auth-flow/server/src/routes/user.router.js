import express from 'express';
import { login, logout, register, users } from '../controllers/user.controller.js';
import authMiddleware from '../middleware/authMiddleware.js';
import authRole from '../middleware/authRole.middleware.js';

const userRouter = express.Router();

userRouter.post("/register",register);
userRouter.post("/login",login);
userRouter.get("/list",authMiddleware,users);
userRouter.post("/logout", logout); 

export default userRouter;