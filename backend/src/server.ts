import express from "express"
import cors from "cors"
import { usersRouter } from "./routes/users.routes"
import { servicoRoute } from "./routes/servicos.routes"
import { produtoRouter } from "./routes/produtos.routes"
import { planoRouter } from "./routes/plano.routes"
import { horarioRouter } from "./routes/horarios.routes"
import { agendamentoRouter } from "./routes/agendamentos.routes"
import { agendamentoServicoRouter } from "./routes/agendamento_servicos.routes"
import { vendaRouter } from "./routes/vendas.routes"
import { vendaItemRouter } from "./routes/venda_itens.routes"
import { assinaturaRouter } from "./routes/assinaturas.routes"
import { beneficioAniversarioRouter } from "./routes/beneficios_aniversario.routes"
import { authRoutes } from "./routes/auth.routes"
import { ensureAuth } from "./middleware/authmiddleware"

const port = process.env.PORT || 3000

export const app = express()

app.use(cors())
app.use(express.json())

// Rotas públicas
app.use("/auth", authRoutes)
app.use("/users", usersRouter)

// Middleware de autenticação para as rotas protegidas
app.use(ensureAuth)

// Rotas protegidas
app.use("/services", servicoRoute)
app.use("/products", produtoRouter)
app.use("/plans", planoRouter)
app.use("/schedules", horarioRouter)
app.use("/appointments", agendamentoRouter)
app.use("/appointment-services", agendamentoServicoRouter)
app.use("/sales", vendaRouter)
app.use("/sale-items", vendaItemRouter)
app.use("/subscriptions", assinaturaRouter)
app.use("/birthday-benefits", beneficioAniversarioRouter)

app.listen(port, () => {
    console.log(`API rodando em http://localhost:${port}`)
})
