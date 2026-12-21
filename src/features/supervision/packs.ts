import type { Item, Pack, Status } from './status'

const mk = (names: string[], overrides: Record<string, Status> = {}): Item[] =>
  names.map((name) => ({ name, status: overrides[name] ?? 'ok' }))

// Données fictives : à remplacer par l'API de supervision.
export const packs: Pack[] = [
  { id: 'sitd', title: 'Paquet activité SITD', items: mk(['Activité SITD']) },
  { id: 'salto', title: 'Paquet Salto On/Off', items: mk(['Salto On/Off']) },
  { id: 'rle', title: 'Paquet RLE/RIN, Sono, déclenchement PUI', items: mk(['RLE/RIN', 'Sono', 'Déclenchement PUI'], { Sono: 'degraded' }) },
  { id: 'locaux', title: 'Locaux', items: mk(['Température globale', 'État des locaux']) },
  {
    id: 'applications',
    title: 'Paquet applications',
    items: mk(
      ['Connect On/Off', 'Applis de Tabatta (portail)', 'Robot BI On/Off', 'Paluel-SI (portail)', 'Palhub On/Off', 'PCA (fraîcheur des données métier)', 'Applis locales (pointeuse, inoky, vestiaires)', 'Tableaux élec. via AIC + GPS'],
      { 'Robot BI On/Off': 'ko', 'PCA (fraîcheur des données métier)': 'degraded' },
    ),
  },
  { id: 'pilotage', title: 'Pilotage', items: mk(['Budget équipe', 'PMT', 'Caméléon', 'ApiMeDoc'], { PMT: 'degraded' }) },
  { id: 'drt', title: 'Processus DRT', items: mk(['Documentation ApiMeDoc']) },
  { id: 'cyber', title: 'Cyber', items: mk(['Tentative d’intrusion SALTO', 'Indicateurs RH (arrivées / départs)']) },
  { id: 'si', title: 'Processus SI', items: mk(['Demandes de droits PC', 'Demandes de dév en retard'], { 'Demandes de dév en retard': 'ko' }) },
]
