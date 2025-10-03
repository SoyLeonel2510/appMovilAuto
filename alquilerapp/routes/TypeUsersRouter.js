import express from 'express';
import { getTypeUsers, createTypeUsers, updateTypeUsers, deleteTypeUsers } from '../controller/TypeUsersController.js';
import { verifyToken } from '../middleware/auth.js';

const router = express.Router();

router.get('/type/users', getTypeUsers);
router.post('/type/users', createTypeUsers);
router.put('/type/users/:id', verifyToken, updateTypeUsers);
router.delete('/type/users/:id', deleteTypeUsers);

export const TypeUsersRouter = router;
