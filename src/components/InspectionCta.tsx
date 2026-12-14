'use client';
import Link from 'next/link';
import { MessageCircle, Wrench } from 'lucide-react';

import { servicePriceText } from '../config/pricing';
import { whatsappUrl } from '../config/whatsapp';
import { trackEvent } from '../lib/analytics';

// Pre-purchase inspection offer for pages where people are already in the middle of buying a
// used car (seña, transferencia, 08, verificación policial, the cost calculator). The copy per
// stage says why to inspect *now*, before the rest of the money changes hands.
// Clicks are tracked as cta_click { type: 'inspeccion', source, stage } so each placement can be
// compared in GA4.

export type InspectionCtaStage = 'sena' | 'transfer' | 'policial' | 'calculator' | 'checklist' | 'price' | 'default';

const COPY: Record<InspectionCtaStage, { title: string; body: string }> = {
  sena: {
    title: '¿Ya señaste? Revisalo antes de pagar el resto',
    body: 'La seña te reserva el auto, pero todavía podés negociar o echarte atrás. Antes de pagar el saldo, un mecánico lo revisa donde está.',
  },
  transfer: {
    title: 'Antes de firmar el 08, revisá el auto',
    body: 'Una vez hecha la transferencia, los problemas mecánicos son tuyos. Si todavía no pagaste el total, es el momento de revisarlo.',
  },
  policial: {
    title: 'La verificación policial no revisa la mecánica',
    body: 'La planta controla motor y chasis, no el estado del auto. Antes de pagar, sumá una revisión mecánica y electrónica donde está el auto.',
  },
  calculator: {
    title: 'Ya sabés cuánto cuesta transferir. ¿Y el estado del auto?',
    body: 'Un motor recalentado o un choque mal reparado cuestan mucho más que la transferencia. Revisalo antes de pagar.',
  },
  checklist: {
    title: '¿Preferís que lo revise un mecánico?',
    body: 'Hay fallas que no se ven sin herramientas ni experiencia, como errores guardados en la computadora o reparaciones de chapa bien disimuladas. Lo revisamos donde está el auto.',
  },
  price: {
    title: 'El estado real del auto también define el precio',
    body: 'Un informe con lo que hay que arreglar te da argumentos concretos para negociar, o para no comprar.',
  },
  default: {
    title: '¿Comprás un auto usado?',
    body: 'Revisamos el vehículo en el lugar que elijas antes de que lo pagues.',
  },
};

const WHATSAPP_TEXT = 'Hola! Quiero una revisión precompra de un auto usado.';

export default function InspectionCta({
  stage = 'default',
  source,
  className = '',
}: {
  stage?: InspectionCtaStage;
  /** Where the box is shown (page slug or page name), for analytics. */
  source: string;
  className?: string;
}) {
  const copy = COPY[stage];
  const track = (channel: 'booking' | 'whatsapp' | 'learn_more') =>
    trackEvent('cta_click', { type: 'inspeccion', source, stage, channel });

  return (
    <div className={`p-6 bg-[#141416] border border-[#C8A161]/40 rounded-lg ${className}`}>
      <div className="flex items-start gap-4">
        <div className="w-10 h-10 rounded-full bg-[#C8A161]/10 flex items-center justify-center flex-shrink-0">
          <Wrench className="w-5 h-5 text-[#C8A161]" />
        </div>
        <div className="flex-1">
          <p className="text-lg font-bold text-[#F4F1EC] mb-1">{copy.title}</p>
          <p className="text-sm text-[#B8B2AA] mb-2">{copy.body}</p>
          <p className="text-sm text-[#B8B2AA] mb-4">
            Revisión a domicilio en CABA y GBA: más de 350 puntos, escaneo computarizado e informe
            escrito con fotos. <span className="text-[#F4F1EC] font-semibold">{servicePriceText()}</span>.
          </p>
          <div className="flex flex-col sm:flex-row gap-3">
            <Link
              href="/solicitar-turno"
              className="btn-primary inline-flex items-center justify-center gap-2"
              onClick={() => track('booking')}
            >
              Pedir revisión
            </Link>
            <a
              href={whatsappUrl(WHATSAPP_TEXT)}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 px-4 py-2 border border-[#2a2a2c] rounded-lg text-sm text-[#F4F1EC] hover:border-[#C8A161]/60 transition-colors"
              onClick={() => {
                track('whatsapp');
                trackEvent('whatsapp_click', { source: `inspection_cta_${source}` });
              }}
            >
              <MessageCircle className="w-4 h-4" />
              Consultar por WhatsApp
            </a>
          </div>
          <p className="text-xs text-[#5a5a5c] mt-3">
            <Link href="/" className="hover:text-[#C8A161] underline" onClick={() => track('learn_more')}>
              Ver qué incluye la revisión de autos usados a domicilio
            </Link>
            {' · '}
            <Link href="/#informe-ejemplo" className="hover:text-[#C8A161] underline">
              Ver un informe de ejemplo
            </Link>
          </p>
        </div>
      </div>
    </div>
  );
}

/** Parses a `[[inspection_cta]]` / `[[inspection_cta:sena]]` content marker. Returns null if the line isn't one. */
export function parseInspectionCtaMarker(line: string): InspectionCtaStage | null {
  const m = line.match(/^\[\[inspection_cta(?::([a-z]+))?\]\]$/);
  if (!m) return null;
  const stage = (m[1] || 'default') as InspectionCtaStage;
  return stage in COPY ? stage : 'default';
}
