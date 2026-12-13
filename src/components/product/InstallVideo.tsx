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
        </div>
      </div>
    </section>
  );
}
