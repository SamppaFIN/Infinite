// Artefaktipankin kortit: Claudessa tehdyt artefaktit, joissa ei ole mitään henkilökohtaista.
// url on joko oma kopio (own('nimi') = public/artefaktit/nimi.html, aukeaa kaikille kuten Nekapoolin raportit) tai artefaktin jakolinkki
// Claudesta ('https://claude.ai/…'). Kun url on tyhjä, kortti näkyy ilman linkkiä. project on projects.json:n id.
type L10n = { fi: string; en: string };
export type Artifact = { group: string; title: L10n; kind: L10n; date: string; text: L10n; project?: string; url: string };
const x = (fi: string, en: string): L10n => ({ fi, en });
const own = (name: string) => `/Infinite/artefaktit/${name}.html`;

export const GROUPS: { id: string; name: L10n; text: L10n }[] = [
  { id: 'ui', name: x('3D ja käyttöliittymät', '3D and interfaces'), text: x('Kokeiltavia konsepteja ja yksi esine, jonka voi tulostaa.', 'Concepts to try and one object you can print.') },
  { id: 'design', name: x('Design-taulut', 'Design boards'), text: x('Suunnitelmia, joista osa on jo toteutettu projekteissa.', 'Plans, some of them already built in the projects.') },
  { id: 'lehdet', name: x('Lehdet ja arvostelut', 'Magazines and reviews'), text: x('Pelitestejä ja arvosteluja aikakauslehden muodossa.', 'Playtests and reviews in the form of a magazine.') },
  { id: 'pelit', name: x('Pelit ja oppaat', 'Games and guides'), text: x('Pieni lelu ja kaksi interaktiivista apuria pokeriin.', 'A small toy and two interactive helpers for poker.') },
];

const PAGE = x('Sivu', 'Page'), BOARD = x('Design-taulu', 'Design board'), MAG = x('Lehti', 'Magazine');
const issue = (n: number, version: string, fi: string, en: string): Artifact => ({ group: 'lehdet', kind: MAG, date: '2026-12', project: 'eldritch', url: own(`eldritch-${n}`),
  title: x(`Sammon takomo: Eldritch, numero ${n}`, `Sammon takomo: Eldritch, issue ${n}`),
  text: x(`Pelitesti versiosta ${version}. ${fi}`, `Playtest of version ${version}. ${en}`) });

export const ARTIFACTS: Artifact[] = [
  { group: 'ui', kind: PAGE, date: '2026-12', project: 'kali2030', url: 'https://claude.ai/artifact/Hbsw7Tim5Utq8B2GZdeEhS',
    title: x('Käli 2030', 'Käli 2030 (“UI 2030”)'),
    text: x('Seitsemän 3D-konseptia siitä, miltä käyttöliittymä voisi tuntua vuonna 2030. Sama kokoelma on nyt myös portfolion projekti.', 'Seven 3D concepts of how a user interface might feel in 2030. The same collection is now a project in the portfolio too.') },
  { group: 'ui', kind: BOARD, date: '2026-12', project: 'kali2030', url: 'https://claude.ai/artifact/Rvqmo8iG4KgQ5k8jhaeWW6',
    title: x('Käyttöliittymä 2030: kolme 3D-konseptia', 'Interface 2030: three 3D concepts'),
    text: x('Kolme Käli 2030:n konsepteista design-tauluna: Kerros, Kiertorata ja Muisti eli syvyys, agentit ja aika.', 'Three of the Käli 2030 concepts as a design board: Kerros, Kiertorata and Muisti, or depth, agents and time.') },
  { group: 'ui', kind: x('3D-malli', '3D model'), date: '2026-12', url: '',
    title: x('Sykkivä Atom', 'Pulsing Atom'),
    text: x('Tulostettava Atom-logo, joka sykkii moottorin tahdissa: nokkalevy työntää kirjaimia ulospäin, ja yksi kierros on neljä lyöntiä.', 'A printable Atom logo that pulses with a motor: a cam pushes the letters outwards, and one turn gives four beats.') },
  { group: 'design', kind: x('Design system', 'Design system'), date: '2026-12', url: own('atom'),
    title: x('Atom', 'Atom'),
    text: x('Lasten oman videopalvelun ulkoasu ja säännöt: virta loppuu, mikään ei käynnisty itsestään, ja turvallisin vaihtoehto on aina valmiina.', 'The look and rules of a video service for children: the feed ends, nothing starts by itself, and the safest option is always the default.') },
  { group: 'design', kind: BOARD, date: '2026-12', project: 'eldritch', url: own('kavelijan-tarinat'),
    title: x('Kävelijän tarinat: korttiteema', 'The Walker’s Tales: card theme'),
    text: x('Eldritchin neljännen kauden korttiperhe: kymmenen korttityyppiä, kävelynäkymä, kortin anatomia ja äänet, jotka lasketaan kaavoista.', 'The card family of Eldritch season four: ten card types, the walking view, the anatomy of a card and sounds computed from formulas.') },
  { group: 'design', kind: BOARD, date: '2026-11', project: 'ai-koulu', url: own('ai-koulu-astrolabi'),
    title: x('AI-Koulu: Astrolabi', 'AI-Koulu: Astrolabe'),
    text: x('Kolme tulkintaa ilmeestä, jossa navigaatio on tähtikartta ja sen kehä tekoälyn aikajana vuodesta 1950.', 'Three takes on a look where the navigation is a star chart and its rim a timeline of AI since 1950.') },
  { group: 'design', kind: BOARD, date: '2026-11', url: own('infinite-uusi-ilme'),
    title: x('Infinite: uusi ilme', 'Infinite: a new look'),
    text: x('Tämän sivuston suunnitelma: rakenne, tagit, teemat ja kaudet sekä neuvonantajien neljä hahmojoukkoa.', 'The plan for this site: structure, tags, themes and seasons, and the four casts of advisors.') },
  { group: 'design', kind: BOARD, date: '2026-10', url: '',
    title: x('Tähtäimet', 'Sights'),
    text: x('Tähtäinnäkymiä ampujan silmin: klassikot ja keksitty Strike-sarja.', 'Sight pictures as the shooter sees them: classics and a made-up Strike series.') },
  { group: 'design', kind: BOARD, date: '2026-11', url: '',
    title: x('AK-47-peliasset', 'AK-47 game asset'),
    text: x('Pelin asegrafiikka kahdella taululla: sivuprofiili ja 3D-esikatselu.', 'Weapon art for a game on two boards: a side profile and a 3D preview.') },
  issue(2, '0.13.2', 'Hyvä tarina, väärä käsikirja: kirjoitus kantaa, mutta peli ei kerro sääntöjään. Arvosana 2,9.', 'Good story, wrong script: the writing carries, but the game does not explain its rules. Score 2.9.'),
  issue(3, '0.18.3', 'Kaunis kortti, liian pitkä käsi: ulkoasu nousi, mutta valinnat jäivät ruudun alle. Arvosana 3,5.', 'A beautiful card, too long a hand: the look improved, but the choices fell below the screen. Score 3.5.'),
  issue(4, '0.21.1', 'Hahmo kasvaa, nappi katoaa: ensimmäinen versio, johon palataan. Arvosana 3,8.', 'The character grows, the button vanishes: the first version worth coming back to. Score 3.8.'),
  issue(5, '0.23.0', 'Kultainen tie vie ovelle: tasonnousu sai hetkensä, loppu ei vielä. Arvosana 3,9.', 'The golden path leads to the door: levelling up got its moment, the ending not yet. Score 3.9.'),
  issue(6, '0.25.0', 'Puhelin taskuun, hirviö odottaa: taskutila tekee pelistä aidon kävelypelin. Arvosana 4,1.', 'Phone in the pocket, monster waiting: pocket mode makes it a true walking game. Score 4.1.'),
  issue(7, '0.32.2', 'Toinen mahdollisuus, pimeyden ääni: epäonnistumisen voi nyt korjata ennen kuin vahinko osuu. Arvosana 4,1.', 'A second chance, the voice of the dark: a failure can now be put right before the harm lands. Score 4.1.'),
  { ...issue(9, '', '', ''),
    text: x('Toimituksen arvio versioista 0.34–0.36: käyttöliittymä, joka väistyy kortin tieltä, ja aukeama pelin hirviöistä.', 'The editors’ view of versions 0.34–0.36: an interface that steps aside for the card, and a spread on the monsters.') },
  { group: 'lehdet', kind: x('Arvostelu', 'Review'), date: '2026-08', url: own('rehellinen-vetokone'),
    title: x('Rehellinen vetokone', 'An honest betting machine'),
    text: x('Ohjelmistoarvostelu BetTracker-mallista, joka kertoo itse, milloin se on väärässä. Mukana kolmen päivän vikaloki ja arvosana 7,4/10.', 'A software review of BetTracker, a model that tells you when it is wrong. With a three-day bug log and a score of 7.4/10.') },
  { group: 'pelit', kind: x('Peli', 'Game'), date: '2026-10', project: 'nekapool-2', url: 'https://samppafin.github.io/Nekapool-2/raportit/kivella-ysia.html',
    title: x('Kivellä ysiä', 'Stone the Nine'),
    text: x('Stressilelu biljardipöydällä: flikkaa kivi kohti ysipalloa, niin saat räjähdyksiä, sateenkaaria ja ilotulituksen.', 'A stress toy on a pool table: flick a stone at the nine ball for explosions, rainbows and fireworks.') },
  { group: 'pelit', kind: x('Työkalu', 'Tool'), date: '2026-12', url: own('pokerinuoli'),
    title: x('Pokerinuoli', 'Pokerinuoli (“Poker Arrow”)'),
    text: x('Preflop-kartat jokaiselle paikalle 2–9 pelaajan pöytiin. Syötä panokset ja pinot, valitse strategia ja klikkaa paikkaa.', 'Preflop charts for every seat at tables of 2–9 players. Enter the bets and stacks, choose a strategy and click a seat.') },
  { group: 'pelit', kind: x('Opas', 'Guide'), date: '2026-11', url: own('low-stakes-pokeriopas'),
    title: x('Low stakes -pokeriopas', 'Low-stakes poker guide'),
    text: x('Missä pienten panosten pelaajat tekevät virheitä ja milloin otos riittää: pöytäkartta, laskurit, kirjahylly ja opintopolku.', 'Where low-stakes players make mistakes and when the sample is big enough: a table map, calculators, a bookshelf and a study path.') },
];
