import { assinaturaRepository } from "../repositories/assinaturas.repository"
import { Assinatura, CriarAssinatura, AtualizarAssinatura } from "../types/assinaturas"

class AssinaturaService {
    async getAll(): Promise<Assinatura[]> {
        return assinaturaRepository.getAll()
    }

    async getById(id: string): Promise<Assinatura> {
        const assinatura = await assinaturaRepository.getById(id)
        if (!assinatura) {
            throw new Error("Assinatura não encontrada")
        }
        return assinatura
    }

    async create(dados: CriarAssinatura): Promise<Assinatura> {
        return assinaturaRepository.create(dados)
    }

    async update(id: string, dados: AtualizarAssinatura): Promise<Assinatura> {
        const assinatura = await assinaturaRepository.update(id, dados)
        if (!assinatura) {
            throw new Error("Assinatura não encontrada")
        }
        return assinatura
    }

    async delete(id: string): Promise<Assinatura> {
        const assinatura = await assinaturaRepository.delete(id)
        if (!assinatura) {
            throw new Error("Assinatura não encontrada")
        }
        return assinatura
    }
}

export const assinaturaService = new AssinaturaService()
