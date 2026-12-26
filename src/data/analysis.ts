// Neuvonantajien analyysit jokaisesta projektista. Faktat tulevat projects.json-datasta ja docs/design/reviews.py:stä.
// tech = Hionta (tekninen), philo = Kirkkaus (filosofinen), fun = Loiste (hauska). Filosofinen ja hauska ovat tulkintaa, eivät lähdefaktoja.
type L10n = { fi: string; en: string };
export type Analysis = { tech: L10n; philo: L10n; fun: L10n };
const x = (fi: string, en: string): L10n => ({ fi, en });

export const ANALYSIS: Record<string, Analysis> = {
  'ai-koulu': {
    tech: x('Astro 7 ja MDX pitävät sisällön staattisena, React herää vain demoissa ja aikakehässä, ja Pagefind hakee ilman palvelinta. Vitest vahtii lähteitä ja dataa, Playwright ja axe käyttöliittymää kahdella leveydellä.', 'Astro 7 and MDX keep the content static, React wakes up only in the demos and the time ring, and Pagefind searches without a server. Vitest guards the sources and data, Playwright and axe the UI at two widths.'),
    philo: x('Tekoälyä opettava sivu, jonka ihminen ja tekoäly tekivät yhdessä. Opettaja ja oppiaine ovat samaa ainetta.', 'A site that teaches AI, made by a human and an AI together. The teacher and the subject are made of the same stuff.'),
    fun: x('Ainoa koulu, jossa kukaan ei ole jäänyt luokalle. Toisaalta oppilaita ei ole vielä laskettu.', 'The only school where nobody has been held back a year. Then again, nobody has counted the pupils yet.') },
  globeciv3: {
    tech: x('Three.js piirtää planeetan, käyttöliittymä on tavallista TypeScriptiä ja Zustand pitää tilan. Zoom kulkee planeetalta ruutuun ilman näkymän vaihtoa, ja testit ovat Vitestillä ja Playwrightilla.', 'Three.js draws the planet, the UI is plain TypeScript and Zustand holds the state. The zoom goes from planet to tile without a view change, and the tests run on Vitest and Playwright.'),
    philo: x('Maailma on olemassa vasta, kun sitä katsoo. Kartta toimii kuin havainto: tuntematon pysyy tyhjänä, kunnes joku käy siellä.', 'A world that exists only once you look at it. The map works like perception: the unknown stays blank until someone goes there.'),
    fun: x('Kolmas yritys rakentaa sivilisaatio. Ihmiskunnalta meni siihen vähän kauemmin, ja sekin tarvitsi useamman version.', 'The third attempt at building a civilisation. Humanity took a bit longer, and it also needed a few versions.') },
  '3dihminen': {
    tech: x('React Three Fiber ja glTF-putki, jossa on Draco- ja meshoptimizer-pakkaus. Anatomia kuoriutuu kerros kerrokselta, kun zoomaat.', 'React Three Fiber and a glTF pipeline with Draco and meshoptimizer compression. The anatomy peels away layer by layer as you zoom.'),
    philo: x('Kipu on yksityinen kokemus, lihas julkista anatomiaa. Sovellus kääntää toisen toiseksi ja sanoo rehellisesti, ettei se ole diagnoosi.', 'Pain is a private experience, a muscle is public anatomy. The app translates one into the other and honestly says it is not a diagnosis.'),
    fun: x('Ensimmäinen lääkäri, jolle ei tarvitse jonottaa. Reseptiä se ei tosin kirjoita.', 'The first doctor with no queue. It does not write prescriptions, though.') },
  bandrock: {
    tech: x('Staattinen GitHub Pages -sivu ja Cloudflare Worker + R2 -tallennus. Sivua muokataan viisimerkkisellä koodilla, ja CLAUDE.md:tä on muutettu 30 kertaa.', 'A static GitHub Pages site with Cloudflare Worker + R2 storage. A page is edited with a five-character code, and CLAUDE.md has been changed 30 times.'),
    philo: x('Ilman kirjautumista identiteetti on viisi merkkiä. Bändille se riittää: tärkeintä on, että joku kuulee.', 'Without login, identity is five characters. For a band that is enough: what matters is that someone listens.'),
    fun: x('AI-avustaja Roudari kantaa nyt koodia vahvistimien sijaan. Selkä kiittää.', 'The AI assistant Roudari, the roadie, now carries code instead of amplifiers. Much easier on the back.') },
  eldritch: {
    tech: x('React-PWA pnpm-monorepossa. Ydin on puhdasta, testattua TypeScriptiä, Playwright ajaa ensin 360 px:n mobiiliprojektin, ja CSS kutistui 11 204 rivistä 372:een.', 'A React PWA in a pnpm monorepo. The core is pure, tested TypeScript, Playwright runs the 360 px mobile project first, and the CSS shrank from 11,204 lines to 372.'),
    philo: x('Omistaminen syntyy liikkeestä. Maata ei osteta vaan kierretään, ja kartta muistaa jokaisen askeleen.', 'Ownership comes from movement. Land is not bought but walked around, and the map remembers every step.'),
    fun: x('Peli, joka saa koodarin ulos. Jo se on kosminen ihme.', 'A game that gets a coder outdoors. That alone is a cosmic wonder.') },
  'toni1-0': {
    tech: x('Poisson-malli arvioi todennäköisyydet ja Kelly-kaava panoksen koon. Taustalla ovat skrapperi, Supabase ja Express, ja marraskuusta alkaen kierrokset on arvioinut ajastettu botti.', 'A Poisson model estimates the probabilities and the Kelly formula the stake size. Behind it are a scraper, Supabase and Express, and since November a scheduled bot has reviewed the rounds.'),
    philo: x('Kelly-kaava on nöyryyden matematiikkaa: se kertoo, kuinka vähän omaan näkemykseen kannattaa luottaa.', 'The Kelly formula is the mathematics of humility: it tells you how little to trust your own view.'),
    fun: x('Kaikki muut veikkaavat fiiliksellä. Tämä laskee ensin, kuinka huono fiilis on.', 'Everyone else bets on a feeling. This one first calculates how bad the feeling is.') },
  harakka: {
    tech: x('Sivu ja API ovat yksi Cloudflare Worker, ja data on R2:ssa. Muokkauskoodit suojataan HMAC-SHA256:lla, ja kirjoitukset ovat optimistisia etagilla.', 'The page and API are one Cloudflare Worker, and the data is in R2. Edit codes are protected with HMAC-SHA256, and writes are optimistic with etags.'),
    philo: x('Äänestys ilman kirjautumista luottaa ihmisiin. Se on yhtä aikaa tekninen ratkaisu ja pieni kannanotto.', 'Voting without login trusts people. It is a technical choice and a small statement at the same time.'),
    fun: x('Harakka kerää kiiltäviä mielipiteitä, eikä sen tarvitse varastaa niitä: äänestäjät tuovat ne itse.', 'Harakka, the magpie, collects shiny opinions and never needs to steal them: the voters bring them in.') },
  roguereborn: {
    tech: x('Tasot syntyvät säännöistä, ja hirviöiden kuvat piirretään koodilla ilman kuvatiedostoja. 267 testiä ajaa pelin Nodessa ilman selainta.', 'Levels are generated from rules, and the monsters’ pictures are drawn by code without image files. 267 tests run the game in Node without a browser.'),
    philo: x('Roguelikessa kuolema on opettaja. Jokainen yritys alkaa alusta, mutta pelaaja ei.', 'In a roguelike, death is the teacher. Every run starts over, but the player does not.'),
    fun: x('Automaattipelaaja jäi ennen jumiin pankkiin, koska kukaan ei sulkenut ikkunaa. Kerrankin kone, johon voi samaistua.', 'The autoplayer used to get stuck in the bank because nobody closed the window. For once, a machine you can relate to.') },
  webshop: {
    tech: x('Next.js-kauppa, jonka tuotteet three.js piirtää 3D-malleina yhteen tilaan. Ostoskori, toimituskulut, ALV ja testimaksu toimivat selaimessa, ja Vitest tarkistaa laskut.', 'A Next.js shop whose products three.js draws as 3D models in one space. The cart, shipping, VAT and test payment work in the browser, and Vitest checks the sums.'),
    philo: x('Valo kertoo kellonajan, ja tuote saa varjon. Kauppa muistuttaa, että esineet ovat olemassa jossakin.', 'The light tells the time, and the product gets a shadow. The shop reminds you that things exist somewhere.'),
    fun: x('Kauppa, jossa voi ostaa kaiken eikä mikään tule perille. Postille konsepti on tuttu.', 'A shop where you can buy everything and nothing arrives. The postal service knows the concept.') },
  vaihtokaupat: {
    tech: x('Staattinen sivu ja Worker + R2 -rajapinta, ja Playwright ajaa axe-saavutettavuustestit. AI-avustajana on Hermes (Claude Opus 5.5).', 'A static page and a Worker + R2 API, and Playwright runs axe accessibility tests. The AI assistant is Hermes (Claude Opus 5.5).'),
    philo: x('Ilman rahaa arvo pitää sopia ihmisten kesken. Vanhin kaupankäynnin muoto tarvitsi uusimman mallin.', 'Without money, value has to be agreed between people. The oldest form of trade needed the newest model.'),
    fun: x('Hermes oli kauppiaiden jumala. Nyt se kirjoittaa Workereita ilmaiseksi, mikä sopii teemaan.', 'Hermes was the god of merchants. Now it writes Workers for free, which suits the theme.') },
  spotifyplaylisttherapist: {
    tech: x('Pohjana ovat Express-mock, Vitest ja Playwright. README suunnittelee Spotify OAuth PKCE:n, Geniuksen ja GPT-4o-minin.', 'The base is an Express mock, Vitest and Playwright. The README plans Spotify OAuth PKCE, Genius and GPT-4o-mini.'),
    philo: x('Olemmeko sitä, mitä kuuntelemme, vai kuuntelemmeko sitä, mitä olemme? Projekti ei ole vielä päättänyt, emmekä mekään.', 'Are we what we listen to, or do we listen to what we are? The project has not decided yet, and neither have we.'),
    fun: x('Terapeutti, joka ei ole vielä avannut vastaanottoa. Ajanvaraus on kuitenkin jo mockattu.', 'A therapist who has not opened the practice yet. The booking is already mocked, though.') },
  'spatial-3d-ui-framework': {
    tech: x('README on yli 31 000 merkkiä, portfolion laajin, ja testit ajetaan Playwrightilla. Repolla on portfolion ainoat GitHub-tähdet, kaksi.', 'The README is over 31,000 characters, the longest in the portfolio, and the tests run on Playwright. It has the portfolio’s only GitHub stars, two.'),
    philo: x('Käyttöliittymä on aina ollut taso. Kolmas ulottuvuus kysyy, pitääkö napin olla jossakin eikä vain jotakin.', 'A user interface has always been a plane. The third dimension asks whether a button should be somewhere, not just something.'),
    fun: x('Kaksi tähteä. Michelin-oppaassa se olisi jo erinomainen ravintola.', 'Two stars. In the Michelin guide that would already be an excellent restaurant.') },
  nutriscan: {
    tech: x('Expo ja React Native. Ensimmäinen commit on maaliskuulta 2025, ja saavutettavuus on kirjattu README:hen.', 'Expo and React Native. The first commit is from March 2025, and accessibility is documented in the README.'),
    philo: x('Viivakoodi on tuotteen nimi koneelle. Sovellus kääntää sen takaisin sille, jolle sillä on väliä: allergiselle.', 'A barcode is a product’s name for machines. The app translates it back for the person it matters to: the one with allergies.'),
    fun: x('Projekti on vanhempi kuin useimmat sen skannaamat eväät. Parasta ennen -päivää ei näy.', 'The project is older than most of the snacks it scans. No best-before date in sight.') },
  sein: {
    tech: x('React, Konva ja Supabase, ja Vitest on mukana. Koko projekti syntyi yhdessä päivässä, 31 committia.', 'React, Konva and Supabase, with Vitest. The whole project was made in one day, 31 commits.'),
    philo: x('Anonyymi seinä on kaupungin vanhin some. Se kysyy saman kuin aina: mitä ihmiset sanovat, kun kukaan ei tiedä, kuka puhuu?', 'An anonymous wall is the city’s oldest social media. It asks what it always has: what do people say when nobody knows who is speaking?'),
    fun: x('Ääretön seinä yhdessä päivässä. Roomaa ei rakennettu päivässä, mutta Roomalla ei ollut Supabasea.', 'An endless wall in one day. Rome was not built in a day, but Rome had no Supabase.') },
  globeciv: {
    tech: x('Kaupungit, teknologiapuu ja tekoälyvastustajat, 4X-mekaniikka ja proseduraalinen Web Audio. README on hyvä.', 'Cities, a tech tree and AI opponents, 4X mechanics and procedural Web Audio. The README is good.'),
    philo: x('Jokainen sarja alkaa versiosta, joka ei tiedä olevansa ensimmäinen.', 'Every series begins with a version that does not know it is the first.'),
    fun: x('Löysin mantereen, perustin kaupungin ja unohdin ruokkia sen. Historia toistaa itseään, nyt myös 3D:nä.', 'I found a continent, founded a city and forgot to feed it. History repeats itself, now also in 3D.') },
  glow: {
    tech: x('TypeScript ja Web Audio ilman pelikirjastoa. Säännöt ovat erillään piirrosta, joten 18 testiä ajetaan ilman selainta. Selaintesti pelaa ensimmäisen ikkunan läpi oikealla kellolla.', 'TypeScript and Web Audio with no game library. The rules are separate from the drawing, so 18 tests run without a browser. A browser test plays the first window through on the real clock.'),
    philo: x('Rytmipeli opettaa, että oikea hetki on taito. Ikkuna lisää siihen, että oikeat hetket jäävät näkyviin.', 'A rhythm game teaches that the right moment is a skill. The window adds that the right moments stay in sight.'),
    fun: x('Lasimaalaus, jota saa näpäyttää. Vartija katsoi pois päin.', 'A stained-glass window you are allowed to tap. The guard looked the other way.') },
  'nlp-ai': {
    tech: x('Paikallinen keskustelumoottori ilman riippuvuuksia, ja halutessa OpenRouter tai oma palvelin. Kriisintunnistus mitataan 288 esimerkkilauseella, ja testi kaatuu, jos tulos heikkenee.', 'A local conversation engine without dependencies, with OpenRouter or your own server as an option. Crisis detection is measured with 288 example sentences, and a test fails if the result gets worse.'),
    philo: x('Yhdeksän korttia ja yksi puhuja. Ehkä keskustelun ydin ei ole vastaus vaan se, että joku kuuntelee.', 'Nine cards and one speaker. Perhaps the heart of a conversation is not the answer but that someone listens.'),
    fun: x('Yhdeksän kuuntelijaa samassa pakassa. Toisen mielipiteen saa nostamalla uuden kortin.', 'Nine listeners in one deck. For a second opinion, draw another card.') },
  'ai-pasianssi': {
    tech: x('Malli tulee OpenRouterin tai Groqin kautta. Peli tehtiin kahdessa päivässä, ja README on hyvä.', 'The model comes through OpenRouter or Groq. It was made in two days, and the README is good.'),
    philo: x('Pasianssi on peli yhdelle. Nyt joku pelaa sen puolestasi, ja yksinäisyys siirtyy katsojalle.', 'Solitaire is a game for one. Now someone plays it for you, and the solitude moves to the spectator.'),
    fun: x('Vihdoin tekoäly, joka tekee sen, mihin toimistoissa on käytetty työaikaa vuosikymmeniä.', 'Finally an AI that does what offices have spent working hours on for decades.') },
  eldrichhorror: {
    tech: x('README on laaja ja konsepti GPS-pohjainen. Commitit ovat kahdelta päivältä lokakuussa 2025, ja jouluaattona 2026 tuli yksi lisää omaan haaraansa.', 'The README is extensive and the concept GPS-based. The commits are from two days in October 2025, and one more came on its own branch on Christmas Eve 2026.'),
    philo: x('Edeltäjät jäävät usein näkymättömiksi. Tämä luonnos on päätelty Eldritchin edeltäjäksi.', 'Predecessors often stay invisible. This sketch is inferred to be Eldritch’s predecessor.'),
    fun: x('Nimestä puuttuu t-kirjain. Lovecraftin mukaan jotkin asiat on parempi jättää lausumatta.', 'The name is missing a t. According to Lovecraft, some things are better left unspoken.') },
  newsscaper: {
    tech: x('Se on käyttöliittymä last30days-työkalulle, ja taustalla on FastAPI.', 'It is a UI for the last30days tool, with FastAPI behind it.'),
    philo: x('Viisi lähdettä, viisi totuutta. Työkalu ei valitse puolta vaan näyttää, miltä sama asia kuulostaa eri huoneissa.', 'Five sources, five truths. The tool does not take sides but shows how the same thing sounds in different rooms.'),
    fun: x('Se lukee Redditin puolestasi. Vaarallisten töiden lisää olisi kohtuullinen.', 'It reads Reddit for you. Hazard pay would be reasonable.') },
  hallituspaatokset: {
    tech: x('Kaikki sisältö luetaan kahdesta JSON-tiedostosta, ja sivu laskee luvut niistä. Jokaisella päätöksellä on lähteet, tulos ja näytön vahvuus.', 'All content is read from two JSON files, and the page computes its figures from them. Every decision has sources, an outcome and a strength of evidence.'),
    philo: x('Lupaus on puhetta tulevaisuudelle. Infografiikka tuo sen takaisin nykyhetkeen ja kysyy, mitä tapahtui.', 'A promise is speech addressed to the future. The infographic brings it back to the present and asks what happened.'),
    fun: x('Ainoa projekti, jonka kohteet voi äänestää ulos. Neljän vuoden välein.', 'The only project whose subjects can be voted out. Every four years.') },
  'globeciv2-0': {
    tech: x('Svelte ja Phaser. Comlink ja Dexie on asennettu mutta vielä käyttämättä. AI-avustajana oli Syvyys (DeepSeek V4 Pro).', 'Svelte and Phaser. Comlink and Dexie are installed but not yet used. The AI assistant was Syvyys (DeepSeek V4 Pro).'),
    philo: x('Autonominen sivilisaatio ei tarvitse pelaajaa. Se kysyy, mitä varten pelaaja sitten on.', 'An autonomous civilisation does not need a player. It asks what the player is for, then.'),
    fun: x('Kansalaiset hoitavat kaiken itse. Pelaajan tehtävä on nyökytellä ja näyttää viisaalta.', 'The citizens handle everything themselves. The player’s job is to nod and look wise.') },
  resonance: {
    tech: x('Kaksi oskillaattoria soi yhtä aikaa, ja niiden huojunta on oikea. Jyvät vierivät kuvion nollaviivoille Canvasissa, eikä ulkoisia kirjastoja ole.', 'Two oscillators sound together, and the beating between them is real. The grains roll to the figure’s zero lines on a canvas, with no external libraries.'),
    philo: x('Taajuus on vain luku, kunnes joku kuuntelee sitä. Tässä se muuttuu myös kuvaksi, mutta vasta kun kuuntelija pysähtyy.', 'A frequency is just a number until someone listens to it. Here it also becomes a picture, but only once the listener stops.'),
    fun: x('963 hertsiä. Naapuri ei meditoi, mutta koira on kiinnostunut.', '963 hertz. The neighbours are not meditating, but the dog is interested.') },
  'j-rjestelm-nvarjot': {
    tech: x('Lähteinä ovat Finlex, Kilpailu- ja kuluttajavirasto ja FINE. Commiteja on kaksi.', 'The sources are Finlex, the Competition and Consumer Authority and FINE. There are two commits.'),
    philo: x('Varjo kertoo, mistä valo tulee. Epäkohtien kartta on myös kartta siitä, mitä yhteiskunnalta odotetaan.', 'A shadow tells you where the light comes from. A map of grievances is also a map of what we expect from society.'),
    fun: x('Käsikirja, jonka luettuaan haluaa tehdä valituksen. Onneksi kirja kertoo, minne.', 'A handbook that makes you want to file a complaint. Luckily it tells you where.') },
  suomisimulaattori: {
    tech: x('Väestö, talous, sodat ja vaihtoehtohistoria ovat samassa mallissa, joka etenee kuukausi kerrallaan. WebGL2 piirtää pisteet, ja testit vertaavat väkilukua tilastoon.', 'Population, economy, wars and alternative history share one model that moves month by month. WebGL2 draws the dots, and tests compare the population with the statistics.'),
    philo: x('Simulaatio on väite siitä, mikä historiassa oli olennaista. Jokainen pois jätetty muuttuja on myös valinta.', 'A simulation is a claim about what mattered in history. Every variable left out is a choice too.'),
    fun: x('Kolmesataa vuotta Suomea, eikä yksikään piste valita parkkipaikoista. Siitä tunnistaa simulaation.', 'Three hundred years of Finland, and not one dot complains about parking. That is how you know it is a simulation.') },
  'factory-ultra': {
    tech: x('README on yli 20 000 merkkiä, ja BRDC-työnkulku näkyy myöhemmin Eldritchin tiketeissä.', 'The README is over 20,000 characters, and the BRDC workflow later shows up in Eldritch’s tickets.'),
    philo: x('Tehdas, joka tekee tehtaita. Kun prosessi kirjoitetaan auki, sen voi antaa eteenpäin, myös tekoälylle.', 'A factory that makes factories. Once a process is written down, you can hand it on, even to an AI.'),
    fun: x('Tehtaassa on ohjekirja, vartija ja kirjanpitäjä. Puuttuu enää se, joka kysyy, mitä täällä valmistetaan.', 'The factory has a manual, a guard and a bookkeeper. All that is missing is someone asking what it makes.') },
  'insurance-gap-review': {
    tech: x('Tiedostot pysyvät selaimen muistissa eivätkä lähde koneelta. PDF.js ladataan CDN:stä.', 'Files stay in browser memory and never leave the machine. PDF.js is loaded from a CDN.'),
    philo: x('Vakuutus on lupaus pahan päivän varalle. Aukkoanalyysi kysyy, mitä lupaus jättää sanomatta.', 'Insurance is a promise for a bad day. Gap analysis asks what the promise leaves unsaid.'),
    fun: x('Työkalu, joka lukee pienellä präntätyn tekstin. Sitä ei ole tehnyt kukaan ennen.', 'A tool that reads the small print. Nobody has done that before.') },
  'rag-demo': {
    tech: x('Mukana on TypeScriptiä ja Pythonia, ja README on kaksikielinen. Viimeisin commit on elokuulta 2025.', 'It uses TypeScript and Python, and the README is bilingual. The latest commit is from August 2025.'),
    philo: x('RAG erottaa muistin puheesta: malli puhuu, mutta tieto haetaan muualta. Vähän kuin ihminen, joka tarkistaa ennen kuin väittää.', 'RAG separates memory from speech: the model talks, but the knowledge is fetched from elsewhere. Rather like a person who checks before claiming.'),
    fun: x('Karkkikauppa, josta haetaan dokumentteja. Lapset pettyvät, insinöörit ilahtuvat.', 'A candy store where you retrieve documents. Children are disappointed, engineers delighted.') },
  mergemaster: {
    tech: x('TypeScript-peli, jonka ensimmäinen commit on maaliskuulta 2025, portfolion vanhimpia. README on laaja.', 'A TypeScript game whose first commit is from March 2025, one of the oldest in the portfolio. The README is extensive.'),
    philo: x('Tunnin projekti lapsen kanssa voi olla portfolion tärkein. Siinä opittiin jotain, mitä mikään testi ei mittaa.', 'An hour-long project with a child may be the most important in the portfolio. Something was learned that no test measures.'),
    fun: x('Peli valmis tunnissa. Useimmat sprintit kestävät kaksi viikkoa, eikä niissä ole 8-vuotiasta konsulttia.', 'A game done in an hour. Most sprints last two weeks, and they have no 8-year-old consultant.') },
  'aurora-security-dojo': {
    tech: x('Taustalla on Flask, ja README on laaja. Kaikki 13 committia ovat samalta päivältä.', 'It runs on Flask, and the README is extensive. All 13 commits are from the same day.'),
    philo: x('Hyökkäyksen ymmärtäminen on puolustuksen alku. Dojossa iskuja harjoitellaan, jotta niitä ei tarvitsisi käyttää.', 'Understanding attack is where defence begins. In a dojo you practise strikes so you never need them.'),
    fun: x('Nimessä on Aurora, ja nyt koko sivu on revontulten alla. Sattumaa vai hyvin suunniteltu hyökkäys?', 'Its name is Aurora, and now the whole page sits under the northern lights. Coincidence, or a well-planned attack?') },
  'tarot-game': {
    tech: x('GitHub ei tunnista repossa koodia, ja commiteja on kaksi.', 'GitHub detects no code in the repo, and there are two commits.'),
    philo: x('Tarot ei ennusta vaan kysyy. Hyvä kysymys voi olla arvokkaampi kuin vastaus.', 'Tarot does not predict, it asks. A good question can be worth more than an answer.'),
    fun: x('Kortit ennustivat, että koodi ilmestyy repoon. Ennuste on yhä voimassa.', 'The cards foretold that the code would appear in the repo. The prophecy still stands.') },
  healthconnectai: {
    tech: x('TypeScript-kokeilu toukokuulta 2025, ja commiteja on 15.', 'A TypeScript experiment from May 2025, with 15 commits.'),
    philo: x('Terveyskysymys on usein huoli kysymyksen muodossa. Vastaus tarvitsee lähteen mutta myös myötätuntoa.', 'A health question is often a worry in the shape of a question. The answer needs a source, but also compassion.'),
    fun: x('Kysy tekoälyltä, mikä sinua vaivaa. Älä kuitenkaan kysy, miksi README puuttuu.', 'Ask an AI what ails you. Just do not ask why the README is missing.') },
  'ihanus1-0': {
    tech: x('Odotusarvo lasketaan tarkasti käymällä kaikki tulokset läpi. Peliprosentit tulevat Teksti-TV:n sivulta 479, kertoimet BetExploreristä, ja Cloudflare Worker ajastaa haut. Moottori on testattua TypeScriptiä.', 'The expected value is computed exactly by going through every outcome. The crowd percentages come from teletext page 479 and the odds from BetExplorer, and a Cloudflare Worker schedules the fetches. The engine is tested TypeScript.'),
    philo: x('Yleisöä vastaan pelatessa ei riitä olla oikeassa. Pitää olla oikeassa yksin.', 'When you play against the crowd, being right is not enough. You have to be right alone.'),
    fun: x('Nimi on Ihanus, sävy on tilastotiede. Kuin ruusukimppu, jossa on hajontaluku.', 'The name means “loveliness”, the tone is statistics. Like a bouquet of roses with a standard deviation.') },
  'nekapool-2': {
    tech: x('Staattinen sivu ilman kehystä. Live-pöytäkirja ja vetokassa kulkevat ntfy.sh:n kautta, ja GitHub Actions hakee liigadatan Python-skriptillä kolmen tunnin välein. Pelisivu piirtää biljardipöydän Three.js:llä selaimessa.', 'A static page without a framework. The live score sheet and the betting pot go through ntfy.sh, and GitHub Actions fetches the league data with a Python script every three hours. The game page draws a pool table in the browser with Three.js.'),
    philo: x('Joukkue on tarina, jota kerrotaan yhdessä. Pöytäkirja muistaa tuloksen, sivu muistaa illan.', 'A team is a story told together. The score sheet remembers the result, the page remembers the evening.'),
    fun: x('Kasipallo kulmaan ja raportti nettiin. Kaikki muu on selittelyä.', 'Eight ball in the corner and the report online. Everything else is excuses.') },
  koodikoulu: {
    tech: x('Kaksi oppituntia on valmiina tavallisena HTML:nä. Testit ajetaan Web Workerissa kahden sekunnin aikarajalla, ja tekoälymentorin 18 tikettiä odottavat tekijää.', 'Two lessons are ready as plain HTML. The tests run in a Web Worker with a two-second limit, and the AI mentor’s 18 tickets await their maker.'),
    philo: x('Opettaja, joka aloittaa kysymällä, on jo puolet perillä.', 'A teacher who starts by asking is already halfway there.'),
    fun: x('Ensimmäinen koulu, jossa opettaja tekee läksyt ensin itse ja tarkistaa, että ne menevät läpi.', 'The first school where the teacher does the homework first and checks that it passes.') },
  kali2030: {
    tech: x('Konseptit on tehty React Three Fiberillä. Työtila on React-sovellus, jossa Claude käyttää sovelluksia työkaluina, eleet tunnistetaan geometrialla ja logiikalla on Vitest-testit.', 'The concepts are made with React Three Fiber. The desktop is a React app where Claude uses the apps as tools, gestures are recognised with geometry, and the logic has Vitest tests.'),
    philo: x('Käyttöliittymä on lupaus siitä, mihin huomio riittää. Täällä lupaus annetaan seitsemällä tavalla.', 'A user interface is a promise about what your attention can hold. Here the promise is made in seven ways.'),
    fun: x('Tulevaisuuden työtilassa on pasianssi, miinaharava ja syvä fokus. Järjestys on oikea.', 'The desktop of the future has solitaire, minesweeper and deep focus. The order is correct.') },
  angelicwaves: {
    tech: x('YIN-menetelmä mittaa sävelkorkeuden selaimessa hertsin murto-osan tarkkuudella. Mukana ovat React, TypeScript ja Vite, palvelinta ei ole, ja testit ajetaan ennen jokaista julkaisua.', 'The YIN method measures pitch in the browser to a fraction of a hertz. It uses React, TypeScript and Vite, there is no server, and the tests run before every release.'),
    philo: x('Mikrofoni kuulee värähtelyn, ihminen merkityksen. Sovellus pitää nämä kaksi erillään ja kertoo, mistä kumpikin tulee.', 'A microphone hears a vibration, a person hears a meaning. The app keeps the two apart and says where each comes from.'),
    fun: x('Ainoa mittari, jonka lukemaa voi korjata hyräilemällä. Kylpyhuoneen vaa’an kanssa sama ei onnistunut.', 'The only meter whose reading you can fix by humming. It did not work on the bathroom scales.') },
  'toisen-nahoissa': {
    tech: x('Three.js ja tavallinen JavaScript ilman käännösvaihetta. Suhteet, raha, vuodenajat ja tarinat ovat kukin omassa tiedostossaan, ja koko kaupunki tallentuu selaimeen.', 'Three.js and plain JavaScript without a build step. Relationships, money, seasons and stories each have their own file, and the whole town is saved in the browser.'),
    philo: x('Toisen ihmisen päivä on aina ollut vieressä, mutta siihen ei ole päässyt sisälle. Peli kysyy, mitä näkisit, jos pääsisit.', 'Another person’s day has always been right next to you, but there was no way in. The game asks what you would see if there were.'),
    fun: x('Ainoa peli, jossa kannattaa vaihtaa toimitusjohtajasta koiraksi. Palaverit vähenevät ja rapsutukset lisääntyvät.', 'The only game where it pays to switch from CEO to dog. Fewer meetings, more scratches behind the ear.') },
  venho: {
    tech: x('React ja Leaflet edessä, Express ja PostgreSQL takana, ja sama TypeScript-logiikka hinnoille ja säännöille molemmissa. Selaindemossa palvelimen paikalla on korvike, joten sitä voi kokeilla heti.', 'React and Leaflet in front, Express and PostgreSQL behind, and the same TypeScript logic for prices and rules in both. In the browser demo a stand-in replaces the server, so you can try it right away.'),
    philo: x('Yhteiskäyttö alkaa luottamuksesta, ja luottamus alkaa siitä, että vene on illalla rannassa. Lukko on vain tapa sanoa se.', 'Sharing begins with trust, and trust begins with the boat being back on the shore in the evening. The lock is only a way of saying so.'),
    fun: x('Nimi on työnimi, mutta vene kelluu jo. Useimmissa projekteissa järjestys on päinvastainen.', 'The name is a working title, but the boat already floats. In most projects it is the other way round.') },
  ajanvaraus: {
    tech: x('Node ilman riippuvuuksia: oma HTTP-palvelin, sisäänrakennettu SQLite ja testit Noden omalla ajurilla. Varausydin on sama koodi palvelimella ja selaimessa.', 'Node without dependencies: its own HTTP server, built-in SQLite and tests with Node’s own runner. The booking core is the same code on the server and in the browser.'),
    philo: x('Yhteinen tila on sopimus siitä, että jokainen vuorollaan luopuu siitä. Kalenteri tekee sopimuksesta näkyvän.', 'A shared space is an agreement that everyone gives it up in turn. A calendar makes the agreement visible.'),
    fun: x('Taloyhtiön saunavuorot ilman ruutupaperia. Kynä ei enää katoa narun päästä.', 'Sauna turns for the housing company without squared paper. The pen can no longer vanish from its string.') },
  retrogames: {
    tech: x('Yksi HTML-tiedosto peliä kohden, canvas-piirto ja WebAudio-äänet. Uudemmat pelit käyttävät yhteistä runkoa, jossa ovat ruudut, tallennus, ääni ja kosketusohjaus.', 'One HTML file per game, canvas drawing and WebAudio sound. The newer games use a shared frame with screens, saving, sound and touch controls.'),
    philo: x('Retro ei ole menneisyyttä vaan rajaus: pieni ruutu, yksi idea ja uusi yritys heti perään.', 'Retro is not the past but a limit: a small screen, one idea and another try right away.'),
    fun: x('Kokonainen pelihalli, eikä yksikään peli kysy sähköpostiosoitetta. Sekin on retroa.', 'A whole arcade, and not one game asks for your email address. That is retro too.') },
  ragplayground: {
    tech: x('Selaimessa malli toimii wllama-kirjastolla, ja omalla koneella Ollama ja Python hoitavat haun ja LoRA-opetuksen. Sama aineisto näyttää, mitä haku tekee ja mitä opetus muuttaa.', 'In the browser the model runs with the wllama library, and on your own computer Ollama and Python handle retrieval and LoRA training. The same material shows what retrieval does and what training changes.'),
    philo: x('Tieto on sitä, mitä luetaan, taito sitä, mitä sillä tehdään. Harvoin eron saa kokeilla omin käsin.', 'Knowledge is what you read, skill is what you do with it. One rarely gets to try the difference with one’s own hands.'),
    fun: x('Tekoäly, joka tietää vain sen, mitä itse kirjoitit. Jos se on väärässä, peili on lähellä.', 'An AI that knows only what you wrote yourself. If it is wrong, the mirror is close by.') },
};
