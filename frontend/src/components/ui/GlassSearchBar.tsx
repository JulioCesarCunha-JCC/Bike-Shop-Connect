/* Bike Shop Connect - Barra de busca em vidro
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
  Barra de busca com efeito de vidro.
  Esperado: Guardar o texto digitado e avisar a página ao enviar.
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

import { useState } from 'react';
import type { ChangeEvent, FormEvent } from 'react';
import './GlassSearchBar.css';

type GlassSearchBarProps = {
  placeholder_text: string;
  on_search: (search_text: string) => void;
 };

function GlassSearchBar({ placeholder_text, on_search }: GlassSearchBarProps) {
  const [search_text, set_search_text] = useState('');

  function handle_change(change_event: ChangeEvent<HTMLInputElement>) {
    set_search_text(change_event.target.value);
   }

  function handle_submit(submit_event: FormEvent<HTMLFormElement>) {
    submit_event.preventDefault();
    on_search(search_text.trim());
   }

  return (
    <form className="glass_search_bar glass_surface" role="search" onSubmit={handle_submit}>
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#fff" strokeWidth="2" strokeLinecap="round" aria-hidden="true">
        <circle cx="11" cy="11" r="7" />
        <path d="M20 20l-4-4" />
       </svg>
      <input type="search" className="glass_search_input" value={search_text} placeholder={placeholder_text} aria-label="Buscar" onChange={handle_change} />
     </form>
   );
 }

export default GlassSearchBar;
