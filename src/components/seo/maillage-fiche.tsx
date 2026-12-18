import Link from 'next/link';

/**
 * Bloc de maillage d'une fiche produit FR : fiches voisines et guides du blog.
 * Le choix des liens vit dans `src/lib/seo/maillage.mjs` (partagé avec les fiches EN).
 * Les guides sont des fichiers statiques de `public/blog/` : `<a>` simple, pas `next/link`.
 */

export interface MaillageItem {
  href: string;
  name: string;
  /** Champs de la base seulement (type, rigidité, tamis, poids) : aucune appréciation. */
  facts: string;
}

const linkClass = 'font-medium text-tennis-green-700 hover:underline dark:text-tennis-green-400';

export function MaillageFiche({
  title,
  items,
  guides,
}: {
  title: string;
  items: MaillageItem[];
  guides: { href: string; label: string }[];
}) {
  return (
    <>
      {items.length > 0 && (
        <section className="mt-10" data-testid="fiches-voisines">
          <h2 className="mb-3 text-xl font-semibold text-slate-900 dark:text-white">{title}</h2>
          <ul className="space-y-2 text-sm text-slate-600 dark:text-slate-300">
            {items.map((item) => (
              <li key={item.href}>
                <Link href={item.href} className={linkClass}>
                  {item.name}
                </Link>{' '}
                — {item.facts}
              </li>
            ))}
          </ul>
        </section>
      )}
      {guides.length > 0 && (
        <section className="mt-10" data-testid="guides-lies">
          <h2 className="mb-3 text-xl font-semibold text-slate-900 dark:text-white">Guides pour aller plus loin</h2>
          <ul className="space-y-2 text-sm">
            {guides.map((guide) => (
              <li key={guide.href}>
                <a href={guide.href} className={linkClass}>
                  {guide.label}
                </a>
              </li>
            ))}
          </ul>
        </section>
      )}
    </>
  );
}
