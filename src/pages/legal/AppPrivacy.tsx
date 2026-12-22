import { Link } from 'react-router-dom';
import { LegalPage, SellerDetails } from '@/components/legal/LegalPage';
import { seller } from '@/config/seller';

// Google Play and the app link here. Keep it in line with what the app reads and sends.
export default function AppPrivacy() {
  return <LegalPage title="Política de privacidad de la app MotoGear" description="Qué datos usa la app MotoGear para Android y iPhone, para qué, y cómo borrarlos." path="/app-privacy" eyebrow="App MotoGear" updated="22 de diciembre de 2026">
    <SellerDetails />
    <section>
      <h2>En resumen</h2>
      <ul>
        <li>La app no necesita cuenta, no tiene publicidad ni usa herramientas de seguimiento.</li>
        <li>Tus notificaciones solo se usan para mostrarlas en tu lector MotoGear. No las recibimos nosotros ni otras empresas.</li>
        <li>Los datos de tu moto se guardan en tu móvil.</li>
        <li>No vendemos datos.</li>
      </ul>
    </section>
    <section>
      <h2>Notificaciones, llamadas, música y GPS</h2>
      <p>Estas funciones son opcionales. En Android, la app te explica qué lee y te pide que lo aceptes antes de abrir el ajuste «Acceso a notificaciones». Con tu permiso, y también en segundo plano o con el móvil bloqueado, lee:</p>
      <ul>
        <li><strong>Avisos y llamadas:</strong> el nombre de quien te escribe o te llama y el texto del mensaje, solo de las apps que elijas (por ejemplo, WhatsApp, Telegram, Mensajes, Instagram, Messenger o Gmail). Puedes ocultar el texto y ver solo quién escribe.</li>
        <li><strong>GPS:</strong> el próximo giro, la calle y la distancia que muestran Google Maps y Waze. MotoGear no consulta tu ubicación para esto.</li>
        <li><strong>Música:</strong> la canción, el artista y el álbum que suenan en Spotify.</li>
      </ul>
      <p>El permiso de Android abarca todas las notificaciones del móvil. MotoGear descarta las de las apps que no usa o no has elegido, sin leer su contenido.</p>
      <p>La app envía estos datos por Bluetooth a tu lector, que los muestra en su pantalla. No guarda el nombre de quien te escribe ni el texto de los mensajes.</p>
      <p>En iPhone, el lector recibe los avisos y la música directamente del sistema por Bluetooth, después de que aceptes el enlace y compartir las notificaciones. El GPS no está disponible.</p>
    </section>
    <section>
      <h2>Datos que se guardan en tu móvil</h2>
      <ul>
        <li>Ajustes de la app y el lector que has conectado.</li>
        <li>Datos de la moto: duración, distancia y velocidad de tus rutas (no el recorrido), kilometraje, averías, reparaciones y mantenimiento.</li>
        <li>Fotos que añades a una reparación, hechas con la cámara o elegidas por ti.</li>
        <li>Un registro técnico con los últimos 500 sucesos de la conexión, para resolver fallos. No incluye mensajes; en Android puede incluir las indicaciones y calles de tus rutas si usas el GPS. Solo sale del móvil si tú lo compartes.</li>
      </ul>
      <p>Estos datos no se envían a MotoGear. Si tienes activada la copia de seguridad de Android o iCloud, el sistema puede incluirlos en tu copia personal.</p>
    </section>
    <section>
      <h2>Permisos</h2>
      <ul>
        <li><strong>Bluetooth y dispositivos cercanos:</strong> encontrar el lector y conectar con él. En Android 11 y versiones anteriores, el sistema pide el permiso de ubicación para buscar dispositivos Bluetooth; la app no lo usa para saber dónde estás.</li>
        <li><strong>Notificaciones:</strong> mostrar que MotoGear sigue conectado con el lector.</li>
        <li><strong>Acceso a notificaciones:</strong> los avisos, la música y el GPS explicados arriba.</li>
        <li><strong>Cámara y fotos:</strong> añadir imágenes a tus reparaciones.</li>
        <li><strong>Red local e Internet:</strong> conectar con el lector por Wi-Fi y descargar actualizaciones.</li>
      </ul>
    </section>
    <section>
      <h2>Conexiones a Internet</h2>
      <p>La app descarga la guía de averías desde los servidores de MotoGear y las actualizaciones del lector desde GitHub. No envía en ellas tus notificaciones ni los datos de tu moto. Como en cualquier conexión, el servidor recibe tu dirección IP. GitHub la trata según su <a href="https://docs.github.com/es/site-policy/privacy-policies/github-general-privacy-statement" target="_blank" rel="noreferrer">política de privacidad</a>.</p>
      <p>Si nos escribes o compras en la tienda, se aplica la <Link to="/privacy">política de privacidad de la web</Link>.</p>
    </section>
    <section>
      <h2>Seguridad</h2>
      <p>Las descargas por Internet usan conexiones cifradas. La conexión con el lector es directa y de corto alcance, sin pasar por Internet. En iPhone, los avisos y la música viajan por un enlace Bluetooth cifrado. En Android, la conexión Bluetooth con el lector todavía no está cifrada: si te preocupa, desactiva «Mostrar el mensaje» o los avisos.</p>
    </section>
    <section>
      <h2>Conservación y borrado</h2>
      <p>Los avisos no se conservan. El resto de los datos permanece en tu móvil hasta que borras los datos de MotoGear en los ajustes del móvil o desinstalas la app. Las copias de Google o Apple se gestionan en tu cuenta con ellos.</p>
      <p>Para dejar de compartir notificaciones, desactiva la función en la pestaña Móvil. También puedes retirar el permiso: en Android, en Ajustes → Acceso a notificaciones; en iPhone, en Ajustes → Bluetooth → MotoGear ECU.</p>
    </section>
    <section>
      <h2>Tus derechos y contacto</h2>
      <p>La base para tratar las notificaciones es tu consentimiento, que puedes retirar cuando quieras. Puedes pedir acceso, rectificación, supresión, oposición, limitación y portabilidad, o hacer cualquier consulta de privacidad, en <a href={`mailto:${seller.email}`}>{seller.email}</a>. También puedes reclamar ante la <a href="https://www.aepd.es/" target="_blank" rel="noreferrer">Agencia Española de Protección de Datos</a>.</p>
    </section>
  </LegalPage>;
}
