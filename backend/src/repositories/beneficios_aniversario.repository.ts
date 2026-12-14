import { banco } from "../database/connection"
import { BeneficioAniversario, CriarBeneficioAniversario, AtualizarBeneficioAniversario } from "../types/beneficios_aniversario"

class BeneficiosAniversarioRepository {
    async getAll(): Promise<BeneficioAniversario[]> {
        return banco<BeneficioAniversario>("beneficios_aniversario").select("*")
    }

    async getById(id: string): Promise<BeneficioAniversario | undefined> {
        return banco<BeneficioAniversario>("beneficios_aniversario").where({ id }).first()
    }

    async create(dados: CriarBeneficioAniversario): Promise<BeneficioAniversario> {
        const [criado] = await banco<BeneficioAniversario>("beneficios_aniversario")
            .insert({
                cliente_id: dados.cliente_id,
                ano: dados.ano,
                utilizado: dados.utilizado ?? false,
            })
            .returning("*")
        return criado
    }

    async update(id: string, dados: AtualizarBeneficioAniversario): Promise<BeneficioAniversario | undefined> {
        const [atualizado] = await banco<BeneficioAniversario>("beneficios_aniversario").where({ id }).update(dados).returning("*")
        return atualizado
    }

    async delete(id: string): Promise<BeneficioAniversario | undefined> {
        const [deletado] = await banco<BeneficioAniversario>("beneficios_aniversario").where({ id }).delete().returning("*")
        return deletado
    }
}

export const beneficioAniversarioRepository = new BeneficiosAniversarioRepository()
