/** Emplacement photo : affiche l'image si elle existe, sinon un cadre légendé. */
export default function Photo({ src, alt = '', label, className = '', tone = 'clair' }) {
  if (src) return <img src={src} alt={alt} className={`h-full w-full object-cover ${className}`} loading="lazy" />;
  const tones = {
    clair: 'bg-[#E3EADF] text-mousse',
    sombre: 'bg-white/10 text-white',
  };
  return (
    <div className={`flex h-full w-full items-center justify-center text-[13px] ${tones[tone]} ${className}`}>{label}</div>
  );
}
