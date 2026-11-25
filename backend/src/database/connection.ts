import knex from "knex"
import { config } from "dotenv"
import { resolve } from "path"

config({
    path: [
        resolve(process.cwd(), "src/.env"),
        resolve(process.cwd(), ".env"),
        resolve(__dirname, "../.env"),
        resolve(__dirname, "../../.env"),
    ],
    quiet: true,
})

export const banco = knex({
    client: "pg",
    connection: {
        host: process.env.PGHOST || "localhost",
        port: Number(process.env.PGPORT) || 5433,
        user: process.env.PGUSER || "postgres",
        password: process.env.PGPASSWORD || "senai",
        database: process.env.PGDATABASE || "barbearia",
    },
    debug: false,
})
