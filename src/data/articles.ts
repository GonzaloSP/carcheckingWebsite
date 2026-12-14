// Blog Articles Data - Extracted from www.carchecking.com.ar
// To add a new article, simply add a new object to this array
import { servicePriceText } from '../config/pricing';

export interface Article {
  id: string;
  slug: string;
  title: string;
  excerpt: string;
  content: string;
  author: string;
  date: string;
  category: string;
  tags: string[];
  image: string;
  metaTitle: string;
  metaDescription: string;
  /** Optional JSON-LD structured data injected into <head> via Helmet. */
  structuredData?: object;
}

const base = '';

// FAQ of the checklist guide: rendered in its content and emitted as FAQPage JSON-LD.
const CHECKLIST_FAQ: { q: string; a: string }[] = [
  {
    q: '¿Qué es lo más importante para revisar en un auto usado?',
    a: 'Primero los papeles (informe de dominio, multas y deudas), porque son los problemas más difíciles de resolver después. En lo mecánico, el motor y la refrigeración (recalentadas, consumo de aceite) y la estructura (choques importantes o inundación), que son las fallas más caras.',
  },
  {
    q: '¿Por qué conviene ver el auto con el motor frío?',
    a: 'Porque muchas fallas aparecen solo en frío: arranques difíciles, ruidos de motor, humo al arrancar o un ralentí inestable. Si el vendedor lo arrancó antes de que llegaras, esos síntomas pueden quedar ocultos.',
  },
  {
    q: '¿Puedo revisar un auto usado yo mismo, sin ser mecánico?',
    a: 'Sí, con una checklist podés descartar los casos más claros. Pero hay fallas que no se ven sin herramientas ni experiencia, como errores guardados en la computadora o reparaciones de chapa bien disimuladas. Para un auto que te interesa en serio, conviene una revisión profesional antes de pagar.',
  },
  {
    q: '¿Cuánto dura la revisión de un auto usado?',
    a: 'Con esta checklist, entre 30 y 60 minutos más la prueba de manejo. Una revisión profesional completa lleva entre 60 y 120 minutos, según el vehículo y el lugar.',
  },
  {
    q: '¿Cuándo conviene hacer la revisión: antes o después de señar?',
    a: 'Lo ideal es antes de señar. Si ya señaste, hacela antes de pagar el saldo y de firmar el 08, y dejá escrito en el recibo de seña que la compra queda sujeta a la revisión.',
  },
];

export const articles: Article[] = [
  {
    id: 'transfer-costs-calculator',
    slug: 'calculadora-costos-transferencia-auto-usado',
    title: 'Calculadora de "Costos de Transferencia 2026 – Calculá en 30 Segundos"',
    excerpt: 'Ingresá el precio del vehículo y obtené un estimado de costos de transferencia en Argentina con un desglose simple (aranceles + sellos).',
    author: 'carChecking',
    date: '2026-02-05',
    category: 'Documentación',
    tags: ['transferencia', 'costos', 'autos usados', 'DNRPA', 'sellos', '08'],
    image: `${base}images/hero_car.jpg`,
    metaTitle: 'Calculadora de costos de transferencia de autos usados (Argentina) | carChecking',
    metaDescription: 'Calculadora simple para estimar costos de transferencia de un auto usado en Argentina. Incluye desglose de aranceles y sellos. Valores aproximados.',
    content: `
## Calculadora de transferencia de auto 2026

Si estás por comprar o vender un auto usado, una de las preguntas más frecuentes es **cuánto cuesta la transferencia de auto**. El costo final depende de múltiples variables (jurisdicción, registro, valuación, situación del vehículo), pero podés tener un estimado rápido para planificar.

Ingresá el precio del vehículo y la calculadora te muestra el desglose de los conceptos principales:

[[transfer_cost_calculator]]

---

## Transferencia de auto: qué incluye el cálculo

| Concepto | Descripción |
|---|---|
| Arancel de transferencia | Porcentaje del valor de tasación DNRPA |
| Sellos provinciales | Porcentaje del precio de compraventa |
| Formularios / aranceles fijos | Costo base del registro |

### Importante

- Es una **estimación**: pueden existir costos adicionales (gestoría, verificaciones, certificaciones, etc.).
- El DNRPA usa su propia **tabla de valuación** como base mínima de cálculo, independientemente del precio declarado si es menor.
- Los valores se actualizan periódicamente.

---

## Transferencia de vehículos: cuánto tiempo tenés para hacerla

El plazo legal para hacer la transferencia en Argentina es de **30 días hábiles** desde la firma del 08. Pasado ese plazo, el trámite puede generar recargos o complicaciones. Mientras no se complete, el vendedor sigue siendo el titular registral.

---

## ¿Necesitás que un gestor haga el trámite por vos?

Si preferís evitar filas y asegurarte de no cometer errores en la documentación, podés contratar nuestro [servicio de gestoría](/servicio-gestoria). Nos encargamos de todo el trámite de transferencia de auto de punta a punta.
    `,
  },
  {
    id: 'donde-revisar-auto-caba-gba',
    slug: 'donde-revisar-auto-antes-de-comprar-caba-gba',
    title:
      'Dónde revisar un auto antes de comprar en CABA y GBA: taller vs a domicilio vs perito',
    excerpt:
      'Comparativa práctica para decidir dónde revisar un auto usado en CABA y GBA: taller, perito/inspector a domicilio o revisión rápida. Pros, contras y recomendaciones.',
    author: 'carChecking',
    date: '2026-02-05',
    category: 'Revisión del Vehículo',
    tags: [
      'donde revisar auto',
      'revisar auto antes de comprar',
      'revisión precompra',
      'CABA',
      'GBA',
      'taller mecánico',
      'mecánico a domicilio',
      'perito automotor',
    ],
    image: `${base}images/engine_bay.jpg`,
    metaTitle:
      'Dónde revisar un auto antes de comprar en CABA y GBA (taller vs a domicilio) | carChecking',
    metaDescription:
      'Dónde revisar un auto usado antes de comprar en CABA y Gran Buenos Aires: comparativa entre taller, inspector a domicilio y perito. Qué conviene según tu caso.',
    content: `
## Dónde revisar un auto antes de comprar en CABA y GBA

Si estás a punto de comprar un usado, una de las mejores decisiones que podés tomar es **revisarlo antes de señar/pagar**. La pregunta es: **¿dónde conviene hacerlo en CABA y Gran Buenos Aires?**

Acá va una comparativa simple (con pros y contras reales) para elegir bien. Si ya sabés que querés que vaya un mecánico al auto, mirá nuestra [revisión de autos usados a domicilio](/) en CABA y GBA: precio, qué incluye y cómo pedir turno.

---

## Opción 1: Taller mecánico

**Cuándo conviene**
- Si ya tenés un taller de confianza
- Si querés elevador/fosa (según el taller)

**Pros**
- Puede haber más herramientas y elevación
- Si el taller es bueno, pueden detectar cosas mecánicas profundas

**Contras**
- Tenés que mover el auto (y el vendedor a veces no quiere)
- Si el auto tiene un problema “intermitente”, puede no aparecer en el traslado
- No siempre incluyen escaneo/informe claro

---

## Opción 2: Revisión precompra a domicilio (inspector/mecánico va al auto)

**Cuándo conviene**
- Cuando el auto está en una cochera, concesionaria o casa del vendedor
- Cuando querés un diagnóstico práctico para decidir rápido

**Pros**
- No dependés de trasladar el auto
- Ideal para ver el vehículo “como está” en el momento
- Suele incluir **escaneo OBD** e **informe** (según el servicio)

**Contras**
- No es un desarme profundo
- Depende de condiciones del lugar (luz/espacio)

Si querés entender bien qué incluye, mirá esta guía: [inspección pre compra a domicilio](/guias/inspeccion-pre-compra-auto-a-domicilio), o directamente nuestro servicio de [revisión de autos usados a domicilio en CABA y GBA](/).

---

## Opción 3: Perito/inspector especializado (enfocado en choque, pintura, estructura)

**Cuándo conviene**
- Si tu mayor miedo es “auto chocado” / reparaciones ocultas
- Si el auto es caro o querés máxima tranquilidad

**Pros**
- Muy buenos para detectar repintados, masilla, piezas reemplazadas

**Contras**
- A veces no cubren tanto la parte mecánica/electrónica
- Puede terminar siendo “complementario” (perito + mecánico)

---

## ¿Qué conviene en la práctica?

- Si querés una decisión rápida y completa: **revisión precompra a domicilio**.
- Si ya tenés taller de confianza y el vendedor acepta: **taller**.
- Si te preocupa fuerte la estructura/pintura: sumar **perito** (solo o combinado).

---

## Checklist mínima (si vas a ver el auto vos)

- Verificá que arranque en frío y no humee raro
- Revisá señales de repintado (tonos distintos, tornillos marcados)
- Mirá desgaste interior vs kilometraje
- Pedí papeles básicos y, si te interesa, considerá un **informe de dominio**

---

## ¿Querés que lo revisemos por vos en CABA o GBA?

Coordinamos por WhatsApp y vamos al lugar. Conocé el servicio de [revisión de autos usados a domicilio](/) (precio, qué revisamos y cuánto tarda).

- **Solicitar turno:** [/solicitar-turno](/solicitar-turno)
    `,
  },
  {
    id: 'informe-dominio-caba-gba',
    slug: 'informe-de-dominio-auto-argentina-caba-gba',
    title:
      'Informe de dominio en Argentina: qué es, qué muestra y cuándo pedirlo (CABA y GBA)',
    excerpt:
      'Guía simple del informe de dominio para comprar un auto usado en Argentina: qué información trae (prendas, embargos, titularidad) y cuándo conviene pedirlo en CABA/GBA.',
    author: 'carChecking',
    date: '2026-02-05',
    category: 'Documentación',
    tags: [
      'informe de dominio',
      'gestoría',
      'transferencia',
      'autos usados',
      'prenda',
      'embargo',
      'CABA',
      'GBA',
    ],
    image: `${base}images/scanner_hands.jpg`,
    metaTitle:
      'Informe de dominio: qué es, qué muestra y cuándo pedirlo (Argentina) | carChecking',
    metaDescription:
      'Qué es el informe de dominio del automotor, qué información muestra (prendas, embargos, titularidad) y cuándo conviene pedirlo antes de comprar un auto usado en Argentina.',
    content: `
## Informe de dominio en Argentina: qué es y para qué sirve

Cuando vas a comprar un usado, no alcanza con que el auto “ande bien”: también tenés que chequear la **situación jurídica/documental**.

El **informe de dominio** (también llamado informe de dominio del automotor) sirve para conocer si el vehículo tiene situaciones que te pueden complicar la compra.

---

## ¿Qué muestra un informe de dominio?

Según el caso, puede incluir información como:

- Titularidad / datos del titular
- **Prendas**
- **Embargos**
- Denuncia de venta o robo
- Radicación
- Pedido de secuestro
- Prohibición para circular
- Trámites pendientes

---

## ¿Cuándo conviene pedirlo?

- Cuando el auto tiene un precio atractivo “demasiado bueno”
- Cuando el vendedor no es titular o hay dudas de papeles
- Antes de señar un vehículo (ideal)
- Si vas a cerrar rápido y querés reducir riesgo

---

## Informe de dominio + revisión mecánica: la mejor combinación

La forma más segura de comprar es combinar:
- **revisión precompra** (mecánica + escaneo) y
- **chequeo documental** (informe de dominio / gestoría)

Si te interesa, mirá nuestro **Servicio de Gestoría**:
- [/servicio-gestoria](/servicio-gestoria)

Y si querés inspección a domicilio:
- [/solicitar-turno](/solicitar-turno)

---

## Pregunta típica: ¿el informe de dominio reemplaza la verificación mecánica?

No. El informe de dominio te protege de problemas documentales. La inspección mecánica te protege de problemas técnicos (kilometraje adulterado, choques ocultos, fallas, etc.).

---

## ¿Querés que lo gestionemos por vos?

- **Servicio de gestoría:** [/servicio-gestoria](/servicio-gestoria)
    `,
  },
  {
    id: '7',
    slug: 'inspeccion-pre-compra-auto-a-domicilio',
    title: 'Inspección pre compra auto: qué incluye una inspección a domicilio y por qué conviene',
    excerpt: 'Conocé qué incluye una inspección pre compra a domicilio, cómo ayuda el escaneo OBD y por qué conviene antes de comprar un auto usado.',
    author: 'carChecking',
    date: '2026-02-02',
    category: 'Revisión del Vehículo',
    tags: ['inspección pre compra', 'inspección precompra', 'revisión pre compra', 'mecánico a domicilio', 'escaneo OBD', 'peritaje vehicular', 'autos usados', 'CABA', 'GBA'],
    image: `${base}images/mechanic_working.jpg`,
    metaTitle: 'Inspección pre compra auto a domicilio: qué incluye y cuánto cuesta | carChecking',
    metaDescription: 'Conocé qué incluye una inspección precompra a domicilio: revisión mecánica, escaneo OBD, informe con fotos y qué detectar antes de comprar un auto usado.',
    content: `
## Inspección pre compra auto: la forma más simple de comprar un usado con tranquilidad

Comprar un auto usado puede ser una gran compra… o un dolor de cabeza. Por eso existe la **inspección pre compra auto** (también llamada inspección precompra, revisión pre compra o incluso **peritaje vehicular/peritaje automotor** en algunos lugares).

La idea es muy simple: **revisar el auto antes de pagar** para detectar problemas ocultos y saber si el precio que te piden tiene sentido.

## ¿Qué es una inspección precompra auto a domicilio?

Una **inspección precompra auto a domicilio** es cuando el mecánico va al lugar donde está el vehículo (casa del vendedor, concesionaria, cochera) y hace la revisión ahí mismo.

Esto es cómodo porque:
- No dependés de mover el auto a un taller
- No perdés tiempo coordinando traslados
- Podés tomar una decisión con información real (y no “a ojo”)

Si estás buscando “**mecánico a domicilio para revisar auto usado**”, esto es exactamente lo que necesitás. En CABA y Gran Buenos Aires lo hacemos nosotros: [revisión de autos usados a domicilio con carChecking](/).

## ¿Qué incluye una inspección mecánica pre compra?

Te cuento lo típico que debería incluir una inspección completa (lo importante es que sea clara y te deje una conclusión útil):

### 1) Revisión mecánica y visual general
- Motor: pérdidas, ruidos raros, humo, estado general
- Refrigeración: señales de recalentadas, mangueras, pérdidas
- Caja y embrague: comportamiento, ruidos, cambios
- Suspensión y dirección: golpes, holguras, ruidos en baches
- Frenos: respuesta, vibraciones, desgaste
- Neumáticos: desgaste irregular (da pistas de alineación/suspensión)
- Carrocería: signos de choque o repintado
- Interior: desgaste lógico vs kilometraje declarado

Tip: un motor “lavado a nuevo” a veces es para disimular pérdidas. No siempre, pero vale prestarle atención.

Si tu duda principal es el kilometraje, te puede servir esta guía: [cómo verificar que el cuentakilómetros no ha sido alterado](/guias/guia-verificar-cuentakilometros-no-alterado).

### 2) Escaneo OBD pre compra (diagnóstico computarizado)

El **escaneo OBD** sirve para leer información de la computadora del auto (si querés profundizar, mirá esta guía: [para qué sirve escanear un vehículo](/guias/para-que-sirve-escanear-un-vehiculo)). Es muy útil para:
- Ver **códigos de falla** (activos o “pendientes”)
- Detectar si **borraron fallas** hace poco
- Revisar datos en vivo (según el auto)

Importante: el escaneo ayuda muchísimo, pero **no reemplaza** la revisión mecánica ni la prueba de manejo.

### 3) Prueba de manejo (si se puede)

Si el vendedor permite, es clave. En la prueba se revisa:
- Arranque en frío y en caliente
- Ruidos al acelerar o doblar
- Vibraciones, tironeos
- Frenada (recta, sin vibrar)
- Dirección (alineación, juego)
- Temperatura estable (ojo con recalentadas)

### 4) Informe final claro (ideal con fotos)

Lo mejor es terminar con un informe que te diga:
- Qué está bien
- Qué hay que hacer pronto (y por qué)
- Qué es “alerta roja” (si conviene salir corriendo o renegociar fuerte)
- Fotos cuando aplica

## “Peritaje automotor” vs “inspección pre compra”: ¿hay diferencia?

Depende del país o de la empresa. A veces “peritaje” se usa más para:
- Identificación / estado registral
- Carrocería / estructura

Y “inspección pre compra” se usa más para:
- Mecánica y prueba de manejo
- Escaneo OBD

En la práctica, si vas a comprar un usado, lo ideal es que el servicio cubra **todo lo importante**: mecánica + carrocería + escaneo + prueba.

## Inspección vehicular en CABA, GBA o tu ciudad: qué conviene preguntar

Si buscás “**inspección vehicular CABA / GBA / [ciudad]**”, antes de reservar preguntá:
- ¿Es realmente a domicilio?
- ¿Incluye escaneo OBD?
- ¿Entregan informe (y si tiene fotos)?
- ¿Cuánto tarda?
- ¿Qué pasa si el auto no está apto?

## ¿Cuánto tarda una inspección pre compra a domicilio?

Depende del vehículo y del acceso (luz, espacio, posibilidad de prueba), pero como referencia:

- **Revisión completa:** 60–120 minutos
- Si hay que revisar cosas puntuales o el vehículo tiene particularidades (GNC, importado, etc.), puede extenderse.

## ¿Cuánto cuesta inspección precompra auto?

En general, el precio varía por:
- Tipo de vehículo (auto, SUV, pick-up)
- Complejidad del escaneo y la revisión
- Zona/ciudad y traslado
- Si incluye informe con fotos y prueba de manejo

Consejo honesto: más que mirar solo el precio, mirá **qué incluye**. Una inspección completa suele salir muchísimo menos que una reparación grande (o que comprar un problema).

En carChecking el precio está publicado e incluye revisión completa, escaneo computarizado e informe escrito: lo ves en la página de [revisión de autos usados a domicilio en CABA y GBA](/).

## ¿Qué NO hace una inspección a domicilio?

Para que sea claro, una inspección a domicilio no reemplaza:
- desarme profundo
- “abrir motor”
- análisis de laboratorio

Pero sí sirve para detectar **la mayoría de los problemas típicos** que hacen que un usado sea una mala compra.

## Preguntas rápidas (las que todos hacen)

### “¿Hace falta si el auto se ve impecable?”

Sí. Lo más caro muchas veces no se ve (recalentadas, fallas electrónicas, choques bien disimulados).

### “¿El escaneo OBD detecta todo?”

No todo, pero detecta un montón de cosas que a simple vista se pasan.

### “¿Y si el vendedor no quiere que lo revisen?”

Es una señal de alerta. Si está todo bien, lo normal es que no haya problema con una inspección.

### “¿La revisión sirve para negociar el precio?”

Totalmente: un informe con hallazgos te da base para negociar o para salir de la operación.

---

## También te puede interesar

Si estás armando tu compra paso a paso, estas dos guías te van a servir muchísimo:

[Qué revisar antes de comprar un auto usado (checklist)](/guias/que-revisar-antes-de-comprar-auto-usado-checklist)

[Qué papeles revisar al comprar un auto usado en Argentina](/guias/papeles-auto-usado-argentina-informe-dominio-verificacion-policial)

Si estás por comprar un usado, una inspección pre compra auto a domicilio te ayuda a decidir con tranquilidad y, si hace falta, a negociar con argumentos. En CABA y GBA podés [pedir la revisión de tu auto usado a domicilio](/).
    `
  },
  {
    id: '8',
    slug: 'que-revisar-antes-de-comprar-auto-usado-checklist',
    title: 'Qué revisar antes de comprar un auto usado: checklist completa (2026)',
    excerpt: 'Checklist completa para comprar un auto usado: papeles, motor en frío, carrocería, interior, prueba de manejo y señales de choque, inundación o kilometraje adulterado. Con PDF para imprimir.',
    author: 'carChecking',
    date: '2026-12-13',
    category: 'Comprando un Vehículo Usado',
    tags: ['qué revisar antes de comprar un auto usado', 'checklist compra auto usado', 'cómo revisar un auto usado', 'prueba de manejo', 'auto chocado', 'auto inundado', 'kilometraje adulterado', 'escaneo OBD'],
    image: `${base}images/hero_car.jpg`,
    metaTitle: 'Qué revisar antes de comprar un auto usado: checklist 2026 (PDF) | carChecking',
    metaDescription: 'Checklist paso a paso para revisar un auto usado antes de comprarlo: papeles, motor en frío, carrocería, interior, prueba de manejo y señales de choque o inundación. Descargala en PDF.',
    structuredData: {
      '@context': 'https://schema.org',
      '@graph': [
        {
          '@type': 'Article',
          headline: 'Qué revisar antes de comprar un auto usado: checklist completa (2026)',
          datePublished: '2026-02-02',
          dateModified: '2026-12-13',
          author: { '@type': 'Organization', name: 'carChecking', url: 'https://www.carchecking.com.ar' },
          publisher: { '@type': 'Organization', name: 'carChecking', url: 'https://www.carchecking.com.ar' },
          url: 'https://www.carchecking.com.ar/guias/que-revisar-antes-de-comprar-auto-usado-checklist',
          inLanguage: 'es-AR',
        },
        {
          '@type': 'FAQPage',
          mainEntity: CHECKLIST_FAQ.map((f) => ({
            '@type': 'Question',
            name: f.q,
            acceptedAnswer: { '@type': 'Answer', text: f.a },
          })),
        },
      ],
    },
    content: `
## Qué revisar antes de comprar un auto usado: checklist completa

Comprar un usado sin revisarlo es apostar. No hace falta ser mecánico para descartar los casos más claros: con esta checklist, una linterna y media hora podés evitar los errores más caros.

**Descargá la checklist para imprimir:** [checklist-auto-usado-carchecking.pdf](/docs/checklist-auto-usado-carchecking.pdf). Llevala impresa y marcá cada punto mientras mirás el auto.

En resumen, el orden que conviene seguir es:

- **Papeles** antes de ir a verlo.
- **Motor en frío**, apenas llegás.
- **Carrocería y estructura** con luz natural.
- **Interior, electricidad y tablero.**
- **Prueba de manejo** de al menos 15 minutos.
- **Escaneo de la computadora** y revisión profesional si el auto pasó todo lo anterior.

---

## 0) Antes de ir a verlo: papeles y deudas

Muchas operaciones se caen por los papeles, no por la mecánica. Pedí la patente y revisá desde tu casa:

- **Informe de dominio:** quién es el titular y si el auto tiene prenda, embargo o inhibiciones. Ver [cómo pedir el informe de dominio](/guias/informe-de-dominio-auto-argentina-caba-gba).
- **Multas e infracciones:** consultalas por patente en [nuestro buscador de multas](/consultar-multa).
- **Deuda de patentes** en la jurisdicción donde está radicado.
- **Título y cédula:** que el vendedor sea el titular (o tenga autorización) y que los datos coincidan con el informe.
- **VTV vigente**, si corresponde en su jurisdicción.

Para el detalle de cada papel: [qué papeles revisar al comprar un auto usado](/guias/papeles-auto-usado-argentina-informe-dominio-verificacion-policial).

### Qué llevar el día que lo vas a ver

- Linterna (aunque sea la del celular).
- Un imán envuelto en un trapo: en zonas con mucha masilla no pega igual.
- Papel o trapo blanco para mirar el aceite y los fluidos.
- Esta checklist impresa.
- Si podés, alguien que te acompañe y, mejor todavía, un escáner OBD.

Pedí verlo **de día y con luz natural**. Con lluvia o de noche es casi imposible ver diferencias de pintura.

---

## 1) Motor: miralo en frío

Pedile al vendedor que **no arranque el auto antes de que llegues**. Un motor que ya está caliente puede esconder arranques difíciles, ruidos y humo que aparecen solo en frío. Si cuando llegás el capot está tibio, preguntá por qué.

- ¿Arranca a la primera, en frío?
- ¿Sale humo por el escape al arrancar o al acelerar? Humo azul suele indicar consumo de aceite; blanco espeso y persistente, posible paso de refrigerante; negro, mezcla rica.
- ¿El ralentí es estable o tiembla?
- ¿Hay pérdidas de aceite o refrigerante debajo del auto o sobre el motor?
- **Aceite:** sacá la varilla y mirá el nivel y el color. Mirá también la tapa de carga: una pasta blanquecina ("mayonesa") puede ser condensación por viajes cortos, pero también puede indicar una falla de junta de tapa de cilindros.
- ¿Olor fuerte a combustible?

Tip: un motor exageradamente lavado puede ser solo prolijidad, o puede ser para tapar pérdidas.

## 2) Refrigeración: la falla cara más común

- ¿El nivel de refrigerante es correcto y el líquido se ve limpio, sin aceite?
- ¿Las mangueras están en buen estado, sin parches ni abrazaderas nuevas por todos lados?
- Durante la prueba, ¿la temperatura se mantiene normal y el electroventilador arranca?

Las recalentadas están entre los problemas más caros y más comunes en usados mal mantenidos.

## 3) Caja y embrague (o transmisión automática)

- ¿Los cambios entran suave, sin ruidos ni rascadas?
- ¿El embrague patina (acelerás y el auto no responde igual)?
- ¿El pedal de embrague "toma" muy arriba? Puede estar gastado.
- En automáticos: ¿cambia suave o da tirones o patinadas?

## 4) Frenos, suspensión, dirección y neumáticos

- Al frenar, ¿el auto se va para un lado o vibra el volante?
- ¿Golpea o hace ruido al pasar baches?
- ¿Los neumáticos están gastados parejo? Un desgaste irregular indica alineación, amortiguadores o tren delantero.
- **Edad de las cubiertas:** el código DOT termina en cuatro números (semana y año de fabricación). Cubiertas con muchos años aunque tengan dibujo son un gasto cercano: contemplalo en el precio.

## 5) Carrocería: cómo saber si un auto fue chocado

- Diferencias de tono o de brillo en la pintura entre paneles.
- Separaciones desparejas entre puertas, capot y baúl.
- Tornillos de guardabarros, capot o bisagras con marcas de llave (indican desarme).
- Una óptica nueva y otra vieja.
- Masilla, soldaduras o pintura en zonas que no se ven: debajo de las alfombras del baúl, en los zócalos, en los marcos de las puertas.
- Pasá el imán por los paneles: si en una zona no pega o pega distinto, puede haber masilla.

Un choque no siempre significa "no comprar", pero sí revisar bien la reparación y negociar con información.

## 6) Interior, electricidad y tablero

- **Testigos del tablero:** al poner contacto (sin arrancar), deben encenderse todos, incluidos airbag, ABS y "check engine", y apagarse al arrancar. Si alguno no se enciende nunca, puede estar anulado para ocultar una falla.
- Probá todo: levantavidrios, cierre centralizado, luces, bocina, limpiaparabrisas, aire acondicionado y calefacción.
- Desgaste del volante, la palanca, los pedales y la butaca: ¿es coherente con los kilómetros?

## 7) Cómo detectar un auto inundado

- Olor a humedad que no se va, o perfume en exceso.
- Óxido en los rieles de los asientos o en los tornillos del piso.
- Barro o humedad debajo de las alfombras, en el baúl o en el hueco de la rueda de auxilio.
- Fallas eléctricas aleatorias (vidrios, cierre, tablero).

Los autos inundados suelen dar problemas eléctricos con el tiempo, aunque hoy anden bien.

## 8) Kilometraje: que todo sea coherente

No hay un truco infalible, pero estas señales ayudan (más detalle en la [guía para verificar el cuentakilómetros](/guias/guia-verificar-cuentakilometros-no-alterado)):

- El desgaste del interior no coincide con los kilómetros.
- El historial de service tiene huecos o fechas y kilómetros que no cierran.
- Los kilómetros de la última VTV o del último service son mayores que los del tablero.
- En algunos modelos, el escaneo OBD permite contrastar datos guardados en otros módulos.

[[inspection_cta:checklist]]

## 9) La prueba de manejo

Pedí manejar al menos 15 minutos, con calle y, si se puede, un tramo más rápido:

- Ruidos al doblar, frenar o acelerar.
- Vibraciones a velocidad de ruta.
- El auto va derecho con el volante suelto.
- Frenos firmes, sin vibraciones.
- La temperatura se mantiene estable.
- Al volver, mirá de nuevo debajo del auto por pérdidas.

## 10) Escaneo de la computadora (OBD)

El escaneo lee la memoria de fallas de la ECU. Sirve para:

- Ver fallas activas o pendientes.
- Detectar si borraron errores hace poco (por ejemplo, justo antes de mostrar el auto).
- Encontrar problemas intermitentes que en una prueba corta no aparecen.

Más detalle: [para qué sirve escanear un vehículo](/guias/para-que-sirve-escanear-un-vehiculo).

---

## Señales de alerta en el vendedor

- No deja revisar el auto con tranquilidad o no acepta una revisión mecánica.
- Lo arrancó antes de que llegaras y no te deja verlo en frío.
- El que vende no es el titular y no tiene cómo demostrar que puede venderlo.
- El precio está muy por debajo del mercado y hay apuro por cerrar.
- No tiene título o cédula, o los datos no coinciden.

## Qué hacer con lo que encontraste

- **Detalles menores:** usalos para negociar. Un presupuesto de lo que hay que arreglar es el mejor argumento.
- **Fallas importantes** (motor, caja, estructura, inundación): no avances, por más tentador que sea el precio.
- **Si vas a señar:** dejá escrito que la operación queda sujeta a la revisión mecánica y a que los papeles estén en orden. Tenés un modelo en [recibo de seña de venta de vehículo](/guias/recibo-de-sena-de-venta-de-vehiculo).

## Revisión profesional antes de comprar

Esta checklist sirve para descartar autos. Para decidir si comprar uno que pasó el primer filtro, conviene una revisión completa: mecánica, carrocería, escaneo OBD y prueba de manejo, con un informe escrito. En CABA y GBA hacemos la [revisión de autos usados a domicilio](/) por ${servicePriceText()}. Podés ver [un informe de ejemplo](/#informe-ejemplo) para saber qué vas a recibir.

## Preguntas frecuentes

${CHECKLIST_FAQ.map((f) => `### ${f.q}\n${f.a}`).join('\n\n')}

## También te puede interesar

[Inspección pre compra auto a domicilio: qué incluye y por qué conviene](/guias/inspeccion-pre-compra-auto-a-domicilio)

[Dónde revisar un auto antes de comprarlo en CABA y GBA](/guias/donde-revisar-auto-antes-de-comprar-caba-gba)

[Cómo saber si un auto es robado](/guias/como-saber-si-un-auto-es-robado-argentina)
    `
  },
  {
    id: '9',
    slug: 'papeles-auto-usado-argentina-informe-dominio-verificacion-policial',
    title: 'Qué papeles revisar al comprar un auto usado en Argentina (para no llevarte sorpresas)',
    excerpt: 'Guía simple de papeles para comprar un auto usado en Argentina: informe de dominio, verificación policial, prenda, multas, VTV y grabado de autopartes.',
    author: 'carChecking',
    date: '2026-02-02',
    category: 'Comprando un Vehículo Usado',
    tags: ['qué papeles revisar auto usado Argentina', 'informe de dominio', 'verificación policial', 'auto con prenda', 'multas', 'VTV', 'grabado autopartes', 'Argentina'],
    image: `${base}images/engine_bay.jpg`,
    metaTitle: 'Papeles auto usado Argentina: dominio, verificación, prenda, multas y VTV | carChecking',
    metaDescription: 'Guía de papeles para comprar un auto usado en Argentina: informe de dominio, verificación policial, prenda, multas, VTV y grabado de autopartes.',
    content: `
## Qué papeles revisar al comprar un auto usado en Argentina (para no llevarte sorpresas)

En Argentina, un auto puede estar impecable… y aun así ser un problema si la documentación no está en orden. Por eso, antes de señar o cerrar, conviene revisar algunos puntos básicos.

Acá va una guía simple, bien “a tierra”.

Si además querés revisar el auto por fuera y por dentro, te recomiendo esta checklist: [qué revisar antes de comprar un auto usado](/guias/que-revisar-antes-de-comprar-auto-usado-checklist).

## 1) Informe de dominio auto: qué es y por qué te conviene pedirlo

El **informe de dominio** te ayuda a ver información clave del vehículo, por ejemplo:
- Quién es el titular
- Si tiene **prenda**
- Si hay **embargos** u otras restricciones

En otras palabras: te ayuda a evitar comprar un auto que después sea difícil (o imposible) de transferir como corresponde.

[[inspection_cta:policial]]

## 2) Verificación policial auto usado

La **verificación policial** sirve para constatar que los números de motor y chasis estén bien y coincidan, y que no haya señales de adulteración.

Aunque es un paso habitual en transferencias, también es una buena medida de seguridad para vos como comprador.

## 3) Auto con prenda: cómo saberlo y qué significa

Si el auto tiene prenda, suele estar asociado a una financiación. ¿Qué implica?
- Puede complicar la transferencia
- Puede requerir levantamiento/cancelación antes de cerrar

Por eso es tan importante detectarlo con tiempo (y no después de pagar).

## 4) Multas antes de comprar un auto: cuidado con las deudas

Antes de comprar, revisá el tema multas porque:
- Pueden generar deudas
- En algunos casos pueden trabar trámites o sumar costos inesperados

Podés [consultar las multas por patente](/consultar-multa) — el registro es distinto en cada jurisdicción, por ejemplo [CABA](/consultar-multa/multas-caba) y [Provincia de Buenos Aires](/consultar-multa/multas-provincia-buenos-aires).

Consejo: dejá claro por escrito cómo se resuelve (quién paga qué) antes de cerrar.

## 5) VTV vencida: ¿es “no comprar”?

No siempre. Una **VTV vencida** puede ser solo desorden… o puede ser que el auto no estaba en condiciones.

Lo más sano es tomarlo como señal para:
- Revisar mecánica con más atención
- Considerar posibles arreglos
- Negociar el precio si corresponde

## 6) Grabado de autopartes obligatorio

El **grabado de autopartes** es un requisito común en varias jurisdicciones. Si falta, puede ser un costo/gestión extra.

Antes de comprar:
- Verificá si está hecho
- Confirmá qué se exige en tu zona para no trabarte después

## Checklist rápido (lo esencial)

Antes de pagar:
- Titularidad clara (quién firma)
- Informe de dominio OK (sin prenda/embargos problemáticos)
- Verificación policial viable/hecha
- Estado de multas claro
- VTV al día o negociación por los arreglos
- Grabado de autopartes (si aplica)

## Consejo final: papeles + mecánica = compra inteligente

La mejor compra es la que hacés con información real. Lo ideal es combinar:
- Revisión de papeles (dominio, prenda, multas, VTV)
- Inspección pre compra (mecánica + escaneo OBD)

Así reducís muchísimo el riesgo y comprás con tranquilidad.

## También te puede interesar

[Inspección pre compra auto a domicilio: qué incluye y por qué conviene](/guias/inspeccion-pre-compra-auto-a-domicilio)

[Qué revisar antes de comprar un auto usado (checklist)](/guias/que-revisar-antes-de-comprar-auto-usado-checklist)
    `
  },

  {
    id: '1',
    slug: 'guia-verificar-cuentakilometros-no-alterado',
    title: 'Guía para verificar que el cuentakilómetros no ha sido alterado',
    excerpt: 'Aprenda a detectar si el odómetro de un vehículo fue modificado. Conozca las señales de alerta en cuentakilómetros analógicos y digitales.',
    author: 'carChecking',
    date: '2024-01-15',
    category: 'Revisión del Vehículo',
    tags: ['cuentakilómetros', 'fraude', 'odómetro', 'kilometraje', 'verificación'],
    image: `${base}images/engine_bay.jpg`,
    metaTitle: 'Guía para verificar que el cuentakilómetros no ha sido alterado | carChecking',
    metaDescription: 'Aprenda a detectar cuentakilómetros adulterados. Guía completa para verificar odómetros analógicos y digitales antes de comprar un auto usado.',
    content: `
## Tipos de cuentakilómetros

Uno de los puntos más importantes en la revisión de un vehículo es cerciorarse de la cantidad de kilómetros con la que éste cuenta, y para realizar esta tarea no es suficiente confiar en lo que marca el cuentakilómetros. Para comenzar debemos comentar que hay dos tipos de cuentakilómetros: uno analógico (o mecánico) y uno digital.

En principio el cuentakilómetros (odómetro) mecánico es más simple de detectar cuando fue modificado.

## Detectando modificaciones en el cuentakilómetros mecánico

A la hora de revisar un vehículo con cuentakilómetros analógico hay más indicadores a los cuales debemos prestar atención. Un cuentakilómetros que no ha sido alterado presenta sus números alineados y sin ningún tipo de marcas.

En general cuando el cuentakilómetros es regresado se notarán algunas marcas de desgaste en las esquinas. También debemos observar con atención si cada uno de los dígitos está alineado con el siguiente, ya que a veces cuando el odómetro se regresa, y el trabajo no es hecho en forma prolija, sucede que hay una pequeña diferencia en la alineación entre los dígitos, sobre todo con el primero de la izquierda.

También preste atención a si el tablero tiene marcas de haber sido desmontado, ya que este paso es necesario para acceder al cuentakilómetros.

## Detectando modificaciones en el cuentakilómetros digital

Para detectar si el cuentakilómetros digital de un automóvil ha sido modificado es una tarea complicada y que solo puede ser realizada por un experto.

Sólo los autos de alta gama mantienen un registro en la computadora de la cantidad de kilómetros realizados y si estos fueron modificados al conectar un escáner se podrá detectar inmediatamente la adulteración.

En los vehículos que no son de alta gama, lo que podemos hacer como usuarios es llamar al concesionario de la marca del vehículo y verificar si las mantenciones han sido realizadas en tiempo y forma.

## Lo más importante: el desgaste general

Ya sea que podamos confirmar la cantidad de kilómetros realizados por el vehículo revisando los puntos anteriormente mencionados o no, hay otro aspecto más importante al cual el comprador del vehículo debe prestar suma atención: el desgaste general del mismo.

### Qué revisar:

- **Volante**: Desgaste del cuero o plástico
- **Pedales**: Goma desgastada, metal visible
- **Asientos**: Desgaste del tapizado, costuras
- **Pisos**: Alfombras gastadas
- **Neumáticos**: Si el auto tiene menos de 60.000 km, debería tener los neumáticos originales
- **Cierre de puertas**: Si el auto fue taxi/remís, las puertas cierran con más fuerza

### Kilometraje normal

Un vehículo en uso normal recorre entre 10.000 y 15.000 kilómetros al año. A la hora de comprar un vehículo usado, la verificación del desgaste de los componentes, independientemente de lo que indique el cuentakilómetros, es sumamente importante.

---

**¿Necesita una revisión profesional?** En carChecking verificamos el kilometraje real con escaneo computarizado y revisión mecánica completa.

Para complementar, te puede servir:

- [Inspección pre compra auto a domicilio: qué incluye y por qué conviene](/guias/inspeccion-pre-compra-auto-a-domicilio)
- [Qué papeles revisar al comprar un auto usado en Argentina](/guias/papeles-auto-usado-argentina-informe-dominio-verificacion-policial)

---

[[youtube:https://www.youtube.com/watch?v=No40lNXYgCA]]
[[youtube:https://www.youtube.com/watch?v=G4HFFAVkBvU]]
`
  },
  {
    id: '2',
    slug: '10-cosas-a-tener-en-cuenta-comprar-vehiculo-usado-argentina',
    title: '10 cosas a tener en cuenta al comprar un vehículo usado en Argentina',
    excerpt: 'Guía completa con los 10 aspectos fundamentales que debe considerar antes de comprar un auto usado en el mercado argentino.',
    author: 'carChecking',
    date: '2024-01-10',
    category: 'Comprando un Vehículo Usado',
    tags: ['compra de auto', 'usados', 'Argentina', 'guía', 'consejos'],
    image: `${base}images/hero_car.jpg`,
    metaTitle: '10 cosas a tener en cuenta al comprar un vehículo usado en Argentina | carChecking',
    metaDescription: 'Guía completa con 10 consejos esenciales para comprar un auto usado en Argentina. Evite fraudes y haga una compra segura.',
    content: `
## 1. Define tu presupuesto

Antes de empezar a buscar un vehículo usado en Argentina, es importante que tengas en cuenta cuánto dinero estás dispuesto a gastar en la compra. Esto te ayudará a enfocarte en los vehículos que se ajusten a tu presupuesto.

## 2. Investiga el modelo de vehículo que te interesa

Una vez que hayas definido tu presupuesto, es importante que investigues el modelo de vehículo que te interesa. Consulta precios, características y opiniones de expertos y usuarios sobre el modelo que te interesa.

## 3. Busca opciones confiables de venta

Existen diversas opciones para comprar un vehículo usado en Argentina, desde vendedores particulares hasta concesionarios de vehículos usados. Es importante que escojas opciones confiables para evitar estafas y problemas.

## 4. Verifica el estado mecánico del vehículo

Antes de comprar un vehículo usado en Argentina, es esencial que verifiques el estado mecánico del vehículo. Para ello, te recomendamos nuestro servicio de revisión de vehículos a comprar.

Si querés entender bien el proceso y qué incluye, mirá esta guía: [inspección pre compra auto a domicilio](/guias/inspeccion-pre-compra-auto-a-domicilio).

## 5. Revisa la documentación del vehículo

Además de verificar el estado mecánico del vehículo, es importante que revises la documentación del vehículo. Si estás en Argentina, acá tenés una guía simple y completa: [qué papeles revisar al comprar un auto usado en Argentina](/guias/papeles-auto-usado-argentina-informe-dominio-verificacion-policial).

En general, vas a querer revisar:

- Tarjeta verde
- Título de propiedad
- Historial de mantenimiento
- Informe de dominio

## 6. Realiza una prueba de manejo

Antes de tomar una decisión de compra, es recomendable que realices una prueba de manejo para verificar el comportamiento del vehículo en diferentes condiciones.

Si querés una lista rápida de qué mirar (motor, carrocería y prueba de manejo), usá esta checklist: [qué revisar antes de comprar un auto usado](/guias/que-revisar-antes-de-comprar-auto-usado-checklist).

## 7. Negocia el precio

Una vez que hayas verificado el estado mecánico del vehículo, revisado la documentación y realizado una prueba de manejo, es hora de negociar el precio. No tengas miedo de negociar para obtener el mejor precio posible.

## 8. Considera los costos adicionales

Al comprar un vehículo usado en Argentina, es importante que consideres los costos adicionales:

- Seguro del vehículo
- Impuestos (patente)
- Gastos de transferencia
- Puesta a punto

## 9. Verifica que no sea robado

Es fundamental verificar que el vehículo no tenga denuncias de robo. Esto se puede hacer mediante la verificación policial o consultando el número de chasis.

## 10. Toma tu tiempo antes de decidir

Finalmente, te recomendamos que tomes tu tiempo antes de tomar una decisión de compra. No te apresures y asegúrate de haber considerado todos los aspectos antes de invertir en un vehículo usado en Argentina.

---

**Comprar un vehículo usado en Argentina puede ser una excelente inversión**, siempre y cuando se tenga en cuenta estos diez aspectos importantes antes de tomar una decisión de compra.
    `
  },
  {
    id: '3',
    slug: 'para-que-sirve-escanear-un-vehiculo',
    title: 'Para qué sirve escanear un vehículo',
    excerpt: 'Descubra la importancia del escaneo computarizado y cómo esta tecnología puede revelar problemas ocultos en el vehículo que desea comprar.',
    author: 'carChecking',
    date: '2024-01-08',
    category: 'Revisión del Vehículo',
    tags: ['escaneo', 'diagnóstico', 'OBD', 'computarizado', 'fallas'],
    image: `${base}images/scanner_hands.jpg`,
    metaTitle: 'Para qué sirve escanear un vehículo | carChecking',
    metaDescription: 'Descubra para qué sirve el escaneo de vehículos. Tecnología de diagnóstico computarizado para detectar fallas ocultas antes de comprar un auto usado.',
    content: `
## Los talleres mecánicos de hoy

Los talleres mecánicos se parecen cada vez más a laboratorios de computación y menos a los tradicionales talleres mecánicos llenos de grasa y con olor a combustible. Es que con las nuevas tecnologías y los nuevos diseños de autos computarizados, hoy en día prácticamente bastaría con apretar una tecla para tener un diagnóstico completo del estado del vehículo.

## ¿Qué es el escaneo de vehículos?

La posibilidad de escanear un vehículo en la actualidad está al alcance de casi cualquier taller mecánico autorizado. Es posible a partir de tres elementos:

- Un programa de diagnóstico
- El equipo electrónico (celular o computadora)
- El cable de diagnóstico que conecta la computadora con el auto

### Historia del OBD

Recordemos que los sistemas computarizados se desarrollaron para minimizar la emisión de gases de combustión a la atmósfera. Al comienzo cada fabricante tenía su propio protocolo de diagnóstico.

A partir de 1996 se estableció un protocolo universal llamado **OBD II** (On Board Diagnostic Systems). Además se incorporó al tablero una luz de alarma que al encenderse indica algún problema en el vehículo y la ficha de autodiagnóstico de 16 pines.

## ¿Para qué sirve escanear un vehículo?

### Encontrar posibles fallas

La utilidad principal del escaneo del vehículo es encontrar posibles fallas. El escáner da la posibilidad de entrar a los diferentes sistemas bajo control:

- Electrónica del motor
- Protección del habitáculo
- Sistemas de bolsas de aire
- Frenos ABS
- Alarmas anti-arranque
- Y muchos más sistemas

### Detectar alteraciones

Si estamos comprando un auto usado, el escaneo del vehículo nos puede servir para saber si algunos dispositivos del vehículo han sido alterados. En estos casos es muy útil el **escáner de datos "en vivo"**.

La primera información de este tipo de escáner es si la luz del tablero está encendida o apagada. No es un dato menor: muchas veces se quita este dispositivo para que el futuro comprador no sepa si hay fallas.

### Verificar consistencia de datos

Los datos deben ser consistentes con la realidad; por ejemplo, si el coche está detenido, el sensor de velocidad debería indicar 0 km/h. Un problema muy frecuente es que la aguja del velocímetro se atore o no funcione.

## Lo que NO aparece al escanear un vehículo

Más allá de las bondades del escaneo del vehículo, es interesante saber que hay al menos **cuatro tipos de fallas que el escáner no siempre puede registrar**:

### 1. Fallas mecánicas

Las fallas en sistemas mecánicos que funcionan de manera independiente, por ejemplo en la suspensión, no pueden ser detectadas por el escáner.

### 2. Fallas electrónicas puras

Bajas de tensión o presión de la bomba de combustible no siempre son detectadas.

### 3. Adulteración de cuentakilómetros

Dependiendo de la computadora del vehículo, el escáner no siempre puede detectar una adulteración en el cuentakilómetros.

### 4. Daños estructurales

Golpes en el chasis, reparaciones de carrocería y otros daños estructurales no aparecen en el escaneo.

## Conclusión

El escáner debe ser considerado como una herramienta de diagnóstico complementaria. Los técnicos mecánicos deben saber que hay fallos que sólo ellos a partir de sus conocimientos y la revisión visual pueden detectar.

En carChecking combinamos el **examen ocular de nuestros expertos con el escaneo computarizado** para ofrecerle una revisión completa del vehículo.

Si querés ver cómo se aplica esto en una compra real, te puede servir:

- [Inspección pre compra auto a domicilio: qué incluye y por qué conviene](/guias/inspeccion-pre-compra-auto-a-domicilio)
- [Qué revisar antes de comprar un auto usado (checklist)](/guias/que-revisar-antes-de-comprar-auto-usado-checklist)

---

[[youtube:https://www.youtube.com/watch?v=LMTtf5Vb0rk]]
`
  },
  {
    id: '4',
    slug: 'ventajas-desventajas-comprar-vehiculo-usado',
    title: 'Ventajas y desventajas de comprar un vehículo usado',
    excerpt: 'Análisis completo de los pros y contras de comprar un auto usado versus uno nuevo. Tome la mejor decisión para su situación.',
    author: 'carChecking',
    date: '2024-01-05',
    category: 'Comprando un Vehículo Usado',
    tags: ['usados', '0km', 'ventajas', 'desventajas', 'comparación'],
    image: `${base}images/mechanic_portrait.jpg`,
    metaTitle: 'Ventajas y desventajas de comprar un vehículo usado | carChecking',
    metaDescription: 'Análisis completo de pros y contras de comprar un auto usado vs nuevo. Precio, garantía, tecnología y más factores a considerar.',
    content: `
## El mercado de usados en Argentina

El 0Km puede ser una meta, pero en el momento de cambiar el auto o adquirir uno por primera vez, surge la posibilidad de comprar un vehículo usado. En realidad, se comercializan más autos usados que nuevos. Por ejemplo en el año 2022 se vendieron más de 1,5 millones de vehículos usados, en tanto se patentaron algo más de 407.000 unidades.

## Desventajas de comprar un vehículo usado

### Garantías y seguros

Aunque la compra de un auto usado está cubierta por ciertas garantías, nunca será lo mismo que con uno nuevo. Los compradores de autos nuevos se benefician con la garantía del fabricante y la del concesionario.

Según la ley 24.240 de Defensa del Consumidor, los vehículos nuevos tienen una garantía legal de al menos 6 meses a partir de la entrega.

En cuanto a los seguros, el precio de un 0Km suele incluir la primera cuota del seguro ya contratado. Al comprar un vehículo usado existe el riesgo de que no cuente con el seguro obligatorio o existan deudas de seguros.

### Kilometraje

Se calcula que un auto utilizado normalmente debe recorrer unos 10.000 km al año. Si, por ejemplo, un auto de tres años de antigüedad lleva recorridos más de 35.000 km, significa que ha sido sometido a un uso intensivo.

**¡Cuidado con la alteración del cuentakilómetros!** Lamentablemente es un delito bastante común. Si querés ver señales claras, mirá esta guía: [cómo verificar que el cuentakilómetros no ha sido alterado](/guias/guia-verificar-cuentakilometros-no-alterado).

### Tecnología y personalización

La ventaja de un auto nuevo es que se pueden pedir con precisión las opciones que se desean. Los autos nuevos tienen una tecnología más actualizada que los usados.

### Menor eficiencia energética

Los autos 0Km obligatoriamente tienen que llevar una etiqueta de eficiencia energética vehicular. Esta etiqueta informa el consumo de combustible y el nivel de emisión de gases contaminantes.

Un auto usado, no solamente no contará con la etiqueta, sino que muy probablemente su consumo de combustible sea mayor.

## Ventajas de comprar un vehículo usado

### Precio y depreciación

El precio es uno de los factores determinantes. Para tener una idea de los valores, lo mejor es consultar la lista que publica mensualmente la Cámara del Comercio Automotor.

Por ejemplo en uno de los autos más vendidos en Argentina, el Peugeot 208, la diferencia de precio entre un 0Km y un usado de un año de antigüedad es del 10% o menos.

**La depreciación**: Un vehículo nuevo se desvaloriza más rápido que uno usado. El comprador de un 0Km debe absorber la depreciación inicial, que en algunos casos puede llegar al 40%.

### Variedad de modelos para elegir

El mercado de usados es más amplio que el de 0Km. Una marca puede lanzar unos 30 modelos nuevos, mientras que los modelos de la misma marca, con apenas dos años de antigüedad, pueden duplicar esa cantidad.

### Disponibilidad inmediata

Otra ventaja de comprar un vehículo usado es que todos los modelos que se pueden adquirir están disponibles en el mercado. No se debe esperar para tener el auto del color o las características preferidas.

### Menor costo de seguros e impuestos

Los seguros para autos usados son más económicos que los de coches 0Km. Además, el costo de la patente también es menor, así como los impuestos relacionados con la compra.

---

**¿Decidido a comprar un usado?** Recordá que carChecking ofrece un servicio completo de revisión del vehículo, que incluye kilometraje real, estado del motor, revisión de la carrocería y escaneo computarizado.

Para seguir, te recomiendo estas guías:

- [Inspección pre compra auto a domicilio: qué incluye y por qué conviene](/guias/inspeccion-pre-compra-auto-a-domicilio)
- [Qué revisar antes de comprar un auto usado (checklist)](/guias/que-revisar-antes-de-comprar-auto-usado-checklist)
- [Qué papeles revisar al comprar un auto usado en Argentina](/guias/papeles-auto-usado-argentina-informe-dominio-verificacion-policial)
    `
  },
  {
    id: '5',
    slug: 'que-diferencia-carchecking-de-la-competencia',
    title: '¿Qué nos diferencia de la competencia?',
    excerpt: 'Descubra por qué carChecking es la opción más confiable para la inspección de vehículos usados en Argentina. Experiencia y tecnología de punta.',
    author: 'carChecking',
    date: '2024-01-03',
    category: 'Nosotros',
    tags: ['diferencias', 'servicio', 'mecánicos', 'escáner', 'calidad'],
    image: `${base}images/mechanic_working.jpg`,
    metaTitle: '¿Qué nos diferencia de la competencia? | carChecking',
    metaDescription: 'Descubra por qué carChecking es líder en inspección de vehículos. Mecánicos certificados, escáner de última generación y más de 350 puntos revisados.',
    content: `
## Nuestra historia

Cuando carChecking se instaló en Buenos Aires no había otras empresas que brindaran el servicio de revisión de vehículos. A medida que en el país la venta de vehículos usados se incrementó, comenzaron a aparecer en el mercado otras empresas ofreciendo un servicio similar. Y si bien el servicio parecería ser el mismo hay grandes diferencias en cuanto al resultado.

A la hora de contratar el servicio de inspección de vehículos, lo que más le interesa al cliente es que la inspección sea exacta y que no se pase nada por alto. Para poder brindar este servicio en forma adecuada hay dos cosas que uno debe tomar en cuenta.

## 1. La capacitación del inspector

En carChecking **todos nuestros inspectores han sido mecánicos previamente**. Lo cual implica que al haberse dedicado durante años al rubro, tienen mucha experiencia en detectar problemas de las diferentes marcas y modelos de vehículos.

También a la hora de indicar el costo de reparación del problema encontrado durante la inspección sabrán calcularlo exactamente, ya que saben cuánto trabajo implica realizar la reparación y qué partes del vehículo se deben remover para acceder a la parte dañada.

### La competencia

Por otro lado, otras empresas que brindan este servicio en Buenos Aires en vez de utilizar mecánicos para realizar la inspección utilizan inspectores de seguro, los cuales tienen una idea general de cómo revisar un vehículo pero debido a que no han tenido el entrenamiento de trabajar en un taller mecánico muchos detalles se les pasarán por alto.

De la misma forma que al indicar un presupuesto de la reparación del vehículo inspeccionado, no podrán hacerlo con exactitud ya que no sabrán con precisión los pasos en los que consta la reparación del mismo.

## 2. La computadora de diagnóstico

El segundo punto a tener en cuenta a la hora de contratar el servicio es la computadora que utiliza el inspector para escanear el vehículo (si querés entender bien qué puede revelar un escaneo, mirá: [para qué sirve escanear un vehículo](/guias/para-que-sirve-escanear-un-vehiculo)).

Hoy por hoy hay una gran variedad de computadoras para escanear vehículos así como un amplio rango de precios los cuales van desde $350 hasta $25.000. La diferencia entre estas computadoras está en la capacidad que tienen para acceder a todos los sensores –módulos del vehículo y la exactitud con la que devuelve los resultados.

### Nuestra tecnología

En carChecking siempre hemos tenido como objetivo brindar el mejor servicio posible es por eso que utilizamos las mejores computadoras disponibles a las cuales actualizamos cada vez que las marcas lanzan nuevos modelos de vehículos.

### La competencia

Hemos notado que empresas que brindan el servicio utilizan escáners que no son los óptimos para la prestación del servicio y la mayoría de los problemas que detectan son los mismos problemas que la computadora del vehículo mostrará al poner en marcha el mismo.

## Conclusión

Estos son dos puntos fundamentales que usted deberá tener en cuenta a la hora de contratar un servicio para inspeccionar el vehículo que está por comprar.

Debido a que muchos clientes contratan nuestro servicio luego de haber tenido malas experiencias con otras empresas, es nuestro deber indicarles que **no todos los servicios que se ofrecen en Buenos Aires son los mismos**, en cuanto a lo que se ofrece y a la calidad de lo que se ofrece.

En carChecking hacemos un esfuerzo día a día para brindar el mejor servicio posible al menor costo.

Si querés ver ejemplos prácticos (y usarlo como guía antes de comprar), acá tenés tres lecturas útiles:

- [Inspección pre compra auto a domicilio: qué incluye y por qué conviene](/guias/inspeccion-pre-compra-auto-a-domicilio)
- [Qué revisar antes de comprar un auto usado (checklist)](/guias/que-revisar-antes-de-comprar-auto-usado-checklist)
- [Qué papeles revisar al comprar un auto usado en Argentina](/guias/papeles-auto-usado-argentina-informe-dominio-verificacion-policial)
    `
  },
  {
    id: '6',
    slug: 'como-saber-kilometraje-real-sin-revisar',
    title: '¿Cómo saber el kilometraje real del vehículo sin revisarlo?',
    excerpt: 'Métodos y herramientas para verificar el kilometraje real de un auto usado antes de la compra. Protéjase del fraude de cuentakilómetros.',
    author: 'carChecking',
    date: '2023-12-28',
    category: 'Revisión del Vehículo',
    tags: ['kilometraje', 'cuentakilómetros', 'verificación', 'fraude'],
    image: `${base}images/engine_bay.jpg`,
    metaTitle: '¿Cómo saber el kilometraje real del vehículo sin revisarlo? | carChecking',
    metaDescription: 'Aprenda métodos para verificar el kilometraje real de un auto usado. Protéjase del fraude de cuentakilómetros antes de comprar.',
    content: `
## El problema del kilometraje

Uno de los fraudes más comunes en el mercado de autos usados es la alteración del cuentakilómetros. Este delito puede hacer que pague mucho más de lo que realmente vale un vehículo. Por eso es fundamental verificar el kilometraje real antes de comprar.

## Métodos para verificar el kilometraje

### 1. Historial de service en concesionarios

La forma más confiable de verificar el kilometraje real es contactando al concesionario oficial de la marca. Si el vehículo realizó sus servicios de mantenimiento en talleres oficiales, tendrán registro de:

- Fecha de cada service
- Kilometraje declarado en cada visita
- Trabajos realizados

### 2. Revisión de la tarjeta de service

Muchos vehículos conservan la tarjeta de service donde se sella cada mantenimiento con el kilometraje. Verifique que:

- Los sellos sean de talleres reconocidos
- Los kilómetros vayan aumentando progresivamente
- Las fechas sean coherentes

### 3. Aplicaciones de diagnóstico

Existen aplicaciones que se conectan a la ECU del vehículo mediante un adaptador OBD2 Bluetooth. Estas apps pueden leer:

- Kilometraje almacenado en la computadora
- Códigos de error
- Datos de sensores en tiempo real

### 4. Desgaste del vehículo

El desgaste general del vehículo debe ser consistente con el kilometraje declarado:

**Interior:**
- Volante: desgaste del cuero, brillo en zonas de contacto
- Pedales: goma gastada, metal visible
- Asientos: desgaste del tapizado, costuras
- Alfombras: desgaste en zona del conductor

**Exterior:**
- Pintura: opacidad, rayones
- Ópticas: amarillamiento
- Neumáticos: desgaste, fecha de fabricación

### 5. Documentación

Revise todos los documentos del vehículo:

- Últimas VTVs (Verificación Técnica Vehicular)
- Boletas de seguro (declaran kilometraje)
- Facturas de neumáticos o repuestos

## Cálculo del kilometraje esperado

Un vehículo de uso particular recorre en promedio:

- **Uso normal**: 10.000 - 15.000 km/año
- **Uso intensivo**: 20.000 - 30.000 km/año
- **Uso mínimo**: 5.000 - 8.000 km/año

### Ejemplo práctico

Un auto de 5 años con uso normal debería tener entre 50.000 y 75.000 km. Si el cuentakilómetros marca 30.000 km, hay motivos para sospechar.

## Cuándo sospechar

Señales de alerta:

- El kilometraje es muy bajo para la antigüedad
- Hay inconsistencias en la documentación
- El desgaste no coincide con los kilómetros
- El vendedor presiona para cerrar rápido
- No permite una revisión profesional

## La mejor protección

La única forma de estar 100% seguro del estado real del vehículo es contratando una **revisión profesional** que combine:

- Escaneo computarizado de todos los módulos
- Revisión mecánica completa
- Análisis del desgaste general
- Verificación de documentación

---

**¿Va a comprar un vehículo usado?** No se arriesgue. En carChecking verificamos el kilometraje real y más de 350 puntos del vehículo.

---

[[youtube:https://www.youtube.com/watch?v=6vmVeevZEoE]]
`
  },
  {
    id: 'quien-paga-transferencia-auto-usado',
    slug: 'quien-paga-la-transferencia-de-un-vehiculo-usado',
    title: 'Quién paga la transferencia: el punto que conviene acordar antes de señar',
    excerpt:
      'Guía clara sobre quién suele pagar la transferencia de un auto usado en Argentina: qué gastos existen, qué se negocia y ejemplos de acuerdos entre comprador y vendedor.',
    author: 'carChecking',
    date: '2026-02-06',
    category: 'Documentación',
    tags: [
      'transferencia',
      'auto usado',
      'comprador',
      'vendedor',
      'DNRPA',
      '08',
      'sellos',
      'gestoría',
    ],
    image: `${base}images/hero_car.jpg`,
    metaTitle:
      'Quién paga la transferencia: el error que te puede costar caro | carChecking',
    metaDescription:
      'Lo que suele pasar entre particulares, qué gastos aparecen “de golpe” y cómo evitar discusiones por transferencia, sellos, verificación y gestoría.',
    content: `
## Quién paga la transferencia: el punto que conviene acordar antes de señar

En Argentina no existe una única respuesta “de manual”, porque **se negocia**. Pero sí hay una práctica común: 

- En la mayoría de operaciones entre particulares, **el comprador suele pagar la transferencia** (aranceles y sellos).
- El vendedor suele encargarse de **entregar la documentación en regla** y firmar lo necesario para que la transferencia se pueda hacer.

Lo importante es que **lo hablen antes de señar** y lo dejen claro (aunque sea por WhatsApp) para evitar discusiones.

---

## Preguntas frecuentes

### ¿El comprador siempre paga la transferencia?
No siempre. **Se negocia**. Pero en operaciones entre particulares, lo más habitual es que el **comprador** pague los **aranceles del registro** y los **sellos**. Si se acuerda “50/50” o si hay agencia/gestoría incluida, puede cambiar.

### ¿Qué paga el vendedor sí o sí?
El vendedor debería **entregar el vehículo y la documentación en regla** (y firmar lo necesario). Si tiene **multas, patentes u otras deudas a su nombre** que impiden transferir o encarecen el cierre, lo razonable es que las **regularice** o que se **descuenten del precio**. Antes de cerrar, [consultá las multas por patente](/consultar-multa) para saber si hay deuda.

### ¿Quién paga sellos, verificación y gestoría?
- **Sellos/impuestos provinciales:** suelen ir a cargo del **comprador**, salvo acuerdo distinto.
- **Verificación policial:** depende del caso y de la jurisdicción; muchas veces la paga el **comprador** si la exige el trámite, pero también puede pactarse.
- **Gestoría:** la paga quien la contrata; si la propone una parte (o una agencia la “impone”), pidan **detalle** y acuerden si se comparte.

### ¿Qué poner por escrito al señar?
Aunque sea por WhatsApp, dejá asentado:
- **Precio** y **monto de seña**
- **Plazo** para transferir
- **Quién paga**: aranceles, sellos, verificación, certificación de firmas e informe de dominio
- Si hay **gestoría**, **quién la elige** y **cuánto cuesta**
- Qué pasa si aparece una **deuda/multa** antes de transferir (se paga / se descuenta / se cancela la operación)

---

[[inspection_cta:transfer]]

## Qué gastos existen en una transferencia (para hablar con precisión)

Cuando alguien dice “la transferencia”, en realidad suele englobar varios conceptos. Los más comunes:

- **Aranceles DNRPA** (formularios / trámite de transferencia)
- **Sellos/impuestos provinciales** (según jurisdicción)
- **Verificación policial** (según el caso)
- **Certificación de firmas** (si corresponde)
- **Informe de dominio** (recomendado para el comprador)
- **Gestoría** (si se usa)

Por eso la pregunta real es: **¿quién paga qué?**

---

## Lo más habitual (acuerdos típicos)

### Caso 1: Compra-venta entre particulares (lo más común)
- **Comprador:** paga aranceles + sellos + gastos del registro.
- **Vendedor:** entrega la documentación y firma (08 / título / cédulas), y asume sus deudas personales si las hubiera.

### Caso 2: “Transferencia 50/50”
- Se divide el costo total de la transferencia a la mitad.
- Recomendación: definan si incluyen o no verificación policial, gestoría y/o informe de dominio.

### Caso 3: En concesionaria / agencia
- A veces la agencia incluye parte del costo dentro del precio (o lo cobra como “gastos administrativos”).
- Pedí siempre el detalle: **qué incluye** y **qué no**.

---

## Qué conviene negociar (y por qué)

- Si el vehículo tiene particularidades (prenda, sucesión, titularidad compleja), puede haber costos extra.
- Para el comprador, es muy recomendable pedir un **informe de dominio** antes de avanzar.

Si querés un estimado rápido del costo total, podés usar nuestra calculadora:

- **Calculadora de costos:** [/guias/calculadora-costos-transferencia-auto-usado](/guias/calculadora-costos-transferencia-auto-usado)

---

## Consejo práctico antes de señar

Antes de pagar una seña:

- Acordá quién paga la transferencia (y qué incluye).
- Definí un plazo para hacerla.
- Si vas a señar, usá un recibo simple (modelo PDF):
  - [/consejos/documentacion-vehiculo/recibo-de-sena-de-venta-de-vehiculo](/consejos/documentacion-vehiculo/recibo-de-sena-de-venta-de-vehiculo)

---

## ¿Querés comprar con más seguridad?

Además de la documentación, lo crítico es el estado real del vehículo. En carChecking realizamos una **revisión precompra** (mecánica + electrónica + carrocería) y entregamos **informe escrito con fotos**.

- **Solicitar turno:** [/solicitar-turno](/solicitar-turno)

---

[[youtube:https://www.youtube.com/watch?v=A9xAGi2W36o]]
`,
  },
  {
    id: 'garantias-auto-usado',
    slug: 'garantias-al-comprar-un-auto-usado-todo-lo-que-debes-saber',
    title: 'Garantías al comprar un auto usado: todo lo que debés saber (Argentina)',
    excerpt:
      'La garantía legal cubre aspectos técnicos y de papeles del auto usado. Qué aplica si comprás en concesionaria vs particular, plazos, certificado y qué hacer si necesitás reclamar.',
    author: 'carChecking',
    date: '2019-01-22',
    category: 'Documentación',
    tags: [
      'garantía',
      'garantía legal',
      'auto usado',
      'defensa del consumidor',
      'concesionaria',
      'compra-venta',
      'reclamos',
    ],
    image: `${base}images/hero_car.jpg`,
    metaTitle:
      'Garantías al comprar un auto usado: todo lo que debés saber (Argentina) | carChecking',
    metaDescription:
      'Qué garantías existen al comprar un auto usado en Argentina: garantía legal (LDC), diferencias entre concesionaria y particular, certificado de garantía y pasos para reclamar.',
    content: `
## Garantías al comprar un auto usado (Argentina)

Durante 2018 se transfirieron más de 1,6 millones de autos usados (vs. ~800.000 patentamientos). Es normal preocuparse por lo mecánico, pero además existe una **protección legal** importante cuando la compra es en concesionaria.

En esta guía tenés un resumen práctico de **qué cubre la garantía**, qué pasa si comprás a un particular y qué hacer si necesitás reclamar.

---

## Garantías al comprar un auto usado: en agencia vs a particular

### Compra de auto usado en concesionaria

Es un error creer que al comprar un usado “no se puede reclamar”. Cuando comprás en concesionaria existe una **garantía legal** (mínimo) y el vendedor debe cumplir requisitos.

La garantía legal está prevista por la **Ley 24.240 (Defensa del Consumidor)** y, desde una modificación en 2015, contempla un **plazo mínimo de 3 meses** para bienes muebles usados.

Además, algunas marcas ofrecen programas de “usados certificados” (según la marca y condiciones) con una garantía adicional.

### Compra a un particular

En operaciones **entre particulares**, la Ley de Defensa del Consumidor normalmente **no aplica** como relación de consumo, por lo que el vendedor no está obligado a otorgar garantía legal.

Aun así, podés **negociar** condiciones y protegerte con un **contrato de compraventa** donde conste el estado en que se entrega el vehículo.

---

## Todo sobre la garantía legal (LDC)

La garantía legal se vincula con el Art. 11 de la LDC y se relaciona con:

- **Servicio técnico** adecuado y suministro de partes y repuestos (Art. 12)
- **Responsabilidad solidaria** de productores/importadores/distribuidores/vendedores (Art. 13)
- **Certificado de garantía**: debe estar en castellano, claro y legible, y contener datos del vendedor + identificación técnica del vehículo + condiciones de uso/mantenimiento/reparación (Art. 14)

---

## Cómo se computa el plazo y cuándo se modifica

- El plazo (mínimo) es de **3 meses desde la entrega**.
- Puede **aumentarse por acuerdo** entre partes.
- Si el auto entra al taller por una reparación en garantía, el plazo se **extiende** por el tiempo que el vehículo no estuvo disponible.
- Si se realiza una reparación, el garante debe entregar una **constancia de reparación** (Art. 15) con: naturaleza de la reparación, piezas reemplazadas/reparadas y fechas de ingreso/entrega.
- Si la reparación no es satisfactoria y se sustituye el auto, se computa un **nuevo plazo de garantía**.

---

## Qué hacer si necesitás ejecutar la garantía

Antes de ir a una vía judicial, tenés alternativas:

- Reclamo por escrito (con constancia de recepción)
- Carta documento (citando LDC + decreto 1798/94, y reservando derechos)
- Denuncia en Defensa del Consumidor según la jurisdicción / Sistema Federal de Reclamos
- Solicitar mediación / arbitraje (según corresponda)

Si la compra fue a un particular, la lógica es similar: reclamo por escrito → carta documento → mediación.

---

## Recomendaciones carChecking

- Leé el contrato, especialmente la letra chica.
- Verificá **técnica + documentación** antes de cerrar.

Si querés reducir el riesgo, podés sumar una **revisión precompra** (mecánica + electrónica + carrocería) con informe:

- **Solicitar turno:** [/solicitar-turno](/solicitar-turno)

---

[[youtube:https://www.youtube.com/watch?v=BldBc8qwqfg]]
`,
  },
  {
    id: 'recibo-de-sena-pdf',
    slug: 'recibo-de-sena-de-venta-de-vehiculo',
    title: 'Recibo de seña de venta de vehículo (PDF): descargar modelo',
    excerpt:
      'Descargá un modelo de recibo de seña para compra-venta de un vehículo. Incluye campos básicos para dejar constancia del pago y condiciones.',
    author: 'carChecking',
    date: '2026-02-06',
    category: 'Documentación',
    tags: ['recibo de seña', 'seña', 'compra venta', 'documentación', 'auto usado', 'PDF'],
    image: `${base}images/hero_car.jpg`,
    metaTitle: 'Recibo de seña de venta de vehículo (PDF) – modelo para descargar | carChecking',
    metaDescription:
      'Modelo de recibo de seña para compra-venta de un vehículo (PDF). Qué datos incluir, recomendaciones y descarga directa.',
    content: `
## Recibo de seña de venta de vehículo (modelo PDF)

Si vas a señar un auto, conviene dejar constancia por escrito del monto, la fecha, los datos de las partes y las condiciones básicas (por ejemplo, qué pasa si alguna de las partes se arrepiente).

### Descargar PDF

- **Descargar recibo_de_sena.pdf:** [/docs/recibo_de_sena.pdf](/docs/recibo_de_sena.pdf)

---

## Qué conviene incluir en un recibo de seña

- Datos del comprador y del vendedor (DNI/CUIT, nombre y apellido)
- Dominio y datos del vehículo
- Monto de la seña y forma de pago
- Fecha y lugar
- Plazo para completar la operación
- Condiciones de devolución / penalidades
- Si todavía no revisaste el auto: que la operación queda sujeta a una revisión mecánica y a que el informe de dominio no muestre deudas, prendas ni inhibiciones. Así, si aparece un problema, las dos partes saben de antemano qué pasa con la seña.

[[inspection_cta:sena]]

## Antes de pagar el resto

La seña reserva el auto, pero el momento de revisarlo es antes de pagar el saldo y de firmar el 08. Para revisarlo vos primero, usá la [checklist para comprar un auto usado](/guias/que-revisar-antes-de-comprar-auto-usado-checklist), y para los papeles, la guía de [qué papeles revisar al comprar un auto usado](/guias/papeles-auto-usado-argentina-informe-dominio-verificacion-policial).
    `,
  },
  {
    id: 'como-calcular-precio-auto-usado',
    slug: 'como-calcular-precio-auto-usado-argentina',
    title: 'Cómo calcular el precio de un auto usado en Argentina: guía práctica',
    excerpt: 'Guía completa para saber cuánto vale un auto usado en Argentina: fuentes de referencia, factores que afectan el precio y errores comunes al tasar.',
    author: 'carChecking',
    date: '2026-02-11',
    category: 'Compra de Vehículos',
    tags: ['precio auto usado', 'valuación', 'tasar auto', 'cuánto vale mi auto', 'autos usados', 'Argentina', 'comprar auto usado'],
    image: `${base}images/hero_car.jpg`,
    metaTitle: 'Cómo calcular el precio de un auto usado en Argentina: guía práctica | carChecking',
    metaDescription: 'Guía para calcular el precio de un auto usado en Argentina: fuentes de referencia (InfoAuto, Mercado Libre), factores que suben o bajan el valor y errores comunes.',
    content: `
## Cómo calcular el precio de un auto usado en Argentina

Si estás por comprar o vender un usado, la primera pregunta es siempre la misma: **¿cuánto vale?**

El precio de un auto usado no es un número mágico: depende de varios factores y hay fuentes confiables para orientarte. Acá te cuento cómo hacer una valuación razonable sin volverte loco.

---

## Fuentes de referencia para tasar un auto usado en Argentina

### 1) InfoAuto (referencia del mercado)

**InfoAuto** es la guía de precios más usada en Argentina. La usan concesionarias, seguros y registros del automotor.

- Entrás con marca, modelo, versión y año
- Te da un precio de referencia (no es obligatorio, pero es un piso/techo orientativo)
- Es pago, pero muchas veces encontrás capturas o referencias en foros

**Link:** [https://www.infoauto.com.ar](https://www.infoauto.com.ar)

### 2) Mercado Libre / portales de clasificados

Mirar publicaciones similares en **Mercado Libre Autos** o **DeMotores** te da una idea de los precios de "calle":

- Buscá tu modelo exacto (versión, año, motor)
- Filtrá por kilometraje similar
- Mirá los que tienen más tiempo publicados (suelen estar caros) vs los recién publicados

> **Tip:** el precio publicado no es el precio final. En general hay margen para negociar un 5-15% dependiendo del caso.

### 3) Grupos de Facebook / foros de marca

Si el auto es de una marca específica (por ejemplo, un Peugeot 308, un Corolla, un Hilux), los grupos de Facebook o foros de marca suelen tener mucha data real de operaciones.

---

[[inspection_cta:price]]

## Factores que suben o bajan el precio de un usado

No todos los autos del mismo modelo valen lo mismo. Acá van los factores clave:

### Factores que SUBEN el precio

- **Pocos kilómetros** (y que sean reales, ojo con el cuentakilómetros adulterado)
- **Único dueño** (o pocos dueños)
- **Service oficial** con historial documentado
- **Color neutro** (blanco, gris, negro suelen valer más que colores raros)
- **Equipamiento completo** (cuero, techo, cámara, sensores)
- **Sin choques ni repintados**
- **Cubiertas y frenos nuevos**
- **VTV al día y papeles en regla**

### Factores que BAJAN el precio

- **Muchos kilómetros** (más de 20.000 km/año se considera alto)
- **Varios dueños** (desconfianza)
- **Sin service documentado** (¿le hicieron mantenimiento o no?)
- **Choques o repintados** (aunque estén bien hechos, bajan el valor)
- **Detalles estéticos** (abolladuras, tapizado roto, plásticos dañados)
- **Mecánica pendiente** (embrague, distribución, suspensión)
- **GNC mal instalado o vencido**
- **Deuda de patentes, [multas o infracciones](/consultar-multa)**

---

## Cómo calcular el precio paso a paso

### Paso 1: Conseguí el precio de referencia (InfoAuto o similar)

Ese es tu punto de partida. Por ejemplo: "InfoAuto dice $15.000.000".

### Paso 2: Ajustá según el kilometraje

- Si tiene menos km que el promedio → sumale un 5-10%
- Si tiene más km que el promedio → restale un 5-15%

### Paso 3: Ajustá según el estado general

- Impecable, sin detalles → precio de referencia o un poco más
- Algunos detalles menores → precio de referencia
- Detalles importantes (choque, mecánica) → restá entre 10-25%

### Paso 4: Compará con el mercado real

Mirá publicaciones similares. Si tu cálculo da $14M y hay 10 autos iguales a $12M, el mercado está más bajo.

### Paso 5: Considerá el margen de negociación

Si vas a vender, publicá un poco arriba para tener margen. Si vas a comprar, ofrecé un poco abajo.

---

## Errores comunes al tasar un auto usado

### "Me dijeron que vale más porque le puse X"

La realidad: accesorios como stereo, llantas o escapes no suman tanto como creés. A veces ni suman.

### "Tiene pocos kilómetros, vale más"

Ojo: si el auto tiene pocos km pero estuvo parado mucho tiempo, puede tener problemas (gomas secas, batería, frenos pegados). No siempre "poco km" = mejor.

### "Lo compré hace un año a X, ahora vale más"

En Argentina con inflación puede pasar, pero no es regla. Depende de la demanda del modelo y del estado del auto.

### "El mecánico me dijo que está perfecto"

Tener una opinión está bien, pero para negociar (o para estar seguro) conviene una **revisión formal con informe**.

---

## ¿Conviene pedir una revisión antes de comprar?

Sí, siempre. No importa qué tan lindo se vea: una inspección precompra te puede ahorrar un problema de miles de dólares.

Si el auto tiene fallas ocultas, el precio que te piden no tiene sentido. Y si está perfecto, tenés argumento para no dejarte bajar el precio.

**¿Querés que lo revisemos por vos?**

- **Solicitar turno:** [/solicitar-turno](/solicitar-turno)

---

## Resumen rápido

| Paso | Qué hacer |
|------|-----------|
| 1 | Consultá InfoAuto o similar |
| 2 | Ajustá por km |
| 3 | Ajustá por estado |
| 4 | Compará con publicaciones reales |
| 5 | Dejá margen para negociar |

Y si tenés dudas sobre el estado real del auto, pedí una revisión antes de cerrar.

---

## Preguntas frecuentes

**¿InfoAuto es obligatorio?**
No. Es una referencia. El precio final lo definen comprador y vendedor.

**¿Puedo confiar en el kilometraje?**
No al 100%. Si te interesa verificarlo, mirá esta guía: [cómo verificar que el cuentakilómetros no ha sido alterado](/guias/guia-verificar-cuentakilometros-no-alterado).

**¿Qué pasa si el auto tiene prenda o deuda?**
Eso baja el valor (o directamente hace que no convenga comprarlo). Pedí un **informe de dominio** antes de señar.

- **Servicio de gestoría:** [/servicio-gestoria](/servicio-gestoria)

---

[[youtube:https://www.youtube.com/watch?v=a2iZLzLHSfw]]
`,
  },
  {
    id: 'vendedor-no-firma-08',
    slug: 'que-hacer-si-vendedor-no-firma-formulario-08',
    title: '¿Qué sucede si el vendedor no quiere firmar el 08? Guía completa',
    excerpt: 'Qué hacer si el vendedor del auto no quiere firmar el formulario 08: alternativas legales, cómo prevenir el problema y qué dice la ley en Argentina.',
    author: 'carChecking',
    date: '2026-02-11',
    category: 'Documentación',
    tags: ['formulario 08', 'transferencia', 'vendedor no firma', 'DNRPA', 'documentación', 'autos usados', 'Argentina'],
    image: `${base}images/scanner_hands.jpg`,
    metaTitle: '¿Qué hacer si el vendedor no quiere firmar el 08? | carChecking',
    metaDescription: 'Guía sobre qué hacer si el vendedor no firma el formulario 08 en Argentina: opciones legales, cómo prevenirlo y quién paga los costos de transferencia.',
    content: `
## ¿Qué sucede si el vendedor no quiere firmar el formulario 08?

Una de las situaciones más complicadas al comprar un auto usado es cuando el vendedor **se niega a firmar el formulario 08** o directamente desaparece después de cobrar. Sin ese formulario, no podés hacer la transferencia y el auto queda a nombre del titular anterior.

Acá te explico qué podés hacer, cómo prevenirlo y quién paga qué en una transferencia.

---

## ¿Quién paga los costos de la transferencia?

Antes de hablar del problema, aclaremos los costos:

### Lo que paga el comprador (en general)

- **Formularios** (08, CETA si aplica)
- **Aranceles del registro** (transferencia)
- **Sellados provinciales**
- **Gestoría** (si usás una)

Estos costos son elevados y, salvo que se negocie otra cosa, los asume el comprador.

### Lo que paga el vendedor

- **Verificación policial**: es requisito para vender y debe estar al día. El vendedor tiene que presentar la verificación vigente.
- **Deudas de patentes, multas o infracciones**: si el auto tiene deuda, el vendedor debería saldarla antes de la venta (o descontarla del precio). Podés [verificar las multas por patente](/consultar-multa) antes de firmar.

> **Tip:** siempre conviene dejar claro quién paga qué **antes** de cerrar el trato.

---

[[inspection_cta:transfer]]

## ¿Qué pasa si el vendedor no quiere firmar el 08?

### La realidad (sin vueltas)

Si ya pagaste la totalidad del auto y el vendedor no aparece o se niega a firmar el formulario 08, **legalmente no hay forma de obligarlo**.

No existe un mecanismo judicial rápido para forzar la firma. Podés iniciar acciones legales, pero son lentas, costosas y muchas veces no llegan a nada.

### ¿Por qué pasa esto?

Algunas razones comunes:

- El vendedor no es el titular real (te vendió un auto que no era suyo)
- Hay deudas o embargos que el vendedor no quiere afrontar
- El vendedor simplemente no quiere "complicarse" con el trámite
- Mala fe o estafa directa

---

## Cómo prevenir este problema

La única forma de evitarlo es **no pagar la totalidad hasta tener el 08 firmado**.

### Procedimiento recomendado

1. **Verificá la documentación antes de señar**
   - Título del automotor
   - Cédula verde/azul
   - DNI del titular (que coincida)
   - Verificación policial vigente

2. **Pedí un informe de dominio**
   - Así sabés si hay prendas, embargos o inhibiciones
   - Si hay problemas, no avances

3. **Firmá el 08 antes de pagar el total**
   - Podés pagar una seña y acordar que el saldo se paga **después** de firmar el 08 en el registro o ante escribano
   - Nunca entregues el 100% sin tener el 08 firmado

4. **Hacé la transferencia lo antes posible**
   - No dejes pasar semanas con el 08 firmado sin presentarlo
   - Cuanto antes esté a tu nombre, mejor

---

## ¿Qué opciones tenés si el vendedor no quiere ir al registro?

Si el vendedor tiene buena voluntad pero no puede (o no quiere) ir al registro, hay alternativas:

### Opción 1: Llevalo vos

Si el problema es el traslado, ofrecele buscarlo y llevarlo al registro. A veces es solo un tema de comodidad.

### Opción 2: Firma ante escribano

El formulario 08 puede certificarse ante **escribano público**. Esto permite que el vendedor firme en una escribanía (más flexible en horarios y ubicación) y vos después presentás el 08 certificado en el registro.

### Opción 3: Poder especial

En algunos casos, el vendedor puede otorgar un **poder especial** para que otra persona (vos o un gestor) firme en su nombre. Esto requiere escritura pública.

---

## ¿Qué hacer si ya pagaste y el vendedor no firma?

Si ya estás en esta situación:

1. **Intentá contactar al vendedor** de todas las formas posibles (teléfono, WhatsApp, mail, domicilio)
2. **Enviá una carta documento** solicitando que cumpla con la firma del 08. Esto deja constancia legal.
3. **Consultá con un abogado**: dependiendo del monto, puede tener sentido iniciar acciones legales (aunque sean lentas)
4. **Denuncia penal**: si hay indicios de estafa, podés hacer una denuncia. No resuelve el problema de la transferencia, pero puede servir.

> **Importante:** sin el 08 firmado, el auto sigue a nombre del vendedor. Si él acumula multas o tiene un accidente, puede complicarte.

---

## ¿El gestor puede ayudar?

Sí. Un gestor del automotor experimentado puede:

- Asesorarte sobre la documentación antes de comprar
- Verificar que todo esté en orden
- Coordinar la firma del 08 (en registro o ante escribano)
- Hacer el seguimiento del trámite completo

En carChecking ofrecemos un **servicio de gestoría** donde te acompañamos en todo el proceso para que no tengas sorpresas.

- **Servicio de gestoría:** [/servicio-gestoria](/servicio-gestoria)

---

## Resumen: cómo evitar el problema del 08

| Paso | Qué hacer |
|------|-----------|
| 1 | Verificá documentación y que el vendedor sea el titular |
| 2 | Pedí informe de dominio |
| 3 | No pagues el 100% sin el 08 firmado |
| 4 | Si el vendedor no puede ir al registro, usá escribano |
| 5 | Transferí lo antes posible |

---

## Preguntas frecuentes

**¿Puedo circular con el auto sin transferir?**
Podés circular con la cédula y el 08 firmado, pero el auto sigue a nombre del vendedor. No es recomendable dejarlo así.

**¿Cuánto tiempo tengo para hacer la transferencia?**
Legalmente, la transferencia debe hacerse dentro de los 10 días de la operación. Si no, puede haber multas.

**¿El vendedor puede anular el 08 después de firmarlo?**
No. Una vez firmado y certificado, el 08 es válido para la transferencia.

**¿Qué pasa si el vendedor falleció?**
En ese caso, los herederos tienen que hacer la sucesión del vehículo primero. Es un trámite más largo y necesitás asesoramiento legal.

---

## ¿Querés evitar problemas con la documentación?

Nuestro servicio de gestoría te asesora y se encarga de todo el trámite.

- **Servicio de gestoría:** [/servicio-gestoria](/servicio-gestoria)
    `,
  },
  {
    id: 'vtv-verificacion-tecnica-vehicular',
    slug: 'verificacion-tecnica-vehicular-vtv-argentina',
    title: 'Verificación Técnica Vehicular (VTV): qué es, cuándo vence y cómo hacerla (Argentina)',
    excerpt:
      'Guía clara para entender la VTV: qué se controla, documentación, turnos, plazos en CABA y Provincia y qué pasa si te sale condicional o rechazada.',
    author: 'carChecking',
    date: '2026-02-11',
    category: 'Revisión del Vehículo',
    tags: ['VTV', 'verificación técnica', 'seguridad vial', 'CABA', 'Provincia de Buenos Aires', 'turno VTV', 'multas'],
    image: `${base}images/mechanic_working.jpg`,
    metaTitle: 'VTV: qué es, qué se controla y cómo hacerla en CABA y Provincia (Argentina) | carChecking',
    metaDescription:
      'Aprendé qué es la VTV (Verificación Técnica Vehicular), qué se controla, qué llevar, cómo sacar turno y qué significa Apto/Condicional/Rechazado en CABA y Provincia.',
    content: `
## VTV (Verificación Técnica Vehicular): qué es y por qué conviene hacerla a tiempo

La **Verificación Técnica Vehicular (VTV)** es un control periódico del estado del vehículo (seguridad + emisiones). Es obligatoria para circular según la jurisdicción y **una vez aprobada es válida en todo el país**.

Hacerla a tiempo sirve para:
- reducir riesgos mecánicos en la calle/ruta,
- evitar multas y problemas en controles,
- detectar fallas antes de que sean caras.

---

## Qué se controla en una VTV (resumen)

Según planta/jurisdicción, normalmente revisan:
- **Luces, bocina y limpiaparabrisas**
- **Frenos** (equilibrio por eje)
- **Dirección y tren delantero**
- **Suspensión**
- **Neumáticos** (desgaste)
- **Parte inferior** (pérdidas, escapes, chasis visible)
- **Gases de escape / emisiones**
- **Identificación** (patente, grabados y coincidencia con documentación)

---

## VTV en Provincia de Buenos Aires: plazos orientativos

Los plazos dependen de tipo de vehículo y antigüedad. A modo guía:
- Motos: exentas al inicio; luego **anual**.
- Autos particulares: exentos al inicio; luego **anual**.
- Vehículos comerciales: pueden tener frecuencia **semestral**.

Para info oficial, consultá la página de VTV de Provincia.

### Documentación típica
- Cédula verde/azul
- DNI / licencia
- Título (a veces solo la primera vez)
- Obvios extras si aplica (GNC, reverificación, etc.)

---

## VTV en CABA: cuándo corresponde

En CABA rige para vehículos particulares con más de cierto uso/antigüedad. Se gestiona con **turno** en plantas habilitadas y suele tardar ~20 minutos.

---

## Resultados: Apto, Condicional o Rechazado

- **Apto:** sin defectos relevantes. Te entregan oblea + certificado.
- **Condicional:** defectos leves. Te dan un plazo para corregir y **reverificar**.
- **Rechazado:** defectos graves. No deberías circular hasta reparar y reverificar.

---

## Consejos prácticos para aprobar (y no perder tiempo)

- Revisá **luces**, **balizas**, **limpia parabrisas** y **bocina** antes de ir.
- Chequeá **presión y estado de neumáticos**.
- Si tenés testigos encendidos, hacé un **escaneo** antes.

> Guía relacionada: [Para qué sirve escanear un vehículo](/guias/para-que-sirve-escanear-un-vehiculo)

---

## ¿Vas a comprar un usado? Ojo: la VTV aprobada no garantiza que esté “perfecto”

La VTV puede aprobar un auto con detalles leves. Si estás por comprar, lo más seguro es una **revisión precompra** (mecánica + estructura + escaneo) para detectar choques ocultos, kilometraje inconsistente y fallas.

- Solicitar turno: [/solicitar-turno](/solicitar-turno)
` ,
  },
  {
    id: 'vtv-caba-2026',
    slug: 'vtv-caba',
    title: 'Turno VTV CABA | Requisitos, costos y cómo sacar turno — Guía 2026',
    excerpt:
      'Guía completa para hacer la VTV en CABA: plantas con direcciones y horarios, cómo sacar turno paso a paso, precios actualizados, documentación necesaria y qué pasa si te rechazan.',
    author: 'carChecking',
    date: '2026-03-07',
    category: 'Revisión del Vehículo',
    tags: ['VTV CABA', 'turno VTV', 'requisitos VTV', 'costo VTV', 'Verificación Técnica Vehicular', '2026'],
    image: `${base}images/mechanic_working.jpg`,
    metaTitle: 'Turno VTV CABA | Requisitos, costos y cómo sacar turno — Guía 2026',
    metaDescription:
      'VTV CABA 2026: plantas con horarios, cómo sacar turno paso a paso, precio por categoría, checklist de documentos y qué hacer si te rechazan. Guía completa actualizada.',
    structuredData: {
      '@context': 'https://schema.org',
      '@graph': [
        {
          '@type': 'TechArticle',
          headline: 'Turno VTV CABA | Requisitos, costos y cómo sacar turno — Guía 2026',
          description: 'Guía completa para hacer la VTV en CABA: plantas con direcciones y horarios, cómo sacar turno paso a paso, precios actualizados, documentación necesaria y qué pasa si te rechazan.',
          datePublished: '2026-03-07',
          dateModified: '2026-03-22',
          author: { '@type': 'Organization', name: 'carChecking', url: 'https://www.carchecking.com.ar' },
          publisher: { '@type': 'Organization', name: 'carChecking', url: 'https://www.carchecking.com.ar' },
          url: 'https://www.carchecking.com.ar/guias/vtv-caba',
          inLanguage: 'es-AR',
        },
        {
          '@type': 'ItemList',
          name: 'Plantas VTV CABA 2026',
          description: 'Listado de plantas de Verificación Técnica Vehicular en la Ciudad Autónoma de Buenos Aires con direcciones y horarios',
          itemListElement: [
            {
              '@type': 'ListItem',
              position: 1,
              item: {
                '@type': 'LocalBusiness',
                name: 'Planta VTV San Telmo',
                address: { '@type': 'PostalAddress', streetAddress: 'Av. San Juan 450', addressLocality: 'San Telmo, Buenos Aires', addressCountry: 'AR' },
                openingHours: 'Mo-Fr 07:00-14:00',
              },
            },
            {
              '@type': 'ListItem',
              position: 2,
              item: {
                '@type': 'LocalBusiness',
                name: 'Planta VTV Palermo',
                address: { '@type': 'PostalAddress', streetAddress: 'Av. Luis María Campos 1320', addressLocality: 'Palermo, Buenos Aires', addressCountry: 'AR' },
                openingHours: 'Mo-Fr 07:00-14:00',
              },
            },
            {
              '@type': 'ListItem',
              position: 3,
              item: {
                '@type': 'LocalBusiness',
                name: 'Planta VTV Villa del Parque',
                address: { '@type': 'PostalAddress', streetAddress: 'Av. Nazca 206', addressLocality: 'Villa del Parque, Buenos Aires', addressCountry: 'AR' },
                openingHours: 'Mo-Fr 07:00-14:00',
              },
            },
            {
              '@type': 'ListItem',
              position: 4,
              item: {
                '@type': 'LocalBusiness',
                name: 'Planta VTV Villa Devoto',
                address: { '@type': 'PostalAddress', streetAddress: 'Av. Francisco Beiró 4510', addressLocality: 'Villa Devoto, Buenos Aires', addressCountry: 'AR' },
                openingHours: 'Mo-Fr 07:00-14:00',
              },
            },
            {
              '@type': 'ListItem',
              position: 5,
              item: {
                '@type': 'LocalBusiness',
                name: 'Planta VTV Parque Chacabuco',
                address: { '@type': 'PostalAddress', streetAddress: 'Av. Asamblea 970', addressLocality: 'Parque Chacabuco, Buenos Aires', addressCountry: 'AR' },
                openingHours: 'Mo-Sa 07:00-14:00',
              },
            },
            {
              '@type': 'ListItem',
              position: 6,
              item: {
                '@type': 'LocalBusiness',
                name: 'Planta VTV Villa Lugano',
                address: { '@type': 'PostalAddress', streetAddress: 'Escalada 3750', addressLocality: 'Villa Lugano, Buenos Aires', addressCountry: 'AR' },
                openingHours: 'Mo-Fr 07:00-14:00',
              },
            },
            {
              '@type': 'ListItem',
              position: 7,
              item: {
                '@type': 'LocalBusiness',
                name: 'Planta VTV Saavedra',
                address: { '@type': 'PostalAddress', streetAddress: 'Av. Balbín 3500', addressLocality: 'Saavedra, Buenos Aires', addressCountry: 'AR' },
                openingHours: 'Mo-Sa 07:00-14:00',
              },
            },
          ],
        },
        {
          '@type': 'FAQPage',
          mainEntity: [
            {
              '@type': 'Question',
              name: '¿Cómo saco turno para la VTV en CABA?',
              acceptedAnswer: { '@type': 'Answer', text: 'Entrás al portal oficial del GCBA (buenosaires.gob.ar/licenciasdeconducir/vtv), seleccionás la planta, elegís fecha y horario, y guardás el comprobante. El turno es obligatorio y sin él no te atienden.' },
            },
            {
              '@type': 'Question',
              name: '¿Cuánto cuesta la VTV en CABA en 2026?',
              acceptedAnswer: { '@type': 'Answer', text: 'A marzo de 2026: autos particulares $25.000–$35.000, motos $12.000–$18.000, taxis/remises $35.000–$50.000, vehículos con GNC $30.000–$45.000. Los valores se actualizan por resolución del GCBA.' },
            },
            {
              '@type': 'Question',
              name: '¿Qué pasa si me rechazan la VTV en CABA?',
              acceptedAnswer: { '@type': 'Answer', text: 'Si el resultado es Rechazado, el vehículo no puede circular. Debés reparar las fallas observadas y sacar un nuevo turno. Si es Condicional, tenés 30–45 días para subsanar las fallas menores y volver a la planta con costo reducido.' },
            },
            {
              '@type': 'Question',
              name: '¿Cuánto dura la VTV en CABA?',
              acceptedAnswer: { '@type': 'Answer', text: 'Para automóviles y camionetas particulares: 1 año. Para taxis, remises y transporte de pasajeros: 6 meses. Motocicletas: 1 año en general.' },
            },
          ],
        },
      ],
    },
    content: `
*Última actualización: marzo 2026*

## Turno VTV CABA: guía completa 2026

Si buscás hacer la VTV en CABA, esta guía tiene todo: **plantas con horarios y direcciones**, cómo **sacar turno paso a paso**, precios actualizados por categoría, checklist de documentos y qué hacer si te rechazan.

> **Tip:** ya que estás poniendo los papeles al día, aprovechá para [consultar las multas de CABA por patente](/consultar-multa/multas-caba) — tarda un minuto.

---

## Plantas VTV en CABA: direcciones y horarios 2026

CABA tiene 7 plantas oficiales distribuidas en distintas zonas. El turno es obligatorio y se gestiona desde el portal del GCBA eligiendo la planta de preferencia.

| Planta | Barrio / Zona | Dirección | Horario orientativo |
|---|---|---|---|
| San Telmo | Sur | Av. San Juan 450 | Lun–Vie 7:00–14:00 |
| Palermo | Norte | Av. Luis María Campos 1320 | Lun–Vie 7:00–14:00 |
| Villa del Parque | Centro-Oeste | Av. Nazca 206 | Lun–Vie 7:00–14:00 |
| Villa Devoto | Oeste | Av. Francisco Beiró 4510 | Lun–Vie 7:00–14:00 |
| Parque Chacabuco | Sur | Av. Asamblea 970 | Lun–Sáb 7:00–14:00 |
| Villa Lugano | Sur | Escalada 3750 | Lun–Vie 7:00–14:00 |
| Saavedra | Norte | Av. Balbín 3500 | Lun–Sáb 7:00–14:00 |

*Verificá horario actualizado en el portal oficial al sacar turno — pueden cambiar por feriados y temporada.*

---

## Cómo sacar turno VTV CABA: paso a paso

El turno es **obligatorio**: sin comprobante de turno no te atienden en la planta.

**Paso 1 — Accedé al portal oficial**
Ingresá a buenosaires.gob.ar/licenciasdeconducir/vtv desde cualquier dispositivo.

**Paso 2 — Iniciá sesión o creá una cuenta GCBA**
Necesitás usuario y contraseña del portal Buenos Aires Ciudad. Si no tenés, el registro lleva 2 minutos con tu DNI.

**Paso 3 — Seleccioná el tipo de vehículo y la planta**
Elegí la planta más conveniente. Podés elegir cualquiera independientemente de tu domicilio.

**Paso 4 — Elegí fecha y horario**
El sistema muestra disponibilidad en tiempo real. En enero y junio (meses de mayor vencimiento) los turnos se saturan: sacalo con al menos **2 semanas de anticipación**.

**Paso 5 — Guardá el comprobante**
Recibirás confirmación por correo. Guardá el PDF o tomá captura para presentarlo en la planta.

**Paso 6 — Presentate 10 minutos antes**
Llegá con el vehículo, la documentación y el comprobante impreso o en el celular. Si llegás tarde y perdés el turno, podés reprogramar online.

---

## Precio VTV CABA 2026 por categoría

*Actualizado: marzo 2026. Los aranceles se actualizan periódicamente por resolución del GCBA.*

| Categoría de vehículo | Precio orientativo 2026 |
|---|---|
| Automóvil / camioneta particular | $25.000 – $35.000 |
| Motocicleta | $12.000 – $18.000 |
| Taxi / remis / transporte de pasajeros | $35.000 – $50.000 |
| Vehículo con GNC (incluye control GNC) | $30.000 – $45.000 |
| Vehículo de carga liviana | $30.000 – $45.000 |
| Re-verificación dentro del plazo condicional | Aprox. 30–50% del arancel original |

*Para el precio exacto al día, consultá el portal oficial del GCBA al sacar turno.*

---

## Checklist de documentos para la VTV CABA

Llevá todo esto el día del turno — si falta un documento obligatorio, no te verifican.

| Documento | Obligatorio |
|---|---|
| DNI del titular (o autorización notarial + DNI del autorizado) | ✓ Sí |
| Cédula verde del vehículo | ✓ Sí |
| Seguro del automotor vigente | ✓ Sí |
| Comprobante de turno (impreso o digital) | ✓ Sí |
| Revisión técnica GNC vigente (solo si tiene equipo) | ✓ Sí |
| VTV anterior | No, pero útil como referencia |

---

## Qué revisan en la VTV (checklist completo)

La verificación controla las condiciones de seguridad vial del vehículo:

- **Luces:** baja, alta, posición, giro, marcha atrás y freno.
- **Frenos:** frenada simétrica, freno de mano, estado de pastillas y discos.
- **Neumáticos:** profundidad de dibujo (mínimo legal 1,6 mm), estado de la banda y presión.
- **Dirección:** juego en volante, alineación.
- **Suspensión:** amortiguadores, rótulas, bieletas.
- **Emisiones:** gases de escape dentro de los límites (CO, HC).
- **Carrocería y vidrios:** parabrisas sin fisuras que limiten visibilidad.
- **Equipamiento de seguridad:** cinturones, bocina, limpiaparabrisas.
- **GNC (si aplica):** habilitación vigente del equipo instalado.

**Antes de ir:** revisá luces, presión de cubiertas, limpiaparabrisas, nivel de líquidos y que no haya testigos encendidos en el tablero.

---

## Qué pasa si te rechazan o dan condicional

| Resultado | Qué significa | Qué podés hacer |
|---|---|---|
| **Apto** | Todo en orden | Circulás normalmente. La VTV vence en 1 año (6 meses para taxis/remises). |
| **Condicional** | Fallas menores corregibles | Seguís circulando hasta 30–45 días. Reparás y volvés a la misma planta con **costo reducido**. |
| **Rechazado** | Fallas graves de seguridad | El vehículo **no puede circular**. Debés reparar, sacar nuevo turno y pagar el arancel completo. |

**Si te dan Condicional:**
1. Revisá el informe de observaciones que te entregan en la planta.
2. Llevá el vehículo a un taller para corregir los ítems señalados.
3. Volvé a la **misma planta** dentro del plazo indicado con el comprobante del turno anterior.
4. La re-verificación tiene costo reducido si volvés dentro del plazo.

**Si te Rechazan:**
1. El vehículo no puede circular legalmente hasta aprobar.
2. Reparás todas las fallas en un taller habilitado.
3. Sacás **nuevo turno** desde el portal.
4. Pagás el arancel completo en el nuevo turno.

---

## Preguntas frecuentes sobre la VTV en CABA

**¿Cuánto dura la VTV en CABA?**
Para automóviles y camionetas particulares: **1 año**. Para taxis, remises y transporte de pasajeros: **6 meses**. Motocicletas: 1 año en general.

**¿Qué pasa si no hago la VTV a tiempo?**
Circular sin VTV vigente es una infracción de tránsito que puede llegar a 5 UMA o más. En controles de tránsito pueden retener el vehículo.

**¿Puedo hacer la VTV en cualquier planta de CABA?**
Sí. El turno puede sacarse en cualquier planta del GCBA independientemente de tu domicilio o zona.

**¿Qué pasa si llevo el auto con una luz fundida?**
Ese ítem falla. Dependiendo de la gravedad, el resultado puede ser Condicional o Rechazado. Conviene resolverlo antes de ir.

**¿La VTV reemplaza una revisión mecánica?**
No. La VTV verifica ítems de seguridad vial reglamentados. Una [inspección precompra](/solicitar-turno) es mucho más exhaustiva: más de 350 puntos, escaneo OBD, carrocería y estructura.

---

## Si comprás un auto usado: dato clave

La VTV aprobada no garantiza que el vehículo esté en buen estado mecánico. Sumá una revisión precompra para detectar choques reparados, fallas ocultas, adulteración de kilometraje y problemas de electrónica.

- [Solicitar inspección precompra](/solicitar-turno)
    `,
  },
  {
    id: 'evitar-estafas-comprar-auto',
    slug: 'como-evitar-estafas-al-comprar-auto-usado',
    title: 'Cómo evitar estafas al comprar un auto usado en Argentina (guía simple)',
    excerpt:
      'Dos etapas clave para evitar estafas: revisar el vehículo (mecánica/estructura/electrónica) y revisar papeles (informe de dominio, multas, prenda, etc.).',
    author: 'carChecking',
    date: '2026-02-11',
    category: 'Comprando un vehículo usado',
    tags: ['estafas', 'autos usados', 'informe de dominio', 'prenda', 'embargo', 'kilometraje', 'concesionarias'],
    image: `${base}images/scanner_hands.jpg`,
    metaTitle: 'Cómo evitar estafas al comprar un auto usado en Argentina | carChecking',
    metaDescription:
      'Guía práctica para evitar estafas al comprar un usado: revisión mecánica + escaneo, y papeles (informe de dominio, multas, prenda, inhibiciones).',
    content: `
## Cómo evitar estafas al comprar un auto usado: el método en 2 etapas

En Argentina, muchas estafas en compra/venta de autos aparecen por dos motivos:
1) el auto tiene **problemas ocultos** (mecánicos/estructurales/electrónicos),
2) el auto tiene **problemas legales** (prenda, embargo, inhibición, denuncia, etc.).

Para ordenarte, pensalo en **dos etapas**.

---

## Etapa 1: Revisar el vehículo (antes de pagar)

Aunque “sepas algo de autos”, una revisión profesional suele ahorrarte plata.

Qué conviene mirar sí o sí:
- **Chapa y estructura:** señales de choque, repintado, alineaciones.
- **Motor y transmisión:** pérdidas, ruidos, humo, vibraciones.
- **Tren delantero/frenos:** ruidos, juego, desgaste.
- **Electrónica:** escaneo OBD para detectar fallas registradas.
- **Kilometraje:** coherencia entre odómetro y desgaste real.

Guías relacionadas:
- [Guía para verificar que el cuentakilómetros no ha sido alterado](/guias/guia-verificar-cuentakilometros-no-alterado)
- [Para qué sirve escanear un vehículo](/guias/para-que-sirve-escanear-un-vehiculo)

---

## Etapa 2: Revisar la documentación

Cuando el auto “cierra”, viene lo clave: **papeles**.

Checklist documental básico:
- **Informe de dominio** (titularidad + gravámenes)
- **Multas** y **patentes** (deudas)
- **Verificación policial** (si corresponde)
- Confirmar que quien vende **puede transferir**

Guía recomendada:
- [Qué papeles revisar al comprar un auto usado en Argentina](/guias/papeles-auto-usado-argentina-informe-dominio-verificacion-policial)

---

## Reglas de oro (para no caer)

- No señes ni pagues sin **identidad + documentación** mínimamente chequeada.
- Desconfiá de “ofertas” demasiado por debajo del mercado.
- No aceptes formularios firmados “por fuera” sin entender qué estás firmando.

---

## ¿Querés que revisemos el auto por vos?

Podemos hacer revisión precompra (mecánica + estructura + escaneo) y ayudarte a decidir.

- Solicitar turno: [/solicitar-turno](/solicitar-turno)
` ,
  },
  {
    id: 'garantia-informe-inspeccion',
    slug: 'garantia-informe-inspeccion-vehicular',
    title: 'Garantía sobre informes de inspección vehicular: qué cubre y qué no (en la práctica)',
    excerpt:
      'Qué considerar cuando una empresa promete “garantía” sobre una inspección: letras chicas, desgaste, exclusiones típicas y cómo comparar servicios de revisión.',
    author: 'carChecking',
    date: '2026-02-11',
    category: 'Revisión del Vehículo',
    tags: ['garantía', 'inspección vehicular', 'revisión precompra', 'póliza', 'letra chica'],
    image: `${base}images/engine_bay.jpg`,
    metaTitle: 'Garantía sobre informes de inspección vehicular: qué significa y qué mirar | carChecking',
    metaDescription:
      'Te explicamos cómo funcionan (y qué limitaciones tienen) las garantías en inspecciones vehiculares: exclusiones por desgaste, requisitos y recomendaciones.',
    content: `
## “Garantía” en una inspección vehicular: qué significa de verdad

Es común ver servicios que ofrecen “garantía” sobre el informe de inspección. Suena muy bien, pero **casi siempre hay condiciones** que la vuelven difícil de ejecutar.

La clave es entender:
- quién responde (empresa vs aseguradora),
- qué cubre y qué excluye,
- qué requisitos te piden para que sea válida.

---

## Por qué muchas garantías terminan cubriendo poco

En la práctica, muchas pólizas excluyen problemas atribuidos a:
- **desgaste normal**,
- mantenimiento deficiente,
- uso posterior del vehículo,
- fallas preexistentes no detectables sin desarme.

Y la mayoría de los problemas reales en un usado se explican, justamente, por **desgaste**.

---

## Preguntas para hacer antes de contratar

- ¿Me dan la **póliza** o condiciones por escrito?
- ¿Qué pasa si aparece una falla a los 15/30/60 días?
- ¿Exigen que repare todo lo observado para “activar” la cobertura?
- ¿Qué talleres habilitan? ¿cómo se reclama?

---

## Nuestra recomendación

Más que buscar una promesa de garantía, elegí un servicio por:
- experiencia del inspector,
- checklist real (estructura + mecánica + electrónica),
- calidad del informe (claro, con fotos, con prioridades),
- independencia (que no te quiera vender repuestos).

Si estás por comprar un usado, lo ideal es combinar inspección y escaneo:
- [Revisión de autos usados a domicilio en CABA y GBA](/)
- [Qué incluye una inspección pre compra](/guias/inspeccion-pre-compra-auto-a-domicilio)

Y si querés coordinar:
- [/solicitar-turno](/solicitar-turno)
` ,
  },
  {
    id: 'negociar-descuento-auto-usado',
    slug: 'como-negociar-precio-auto-usado-descuento',
    title: 'Cómo negociar el precio de un auto usado: estrategia para conseguir mejor descuento',
    excerpt:
      'Técnicas realistas para negociar un usado en Argentina: cómo comparar precios, detectar margen, usar hallazgos de la inspección y cerrar sin apuro.',
    author: 'carChecking',
    date: '2026-02-11',
    category: 'Comprando un vehículo usado',
    tags: ['negociación', 'precio', 'autos usados', 'descuento', 'inspección', 'CCA'],
    image: `${base}images/hero_mecanico_03.jpg`,
    metaTitle: 'Cómo negociar el precio de un auto usado en Argentina (con estrategia) | carChecking',
    metaDescription:
      'Guía para negociar el precio de un auto usado: investigación de mercado, margen real, argumentos técnicos, y cómo cerrar la operación de forma segura.',
    content: `
## Cómo negociar el precio de un auto usado (sin quemarte ni perder oportunidades)

Negociar no es “regatear por deporte”: es **pagar lo justo** según el estado real del auto y el mercado.

---

## 1) Llegá con datos (no con opiniones)

Antes de visitar:
- compará publicaciones similares (año/versión/km/zona),
- mirá referencias de precios cuando existan,
- anotá un rango realista.

Guía relacionada:
- [Cómo calcular el precio de un auto usado en Argentina](/guias/como-calcular-precio-auto-usado-argentina)

---

## 2) El descuento se gana con “hallazgos” (no con cara de póker)

Lo que más mueve el precio:
- detalles de chapa/pintura (repintado, choque),
- neumáticos y frenos (gastos inmediatos),
- pérdidas, ruidos, service pendiente,
- fallas electrónicas detectadas por escaneo,
- documentación ([multas](/consultar-multa), deudas, prenda, etc.).

Por eso, si podés, hacé una inspección y llevá el informe a la negociación.

- [Qué revisar antes de comprar un auto usado (checklist)](/guias/que-revisar-antes-de-comprar-auto-usado-checklist)

---

## 3) Ofrecé en serio y cerrá rápido cuando el auto lo vale

Si el auto está bien y el precio es razonable:
- negociá un margen lógico,
- pedí que te reserven con una seña **documentada**,
- no estires semanas porque aparece otro comprador.

---

## 4) Errores comunes al negociar

- Enamorarte del auto y perder objetividad.
- Discutir sin revisar papeles.
- Pagar todo sin tener la transferencia encaminada.

---

## ¿Querés una revisión precompra para negociar con base?

- [/solicitar-turno](/solicitar-turno)
` ,
  },
  {
    id: 'cuanto-tiempo-lleva-comprar-auto',
    slug: 'cuanto-tiempo-lleva-comprar-auto-usado',
    title: 'Cuánto tiempo lleva comprar un auto usado: búsqueda, revisiones y transferencia',
    excerpt:
      'Estimación realista del tiempo total para comprar un usado: cuántas visitas suelen ser, cuánto tarda revisar, y cuánto tiempo lleva la transferencia.',
    author: 'carChecking',
    date: '2026-02-11',
    category: 'Comprando un vehículo usado',
    tags: ['tiempo', 'transferencia', 'registro automotor', 'compra', 'usados'],
    image: `${base}images/mechanic_portrait.jpg`,
    metaTitle: '¿Cuánto tiempo lleva comprar un auto usado en Argentina? | carChecking',
    metaDescription:
      'Guía para estimar tiempos al comprar un auto usado: búsqueda, visitas, inspección precompra y transferencia. Cómo reducir demoras y riesgos.',
    content: `
## ¿Cuánto tiempo se “pierde” al comprar un auto usado?

Comprar un usado suele llevar más de lo que uno imagina. Entre **buscar**, **visitar**, **revisar** y **transferir**, es fácil que se te vaya más de un día.

---

## Tiempo típico (estimación)

- Búsqueda + llamados + coordinación: 1–3 horas (o más)
- Visita y revisión básica por auto: 1–2 horas
- Prueba de manejo + charla + papeles: 30–60 min
- Transferencia / turnos / registro: 2–5 horas (según caso)

En promedio, muchas personas visitan varios autos antes de decidir.

---

## Cómo reducir tiempo (sin aumentar riesgo)

1) Filtrá mejor online (fotos, historial, documentación)
2) Hacé una **revisión precompra** antes de señar/pagar
3) Chequeá papeles temprano (informe de dominio)
4) Si necesitás hacerlo rápido, considerá gestoría

- Guía: [Qué papeles revisar al comprar un auto usado](/guias/papeles-auto-usado-argentina-informe-dominio-verificacion-policial)

---

## Si querés que lo hagamos por vos

Podés coordinar una inspección en concesionaria o domicilio.

- [/solicitar-turno](/solicitar-turno)
` ,
  },
  {
    id: 'auto-robado-como-saber',
    slug: 'como-saber-si-un-auto-es-robado-argentina',
    title: 'Cómo saber si un auto es robado en Argentina: pasos para comprar con seguridad',
    excerpt:
      'Guía para reducir riesgos: chequeo de números de chasis/motor, informe de dominio, verificación policial y señales de alerta en la operación.',
    author: 'carChecking',
    date: '2026-02-11',
    category: 'Comprando un vehículo usado',
    tags: ['auto robado', 'informe de dominio', 'verificación policial', 'chasis', 'motor', 'documentación'],
    image: `${base}images/hero_car.jpg`,
    metaTitle: 'Cómo saber si un auto es robado (Argentina): informe de dominio y verificación | carChecking',
    metaDescription:
      'Pasos para comprar un auto usado con seguridad: revisar chasis/motor, pedir informe de dominio, hacer verificación policial y evitar señales típicas de fraude.',
    content: `
## Comprar un auto robado: por qué es un riesgo enorme

Si comprás un vehículo con pedido de captura o adulterado:
- podés **perder el auto**,
- podés tener problemas legales,
- y la plata es difícil de recuperar.

La idea es **prevenir** con un proceso simple.

---

## Paso 1: Revisá números de chasis/motor y señales de adulteración

En la inspección, prestá atención a:
- grabados irregulares,
- zonas lijadas/repintadas donde no debería,
- tornillería marcada por desarme,
- inconsistencias con la documentación.

---

## Paso 2: Pedí un informe de dominio

El **informe de dominio** te permite ver titularidad y gravámenes (prenda, embargo, etc.) y te da un panorama legal.

- Guía: [Informe de dominio en Argentina: qué es y cuándo pedirlo](/guias/informe-de-dominio-auto-argentina-caba-gba)

---

## Paso 3: Hacé verificación policial (cuando corresponde)

La verificación física es un filtro importante para detectar autos adulterados.

---

## Señales rojas durante la operación

- apuro excesivo por cobrar,
- “precio regalo” sin explicación,
- no quieren ir al registro,
- documentación rara o incompleta.

---

## Recomendación final

Antes de pagar, combiná **revisión técnica** + **papeles**.

- [/solicitar-turno](/solicitar-turno)

---

[[youtube:https://www.youtube.com/watch?v=wHdFwi_pw0g]]
` ,
  },
  {
    id: 'auto-antes-vacaciones',
    slug: 'checklist-auto-antes-viaje-vacaciones',
    title: 'Checklist del auto antes de salir a la ruta en vacaciones (Argentina)',
    excerpt:
      'Neumáticos, frenos, fluidos, luces, correa, amortiguadores y equipo obligatorio: lista práctica para viajar más seguro y evitar quedarte tirado.',
    author: 'carChecking',
    date: '2026-02-11',
    category: 'Revisión del Vehículo',
    tags: ['viaje', 'ruta', 'vacaciones', 'neumáticos', 'frenos', 'luces', 'seguridad vial'],
    image: `${base}images/mechanic_working.jpg`,
    metaTitle: 'Checklist del auto antes de salir a la ruta (vacaciones) | carChecking',
    metaDescription:
      'Lista completa para revisar el auto antes de viajar: neumáticos, frenos, líquidos, luces, correa, amortiguadores, documentación y equipo obligatorio en Argentina.',
    content: `
## Antes de salir a la ruta: revisá esto y viajá más tranquilo

Viajar en tu auto puede ser cómodo y más económico, pero en ruta cualquier falla se paga caro. Acá tenés un **checklist práctico**.

---

## 1) Neumáticos

- dibujo (mínimo legal),
- presión (incluida la rueda de auxilio),
- cortes o “huevos” en laterales,
- desgaste parejo (si está comido raro: alineación/amortiguación).

---

## 2) Frenos

- que no haga ruido metálico,
- que el pedal no se vaya al fondo,
- revisar líquido de frenos.

---

## 3) Líquidos

- aceite (nivel + cambio al día),
- refrigerante,
- dirección asistida,
- limpiaparabrisas.

---

## 4) Correa de distribución

Si estás cerca del kilometraje/tiempo recomendado, **no lo patees**.

---

## 5) Amortiguadores

Si rebota o está “blando”, afecta estabilidad y gasta neumáticos.

---

## 6) Luces

- posición, baja, alta,
- guiños, balizas,
- antiniebla si tenés.

---

## 7) Equipo para llevar

- matafuegos vigente,
- balizas,
- chaleco reflectivo,
- gato y llave,
- cargador de celular.

---

## 8) Documentación

Para papeles, mirá la guía específica:
- [Documentación para salir a la ruta en Argentina](/guias/documentacion-para-salir-a-la-ruta-argentina)

---

## ¿Querés una revisión completa antes de viajar?

- [/solicitar-turno](/solicitar-turno)
` ,
  },
  {
    id: 'comprar-auto-usado-argentina',
    slug: 'como-comprar-auto-usado-argentina',
    title: 'Cómo comprar un auto usado en Argentina: pasos legales y técnicos (guía 2026)',
    excerpt:
      'Proceso completo para comprar un usado: verificación técnica, prueba, checklist, informe de dominio, verificación policial y transferencia sin riesgos.',
    author: 'carChecking',
    date: '2026-02-11',
    category: 'Comprando un vehículo usado',
    tags: ['comprar auto usado', 'Argentina', 'transferencia', 'informe de dominio', 'verificación policial', 'garantía'],
    image: `${base}images/scanner_hands.jpg`,
    metaTitle: 'Cómo comprar un auto usado en Argentina: guía paso a paso | carChecking',
    metaDescription:
      'Guía paso a paso para comprar un auto usado en Argentina: revisión técnica, papeles, informe de dominio, verificación policial y transferencia. Evitá estafas.',
    content: `
## Comprar un auto usado en Argentina: el paso a paso que te evita problemas

Esta guía resume lo importante para comprar un usado con la menor cantidad de sorpresas.

---

## Paso 1: Definí presupuesto (incluí costos extra)

Sumá:
- transferencia,
- seguro,
- posibles arreglos iniciales.

---

## Paso 2: Revisá el auto (idealmente con un profesional)

- estructura/chapa,
- mecánica,
- escaneo.

Guías:
- [Qué revisar antes de comprar un auto usado](/guias/que-revisar-antes-de-comprar-auto-usado-checklist)
- [Para qué sirve escanear un vehículo](/guias/para-que-sirve-escanear-un-vehiculo)

---

## Paso 3: Revisá papeles

- [Qué papeles revisar al comprar un auto usado](/guias/papeles-auto-usado-argentina-informe-dominio-verificacion-policial)

---

## Paso 4: Señá solo si está todo encaminado

Usá un recibo bien hecho:
- [Recibo de seña de venta de vehículo](/guias/recibo-de-sena-de-venta-de-vehiculo)

---

## Paso 5: Transferí lo antes posible

- [¿Es necesario hacer la transferencia?](/guias/es-necesario-hacer-transferencia-auto-usado)

---

## ¿Querés que revisemos el auto por vos?

- [/solicitar-turno](/solicitar-turno)
` ,
  },
  {
    id: 'comprar-usado-en-concesionaria',
    slug: 'comprar-auto-usado-en-concesionaria-es-seguro',
    title: '¿Conviene comprar un auto usado en concesionaria? Ventajas, riesgos y cómo cubrirte',
    excerpt:
      'Las agencias pueden dar más comodidad, pero no siempre más seguridad. Qué revisar, qué preguntar y cómo usar una inspección precompra para evitar sorpresas.',
    author: 'carChecking',
    date: '2026-02-11',
    category: 'Comprando un vehículo usado',
    tags: ['concesionaria', 'agencia', 'usados', 'garantía', 'estafas', 'kilometraje'],
    image: `${base}images/engine_bay.jpg`,
    metaTitle: 'Comprar un usado en concesionaria: ¿es siempre seguro? (Argentina) | carChecking',
    metaDescription:
      'Te contamos pros y contras de comprar un auto usado en concesionaria: garantía, riesgos típicos y cómo protegerte con revisión técnica + papeles.',
    content: `
## ¿Es siempre seguro comprar un vehículo usado en una concesionaria?

No necesariamente. Hay concesionarias muy serias y otras que trabajan mal. La diferencia suele estar en:
- transparencia,
- historial y reputación,
- cómo resuelven garantías,
- estado real del vehículo.

---

## Ventajas típicas de comprar en agencia

- mayor oferta en un solo lugar,
- posible financiación,
- a veces, algún tipo de garantía.

---

## Riesgos frecuentes (lo que vemos seguido)

- kilometraje adulterado,
- arreglos cosméticos para “tapar” fallas,
- componentes no originales,
- agencias nuevas que cambian de nombre.

---

## Cómo cubrirte

1) Buscá reseñas y antigüedad real del comercio.
2) Pedí papeles y chequeá el informe de dominio.
3) Hacé una revisión precompra (sí, también en agencia).

- [/solicitar-turno](/solicitar-turno)

---

[[youtube:https://www.youtube.com/watch?v=XrM4sVW35CE]]
` ,
  },
  {
    id: 'es-necesario-transferir',
    slug: 'es-necesario-hacer-transferencia-auto-usado',
    title: '¿Es necesario hacer la transferencia cuando comprás un auto usado? Sí: por estas razones',
    excerpt:
      'Dejar el 08 sin transferir es una mala idea: vencimientos, riesgos civiles, problemas para vender y complicaciones si perdés contacto con el titular.',
    author: 'carChecking',
    date: '2026-02-11',
    category: 'Documentación',
    tags: ['transferencia', '08', 'registro automotor', 'cédula verde', 'comprar usado'],
    image: `${base}images/hero_mecanico_03.jpg`,
    metaTitle: '¿Es necesario hacer la transferencia al comprar un auto usado? | carChecking',
    metaDescription:
      'Explicación clara: por qué conviene transferir inmediatamente un auto usado, qué riesgos hay si no lo hacés y qué pasa si vence el 08.',
    content: `
## ¿Se puede “comprar” y no transferir? Se puede… pero es riesgoso

Mucha gente compra un auto y se queda con el **08 firmado** para “transferir después”. El problema es que eso puede dejarte en un limbo.

---

## Riesgos de no transferir

- Si vence el 08, necesitás al vendedor otra vez.
- Si perdés contacto con el titular, el trámite se complica.
- El auto sigue a nombre del vendedor (responsabilidad civil, [multas](/consultar-multa), etc.).

---

## Recomendación

Siempre que puedas:
- firmá y certificá correctamente,
- **transferí lo antes posible**.

Si querés acortar tiempos:
- [Turno rápido para transferencia](/guias/turno-rapido-transferencia-automotor)

Y si necesitás asistencia:
- [/servicio-gestoria](/servicio-gestoria)

---

[[youtube:https://www.youtube.com/watch?v=AdtFHovNL60]]
` ,
  },
  {
    id: 'seguro-al-comprar-usado',
    slug: 'seguro-al-comprar-auto-usado',
    title: 'Seguro al comprar un auto usado: cuándo contratarlo y qué errores evitar',
    excerpt:
      'No manejes sin seguro. Te explicamos por qué conviene asegurar antes de retirar el auto, qué pasa con la póliza del vendedor y tips para activarlo bien.',
    author: 'carChecking',
    date: '2026-02-11',
    category: 'Comprando un vehículo usado',
    tags: ['seguro', 'auto usado', 'póliza', 'cobertura', 'robo'],
    image: `${base}images/mechanic_portrait.jpg`,
    metaTitle: 'Seguro al comprar un auto usado: cuándo contratarlo (Argentina) | carChecking',
    metaDescription:
      'Guía: cuándo contratar el seguro al comprar un usado, qué pasa si el auto se roba antes de transferir, y consejos para activar cobertura sin demoras.',
    content: `
## Seguro al comprar un usado: cuándo conviene contratarlo

En Argentina es ilegal circular sin seguro. Además, hay un punto clave:

Si comprás el auto y lo retirás “para después” hacer el seguro, en ese período podés quedar expuesto.

---

## Riesgo típico: sin seguro a tu nombre

Si el auto se roba y la póliza está a nombre del vendedor, **quien cobra es el vendedor** (salvo acuerdo específico).

---

## Recomendación práctica

- Coordiná el seguro **antes de manejar**.
- Consultá desde qué hora/día te cubre (algunas compañías activan al día siguiente).
- Tené a mano datos de la cédula y fotos si te las piden.

---

## Checklist rápido

- ¿Cobertura contra terceros / todo riesgo?
- ¿Granizo? ¿robo total?
- ¿Franquicia?

---

Para el resto del proceso de compra:
- [Cómo comprar un auto usado en Argentina](/guias/como-comprar-auto-usado-argentina)

---

[[youtube:https://www.youtube.com/watch?v=BBO4YA7Jxis]]
` ,
  },
  {
    id: 'ex-uber-cabify-conviene',
    slug: 'comprar-auto-ex-uber-cabify-conviene',
    title: '¿Conviene comprar un auto que fue Uber o Cabify? Qué mirar antes de decidir',
    excerpt:
      'Autos con pocos años y muchos kilómetros: no siempre es malo. Te contamos cuándo puede convenir y qué revisar (desgaste real, service, tren delantero, etc.).',
    author: 'carChecking',
    date: '2026-02-11',
    category: 'Comprando un vehículo usado',
    tags: ['Uber', 'Cabify', 'kilometraje', 'desgaste', 'service', 'compra'],
    image: `${base}images/hero_car.jpg`,
    metaTitle: 'Comprar un auto ex Uber/Cabify: ¿conviene? Qué revisar | carChecking',
    metaDescription:
      'Guía para evaluar autos usados como Uber o Cabify: cuándo conviene, qué revisar en mecánica y desgaste, y cómo estimar el valor real.',
    content: `
## Autos ex Uber o Cabify: la pregunta real es el uso que le vas a dar

Hoy es común ver autos con 2–3 años y 50.000 a 80.000 km (o más). Eso no significa automáticamente que sea una mala compra.

---

## Cuándo puede convenir

- Si el precio refleja el kilometraje.
- Si tuvo **services al día**.
- Si el desgaste es coherente y el auto está bien mantenido.

---

## Qué revisar sí o sí

- tren delantero y suspensión,
- frenos,
- embrague/caja (según modelo),
- estado interior (butacas, volante, pedales),
- escaneo (fallas recurrentes),
- historial de mantenimiento.

Guía complementaria:
- [Cuántos kilómetros conviene que tenga un auto usado](/guias/cuantos-kilometros-conviene-auto-usado)

---

## Recomendación

En estos casos, la inspección precompra es clave.
- [/solicitar-turno](/solicitar-turno)

---

[[youtube:https://www.youtube.com/watch?v=KdO1v8Dll9w]]
[[youtube:https://www.youtube.com/watch?v=RVBU_8sTQSk]]
` ,
  },
  {
    id: 'cuantos-km-auto-usado',
    slug: 'cuantos-kilometros-conviene-auto-usado',
    title: '¿Cuántos kilómetros conviene que tenga un auto usado? (y por qué no es lo único importante)',
    excerpt:
      'El kilometraje solo no alcanza: importa el tipo de uso (ruta vs ciudad), el mantenimiento y el desgaste real. Cómo interpretarlo para pagar lo justo.',
    author: 'carChecking',
    date: '2026-02-11',
    category: 'Comprando un vehículo usado',
    tags: ['kilometraje', 'ruta', 'ciudad', 'desgaste', 'autos usados'],
    image: `${base}images/mechanic_working.jpg`,
    metaTitle: 'Cuántos kilómetros conviene que tenga un auto usado (Argentina) | carChecking',
    metaDescription:
      'Te explicamos cómo evaluar el kilometraje de un auto usado: uso en ruta vs ciudad, señales de desgaste real y cómo evitar pagar de más por un odómetro “bajo”.',
    content: `
## Kilometraje: dato importante, pero no definitivo

Un auto con pocos km puede estar mal tratado. Y uno con muchos km en ruta puede estar mejor de lo que parece.

Regla general orientativa: un uso “normal” suele estar alrededor de 10.000 a 15.000 km por año.

---

## Ruta vs ciudad: por qué cambia todo

En general:
- km en **ruta/autopista** = desgaste más parejo y menor,
- km en **ciudad** = más frenadas, baches, embrague, etc.

---

## Qué mirar además del odómetro

- volante/pedales/butacas,
- neumáticos y fecha,
- cierre/alineación de puertas,
- historial de mantenimiento.

---

## Si te preocupa el kilometraje adulterado

- [Cómo saber el kilometraje real sin revisarlo](/guias/como-saber-kilometraje-real-sin-revisar)
- [Guía para verificar que el cuentakilómetros no ha sido alterado](/guias/guia-verificar-cuentakilometros-no-alterado)

---

[[youtube:https://www.youtube.com/watch?v=rZJg3ZWRjNg]]
` ,
  },
  {
    id: 'mejores-autos-uber',
    slug: 'mejores-autos-para-uber-argentina',
    title: 'Los mejores autos para trabajar con Uber en Argentina: consumo, mantenimiento y costo',
    excerpt:
      'Qué modelos suelen elegirse por bajo consumo y repuestos accesibles, qué año mínimo exige la plataforma y consejos para bajar costo por kilómetro.',
    author: 'carChecking',
    date: '2026-02-11',
    category: 'Comprando un vehículo usado',
    tags: ['Uber', 'trabajar', 'autos', 'consumo', 'GNC', 'repuestos'],
    image: `${base}images/scanner_hands.jpg`,
    metaTitle: 'Mejores autos para Uber en Argentina: qué modelos convienen | carChecking',
    metaDescription:
      'Listado de autos usados elegidos para Uber por consumo y mantenimiento. Recomendaciones para bajar costo por km (incluido GNC) y qué revisar antes de comprar.',
    content: `
## Qué conviene buscar en un auto para Uber

Si vas a trabajar con apps, lo que manda es:
- **consumo**,
- **mantenimiento** y repuestos,
- confiabilidad,
- comodidad para pasajeros.

También revisá requisitos de la plataforma (año mínimo, etc.).

---

## Modelos típicos por relación costo/uso

En el mercado suelen elegirse modelos como:
- Chevrolet Corsa / Agile / Prisma
- Fiat Siena
- Volkswagen Voyage
- Renault Logan

> Ojo: la mejor opción depende de tu zona, presupuesto y disponibilidad.

---

## ¿GNC sí o no?

Puede bajar costo por km, pero depende del motor y del estado del equipo. Comprá solo si:
- el equipo está declarado y en regla,
- el auto está sano (compresión, temperatura).

---

## Recomendación antes de comprar

Si lo vas a usar intensivamente, **revisalo** como corresponde (mecánica + escaneo).
- [/solicitar-turno](/solicitar-turno)
` ,
  },
  {
    id: 'vender-auto-rapido-una-semana',
    slug: 'como-vender-auto-rapido-una-semana',
    title: 'Cómo vender tu auto rápido (en una semana): publicación, fotos y estrategia',
    excerpt:
      'Tácticas para vender un usado más rápido: cómo armar el aviso, qué fotos sacar, dónde publicar (portales + redes) y cómo ajustar precio sin regalarlo.',
    author: 'carChecking',
    date: '2026-02-11',
    category: 'Venta de vehículos',
    tags: ['vender auto', 'publicación', 'fotos', 'precio', 'MercadoLibre', 'Facebook'],
    image: `${base}images/engine_bay.jpg`,
    metaTitle: 'Cómo vender tu auto rápido: guía para vender en una semana | carChecking',
    metaDescription:
      'Guía para vender un auto usado más rápido: portales, redes sociales, fotos correctas, descripción, respuestas y estrategia de precio para acelerar la venta.',
    content: `
## Vender un auto rápido: la clave es el aviso (y el precio)

Si querés vender en pocos días, necesitás dos cosas:
- un aviso que genere confianza,
- un precio dentro de mercado.

---

## 1) Publicá mejor (no solo “publicar”)

Un buen aviso tiene:
- fotos nítidas (sin contraluz),
- descripción clara (sin mentir),
- información completa (año, versión, km, services, detalles),
- ortografía.

---

## 2) Fotos: lo que más vende

Sugerencia de set mínimo:
- frente/trasera/laterales,
- interior (tablero, asientos),
- motor,
- cubiertas,
- detalles (rayas, golpes).

---

## 3) Dónde publicar

- Portales de avisos
- Grupos de Facebook de tu zona

---

## 4) Ajuste de precio

Si en 3–5 días no hay consultas reales:
- revisá fotos,
- revisá precio,
- considerá bajar un pequeño porcentaje.

---

## Para evitar estafas en la operación

- No muestres el auto en tu casa.
- Cobrá por medios trazables.
- Cerrá con transferencia.

Guía: [¿Qué papeles revisar al comprar/vender un usado?](/guias/papeles-auto-usado-argentina-informe-dominio-verificacion-policial)
` ,
  },
  {
    id: 'como-vender-mi-auto-argentina',
    slug: 'como-vender-mi-auto-argentina',
    title: 'Cómo vender mi auto en Argentina: precio, seguridad, seña y transferencia',
    excerpt:
      'Guía paso a paso para vender un auto usado: cómo poner precio, dónde publicar, cómo mostrarlo con seguridad y cómo cobrar y transferir sin riesgos.',
    author: 'carChecking',
    date: '2026-02-11',
    category: 'Venta de vehículos',
    tags: ['vender auto', 'precio', 'transferencia', 'seña', 'seguridad'],
    image: `${base}images/hero_mecanico_03.jpg`,
    metaTitle: 'Cómo vender mi auto en Argentina: guía completa | carChecking',
    metaDescription:
      'Aprendé a vender tu auto usado en Argentina: cómo fijar precio, dónde publicarlo, cómo mostrarlo con seguridad y cómo cerrar pago y transferencia.',
    content: `
## Vender un auto usado: el paso a paso para hacerlo bien

---

## 1) Definí el precio de mercado

Compará tu auto contra publicaciones similares (año/versión/km/zona/estado). Si necesitás vender rápido, el precio manda.

---

## 2) Publicá donde está la demanda

Hoy la mayoría de compradores busca online. Publicá en varios lugares.

---

## 3) Mostralo con seguridad

- en lugar público,
- idealmente con alguien más,
- verificá que quien prueba tenga licencia.

---

## 4) Negociación y seña

Si aceptás seña, dejá todo por escrito.

---

## 5) Cobro y transferencia

Lo más seguro es recibir el pago por medios bancarios y hacer la transferencia correctamente.

Guía relacionada:
- [Costo de la transferencia de un auto usado](/guias/costo-transferencia-auto-usado-argentina)
` ,
  },
  {
    id: 'turno-rapido-transferencia',
    slug: 'turno-rapido-transferencia-automotor',
    title: 'Cómo conseguir un turno rápido para transferencia automotor (Argentina)',
    excerpt:
      'Qué hacer cuando el registro te da turno lejano: alternativas reales, firma de 08, gestoría y cómo evitar quedarte con el auto “en el aire”.',
    author: 'carChecking',
    date: '2026-02-11',
    category: 'Documentación',
    tags: ['turno', 'transferencia', 'registro automotor', 'gestoría', '08'],
    image: `${base}images/mechanic_portrait.jpg`,
    metaTitle: 'Turno rápido para transferencia automotor: opciones y consejos | carChecking',
    metaDescription:
      'Guía para conseguir turno rápido en el registro para transferencia: alternativas, firma del 08, uso de gestor y recomendaciones para comprar sin demoras.',
    content: `
## Cuando el registro te da turno lejano: qué opciones tenés

A veces el registro da turnos a 20–30 días. Si necesitás resolver rápido, lo importante es **no aumentar riesgo**.

---

## Opción 1: Gestoría

Un gestor puede ayudar con:
- turnos,
- control de papeles,
- seguimiento del trámite.

- [/servicio-gestoria](/servicio-gestoria)

---

[[inspection_cta:transfer]]

## Opción 2: Firmar y certificar el 08 primero

Si conseguís turno para firma/certificación, podés avanzar con el 08 y luego completar la transferencia.

Ojo: no dejes que venza.

---

## Recomendación

Si estás comprando, combiná:
- informe de dominio,
- verificación (si corresponde),
- firma correcta.

Guía: [Qué papeles revisar al comprar un auto usado](/guias/papeles-auto-usado-argentina-informe-dominio-verificacion-policial)

---

[[youtube:https://www.youtube.com/watch?v=o6014tzCVbE]]
` ,
  },
  {
    id: 'documentacion-ruta-vacaciones',
    slug: 'documentacion-para-salir-a-la-ruta-argentina',
    title: 'Documentación para salir a la ruta en Argentina: qué te pueden pedir',
    excerpt:
      'Lista rápida de papeles obligatorios y recomendados para circular: DNI, licencia, cédula, seguro, VTV/RTO y más. Plus: Mi Argentina.',
    author: 'carChecking',
    date: '2026-02-11',
    category: 'Documentación',
    tags: ['ruta', 'vacaciones', 'documentación', 'Mi Argentina', 'seguro', 'VTV'],
    image: `${base}images/scanner_hands.jpg`,
    metaTitle: 'Documentación para salir a la ruta en Argentina (checklist) | carChecking',
    metaDescription:
      'Checklist de documentación para viajar en auto en Argentina: DNI, licencia, cédula, seguro, VTV/RTO, patentes visibles y requisitos si tenés GNC.',
    content: `
## Checklist de documentación para viajar en auto (Argentina)

Si vas a salir a la ruta, te pueden pedir:
- DNI
- Licencia vigente
- Cédula del vehículo (verde o azul)
- Comprobante de seguro vigente
- Oblea/certificado de VTV o RTO (según jurisdicción)
- Patentes colocadas, legibles y sin alteraciones
- Si tenés GNC: oblea y comprobante vigente

---

## Tip útil: Mi Argentina

La app **Mi Argentina** permite llevar licencia y cédulas digitales (cuando están habilitadas/actualizadas).

---

## Para viajar seguro (revisión previa)

- [Checklist del auto antes de salir a la ruta](/guias/checklist-auto-antes-viaje-vacaciones)
` ,
  },
  {
    id: 'costo-transferencia-auto',
    slug: 'costo-transferencia-auto-usado-argentina',
    title: 'Costo de transferencia de un auto usado en Argentina: qué se paga y cómo se calcula',
    excerpt:
      'Qué compone el costo: arancel de transferencia, valuación, formularios, certificaciones, sellos, verificación y tasas según jurisdicción. Guía + calculadora.',
    author: 'carChecking',
    date: '2026-02-11',
    category: 'Documentación',
    tags: ['costo transferencia', 'arancel', 'DNRPA', 'sellos', 'valuación', '08'],
    image: `${base}images/mechanic_working.jpg`,
    metaTitle: 'Costo de transferencia de auto usado en Argentina: guía completa | carChecking',
    metaDescription:
      'Conocé qué se paga en una transferencia: aranceles DNRPA, valuación, sellos y tasas. Incluye consejos y una calculadora para estimar el total.',
    content: `
## ¿Cuánto cuesta una transferencia de auto en 2026?

La **transferencia de auto** es el trámite por el cual el Registro Nacional de la Propiedad Automotor (DNRPA) inscribe el cambio de titular. No hacerla deja el vehículo "en el aire": el vendedor sigue siendo el responsable legal aunque ya no lo tenga.

El costo total de la **transferencia de vehículos** en Argentina en 2026 depende de cuatro variables principales:
- Valuación oficial del vehículo (tabla DNRPA)
- Jurisdicción donde está radicado el auto (afecta los sellos)
- Si hay prenda, gravamen o cambio de radicación
- Si usás gestoría o hacés el trámite por tu cuenta

---

## Costo de transferencia automotor: tabla de conceptos 2026

| Concepto | Referencia | Quién lo paga |
|---|---|---|
| Arancel DNRPA (transferencia) | ~2% del valor de tasación | Comprador / ambos |
| Sellos Provincia de Buenos Aires | 3% del precio de compraventa | Comprador |
| Sellos CABA | 2.5% del precio | Comprador |
| Formulario 08 (precarga online) | Incluido en el arancel | Vendedor firma |
| Certificación de firma del vendedor | $30.000 – $80.000 | Vendedor |
| Cédula verde nueva | Incluida en el arancel | Comprador |
| Verificación policial (si aplica) | $15.000 – $50.000 | Comprador |
| Gestoría (opcional) | $80.000 – $200.000 | Quien contrata |

*Valores orientativos a marzo 2026. Los aranceles DNRPA se actualizan periódicamente.*

---

[[inspection_cta:transfer]]

## Cuánto cuesta una transferencia de auto: ejemplos por valor de vehículo

### Vehículo de valuación baja (hasta $5.000.000)

| Concepto | Estimado |
|---|---|
| Arancel DNRPA | $75.000 – $100.000 |
| Sellos (PBA) | $150.000 |
| Certificación + formularios | $30.000 – $80.000 |
| **Total estimado** | **$255.000 – $330.000** |

### Vehículo de valuación media ($5M – $15M)

| Concepto | Estimado |
|---|---|
| Arancel DNRPA | $100.000 – $300.000 |
| Sellos (PBA) | $150.000 – $450.000 |
| Certificación + formularios | $30.000 – $80.000 |
| **Total estimado** | **$280.000 – $830.000** |

### Vehículo de valuación alta (más de $15M)

| Concepto | Estimado |
|---|---|
| Arancel DNRPA | $300.000 – $600.000+ |
| Sellos (PBA) | $450.000+ |
| Certificación + formularios | $50.000 – $100.000 |
| **Total estimado** | **$800.000 – $1.300.000+** |

*Para calcular tu caso exacto usá nuestra [calculadora de transferencia](/guias/calculadora-costos-transferencia-auto-usado).*

---

## Valor de transferencia de auto: cómo calcula la base el DNRPA

El DNRPA publica tablas de **valuación oficial** que los registros usan como base de cálculo del arancel. Esto significa:

- Si el **precio de venta es mayor** a la valuación oficial → se calcula sobre el precio real.
- Si el **precio de venta es menor** → el registro toma la valuación oficial igualmente.

Esto impide declarar precios bajos para reducir aranceles y sellos. La valuación también varía según el año de fabricación y la marca/modelo del vehículo.

---

## Costo de transferencia: diferencias entre jurisdicciones

El mayor diferencial entre provincias está en los **sellos**. No todas las provincias cobran la misma tasa sobre el precio de compraventa:

| Jurisdicción | Alícuota sellos (referencia) |
|---|---|
| Provincia de Buenos Aires | 3% |
| CABA | 2.5% |
| Córdoba | 2% – 2.5% |
| Santa Fe | 2% |
| Otras provincias | Varía (consultar registro local) |

---

## Transferencia de vehículos: particular vs. agencia

- **Entre particulares**: ambos deben estar presentes o contar con Formulario 08 firmado y certificado ante escribano.
- **Compra en agencia/concesionaria**: la agencia gestiona el trámite. Verificá que el precio incluya aranceles y sellos, o que los discriminen claramente.
- **Con prenda vigente**: hay que cancelar la prenda antes de iniciar la transferencia, lo que suma un trámite y costo adicional.

---

## Recomendaciones antes de pagar

Antes de abonar la seña, asegurate de tener:
- [Informe de dominio](/guias/informe-de-dominio-auto-argentina-caba-gba): muestra si hay prenda, embargo o inhibición.
- [Verificación de multas](/consultar-multa): deudas de multas pueden trabar la transferencia.
- Revisión mecánica precompra: evitá sorpresas costosas después de firmar.

---

[[youtube:https://www.youtube.com/watch?v=zxBm57E6z6Q]]
` ,
  },
  {
    id: 'requisitos-transferencia-buenos-aires',
    slug: 'requisitos-transferencia-auto-buenos-aires',
    title: 'Requisitos para transferir un auto en Buenos Aires (Provincia): papeles y pasos',
    excerpt:
      'Documentación necesaria, formularios (08/13), verificación, CeTA cuando corresponde y plazos. Guía práctica para no ir y venir al registro.',
    author: 'carChecking',
    date: '2026-02-11',
    category: 'Documentación',
    tags: ['transferencia', 'Buenos Aires', 'DNRPA', '08', '13', 'CeTA', 'verificación'],
    image: `${base}images/scanner_hands.jpg`,
    metaTitle: 'Requisitos para transferencia de auto en Buenos Aires (Provincia) | carChecking',
    metaDescription:
      'Guía práctica con requisitos para transferir un auto en Provincia de Buenos Aires: DNI, CUIT/CUIL, título, cédula, 08, 13, verificación y plazos.',
    content: `
## Transferencia de auto en Provincia de Buenos Aires: qué necesitás en 2026

La **transferencia de auto** es el acto formal que te convierte en titular registral. Hasta que no esté hecha, el vendedor sigue siendo el responsable legal del vehículo: multas, accidentes y deudas siguen llegando a su nombre.

En Provincia de Buenos Aires el trámite se hace en el Registro Seccional correspondiente a la radicación del vehículo. A continuación, la documentación completa.

---

## Requisitos para transferencia de vehículos en Buenos Aires 2026

| Documento | Quién lo presenta | Observación |
|---|---|---|
| DNI comprador y vendedor | Ambas partes | Cónyuge si aplica |
| CUIT / CUIL / CDI | Ambas partes | Puede ser el del DNI |
| Título del automotor | Vendedor | Original |
| Cédula verde | Vendedor | Original |
| Formulario 08 firmado y certificado | Vendedor | Precarga en dnrpa.gov.ar |
| Formulario 13 | Comprador | Se completa en el registro |
| Verificación policial (según año) | Comprador | Obligatoria para muchos modelos |
| CeTA (si corresponde) | Comprador | Para valores altos de valuación |

---

[[inspection_cta:transfer]]

## Formulario 08: el documento clave de la transferencia de auto

El **Formulario 08** es la declaración jurada de transferencia de dominio. El vendedor debe:
1. Precargarlo en [dnrpa.gov.ar](https://www.dnrpa.gov.ar) o completarlo en el registro.
2. Firmarlo ante el registrador o certificar la firma ante escribano.
3. Entregarlo al comprador para completar el trámite.

Sin el 08 firmado y certificado, la transferencia no puede iniciarse.

---

## Plazos de la transferencia de vehículos

- **30 días hábiles** desde la firma del 08 para completar el trámite en el registro.
- Pasado ese plazo puede haber recargos o complicaciones adicionales.
- El vendedor sigue expuesto legalmente hasta que la transferencia esté inscripta.

---

## Costo de la transferencia de auto en Buenos Aires

| Concepto | Referencia 2026 |
|---|---|
| Arancel DNRPA | ~2% del valor de tasación |
| Sellos PBA | 3% del precio de compraventa |
| Certificación de firma | $30.000 – $80.000 |
| Verificación (si aplica) | $15.000 – $50.000 |

Para un cálculo exacto usá nuestra [calculadora de costos de transferencia](/guias/calculadora-costos-transferencia-auto-usado).

---

## Antes de firmar: checklist de la transferencia de auto

- Pedí el [informe de dominio](/guias/informe-de-dominio-auto-argentina-caba-gba): muestra si tiene prenda, embargo o inhibición.
- Verificá [multas en Provincia de Buenos Aires](/consultar-multa/multas-provincia-buenos-aires) y patentes adeudadas: una deuda puede trabar el trámite. Si el auto está radicado en Capital, revisá también [multas en CABA](/consultar-multa/multas-caba).
- Si el precio supera el umbral de CeTA, tené el certificado listo antes de ir al registro.
- No pagues el total sin tener el 08 firmado y certificado en mano.
` ,
  },
  {
    id: 'transferencia-sin-vendedor',
    slug: 'transferencia-auto-sin-vendedor',
    title: 'Transferencia de auto sin el vendedor: cuándo se puede y qué alternativas hay',
    excerpt:
      'Si no está el vendedor, normalmente no se puede transferir salvo que ya tengas 08 firmado y certificado. Qué hacer si no lo encontrás.',
    author: 'carChecking',
    date: '2026-02-11',
    category: 'Documentación',
    tags: ['transferencia', '08', 'vendedor', 'escribano', 'registro automotor'],
    image: `${base}images/engine_bay.jpg`,
    metaTitle: 'Transferencia de auto sin el vendedor: opciones reales (Argentina) | carChecking',
    metaDescription:
      'Te explicamos cuándo se puede transferir sin el vendedor (08 firmado y certificado) y qué alternativas hay si no lo encontrás o no quiere firmar.',
    content: `
## ¿Se puede transferir un auto sin el vendedor?

En general, **no**. La transferencia requiere la firma del titular (o representación válida) y su certificación.

La excepción práctica: si ya contás con el **Formulario 08 firmado y certificado**, podés continuar el trámite sin que el vendedor esté presente.

---

[[inspection_cta:transfer]]

## Si no tenés 08 firmado

- necesitás contactar al titular,
- o buscar alternativas como certificación ante escribano (según jurisdicción).

Guía relacionada:
- [Qué hacer si el vendedor no quiere firmar el 08](/guias/que-hacer-si-vendedor-no-firma-formulario-08)

---

[[youtube:https://www.youtube.com/watch?v=Bbmr4Xs4Ov0]]
` ,
  },
  {
    id: 'deuda-patentes-auto',
    slug: 'como-saber-si-auto-tiene-deuda-de-patentes',
    title: 'Cómo saber si un auto tiene deuda de patentes (antes de comprar)',
    excerpt:
      'Antes de transferir, revisá deuda de patentes. Qué consultar, dónde buscar según jurisdicción y cómo negociar si aparecen deudas.',
    author: 'carChecking',
    date: '2026-02-11',
    category: 'Documentación',
    tags: ['patentes', 'deuda', 'transferencia', 'multas', 'usados'],
    image: `${base}images/hero_mecanico_03.jpg`,
    metaTitle: 'Deuda de patentes: cómo revisar un auto antes de comprar (Argentina) | carChecking',
    metaDescription:
      'Guía práctica para revisar si un vehículo tiene deuda de patentes antes de comprar: qué consultar, cómo negociar el pago y por qué conviene chequearlo.',
    content: `
## Deuda de patentes: por qué conviene chequear antes de comprar

Para transferir, conviene confirmar que el vehículo no tenga deudas relevantes. Si aparecen, lo mejor es **negociarlo antes** de cerrar.

---

## Cómo revisar (según jurisdicción)

La consulta cambia por provincia/municipio. En general necesitás:
- dominio/patente,
- en algunos casos datos adicionales.

Las **multas de tránsito** van por registro separado de la patente: podés consultarlas en [CABA](/consultar-multa/multas-caba), [Provincia de Buenos Aires](/consultar-multa/multas-provincia-buenos-aires) y otras jurisdicciones.

---

## Qué hacer si hay deuda

Opciones típicas:
- que el vendedor pague antes,
- descontarlo del precio y que pague el comprador (con comprobante).

Guía complementaria:
- [¿Quién paga la transferencia de un vehículo usado?](/guias/quien-paga-la-transferencia-de-un-vehiculo-usado)
` ,
  },
  {
    id: 'verificacion-patente',
    slug: 'verificacion-patente-argentina',
    title: 'Verificación de patente antes de comprar: infracciones, patentes, dominio e informe',
    excerpt:
      'Antes de pagar un usado, chequeá infracciones, deuda de patentes e informe de dominio. Guía rápida para evitar sorpresas en el registro.',
    author: 'carChecking',
    date: '2026-02-11',
    category: 'Documentación',
    tags: ['patente', 'infracciones', 'deudas', 'informe de dominio', 'transferencia'],
    image: `${base}images/mechanic_portrait.jpg`,
    metaTitle: 'Verificación de patente (Argentina): qué revisar antes de comprar | carChecking',
    metaDescription:
      'Guía para verificar un dominio/patente antes de comprar un auto usado: infracciones, patentes adeudadas e informe de dominio para evitar bloqueos en la transferencia.',
    content: `
## Verificar la patente antes de comprar: 3 chequeos que te ahorran problemas

Antes de pagar un auto usado, hacé estos pasos:

### 1) Infracciones de tránsito
Revisá multas en la jurisdicción donde circula/radica: [multas en CABA](/consultar-multa/multas-caba), [multas en Provincia de Buenos Aires](/consultar-multa/multas-provincia-buenos-aires) o [cualquier otra jurisdicción](/consultar-multa).

### 2) Deuda de patentes
- [Cómo revisar deuda de patentes](/guias/como-saber-si-auto-tiene-deuda-de-patentes)

### 3) Informe de dominio
Te muestra titularidad y gravámenes.
- [Informe de dominio: qué es y qué muestra](/guias/informe-de-dominio-auto-argentina-caba-gba)

---

## Bonus: verificación física / policial

Si corresponde por año/caso, sumá verificación física para confirmar chasis/motor.
` ,
  },
  {
    id: 'formulario-08-online',
    slug: 'formulario-08-online-transferencia-digital',
    title: 'Formulario 08 online y transferencia digital: paso a paso (Argentina)',
    excerpt:
      'Qué necesitás para iniciar la transferencia digital (DNRPA), cómo cargar datos, sacar turno, pagar y completar el trámite en el registro.',
    author: 'carChecking',
    date: '2026-02-11',
    category: 'Documentación',
    tags: ['08 online', 'transferencia digital', 'DNRPA', 'turno', 'registro automotor'],
    image: `${base}images/engine_bay.jpg`,
    metaTitle: '08 online: cómo hacer la transferencia digital en Argentina (paso a paso) | carChecking',
    metaDescription:
      'Guía paso a paso para hacer el 08 online/transferencia digital (DNRPA): requisitos, carga de datos, turno, pago y presentación en registro con comprador y vendedor.',
    content: `
## 08 online / Transferencia digital: qué es

La DNRPA permite iniciar la **transferencia digital** (precarga online). Ojo: en la mayoría de casos, **comprador y vendedor igual deben presentarse** a firmar en el registro.

---

## Requisitos típicos

Del vehículo:
- dominio/patente,
- datos de chasis (según formulario),

De las personas:
- datos personales,
- contacto (email/teléfono),
- datos del cónyuge si corresponde,
- representación si firma otra persona.

---

[[inspection_cta:transfer]]

## Paso a paso (resumen)

1) Entrá al sitio de DNRPA y elegí transferencia digital.
2) Cargá datos del vendedor y del comprador.
3) Elegí el registro correspondiente.
4) Solicitá turno.
5) Pagá si corresponde.
6) Presentate en el registro en la fecha/hora con la documentación.

---

## Consejo clave

No pagues el 100% si no tenés resuelta la firma/certificación.

Guía: [Qué hacer si el vendedor no quiere firmar el 08](/guias/que-hacer-si-vendedor-no-firma-formulario-08)
` ,
  },
  {
    id: 'detectar-auto-usado-como-remis',
    slug: 'como-detectar-si-auto-fue-remis',
    title: 'Cómo detectar si un auto usado fue remis: señales de desgaste y chequeos (Argentina)',
    excerpt:
      'Guía práctica para descubrir si un usado tuvo uso intensivo como remis: desgaste interior, puertas, A/C, kilometraje, rastros de taxímetro y consultas a registros.',
    author: 'carChecking',
    date: '2026-02-11',
    category: 'Revisión del Vehículo',
    tags: ['remis', 'uso intensivo', 'kilometraje', 'desgaste', 'puertas', 'aire acondicionado', 'estafas', 'autos usados'],
    image: `${base}images/mechanic_working.jpg`,
    metaTitle: 'Cómo detectar si un auto fue remis (Argentina): guía y checklist | carChecking',
    metaDescription:
      'Aprendé a detectar si un auto usado fue remis: señales de desgaste, chequeos del interior, puertas y A/C, pistas de taxímetro y cómo confirmar con documentación.',
    content: `
## ¿Por qué importa saber si un auto fue remis?

Un auto que trabajó como **remis** suele tener un **uso intensivo**: muchos kilómetros por año, muchas aperturas/cierres de puertas y horas de motor encendido.

Eso no significa que sea “malo” sí o sí, pero **cambia el valor real** y el tipo de problemas que podés esperar (desgaste de tren delantero, embrague, interiores, climatización, etc.).

> Lo ideal es que el vendedor lo declare. Cuando no pasa, estas señales te ayudan a detectarlo.

---

## Señal #1: Kilometraje y desgaste que no cierran

El clásico: odómetro bajo, pero el auto muestra desgaste de vehículo de trabajo.

Mirá especialmente:
- **volante** (brillo/exceso de desgaste),
- **palanca de cambios**,
- **pedales**,
- **tapizados** y espumas hundidas,
- **alfombras** / pisaderas.

Guías relacionadas:
- [Guía para verificar que el cuentakilómetros no ha sido alterado](/guias/guia-verificar-cuentakilometros-no-alterado)
- [Cómo saber el kilometraje real del vehículo sin revisarlo](/guias/como-saber-kilometraje-real-sin-revisar)

---

## Señal #2: Desgaste “desparejo” típico del remis

En muchos remises se ve más desgaste en:
- **butaca del conductor** (subidas/bajadas constantes),
- **asiento trasero derecho** (pasajero frecuente).

Revisá también el **cierre de puertas**: si están “caídas” o requieren más fuerza, puede indicar uso intenso.

---

## Señal #3: Pistas de instalación de taxímetro o accesorios de flota

Algunas agencias colocan **taxímetro** u otros accesorios. Al retirarlos pueden quedar:
- marcas de tornillos,
- perforaciones,
- cables cortados o empalmes en el tablero/consola.

---

## Señal #4: Aire acondicionado / climatización con mucho uso

Por comodidad del pasajero, un remis suele usar el A/C muchas horas al día.

Indicadores:
- compresor ruidoso,
- baja performance,
- historial de cargas frecuentes,
- ventilación con olores persistentes.

---

## Señal #5: Modelo/color y configuración (no concluyente, pero suma)

En traslados corporativos se suelen elegir sedanes de colores neutros (negro/gris/blanco). En agencias de barrio puede ser cualquier cosa.

**Ojo:** esto solo no prueba nada, pero combinado con el resto puede ser pista.

---

## Paso extra: ¿se puede confirmar por registro?

Depende de la **jurisdicción** y de si el vehículo fue habilitado formalmente como remis.

Si estuvo habilitado, puede haber registros locales. Si trabajó “en negro”, no siempre aparece.

---

## Lo más efectivo: inspección completa + escaneo

Cuando el auto fue usado como remis, puede estar bien cuidado… o puede estar **tapado** para la venta (cubreasientos, cubrevolante, cubiertas “nuevas” de última, etc.).

Por eso, antes de comprar:
- revisá estructura/mecánica,
- hacé escaneo,
- y revisá documentación.

- Solicitar turno: [/solicitar-turno](/solicitar-turno)

---

## Preguntas frecuentes

### ¿Un auto ex remis siempre es mala compra?
No necesariamente. Si tuvo mantenimiento al día y el precio refleja el desgaste, puede ser una compra razonable.

### ¿Qué es lo más caro que suele aparecer?
Tren delantero, embrague/caja (según modelo), y problemas de climatización por uso continuo.

### ¿Conviene evitarlo para reventa?
Si tu idea es revender rápido, el “uso comercial” suele impactar en precio y facilidad de venta.
` ,
  },
  {
    id: 'revision-vehiculos-hibridos-autos-chinos',
    slug: 'revision-vehiculos-hibridos-argentina',
    title: 'Revisión de vehículos híbridos en Argentina: qué mirar y por qué el escaneo es clave (BYD y otras marcas)',
    excerpt:
      'Guía para comprar un híbrido usado (incluyendo marcas nuevas como BYD): qué revisar en batería, sistema eléctrico y tren motriz, y por qué se necesitan escáneres específicos.',
    author: 'carChecking',
    date: '2026-02-11',
    category: 'Revisión del Vehículo',
    tags: ['híbridos', 'vehículos híbridos', 'BYD', 'autos chinos', 'escaneo', 'OBD', 'batería', 'inspección precompra', 'Argentina'],
    image: `${base}images/byd-dolphin-hero.jpg`,
    metaTitle: 'Revisión de vehículos híbridos en Argentina (BYD y otras marcas): guía + escaneo | carChecking',
    metaDescription:
      'Qué revisar al comprar un auto híbrido usado en Argentina: batería, electrónica, frenos regenerativos, tren motriz y diagnóstico con escáneres específicos. Guía práctica.',
    content: `
## Revisión de vehículos híbridos en Argentina: por qué no alcanza con “mirarlo por arriba”

En Argentina están llegando marcas nuevas (por ejemplo **BYD**) y cada vez se ven más **vehículos híbridos** (mild hybrid, híbridos convencionales y enchufables). El problema es que muchos usados “parecen impecables”, pero en híbridos hay fallas que **no se ven** sin diagnóstico.

Por eso, en una inspección precompra de híbridos, el punto clave es el **escaneo y el análisis del sistema electrónico**.

---

## ¿Qué cambia en un híbrido vs un auto naftero común?

Además de lo clásico (chapa, chasis, mecánica), en un híbrido hay que revisar:

- **Batería de alta tensión (HV)**: estado, balance de celdas, temperaturas, historial de eventos.
- **Sistema de gestión de energía**: inversor, convertidor DC-DC, cableado y conectores.
- **Motor eléctrico y controladores**.
- **Frenado regenerativo**: funcionamiento y sensaciones anormales.
- **Sistema de refrigeración** (muchos híbridos tienen circuitos dedicados para batería/inversor).

---

## Qué revisamos en carChecking (enfoque precompra)

En carChecking hacemos la [revisión de autos usados a domicilio](/) (híbridos incluidos) y revisamos el auto **completo**:

### 1) Estructura y carrocería
- señales de choque/reparaciones,
- alineación de puertas/capó/baúl,
- puntos de chasis visibles.

### 2) Mecánica y tren rodante
- pérdidas, ruidos, vibraciones,
- frenos, suspensión, dirección,
- neumáticos (desgaste coherente con kilómetros).

### 3) Electrónica + escaneo (lo más importante en híbridos)
En híbridos no alcanza con un lector genérico. Se usan **escáneres compatibles** que permiten:
- leer fallas de módulos híbridos,
- ver datos en vivo (temperaturas, voltajes, estados),
- detectar inconsistencias (por ejemplo, fallas borradas recientemente).

> En autos con tecnología nueva (incluyendo varios modelos chinos), este paso es clave para comprar con tranquilidad.

---

## Señales de alerta al ver un híbrido usado

- testigos encendidos (o tapados),
- consumo anormal o falta de potencia,
- vibraciones/ruidos raros al pasar de eléctrico a combustión,
- frenado “extraño” o pedal inconsistente,
- historial de mantenimiento incompleto.

---

## ¿Los híbridos chinos son más difíciles de revisar?

No necesariamente, pero requieren:
- experiencia en diagnóstico,
- herramientas de escaneo correctas,
- y un enfoque más metódico en electrónica.

Marcas nuevas como BYD traen plataformas modernas y muchos módulos de control. Eso hace que una revisión “a ojo” sea insuficiente.

---

## Preguntas frecuentes

### ¿Conviene comprar un híbrido usado en Argentina?
Puede convenir por consumo y tecnología, pero **hay que revisar bien** antes de cerrar.

### ¿Un escaneo simple OBD alcanza?
Para un híbrido, normalmente no. Se necesita un escaneo que pueda leer módulos específicos.

### ¿Qué pasa si la batería está degradada?
Depende del modelo: puede afectar autonomía/consumo y puede ser costoso. Por eso el escaneo y los datos en vivo ayudan a detectar señales tempranas.

---

## ¿Querés que revisemos un híbrido antes de comprar?

Coordinamos una inspección precompra con revisión completa + escaneo.

- Solicitar turno: [/solicitar-turno](/solicitar-turno)
`,
  },
  {
    id: 'estimador-costos-dnrpa',
    slug: 'estimador-de-costos-dnrpa',
    title: 'Estimador de Costos DNRPA: cómo usarlo y calcular tu transferencia (2026)',
    excerpt:
      'Qué es el estimador de costos de la DNRPA, cómo usarlo paso a paso para calcular una transferencia, qué incluye el resultado y una calculadora online para obtener el estimado al instante.',
    author: 'carChecking',
    date: '2026-07-05',
    category: 'Documentación',
    tags: ['estimador de costos', 'DNRPA', 'transferencia', 'aranceles', 'costos', '2026'],
    image: `${base}images/hero_car.jpg`,
    metaTitle: 'Estimador de Costos DNRPA 2026: cómo usarlo + calculadora online | carChecking',
    metaDescription:
      'Guía del estimador de costos DNRPA: dónde está, cómo usarlo paso a paso y qué incluye. Calculá acá mismo el costo de transferencia de tu auto en 30 segundos.',
    structuredData: {
      '@context': 'https://schema.org',
      '@type': 'FAQPage',
      mainEntity: [
        {
          '@type': 'Question',
          name: '¿Qué es el estimador de costos de la DNRPA?',
          acceptedAnswer: {
            '@type': 'Answer',
            text: 'Es la herramienta oficial de la Dirección Nacional del Registro de la Propiedad del Automotor (dnrpa.gov.ar) para estimar cuánto cuesta un trámite registral: transferencia, inscripción inicial, cédulas y otros. Calcula los aranceles según el tipo de trámite, el vehículo y su valuación.',
          },
        },
        {
          '@type': 'Question',
          name: '¿El estimador de la DNRPA incluye todos los costos de la transferencia?',
          acceptedAnswer: {
            '@type': 'Answer',
            text: 'Incluye los aranceles registrales y formularios del trámite. Los sellos o impuestos provinciales y los honorarios de gestoría pueden no estar reflejados según la jurisdicción, por lo que conviene sumarlos aparte para tener el costo total.',
          },
        },
        {
          '@type': 'Question',
          name: '¿Cuánto cuesta transferir un auto en 2026?',
          acceptedAnswer: {
            '@type': 'Answer',
            text: 'Depende del valor de tasación del vehículo y de la jurisdicción: el componente principal es un porcentaje de la valuación DNRPA (arancel de transferencia) más sellos provinciales y formularios. Con una calculadora online podés obtener un estimado en segundos ingresando el precio del vehículo.',
          },
        },
      ],
    },
    content: `
## Qué es el estimador de costos de la DNRPA

El **estimador de costos** es la herramienta oficial de la **DNRPA** (Dirección Nacional del Registro de la Propiedad del Automotor) para calcular cuánto vas a pagar por un trámite registral: **transferencia**, inscripción inicial (0 km), duplicado de cédula, alta o baja, entre otros.

Se usa desde el sitio oficial **dnrpa.gov.ar** y devuelve un desglose de aranceles según el tipo de trámite, el tipo de vehículo (auto o moto) y su **valuación en la tabla DNRPA**.

Si lo que querés es el número rápido para una transferencia, podés calcularlo acá mismo:

[[transfer_cost_calculator]]

---

## Cómo usar el estimador de costos oficial, paso a paso

1. **Entrá a dnrpa.gov.ar** y buscá la opción "Estimador de costos" dentro de la sección de trámites.
2. **Elegí el trámite**: para un usado, "Transferencia". Para un 0 km, "Inscripción inicial".
3. **Seleccioná el tipo de vehículo**: automotor o motovehículo.
4. **Indicá el vehículo** (marca, modelo, año) para que el sistema tome la **valuación de la tabla DNRPA**, o cargá el valor si el sistema lo pide.
5. El estimador te muestra el **detalle de aranceles y formularios** del trámite.

> **Importante:** el sitio oficial puede estar lento o en mantenimiento en horarios pico. El cálculo también podés hacerlo con nuestra [calculadora de costos de transferencia](/calculadora-de-costos-de-transferencia), que usa los mismos conceptos (aranceles + sellos) y funciona al instante.

---

## Qué incluye (y qué no) el resultado

| Concepto | ¿Está en el estimador? |
|---|---|
| Arancel de transferencia (≈ % de la valuación DNRPA) | Sí |
| Formularios y aranceles fijos del registro | Sí |
| Sellos / impuestos provinciales | Depende de la jurisdicción |
| Honorarios de gestoría | No |
| Deudas del vehículo (patentes, multas) | No |

Dos cosas que el estimador **no** te avisa y conviene chequear antes de transferir:

- **Deuda de patentes**: [cómo revisarla antes de comprar](/guias/como-saber-si-auto-tiene-deuda-de-patentes).
- **Multas pendientes**: quedan asociadas al dominio y pueden trabar el trámite. Podés [consultarlas por patente](/consultar-multa). Si necesitás la constancia, mirá [cómo obtener el libre deuda de multas](/guias/libre-deuda-de-multas-por-patente).

---

## La valuación DNRPA manda

Aunque declares un precio de compraventa menor, el registro calcula los aranceles sobre la **tabla de valuación DNRPA** como base mínima. Por eso dos autos del mismo precio de venta pueden pagar transferencias distintas.

Para entender el desglose completo del trámite (quién paga qué, plazos y documentación), mirá nuestra guía de [costos de transferencia de un auto usado](/guias/costo-transferencia-auto-usado-argentina).

---

## ¿Preferís no hacer el trámite vos?

Nuestro [servicio de gestoría](/servicio-gestoria) se encarga de la transferencia de punta a punta: turno en el registro, formularios, y control de que el vehículo esté en condiciones de transferirse.
`,
  },
  {
    id: 'libre-deuda-multas-por-patente',
    slug: 'libre-deuda-de-multas-por-patente',
    title: 'Libre deuda de multas por patente: qué es y cómo obtenerlo',
    excerpt:
      'Qué es el libre deuda de infracciones de tránsito, cómo se obtiene por patente en CABA y en la Provincia de Buenos Aires, cuándo te lo piden y qué hacer si aparecen multas.',
    author: 'carChecking',
    date: '2026-11-14',
    category: 'Documentación',
    tags: ['libre deuda', 'multas', 'infracciones', 'patente', 'transferencia'],
    image: `${base}images/hero_mecanico_03.jpg`,
    metaTitle: 'Libre Deuda de Multas por Patente: cómo obtenerlo (CABA y Provincia) | carChecking',
    metaDescription:
      'Cómo sacar el libre deuda de multas de tránsito por patente en CABA y Provincia de Buenos Aires: dónde se pide, qué pasa si hay infracciones impagas y cuándo lo exigen al transferir.',
    content: `
## Qué es el libre deuda de multas

El **libre deuda de multas** (o libre deuda de infracciones) es la constancia de que un vehículo —o una persona— no registra infracciones de tránsito impagas en una jurisdicción. No existe un único libre deuda nacional: **cada jurisdicción emite el suyo**, porque cada una lleva su propio registro de infracciones.

Por eso, antes de pedirlo, el primer paso siempre es el mismo: saber en qué jurisdicciones tiene multas la patente.

---

## Paso 1: revisá si la patente tiene multas

Las infracciones quedan asociadas al dominio. Un mismo auto puede tener multas en CABA, en la Provincia de Buenos Aires, en un municipio con sistema propio y en rutas nacionales, todo a la vez y en registros separados.

- [Consultar multas por patente](/consultar-multa) en varias jurisdicciones desde un solo lugar.
- [Multas en CABA](/consultar-multa/multas-caba)
- [Multas en Provincia de Buenos Aires](/consultar-multa/multas-provincia-buenos-aires)
- [Multas nacionales (ANSV / SINAI)](/consultar-multa/multas-ansv-sinai)

---

## Paso 2: cómo se obtiene en cada jurisdicción

### Ciudad de Buenos Aires

La consulta se hace por patente en el portal de infracciones del Gobierno de la Ciudad. **Si el dominio no tiene infracciones pendientes, el mismo sistema permite descargar el libre deuda.** Si las tiene, primero hay que pagarlas o resolverlas ante un controlador de faltas. Más detalle en [cómo consultar multas en CABA](/multas-caba/como-consultar) y [cómo pagarlas](/multas-caba/como-pagar).

### Provincia de Buenos Aires

Las infracciones de los municipios bonaerenses se consultan por dominio en el portal provincial **InfraccionesBA**. Para obtener el libre deuda hay que tener las multas pagas o resueltas. Paso a paso en [cómo consultar multas en Provincia](/multas-pba/como-consultar).

Tené en cuenta que algunos municipios bonaerenses usan además un sistema propio de fotomultas, por lo que conviene revisar también el municipio donde circula el vehículo.

### Otras provincias y municipios

Cada provincia o municipio tiene su propio trámite. Lo habitual es que el libre deuda se emita desde el mismo portal donde se consultan las infracciones, o en el juzgado o tribunal de faltas correspondiente.

---

## Cuándo te lo piden

- **Compra-venta de un usado:** aunque no te lo exijan, pedirle al vendedor el libre deuda de multas (junto con el de patentes) es la forma más simple de no heredar deudas, porque las infracciones siguen al dominio.
- **Transferencia en el Registro Automotor:** el Registro Seccional puede consultar por sistema las infracciones de las jurisdicciones que tienen convenio con la DNRPA, y pedir que se regularicen antes de inscribir el trámite. Los requisitos cambian según la jurisdicción y con el tiempo, así que conviene **confirmarlo con el registro donde vas a presentar la transferencia** antes de ir.
- **Licencia de conducir:** para sacarla o renovarla suele pedirse no tener infracciones impagas en la jurisdicción que la emite.

---

## Qué hacer si aparecen multas

1. **Verificá que sean tuyas.** Mirá fecha, lugar y dominio: si la infracción es anterior a tu compra, corresponde reclamarle al titular de ese momento.
2. **Fijate si están prescriptas.** En la Ciudad de Buenos Aires las faltas prescriben a los cinco años. En el régimen de la Ley Nacional de Tránsito, que sigue la Provincia de Buenos Aires, las faltas leves prescriben a los dos años y las graves a los cinco. La prescripción no es automática: hay que plantearla.
3. **Pagá o hacé el descargo.** Muchas jurisdicciones ofrecen un descuento por pago voluntario dentro de un plazo desde la notificación.
4. **Volvé a pedir el libre deuda** una vez que el pago impacte en el sistema.

---

## Libre deuda de multas y de patentes no son lo mismo

Son dos constancias distintas. Las multas son infracciones de tránsito; la patente es un impuesto. Al comprar un usado conviene pedir las dos:

- [Cómo saber si un auto tiene deuda de patentes](/guias/como-saber-si-auto-tiene-deuda-de-patentes)
- [Deuda de patentes ARBA por dominio](/multas-pba/deuda-patentes-arba)

---

## ¿Vas a transferir?

Calculá cuánto sale el trámite con la [calculadora de costos de transferencia](/calculadora-de-costos-de-transferencia), o dejalo en manos de nuestro [servicio de gestoría](/servicio-gestoria).
`,
  },

];

// Helper functions
export const getArticleBySlug = (slug: string): Article | undefined => {
  const normalized = slug.replace(/^\/+|\/+$/g, '');
  const lastSegment = normalized.includes('/')
    ? normalized.split('/').filter(Boolean).slice(-1)[0]
    : normalized;

  return articles.find((article) => article.slug === normalized) ||
    articles.find((article) => article.slug === lastSegment);
};

export const getArticlesByCategory = (category: string): Article[] => {
  return articles.filter((article) => article.category === category);
};

export const getAllCategories = (): string[] => {
  const categories = new Set(articles.map((article) => article.category));
  return Array.from(categories);
};

export const getRecentArticles = (count: number = 3): Article[] => {
  return [...articles]
    .sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime())
    .slice(0, count);
};
