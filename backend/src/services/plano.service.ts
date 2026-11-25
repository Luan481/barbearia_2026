import { planoRepository } from "../repositories/plano.repository"
import { Plano, CriarPlano } from "../types/planos"

class PlanoService {
    async getAll(): Promise<Plano[]> {
        return planoRepository.getAll()
    }

    async getById(id: string): Promise<Plano> {
        const plano = await planoRepository.getById(id)
        if (!plano) {
            throw new Error("Plano não encontrado")
        }
        return plano
    }

    async create(dados: CriarPlano): Promise<Plano> {
        return planoRepository.create(dados)
    }

    async update(id: string, dados: Partial<CriarPlano>): Promise<Plano> {
        const plano = await planoRepository.update(id, dados)
        if (!plano) {
            throw new Error("Plano não encontrado")
        }
        return plano
    }

    async delete(id: string): Promise<Plano> {
        const plano = await planoRepository.delete(id)
        if (!plano) {
            throw new Error("Plano não encontrado")
        }
        return plano
    }

    async ativar(id: string): Promise<Plano> {
        const plano = await planoRepository.ativar(id)
        if (!plano) {
            throw new Error("Plano não encontrado")
        }
        return plano
    }

    async inativar(id: string): Promise<Plano> {
        const plano = await planoRepository.inativar(id)
        if (!plano) {
            throw new Error("Plano não encontrado")
        }
        return plano
    }
}

export const planoService = new PlanoService()
