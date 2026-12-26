const URN = 'urn:li:ugcPost:7532480910911434752';
const LIEN_LINKEDIN = `https://www.linkedin.com/feed/update/${URN}`;
const EMBED_LINKEDIN = `https://www.linkedin.com/embed/feed/update/${URN}?compact=1`;

/**
 * Vidéo de présentation de l'OIJD, lue depuis la publication LinkedIn (lecteur intégré).
 * Cadre paysage 16:9 ; l'image de couverture floutée remplit le fond pendant le chargement.
 */
export default function VideoPresentation({ className = '' }) {
  return (
    <figure className={`m-0 flex flex-col gap-3 ${className}`}>
      <div className="relative aspect-video w-full overflow-hidden rounded-[24px] bg-nuit shadow-[0_40px_80px_-40px_rgba(28,25,22,.6)] ring-4 ring-white">
        <img src="/videos/oijd-presentation.jpg" alt="" aria-hidden="true" className="absolute inset-0 h-full w-full scale-110 object-cover opacity-60 blur-2xl" />
        <iframe
          src={EMBED_LINKEDIN}
          title="Vidéo de présentation de l'OIJD"
          loading="lazy"
          allowFullScreen
          allow="autoplay; encrypted-media; fullscreen; picture-in-picture"
          className="absolute inset-0 h-full w-full border-0"
        />
      </div>
      <figcaption className="text-center text-[14px] text-white/90">
        L'essentiel sur l'OIJD en 1 min 30 : son histoire, ses missions et comment nous rejoindre.{' '}
        <a href={LIEN_LINKEDIN} target="_blank" rel="noreferrer" className="font-semibold underline underline-offset-2 hover:text-white">
          Voir sur LinkedIn
        </a>
      </figcaption>
    </figure>
  );
}
