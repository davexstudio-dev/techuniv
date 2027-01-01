/** Navigation complète (rechargement), isolée pour être simulée dans les tests. */
export function goTo(url: string) {
  window.location.assign(url)
}
