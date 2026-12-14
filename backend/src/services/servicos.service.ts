import { servicoRepository } from "../repositories/servicos.repository"
import { Servico, CriarServico } from "../types/servicos"

class ServicoService {
    async getAll(): Promise<Servico[]> {
        return servicoRepository.getAll()
    }

    async getById(id: string): Promise<Servico> {
        const servico = await servicoRepository.getById(id)
        if (!servico) throw new Error("Registro não encontrado")
        return servico
    }

    async create(dados: CriarServico): Promise<Servico> {
        return servicoRepository.create(dados)
    }

    async update(id: string, dados: Partial<CriarServico>): Promise<Servico> {
        const servico = await servicoRepository.update(id, dados)
        if (!servico) throw new Error("Registro não encontrado")
        return servico
    }

    async delete(id: string): Promise<Servico> {
        const servico = await servicoRepository.delete(id)
        if (!servico) throw new Error("Registro não encontrado")
        return servico
    }

    async ativar(id: string): Promise<Servico> {
        return this.update(id, { ativo: true })
    }

    async inativar(id: string): Promise<Servico> {
        return this.update(id, { ativo: false })
    }
}

export const servicoService = new ServicoService()
