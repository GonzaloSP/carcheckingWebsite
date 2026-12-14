import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import VerificacionPolicialLocationPage from '@/page-components/VerificacionPolicialLocationPage';
import { locations, getLocationBySlug } from '@/data/locations';
import { vpMeta } from '@/data/verificacion-policial-plants';

export async function generateStaticParams() {
  return locations.map((l) => ({ slug: l.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const location = getLocationBySlug(slug);
  if (!location) {
    return { title: 'Verificación Policial | carChecking' };
  }
  const place = location.name;
  const canonicalUrl = `https://www.carchecking.com.ar/verificacion-policial-en/${slug}`;
  const { title, description } = vpMeta(place, slug);
  return {
    title,
    description,
    alternates: { canonical: canonicalUrl },
    openGraph: {
      type: 'website',
      url: canonicalUrl,
      title: `Verificación policial en ${place} | carChecking`,
      description,
    },
  };
}

export default async function Page({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  if (!getLocationBySlug(slug)) notFound();
  return <VerificacionPolicialLocationPage slug={slug} />;
}
