import { Request, Response, NextFunction } from "express";
import { EspacioService } from "./espacio.service";

const service = new EspacioService();

export const EspacioController = {
  create: (req: Request, res: Response, next: NextFunction) =>
    service
      .create(req.body)
      .then((data) => res.status(201).json(data))
      .catch(next),

  list: (_req: Request, res: Response, next: NextFunction) =>
    service
      .list()
      .then((data) => res.json(data))
      .catch(next),

  get: (req: Request, res: Response, next: NextFunction) =>
    service
      .get(Number(req.params.id))
      .then((data) => res.json(data))
      .catch(next),

  update: (req: Request, res: Response, next: NextFunction) =>
    service
      .update(Number(req.params.id), req.body)
      .then((data) => res.json(data))
      .catch(next),

  delete: (req: Request, res: Response, next: NextFunction) =>
    service
      .delete(Number(req.params.id))
      .then(() => res.status(204).send())
      .catch(next),
};
