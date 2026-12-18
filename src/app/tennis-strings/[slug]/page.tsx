import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { stringsDatabase } from '@/data/strings-database';
import { BuyButton } from '@/components/product/buy-button';
import { isAffiliateEnabled } from '@/lib/affiliate';
import { ProductImage } from '@/components/product/product-image';
import { SpecList, RatingBar, type Spec } from '@/components/product/spec-list';
import { StringRatingLabel, StringRatingsNotice } from '@/components/product/string-rating-label';
import { stringRatingNature } from '@/lib/string-rating-nature';
import { resolveSiteUrl } from '@/lib/seo/route-metadata';
import { getAlternateUrl } from '@/lib/i18n/route-map';
import { ARM_ALERT_RCS } from '@/lib/advanced-rcs';
import { PREPACKED_HYBRIDS, prepackedHybridNotice } from '@/data/prepacked-hybrids';
import { MaillageFiche } from '@/components/seo/maillage-fiche';
import { stringLinks } from '@/lib/seo/maillage.mjs';

/**
 * Fiche cordage individuelle (Phase 3 SEO, audit du 13/08/2026).
 *
 * Le site exposait 190 cordages dans une seule page de liste : aucune surface
 * indexable pour les requêtes d'achat (« Luxilon ALU Power tension »). Cette
 * route génère une page statique par référence à partir de la donnée déjà
 * présente dans `src/data`, sans nouvelle source ni valeur inventée.
 *
 * Server component : contrairement aux pages de catalogue ('use client'), elle
 * peut exporter `generateMetadata` et rendre son JSON-LD côté serveur.
 */

export const dynamicParams = false;

export function generateStaticParams() {
  return stringsDatabase.map((s) => ({ slug: s.id }));
}

function getString(slug: string) {
  return stringsDatabase.find((s) => s.id === slug);
}

export function generateMetadata({ params }: { params: { slug: string } }): Metadata {
  const string = getString(params.slug);
  if (!string) return {};

  const name = `${string.brand} ${string.model}`;
  const title = `${name} — cordage ${string.type.toLowerCase()}`;
  // Chaque fragment n'est émis que si la valeur existe (option A, 29/09/2026) :
  // jamais une tension inventée dans un extrait de recherche.
  // Des caractéristiques seulement — type, rigidité, tension, jauges — et aucune note /10 :
  // suite du principe décidé par Pierre le 10/10/2026 (« garder les notes et les étiqueter
  // partout »). Une note est une appréciation de l'équipe, non mesurée en laboratoire ; elle
  // se lit dans la fiche, avec son libellé, pas dans un extrait de recherche qui ne peut pas
  // le porter.
  const tension = string.recommendedTension;
  const description =
    `${name} : cordage ${string.type.toLowerCase()}, rigidité ${string.stiffness} lb/in, ` +
    (tension ? `tension recommandée ${tension.min}-${tension.max} kg, ` : '') +
    `jauges ${string.gauges.join(', ')} mm.` +
    ` Calculez le RCS de ce cordage avec votre raquette.`;
  const canonical = `${resolveSiteUrl()}/tennis-strings/${string.id}`;

  // hreflang réciproque avec la fiche EN statique générée pour chaque id
  // (scripts/en-products/), qui déclare la même paire en retour.
  const path = new URL(canonical).pathname;
  const english = `${resolveSiteUrl()}${getAlternateUrl(path, 'en')}`;

  return {
    title,
    description,
    alternates: {
      canonical,
      languages: { 'fr-FR': canonical, 'en-US': english, 'x-default': canonical },
    },
    openGraph: { type: 'website', locale: 'fr_FR', alternateLocale: 'en_US', url: canonical, title, description },
    twitter: { card: 'summary_large_image', title, description },
  };
}

export default function StringPage({ params }: { params: { slug: string } }) {
  const string = getString(params.slug);
  if (!string) notFound();

  const name = `${string.brand} ${string.model}`;
  const siteUrl = resolveSiteUrl();

  // Hybride prémonté (règle 3) : rigidité dérivée de ses deux cordages, ou rigidité de fiche sans source si la composition n'est pas
  // publiée ; la mention le dit sous les caractéristiques (src/data/prepacked-hybrids.ts).
  const hybridNotice = prepackedHybridNotice(string.id, (id) => {
    const c = stringsDatabase.find((x) => x.id === id);
    return c ? `${c.brand} ${c.model}` : id;
  });
  const specs: Spec[] = [
    { label: 'Type', value: string.type },
    { label: 'Rigidité', value: string.stiffness, unit: 'lb/in', estimated: Boolean(PREPACKED_HYBRIDS[string.id]?.components) },
    {
      label: 'Tension recommandée',
      value: string.recommendedTension
        ? `${string.recommendedTension.min} – ${string.recommendedTension.max}`
        : undefined,
      unit: 'kg',
    },
    { label: 'Jauges disponibles', value: string.gauges.join(', '), unit: 'mm' },
    { label: 'Couleur', value: string.color },
    { label: 'Prix indicatif', value: string.price?.europe, unit: '€' },
  ];

  // JSON-LD volontairement SANS `offers` : nous ne vendons pas ce produit et
  // les prix de la base sont indicatifs (l'audit a relevé price.europe ===
  // price.usa sur 45 cordages). Déclarer une offre serait une donnée fabriquée.
  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'Product',
    name,
    brand: { '@type': 'Brand', name: string.brand },
    category: `Cordage de tennis ${string.type}`,
    description: string.description,
    url: `${siteUrl}/tennis-strings/${string.id}`,
    additionalProperty: [
      { '@type': 'PropertyValue', name: 'Rigidité', value: `${string.stiffness} lb/in` },
      // Tension absente : la propriété n'est pas émise (aucune valeur inventée).
      ...(string.recommendedTension
        ? [
            {
              '@type': 'PropertyValue',
              name: 'Tension recommandée',
              value: `${string.recommendedTension.min}-${string.recommendedTension.max} kg`,
            },
          ]
        : []),
      { '@type': 'PropertyValue', name: 'Jauges', value: string.gauges.join(', ') + ' mm' },
    ],
  };

  // Maillage interne (18/12/2026) : cordages du même type, de rigidité voisine, et guides du blog.
  const related = stringLinks(stringsDatabase, string.id, 'fr');

  const breadcrumb = {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [
      { '@type': 'ListItem', position: 1, name: 'Accueil', item: siteUrl },
      { '@type': 'ListItem', position: 2, name: 'Cordages', item: `${siteUrl}/tennis-strings` },
      { '@type': 'ListItem', position: 3, name },
    ],
  };

  return (
    <main className="mx-auto max-w-3xl px-4 py-10">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumb) }}
      />

      <nav aria-label="Fil d'ariane" className="mb-6 text-sm text-slate-600 dark:text-slate-400">
        <Link href="/" className="hover:underline">
          Accueil
        </Link>
        <span aria-hidden="true"> › </span>
        <Link href="/tennis-strings" className="hover:underline">
          Cordages
        </Link>
        <span aria-hidden="true"> › </span>
        <span className="text-slate-900 dark:text-slate-100">{name}</span>
      </nav>

      <h1 className="text-3xl font-bold tracking-tight text-slate-900 dark:text-white sm:text-4xl">
        {name}
      </h1>
      {/* Photo hébergée chez nous, jamais reprise dans le JSON-LD ni og:image. */}
      <ProductImage
        kind="string"
        id={string.id}
        alt={`Cordage ${name}`}
        size="detail"
        eager
        credit
        className="mt-6"
      />
      <p className="mt-3 text-lg leading-relaxed text-slate-600 dark:text-slate-300">
        {string.description}
      </p>
      {string.proUsage && (
        <p className="mt-2 text-sm text-slate-500 dark:text-slate-400">
          Usage professionnel : {string.proUsage}
        </p>
      )}

      <section className="mt-10">
        <h2 className="mb-3 text-xl font-semibold text-slate-900 dark:text-white">
          Caractéristiques
        </h2>
        <SpecList specs={specs} />
        {hybridNotice && (
          <p className="mt-3 text-sm text-slate-600 dark:text-slate-400" data-testid="prepacked-hybrid-notice">
            {hybridNotice}
          </p>
        )}
      </section>

      <section className="mt-10">
        <h2 className="mb-3 text-xl font-semibold text-slate-900 dark:text-white">
          Notes de jeu
        </h2>
        {/* Nature des notes, juste sous le titre : appréciation de l'équipe, jamais une
            mesure (principe décidé le 10/10/2026). Un cordage sans note n'a rien à
            étiqueter : les cinq lignes ci-dessous disent « Non publié ». */}
        {stringRatingNature(string) !== 'none' && (
          <div className="mb-3" data-testid="string-ratings-nature">
            <StringRatingLabel
              string={string}
              className="text-sm font-semibold text-slate-800 dark:text-slate-200"
            />
            <StringRatingsNotice className="mt-1 text-sm text-slate-600 dark:text-slate-400" />
          </div>
        )}
        <RatingBar label="Contrôle" value={string.control} />
        <RatingBar label="Confort" value={string.comfort} />
        <RatingBar label="Effet" value={string.spin} />
        <RatingBar label="Puissance" value={string.power} />
        <RatingBar label="Durabilité" value={string.durability} />
      </section>

      {/* Le RCS dépend de la raquette ET de la tension : on ne peut pas
          l'afficher ici sans inventer une raquette. On envoie donc au
          configurateur, qui le calcule sur le setup réel du joueur. */}
      <section className="mt-10 rounded-xl border border-slate-200 bg-slate-50 p-5 dark:border-slate-700 dark:bg-slate-900">
        <h2 className="text-lg font-semibold text-slate-900 dark:text-white">
          Quel indice RCS avec votre raquette et votre tension ?
        </h2>
        <p className="mt-2 text-sm text-slate-600 dark:text-slate-300">
          La fermeté ressentie dépend de votre raquette et de votre tension, pas du
          cordage seul. Le configurateur calcule le score RCS de votre setup complet
          et affiche une alerte dès l&apos;indice {ARM_ALERT_RCS.standard}, dès {ARM_ALERT_RCS.sensitive} si le bras est déclaré
          sensible dans le configurateur : seuils fixés par le site pour le risque de tennis elbow.
        </p>
        <Link
          href="/configurator"
          className="mt-4 inline-block rounded-lg bg-tennis-green-600 px-5 py-2.5 font-semibold text-white hover:bg-tennis-green-700"
        >
          Calculer le RCS de mon setup
        </Link>
      </section>

      {/* Lien partenaire APRÈS l'information produit — règle 1 du §4. */}
      <section className="mt-8 border-t border-slate-200 pt-6 dark:border-slate-700">
        <h2 className="mb-3 text-sm font-medium text-slate-600 dark:text-slate-400">
          {/* « partenaire » seulement si le lien est rémunéré (aucun accord d'affiliation au 21/11/2026). */}
          {isAffiliateEnabled() ? 'Où acheter — lien partenaire' : 'Où acheter — lien direct, sans commission'}
        </h2>
        {/* `catalog_card` : la fiche détail relève de la surface catalogue —
            l'union de `location` ne distingue que configurateur vs catalogue. */}
        <BuyButton brand={string.brand} model={string.model} variant="outline" location="catalog_card" />
      </section>

      <MaillageFiche
        title={`Autres cordages ${string.type.toLowerCase()} de rigidité voisine`}
        items={related.items.map((s) => ({
          href: `/tennis-strings/${s.id}`,
          name: `${s.brand} ${s.model}`,
          facts: `rigidité ${s.stiffness} lb/in`,
        }))}
        guides={related.guides}
      />

      <p className="mt-10 text-sm">
        <Link href="/tennis-strings" className="text-tennis-green-700 hover:underline dark:text-tennis-green-400">
          ← Retour au catalogue des cordages
        </Link>
      </p>
    </main>
  );
}
