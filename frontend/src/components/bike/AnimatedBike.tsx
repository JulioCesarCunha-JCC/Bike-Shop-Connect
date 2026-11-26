/* Bike Shop Connect - Bike animada em 3D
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
  Bike em SVG com camadas de profundidade, rodas girando e inclinação pelo mouse.
  Esperado: Bike verde, amarela e azul girando ao fundo da home.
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
  Criação do componente com três camadas e animação.

 */

import { useEffect, useRef } from 'react';
import './AnimatedBike.css';

function BikeShape() {
  return (
    <g>
      <g className="bike_wheel">
        <circle cx="190" cy="300" r="105" fill="none" stroke="url(#bike_gradient_blue)" strokeWidth="12" />
        <circle cx="190" cy="300" r="92" fill="none" stroke="url(#bike_gradient_green)" strokeWidth="3" />
        <path d="M190 208V392M98 300H282M125 235L255 365M125 365L255 235" stroke="url(#bike_gradient_green)" strokeWidth="2.5" />
       </g>
      <g className="bike_wheel">
        <circle cx="520" cy="300" r="105" fill="none" stroke="url(#bike_gradient_blue)" strokeWidth="12" />
        <circle cx="520" cy="300" r="92" fill="none" stroke="url(#bike_gradient_green)" strokeWidth="3" />
        <path d="M520 208V392M428 300H612M455 235L585 365M455 365L585 235" stroke="url(#bike_gradient_green)" strokeWidth="2.5" />
       </g>
      <path d="M190 300L335 300L305 175L460 165L335 300M190 300L305 175M460 165L520 300" fill="none" stroke="url(#bike_gradient_green)" strokeWidth="12" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M460 165L450 135M425 128Q465 120 485 140M305 175L298 148" fill="none" stroke="url(#bike_gradient_blue)" strokeWidth="9" strokeLinecap="round" />
      <path d="M272 142Q300 132 332 146L326 156L278 154Z" fill="url(#bike_gradient_blue)" />
      <circle cx="335" cy="300" r="20" fill="none" stroke="url(#bike_gradient_blue)" strokeWidth="7" />
      <g className="bike_pedal">
        <path d="M335 262V338" stroke="url(#bike_gradient_green)" strokeWidth="7" strokeLinecap="round" />
        <rect x="321" y="254" width="28" height="9" rx="3" fill="url(#bike_gradient_blue)" />
        <rect x="321" y="337" width="28" height="9" rx="3" fill="url(#bike_gradient_blue)" />
       </g>
     </g>
   );
 }

function AnimatedBike() {
  const bike_rig_reference = useRef<HTMLDivElement>(null);

  useEffect(() => {
    function handle_pointer_move(pointer_event: PointerEvent) {
      const bike_rig_element = bike_rig_reference.current;
      if (!bike_rig_element) {
        return;
       }
      const horizontal_tilt_in_degrees = (pointer_event.clientX / window.innerWidth - 0.5) * 10;
      const vertical_tilt_in_degrees = (pointer_event.clientY / window.innerHeight - 0.5) * -8;
      bike_rig_element.style.setProperty('--tilt_x', `${horizontal_tilt_in_degrees}deg`);
      bike_rig_element.style.setProperty('--tilt_y', `${vertical_tilt_in_degrees}deg`);
     }

    window.addEventListener('pointermove', handle_pointer_move);

    return () => {
      window.removeEventListener('pointermove', handle_pointer_move);
     };
   }, []);

  return (
    <div className="bike_stage" aria-hidden="true">
      <svg className="bike_definitions" width="0" height="0">
        <defs>
          <linearGradient id="bike_gradient_green" gradientUnits="userSpaceOnUse" x1="80" y1="400" x2="620" y2="100">
            <stop offset="0" stopColor="#0E9F4B" />
            <stop offset="1" stopColor="#FFD60A" />
           </linearGradient>
          <linearGradient id="bike_gradient_blue" gradientUnits="userSpaceOnUse" x1="80" y1="400" x2="620" y2="100">
            <stop offset="0" stopColor="#2563FF" />
            <stop offset="1" stopColor="#7FB0FF" />
           </linearGradient>
         </defs>
       </svg>
      <div className="bike_rig" ref={bike_rig_reference}>
        <svg className="bike_layer bike_layer_back" viewBox="0 0 700 420">
          <BikeShape />
         </svg>
        <svg className="bike_layer bike_layer_middle" viewBox="0 0 700 420">
          <BikeShape />
         </svg>
        <svg className="bike_layer bike_layer_front" viewBox="0 0 700 420">
          <BikeShape />
          <g>
            <line className="bike_wind_line" x1="690" y1="150" x2="760" y2="150" stroke="url(#bike_gradient_green)" />
            <line className="bike_wind_line" x1="700" y1="210" x2="790" y2="210" stroke="url(#bike_gradient_green)" />
            <line className="bike_wind_line" x1="680" y1="270" x2="750" y2="270" stroke="url(#bike_gradient_green)" />
           </g>
         </svg>
       </div>
     </div>
   );
 }

export default AnimatedBike;
