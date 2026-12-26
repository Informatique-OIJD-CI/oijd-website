import { useState } from 'react';
import { ArrowRight } from './Arrow.jsx';

const LIEN_LINKEDIN = 'https://www.linkedin.com/feed/update/urn:li:ugcPost:7532480910911434752';

/**
 * Vidéo de présentation de l'OIJD (format vertical 720×1280) montrée en mode paysage :
 * cadre 16:9, la vidéo au centre sur toute la hauteur, l'image de couverture floutée en fond.
 * Si le fichier n'est pas encore dans public/videos, on renvoie vers la publication LinkedIn.
 */
export default function VideoPresentation({ className = '' }) {
  const [absente, setAbsente] = useState(false);
  return (
    <figure className={`m-0 flex flex-col gap-3 ${className}`}>
      <div className="relative aspect-video w-full overflow-hidden rounded-[24px] bg-sous-bois ring-1 ring-white/10">
        <img src="/videos/oijd-presentation.jpg" alt="" aria-hidden="true" className="absolute inset-0 h-full w-full scale-110 object-cover opacity-60 blur-2xl" />
        <span aria-hidden="true" className="absolute inset-0 bg-foret/40" />
        {absente ? (
          <a href={LIEN_LINKEDIN} target="_blank" rel="noreferrer" className="group absolute inset-0 grid place-items-center">
            <span className="inline-flex items-center gap-2 rounded-full bg-white px-5 py-3 text-[14px] font-bold text-foret">
              Voir la vidéo sur LinkedIn <ArrowRight className="transition-transform group-hover:translate-x-1" />
            </span>
          </a>
        ) : (
          <video
            controls
            playsInline
            preload="metadata"
            poster="/videos/oijd-presentation.jpg"
            onError={() => setAbsente(true)}
            className="relative mx-auto block h-full w-auto max-w-full bg-black"
          >
            <source src="/videos/oijd-presentation.mp4" type="video/mp4" onError={() => setAbsente(true)} />
          </video>
        )}
      </div>
      <figcaption className="text-[13px] text-brume-claire">L'essentiel sur l'OIJD en 1 min 30 : son histoire, ses missions et comment nous rejoindre.</figcaption>
    </figure>
  );
}
