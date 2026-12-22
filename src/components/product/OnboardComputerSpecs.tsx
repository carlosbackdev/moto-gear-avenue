import { COMPATIBLE_MODELS } from '@/lib/onboard-computer';
import {
  BatteryCharging,
  Cable,
  CheckCircle2,
  Cpu,
  Gauge,
  LayoutDashboard,
  ShieldCheck,
  Smartphone,
  Stethoscope,
  Wrench,
  Zap,
} from 'lucide-react';
import { DeviceVideo } from '@/components/product/DeviceVideo';
import { ConnectedScreenPhotos } from '@/components/product/ConnectedScreenPhotos';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';

const SPEC_ROWS: Array<[string, string]> = [
  ['Conexión', 'Directa al conector de diagnóstico Kawasaki de 4 pines, plug & play.'],
  ['Procesador', 'ESP32-S3 con WiFi / Bluetooth y pantalla integrada.'],
  ['Pantalla', 'Pantalla TFT en color con distintas vistas de telemetría.'],
  ['Protocolo', 'Lectura ECU: Kawasaki KDS / KWP2000 sobre K-Line.'],
  ['Alimentación', 'Desde la propia moto a través del conector de diagnóstico.'],
  ['Protección eléctrica', 'Fusible, diodo y supresor TVS para el entorno eléctrico de una motocicleta.'],
  ['Respaldo', 'Supercondensador para reducir reinicios ante microcaídas de tensión durante el arranque.'],
  ['Funcionamiento', 'Autónomo: la telemetría continúa aunque no haya un móvil conectado.'],
  ['Montaje', 'El soporte de abrazadera para el manillar es una opción de instalación.'],
];

const HIGHLIGHTS = [
  { icon: LayoutDashboard, label: 'Pantalla propia', detail: 'El móvil no es obligatorio' },
  { icon: Cable, label: 'Plug & play', detail: 'Conector Kawasaki de 4 pines' },
  { icon: Cpu, label: 'ESP32-S3', detail: 'Procesamiento dentro del equipo' },
  { icon: BatteryCharging, label: 'Protegido', detail: 'TVS, fusible y respaldo' },
];

const DEVICE_FUNCTIONS = [
  'Perfiles de marcha y telemetría configurados para distintos usos.',
  'Marcha engranada, RPM, velocidad, voltaje de batería y acelerador.',
  'Temperatura de refrigerante, admisión y otros sensores disponibles.',
  'Valores calculados como consumo estimado, como referencia orientativa, no como medición directa del combustible.',
  'Indicador de averías según el último escaneo de la ECU.',
];

const APP_FUNCTIONS = [
  'Lectura completa de DTC con descripción y contexto del fallo.',
  'Borrado de DTC y nueva lectura para confirmar el resultado.',
  'Acceso a recomendaciones de diagnóstico y documentación asociada.',
  'Configuración de pantallas, perfiles y datos visibles en el dispositivo.',
  'Mantenimientos, recordatorios, históricos y analítica ampliada.',
  'Indicaciones GPS de Google Maps y hora estimada de llegada en MotoGear (solo en Android).',
  'Canción y artista en reproducción y notificaciones del móvil en la pantalla de MotoGear.',
];

const COMPATIBILITY = COMPATIBLE_MODELS.map(({ model, years }) => [model, years, 'Compatible'] as const);

function FeatureList({ items }: { items: string[] }) {
  return (
    <ul className="space-y-3">
      {items.map((item) => (
        <li key={item} className="flex gap-3 text-sm leading-relaxed text-foreground/75">
          <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-primary" />
          {item}
        </li>
      ))}
    </ul>
  );
}

export function OnboardComputerSpecs() {
  return (
    <>
      <Card className="overflow-hidden border-black/8 bg-[#101111] text-white lg:col-span-2">
        <div className="grid lg:grid-cols-[1.08fr_0.92fr]">
          <div className="flex items-center justify-center bg-black px-5 py-6 sm:px-8">
            <DeviceVideo />
          </div>
          <div className="flex flex-col justify-center p-7 sm:p-9">
            <div className="text-xs font-semibold uppercase tracking-[0.18em] text-primary">Producto autónomo</div>
            <h2 className="mt-4 font-display text-3xl font-semibold leading-tight">
              El ordenador de a bordo funciona sin la app.
            </h2>
            <p className="mt-5 text-sm leading-relaxed text-white/60">
              Consulta la marcha, la temperatura del refrigerante y el voltaje de la batería en la pantalla integrada.
              Al conectar el móvil puedes añadir indicaciones GPS (solo en Android), música y notificaciones, además
              de consultar el diagnóstico y personalizar los datos que ves en pantalla.
            </p>
            <div className="mt-7 flex flex-wrap gap-2">
              {['Pantalla integrada', 'Perfiles de marcha', 'Aviso de DTC', 'App opcional'].map((item) => (
                <span
                  key={item}
                  className="rounded-full border border-white/10 bg-white/5 px-3 py-1.5 text-[10px] font-semibold uppercase tracking-[0.12em] text-white/65"
                >
                  {item}
                </span>
              ))}
            </div>
            <p className="mt-6 text-[11px] leading-relaxed text-white/35">
              Vídeo del dispositivo instalado en una Kawasaki. Revisa las características y el contenido del kit antes de comprar.
            </p>
          </div>
        </div>
      </Card>

      <Card className="border-black/8 bg-[#f4f3f0]">
        <CardHeader>
          <CardTitle className="flex items-center gap-2 text-xl">
            <Gauge className="h-5 w-5 text-primary" />
            Los datos que importan en tu moto
          </CardTitle>
          <p className="text-sm text-muted-foreground">
            La marcha es una de las funciones; el producto reúne telemetría, avisos y valores calculados en la propia moto.
          </p>
        </CardHeader>
        <CardContent className="space-y-7">
          <div className="grid grid-cols-2 gap-3 2xl:grid-cols-4">
            {HIGHLIGHTS.map((item) => (
              <div key={item.label} className="rounded-xl border border-black/8 bg-white p-3 text-center">
                <item.icon className="mx-auto h-5 w-5 text-primary" />
                <div className="mt-2 text-sm font-semibold">{item.label}</div>
                <div className="mt-0.5 text-[11px] leading-tight text-muted-foreground">{item.detail}</div>
              </div>
            ))}
          </div>

          <div className="grid gap-5 2xl:grid-cols-2">
            <div className="rounded-2xl border border-black/8 bg-white p-5 sm:p-6">
              <div className="flex items-center gap-3">
                <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-black text-primary">
                  <LayoutDashboard className="h-5 w-5" />
                </span>
                <div>
                  <h3 className="font-display text-lg font-semibold">En la pantalla del dispositivo</h3>
                  <p className="mt-0.5 text-xs text-muted-foreground">Disponible sin conectar el móvil</p>
                </div>
              </div>
              <div className="mt-5">
                <FeatureList items={DEVICE_FUNCTIONS} />
              </div>
            </div>

            <div className="rounded-2xl border border-primary/15 bg-primary/[0.035] p-5 sm:p-6">
              <div className="flex items-center gap-3">
                <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-primary text-white">
                  <Smartphone className="h-5 w-5" />
                </span>
                <div>
                  <h3 className="font-display text-lg font-semibold">En la app complementaria</h3>
                  <p className="mt-0.5 text-xs text-muted-foreground">Diagnóstico, configuración y conectividad móvil</p>
                </div>
              </div>
              <div className="mt-5">
                <FeatureList items={APP_FUNCTIONS} />
              </div>
            </div>
          </div>

          <ConnectedScreenPhotos />

          <div className="flex items-start gap-3 rounded-xl border border-primary/20 bg-primary/5 p-4 text-sm leading-relaxed text-foreground/80">
            <ShieldCheck className="mt-0.5 h-5 w-5 shrink-0 text-primary" />
            El móvil no sustituye la pantalla: si no está conectado, el dispositivo continúa leyendo la ECU y mostrando la
            telemetría con normalidad.
          </div>
        </CardContent>
      </Card>

      <Card className="border-black/8">
        <CardHeader>
          <CardTitle className="flex items-center gap-2 text-xl">
            <Stethoscope className="h-5 w-5 text-primary" />
            Comprueba tu compatibilidad
          </CardTitle>
          <p className="text-sm text-muted-foreground">
            La compatibilidad está confirmada para estas versiones. Consulta el conector antes de realizar el pedido.
          </p>
        </CardHeader>
        <CardContent>
          <div className="overflow-hidden rounded-xl border border-black/8">
            <div className="hidden grid-cols-[1fr_0.8fr_auto] gap-4 bg-[#f4f3f0] px-4 py-3 text-[10px] font-semibold uppercase tracking-[0.14em] text-black/45 sm:grid">
              <span>Modelo</span>
              <span>Cobertura</span>
              <span>Estado</span>
            </div>
            {COMPATIBILITY.map(([model, years, status]) => (
              <div
                key={model}
                className="grid gap-2 border-t border-black/8 px-4 py-4 first:border-t-0 sm:grid-cols-[1fr_0.8fr_auto] sm:items-center sm:gap-4"
              >
                <div className="font-semibold">{model}</div>
                <div className="text-sm text-muted-foreground">{years}</div>
                <span className="w-fit rounded-full border border-emerald-500/20 bg-emerald-500/10 px-3 py-1 text-[10px] font-bold uppercase tracking-[0.12em] text-emerald-700">
                  {status}
                </span>
              </div>
            ))}
          </div>
          <p className="mt-4 text-xs leading-relaxed text-muted-foreground">
            Para entregar el cableado adecuado, confirma el tipo de conector de tu unidad en el pedido o en la consulta de
            compatibilidad.
          </p>
        </CardContent>
      </Card>

      <Card className="border-black/8">
        <CardHeader>
          <CardTitle className="flex items-center gap-2 text-xl">
            <Wrench className="h-5 w-5 text-primary" />
            Características del dispositivo
          </CardTitle>
          <p className="text-sm text-muted-foreground">
            Conexión, alimentación y funcionamiento del equipo.
          </p>
        </CardHeader>
        <CardContent className="space-y-6">
          <dl className="divide-y divide-black/8 rounded-xl border border-black/8 bg-white">
            {SPEC_ROWS.map(([label, value]) => (
              <div key={label} className="grid gap-1 p-4 sm:grid-cols-[175px_1fr] sm:gap-4">
                <dt className="text-sm font-semibold text-foreground">{label}</dt>
                <dd className="text-sm leading-relaxed text-muted-foreground">{value}</dd>
              </div>
            ))}
          </dl>

          <div className="grid gap-3 sm:grid-cols-3">
            {[
              { icon: Zap, title: 'Telemetría', text: 'Datos en pantalla sin depender del teléfono.' },
              { icon: Stethoscope, title: 'Diagnóstico', text: 'DTC, contexto, borrado y confirmación.' },
              { icon: Smartphone, title: 'Conexión local', text: 'Conexión WiFi o Bluetooth, sin cuenta para usar el lector.' },
            ].map((item) => (
              <div key={item.title} className="rounded-xl border border-black/8 bg-[#f4f3f0] p-4">
                <item.icon className="h-5 w-5 text-primary" />
                <div className="mt-3 text-sm font-semibold">{item.title}</div>
                <div className="mt-1 text-xs leading-relaxed text-muted-foreground">{item.text}</div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>
    </>
  );
}
