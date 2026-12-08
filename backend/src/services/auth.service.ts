import { usersRepository } from "../repositories/users.repository"
import bcrypt from "bcrypt"
import jwt from "jsonwebtoken"
import { LoginData, LoginResponse } from "../types/auth"
import "dotenv/config"

function getJwtSecret(): string {
    const secret = process.env.JWT_SECRET

    if (!secret) {
        throw new Error("JWT_SECRET não configurado.")
    }

    return secret
}

export class AuthService {
    async login(dados: LoginData): Promise<LoginResponse> {
        const user = await usersRepository.getByEmail(dados.email)

        if (!user) {
            throw new Error("E-mail ou senha incorretos.")
        }

        const senhaValida = await bcrypt.compare(dados.senha, user.senha)

        if (!senhaValida) {
            throw new Error("E-mail ou senha incorretos.")
        }

        const secret = getJwtSecret()

        const token = jwt.sign(
            {
                id: user.id,
                nome: user.nome,
                tipo: user.tipo,
            },
            secret,
            {
                expiresIn: "8h",
            }
        )

        return {
            id: user.id,
            nome: user.nome,
            email: user.email,
            tipo: user.tipo,
            token,
        }
    }
}

export const authService = new AuthService()
