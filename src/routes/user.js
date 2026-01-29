import express from 'express';
import { authenticate } from '../middleware/auth.js';
import { createUser } from '../controllers/users.js';
const userRouter = express.Router();

userRouter.get('/profile', authenticate, (req, res) => {
  res.status(200).json({  uid: req.user.uid,
    email: req.user.email,
    name: req.user.name, });
});

userRouter.post('/create',createUser);

export default userRouter;