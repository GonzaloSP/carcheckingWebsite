// Datos oficiales de la verificación policial (VPA) de la Provincia de Buenos Aires.
// Fuente: listado oficial de plantas y puestos https://vpa.mseg.gba.gov.ar/plantas.html y portal
// https://vpa.mseg.gba.gov.ar/ (costo, requisitos, turnos), leídos el 2026-12-13.
// Validez y casos obligatorios: Digesto DNRPA / argentina.gob.ar (ver VP_SOURCES).
// El costo cambia: al actualizarlo, cambiar también VP_COST_AS_OF.
// No agregar plantas que no figuren en el listado oficial (los directorios de terceros listan
// sedes que la Provincia no publica). La asignación localidad → plantas cercanas es nuestra
// (geografía), no oficial: por eso la página habla de "plantas más cercanas" y no de "tu planta".

export interface VpPlant {
  name: string;
  /** Partido donde está la planta, según el listado oficial. */
  partido: string;
  address: string;
  hours: string;
  phone?: string;
  /** 'planta' o 'puesto', como figura en el listado oficial. */
  kind: 'planta' | 'puesto';
}

export const VP_PORTAL_URL = 'https://vpa.mseg.gba.gov.ar/';
export const VP_START_URL = 'https://vpa.mseg.gba.gov.ar/inicio_de_tramite.html';
export const VP_PLANTS_URL = 'https://vpa.mseg.gba.gov.ar/plantas.html';
export const VP_PHONE = '0800-362-0022';
export const VP_COST_AS_OF = 'diciembre de 2026';
export const VP_COST_CAR = '$71.324';
export const VP_COST_MOTO = '$33.146';
export const VP_SOURCES = {
  transfer: 'https://www.argentina.gob.ar/servicio/hacer-la-transferencia-de-dominio-de-un-auto-moto-o-maquinaria',
  caba: 'https://buenosaires.gob.ar/tramites/verificacion-policial-del-automotor',
};

const STD = 'Lunes a viernes de 8 a 16 h';

export const VP_PLANTS = {
  lomas: { name: 'Lomas de Zamora', partido: 'Lomas de Zamora', address: 'Oliden 1917 esquina Frías, Lomas de Zamora', hours: STD, kind: 'planta' },
  ezeiza: { name: 'Ezeiza', partido: 'Ezeiza', address: 'Pte. Néstor Kirchner (Ruta 205) 506, entre Giribone y Agustín de Vedia, Ezeiza', hours: STD, kind: 'planta' },
  moron: { name: 'Morón', partido: 'Morón', address: 'Av. Eva Perón 2671, Castelar', hours: STD, phone: '011 4880-3525', kind: 'planta' },
  quilmes: { name: 'Quilmes', partido: 'Quilmes', address: 'Av. Calchaquí 545, Quilmes Oeste', hours: STD, phone: '011 6089-2108', kind: 'planta' },
  sanMartin: { name: 'San Martín', partido: 'General San Martín', address: 'Mendoza 6342, General San Martín', hours: STD, phone: '011 4513-5081', kind: 'planta' },
  sanMiguel: { name: 'San Miguel', partido: 'San Miguel', address: 'Av. Arturo Illia 5003, San Miguel', hours: STD, phone: '011 2204-8860', kind: 'planta' },
  sanIsidro: { name: 'San Isidro', partido: 'San Isidro', address: 'Intendente Tomkinson 1338, San Isidro', hours: STD, phone: '011 4580-4453', kind: 'planta' },
  pilar: { name: 'Pilar', partido: 'Pilar', address: 'Juárez 1216, Ramal Pilar de Panamericana km 56,5, Pilar', hours: STD, phone: '0230 442-6569', kind: 'planta' },
  lujan: { name: 'Luján', partido: 'Luján', address: 'Gamboa 1158, Luján', hours: 'Lunes, martes, jueves y viernes de 8 a 16 h', phone: '02323 43-8572', kind: 'planta' },
  zarate: { name: 'Zárate', partido: 'Zárate', address: 'Conesa 875, entre Av. Mitre e Hipólito Yrigoyen, Zárate', hours: STD, kind: 'planta' },
  laPlata: { name: 'La Plata', partido: 'La Plata', address: 'Calle 160 entre 519 y 520, La Plata', hours: STD, kind: 'planta' },
  brandsen: { name: 'Brandsen', partido: 'Brandsen', address: 'Los Indios y Ramírez (oficina municipal), Brandsen', hours: 'Lunes a viernes de 8 a 14 h', kind: 'puesto' },
  campana: { name: 'Campana', partido: 'Campana', address: 'O. Quiroga 100 y Colectora Sur, Campana', hours: 'Lunes a viernes de 9 a 14 h', kind: 'puesto' },
  canuelas: { name: 'Cañuelas', partido: 'Cañuelas', address: 'Colectora Ruta 205 y Libertad, Cañuelas', hours: STD, kind: 'puesto' },
  marcosPaz: { name: 'Marcos Paz', partido: 'Marcos Paz', address: 'Mendoza 60, entre Moreno y Formosa, Marcos Paz', hours: 'Lunes a viernes de 9 a 16 h', kind: 'puesto' },
  sanVicente: { name: 'San Vicente', partido: 'San Vicente', address: 'Juan F. Biocca esquina Adolfo Korn (Camping Municipal), San Vicente', hours: STD, kind: 'puesto' },
} satisfies Record<string, VpPlant>;

type PlantKey = keyof typeof VP_PLANTS;

/** Partido → plantas oficiales más cercanas (la primera es la del propio partido si la hay). */
const PARTIDO_PLANTS: Record<string, PlantKey[]> = {
  'Almirante Brown': ['lomas', 'quilmes'],
  Avellaneda: ['quilmes', 'lomas'],
  Berazategui: ['quilmes', 'laPlata'],
  Berisso: ['laPlata'],
  Brandsen: ['brandsen'],
  Campana: ['campana', 'zarate'],
  'Cañuelas': ['canuelas', 'ezeiza'],
  Ensenada: ['laPlata'],
  Escobar: ['pilar', 'campana'],
  'Esteban Echeverría': ['ezeiza', 'lomas'],
  'Exaltación de la Cruz': ['campana', 'pilar'],
  Ezeiza: ['ezeiza', 'canuelas'],
  'Florencio Varela': ['quilmes', 'lomas'],
  'General Las Heras': ['marcosPaz', 'lujan'],
  'General Rodríguez': ['lujan', 'marcosPaz'],
  'General San Martín': ['sanMartin', 'sanIsidro'],
  Hurlingham: ['moron', 'sanMiguel'],
  'Ituzaingó': ['moron', 'sanMiguel'],
  'José C. Paz': ['sanMiguel', 'pilar'],
  'La Matanza': ['moron', 'lomas'],
  'La Plata': ['laPlata'],
  'Lanús': ['lomas', 'quilmes'],
  'Lomas de Zamora': ['lomas', 'ezeiza'],
  'Luján': ['lujan'],
  'Malvinas Argentinas': ['sanMiguel', 'pilar'],
  'Marcos Paz': ['marcosPaz', 'moron'],
  Merlo: ['moron', 'marcosPaz'],
  Moreno: ['moron', 'sanMiguel'],
  'Morón': ['moron'],
  Pilar: ['pilar'],
  'Presidente Perón': ['sanVicente', 'lomas'],
  Quilmes: ['quilmes'],
  'San Fernando': ['sanIsidro', 'sanMartin'],
  'San Isidro': ['sanIsidro'],
  'San Miguel': ['sanMiguel'],
  'San Vicente': ['sanVicente'],
  Tigre: ['sanIsidro', 'pilar'],
  'Tres de Febrero': ['sanMartin', 'moron'],
  'Vicente López': ['sanIsidro', 'sanMartin'],
  'Zárate': ['zarate', 'campana'],
};

/** Localidad (slug de locations.ts) → partido. Las que están partidas entre dos partidos llevan el más común. */
const LOCALITY_PARTIDO: Record<string, string> = {
  '20-de-junio': 'La Matanza', '9-de-abril': 'Esteban Echeverría', acassuso: 'San Isidro', adrogue: 'Almirante Brown',
  'aldo-bonzi': 'La Matanza', 'area-de-promocion-el-triangulo': 'Malvinas Argentinas', avellaneda: 'Avellaneda',
  banfield: 'Lomas de Zamora', beccar: 'San Isidro', 'bella-vista': 'San Miguel', benavidez: 'Tigre',
  berazategui: 'Berazategui', 'berazategui-oeste': 'Berazategui', bernal: 'Quilmes', 'bernal-oeste': 'Quilmes',
  billinghurst: 'General San Martín', bosques: 'Florencio Varela', boulogne: 'San Isidro', burzaco: 'Almirante Brown',
  'campo-de-mayo': 'San Miguel', canning: 'Esteban Echeverría', carapachay: 'Vicente López', 'carlos-spegazzini': 'Ezeiza',
  caseros: 'Tres de Febrero', castelar: 'Morón', churruca: 'Tres de Febrero', 'ciudad-evita': 'La Matanza',
  'ciudad-jardin-lomas-del-palomar': 'Tres de Febrero', ciudadela: 'Tres de Febrero', claypole: 'Almirante Brown',
  crucecita: 'Avellaneda', 'cuartel-v': 'Moreno', 'del-viso': 'Pilar', 'dique-lujan': 'Tigre', 'dock-sud': 'Avellaneda',
  'don-bosco': 'Quilmes', 'don-orione': 'Almirante Brown', 'don-torcuato': 'Tigre', 'el-jaguel': 'Esteban Echeverría',
  'el-libertador': 'Tres de Febrero', 'el-palomar': 'Morón', 'el-pato': 'Berazategui', 'el-talar': 'Tigre',
  'esteban-echeverria': 'Esteban Echeverría', ezpeleta: 'Quilmes', 'ezpeleta-oeste': 'Quilmes',
  'florencio-varela': 'Florencio Varela', florida: 'Vicente López', 'florida-oeste': 'Vicente López',
  'francisco-alvarez': 'Moreno', 'general-pacheco': 'Tigre', gerli: 'Avellaneda', glew: 'Almirante Brown',
  'gobernador-costa': 'Florencio Varela', 'gonzalez-catan': 'La Matanza', 'grand-bourg': 'Malvinas Argentinas',
  'gregorio-de-laferrere': 'La Matanza', 'guillermo-hudson': 'Berazategui', haedo: 'Morón', hurlingham: 'Hurlingham',
  'ingeniero-adolfo-sourdeaux': 'Malvinas Argentinas', 'ingeniero-allan': 'Florencio Varela', 'ingeniero-budge': 'Lomas de Zamora',
  'isidro-casanova': 'La Matanza', ituzaingo: 'Ituzaingó', 'jose-c-paz': 'José C. Paz', 'jose-ingenieros': 'Tres de Febrero',
  'jose-leon-suarez': 'General San Martín', 'jose-maria-ezeiza': 'Ezeiza', 'jose-marmol': 'Almirante Brown',
  'juan-maria-gutierrez': 'Berazategui', 'la-capilla': 'Florencio Varela', 'la-lucila': 'Vicente López',
  'la-matanza': 'La Matanza', 'la-reja': 'Moreno', 'la-tablada': 'La Matanza', 'la-union': 'Ezeiza', lanus: 'Lanús',
  'lanus-oeste': 'Lanús', libertad: 'Merlo', llavallol: 'Lomas de Zamora', 'loma-hermosa': 'Tres de Febrero',
  'lomas-de-zamora': 'Lomas de Zamora', 'lomas-del-mirador': 'La Matanza', longchamps: 'Almirante Brown',
  'los-polvorines': 'Malvinas Argentinas', 'luis-guillon': 'Esteban Echeverría', 'malvinas-argentinas': 'Malvinas Argentinas',
  'mariano-acosta': 'Merlo', 'martin-coronado': 'Tres de Febrero', martinez: 'San Isidro', merlo: 'Merlo',
  'ministro-rivadavia': 'Almirante Brown', 'monte-chingolo': 'Lanús', 'monte-grande': 'Esteban Echeverría', moreno: 'Moreno',
  moron: 'Morón', munro: 'Vicente López', muniz: 'San Miguel', olivos: 'Vicente López', 'once-de-septiembre': 'Tres de Febrero',
  'pablo-nogues': 'Malvinas Argentinas', 'pablo-podesta': 'Tres de Febrero', 'parque-san-martin': 'Merlo',
  'paso-del-rey': 'Moreno', pereyra: 'Berazategui', pineyro: 'Avellaneda', platanos: 'Berazategui', pontevedra: 'Merlo',
  quilmes: 'Quilmes', 'quilmes-oeste': 'Quilmes', 'rafael-calzada': 'Almirante Brown', 'rafael-castillo': 'La Matanza',
  'ramos-mejia': 'La Matanza', ranelagh: 'Berazategui', 'remedios-de-escalada': 'Lanús', 'ricardo-rojas': 'Tigre',
  'rincon-de-milberg': 'Tigre', 'saenz-pena': 'Tres de Febrero', 'san-andres': 'General San Martín',
  'san-antonio-de-padua': 'Merlo', 'san-fernando': 'San Fernando', 'san-francisco-solano': 'Quilmes',
  'san-isidro': 'San Isidro', 'san-jose': 'Almirante Brown', 'san-justo': 'La Matanza', 'san-martin': 'General San Martín',
  'san-miguel': 'San Miguel', 'santa-rosa': 'Florencio Varela', 'santos-lugares': 'Tres de Febrero', sarandi: 'Avellaneda',
  sourigues: 'Berazategui', tapiales: 'La Matanza', temperley: 'Lomas de Zamora', tigre: 'Tigre', tortuguitas: 'Malvinas Argentinas',
  'tristan-suarez': 'Ezeiza', 'troncos-del-talar': 'Tigre', trujui: 'Moreno', turdera: 'Lomas de Zamora', udaondo: 'Ituzaingó',
  'valentin-alsina': 'Lanús', 'vicente-lopez': 'Vicente López', victoria: 'San Fernando', 'villa-adelina': 'San Isidro',
  'villa-ballester': 'General San Martín', 'villa-bosch': 'Tres de Febrero', 'villa-brown': 'Florencio Varela',
  'villa-centenario': 'Lomas de Zamora', 'villa-de-mayo': 'Malvinas Argentinas', 'villa-dominico': 'Avellaneda',
  'villa-espana': 'Berazategui', 'villa-fiorito': 'Lomas de Zamora', 'villa-la-florida': 'Quilmes',
  'villa-luzuriaga': 'La Matanza', 'villa-lynch': 'General San Martín', 'villa-madero': 'La Matanza',
  'villa-maipu': 'General San Martín', 'villa-martelli': 'Vicente López', 'villa-raffo': 'Tres de Febrero',
  'villa-san-luis': 'Florencio Varela', 'villa-sarmiento': 'Morón', 'villa-tesei': 'Hurlingham',
  'villa-vatteone': 'Florencio Varela', 'virrey-del-pino': 'La Matanza', virreyes: 'San Fernando', wilde: 'Avellaneda',
  'william-c-morris': 'Hurlingham', zeballos: 'Florencio Varela', 'la-plata': 'La Plata', 'villa-elisa': 'La Plata',
  gonnet: 'La Plata', ringuelet: 'La Plata', tolosa: 'La Plata', 'almirante-brown': 'Almirante Brown', berisso: 'Berisso',
  brandsen: 'Brandsen', campana: 'Campana', canuelas: 'Cañuelas', ensenada: 'Ensenada', escobar: 'Escobar',
  'exaltacion-de-la-cruz': 'Exaltación de la Cruz', ezeiza: 'Ezeiza', 'general-las-heras': 'General Las Heras',
  'general-rodriguez': 'General Rodríguez', 'general-san-martin': 'General San Martín', lujan: 'Luján',
  'marcos-paz': 'Marcos Paz', pilar: 'Pilar', 'presidente-peron': 'Presidente Perón', 'san-vicente': 'San Vicente',
  'tres-de-febrero': 'Tres de Febrero', zarate: 'Zárate',
};

export interface VpLocalInfo {
  partido: string;
  /** true si el listado oficial tiene una planta o puesto en el mismo partido. */
  hasOwnPlant: boolean;
  plants: VpPlant[];
}

export function getVpLocalInfo(slug: string): VpLocalInfo | undefined {
  const partido = LOCALITY_PARTIDO[slug];
  if (!partido) return undefined;
  const keys = PARTIDO_PLANTS[partido];
  if (!keys) return undefined;
  const plants = keys.map((k) => VP_PLANTS[k] as VpPlant);
  return { partido, hasOwnPlant: plants[0]?.partido === partido, plants };
}

export function vpMeta(place: string, slug: string): { title: string; description: string } {
  const info = getVpLocalInfo(slug);
  const title = info?.hasOwnPlant
    ? `Verificación policial en ${place}: planta, horario, turno y costo 2026 | carChecking`
    : `Verificación policial en ${place}: plantas cercanas, turno y costo 2026 | carChecking`;
  const near = info ? info.plants.map((p) => p.name).join(' y ') : '';
  const description = info
    ? `Verificación policial cerca de ${place}: planta${info.plants.length > 1 ? 's' : ''} oficial${info.plants.length > 1 ? 'es' : ''} de ${near} con dirección y horario, cómo sacar turno online, costo ${VP_COST_CAR} y qué llevar.`
    : `Verificación policial en ${place}: cómo sacar turno online, costo ${VP_COST_CAR}, qué llevar y cuánto dura la validez.`;
  return { title, description };
}
