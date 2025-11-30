import { Espacio } from "../../config/db";
import { ApiError } from "../../utils/errors";

export class EspacioService {
  async create(data: any) {
    return Espacio.create(data);
  }

  async list() {
    return Espacio.findAll();
  }

  async get(id: number) {
    const espacio = await Espacio.findByPk(id);
    if (!espacio) throw new ApiError("Espacio no encontrado", 404);
    return espacio;
  }

  async update(id: number, data: any) {
    const espacio = await this.get(id);
    return espacio.update(data);
  }

  async delete(id: number) {
    const espacio = await this.get(id);
    await espacio.destroy();
  }
}
