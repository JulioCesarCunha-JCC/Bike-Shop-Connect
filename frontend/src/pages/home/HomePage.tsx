/* Bike Shop Connect - Página inicial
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
  Página inicial com bike animada, busca e botão de conta.
  Esperado: Mostrar a bike ao fundo, a busca à esquerda e a conta à direita.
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
import AnimatedBike from '../../components/bike/AnimatedBike';
import AccountButton from '../../components/ui/AccountButton';
import GlassSearchBar from '../../components/ui/GlassSearchBar';
import './HomePage.css';

function HomePage() {
  const [search_feedback, set_search_feedback] = useState('');

  function handle_search(search_text: string) {
    set_search_feedback(search_text ? `Busca por “${search_text}” em breve.` : '');
   }

  return (
    <main className="home_page">
      <header className="home_top_bar">
        <GlassSearchBar placeholder_text="Buscar trilhas, lojas, grupos" on_search={handle_search} />
        <AccountButton />
       </header>
      <AnimatedBike />
      <section className="home_copy">
        <div className="home_brand">
          <span className="brand_mark" />
          Bike Shop Connect
         </div>
        <h1 className="home_title">Sua próxima trilha começa aqui.</h1>
        <p className="home_description">Encontre bikes, lojas e grupos de pedal em São Paulo e conecte-se com quem pedala como você.</p>
        {search_feedback ? <p className="home_feedback" role="status">{search_feedback}</p> : null}
       </section>
     </main>
   );
 }

export default HomePage;
