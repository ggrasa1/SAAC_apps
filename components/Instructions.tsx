
import React from 'react';

const Instructions: React.FC = () => {
  return (
    <div className="mt-8 bg-white/10 backdrop-blur rounded-lg p-6 shadow-xl text-white max-w-4xl mx-auto">
      <h3 className="text-xl font-semibold mb-3">Com utilitzar:</h3>
      <ul className="space-y-2 list-disc list-inside">
        <li>Utilitza els botons per navegar entre les targetes</li>
        <li>Clica sobre la targeta per veure la resposta</li>
        <li>Pregunta als estudiants què creuen que és cada exemple abans de revelar la resposta</li>
        <li>Per les targetes de sons, pots reproduir l'àudio des del teu dispositiu si vols</li>
        <li>Fes servir les tecles de fletxa (← →) per navegar i la barra espaiadora per girar la targeta.</li>
      </ul>
    </div>
  );
};

export default Instructions;
