import { Op } from "sequelize";
import { Reserva } from "../../database/models/reserva.model";
import { Espacio } from "../../database/models/espacio.model";
import { ApiError } from "../../utils/errors";
import { getWeekRange } from "../../utils/dateUtils";

export class ReservaService {
  async create(data: any) {
    const { espacioId, fechaReserva, horaInicio, horaFin, emailCliente } = data;

    // 1. verificar que el espacio exista
    const espacio = await Espacio.findByPk(espacioId);
    if (!espacio) throw new ApiError("El espacio no existe", 404);

    // 2. evitar solapamientos
    const reservas = await Reserva.findAll({
      where: {
        espacioId,
        fechaReserva,
        [Op.or]: [
          { horaInicio: { [Op.between]: [horaInicio, horaFin] } },
          { horaFin: { [Op.between]: [horaInicio, horaFin] } },
        ],
      },
    });

    if (reservas.length > 0) {
      throw new ApiError("Existe un conflicto de horario en este espacio", 404);
    }

    // 3. máximo 3 reservas por semana por cliente
    const { start, end } = getWeekRange(fechaReserva);
    const reservasSemana = await Reserva.count({
      where: {
        emailCliente,
        fechaReserva: { [Op.between]: [start, end] },
      },
    });

    if (reservasSemana >= 3) {
      throw new ApiError(
        "Has alcanzado el límite de 3 reservas semanales",
        404
      );
    }

    return Reserva.create(data);
  }

  async findAll(page = 1, size = 10) {
    const offset = (page - 1) * size;
    const { rows, count } = await Reserva.findAndCountAll({
      limit: size,
      offset,
      include: [{ model: Espacio, as: "espacio" }],
      order: [["fechaReserva", "ASC"]],
    });

    return {
      total: count,
      page,
      size,
      data: rows,
    };
  }

  async findById(id: number) {
    const reserva = await Reserva.findByPk(id, {
      include: [{ model: Espacio, as: "espacio" }],
    });

    if (!reserva) throw new ApiError("Reserva no encontrada", 404);

    return reserva;
  }

  async update(id: number, data: any) {
    const reserva = await Reserva.findByPk(id);
    if (!reserva) throw new ApiError("Reserva no encontrada", 404);

    return reserva.update(data);
  }

  async delete(id: number) {
    const reserva = await Reserva.findByPk(id);
    if (!reserva) throw new ApiError("Reserva no encontrada", 404);

    await reserva.destroy();
    return { message: "Reserva eliminada" };
  }
}

export const reservaService = new ReservaService();
