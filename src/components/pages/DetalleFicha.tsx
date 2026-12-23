import React, { useState } from 'react';
import { ArrowLeft } from 'lucide-react';
import { translations } from '@locales/translations';
import Navbar from '@components/Navbar';
import Footer from '@components/Footer';
import JoinModal from '@components/JoinModal';

// Ficha informativa de la Biblioteca abierta (src/content/fichas). Solo existe en español.
const DetalleFicha: React.FC<{ title: string; etiqueta: string; autora: { nombre: string; url: string; bio: string }; children: React.ReactNode }> = ({ title, etiqueta, autora, children }) => {
  const t = translations.es;
  const [showModal, setShowModal] = useState(false);

  return (
    <>
      <Navbar lang="es" />
      <main className="max-w-3xl mx-auto px-6 pt-32 md:pt-40 pb-20">
        <a
          href="/biblioteca"
          className="inline-flex items-center gap-2 py-1 mb-8 text-neutral-600 dark:text-secundarios-light hover:text-principal-texto transition-colors text-sm font-semibold uppercase font-sans"
        >
          <ArrowLeft size={16} aria-hidden="true" />
          Volver a la biblioteca
        </a>
        <p className="!font-sans !text-base font-bold !mb-3 text-principal-texto">{etiqueta}</p>
        <h1 className="como-h2 !text-3xl md:!text-5xl !leading-tight !mb-8 text-balance text-secundarios-dark dark:text-secundarios-light">
          {title}
        </h1>
        <article className="prose dark:prose-invert max-w-none leading-relaxed font-serif">
          <div className="markdown-body ficha">{children}</div>
        </article>
        {/* Autoría, como en las editoriales (DetallePaperWrapper) */}
        <div className="border-t-3 border-principal pt-4 mt-10 text-neutral-600 dark:text-neutral-400">
          <p className="!font-sans !text-base !leading-snug !mb-1">
            <strong>{t.biblioteca.writtenBy}:</strong>{' '}
            <a href={autora.url} target="_blank" rel="noopener noreferrer" className="underline hover:text-principal-texto">
              {autora.nombre}
              <span className="sr-only"> (se abre en una pestaña nueva)</span>
            </a>
          </p>
          <p className="!font-sans !text-sm !leading-snug !mb-0">{autora.bio}</p>
        </div>
      </main>
      <JoinModal
        isOpen={showModal}
        onClose={() => setShowModal(false)}
        lang="es"
        title={t.subscribe.title}
        subtitle={t.subscribe.subtitle}
        action="https://script.google.com/macros/s/AKfycbwYyiRXPZdeFNO1ybtrnd5xa9ndfNvIfXr-e7rF0HsfKcz4eWckOsswSD9yoEO_87w63g/exec"
        subject="Nuevo suscriptor desde Ficha informativa"
        successMessage="Te hemos registrado correctamente."
      />
      <Footer lang="es" onSubscribeClick={() => setShowModal(true)} />
    </>
  );
};

export default DetalleFicha;
