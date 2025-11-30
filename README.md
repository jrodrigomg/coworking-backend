# Backend - Sistema de Gestión de Reservas para Espacios de Trabajo

Este proyecto es un **backend** desarrollado con **Node.js**, **Express**, **TypeScript**, **Sequelize** y **MariaDB**, diseñado para manejar la lógica de negocio y la persistencia de datos para el sistema de reservas de un coworking. Permite gestionar espacios y reservas mediante **endpoints REST**, con validaciones, manejo de errores y seguridad básica con API keys.

---

## Dependencias

```json
"dependencies": {
  "cors": "^2.8.5",
  "dotenv": "^16.4.0",
  "express": "^4.19.0",
  "mariadb": "^3.2.0",
  "sequelize": "^6.37.1",
  "sequelize-typescript": "^2.1.5",
  "zod": "^3.23.0"
},
"devDependencies": {
  "@types/cors": "^2.8.19",
  "@types/express": "^4.17.21",
  "@types/jest": "^29.5.10",
  "@types/node": "^20.11.24",
  "@typescript-eslint/eslint-plugin": "^6.21.0",
  "@typescript-eslint/parser": "^6.21.0",
  "eslint": "^8.57.0",
  "jest": "^29.7.0",
  "nodemon": "^3.0.3",
  "prettier": "^3.2.4",
  "supertest": "^7.1.0",
  "ts-jest": "^29.1.2",
  "typescript": "^5.4.0"
}
```

## Estructura
- app.ts                          Configuración de Express y middlewares
- server.ts                       Inicialización del servidor
- config/
    - db.ts                       Configuración de la base de datos con Sequelize
    - env.ts                      Configuración de variables de entorno
- database/
    - models/
        - index.ts                Inicialización de modelos Sequelize
        - espacio.model.ts        Modelo de espacio
        - reserva.model.ts        Modelo de reserva
- middleware/
    - apiKey.middleware.ts        Middleware para validación de API Key
    - error.middleware.ts         Middleware para manejo de errores
    - validate.middleware.ts      Middleware para validaciones
- modules/
    - routes.ts                   Consolidación de rutas del backend
    - espacios/
        - espacio.controller.ts   Controladores de espacios
        - espacio.service.ts      Lógica de negocio de espacios
        - espacio.routes.ts       Rutas de espacios
        - espacio.schema.ts       Esquemas Zod para validaciones
    - reservas/
        - reserva.controller.ts   Controladores de reservas
        - reserva.service.ts      Lógica de negocio de reservas
        - reserva.routes.ts       Rutas de reservas
        - reserva.schema.ts       Esquemas Zod para validaciones
- utils/
    - dateUtils.ts                Funciones de manejo de fechas
    - errors.ts                   Definición de errores personalizados
    - httpStatus.ts               Códigos HTTP reutilizables



## Correr proyecto

### Requisitos

- docker

### Levantar por medio de docker compose

1. Crear el archivo .env (se adjunta ejemplo en .env.example)

2. Correr el proyecto:

```
docker compose up --build
```
