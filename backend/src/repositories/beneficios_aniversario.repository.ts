import { banco } from "../database/connection"
import { BeneficioAniversario, CriarBeneficioAniversario, AtualizarBeneficioAniversario } from "../types/beneficios_aniversario"

class BeneficiosAniversarioRepository {
    async getAll(): Promise<BeneficioAniversario[]> {
        return banco<BeneficioAniversario>("beneficios_aniversario").select("*")
    }

    async getById(id: string): Promise<BeneficioAniversario | undefined> {
        const [beneficio] = await banco<BeneficioAniversario>("beneficios_aniversario").where({ id }).select("*")
        return beneficio
    }

    async create(dados: CriarBeneficioAniversario): Promise<BeneficioAniversario> {
        const [beneficioCriado] = await banco<BeneficioAniversario>("beneficios_aniversario")
            .insert({
                cliente_id: dados.cliente_id,
                ano: dados.ano,
                utilizado: dados.utilizado ?? false,
            })
            .returning("*")

        if (!beneficioCriado) {
            throw new Error("O banco não retornou o benefício de aniversário cadastrado")
        }
        return beneficioCriado
    }

    async update(id: string, dados: AtualizarBeneficioAniversario): Promise<BeneficioAniversario | undefined> {
        const [beneficioAtualizado] = await banco<BeneficioAniversario>("beneficios_aniversario").where({ id }).update(dados).returning("*")
        return beneficioAtualizado
    }

    async delete(id: string): Promise<BeneficioAniversario | undefined> {
        const [beneficioDeletado] = await banco<BeneficioAniversario>("beneficios_aniversario").where({ id }).delete().returning("*")
        return beneficioDeletado
    }
}

export const beneficioAniversarioRepository = new BeneficiosAniversarioRepository()
