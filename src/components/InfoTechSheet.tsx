import { ReactNode } from 'react';

type Field = [string, ReactNode];

const identity: Field[] = [
  ['Nombre', 'OzRagnarok (OzRo)'],
  ['Modalidad', 'Servidor privado familiar, ~3 jugadores'],
  ['Acceso', 'VPN ZeroTier + invitación'],
  ['Pincode', 'Desactivado'],
  ['Motor', 'rAthena Renewal'],
  ['Base', 'rAthena master de enero de 2026'],
  ['Modo', 'Renewal'],
  ['Contenido principal', 'Episode 17.1'],
  ['Contenido deshabilitado', 'Episode 17.2, Episode 18, Novice Academy, 4th jobs, mapas RSW > 2.1'],
  ['Nivel máximo', '175 base / 60 job para 3rd jobs'],
  ['Protocolo servidor', <code>PACKETVER 20190605</code>],
  ['Cliente', 'Ragexe 2019-06-05'],
  ['Web / API', 'ro.ozkr.net'],
  ['Stack web', 'React + Vite'],
  ['API', 'Node.js'],
  ['Base de datos', 'MariaDB compartida entre servidor y web'],
  ['Seguridad', 'VPN + CORS restringido; cuentas admin no expuestas'],
  ['Idioma del contenido custom', 'Español'],
];

const client: Field[] = [
  ['Cliente base', 'Ragexe 2019-06-05'],
  ['Custom', 'Solo overlay; la base no se edita'],
  ['Distribución', 'ZIP manual por USB o enlace; sin updater'],
  ['Codificación de textos', 'ISO-8859-1 / Latin-1'],
  ['Acentos y eñes', 'Soportados por el cliente actual'],
  ['Nombres de recursos coreanos', 'CP949; no se tocan ni se reinterpretan'],
  ['Formato de mapas (RSW)', 'Carga GRSW 2.1; versiones 2.2+ provocan crash al entrar'],
  ['Items custom', '5 (4 monedas + Alma de MVP)'],
  ['Quest IDs', 'Cada ID debe existir en servidor y en la lista del cliente'],
  ['Navegación', 'Desactivada: sin botón, ventana ni rutas'],
  ['Login', 'Simplificado: sin selector de cuenta ni botones de registro'],
  ['Parches del cliente', 'Navegación y login; timestamp PE 2019-06-05'],
  ['Mapas con override visual', 'Reemplazo solo de la capa visual; colisión original intacta'],
  ['Reconstrucción del cliente', 'Descartada'],
];

const grfs: Field[] = [
  ['Prioridad', 'La key 1 de data.ini gana sobre las siguientes'],
  ['ozro_ui.grf', 'Fondo de login y overrides de UI (key 1)'],
  ['ozro_maps.grf', '21 overrides de mapas .rsw/.gnd/.gat (key 2)'],
  ['ozro_fixes.grf', 'clientinfo.xml y etcinfo.txt (key 3)'],
  ['gefenia.grf', 'Mapas custom de gefenia (key 4)'],
  ['Pendiente de empaquetar', 'Objetos custom, sprites, ilustraciones, loading y traducciones'],
];

const progression: Field[] = [
  ['Nivel máximo 3rd jobs', '175 / 60'],
  ['4th jobs', 'Bloqueados en código'],
  ['Nivel máximo', 'Tablas renewal estándar'],
  ['ASPD máxima normal', '190'],
  ['ASPD máxima 3rd / extended', '193'],
  ['HP máximo nivel 175', '1.100.000'],
  ['Storage', '800 items'],
  ['Respawn', '50% HP y 50% SP'],
  ['Skill points por nivel', 'Sin límite'],
  ['Reset de personaje', 'Disponible (gema + zeny)'],
  ['Party share', '15 niveles'],
  ['Misma cuenta en party', 'Bloqueada'],
  ['Multi-cuenta', 'Permitida; las metas importantes son por cuenta'],
];

const experience: Field[] = [
  ['Base EXP', '5x'],
  ['Job EXP', '5x'],
  ['MVP EXP', '10x'],
  ['Quest EXP (NPCs)', '3x'],
  ['Multi level-up', 'Activado'],
  ['Bonus por atacante extra', '+25% base EXP'],
  ['Tope de bonus por atacantes', '12'],
  ['Party even share bonus', '0'],
  ['Shop EXP (Discount/Overcharge)', '1% del zeny × nivel de skill'],
  ['EXP en mapas PvP', 'Sí'],
  ['Mostrar EXP y zeny ganados', 'Sí'],
  ['Muerte', '1% base EXP + 1% job EXP del nivel actual'],
  ['Muerte en max level', 'Sin pérdida de EXP'],
  ['Penalización de zeny', '1%'],
];

const combat: Field[] = [
  ['HP de mobs', '×2'],
  ['HP de MVP', '×2'],
  ['Críticos de mobs', 'Desactivados'],
  ['Penalización de flee a mobs', 'Sí'],
  ['Penalización de DEF por cantidad de atacantes', 'No'],
  ['Falcon + Warg simultáneos', 'Permitido'],
  ['Curación de jefes', 'Heal/Full Heal sobre mobs cura 1 HP'],
  ['Barra de HP de mobs', 'Oculta'],
  ['MVP tomb', 'Activado'],
  ['Zeny por kill', 'Sí, cantidad pequeña'],
  ['Vending tax', '0%'],
  ['Barter', 'Activado'],
  ['Barter extendido', 'Desactivado'],
  ['Banco / buying store / búsqueda de tiendas', 'Activados'],
  ['Reconexión a instancias', 'Sí'],
  ['Achievements / attendance / equip switch / roulette / airship privado', 'Desactivados'],
  ['Mascotas', 'No requieren equip; atacan y dan EXP; level 50%'],
  ['Skill points limit', 'No'],
];

const custom: Field[] = [
  ['NPCs base', 'Healer, stylist, Monke, reset, canje puntos↔zeny, Card Collector, Card Remover, cronista, Sabio de los Elementos, Ludovico, Kessinger (soul link) y Garrett'],
  ['Bounty Boards', '57 tableros en 25 ciudades; niveles 1–165, con tramos abiertos'],
  ['Quests repetibles', 'Entrega de ítems o caza; EXP hasta nivel 120'],
  ['Card Collector', '6 categorías; variables por cuenta; progreso persistente'],
  ['Almas de MVP', 'Kills y asistencias generan fragmentos; 1 fragmento = 1 Alma; puntos por MVP de 1/3/5/10/20'],
  ['Ecos Tejidos', 'Instancia de 1 hora, 300 s de inactividad; 29 MVPs; elegido: 3/5/10 Almas + items; azar en 3 y 5: 5 Almas + 1 oro / 7 Almas + 2 oro; entra la party'],
  ['Garrett el Recolector', 'Mesa diaria de 2–6 ítems por cuenta (pool ~470); cap base 500.000 zeny con variación diaria; regateo ocasional; 1 encargo de 6 h aparte del cap; log de compras'],
  ['Warps por ciudad', '8 ciudades, 23 destinos; 4.000 zeny + 1 Blue Gemstone por viaje'],
  ['Endless Tower', 'Reingreso cada 20 horas; límite interno de 4 horas'],
  ['Monedas OzRo', '4 tiers (bronce, plata, oro, platino); solo bronce tiene fuente activa; tiers altos reservados'],
  ['Mapas de job quest', 'Clones para Warlock, Mechanic y Sura'],
];

const data: Field[] = [
  ['IDs de quest custom en servidor', '290'],
  ['Items custom', '5'],
  ['Mapas en el servidor', '1.217'],
  ['Mapas con spawn', '410'],
  ['Puntos de spawn', '3.867'],
  ['Monstruos distintos con spawn', '1.384'],
  ['MVPs en radar', '74'],
  ['Refresh del radar', '30 s'],
  ['Base de datos web', 'MariaDB compartida con el servidor'],
  ['Tasas de drop en web', 'Espejo de la configuración del servidor'],
];

const limitations: Field[] = [
  ['Navegación', 'Eliminada por parche binario; el cliente no se actualiza'],
  ['Login', 'Selector y botones ocultos, no eliminados del binario'],
  ['4th jobs', 'Bloqueados: cliente 2019 y bugs de la base'],
  ['Mapas RSW > 2.1', 'Unload en servidor: el exe 2019-06-05 no los carga (crash / C3dWorldRes)'],
  ['Episodios 17.2 / 18 y hubs asociados', 'Fuera del set jugable (p. ej. ba_*, wolfvill, paramk / Mercado Eden)'],
  ['Spirit Handler', 'Job deshabilitado: su instancia usa un mapa RSW incompatible'],
  ['Cliente limpio', 'No abre con el overlay; no usar como reemplazo'],
  ['Mapas de job quest', 'Dependen de clones; no están en los clientes disponibles'],
  ['Sincronización de quests', 'Manual; un ID faltante rompe la ventana de quests'],
  ['Items custom', 'Requieren icono e ilustración; si faltan, error de carga'],
  ['Traducción de quests de job', 'Pendiente; implica revisión archivo por archivo'],
  ['Economía de tiers altos', 'Sin usos definidos todavía'],
];

const drops = [
  ['Common (etc)', '5x', '5x', '1x'],
  ['Healing', '10x', '10x', '1x'],
  ['Usable', '10x', '10x', '1x'],
  ['Equipment', '15x', '15x', '1x'],
  ['Card', '50x', '100x', '100x'],
  ['Recompensa MVP directa', '—', '—', '5x'],
  ['Tesoros WoE', '5x', '—', '—'],
];

const dropRules: Field[] = [
  ['Tope efectivo de drop', '90%'],
  ['Drops logarítmicos', 'No; lineales'],
  ['Anuncio de drop raro', '≤ 1%'],
  ['Autoloot mercenario', 'Sí'],
  ['Autoloot homúnculo', 'Sí'],
  ['Items al inventario', 'Sí; auto-get activo'],
  ['Duración de item en suelo', '60 s'],
  ['Prioridad de loot por primer ataque', '+30%'],
  ['Summons de Alchemist', 'Dropean recompensa'],
];

const Fields = ({ rows }: { rows: Field[] }) => (
  <div className="tech-table-wrapper">
    <table className="tech-table">
      <tbody>
        {rows.map(([label, value]) => (
          <tr key={label}>
            <th>{label}</th>
            <td>{value}</td>
          </tr>
        ))}
      </tbody>
    </table>
  </div>
);

const InfoTechSheet = () => (
  <div className="info-content">
    <h2>Ficha técnica</h2>

    <div className="content-section">
      <h3>Identidad y plataforma</h3>
      <Fields rows={identity} />
      <p>
        Nota: la base y el cliente se congelaron para evitar desajustes de protocolo y data.
        El cliente es la restricción; el servidor se alinea a él.
      </p>
    </div>

    <div className="content-section">
      <h3>Cliente y distribución</h3>
      <Fields rows={client} />
      <p>
        Nota: una base limpia con el overlay no abrió; el ejecutable está parcheado de forma particular.
        Tocar la base o reconstruir el cliente es más riesgoso que alinear el servidor.
      </p>
      <p>
        Limitación de mapas: el Ragexe 2019-06-05 solo entiende mundos en formato{' '}
        <code>GRSW 2.1</code>. Archivos <code>.rsw</code> en 2.2 o superior (comunes en contenido
        posterior a Ep17.1) hacen caer el cliente al warp, aunque el GRF tenga el mapa “completo”
        (rsw+gat+gnd). OzRo no actualiza el exe: el servidor descarga esos mapas y el contenido
        que solo sirve para llegar a ellos. Tener el recurso en el GRF no implica que sea jugable.
      </p>
    </div>

    <div className="content-section">
      <h3>Empaquetado del cliente</h3>
      <Fields rows={grfs} />
    </div>

    <div className="content-section">
      <h3>Progresión y límites</h3>
      <Fields rows={progression} />
    </div>

    <div className="content-section">
      <h3>Experiencia</h3>
      <Fields rows={experience} />
    </div>

    <div className="content-section">
      <h3>Drops</h3>
      <div className="tech-table-wrapper">
        <table className="tech-table tech-table-drops">
          <thead>
            <tr>
              <th>Tipo</th>
              <th>Normal</th>
              <th>Boss (no MVP)</th>
              <th>MVP</th>
            </tr>
          </thead>
          <tbody>
            {drops.map(([type, normal, boss, mvp]) => (
              <tr key={type}>
                <th>{type}</th>
                <td>{normal}</td>
                <td>{boss}</td>
                <td>{mvp}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <Fields rows={dropRules} />
    </div>

    <div className="content-section">
      <h3>Combate y economía</h3>
      <Fields rows={combat} />
    </div>

    <div className="content-section">
      <h3>Contenido custom</h3>
      <Fields rows={custom} />
    </div>

    <div className="content-section">
      <h3>Datos y sincronización</h3>
      <Fields rows={data} />
      <p>
        Nota: cada quest ID debe existir en los dos lados; cada item custom necesita definición en servidor
        e icono/ilustración en cliente. Si falta un lado, la quest aparece vacía o el item falla al cargar.
      </p>
    </div>

    <div className="content-section">
      <h3>Limitaciones conocidas</h3>
      <Fields rows={limitations} />
      <p>
        Política: el set jugable es el que el cliente actual puede abrir sin fallar. El contenido
        nuevo de OzRo se construye sobre ese set; no se reintroducen mapas ni sistemas que
        dependan de un cliente más nuevo.
      </p>
    </div>
  </div>
);

export default InfoTechSheet;
