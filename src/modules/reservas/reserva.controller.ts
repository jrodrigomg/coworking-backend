import { Request, Response, NextFunction } from "express";
import { reservaService } from "./reserva.service";

export class ReservaController {
  async create(req: Request, res: Response, next: NextFunction) {
    try {
      const result = await reservaService.create(req.body);
      return res.status(201).json(result);
    } catch (err) {
      next(err);
    }
  }

  async findAll(req: Request, res: Response, next: NextFunction) {
    try {
      const page = parseInt(req.query.page as string) || 1;
      const size = parseInt(req.query.size as string) || 10;

      const result = await reservaService.findAll(page, size);
      return res.json(result);
    } catch (err) {
      next(err);
    }
  }

  async findById(req: Request, res: Response, next: NextFunction) {
    try {
      const result = await reservaService.findById(Number(req.params.id));
      return res.json(result);
    } catch (err) {
      next(err);
    }
  }

  async update(req: Request, res: Response, next: NextFunction) {
    try {
      const result = await reservaService.update(
        Number(req.params.id),
        req.body
      );
      return res.json(result);
    } catch (err) {
      next(err);
    }
  }

  async delete(req: Request, res: Response, next: NextFunction) {
    try {
      const result = await reservaService.delete(Number(req.params.id));
      return res.json(result);
    } catch (err) {
      next(err);
    }
  }
}

export const reservaController = new ReservaController();
