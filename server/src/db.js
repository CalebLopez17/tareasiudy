import { PrismaClient } from '@prisma/client';

// Instancia unica de Prisma para toda la aplicacion
export const prisma = new PrismaClient();
