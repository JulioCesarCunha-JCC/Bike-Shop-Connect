/* Bike Shop Connect - Rotas do aplicativo
 -------------------------------------------------------------------------------
  Autor: Julio César Acacio Cunha
  Manutenção: ---
  Email para contato: julio.cunha@edu.senai.br
 -------------------------------------------------------------------------------
  Temporada 2026-2027
  Equipe Mentes Do Futuro
  Olimpiada Brasileira De Robotica
  Modalidade Pratica Nivel 2
 -------------------------------------------------------------------------------
  Define as rotas das páginas.
  Esperado: Rota / abre a home, /login abre o login e qualquer outra volta para a home.
  Status: Verificado com TypeScript e renderização de teste; falta validar com npm run dev.
  Resultado: ---
 -------------------------------------------------------------------------------
  Dicionario de Versionamento
  V. = Versão
  0. = Primeira versão
  0.0.X = Implementação no versionamento
  -----------------------------------------------------------------------------
  Historico de versionamento
  _____________________________________________________________________________
  Versão: 1.0.0
  Data: 15/11/2026
  Descrição:
  Criação das rotas home e login.

 */

import { Navigate, Route, Routes } from 'react-router-dom';
import HomePage from '../pages/home/HomePage';
import LoginPage from '../pages/login/LoginPage';

function App() {
  return (
    <Routes>
      <Route path="/" element={<HomePage />} />
      <Route path="/login" element={<LoginPage />} />
      <Route path="*" element={<Navigate to="/" replace />} />
     </Routes>
   );
 }

export default App;
