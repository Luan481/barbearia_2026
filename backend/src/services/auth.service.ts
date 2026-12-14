import bcrypt from "bcrypt"
import jwt from "jsonwebtoken"
import "dotenv/config"
import { usersRepository } from "../repositories/users.repository"
import { LoginData, LoginResponse } from "../types/auth"

class AuthService {
    async login({ email, senha }: LoginData): Promise<LoginResponse> {
        const user = await usersRepository.getByEmail(email)

        if (!user || !(await bcrypt.compare(senha, user.senha))) {
            throw new Error("E-mail ou senha incorretos.")
        }

        const secret = process.env.JWT_SECRET
        if (!secret) throw new Error("JWT_SECRET não configurado.")

        const { id, nome, tipo } = user
        const token = jwt.sign({ id, nome, tipo }, secret, { expiresIn: "8h" })
        return { id, nome, email: user.email, tipo, token }
    }
}

export const authService = new AuthService()
