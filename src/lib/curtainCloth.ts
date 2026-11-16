// Le fichier de la simulation est compressé en gzip : on le décompresse ici, sans dépendre du serveur.
export async function loadCurtainCloth(url: string) {
  const response = await fetch(url)
  if (!response.ok || !response.body) throw new Error(`Simulation du rideau introuvable : ${url}`)
  const unzipped = response.body.pipeThrough(new DecompressionStream('gzip'))
  return new Response(unzipped).arrayBuffer()
}
