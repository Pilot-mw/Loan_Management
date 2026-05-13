import { Response, NextFunction } from 'express';
import { prisma } from '../../config/prisma';
import { AuthRequest } from '../../middleware/auth';
import { AppError } from '../../middleware/errorHandler';
import path from 'path';
import fs from 'fs';

export class DocumentController {
  static async upload(req: AuthRequest, res: Response, next: NextFunction) {
    try {
      if (!req.file) throw new AppError('No file uploaded', 400);
      const { customerId, type } = req.body;

      const doc = await prisma.customerDocument.create({
        data: {
          customerId,
          type,
          fileName: req.file.originalname,
          filePath: req.file.path,
          mimeType: req.file.mimetype,
          fileSize: req.file.size,
        },
      });

      res.status(201).json({ success: true, data: doc });
    } catch (error) { next(error); }
  }

  static async getByCustomer(req: AuthRequest, res: Response, next: NextFunction) {
    try {
      const docs = await prisma.customerDocument.findMany({
        where: { customerId: req.params.customerId },
        orderBy: { createdAt: 'desc' },
      });
      res.json({ success: true, data: docs });
    } catch (error) { next(error); }
  }

  static async verify(req: AuthRequest, res: Response, next: NextFunction) {
    try {
      const doc = await prisma.customerDocument.update({
        where: { id: req.params.id },
        data: { isVerified: true, verifiedAt: new Date(), verifiedBy: req.user!.id },
      });
      res.json({ success: true, data: doc });
    } catch (error) { next(error); }
  }
}
