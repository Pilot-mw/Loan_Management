import { Router } from 'express';
import { DocumentController } from './document.controller';
import { authenticate, authorize } from '../../middleware/auth';
import multer from 'multer';
import path from 'path';

const storage = multer.diskStorage({
  destination: (_req, _file, cb) => cb(null, 'uploads/'),
  filename: (_req, file, cb) => cb(null, `${Date.now()}-${file.originalname}`),
});

const upload = multer({
  storage,
  limits: { fileSize: 10 * 1024 * 1024 },
  fileFilter: (_req, file, cb) => {
    const allowed = ['.pdf', '.jpg', '.jpeg', '.png', '.doc', '.docx'];
    const ext = path.extname(file.originalname).toLowerCase();
    cb(null, allowed.includes(ext));
  },
});

export const documentRoutes = Router();

documentRoutes.use(authenticate);
documentRoutes.post('/upload', authorize('SUPER_ADMIN', 'BRANCH_MANAGER', 'LOAN_OFFICER'), upload.single('file'), DocumentController.upload);
documentRoutes.get('/customer/:customerId', DocumentController.getByCustomer);
documentRoutes.put('/:id/verify', authorize('SUPER_ADMIN', 'BRANCH_MANAGER'), DocumentController.verify);
