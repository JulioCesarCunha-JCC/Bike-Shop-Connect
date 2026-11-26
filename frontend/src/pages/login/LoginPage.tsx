/* Bike Shop Connect - Página de login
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
  Página de login com e-mail e senha.
  Esperado: Mostrar o formulário e avisar que a API ainda não está conectada.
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
  Criação da página.

 */

import { useState } from 'react';
import type { ChangeEvent, FormEvent } from 'react';
import { Link } from 'react-router-dom';
import './LoginPage.css';

function LoginPage() {
  const [email_text, set_email_text] = useState('');
  const [password_text, set_password_text] = useState('');
  const [login_message, set_login_message] = useState('');

  function handle_email_change(change_event: ChangeEvent<HTMLInputElement>) {
    set_email_text(change_event.target.value);
   }

  function handle_password_change(change_event: ChangeEvent<HTMLInputElement>) {
    set_password_text(change_event.target.value);
   }

  function handle_submit(submit_event: FormEvent<HTMLFormElement>) {
    submit_event.preventDefault();
    set_login_message('O login ainda não está conectado à API. Em breve!');
   }

  return (
    <main className="login_page">
      <form className="login_card" onSubmit={handle_submit}>
        <Link to="/" className="login_brand">
          <span className="brand_mark" />
          Bike Shop Connect
         </Link>
        <h1 className="login_title">Entrar</h1>
        <label className="login_field">
          <span>E-mail</span>
          <input type="email" className="login_input" value={email_text} autoComplete="email" required onChange={handle_email_change} />
         </label>
        <label className="login_field">
          <span>Senha</span>
          <input type="password" className="login_input" value={password_text} autoComplete="current-password" required onChange={handle_password_change} />
         </label>
        <button type="submit" className="login_button">Entrar</button>
        {login_message ? <p className="login_message" role="status">{login_message}</p> : null}
       </form>
     </main>
   );
 }

export default LoginPage;
