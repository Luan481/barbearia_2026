import { servicoRepository } from "../repositories/servicos.repository"
import { Servico, CriarServico } from "../types/servicos"

class ServicoService {
    async getAll(): Promise<Servico[]> {
        return servicoRepository.getAll()
    }

    async getById(id: string): Promise<Servico> {
        const registro = await servicoRepository.getById(id)
        if (!registro) {
            throw new Error("Registro não encontrado")
        }
        return registro
    }

    async create(dados: CriarServico): Promise<Servico> {
        return servicoRepository.create(dados)
    }

    async update(id: string, dados: Partial<CriarServico>): Promise<Servico> {
        const registro = await servicoRepository.update(id, dados)
        if (!registro) {
            throw new Error("Registro não encontrado")
        }
        return registro
    }

    async delete(id: string): Promise<Servico> {
        const registro = await servicoRepository.delete(id)
        if (!registro) {
            throw new Error("Registro não encontrado")
        }
        return registro
    }

    async ativar(id: string): Promise<Servico> {
        const registro = await servicoRepository.ativar(id)
        if (!registro) {
            throw new Error("Registro não encontrado")
        }
        return registro
    }

    async inativar(id: string): Promise<Servico> {
        const registro = await servicoRepository.inativar(id)
        if (!registro) {
            throw new Error("Registro não encontrado")
        }
        return registro
    }
}

export const servicoService = new ServicoService()
