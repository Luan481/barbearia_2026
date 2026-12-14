export type NomeErro = "ValidationError" | "ConflictError" | "NotFoundError"

export function criarErro(nome: NomeErro, mensagem: string): Error {
    const erro = new Error(mensagem)
    erro.name = nome
    return erro
}
