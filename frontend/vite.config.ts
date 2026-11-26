/* Bike Shop Connect - Configuração do Vite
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
  Configuração do Vite com o plugin do React.
  Esperado: Servidor de desenvolvimento na porta 5173, acessível também pelo Docker.
  Status: Escrito, aguardando teste (npm install e npm run dev).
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
  Criação da configuração com host liberado para o Docker.

 */

import react from '@vitejs/plugin-react';
import { defineConfig } from 'vite';

// https://vite.dev/config/
export default defineConfig({
  plugins: [react()],
  server: {
    host: true,
    port: 5173,
   },
 });
