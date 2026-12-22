const photos = [
  {
    src: '/media/motogear-gps.webp',
    alt: 'MotoGear muestra una flecha de Google Maps, la hora de llegada, la marcha y la temperatura del motor.',
    caption: 'Indicaciones de Google Maps (solo en Android)',
  },
  {
    src: '/media/motogear-musica.webp',
    alt: 'MotoGear muestra el artista y la canción junto a la marcha y la temperatura del motor.',
    caption: 'Canción y artista en reproducción',
  },
];

export function ConnectedScreenPhotos() {
  return (
    <div className="grid min-w-0 grid-cols-2 gap-3">
      {photos.map(({ src, alt, caption }) => (
        <figure key={src} className="overflow-hidden rounded-xl border border-border bg-card">
          <img
            src={src}
            alt={alt}
            width={1086}
            height={1448}
            loading="lazy"
            decoding="async"
            className="aspect-square w-full object-cover object-[center_66%]"
          />
          <figcaption className="px-3 py-2 text-xs leading-relaxed text-muted-foreground">
            {caption}
          </figcaption>
        </figure>
      ))}
    </div>
  );
}
