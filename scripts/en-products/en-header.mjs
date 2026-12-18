/**
 * Bandeau unique des pages anglaises statiques (tsa-acquisition, 18/12/2026).
 *
 * Demande de Pierre du 18/12/2026 : « le site anglais est mal foutu, il n'y a pas de menu déroulant dans la version
 * mobile en haut », « le bandeau du haut n'est pas le même », « aligne ». Constat : douze variantes de bandeau sur les
 * 30 pages EN écrites à la main et les 342 fiches générées, une seule avec un menu mobile.
 *
 * Ce module est la SEULE source du bandeau EN : il reproduit en HTML statique celui de l'application
 * (`src/components/layout/header.tsx`) — logo, mêmes rubriques dans le même ordre, sélecteur FR / EN, Premium, compte,
 * bouton de menu sous 1024 px. Il est lu par le générateur des fiches et par `apply-en-header.mjs`, qui le pose dans
 * les pages écrites à la main (`--check` échoue si une page porte un autre bandeau).
 *
 * Écarts assumés avec le bandeau FR : le calculateur RCS (page qui n'existe qu'en anglais) est gardé à côté de
 * « Guides » ; le bouton de thème n'apparaît que sur les pages qui chargent `/js/theme.js` ; l'espace compte anglais
 * (compte distinct de celui du site) garde son lien « My account » et, sur ses deux pages, l'e-mail et « Sign Out ».
 */

const NAV = [
  ['home', 'Home', '/en/'],
  ['configurator', 'Configurator', '/en/configurator'],
  ['racquets', 'Racquets', '/en/racquets.html'],
  ['strings', 'Strings', '/en/strings.html'],
  ['compare', 'Compare', '/en/compare.html'],
];
const SECONDARY = [
  ['blog', 'Guides', '/en/blog/'],
  ['rcs', 'RCS calculator', '/en/rcs-calculator.html'],
];

const esc = (v) => String(v).replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;');

const ICON = '<svg class="w-6 h-6 text-white" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><circle cx="12" cy="12" r="10" fill="none" stroke="currentColor" stroke-width="2"/><path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10" fill="none" stroke="currentColor" stroke-width="2"/><path d="M2 12h20M12 2c2.5 2.5 4 6 4 10s-1.5 7.5-4 10" fill="none" stroke="currentColor" stroke-width="2"/></svg>';
const MENU = '<svg class="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4 6h16M4 12h16M4 18h16"/></svg>';

/**
 * @param {{ active?: string, frHref?: string, theme?: boolean, account?: 'link' | 'session' }} [opts]
 *   active : clé de la rubrique courante (home, configurator, racquets, strings, compare, blog, rcs) ;
 *   frHref : page française équivalente ; theme : la page charge /js/theme.js ;
 *   account : 'link' (lien « My account », id authLink) ou 'session' (e-mail et « Sign Out » de l'espace compte).
 * @returns {string}
 */
export function enHeader({ active = '', frHref = '/', theme = false, account = 'link' } = {}) {
  const desk = (key, label, href, main) => {
    const on = key === active;
    const cls = main
      ? `px-2 xl:px-4 py-2 text-sm font-medium rounded-lg transition-colors ${on ? 'bg-green-100 text-green-700' : 'text-gray-600 hover:text-gray-900 hover:bg-gray-100 dark:text-gray-300 dark:hover:text-white dark:hover:bg-gray-700'}`
      : `px-2 xl:px-3 py-2 text-sm font-medium rounded-lg transition-colors ${on ? 'text-green-700' : 'text-gray-500 hover:text-gray-700 dark:text-gray-400 dark:hover:text-gray-200'}`;
    return `          <a href="${href}" class="${cls}"${on ? ' aria-current="page"' : ''}>${label}</a>`;
  };
  const mob = (key, label, href, main) => {
    const on = key === active;
    const cls = main
      ? `block px-4 py-3 text-base font-medium rounded-lg transition-colors ${on ? 'bg-green-100 text-green-700' : 'text-gray-600 hover:text-gray-900 hover:bg-gray-50 dark:text-gray-300 dark:hover:bg-gray-700'}`
      : `block px-4 py-3 text-base font-medium rounded-lg transition-colors ${on ? 'text-green-700' : 'text-gray-500 hover:text-gray-700 hover:bg-gray-50 dark:text-gray-400 dark:hover:bg-gray-700'}`;
    return `          <a href="${href}" class="${cls}"${on ? ' aria-current="page"' : ''}>${label}</a>`;
  };
  const themeBtn = theme
    ? '\n          <button type="button" onclick="toggleDarkMode()" class="inline-flex h-10 w-10 items-center justify-center rounded-lg hover:bg-gray-100 dark:hover:bg-gray-700 transition-colors" aria-label="Toggle dark mode"><span class="theme-icon text-xl">🌙</span></button>'
    : '';
  const accountBlock = account === 'session'
    ? '\n          <span id="userEmail" class="text-sm text-gray-600 hidden md:block"></span>\n          <button type="button" onclick="handleLogout()" class="px-3 py-2 text-sm font-medium text-red-600 hover:bg-red-50 rounded-lg transition-colors">Sign Out</button>'
    : '\n          <a href="/en/auth.html" id="authLink" class="hidden sm:inline-flex items-center gap-2 px-3 py-2 text-sm font-medium text-green-700 hover:bg-green-50 dark:text-green-400 dark:hover:bg-gray-700 rounded-lg transition-colors">👤 My account</a>';
  return `  <header class="sticky top-0 z-50 w-full border-b border-gray-200 bg-white dark:border-gray-700 dark:bg-gray-800" data-tsa-en-header>
    <nav class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8" aria-label="Main navigation">
      <div class="flex h-16 items-center justify-between">
        <a href="/en/" aria-label="Tennis String Advisor, home" class="flex items-center space-x-2">
          <span class="w-10 h-10 bg-gradient-to-br from-green-500 to-green-700 rounded-xl flex items-center justify-center">${ICON}</span>
          <span class="hidden sm:block text-lg font-bold text-gray-900 dark:text-white">Tennis String<span class="text-green-700 dark:text-green-400"> Advisor</span></span>
        </a>
        <div class="hidden lg:flex lg:items-center lg:gap-x-0.5 xl:gap-x-1">
${NAV.map((n) => desk(...n, true)).join('\n')}
          <span class="w-px h-6 bg-gray-200 mx-1 xl:mx-2 dark:bg-gray-700" aria-hidden="true"></span>
${SECONDARY.map((n) => desk(...n, false)).join('\n')}
        </div>
        <div class="flex items-center gap-1.5 sm:gap-2">
          <a href="${esc(frHref)}" hreflang="fr" aria-label="Switch language" title="Switch language" class="inline-flex h-10 items-center justify-center gap-1 rounded-lg px-2.5 text-sm font-semibold text-gray-600 transition-colors hover:bg-gray-100 hover:text-gray-900 dark:text-gray-300 dark:hover:bg-gray-700"><span>FR</span><span class="text-gray-300 dark:text-gray-600">/</span><span class="text-green-700 dark:text-green-400">EN</span></a>${themeBtn}
          <a href="/en/pricing" class="hidden md:inline-flex items-center gap-1.5 px-4 py-2 text-sm font-semibold text-amber-700 bg-amber-100 rounded-lg hover:bg-amber-200 transition-colors">Premium</a>${accountBlock}
          <button type="button" class="lg:hidden inline-flex items-center justify-center w-10 h-10 rounded-lg text-gray-600 hover:text-gray-900 hover:bg-gray-100 transition-colors dark:text-gray-300 dark:hover:bg-gray-700" aria-expanded="false" aria-controls="tsaEnMenu" aria-label="Open menu" onclick="var m=document.getElementById('tsaEnMenu');var closed=m.classList.toggle('hidden');this.setAttribute('aria-expanded',String(!closed));">${MENU}</button>
        </div>
      </div>
      <div id="tsaEnMenu" class="hidden lg:hidden border-t border-gray-200 py-4 dark:border-gray-700">
        <div class="space-y-1">
${NAV.map((n) => mob(...n, true)).join('\n')}
          <div class="my-3 border-t border-gray-200 dark:border-gray-700"></div>
${SECONDARY.map((n) => mob(...n, false)).join('\n')}
          <div class="my-3 border-t border-gray-200 dark:border-gray-700"></div>
          <a href="/en/pricing" class="flex items-center gap-2 px-4 py-3 text-base font-semibold text-amber-700 bg-amber-50 rounded-lg">Premium</a>${account === 'link' ? '\n          <a href="/en/auth.html" class="block px-4 py-3 text-base font-medium rounded-lg text-gray-600 hover:bg-gray-50 dark:text-gray-300 dark:hover:bg-gray-700">👤 My account</a>' : ''}
        </div>
      </div>
    </nav>
  </header>`;
}
