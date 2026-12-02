import { PrismaClient } from "@prisma/client";

const globalForPrisma = globalThis as typeof globalThis & { transferPrisma?: PrismaClient };

function getDatabaseUrl() {
  if (process.env.DATABASE_URL) return process.env.DATABASE_URL;

  const mysqlUrl = process.env.MYSQL_URL ?? process.env.MYSQL_PUBLIC_URL;
  if (mysqlUrl) return mysqlUrl;

  const host = process.env.DB_HOST ?? process.env.DATABASE_HOST ?? process.env.MYSQLHOST;
  const port = process.env.DB_PORT ?? process.env.DATABASE_PORT ?? process.env.MYSQLPORT ?? "3306";
  const database = process.env.DB_NAME ?? process.env.DATABASE_NAME ?? process.env.MYSQLDATABASE;
  const username = process.env.DB_USERNAME ?? process.env.DB_USER ?? process.env.DATABASE_USERNAME ?? process.env.DATABASE_USER ?? process.env.MYSQLUSER;
  const password = process.env.DB_PASSWORD ?? process.env.DATABASE_PASSWORD ?? process.env.MYSQLPASSWORD;

  if (!host || !database || !username || !password) return undefined;

  return `mysql://${encodeURIComponent(username)}:${encodeURIComponent(password)}@${host}:${port}/${encodeURIComponent(database)}`;
}

const databaseUrl = getDatabaseUrl();

export const prisma =
  globalForPrisma.transferPrisma ??
  new PrismaClient({
    log: process.env.NODE_ENV === "development" ? ["error", "warn"] : ["error"],
    ...(databaseUrl ? { datasources: { db: { url: databaseUrl } } } : {}),
  });

if (process.env.NODE_ENV !== "production") {
  globalForPrisma.transferPrisma = prisma;
}
