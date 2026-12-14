import Link from 'next/link';
import { ArrowRight, CheckCircle2, AlertTriangle, Info } from 'lucide-react';

// Example of the written report a customer receives after the pre-purchase inspection.
// The vehicle and findings are ILLUSTRATIVE (not a real customer car) and the section says so.
// Keep the structure in line with what the inspectors actually deliver; if a real, anonymized
// report becomes available, replace EXAMPLE_ITEMS with it.

type Status = 'ok' | 'obs' | 'alert';

const EXAMPLE_ITEMS: { area: string; status: Status; note: string }[] = [
  { area: 'Motor', status: 'ok', note: 'Arranque en frío normal, sin humo ni pérdidas. Ralentí estable.' },
  { area: 'Refrigeración', status: 'ok', note: 'Nivel y líquido correctos. Temperatura estable en la prueba.' },
  { area: 'Caja y embrague', status: 'ok', note: 'Cambios suaves. Embrague sin patinar.' },
  { area: 'Frenos', status: 'obs', note: 'Pastillas delanteras con desgaste avanzado: cambio próximo.' },
  { area: 'Neumáticos', status: 'obs', note: 'Dibujo suficiente, pero cubiertas con varios años de fabricación.' },
  { area: 'Carrocería y pintura', status: 'obs', note: 'Guardabarros delantero derecho repintado. Sin daño estructural visible.' },
  { area: 'Escaneo computarizado (OBD)', status: 'alert', note: 'Un código memorizado de rendimiento del catalizador. Consultar historial y presupuestar.' },
  { area: 'Electricidad y tablero', status: 'ok', note: 'Testigos y accesorios funcionan. Aire acondicionado enfría.' },
  { area: 'Interior y kilometraje', status: 'ok', note: 'Desgaste coherente con el kilometraje declarado.' },
  { area: 'Prueba de manejo', status: 'ok', note: 'Va derecho, sin ruidos ni vibraciones.' },
];

const STATUS_UI: Record<Status, { label: string; className: string; Icon: typeof CheckCircle2 }> = {
  ok: { label: 'Bien', className: 'text-emerald-400 border-emerald-400/30 bg-emerald-400/10', Icon: CheckCircle2 },
  obs: { label: 'Observación', className: 'text-amber-300 border-amber-300/30 bg-amber-300/10', Icon: Info },
  alert: { label: 'Atención', className: 'text-red-400 border-red-400/30 bg-red-400/10', Icon: AlertTriangle },
};

export default function SampleReportSection() {
  return (
    <section id="informe-ejemplo" className="relative bg-[#0B0B0D] py-24 z-50">
      <div className="w-full px-6 lg:px-12">
        <div className="max-w-4xl mx-auto">
          <div className="mb-10">
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-[#F4F1EC] leading-[0.95] mb-4">
              ASÍ ES EL INFORME QUE RECIBÍS
            </h2>
            <p className="text-base lg:text-lg text-[#B8B2AA] leading-relaxed max-w-3xl">
              Después de la revisión te enviamos un informe escrito con el estado de cada área, fotos
              de lo que encontramos y una recomendación. Este es un ejemplo de cómo se ve.
            </p>
          </div>

          <div className="bg-[#141416] border border-[#2a2a2c] rounded-xl overflow-hidden">
            <div className="px-6 py-5 border-b border-[#2a2a2c] flex flex-col md:flex-row md:items-center md:justify-between gap-3">
              <div>
                <p className="text-xs uppercase tracking-wider text-[#C8A161] mb-1">
                  Informe de revisión precompra · Ejemplo ilustrativo
                </p>
                <p className="text-lg font-semibold text-[#F4F1EC]">Sedán mediano · 2018 · 98.000 km</p>
                <p className="text-sm text-[#5a5a5c]">Revisado a domicilio en Gran Buenos Aires</p>
              </div>
              <div className="md:text-right">
                <p className="text-xs uppercase tracking-wider text-[#5a5a5c] mb-1">Resultado</p>
                <p className="inline-flex items-center gap-2 px-3 py-1 rounded-full border text-sm font-semibold text-amber-300 border-amber-300/30 bg-amber-300/10">
                  Apto con observaciones
                </p>
              </div>
            </div>

            <ul className="divide-y divide-[#2a2a2c]">
              {EXAMPLE_ITEMS.map(({ area, status, note }) => {
                const ui = STATUS_UI[status];
                return (
                  <li key={area} className="px-6 py-4 flex flex-col sm:flex-row sm:items-start gap-2 sm:gap-6">
                    <div className="sm:w-56 flex-shrink-0 flex items-center justify-between sm:justify-start gap-3">
                      <span className="text-[#F4F1EC] font-medium">{area}</span>
                      <span
                        className={`sm:hidden inline-flex items-center gap-1 px-2 py-0.5 rounded-full border text-xs ${ui.className}`}
                      >
                        <ui.Icon className="w-3.5 h-3.5" />
                        {ui.label}
                      </span>
                    </div>
                    <p className="flex-1 text-sm text-[#B8B2AA]">{note}</p>
                    <span
                      className={`hidden sm:inline-flex items-center gap-1 px-2 py-0.5 rounded-full border text-xs flex-shrink-0 ${ui.className}`}
                    >
                      <ui.Icon className="w-3.5 h-3.5" />
                      {ui.label}
                    </span>
                  </li>
                );
              })}
            </ul>

            <div className="px-6 py-5 border-t border-[#2a2a2c] bg-[#0B0B0D]/40">
              <p className="text-sm font-semibold text-[#F4F1EC] mb-1">Recomendación</p>
              <p className="text-sm text-[#B8B2AA]">
                Auto en buen estado general. Antes de cerrar, pedir el historial de service y un
                presupuesto por el código del catalizador; usar el cambio de pastillas y cubiertas
                para negociar el precio.
              </p>
            </div>
          </div>

          <p className="mt-4 text-xs text-[#5a5a5c]">
            Ejemplo con datos ilustrativos: no corresponde a un vehículo ni a un cliente real. El informe
            real incluye fotos de cada hallazgo.
          </p>

          <Link href="/solicitar-turno" className="btn-primary mt-8 inline-flex items-center gap-2 w-fit">
            Pedir mi revisión
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      </div>
    </section>
  );
}
