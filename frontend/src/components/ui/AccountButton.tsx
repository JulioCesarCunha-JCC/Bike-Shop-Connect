/* Bike Shop Connect - Botão de conta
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
  Botão de conta em vidro com avatar azul.
  Esperado: Levar o usuário para a página de login.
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
  Criação do componente.

 */

import { Link } from 'react-router-dom';
import './AccountButton.css';

function AccountButton() {
  return (
    <Link to="/login" className="account_button glass_surface" aria-label="Minha conta">
      <span className="account_avatar">
        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#fff" strokeWidth="2" strokeLinecap="round" aria-hidden="true">
          <circle cx="12" cy="8" r="4" />
          <path d="M4 21c1-4.5 4-6 8-6s7 1.5 8 6" />
         </svg>
       </span>
      Entrar
     </Link>
   );
 }

export default AccountButton;
