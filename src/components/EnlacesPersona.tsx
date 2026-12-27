import React from 'react';
import { FaLinkedin, FaGlobe } from "react-icons/fa";
import { nombreVisible, type MiembroEquipo } from '@data/equipo';

// Web y LinkedIn de una persona del equipo, si los tiene (src/data/equipo.ts). Lo usan /equipo y /delegaciones/madrid.
const EnlacesPersona: React.FC<{ persona: MiembroEquipo; lang: 'es' | 'en' }> = ({ persona, lang }) => (
  <div className="shrink-0 -mr-1 flex items-center">
    {persona.web && (
      <a
        href={persona.web}
        target="_blank"
        rel="noopener noreferrer"
        aria-label={`Web · ${nombreVisible(persona, lang)}`}
        className="p-1 text-secundarios-dark/80 dark:text-secundarios-light/80 hover:text-principal dark:hover:text-principal transition-colors"
      >
        <FaGlobe className="w-5 h-5" />
      </a>
    )}
    {persona.linkedin && (
      <a
        href={persona.linkedin}
        target="_blank"
        rel="noopener noreferrer"
        aria-label={`LinkedIn · ${nombreVisible(persona, lang)}`}
        className="p-1 text-secundarios-dark/80 dark:text-secundarios-light/80 hover:text-principal dark:hover:text-principal transition-colors"
      >
        <FaLinkedin className="w-5 h-5" />
      </a>
    )}
  </div>
);

export default EnlacesPersona;
