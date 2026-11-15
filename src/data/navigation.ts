export const navigation = {
  links: [
    { label: 'Sites web', to: '/sites-web' },
    { label: 'Services IA', to: '/services-ia' },
  ],
  // Chaque page de cette liste a sa section Contact, le bouton du header y mène sans changer de page.
  pagesWithContact: ['/sites-web', '/services-ia'],
  quoteCta: { label: 'Parlons de votre projet', to: '/sites-web#contact' },
  homeLabel: 'Nemo Studio, accueil',
  mainLabel: 'Navigation principale',
  menuTitle: 'Menu',
  openMenuLabel: 'Ouvrir le menu',
  closeMenuLabel: 'Fermer le menu',
}
