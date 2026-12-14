'use client';
import ArticleTemplate from '../components/ArticleTemplate';
import { getLocationBySlug } from '../data/locations';
import {
  getVpLocalInfo,
  vpMeta,
  VP_COST_AS_OF,
  VP_COST_CAR,
  VP_COST_MOTO,
  VP_PHONE,
  VP_PLANTS_URL,
  VP_PORTAL_URL,
  VP_SOURCES,
  VP_START_URL,
} from '../data/verificacion-policial-plants';

export default function VerificacionPolicialLocationPage({ slug }: { slug: string }) {
  const location = slug ? getLocationBySlug(slug) : undefined;

  if (!location) {
    return null;
  }

  const place = location.name;
  const local = getVpLocalInfo(location.slug);
  const { title: metaTitle, description: metaDescription } = vpMeta(place, location.slug);

  const plantIntro = !local
    ? ''
    : local.hasOwnPlant
      ? `En el partido de ${local.partido} hay ${local.plants[0].kind === 'puesto' ? 'un puesto' : 'una planta'} de verificación oficial de la Provincia.${local.plants.length > 1 ? ' También te puede quedar cómoda la otra opción de la lista.' : ''}`
      : `El listado oficial de la Provincia no tiene planta de verificación en el partido de ${local.partido}. Estas son las más cercanas:`;

  const plantSection = local
    ? `## Plantas de verificación policial cerca de ${place}

${plantIntro}

${local.plants
  .map(
    (p) => `**${p.kind === 'puesto' ? 'Puesto' : 'Planta'} ${p.name}**
- Dirección: ${p.address}
- Horario: ${p.hours}${p.phone ? `\n- Teléfono: ${p.phone}` : ''}`,
  )
  .join('\n\n')}

Podés ir a **cualquier planta o puesto de la Provincia**, no solo a la de tu partido. Datos del [listado oficial de plantas](${VP_PLANTS_URL}); los horarios pueden cambiar, así que confirmalos al sacar el turno.

---
`
    : '';

  const content = `
## Verificación policial en ${place}

La **verificación policial** (o verificación física) controla que los números de **motor** y **chasis** del auto coincidan con los papeles y que no estén adulterados. Es obligatoria para muchas transferencias, y aunque no lo sea, conviene hacerla antes de comprar un usado.

${place} está en la Provincia de Buenos Aires, así que el trámite se hace en las plantas de la Policía de la Provincia, con turno online.

**carChecking no realiza la verificación policial:** es un trámite oficial de la Policía de la Provincia y se hace en sus plantas. Acá te explicamos cómo hacerlo. Lo que sí hacemos es la [revisión mecánica del auto antes de que lo compres](/).

---

${plantSection}
## Cuánto cuesta la verificación policial

Valores oficiales de la Provincia (${VP_COST_AS_OF}):

| Vehículo | Costo |
| --- | --- |
| Autos y camionetas | ${VP_COST_CAR} |
| Motos | ${VP_COST_MOTO} |

El pago ya incluye el **Formulario 12 digital**: no hace falta comprar el formulario aparte. Lo pagado solo sirve en plantas de la Provincia de Buenos Aires. El valor cambia con el tiempo: confirmalo en el [portal oficial](${VP_PORTAL_URL}) antes de pagar.

---

## Cómo sacar turno

- Iniciá el trámite en el [portal de verificación de la Provincia](${VP_START_URL}): cargás los datos del titular y del vehículo y pagás.
- Con el pago acreditado, elegís día y horario en el turnero.
- Tenés **90 días corridos** desde el pago para hacer la verificación.
- Al terminar, el Formulario 12 digital te llega por e-mail.
- Consultas: ${VP_PHONE} (lunes a viernes de 9 a 18).

El portal oficial aclara que es un trámite personal y que no requiere intermediarios.

---

## Qué llevar

- Si vas como titular: **DNI y cédula verde**.
- Si vas como autorizado a conducir, o el auto es de una empresa: **cédula verde, cédula azul y DNI**.
- La patente grabada en todos los vidrios.
- El **grabado de autopartes** hecho (no se exige en motos). Si falta, el sistema te deriva a sacar turno para grabarlo.
- La constancia de DNI en trámite no sirve para acreditar identidad.
- Conviene que los números de motor y chasis estén limpios y se puedan leer.

---

## Cuándo es obligatoria

Según el [Registro Automotor](${VP_SOURCES.transfer}), la verificación física es obligatoria antes de inscribir, entre otros casos:

- La transferencia de autos inscriptos por primera vez desde el 1/1/2001, y de motos desde el 1/1/2004.
- Cualquier transferencia que se presente sin el título.
- La transferencia pedida en el registro de la nueva radicación.

La verificación vale **150 días hábiles**. Si la vas a usar para transferir, hacela cuando ya tengas fecha cerrada con la otra parte.

[[inspection_cta:policial]]

## Preguntas frecuentes

### ¿Tengo que ir a la planta de mi partido?
No. Con el pago acreditado podés ir a cualquier planta o puesto de la Provincia de Buenos Aires.

### ¿Quién paga la verificación policial, el comprador o el vendedor?
Ninguna norma lo fija: se acuerda entre las partes. Como el comprador es quien más necesita confirmar que el auto no esté adulterado, es razonable que la pague él, pero depende de lo que acuerden. Más detalle en [quién paga la transferencia](/guias/quien-paga-la-transferencia-de-un-vehiculo-usado).

### ¿Sirve una verificación hecha en CABA?
La Ciudad tiene su propio sistema y sus propias plantas ([ver trámite en CABA](${VP_SOURCES.caba})). Lo pagado en el portal de la Provincia solo sirve en plantas de la Provincia.

### ¿La verificación policial reemplaza la revisión mecánica?
No. La planta controla la identidad del vehículo (motor y chasis), no su estado. Una revisión precompra mira la mecánica, la electrónica con escaneo OBD y las señales de choques o reparaciones.

---

## Más guías para comprar un usado

- [Qué papeles revisar al comprar un auto usado](/guias/papeles-auto-usado-argentina-informe-dominio-verificacion-policial)
- [Qué revisar antes de comprar un auto usado: checklist](/guias/que-revisar-antes-de-comprar-auto-usado-checklist)
- [Calculadora de costos de transferencia](/calculadora-de-costos-de-transferencia)
`;

  return (
    <ArticleTemplate
      metaTitle={metaTitle}
      metaDescription={metaDescription}
      canonicalUrl={`/verificacion-policial-en/${location.slug}`}
      title={`Verificación policial en ${place}`}
      category="Verificación policial"
      date="2026-12-13"
      author="carChecking"
      image="images/hero_car.jpg"
      tags={[
        `verificación policial en ${place}`,
        `verificacion policial ${place}`,
        `turno verificación policial ${place}`,
        'planta de verificación policial',
        'compra venta auto usado',
      ]}
      content={content}
      breadcrumbs={[
        { label: 'Inicio', to: '/' },
        { label: 'Verificación policial' },
        { label: place },
      ]}
      analyticsEvent={{
        name: 'verificacion_policial_location_view',
        props: { slug: location.slug, place },
      }}
    />
  );
}
