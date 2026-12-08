import { BrowserRouter, Route, Routes as RouterRoutes } from "react-router-dom";

import { LoginPage } from "../features/auth";
import { RegisterPage } from "../features/register";
import { DashboardPage } from "../features/dashboard";
import { NovoAgendamentoPage } from "../features/agendamentos";
import { PrivateRoute } from "./private-route";

export const Routes = () => {
  return (
    <BrowserRouter>
      <RouterRoutes>
        <Route path="/login" element={<LoginPage />} />
        <Route path="/register" element={<RegisterPage />} />

        <Route element={<PrivateRoute />}>
          <Route path="/" element={<DashboardPage />} />
          <Route path="/agendar" element={<NovoAgendamentoPage />} />
        </Route>
      </RouterRoutes>
    </BrowserRouter>
  );
};
