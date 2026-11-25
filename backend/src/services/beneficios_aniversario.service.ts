import { beneficioAniversarioRepository } from "../repositories/beneficios_aniversario.repository"
import { BeneficioAniversario, CriarBeneficioAniversario, AtualizarBeneficioAniversario } from "../types/beneficios_aniversario"

class BeneficioAniversarioService {
    async getAll(): Promise<BeneficioAniversario[]> {
        return beneficioAniversarioRepository.getAll()
    }

    async getById(id: string): Promise<BeneficioAniversario> {
        const beneficio = await beneficioAniversarioRepository.getById(id)
        if (!beneficio) {
            throw new Error("Benefício não encontrado")
        }
        return beneficio
    }

    async create(dados: CriarBeneficioAniversario): Promise<BeneficioAniversario> {
        return beneficioAniversarioRepository.create(dados)
    }

    async update(id: string, dados: AtualizarBeneficioAniversario): Promise<BeneficioAniversario> {
        const beneficio = await beneficioAniversarioRepository.update(id, dados)
        if (!beneficio) {
            throw new Error("Benefício não encontrado")
        }
        return beneficio
    }

    async delete(id: string): Promise<BeneficioAniversario> {
        const beneficio = await beneficioAniversarioRepository.delete(id)
        if (!beneficio) {
            throw new Error("Benefício não encontrado")
        }
        return beneficio
    }
}

export const beneficioAniversarioService = new BeneficioAniversarioService()
