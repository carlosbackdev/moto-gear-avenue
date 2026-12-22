import { Wrench } from 'lucide-react';

const STEPS = [
  'Pasa el cable bajo la tapa lateral hacia el cuadro',
  'Conecta el lector al conector de diagnóstico',
  'Fija el soporte (el velcro permite retirarlo)',
  'Comprueba que la pantalla enciende',
];

/** Installation walkthrough shown on the onboard computer product page, before the reviews. */
export function InstallVideo() {
  return (
    <section aria-labelledby="install-video-title" className="mb-12">
      <div className="grid grid-cols-1 items-center gap-8 rounded-2xl border bg-card p-6 md:grid-cols-[minmax(0,320px)_1fr] md:p-8">
        <video
          controls
          playsInline
          preload="none"
          poster="/media/motogear-montaje-poster.webp"
          aria-label="Vídeo de montaje de MotoGear en una Kawasaki"
          className="mx-auto aspect-[9/16] max-h-[560px] w-full max-w-[320px] rounded-xl bg-black object-contain"
        >
          <source src="/media/motogear-montaje.mp4" type="video/mp4" />
          <a href="/media/motogear-montaje.mp4">Ver el vídeo de montaje de MotoGear</a>
        </video>

        <div className="space-y-5">
          <div className="flex items-center gap-2 text-sm font-medium text-primary">
            <Wrench className="h-4 w-4" />
            Instalación en 30 segundos
          </div>
          <h2 id="install-video-title" className="text-2xl font-bold md:text-3xl">
            Así se monta en tu moto
          </h2>
          <p className="text-muted-foreground">
            Sin cortar cables ni tocar la instalación original: se conecta al conector de diagnóstico de la moto.
          </p>
          <ol className="space-y-3">
            {STEPS.map((step, i) => (
              <li key={step} className="flex items-start gap-3">
                <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-primary text-sm font-semibold text-primary-foreground">
                  {i + 1}
                </span>
                <span className="pt-0.5">{step}</span>
              </li>
            ))}
          </ol>
          <figure className="grid gap-4 rounded-xl border bg-muted/40 p-3 sm:grid-cols-[8rem_1fr] sm:items-center">
            <img
              src="/media/motogear-soporte-manillar.webp"
              alt="Soporte MotoGear con abrazadera de manillar y base para la pantalla sobre el depósito de una Kawasaki."
              width={1086}
              height={1448}
              loading="lazy"
              decoding="async"
              className="aspect-[4/3] w-full rounded-lg object-cover object-center"
            />
            <figcaption className="space-y-1">
              <h3 className="font-semibold">Soporte de manillar</h3>
              <p className="text-sm leading-relaxed text-muted-foreground">
                El nuevo soporte de abrazadera permite colocar la pantalla junto al cuadro. Comprueba el diámetro del
                manillar y el espacio disponible para que no interfiera con los mandos ni con el giro de la dirección.
              </p>
            </figcaption>
          </figure>
        </div>
      </div>
    </section>
  );
}
