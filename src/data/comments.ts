// Neuvonantajien repliikit: jokaisesta projektista 3–5 kommenttia per neuvonantaja. Kohtaan saavuttaessa kukin sanoo yhden,
// ja neuvonantajaa klikkaamalla kuulee seuraavan. Loiste vitsailee, Hionta kertoo tekniikan ja Kirkkaus kysyy, mitä varten ja mitä puuttuu.
// Tekniset väitteet ovat repojen README-, agentti- ja package.json-tiedostoista (23.12.2026); vitsit ja pohdinnat ovat tulkintaa.
// Loiste ei laske committeja eikä päiviä: luvut näkyvät jo kortissa. Repliikit eivät mainitse puhujan lajia, koska sama rooli on eri teemoissa eri hahmo.
type L10n = { fi: string; en: string };
export type Who = 'loiste' | 'hionta' | 'kirkkaus';
export type Comments = Record<Who, L10n[]>;
const x = (fi: string, en: string): L10n => ({ fi, en });

export const COMMENTS: Record<string, Comments> = {
  'ai-koulu': {
    loiste: [
      x('Kolme antiikin aleksandrialaista opettaa täällä tekoälyä. Vihdoin opettajia, joiden palkkatoive on amfora oliiviöljyä.', 'Three Alexandrians from antiquity teach AI here. Finally, teachers whose salary request is an amphora of olive oil.'),
      x('Luin luvun boteista kolmesti. En vieläkään tiedä, olenko sellainen.', 'I read the chapter on bots three times. I still do not know whether I am one.'),
      x('Sivusto puhuu nyt myös englantia. Hyvään suomalaiseen tapaan se harjoitteli ensin puoli vuotta kotona.', 'The site now speaks English too. In good Finnish fashion, it practised at home for six months first.'),
      x('Visassa saa vastata väärin, eikä kukaan saa tietää. Paitsi minä. Ja minä kerron kaikille.', 'You can answer the quiz wrong and nobody will know. Except me. And I tell everyone.'),
      x('Insinöörit Ktesibios, Heron ja Hypatia kommentoivat sitä, mitä katsot. Tunsin saman viimeksi kirjastossa, ja silloin minut poistettiin.', 'The engineers Ctesibius, Heron and Hypatia comment on whatever you look at. I last felt this in a library, and that time I was removed.') ],
    hionta: [
      x('Punainen testi estää julkaisun. Se on halvin laatupäällikkö, jonka voi palkata.', 'A red test blocks the release. It is the cheapest quality manager you can hire.'),
      x('Sivut ovat staattisia, ja React herää vain demoissa. Pelkkää tekstiä lukeva ei lataa turhaa koodia.', 'The pages are static and React wakes up only in the demos. If you just read the text, you download no needless code.'),
      x('Suomen ja englannin luvuilla on samat tiedostonimet, joten puuttuva käännös löytyy vertaamalla kahta kansiota.', 'The Finnish and English chapters share file names, so a missing translation shows up when you compare two folders.'),
      x('Lähteet ovat omassa tiedostossaan, ja testit käyvät ne läpi. Vanhentuneen faktan voi vaihtaa avaamatta lukua.', 'The sources live in their own file and the tests go through them. An outdated fact can be replaced without opening the chapter.'),
      x('Demot käynnistyvät vasta, kun ne vierivät näkyviin. Pitkä luku aukeaa siksi nopeasti, vaikka lopussa odottaisi raskas kuva.', 'The demos start only when they scroll into view. A long chapter therefore opens fast even if something heavy waits at the end.') ],
    kirkkaus: [
      x('Tekoälyn oppikirja vanhenee nopeammin kuin oppilas ehtii valmistua. Kestävimmät luvut kertovat siitä, miten arvioidaan ja kuka vastaa.', 'An AI textbook ages faster than a student can graduate. The chapters that last are about how to evaluate and who is responsible.'),
      x('Ensimmäisen version teki toinen malli, ja sen ohjeet on säästetty historiakansioon. Se voi olla kurssin paras oppitunti, vaikka sillä ei ole numeroa.', 'Another model made the first version, and its instructions are kept in a history folder. That may be the best lesson of the course, though it has no number.'),
      x('Kysy-ikkuna vastaa ilman kielimallia. Se on ironista tekoälykurssilla, mutta myös rehellistä: vastaus on aina tarkistettu.', 'The Ask window answers without a language model. Ironic for an AI course, but honest too: the answer has always been checked.'),
      x('Yksi kysymys jää auki. Mitä oppija osaa tehdä huomenna, mitä hän ei osannut eilen?', 'One question remains open. What can the learner do tomorrow that they could not do yesterday?'),
      x('Aikakehä alkaa vuodesta 1950, ja uusin merkintä on tältä vuodelta. Koko ala mahtuu yhteen ihmisikään. Siksi kukaan ei ole siinä vielä vanha mestari.', 'The time ring starts in 1950 and its newest entry is from this year. The whole field fits in one human lifetime. That is why nobody in it is an old master yet.') ] },
  globeciv3: {
    loiste: [
      x('Viisi tekoälyä tekee tätä peliä, ja ne on nimetty sumerilaisten jumalien mukaan. Vaatimattomuus jäi Mesopotamiaan.', 'Five AIs build this game, and they are named after Sumerian gods. Modesty stayed in Mesopotamia.'),
      x('Yhden agentin työ on pelata näkemättä koodia ja kertoa, mikä on tylsää. Minun lapsuudessani sitä sanottiin pikkuveljeksi.', 'One agent’s job is to play without seeing the code and say what is boring. When I was small we called that a little brother.'),
      x('Planeetta on tehty kuusikulmioista. Mehiläiset ovat sanoneet tämän koko ajan.', 'The planet is made of hexagons. Bees have been saying this all along.'),
      x('Keksintöpuu ylsi atomiaikaan asti. Kukaan ei ehtinyt keksiä palaveria, joten kehitys ei pysähtynyt.', 'The science tree made it all the way to the atomic age. Nobody got round to inventing the meeting, so progress never stopped.'),
      x('Pelissäkin on neuvonantaja. Olen nähnyt sen. Ei huono, mutta ei se osaa ”!”-hyppyä.', 'The game has an advisor too. I have seen it. Not bad, but it cannot do the “!” hop.') ],
    hionta: [
      x('Zoom kulkee planeetalta yhteen ruutuun ilman näkymän vaihtoa. Kun se toimii, sitä ei huomaa. Se on koko idea.', 'The zoom goes from planet to single tile without a view change. When it works you do not notice it. That is the point.'),
      x('Svelte poistettiin marraskuussa, koska mikään ei käyttänyt sitä. Käyttämätön kirjasto on kevein refaktorointi, minkä voi tehdä.', 'Svelte was removed in November because nothing used it. An unused library is the lightest refactoring there is.'),
      x('Osoitteen perään voi kirjoittaa ?seed ja numeron, niin maailma on joka kerta sama. Vian voi toistaa eikä vain muistella.', 'Add ?seed and a number to the address and the world is the same every time. A bug can be repeated, not just remembered.'),
      x('Pelin säännöt on erotettu piirtämisestä, joten ne testataan Nodessa ilman selainta. Yhden päivän voi simuloida näkemättä pikseliäkään.', 'The rules are separated from the drawing, so they are tested in Node without a browser. A day can be simulated without a single pixel.'),
      x('Selaintestit ajetaan GitHubissa ilman näytönohjainta, ohjelmallisella piirrolla. Jos planeetta näkyy siellä, se näkyy missä vain.', 'The browser tests run on GitHub without a graphics card, with software rendering. If the planet shows there, it shows anywhere.') ],
    kirkkaus: [
      x('Sama idea kolmatta kertaa. Toisto on jääräpäisyyttä siihen asti, kunnes se onnistuu. Sen jälkeen sitä sanotaan visioksi.', 'The same idea for the third time. Repetition is stubbornness until it works. After that it is called vision.'),
      x('Aloitat sumusta ja näet vain sen, minkä olet itse tutkinut. Historia on aina ollut sellainen, kartat piirrettiin jälkikäteen.', 'You start in the fog and see only what you have explored. History was always like that; the maps were drawn afterwards.'),
      x('Sokea pelitestaaja ei näe suunnitelmia, vain pelin. Jokainen tekijä tarvitsisi sellaisen, mutta harva uskaltaa pyytää.', 'A blind playtester sees no plans, only the game. Every maker needs one, but few dare to ask.'),
      x('Viisi agenttia rakentaa uutta nopeammin kuin yksi ihminen ehtii pelata. Kuka päättää, milloin peli on valmis?', 'Five agents build faster than one person can play. Who decides when the game is finished?'),
      x('Seuraava taso aukeaa, kun yli puolet kotiseudusta on kartoitettu. Harva johtaja on joutunut tuntemaan oman kylänsä ennen kuin saa maan.', 'The next level opens once more than half of your home region is mapped. Few leaders have had to know their own village before being given a country.') ] },
  '3dihminen': {
    loiste: [
      x('Klikkaa kohtaa, johon sattuu. Koodarilla se on niska. Aina se on niska.', 'Click where it hurts. For a coder it is the neck. It is always the neck.'),
      x('Kun zoomaat, iho väistyy ja lihakset tulevat esiin. Sama tapahtuu minulle saunassa, mutta hitaammin.', 'Zoom in and the skin steps aside to show the muscles. The same happens to me in the sauna, only slower.'),
      x('Mallilla on täydellinen ryhti. Se ei ole koskaan istunut etätöissä keittiön jakkaralla.', 'The model has perfect posture. It has never worked from home on a kitchen stool.'),
      x('Lihastohtori tuntee lihaksesi latinaksi. Minä tunnen ne nimillä ”tuo” ja ”AI”.', 'The muscle doctor knows your muscles in Latin. I know them as “that one” and “ouch”.'),
      x('Luuranko osaa tanssia. Se on ainoa meistä, jolla ei mene lihas kipeäksi seuraavana päivänä.', 'The skeleton can dance. It is the only one of us who will not have sore muscles the next day.') ],
    hionta: [
      x('Anatomiamalli kulkee kahden pakkauksen läpi, Dracon ja meshoptimizerin, ennen kuin se tulee puhelimeesi. Muuten odottaisit.', 'The anatomy model goes through two compressors, Draco and meshoptimizer, before it reaches your phone. Otherwise you would be waiting.'),
      x('Kerrokset kuoriutuvat zoomin mukaan, joten erillistä valikkoa ei tarvita. Kamera on samalla käyttöliittymä.', 'The layers peel away with the zoom, so no separate menu is needed. The camera doubles as the interface.'),
      x('Mallinkäsittelylle on oma testattu putkensa. README:n puuttuminen on silti mittaustulos: nolla merkkiä.', 'The model processing has its own tested pipeline. The missing README is still a measurement: zero characters.'),
      x('Vasen ja oikea puoli ovat sama malli peilattuna. Ladattavaa on puolet vähemmän, ja virhe korjautuu kerralla molemmille puolille.', 'Left and right are the same model mirrored. There is half as much to download, and a mistake is fixed on both sides at once.'),
      x('Anatomiamallilla on eri lisenssi kuin koodilla, ja ne pidetään eri kansioissa. Tylsä yksityiskohta, joka ratkaisee, voiko työtä käyttää uudelleen.', 'The anatomy model has a different licence from the code, and they live in separate folders. A dull detail that decides whether the work can be reused.') ],
    kirkkaus: [
      x('Kipu on tunne, jota kukaan muu ei näe. Tässä sille annetaan paikka ja nimi, ja jo se helpottaa puhumista.', 'Pain is a feeling nobody else can see. Here it gets a place and a name, and that alone makes it easier to talk about.'),
      x('Sovellus sanoo selvästi, ettei se ole lääkäri. Rajan piirtäminen on osa hyvää suunnittelua, ei pienellä präntättyä tekstiä.', 'The app says clearly that it is not a doctor. Drawing that line is part of good design, not small print.'),
      x('Lihas on usein viaton. Kipu voi tulla muualta, ja juuri siinä kohdassa sovelluksen pitäisi ohjata ihmisen luo.', 'The muscle is often innocent. Pain can come from elsewhere, and that is exactly where the app should send you to a person.'),
      x('Jokaisella lihaksella ja kipuyhteydellä on lähde. Terveysaiheessa se on kohteliaisuutta: lukija saa epäillä ja tarkistaa.', 'Every muscle and pain link has a source. In a health topic that is a courtesy: the reader may doubt and check.'),
      x('Kipukohdan valintaa näppäimistöllä ei tehty, ja se on kirjattu tietoiseksi päätökseksi. Rehellistä, mutta juuri kipeä käsi olisi tarvinnut sitä eniten.', 'Picking the painful spot with a keyboard was left out, and that is written down as a deliberate decision. Honest, but a sore hand would have needed it the most.') ] },
  bandrock: {
    loiste: [
      x('Bändille riittää viiden merkin koodi. Basisti saa sen kirjoitettuna plektraan.', 'A band only needs a five-character code. The bassist gets it written on a pick.'),
      x('Avustajan nimi on Roudari. Ensimmäinen roudari, joka ei ole kadonnut kesken purun.', 'The assistant is called Roudari, the roadie. The first roadie who has never vanished halfway through the load-out.'),
      x('Ilmoitustaulu ilman nastoja ja ilman sitä yhtä lappua, jossa myydään rumpuja vuodelta 1994.', 'A notice board without pins and without that one note selling drums from 1994.'),
      x('Keikkapäivä vaihtui? Korjaa sivu itse. Ennen se vaati puhelun webmasterille, joka oli rumpalin serkku.', 'The gig date changed? Fix the page yourself. It used to take a call to the webmaster, who was the drummer’s cousin.'),
      x('Ensimmäinen bändi listalla on Ray Jone & The Nekalabama Thunderstorm. Nimi vie julisteesta niin paljon tilaa, että keikkapaikka pitää arvata.', 'The first band on the list is Ray Jone & The Nekalabama Thunderstorm. The name takes up so much of the poster that you have to guess the venue.') ],
    hionta: [
      x('Sivu on staattinen, ja kaikki muuttuva kulkee pienen Workerin kautta R2:een. Jos palvelu nukahtaa, sivu näkyy silti.', 'The page is static and everything that changes goes through a small Worker into R2. If the service naps, the page still shows.'),
      x('Koodista tallennetaan vain tiiviste, joten edes ylläpitäjä ei voi lukea sitä. Unohtunutta koodia ei siksi voi lähettää uudelleen.', 'Only a hash of the code is stored, so not even the admin can read it. That is also why a lost code cannot be sent again.'),
      x('Etusivu näyttää menneet keikat vain Ajankohta-suodattimella. Pieni muutos, mutta kävijä näkee ensin sen, mihin vielä ehtii.', 'The front page shows past gigs only behind a date filter. A small change, but visitors first see what they can still make it to.'),
      x('Julkaisu etenee järjestyksessä: testit, sitten palvelu ja vasta lopuksi sivu. Sivu ei siksi koskaan kutsu rajapintaa, jota ei vielä ole.', 'A release goes in order: tests, then the service and only then the page. So the page never calls an interface that does not exist yet.'),
      x('Repo oli alun perin yhden bändin sivu nimeltä Nekalamaba. Osoite lasketaan ajon aikana, joten nimen vaihto ei rikkonut koodia.', 'The repo began as one band’s page called Nekalamaba. The address is worked out at run time, so the rename did not break the code.') ],
    kirkkaus: [
      x('Kirjautuminen kysyy, kuka olet. Tämä kysyy vain, mitä soitat. Paikallinen skene toimii paremmin jälkimmäisellä.', 'A login asks who you are. This only asks what you play. A local scene runs better on the latter.'),
      x('Isot palvelut omistavat bändin yleisön. Oma sivu on pieni ele, mutta se on sinun, vaikka algoritmi vaihtuisi.', 'Big platforms own a band’s audience. A page of your own is a small gesture, but it stays yours when the algorithm changes.'),
      x('Viiden merkin luottamus toimii niin kauan kuin yhteisö on pieni. Mitä tapahtuu, kun joku ei olekaan kaveri?', 'Five-character trust works as long as the community is small. What happens when someone turns out not to be a friend?'),
      x('Ensin tehtiin sivu yhdelle bändille ja sitten kaikille. Yleinen ratkaisu on parhaimmillaan, kun se on ensin ollut jonkun oma ongelma.', 'First it was a page for one band, then for all of them. A general solution is at its best when it was someone’s own problem first.'),
      x('Jokainen keikkajuliste on kerran ollut tärkein paperi kaupungissa. Kuka säilyttää ne, kun ilta on ohi?', 'Every gig poster was once the most important piece of paper in town. Who keeps them when the night is over?') ] },
  eldritch: {
    loiste: [
      x('Vihdoin syy kiertää sama kortteli kolmatta kertaa. Naapurit luulevat, että etsin koiraa. Minulla ei ole koiraa.', 'Finally a reason to circle the same block a third time. The neighbours think I am looking for my dog. I have no dog.'),
      x('Jos et kävele, Tyhjyys vie alueesi takaisin. Sohva on siis virallisesti kosmisen pahan puolella.', 'If you stop walking, the Void takes your land back. The sofa is officially on the side of cosmic evil.'),
      x('Lovecraftin hirviöt olivat sanoin kuvaamattomia. Näiden kosketusalue on tasan 44 pikseliä.', 'Lovecraft’s monsters were beyond description. These have a touch target of exactly 44 pixels.'),
      x('README väittää, ettei karttaa vielä ole. Kartta ei ole kuullut tästä ja jatkaa piirtämistä.', 'The README claims there is no map yet. The map has not heard about this and keeps on drawing.'),
      x('Epäonnistuneen kortin saa pelata uudelleen 750 askeleella. Paras maksutapa, joka ei löydy pankista.', 'You can replay a failed card for 750 steps. The best payment method no bank offers.') ],
    hionta: [
      x('Yhdessäkään tiedostossa ei saa olla yli 400 riviä, ja skripti valvoo sitä. Siksi koodi pysyy luettavana, vaikka peli kasvaa.', 'No file may exceed 400 lines, and a script enforces it. That keeps the code readable while the game grows.'),
      x('Päiväbonus lasketaan kalenteripäivistä eikä käynneistä. Kymmenen kierrosta samana iltana on yhä yksi päivä.', 'The day bonus counts calendar days, not visits. Ten laps on the same evening is still one day.'),
      x('Android-versio tehtiin Capacitorilla: sama React-koodi, mutta sijainti päivittyy, vaikka näyttö on kiinni taskussa.', 'The Android version was made with Capacitor: the same React code, but location keeps updating with the screen off in your pocket.'),
      x('Kartan ruudut ovat H3-heksoja. Kuusikulmion naapurit ovat kaikki yhtä kaukana, ja se tekee leviämisestä helppoa laskea.', 'The map tiles are H3 hexagons. All neighbours of a hexagon are equally far away, which makes spreading easy to compute.'),
      x('Tiketti on valmis, kun neljä asiaa on vihreänä: testit, tyypit, riviraja ja selainajo. Selainajossa kapein puhelin on ensimmäisenä.', 'A ticket is done when four things are green: tests, types, the line limit and the browser run. In the browser run the narrowest phone goes first.') ],
    kirkkaus: [
      x('Peli muistaa paikat, joihin palaat, ja unohtaa ne, joihin et. Niin muistaa ihminenkin.', 'The game remembers the places you return to and forgets the ones you do not. So does a person.'),
      x('Kenen puisto on? Pelin vastaus: sen, joka tulee sinne huomennakin. Kauniimpi vastaus kuin kiinteistörekisterissä.', 'Whose park is it? The game’s answer: whoever comes back tomorrow. A lovelier answer than the land register’s.'),
      x('Liikunta, josta tulee velvollisuus, lakkaa ilahduttamasta. Kahden päivän armonaika on pieni mutta viisas kohta säännöissä.', 'Exercise that becomes a duty stops being a joy. The two-day grace period is a small but wise part of the rules.'),
      x('Valtauspeli tarvitsee toisen valtaajan. Pelaajista ei kerrota vielä mitään, ja se on tärkein puuttuva luku.', 'A territory game needs another claimant. Nothing is said about the players yet, and that is the most important missing number.'),
      x('Vakiintunutta korttelia ei voi viedä yhdellä kävelyllä. Peli on siinä oikeudenmukaisempi kuin historia yleensä.', 'An established block cannot be taken in a single walk. In that the game is fairer than history usually is.') ] },
  'toni1-0': {
    loiste: [
      x('Matematiikka sanoo, milloin kannattaa lyödä vetoa. Yleensä se sanoo ”älä”. Matematiikka on tylsää seuraa mutta hyvä ystävä.', 'Maths tells you when a bet is worth it. Usually it says “don’t”. Maths is dull company but a good friend.'),
      x('Kajo-avustajan vahvuuksiin on kirjattu ”sarkasmi rajatuissa erissä”. Kateeksi käy. Minulla ei ole rajaa.', 'The assistant Kajo has “sarcasm in limited batches” listed as a strength. I am jealous. Mine has no limit.'),
      x('README:ssä on kolmekymmentä merkkiä. Haikukin on pidempi, ja siinä sentään mainitaan kuu.', 'The README has thirty characters. Even a haiku is longer, and it at least mentions the moon.'),
      x('Kiekko on arvaamaton peli. Siksi sille rakennettiin malli, joka tietää tarkasti, kuinka paljon se ei tiedä.', 'Hockey is an unpredictable game. So they built a model that knows exactly how much it does not know.'),
      x('Portfoliossa on nyt kaksi vedonlyöntikonetta. Ne eivät puhu toisilleen, koska kumpikin tietää olevansa oikeassa.', 'The portfolio now has two betting machines. They are not on speaking terms, because each knows it is right.') ],
    hionta: [
      x('Poisson olettaa, että maalit syntyvät toisistaan riippumatta. Se on karkea oletus mutta hyvä lähtöviiva, johon muita malleja verrataan.', 'Poisson assumes goals happen independently. A rough assumption, but a good baseline to compare other models against.'),
      x('Kelly-kaava on armoton virheille: jos arvioit todennäköisyyden liian suureksi, se panostaa liikaa. Siksi arvio kannattaa kutistaa.', 'The Kelly formula is merciless with errors: overestimate the probability and it stakes too much. That is why the estimate should be shrunk.'),
      x('Jalkapallon osumatarkkuus lasketaan aina markkinan ja arvauksen rinnalla. Yksinäinen prosentti ei kertoisi mitään.', 'The football hit rate is always calculated next to the market and a guess. A lone percentage would tell you nothing.'),
      x('Agenttitiedostossa on kolme avustajaa ja kolme eri mallia, ja jokaiselle on kirjattu, mihin se sopii. Harva tiimi tekee ihmisillekään niin.', 'The agent file lists three assistants on three different models, each with a note on what it suits. Few teams do that even for people.'),
      x('Jalkapallolla ja foorumeilla on kummallakin oma suunnitelmatiedostonsa. Uusi laji on silloin lisäosa eikä uusi ohjelma.', 'Football and the forums each have a plan file of their own. A new sport is then an add-on, not a new program.') ],
    kirkkaus: [
      x('Kertoimessa on satojen ihmisten mielipide yhtenä lukuna. Malli väittää heille vastaan, ja siihen tarvitaan sekä rohkeutta että näyttöä.', 'Odds are the opinion of hundreds of people in one number. The model argues back, and that takes both courage and evidence.'),
      x('Hyvä malli ei poista sattumaa. Se opettaa, mistä tappioista ei kannata oppia mitään.', 'A good model does not remove chance. It teaches which losses have nothing to teach you.'),
      x('Rahapelissä oikein laskettu voi silti hävitä. Kannattaa kysyä, mitä muuta tällä koneella voisi ennustaa kuin vetoja.', 'In gambling, a correct calculation can still lose. It is worth asking what else this machine could predict besides bets.'),
      x('README on yksi rivi, mutta luovutusmuistio on pitkä. Tekijä kirjoitti seuraavalle tekijälle, ei vieraalle. Vieraita tulee silti.', 'The README is one line, but the handover note is long. The maker wrote for the next maker, not for a visitor. Visitors come all the same.'),
      x('Mitä malli tekisi, jos se saisi suositella lopettamista? Se voisi olla sen arvokkain ennuste.', 'What would the model do if it were allowed to recommend stopping? That might be its most valuable prediction.') ] },
  'ihanus1-0': {
    loiste: [
      x('Uusin tekoälyprojekti hakee tietonsa Teksti-TV:n sivulta 479. Tulevaisuus on täällä, ja se on 40 merkkiä leveä.', 'The newest AI-era project gets its data from teletext page 479. The future is here, and it is 40 characters wide.'),
      x('Etsii rivin, jota kukaan muu ei ole pelannut. Yleensä sille on syy, mutta tämä kone laskee sen auki.', 'It looks for the line nobody else has played. There is usually a reason for that, but this machine works it out.'),
      x('Sivulta löytyy nappi nimeltä ”Valistunut arvaus”. Vihdoin joku antoi elämäntavalleni virallisen nimen.', 'There is a button called “Educated guess”. Finally someone gave my way of life an official name.'),
      x('Portfolion ainoa projekti, joka jättää voitonjaon lapselliseksi: jos osun, en halua jakaa.', 'The only project in the portfolio with a toddler’s view of prizes: if I win, I do not want to share.'),
      x('Teemat ovat Talvi, Titaani ja Timantti. Neljäs voisi olla Tilinauha, mutta se ei kuulemma ole ennusteissa.', 'The themes are Winter, Titanium and Diamond. A fourth could be Payslip, but I am told it is not in the forecasts.') ],
    hionta: [
      x('Odotusarvo lasketaan käymällä läpi kaikki tulokset. Arpomalla neljän rivin tulos heilui 0,75:stä, eikä kohinasta saanut selvää.', 'The expected value is computed by going through every outcome. With random sampling the results swung so much that the noise drowned them.'),
      x('Tarkka laskenta testataan raakaa läpikäyntiä vastaan. Kaksi eri tapaa ja sama vastaus on paras todiste, jonka koodista saa.', 'The exact calculation is tested against brute force. Two different methods with the same answer is the best proof code can give.'),
      x('Tuore data on kallista hakea, joten haku tihenee vasta, kun kierros on sulkeutumassa: ensin puolen vuorokauden välein, viimeisellä tunnilla puolen tunnin välein.', 'Fresh data is costly to fetch, so fetching speeds up only as the round closes: first every twelve hours, in the last hour every half hour.'),
      x('Sama laskentamoottori ajetaan palvelimella ja selaimessa, ja testi varmistaa, että selaimen versio on ajan tasalla.', 'The same engine runs on the server and in the browser, and a test makes sure the browser version is up to date.'),
      x('GitHubin oma ajastus myöhästelee, joten pieni Worker herättää haun puolen tunnin välein. Ulkopuolinen herätyskello on halvempi kuin myöhästynyt kierros.', 'GitHub’s own scheduler runs late, so a small Worker wakes the fetch every half hour. An outside alarm clock is cheaper than a missed round.') ],
    kirkkaus: [
      x('README listaa, mikä ei ole vahvistettua, ja sanoo, ettei mallin toimivuutta ole todistettu. Sellaista rehellisyyttä näkee harvoin edes tieteessä.', 'The README lists what is not confirmed and says the model has not been proven. You rarely see such honesty even in science.'),
      x('Rivin arvo riippuu siitä, mitä muut ajattelevat. Se on vakiota, mutta myös osakkeita, asuntoja ja mielipiteitä.', 'A line’s value depends on what others think. That is the pools, but also shares, housing and opinions.'),
      x('Optimoija valitsee juuri ne kohdat, joissa se on eniten eri mieltä kuin muut, eli usein ne, joissa se on itse väärässä.', 'The optimiser picks exactly the spots where it disagrees most with everyone, which are often the spots where it is wrong.'),
      x('Sivulla kerrotaan, että vakio on keskimäärin tappiollinen, ja annetaan Peluurin numero. Työkalu, joka varoittaa itsestään, ansaitsee luottamusta.', 'The page says the pools lose money on average and gives a gambling helpline number. A tool that warns about itself earns trust.'),
      x('Pikakatsaus kertoo, mikä puoltaa ja mikä on vastaan, eikä keksi mitään datan ulkopuolelta. Moni asiantuntija voisi kokeilla samaa.', 'The quick look says what speaks for and what against, and invents nothing beyond the data. Many an expert could try the same.') ] },
  'nekapool-2': {
    loiste: [
      x('Vetokassassa liikkuu kumikolikoita. Inflaatio on nolla, ja tappion voi pyyhkiä pois. Kirjaimellisesti.', 'The betting pot runs on rubber coins. Inflation is zero and a loss bounces back. Literally.'),
      x('Pelaajan salainen lempinimi paljastuu ensimmäisellä kirjautumisella. Kerrankin salasana, jota odottaa innolla.', 'A player’s secret nickname is revealed at first login. For once, a password worth looking forward to.'),
      x('Kiertueen nimi on World tour, ja se kulkee Pirkanmaalla. Maailma on juuri niin iso kuin baarien aukioloajat sallivat.', 'It is called a World tour and it runs through Pirkanmaa. The world is as big as bar opening hours allow.'),
      x('Pöydällä on viisitoista palloa ja yksi puhelin. Puhelin on ainoa, jota ei saa lyödä.', 'There are fifteen balls on the table and one phone. The phone is the only one you must not hit.'),
      x('Claude pelaa täällä ysipalloa ja kehtaa vielä ehdottaa panoksen tuplaamista. Se ei maksa olutta, vaikka häviäisi.', 'Claude plays nine-ball here and even has the nerve to suggest doubling the stake. It never buys the beer, not even when it loses.') ],
    hionta: [
      x('Pöytäkirja kulkee puhelimesta muille ilmaisen ntfy.sh-palvelun kautta. Reaaliaika ilman omaa palvelinta, ja kuluja on nolla.', 'The score sheet travels from the phone to everyone through the free ntfy.sh service. Realtime without a server, at zero cost.'),
      x('Pieni Python-skripti hakee liigadatan kolmen tunnin välein ja tallentaa sen repoon. Sivu lukee vain valmiin tiedoston.', 'A small Python script fetches the league data every three hours and saves it in the repo. The page just reads a finished file.'),
      x('Viesti säilyy välityspalvelussa noin puoli vuorokautta. Siksi tapahtumat kopioidaan pysyvään tiedostoon, ennen kuin ne haihtuvat.', 'A message lives in the relay for about half a day. That is why events are copied into a permanent file before they evaporate.'),
      x('Äänestykset tulevat Harakasta, tekijän toisesta palvelusta. Oma palikka kannattaa rakentaa vasta, kun kenelläkään ei ole valmista.', 'The polls come from Harakka, another service by the same maker. Build your own block only when nobody has one ready.'),
      x('Clauden vaikeustaso on tähtäysvirhe asteina. Helpolla tasolla se valitsee joskus myös huonomman lyönnin, ja juuri siksi se tuntuu ihmiseltä.', 'Claude’s difficulty is an aiming error in degrees. On easy it sometimes picks the worse shot too, and that is what makes it feel human.') ],
    kirkkaus: [
      x('Kolmannen divisioonan ottelu saa oman raportin, kuvan ja otsikon. Arvokkuus ei tule sarjatasosta vaan siitä, että joku kirjoittaa muistiin.', 'A third-division match gets its own report, picture and headline. Dignity comes not from the league but from someone writing it down.'),
      x('Tämä on portfolion harvoja projekteja, joiden käyttäjät tietää nimeltä. Heille sivu on tärkeämpi kuin yhdellekään mittarille.', 'This is one of the few projects here whose users are known by name. To them the site matters more than to any metric.'),
      x('Lukko on tarkoituksella kevyt, ja README sanoo sen suoraan. Kavereiden kesken se riittää, mutta raja kannattaa muistaa.', 'The lock is light on purpose, and the README says so. Among friends that is enough, but the limit is worth remembering.'),
      x('Sivulla on stressilelu, jossa kivi heitetään ysipalloon. Hävityn illan jälkeen se on hyödyllisempi kuin sarjataulukko.', 'The site has a stress toy where you flick a stone at the nine ball. After a lost evening it is more useful than the league table.'),
      x('Konetta vastaan voi harjoitella yöhön asti, eikä se kyllästy. Joukkueeseen kuulutaan silti niiden vuoksi, jotka kyllästyvät ja jäävät.', 'You can practise against a machine all night and it never gets bored. You still join a team for the ones who get bored and stay.') ] },
  koodikoulu: {
    loiste: [
      x('Opettaja kirjoittaa kokeen vasta, kun olet kertonut, mitä et osaa. Koulussa se toimi juuri toisin päin.', 'The teacher writes the test only after you say what you cannot do. At my school it worked exactly the other way round.'),
      x('Tavoite on, että kymmenvuotiaskin ymmärtää. Kokeneita koodareita varten tarvitaan ehkä helpompi versio.', 'The goal is that a ten-year-old understands. Experienced coders may need an easier version.'),
      x('Avustajan nimi on Mentori ja ikoni valmistujaislakki. Lakki tuli ennen ensimmäistä oppilasta, mikä on itsevarmaa.', 'The assistant is called Mentori, with a graduation cap as its icon. The cap came before the first pupil. That is confidence.'),
      x('Oppimislokissa lukee, mitä et ymmärtänyt. Minulla on samanlainen, mutta sitä kutsutaan selaushistoriaksi.', 'The learning log lists what you did not understand. I have one too, but it is called a browser history.'),
      x('Toinen oppitunti on taulukoista. Ei niistä, joita viedään näyttelyyn, vaikka nämäkin menevät usein vinoon.', 'The second lesson is about arrays. Mine are never sorted either, but I call it an artistic choice.') ],
    hionta: [
      x('Generoitu testi ajetaan ensin mallivastausta vasten. Jos vastaus ei läpäise omaa koettaan, oppija ei näe tehtävää koskaan.', 'A generated test runs first against the model solution. If the solution fails its own exam, the learner never sees the task.'),
      x('Oppijan koodi suoritetaan Web Workerissa ja katkaistaan kahdessa sekunnissa. Ikuinen silmukka on vain huono vastaus, ei jumittunut sivu.', 'The learner’s code runs in a Web Worker and is cut off after two seconds. An infinite loop is just a wrong answer, not a frozen page.'),
      x('Testit ovat dataa, eivät koodia: syöte ja odotettu tulos. Se on turvallisin tapa antaa tekoälyn kirjoittaa kokeita.', 'The tests are data, not code: an input and an expected result. That is the safest way to let an AI write exams.'),
      x('Array.map on hyvä toinen aihe: se palauttaa uuden taulukon eikä muuta vanhaa. Siihen yhteen ajatukseen törmää myöhemmin joka päivä.', 'Array.map is a good second topic: it returns a new array and leaves the old one alone. You meet that one idea every day later on.'),
      x('Oppimisloki on tavallinen Markdown-tiedosto repossa. Edistyminen näkyy versiohistoriassa ilman tietokantaa.', 'The learning log is a plain Markdown file in the repo. Progress shows in the version history without a database.') ],
    kirkkaus: [
      x('Kurssi, joka syntyy oppijan vastauksista, ei voi tietää etukäteen, mitä se opettaa. Hyvä opettaja myöntää saman.', 'A course born from the learner’s answers cannot know in advance what it will teach. A good teacher admits the same.'),
      x('Jokaisen tunnin lopussa kysytään, mikä jäi epäselväksi. Se on tärkeämpi kysymys kuin yksikään testi.', 'Every lesson ends by asking what remained unclear. That is a more important question than any test.'),
      x('Suunnitelma on valmis, mutta mentoria ei vielä ole. Kaksi käsin tehtyä oppituntia kertoo silti enemmän kuin kaksikymmentä suunniteltua.', 'The plan is done but the mentor is not. Two handmade lessons still say more than twenty planned ones.'),
      x('Kone voi selittää saman asian sata kertaa väsymättä. Oppijan pitää silti itse uskaltaa pyytää sadannen kerran.', 'A machine can explain the same thing a hundred times without tiring. The learner still has to dare to ask the hundredth time.'),
      x('Mitä koodaamisesta kannattaa oppia, kun kone kirjoittaa koodin? Ehkä se, mistä tietää, että tulos on väärä.', 'What is worth learning about programming when a machine writes the code? Perhaps how to tell that the result is wrong.') ] },
  harakka: {
    loiste: [
      x('Äänestys ilman kirjautumista. Demokratiaa siinä ajassa, jossa toiset vielä etsivät salasanaansa.', 'Voting without a login. Democracy in the time others are still looking for their password.'),
      x('Mielipidettä saa vaihtaa niin kauan kuin äänestys on auki. Tämän pitäisi olla mahdollista myös parturissa.', 'You can change your mind while the vote is open. This should be possible at the hairdresser’s too.'),
      x('Äänestykseen voi piirtää kuvan itse. Lopputulos on usein ainoa asia, josta kaikki ovat samaa mieltä.', 'You can draw the picture for a poll yourself. The drawing is often the only thing everyone agrees on.'),
      x('Lintu nimeltä Harakka kysyy, mitä mieltä olet. Oikea harakka ei kysy. Se kertoo, kello viisi aamulla.', 'A service named after the magpie asks for your opinion. A real magpie does not ask. It tells you, at five in the morning.'),
      x('Asiattomasta äänestyksestä voi ilmoittaa napilla. Asiallisista ei ole vielä tullut yhtään valitusta, mutta kiirehän tässä ei ole.', 'You can report an inappropriate poll with a button. Nobody has complained about the appropriate ones yet, but there is no hurry.') ],
    hionta: [
      x('Kun kaksi ihmistä äänestää yhtä aikaa, jälkimmäinen kirjoitus huomaa muutoksen ja yrittää uudelleen. Ääniä ei katoa.', 'When two people vote at once, the later write notices the change and retries. No votes are lost.'),
      x('Sivu ja rajapinta ovat yksi ja sama Worker, eikä tietokantaa ole. Vähemmän osia, vähemmän asioita, jotka hajoavat yöllä.', 'The page and the API are one and the same Worker, and there is no database. Fewer parts, fewer things to break at night.'),
      x('Selain pienentää kuvan ennen lähetystä, ja palvelin tunnistaa tyypin sisällöstä eikä päätteestä. Pieni kohta, iso ero turvallisuudessa.', 'The browser shrinks the picture before sending, and the server checks the type from the content, not the extension. Small detail, big difference in safety.'),
      x('Raja on kirjattu README:hen: satoja ääniä sekunnissa yhteen äänestykseen se ei kestä. Tunnettu raja on puoliksi ratkaistu ongelma.', 'The limit is written in the README: hundreds of votes a second on one poll is too much. A known limit is a half-solved problem.'),
      x('Tekstiä muokataan suoraan sivulla ja tallennetaan yhdestä napista. Jos koodi menee väärin, muutokset jäävät silti ruudulle.', 'Text is edited right on the page and saved with one button. If the code is wrong, your changes still stay on the screen.') ],
    kirkkaus: [
      x('Yksi ääni per selain on lupaus, ei todiste. Pienissä äänestyksissä luottamus on halvempaa kuin valvonta.', 'One vote per browser is a promise, not proof. In small polls, trust is cheaper than surveillance.'),
      x('Hyvä äänestys ei kerro, kuka on oikeassa, vaan keiden kanssa pitää vielä jutella.', 'A good poll does not tell you who is right, but whom you still need to talk to.'),
      x('Tunnistetta ei yhdistetä ihmiseen, eikä IP-osoitetta tallenneta. Palvelun arvot näkyvät siinä, mitä se jättää kysymättä.', 'The identifier is not tied to a person and no IP address is stored. A service’s values show in what it does not ask.'),
      x('Muokkauskoodi näytetään kerran. Se opettaa saman kuin useimmat tärkeät hetket: kirjoita ylös, kun vielä muistat.', 'The edit code is shown once. It teaches what most important moments do: write it down while you still remember.'),
      x('Kysymyksen muotoilija päättää puolet tuloksesta. Kuka tekee äänestyksen siitä, mitä pitäisi kysyä?', 'Whoever words the question decides half the result. Who makes a poll about what should be asked?') ] },
  roguereborn: {
    loiste: [
      x('Kolmannesta kerroksesta alkaen kultakasa voi purra. Sama pätee pikavippeihin.', 'From the third floor down, a pile of gold may bite. The same goes for payday loans.'),
      x('Kaupungissa liikkuu yöllä kerjäläisiä ja juoppoja. Fantasiapeli, jonka ensimmäinen kerros on Tampereen rautatieasema.', 'At night the town has beggars and drunks. A fantasy game whose first level is any railway station.'),
      x('Luolasto on ääretön. Vihdoin peli, joka kestää yhtä kauan kuin suomalainen marraskuu.', 'The dungeon is endless. Finally a game that lasts as long as a Finnish November.'),
      x('F5 tallentaa ja F9 lataa. Elämässä on vain F5, ja sekin tyhjentää lomakkeen.', 'F5 saves and F9 loads. Life only has F5, and all it does is clear the form.'),
      x('Kaupungissa on pankki, majatalo ja velhontorni, mutta ei hammaslääkäriä. Örkeistä sen kyllä näkee.', 'The town has a bank, an inn and a wizard’s tower but no dentist. You can tell by the orcs.') ],
    hionta: [
      x('Tasot syntyvät säännöistä: huoneita, käytäviä ja luolia. Vaikeus kasvaa kerroksen numerosta, joten sisältö ei lopu.', 'The levels come from rules: rooms, corridors and caves. Difficulty grows with the floor number, so the content never runs out.'),
      x('Myrkytys, sokeus ja sekaannus ovat kaikki samaa tilakonetta. Uuden vaikutuksen lisääminen on silloin rivi, ei projekti.', 'Poison, blindness and confusion are the same kind of state. Adding a new effect is then a line, not a project.'),
      x('Yli 800 kilotavua JavaScriptiä ilman TypeScriptiä. Peli toimii, mutta seuraava iso muutos kaipaisi tyyppejä kaiteeksi.', 'Over 800 kilobytes of JavaScript without TypeScript. The game works, but the next big change would like types as a handrail.'),
      x('Joka luokalla on oma taitopuunsa, ja kykyjä on tarkoituksella vähän. Pieni puu on helpompi tasapainottaa kuin suuri.', 'Each class has its own skill tree, and the skills are few on purpose. A small tree is easier to balance than a big one.'),
      x('Kymmenennen kerroksen jälkeen vaikeus on enää kaava. Sellaisen voi testata ilman peliä: laske kerros sata ja katso, onko luku järkevä.', 'After the tenth floor the difficulty is only a formula. You can test that without playing: work out floor one hundred and see if the number makes sense.') ],
    kirkkaus: [
      x('Pelin voi tallentaa ja ladata, joten virheen saa perua. Olisiko luolasto pelottavampi, jos ei saisi?', 'You can save and load, so a mistake can be undone. Would the dungeon be scarier if it could not?'),
      x('Pohjaa ei ole. Mitä pelaaja silloin tavoittelee? Ehkä vain sitä, että seuraava yritys on hiukan viisaampi.', 'There is no bottom. What is the player after, then? Perhaps only that the next try is slightly wiser.'),
      x('Kehitys pysähtyi kesällä, vaikka peli on hyvä. Joskus tekijä pääsee luolastosta ulos ennen pelaajaa.', 'Development stopped in summer although the game is good. Sometimes the maker gets out of the dungeon before the player does.'),
      x('Violetin seinän takana on aarre, ja avain on muualla. Hyvä peli näyttää oven ennen kuin antaa syyn etsiä avainta.', 'There is treasure behind the purple wall, and the key is elsewhere. A good game shows the door before it gives you a reason to look for the key.'),
      x('Balrog kohdataan viidessä osassa. Vanha tarina toimii, koska vihollinen saa aikaa kasvaa pelaajan mielessä.', 'The Balrog is met in five parts. The old story works because the enemy gets time to grow in the player’s mind.') ] },
  webshop: {
    loiste: [
      x('Täydellinen kauppa: maksu toimii, haku toimii, eikä mitään tarvitse palauttaa, koska mitään ei myydä.', 'The perfect shop: payment works, search works and nothing needs returning, because nothing is sold.'),
      x('Haku ymmärtää tarkoituksen. Kirjoitin ”jotain kivaa”, ja se katsoi minua pitkään.', 'The search understands intent. I typed “something nice” and it looked at me for a long time.'),
      x('Hyllyt odottavat. Ehdotan tuotteeksi ylimääräisiä haalarinnappeja. Kysyntä on tasaista ja kilpailu vähäistä.', 'The shelves are waiting. I suggest selling spare overall buttons. Demand is steady and competition low.'),
      x('Ostoskorini on tyhjä, mutta se on erittäin hyvin toteutettu tyhjyys.', 'My shopping basket is empty, but it is a very well-implemented emptiness.'),
      x('Kirjautuminen toimii, joten voit luoda tilin ja nähdä kaikki tilauksesi. Lista on lyhyt.', 'Signing in works, so you can create an account and see all your orders. The list is short.') ],
    hionta: [
      x('Semanttinen haku muuttaa tuotetekstin lukujonoksi ja etsii lähimmät. ”Talvikengät” löytää silloin saappaat, vaikka sana puuttuu.', 'Semantic search turns a product text into a list of numbers and finds the nearest. “Winter shoes” then finds boots without the word.'),
      x('Maksu on Stripellä ja kirjautuminen NextAuthilla. Ne ovat kaksi kohtaa, joita ei kannata kirjoittaa itse.', 'Payment is on Stripe and login on NextAuth. Those are the two parts you should not write yourself.'),
      x('README on yhä kehyksen oletuspohja. Pohja näyttää hyvältä koodissa, mutta kukaan ei löydä käyttöohjetta.', 'The README is still the framework’s default. The base looks good in code, but nobody will find the instructions.'),
      x('Maksun tila kannattaa lukea Stripen webhookista eikä selaimen paluuosoitteesta. Asiakas voi sulkea välilehden, mutta raha liikkuu silti.', 'Read the payment status from Stripe’s webhook, not from the browser’s return address. A customer can close the tab, but the money still moves.'),
      x('Kaupan testit aloittaisin yhdestä polusta: hae, lisää koriin, maksa. Jos se on vihreä, muu on viimeistelyä.', 'I would start a shop’s tests with one path: search, add to basket, pay. If that is green, the rest is polish.') ],
    kirkkaus: [
      x('Kauppapohja on vastaus ilman kysymystä. Joku tarvitsee tätä, mutta hän ei vielä tiedä, että se on olemassa.', 'A shop template is an answer without a question. Someone needs this, but does not yet know it exists.'),
      x('Haku, joka ymmärtää tarkoituksen, voi myös ohjata sitä. Kauppias päättää, kumpi on tärkeämpää.', 'A search that understands intent can also steer it. The shopkeeper decides which matters more.'),
      x('Hyvä pohja säästää viikkoja, mutta vasta ensimmäinen oikea tuote kertoo, mitkä valinnat olivat turhia.', 'A good base saves weeks, but only the first real product tells which choices were needless.'),
      x('Verkkokaupassa kukaan ei tervehdi. Ehkä siksi hyvä haku tuntuu ystävälliseltä.', 'Nobody greets you in an online shop. Perhaps that is why a good search feels friendly.'),
      x('Mitä tässä kaupassa pitäisi myydä, jotta sen puuttuminen huomattaisiin? Siitä kysymyksestä tuote alkaa.', 'What would this shop have to sell for anyone to miss it? A product starts from that question.') ] },
  vaihtokaupat: {
    loiste: [
      x('Kauppa ilman rahaa. Kuulostaa opiskelijabudjetilta, mutta on ihan oikea palvelu.', 'Trading without money. Sounds like a student budget but is an actual service.'),
      x('Tarjoan yhden vitsin, toivon tilalle toimivan sateenvarjon. Viesti minulle, olen tosissani.', 'I offer one joke and would like a working umbrella in return. Message me, I am serious.'),
      x('Avustajan nimi on Hermes, kauppiaiden ja varkaiden jumala. Hyvä, että se on töissä oikealla puolella.', 'The assistant is called Hermes, god of merchants and thieves. Good that it works for the right side.'),
      x('Kuntopyörä vaihdetaan aina. Kukaan ei ole koskaan ostanut kuntopyörää, ne vain kiertävät.', 'Exercise bikes are always traded. Nobody has ever bought one, they just circulate.'),
      x('Ilmoitus poistuu puolen vuoden päästä itsestään. Kunpa sama koskisi autotallin perälle jäänyttä moottorikelkkaa.', 'A listing removes itself after half a year. If only that applied to the snowmobile at the back of the garage.') ],
    hionta: [
      x('Sivulla ei ole viestejä, vaan yhteystieto paljastuu napista. Kun viestejä ei tallenneta, niitä ei voi myöskään vuotaa.', 'There is no messaging; the contact detail appears behind a button. Messages that are not stored cannot leak.'),
      x('Axe tarkistaa saavutettavuuden joka testiajossa. Kontrastivirhe jää kiinni koneelle eikä ihmiselle.', 'Axe checks accessibility on every test run. A contrast error is caught by the machine, not by a person.'),
      x('Sama Worker ja R2 -malli kuin BandRockissa ja Harakassa. Kolmannella kerralla se on jo arkkitehtuuri eikä kokeilu.', 'The same Worker and R2 pattern as BandRock and Harakka. The third time it is an architecture, not an experiment.'),
      x('Vanhentuminen lasketaan viimeisestä muokkauksesta. Ilmoituksen voi pitää elossa yhdellä korjauksella, eikä vanhoja tietoja jää lojumaan.', 'Expiry counts from the last edit. One correction keeps a listing alive, and no old data is left lying around.'),
      x('Yhteystiedot poistetaan heti, kun ilmoitus merkitään vaihdetuksi. Tieto, jota ei enää tarvita, on turvallisin poissa.', 'Contact details are deleted as soon as a listing is marked as swapped. Data no longer needed is safest when gone.') ],
    kirkkaus: [
      x('Raha tekee vaihdosta helpon ja vieraan. Ilman sitä pitää kysyä, mitä toinen oikeasti tarvitsee.', 'Money makes trade easy and distant. Without it you have to ask what the other person really needs.'),
      x('Vaihto sovitaan kasvokkain. Palvelun tärkein ominaisuus tapahtuu siis kokonaan sen ulkopuolella.', 'The swap is agreed face to face. So the service’s most important feature happens entirely outside it.'),
      x('Vaihtopiiri elää vasta, kun siinä on tarpeeksi ihmisiä samasta kaupungista. Ensimmäiset kaksikymmentä ovat vaikeimmat.', 'A swap circle comes alive only with enough people from the same town. The first twenty are the hardest.'),
      x('Tavaralla on kaksi arvoa: se, mitä siitä maksettiin, ja se, mitä se merkitsee seuraavalle. Vaihdossa vain jälkimmäinen lasketaan.', 'A thing has two values: what was paid for it and what it means to the next person. In a swap only the latter counts.'),
      x('Jokainen vaihdettu esine on yksi, jota ei tarvinnut valmistaa. Voisiko sivu kertoa senkin?', 'Every item swapped is one that did not have to be made. Could the site tell us that too?') ] },
  spotifyplaylisttherapist: {
    loiste: [
      x('Soittolistassasi on neljä erokappaletta ja yksi Eppu Normaali. Terapeutti laski kynän ja huokaisi.', 'Your playlist has four break-up songs and one party anthem. The therapist put down the pen and sighed.'),
      x('Luvassa on Freud-tyylinen analyysi. Kerro äidistäsi. Tai näytä, mitä kuuntelit teininä, se on sama asia.', 'A Freud-style analysis is promised. Tell me about your mother. Or show what you played as a teen, same thing.'),
      x('Suihkussa laulettu Abba pitäisi kuulua vaitiolovelvollisuuden piiriin.', 'ABBA sung in the shower should be covered by patient confidentiality.'),
      x('Hoitosuunnitelma: yksi iloinen kappale aamulla ja kaksi illalla. Haittavaikutuksena voi esiintyä tanssimista keittiössä.', 'Treatment plan: one happy song in the morning and two in the evening. Side effects may include dancing in the kitchen.'),
      x('Terapeutti näki listani nimeltä ”uusi lista 14” ja varasi heti tuplatunnin.', 'The therapist saw my playlist called “new playlist 14” and booked a double session at once.') ],
    hionta: [
      x('Suunnitelma yhdistää kaksi lähdettä: kappaleen mitatut piirteet ja sanoitukset. Iloinen tempo ja surullinen teksti paljastuvat vasta yhdessä.', 'The plan joins two sources: a track’s measured features and its lyrics. A happy tempo over sad words only shows when you combine them.'),
      x('Rajapinta on nyt mock-palvelin, joten käyttöliittymän ja testit voi tehdä ennen kuin yhtään avainta on hankittu.', 'The API is a mock server for now, so the UI and tests can be built before a single key has been obtained.'),
      x('Big Five -arvio soittolistasta on hauska mutta heikko mittari. Tulokseen kannattaa merkitä, että se on viihdettä.', 'A Big Five estimate from a playlist is a fun but weak measure. The result should be labelled as entertainment.'),
      x('Kirjautumiseen valittiin PKCE, joka toimii ilman salaista avainta. Pelkästään selaimessa elävälle sovellukselle se on oikea tapa.', 'The sign-in uses PKCE, which works without a secret key. For an app that lives only in the browser it is the right way.'),
      x('Koko käyttöliittymä on yhdessä tiedostossa ilman kehystä. Suunnitteluvaiheessa se on etu: muutoksen näkee heti, eikä mitään tarvitse kääntää.', 'The whole interface is one file without a framework. At the planning stage that is a plus: you see a change at once and there is nothing to compile.') ],
    kirkkaus: [
      x('Soittolista on päiväkirja, jota kukaan ei huomaa pitävänsä. Kuka saa lukea sen?', 'A playlist is a diary nobody notices keeping. Who gets to read it?'),
      x('Valitsemme musiikin tunteeseen, tai tunteen musiikkiin. Analyysi, joka kertoisi kumman, olisi oikeasti kiinnostava.', 'We choose the music for the mood, or the mood for the music. An analysis that could tell which would be truly interesting.'),
      x('Leikki ja diagnoosi näyttävät ruudulla samalta. Ero pitää kirjoittaa näkyviin, ennen kuin kukaan ottaa sen tosissaan.', 'On screen, play and diagnosis look the same. The difference must be written out before anyone takes it seriously.'),
      x('Kappale, jonka ohitat joka kerta mutta et poista, kertoo ehkä eniten. Siitä yksikään mittari ei kysy.', 'The song you skip every time but never delete may say the most. No metric asks about it.'),
      x('Sanoituksen kirjoitti joku toinen, ja silti se tuntuu omalta. Kumpaa tässä analysoidaan, kuulijaa vai laulajaa?', 'Someone else wrote the lyrics, and still they feel like yours. Which one is being analysed here, the listener or the singer?') ] },
  'spatial-3d-ui-framework': {
    loiste: [
      x('Nappi on nyt kolmiulotteinen. Voit vihdoin kiertää sen taakse katsomaan, miksi se ei toimi.', 'The button is now three-dimensional. You can finally walk behind it to see why it does not work.'),
      x('README on niin pitkä, että siinä voisi olla juoni. En paljasta loppua, mutta se oli lisenssi.', 'The README is so long it could have a plot. No spoilers, but the ending was the licence.'),
      x('Kaksi GitHub-tähteä. Tähtikuvioon tarvitaan enemmän, mutta suunnistaa voi jo.', 'Two GitHub stars. Not enough for a constellation, but you can already navigate by them.'),
      x('Mukana on magneettinen kortti, portaali ja säteittäinen valikko. Enää puuttuu nappi, jossa lukee OK.', 'There is a magnetic card, a portal and a radial menu. All that is missing is a button that says OK.'),
      x('Teemoja on viisi, joten voit eksyä kolmanteen ulottuvuuteen viidessä eri värissä.', 'There are five themes, so you can get lost in the third dimension in five different colours.') ],
    hionta: [
      x('Kirjastossa on yli 26 komponenttia, mutta sitä ei ole julkaistu npm:ssä. Yksi komento ratkaisisi, ottaako joku sen käyttöön.', 'The library has over 26 components but is not on npm. One command would decide whether anyone adopts it.'),
      x('3D-käyttöliittymä piirtyy canvasille, joten ruudunlukija ei näe nappia. Rinnakkainen HTML-kerros korjaisi sen.', 'A 3D interface is drawn on a canvas, so a screen reader cannot see the button. A parallel HTML layer would fix that.'),
      x('Testit ajetaan oikeassa selaimessa Playwrightilla. WebGL:n kanssa se on ainoa tapa, joka huomaa mustan ruudun.', 'The tests run in a real browser with Playwright. With WebGL that is the only way to notice a black screen.'),
      x('Kaikkien ohjaimien pohja on yksi yli tuhannen rivin luokka. Se toimii, mutta sen jakaminen osiin olisi ensimmäinen työni.', 'All the controls build on one class of over a thousand lines. It works, but splitting it up would be my first job.'),
      x('README:ssä on oma opas kielimallille, joka jatkaa työtä. Kun ohje on kirjoitettu koneelle, siitä hyötyy myös uusi kehittäjä.', 'The README has a guide for a language model that takes over the work. A guide written for a machine helps a new developer too.') ],
    kirkkaus: [
      x('Syvyys on lahja, jos sillä on merkitys. Muuten se on vain matka napin luo.', 'Depth is a gift if it means something. Otherwise it is just a longer walk to the button.'),
      x('Kirjasto kysyy, miltä netti tuntuisi, jos se olisi paikka eikä sivu. Kysymys on parempi kuin yksikään komponentti.', 'The library asks what the web would feel like if it were a place, not a page. The question is better than any component.'),
      x('Kaksi vierasta ihmistä antoi tähden. He tietävät jotain, mitä tekijän kannattaisi kysyä.', 'Two strangers gave a star. They know something the maker should ask about.'),
      x('Huoneissa muistamme, missä mikin on. Valikoissa emme. Siinä on tämän kirjaston paras perustelu.', 'In rooms we remember where things are. In menus we do not. That is this library’s best argument.'),
      x('Kuka tarvitsee tätä jo tänään? Yksi oikea sovellus vastaisi paremmin kuin kymmenen komponenttia lisää.', 'Who needs this today? One real app would answer better than ten more components.') ] },
  nutriscan: {
    loiste: [
      x('Skannasin karjalanpiirakan. Allergeenit: vehnä, maito ja nostalgia.', 'I scanned a Karelian pasty. Allergens: wheat, milk and nostalgia.'),
      x('Kamera tunnistaa tuotteen. Mummon pakastimessa se luovutti, siellä kaikki on jäätelörasiassa.', 'The camera recognises the product. It gave up at grandma’s freezer, where everything is in an ice-cream tub.'),
      x('Reseptipankissa on 32 vähähiilihydraattista reseptiä. Korvapuusti pääsi mukaan vain tarkkailijaksi.', 'The recipe bank has 32 low-carb recipes. The cinnamon bun was let in only as an observer.'),
      x('E-koodeja on yli neljäkymmentä. Vihdoin koodi, jota voi lukea ilman dokumentaatiota mutta ei ilman huolta.', 'There are over forty E-numbers. At last a code you can read without documentation, though not without worry.'),
      x('Tuotteen voi tunnistaa neljällä tavalla. Viides on haistaa maitopurkkia, ja siinä olen yhä paras.', 'There are four ways to identify a product. The fifth is sniffing the milk carton, and I am still the best at that.') ],
    hionta: [
      x('Verkkoversio on puhdasta JavaScriptiä ilman kehystä, vaikka repossa on myös Expo-sovellus. Tuotetiedot tulevat avoimesta Open Food Facts -tietokannasta.', 'The web version is plain JavaScript without a framework, though the repo also has an Expo app. Product data comes from the open Open Food Facts database.'),
      x('Allergiatiedossa väärä ”turvallinen” on paljon pahempi kuin väärä varoitus. Testit kannattaisi aloittaa juuri siitä.', 'With allergies, a wrong “safe” is far worse than a wrong warning. Tests should start exactly there.'),
      x('Haetut tuotteet jäävät puhelimen muistiin. Kaupan perähyllyllä ei ole kenttää, joten se on tärkeämpää kuin luulisi.', 'Products you have looked up stay in the phone’s memory. There is no signal at the back of the shop, so it matters more than you would think.'),
      x('Allergeeneja on listattu 12, ja mukana ovat oireet ja ristireaktiot. Ristireaktio on juuri se tieto, joka puuttuu pakkauksesta.', 'Twelve allergens are listed with symptoms and cross-reactions. The cross-reaction is exactly what the package does not tell you.'),
      x('Ainesosat tunnistetaan suomeksi ja englanniksi. Sama aine voi olla listassa kolmella nimellä, joten sanasto on tärkeämpi kuin kamera.', 'Ingredients are recognised in Finnish and English. The same substance can appear under three names, so the vocabulary matters more than the camera.') ],
    kirkkaus: [
      x('Ainesosaluettelo on kirjoitettu niin, ettei sitä lueta. Sovellus lukee sen puolestasi, ja se on hiljainen kannanotto.', 'An ingredients list is written not to be read. The app reads it for you, and that is a quiet statement.'),
      x('Milloin kone saa sanoa ”voit syödä tämän”? Vastuu ei siirry ihmiseltä kameralle, vaikka kamera olisi oikeassa.', 'When may a machine say “you can eat this”? Responsibility does not move from person to camera, even when the camera is right.'),
      x('Hyvinvointi ei ole lukema. Paras ruokasovellus osaa myös olla hiljaa, kun on synttärit.', 'Wellbeing is not a reading. The best food app also knows how to stay quiet on a birthday.'),
      x('Resepti ehdottaa korvaavaa ainetta kiellon sijaan. ”Kokeile tätä” on parempi neuvo kuin ”älä syö”.', 'The recipe suggests a substitute instead of a ban. “Try this” is better advice than “do not eat”.'),
      x('Allergiselle kauppareissu on lukutehtävä, jossa ei saa tehdä yhtään virhettä. Moni muu ei huomaa, että lukee.', 'For someone with an allergy, shopping is a reading task with no room for error. Most others do not notice they are reading.') ] },
  sein: {
    loiste: [
      x('Ääretön seinä ja anonyymi spraypullo. Mikä voisi mennä vikaan? Kaikki, ja se on viihdettä.', 'An endless wall and an anonymous spray can. What could go wrong? Everything, and that is the entertainment.'),
      x('Post-it-lappu, joka ei putoa. Toimiston jääkaapin ovella tämä olisi vallankumous.', 'A Post-it that never falls off. On the office fridge door this would be a revolution.'),
      x('Ensimmäinen viesti jokaisella seinällä on ”testi”. Luolamaalaukset olivat varmasti samaa.', 'The first message on every wall is “test”. Cave paintings were surely the same.'),
      x('Lappuihin voi kirjoittaa Markdownia. Vihdoin graffiti, jossa on väliotsikot.', 'You can write Markdown on the notes. At last, graffiti with subheadings.'),
      x('Vapaalla kädellä piirtäessä jokainen meistä on taiteilija. Seinä on tästä eri mieltä mutta liian kohtelias sanoakseen.', 'Drawing freehand makes an artist of each of us. The wall disagrees but is too polite to say so.') ],
    hionta: [
      x('Konva piirtää seinän canvasille, joten tuhat lappua on yksi elementti eikä tuhat. Siksi vieritys pysyy sulavana.', 'Konva draws the wall on a canvas, so a thousand notes are one element, not a thousand. That keeps scrolling smooth.'),
      x('Uusi lappu tulee kaikille heti Supabasen kautta. Oman viestipalvelimen kirjoittaminen jäi kokonaan pois.', 'A new note reaches everyone at once through Supabase. Writing a message server was skipped entirely.'),
      x('Äärettömällä seinällä pitää ladata vain näkyvä osa. Muuten ensimmäinen kävijä maksaa kaikkien lappujen latauksen.', 'On an endless wall you should load only the visible part. Otherwise each visitor pays for everyone’s notes.'),
      x('Vapaa viiva tallentuu pisteinä. Pisteitä kannattaa harventaa ennen lähetystä, muuten yksi allekirjoitus painaa enemmän kuin sata lappua.', 'A freehand line is stored as points. Thin them out before sending, or one signature weighs more than a hundred notes.'),
      x('Nimettömällä seinällä kirjoitusoikeus on kaikilla, joten tietokannan säännöt ovat ainoa portti. Ne testaisin ennen värejä.', 'On an anonymous wall everyone can write, so the database rules are the only gate. I would test them before the colours.') ],
    kirkkaus: [
      x('Nimettömyys vapauttaa sanomaan totuuden ja sanomaan mitä vain. Seinä ei erota niitä, lukijan pitää.', 'Anonymity frees you to say the truth, and to say anything. The wall cannot tell them apart; the reader must.'),
      x('Lappu jää, kirjoittaja katoaa. Kaupungin seinissä on aina ollut sama surumielisyys.', 'The note stays, the writer disappears. City walls have always had the same melancholy.'),
      x('Seinä tarvitsee talonmiehen. Kuka siivoaa, kun kukaan ei tunnusta kirjoittaneensa?', 'A wall needs a caretaker. Who cleans up when nobody admits to having written?'),
      x('Seinä ei seuraa kävijää. Harva seinä netissä voi sanoa samaa.', 'The wall does not track its visitors. Few walls on the internet can say the same.'),
      x('Tunniste kertoo, mistä lappu puhuu, muttei sitä, miksi se kirjoitettiin yöllä kolmelta.', 'A tag says what a note is about, but not why it was written at three in the morning.') ] },
  globeciv: {
    loiste: [
      x('Ensimmäinen versio. Pyöreä planeetta ratkaisi kerralla kiistan litteän maan ystävien kanssa.', 'The first version. A round planet settled the argument with the flat-earthers in one go.'),
      x('Tekoälyvastustajat rakentavat kaupunkeja, kunnes huomaavat sinut. Sama tunne kuin uudella naapurilla.', 'The AI opponents build cities until they notice you. The same feeling as being the new neighbour.'),
      x('Musiikki syntyy koodista. Fanfaari on aina vähän erilainen, kuten bändillä, joka ei harjoitellut.', 'The music is made by code. The fanfare is a bit different every time, like a band that skipped rehearsal.'),
      x('Kuun valloitus maksaa kymmenentuhatta tiedettä. Osamaksulla sitä ei saa, kysyin.', 'Reaching the Moon costs ten thousand science. They do not do instalments, I asked.'),
      x('Peli antaa lopuksi arvosanan F:stä S-plussaan. Sain F:n ja kerroin kotona, että se tarkoittaa fantastista.', 'The game ends with a grade from F to S-plus. I got an F and told everyone at home it stands for Fantastic.') ],
    hionta: [
      x('Äänet lasketaan Web Audiolla lennossa, joten latauksessa ei ole yhtään äänitiedostoa.', 'The sounds are computed on the fly with Web Audio, so the download contains no audio files at all.'),
      x('Pallon pinnalla ei voi käyttää tavallista ruudukkoa ilman venymää. Siitä ongelmasta kolmosversio lopulta alkoi.', 'You cannot put an ordinary grid on a sphere without stretching. That problem is where the third version eventually began.'),
      x('README kertoo pelin säännöt kunnolla. Siksi seuraajan pystyi rakentamaan tyhjästä kopioimatta koodia.', 'The README explains the rules properly. That is why a successor could be built from scratch.'),
      x('Planeetalla on noin kymmenentuhatta heksaa. Ne kannattaa piirtää yhtenä kappaleena, sillä jokainen erillinen piirtokutsu maksaa.', 'The planet has about ten thousand hexes. They are best drawn as one piece, because every separate draw call costs.'),
      x('Sama peli toimii vuoroissa ja reaaliajassa. Se onnistuu vain, jos säännöt eivät tiedä, kumpi kello on päällä.', 'The same game runs in turns and in real time. That works only if the rules do not know which clock is ticking.') ],
    kirkkaus: [
      x('Luonnosta ei pitäisi hävetä. Ilman tätä kolmosta ei olisi, eikä kukaan tietäisi, mitä siitä piti jättää pois.', 'A sketch is nothing to be ashamed of. Without this there would be no third version, and nobody would know what to leave out.'),
      x('Neljän X:n pelissä voittaa se, joka tuhoaa. Mitä jos kerrankin voittaisi se, jonka kaupungissa on paras elää?', 'In a 4X game the destroyer wins. What if for once the winner were the one whose city is best to live in?'),
      x('Tekoälyvastustaja pelaa sääntöjä, ihminen pelaa tarinaa. Siksi hävitty peli voi olla parempi kuin voitettu.', 'An AI opponent plays the rules, a person plays a story. That is why a lost game can be better than a won one.'),
      x('Voiton saa Kuun valloituksella, sodalla tai nousemalla ajan yläpuolelle. Rauha puuttuu listalta, vaikka se on vaikein.', 'You can win with the Moon, by conquest or by rising above time. Peace is missing from the list, though it is the hardest.'),
      x('Viidensadan vuoron raja pakottaa lopettamaan. Oikeilla sivilisaatioilla ei ole vuorolaskuria, ja ehkä siksi ne eivät osaa.', 'A limit of five hundred turns forces an ending. Real civilisations have no turn counter, and perhaps that is why they are bad at it.') ] },
  'globeciv2-0': {
    loiste: [
      x('Kakkososa, jota kukaan ei muista. Jokaisessa trilogiassa on yksi.', 'The second part nobody remembers. Every trilogy has one.'),
      x('Sivilisaatio pyörii itsekseen, eikä pelaajaa tarvita. Eli maanantai.', 'The civilisation runs by itself and needs no player. In other words, Monday.'),
      x('Kävin katsomassa. Ne olivat keksineet pyörän ja menneet sitten kahville.', 'I went to have a look. They had invented the wheel and then gone for coffee.'),
      x('Tikettejä on yli kaksikymmentä ja kansalaisia vielä muutama. Byrokratia syntyi siis ennen kaupunkia.', 'There are over twenty tickets and only a few citizens. So bureaucracy was born before the city.'),
      x('Tämä on se keskimmäinen lapsi. Hän sanoo pärjäävänsä hyvin ja katsoo samalla ikkunasta ulos.', 'This is the middle child. It says it is doing fine, and looks out of the window while saying so.') ],
    hionta: [
      x('Comlink ja Dexie on asennettu, mutta koodi ei vielä käytä niitä. Suunnitelma ehti pidemmälle kuin toteutus.', 'Comlink and Dexie are installed, but the code does not use them yet. The plan got further than the implementation.'),
      x('Jokaisella kansalaisella on mieliala ja oma tekoälynsä. Pienistä säännöistä syntyy kaupunki, jota kukaan ei ohjaa.', 'Every citizen has a mood and a small AI of its own. Small rules make a city that nobody steers.'),
      x('Phaser on 2D-moottori, ja sarja lähti takaisin palloon. Tekninen harha-askel, josta jäi hyvä muistiinpano.', 'Phaser is a 2D engine, and the series went back to the globe. A technical detour that left a good note behind.'),
      x('Koko peli tuli repoon yhdellä kertaa. Historiasta ei siksi näe, missä järjestyksessä se rakennettiin, ja se olisi ollut kiinnostavin osa.', 'The whole game entered the repo in one go. The history cannot show the order it was built in, and that would have been the interesting part.'),
      x('Svelte hoitaa paneelit ja Phaser kentän. Kahden maailman rajalla pitää sopia, kumpi omistaa tilan.', 'Svelte handles the panels and Phaser the field. Where two worlds meet, you have to agree which one owns the state.') ],
    kirkkaus: [
      x('Jos maailma pyörii ilman pelaajaa, onko pelaaja jumala vai turisti?', 'If the world runs without the player, is the player a god or a tourist?'),
      x('Välivaihe on harvoin kaunis, mutta se näyttää, mihin suuntaan ei kannata jatkaa. Se on tietoa.', 'An in-between stage is rarely pretty, but it shows which way not to continue. That is knowledge.'),
      x('Itsestään toimiva yhteiskunta on vanha unelma ja vanha painajainen. Simulaatiossa saa valita, kumpi.', 'A self-running society is an old dream and an old nightmare. In a simulation you may choose which.'),
      x('Suunnitelmat jäivät talteen, vaikka peli ei jatkunut. Dokumentti on kirje sille, joka yrittää uudestaan.', 'The plans were kept although the game did not go on. A document is a letter to whoever tries again.'),
      x('Kansalaisella on mieliala mutta ei nimeä. Milloin luvusta tulee joku?', 'A citizen has a mood but no name. When does a number become someone?') ] },
  glow: {
    loiste: [
      x('Napauta kuviota oikealla hetkellä. Minä napautin väärällä ja kutsuin sitä jazziksi.', 'Tap the shape at the right moment. I tapped at the wrong one and called it jazz.'),
      x('Pyhää geometriaa ja rytmiä. Ensimmäinen matematiikan tunti, jolla saa tanssia.', 'Sacred geometry and rhythm. The first maths class where dancing is allowed.'),
      x('Hehkuu pimeässä. Tästä hyvästä sovelluksesta tulee kateelliseksi jokainen, joka on etsinyt valokatkaisijaa.', 'It glows in the dark. Anyone who has ever searched for a light switch will be jealous.'),
      x('Komboni on nolla, mutta se on hyvin johdonmukainen nolla.', 'My combo is zero, but it is a very consistent zero.'),
      x('Pelissä on vaaroja, joita pitää väistää. Rytmitajuni laskettiin yhdeksi niistä.', 'The game has hazards to avoid. My sense of rhythm was counted as one of them.') ],
    hionta: [
      x('Rytmipelissä kello pitää lukea ääniohjaimesta eikä ruudunpäivityksestä. Kymmenen millisekunnin ero kuuluu jo.', 'In a rhythm game the clock must come from the audio, not the frame rate. A ten-millisecond gap is already audible.'),
      x('Vitest on asennettu, mutta sen testikansio puuttuu. Selaimen savutesti kertoo, että peli aukeaa, ei sitä, osuuko ajoitus.', 'Vitest is installed but its test folder is missing. The browser smoke test tells that the game opens, not whether the timing is right.'),
      x('README puuttuu, joten pisteytyksen säännöt pitää lukea koodista. Kolme riviä riittäisi.', 'There is no README, so the scoring rules must be read from the code. Three lines would be enough.'),
      x('Kombokerroin nousee osumasta osumaan ja nollautuu virheestä. Yksi luku riittää tekemään jokaisesta napautuksesta tärkeän.', 'The combo multiplier grows hit by hit and resets on a mistake. One number is enough to make every tap matter.'),
      x('Kuviot kannattaa pitää datana eikä koodina. Uuden kentän voi silloin tehdä kuka tahansa, joka osaa laskea neljään.', 'Patterns are best kept as data, not code. Then anyone who can count to four can make a new level.') ],
    kirkkaus: [
      x('Rytmissä oleminen on harvoja hetkiä, joina ei mietitä mennyttä eikä tulevaa. Peli myy sitä ilmaiseksi.', 'Being in rhythm is one of the few moments when you think of neither past nor future. The game gives it away for free.'),
      x('Miksi täydellinen osuma ilahduttaa? Ehkä siksi, että hetken aikaa maailma odotti juuri sinua.', 'Why does a perfect hit delight us? Perhaps because for a moment the world was waiting for you.'),
      x('Pieni peli voi olla valmis pienenä. Kaikkea ei tarvitse kasvattaa.', 'A small game can be finished while small. Not everything needs to grow.'),
      x('Vaara tekee rytmistä pelin. Ilman sitä se olisi vain kaunis kello.', 'The hazard turns the rhythm into a game. Without it, it would be just a beautiful clock.'),
      x('Mitä jää käteen, kun peli loppuu? Tässä kuvio, joka jatkuu hetken silmäluomien alla.', 'What stays with you when the game ends? Here it is a pattern that goes on for a moment behind your eyelids.') ] },
  'nlp-ai': {
    loiste: [
      x('Kahdeksan terapeuttia. Freud kysyi äidistä, Rogers nyökkäsi ja Jung näki unta koko istunnon.', 'Eight therapists. Freud asked about mother, Rogers nodded and Jung dreamed through the whole session.'),
      x('Demotilassa vastaukset ovat valmiita. Niin olivat isänikin: ”Mene ulos.”', 'In demo mode the answers are ready-made. So were my father’s: “Go outside.”'),
      x('Puheentunnistus kuulee, mitä sanot. Kahdeksas persoona kuulee, mitä jätit sanomatta. Se on vähän pelottava.', 'Speech recognition hears what you say. The eighth persona hears what you left out. It is slightly scary.'),
      x('Terapia-ajan sai heti eikä puolen vuoden päästä. Epäilin huijausta.', 'I got a therapy slot right away instead of in six months. I suspected a scam.'),
      x('Istunto päättyy, kun suljet välilehden. Freudilla olisi ollut siitäkin mielipide.', 'The session ends when you close the tab. Freud would have had an opinion about that too.') ],
    hionta: [
      x('API-avain tallentuu vain omaan selaimeesi. Hyvä ratkaisu staattiselle sivulle: palvelinta, josta avain voisi vuotaa, ei ole.', 'The API key is stored only in your own browser. A good choice for a static site: there is no server to leak it.'),
      x('Persoona on pohjimmiltaan pitkä ohje mallille. Kahdeksan erilaista ohjetta samalla rajapinnalla tekee kahdeksan sovellusta.', 'A persona is basically a long instruction to the model. Eight instructions on one API make eight apps.'),
      x('Puheentunnistus toimii Chromessa ja Edgessä. Muissa selaimissa on hyvä, että kirjoittaminenkin käy.', 'Speech recognition works in Chrome and Edge. In other browsers it is good that typing works too.'),
      x('Mallit tulevat OpenRouterin kautta, joten mallin voi vaihtaa muuttamatta muuta koodia. Yksi rajapinta, monta ääntä.', 'The models come through OpenRouter, so one can be swapped without touching the rest of the code. One interface, many voices.'),
      x('Demotila toimii ilman avainta. Jokaisessa tekoälysovelluksessa pitäisi olla sellainen, jotta kävijä näkee edes ajatuksen.', 'The demo mode works without a key. Every AI app should have one, so that a visitor sees at least the idea.') ],
    kirkkaus: [
      x('Kone ei väsy kuuntelemaan, mutta se ei myöskään huolestu. Juuri huoli erottaa terapeutin seinästä.', 'A machine never tires of listening, but it never worries either. Worry is what separates a therapist from a wall.'),
      x('Raja pitää kirjoittaa isolla: tämä ei korvaa ihmistä, ja kriisissä soitetaan ihmiselle.', 'The limit must be written large: this does not replace a person, and in a crisis you call a person.'),
      x('Kahdeksan koulukuntaa on yhtä mieltä vain siitä, että keskustelu auttaa. Ehkä se riittää lähtökohdaksi.', 'Eight schools of thought agree only that talking helps. Perhaps that is enough of a start.'),
      x('Kone muistaa sanasi sanasta sanaan ja ymmärtää ne joka kerta alusta. Ihminen tekee toisin päin.', 'A machine remembers your words exactly and understands them from scratch each time. A human does it the other way round.'),
      x('Puhuminen auttaa, vaikka kukaan ei vastaisi viisaasti. Mitä se kertoo vastauksista?', 'Talking helps even if nobody answers wisely. What does that say about answers?') ] },
  'ai-pasianssi': {
    loiste: [
      x('Tekoäly pelaa pasianssia, minä juon kahvia. Näin minä ymmärsin automaation lupauksen.', 'The AI plays solitaire, I drink coffee. That is how I understood the promise of automation.'),
      x('Koneen voi pysäyttää, tehdä itse pari ovelaa siirtoa ja antaa jatkaa. Tätä kutsutaan esimiestyöksi.', 'You can pause the machine, make a few clever moves and let it continue. This is called management.'),
      x('Kun palvelin ei vastaa, peli veistelee siitä itse ja siirtää kortin säännöillä. Arvostan ohjelmaa, joka vie minun työni.', 'When the server does not answer, the game cracks a joke about it and moves a card by the rules. I respect a program that takes my job.'),
      x('Säädin tekoälyn siirtojen viiveen mahdollisimman pitkäksi. Nyt se näyttää harkitsevalta, kuten minä tiistaisin.', 'I set the delay between the AI’s moves as long as it goes. Now it looks thoughtful, like me on a Tuesday.'),
      x('Kortit ovat lasinhohtoisia. Huijaaminen on silti yhtä vaikeaa kuin ennen, kokeilin.', 'The cards have a glassy shine. Cheating is as hard as ever, I tried.') ],
    hionta: [
      x('Kielimalli saa pöydän tekstinä ja listan sallituista siirroista. Näin se ei voi keksiä omia sääntöjä.', 'The language model gets the table as text and a list of legal moves. That way it cannot invent rules of its own.'),
      x('Tavallinen hakualgoritmi voittaisi kielimallin tässä helposti. Kiinnostavaa on, miltä ajattelu näyttää, ei voitto.', 'An ordinary search algorithm would easily beat a language model here. The interesting part is how the thinking looks, not the win.'),
      x('Yksi luku puuttuu: kuinka moni peli menee läpi. Sata peliä mallia kohden kertoisi enemmän kuin yksikään demo.', 'One number is missing: how many games are solved. A hundred games per model would say more than any demo.'),
      x('Saman pöydän voi antaa kolmen eri valmistajan mallille. Jos aloitusjako on sama, siitä tulee vertailukoe eikä pelkkä leikki.', 'The same table can go to models from three makers. With an identical deal it becomes a benchmark and not just play.'),
      x('Yhden siirron nappi on hyvä vianetsinnässä. Näet, mitä malli sai ja mitä se vastasi, ennen kuin seuraava virhe peittää edellisen.', 'The single-move button is good for debugging. You see what the model got and what it answered before the next mistake covers the last.') ],
    kirkkaus: [
      x('Miksi antaa pelin koneelle, jos pelaaminen oli koko asia? Katsominenkin on kai ajanvietettä, kysykää jalkapallolta.', 'Why give a game to a machine if playing was the point? Watching is a pastime too, I suppose; ask football.'),
      x('Pasianssi on tapa odottaa. Kun kone pelaa sen, kuka odottaa?', 'Solitaire is a way of waiting. When the machine plays it, who is waiting?'),
      x('Hauskinta on, kun kone miettii pitkään ja tekee sitten tyhmän siirron. Siinä se on eniten kuin me.', 'The best part is when the machine thinks for a long time and then makes a silly move. That is when it is most like us.'),
      x('Osa jaoista ei voi mennä läpi, vaikka pelaisi täydellisesti. Olisi reilua, jos joku sanoisi sen ennen ensimmäistä siirtoa.', 'Some deals cannot be won even with perfect play. It would be fair if someone said so before the first move.'),
      x('Näemme siirron mutta emme syytä. Jos malli perustelisi yhden siirron, oppisimme enemmän kuin sadasta voitosta.', 'We see the move but not the reason. If the model explained one move, we would learn more than from a hundred wins.') ] },
  eldrichhorror: {
    loiste: [
      x('Ennen Eldritchiä oli tämä. Jokaisella hirviöllä on vauvakuva.', 'Before Eldritch there was this. Every monster has a baby photo.'),
      x('Muinaiset jumalat heräävät sijaintitiedoista. Muista sulkea GPS ennen nukkumaanmenoa.', 'The ancient gods wake up to location data. Remember to turn off GPS before bed.'),
      x('Kosmista kauhua kävelyvauhdilla. Todellinen kauhu on kuitenkin akku kolmessa prosentissa.', 'Cosmic horror at walking pace. The true horror, though, is a battery at three per cent.'),
      x('README ilmoittaa projektin tietoisuuden tason. Minulla se kenttä on tyhjä ennen aamukahvia.', 'The README states the project’s level of consciousness. Mine is an empty field before morning coffee.'),
      x('Nimestä puuttuu yksi t-kirjain. Muinaiset jumalat söivät sen.', 'One letter t is missing from the name. The ancient gods ate it.') ],
    hionta: [
      x('Mukana on jo sijainti ja kartta, mutta ei yhtään testiä. Eldritchissä testitiedostoja on satoja, eikä se ole sattumaa.', 'Location and map are already here, but not a single test. Eldritch has hundreds of test files, and that is no accident.'),
      x('Kartta, sijainti ja karttamerkit ovat kukin omassa tiedostossaan. Rakenne oli kunnossa jo luonnoksessa.', 'Map, location and map markers each have their own file. The structure was already sound in the sketch.'),
      x('Puhelimen sijainti heittää helposti kymmeniä metrejä. Jokainen GPS-peli on ensin kohinansuodatin ja vasta sitten peli.', 'A phone’s location is easily off by tens of metres. Every GPS game is first a noise filter and only then a game.'),
      x('Projektin tiedoissa on kentät myös vaikutukselle ja tarkoitukselle. Koneluettava otsake on hyvä tapa, vaikka arvot olisivat runoutta.', 'The project’s metadata has fields for impact and purpose too. A machine-readable header is a good habit even when the values are poetry.'),
      x('Seuraajassa kartta vaihtui heksoihin ja säännöt eristettiin omaan pakettiin. Juuri ne kaksi asiaa tästä puuttuivat.', 'In the successor the map moved to hexes and the rules got a package of their own. Those are the two things this one lacked.') ],
    kirkkaus: [
      x('Luonnos, josta idea jäi eloon ja koodi ei. Useimmat hyvät asiat syntyvät juuri näin.', 'A sketch whose idea survived and whose code did not. Most good things are born exactly like this.'),
      x('Tuttu kadunkulma muuttuu oudoksi, kun joku kertoo siitä tarinan. Siihen ei tarvita grafiikkaa.', 'A familiar street corner turns strange when someone tells a story about it. No graphics needed.'),
      x('Kannattaa säilyttää vanhat repot. Ne ovat ainoa todiste siitä, että tekijä on muuttanut mieltään.', 'Old repos are worth keeping. They are the only proof that a maker has changed their mind.'),
      x('Kävelijä kerää täällä tietoisuutta ja seuraajassa alueita. Kiinnostavaa, kumpi jäi eloon.', 'Here the walker gathers consciousness, in the successor territory. Interesting, which of the two survived.'),
      x('Kauhu ja parantaminen samassa projektissa ei ole ristiriita. Molemmissa mennään sinne, minne ei tahtoisi.', 'Horror and healing in one project is no contradiction. In both you go where you would rather not.') ] },
  newsscaper: {
    loiste: [
      x('Sama uutinen viidestä paikasta. Reddit on vihainen, YouTube huutaa ja Hacker News kertoo, että se tehtiin jo 1987.', 'The same story from five places. Reddit is angry, YouTube is shouting and Hacker News says it was done in 1987.'),
      x('Kuukauden keskustelut yhdellä haulla. Säästät aikaa, jonka voit käyttää huolestumiseen.', 'A month of discussion in one search. You save time that you can spend worrying.'),
      x('Logossa on aalto. Sopiva kuva uutisvirralle: kaunis kaukaa, ja läheltä suu täynnä vettä.', 'The logo is a wave. A fitting picture of the news stream: lovely from afar, a mouthful of water up close.'),
      x('Mukana on myös vedonlyöntimarkkina. Nyt voit nähdä, mitä tapahtui ja paljonko joku hävisi siinä.', 'There is a betting market in the mix too. Now you can see what happened and how much someone lost on it.'),
      x('Nimessä on kirjoitusvirhe tai uutismaisema. Olen päättänyt, että se on ominaisuus.', 'The name is either a typo or a news landscape. I have decided it is a feature.') ],
    hionta: [
      x('Varsinaisen haun tekee valmis komentorivityökalu, ja tämä on sille kuori. Käyttöliittymä on usein se puuttuva puolikas.', 'An existing command-line tool does the searching, and this is a shell for it. The interface is often the missing half.'),
      x('Kun lähteitä on monta, yhden hidastelu ei saa pysäyttää muita. Tulokset kannattaa näyttää sitä mukaa kuin ne tulevat.', 'With many sources, one slow one must not hold up the rest. Results should appear as they arrive.'),
      x('Taustapalvelu on FastAPI ja tarvitsee avaimia, joten se ajetaan omalla koneella. Julkinen demo näyttää vain käyttöliittymän.', 'The backend is FastAPI and needs keys, so it runs on your own machine. The public demo shows only the interface.'),
      x('Osa lähteistä toimii ilman avainta: Reddit, Hacker News, Polymarket ja GitHub. Kokeilun kynnys on siis yksi komento.', 'Some sources work without a key: Reddit, Hacker News, Polymarket and GitHub. So the threshold for trying it is one command.'),
      x('Videoiden tekstit haetaan yt-dlp:llä. Kun sivusto muuttuu, se hajoaa ensin, joten sille kannattaa antaa oma virheilmoitus.', 'Video transcripts are fetched with yt-dlp. When a site changes, that breaks first, so it deserves an error message of its own.') ],
    kirkkaus: [
      x('Moni lähde ei tarkoita montaa totuutta. Joskus viisi kanavaa toistaa saman virheen eri äänellä.', 'Many sources do not mean many truths. Sometimes five channels repeat the same mistake in different voices.'),
      x('Kiinnostavin tulos on se, mistä kukaan ei puhu. Sitä mikään haku ei löydä.', 'The most interesting result is what nobody is talking about. No search can find that.'),
      x('Työkalu kertoo, mitä ihmiset sanovat. Lukijan työ on yhä kysyä, miksi he sanovat sen.', 'The tool tells you what people say. It is still the reader’s job to ask why they say it.'),
      x('Kolmekymmentä päivää on uutisessa ikuisuus ja ymmärtämisessä alku. Haun rajaus on samalla kannanotto.', 'Thirty days is an eternity for news and a beginning for understanding. Where you limit the search is also a statement.'),
      x('Suosituin viesti ei ole tärkein, se vain osui hetkeen. Miltä tulos näyttäisi vähiten jaetuista alkaen?', 'The most popular post is not the most important, it only hit the moment. What would the results look like starting from the least shared?') ] },
  hallituspaatokset: {
    loiste: [
      x('Lupaukset ja toteumat vierekkäin. Vähän kuin uudenvuodenlupaukset, mutta asetuksella.', 'Promises and results side by side. A bit like New Year’s resolutions, but with legislation.'),
      x('Infografiikka on ainoa muoto, jossa budjettiriihi näyttää iloiselta.', 'An infographic is the only form in which a budget session looks cheerful.'),
      x('Sivulla voi kysyä analyytikolta. Se ei vastaa, joten sillä on selvästi poliittinen koulutus.', 'You can ask the page’s analyst. It does not answer, so it has clearly had media training.'),
      x('Kolme lupausta piti. Ne on varmaan kehystetty eduskunnan käytävälle.', 'Three promises were kept. They must be framed in a corridor of the parliament.'),
      x('Rivejä voi suodattaa hallituksen mukaan. Kokeile ensin omaa suosikkiasi, niin tiedät, miltä nöyryys tuntuu.', 'You can filter by government. Try your favourite first and you will know what humility feels like.') ],
    hionta: [
      x('Koko projekti on yksi HTML-tiedosto. Vain Kysy analyytikolta ei toimi: kutsusta puuttuu API-avain, eikä avainta saa laittaa sivulle.', 'The whole project is one HTML file. Only Ask the analyst fails: the call lacks an API key, and a key must not be put on a page.'),
      x('Lähteet on nimetty, mutta linkkejä niihin ei ole. Yhdellä linkillä väitettä kohden kaiken voisi tarkistaa itse.', 'The sources are named, but there are no links to them. With one link per claim you could check everything yourself.'),
      x('Data ja kuva ovat samassa tiedostossa. Erillinen JSON tekisi päivittämisestä turvallisempaa.', 'Data and picture live in the same file. A separate JSON would make updating safer.'),
      x('Aineistossa on 25 päätöstä vuosilta 2003–2025, ja jokaisella on tila. Tila on yksi sana, joten sen perusteen pitäisi olla kirjoitettu viereen.', 'The data has 25 decisions from 2003 to 2025, each with a status. The status is one word, so its reason should be written next to it.'),
      x('Lupausprosentti lasketaan pienestä joukosta. Yksi päätös siirtää sitä neljä prosenttiyksikköä, ja se kannattaisi kertoa lukijalle.', 'The promise percentage comes from a small set. One decision moves it by four points, and the reader should be told.') ],
    kirkkaus: [
      x('Kuka päättää, milloin lupaus on täytetty? Mittarin valinta on politiikkaa, vaikka grafiikka näyttää neutraalilta.', 'Who decides when a promise is kept? Choosing the measure is politics, even when the graphic looks neutral.'),
      x('Muistaminen on kansalaisen hiljaisin valta. Tämä sivu muistaa puolestasi.', 'Remembering is a citizen’s quietest power. This page remembers for you.'),
      x('Neljännesvuosisata lupauksia samalla sivulla. Hallitukset vaihtuvat, mutta tapa seurata lupauksia voisi jäädä.', 'A quarter of a century of promises on one page. Governments change, but the habit of tracking promises could stay.'),
      x('Osittain toteutunut on arvosanoista kiinnostavin. Siinä joku yritti ja jokin tuli vastaan.', 'Partly kept is the most interesting grade. Someone tried, and something got in the way.'),
      x('Mitä luvattiin niille, jotka eivät äänestäneet? Sitä saraketta ei ole missään.', 'What was promised to those who did not vote? No table has that column.') ] },
  resonance: {
    loiste: [
      x('Meditoin 432 hertsillä. Naapuri vastasi porakoneella, sekin oli aika lähellä.', 'I meditated at 432 hertz. The neighbour replied with a drill, which was fairly close too.'),
      x('Kuviot pyörivät rauhallisesti. Hetken luulin saavuttaneeni valaistuksen, mutta se oli näytön kirkkaus.', 'The shapes turn calmly. For a moment I thought I had reached enlightenment, but it was the screen brightness.'),
      x('Hengitä sisään, hengitä ulos, älä katso sähköpostia. Vaikein kohta oli viimeinen.', 'Breathe in, breathe out, do not check your email. The last part was the hardest.'),
      x('Kun rytmi tasaantuu, alkaa soida Finlandia Commodore 64:n äänellä. Itkin, mutta vain kahdeksalla bitillä.', 'Once your rhythm steadies, Finlandia starts to play in the voice of a Commodore 64. I cried, but only in eight bits.'),
      x('Peli pyysi naputtamaan tasaista rytmiä. Omaani se piti lähinnä henkilökohtaisena.', 'The game asked me to tap a steady rhythm. It considered mine mostly a personal matter.') ],
    hionta: [
      x('Ääni tehdään oskillaattorilla selaimessa. Siniaalto on kymmenen riviä koodia eikä yhtään äänitiedostoa.', 'The sound comes from an oscillator in the browser. A sine wave is ten lines of code and no audio files.'),
      x('Kuva ja ääni saavat saman kellon, joten ne pysyvät tahdissa. Erillisillä ajastimilla ne liukuisivat erilleen minuutissa.', 'Picture and sound should share one clock to stay in time. With separate timers they would drift apart within a minute.'),
      x('Äänen voimakkuuden pitää nousta pehmeästi. Yhtäkkinen aloitus kuuluu napsahduksena, ja meditaatio alkaa säikähdyksellä.', 'Volume should rise gently. A sudden start is heard as a click, and the meditation begins with a fright.'),
      x('Selain päästää äänen läpi vasta, kun käyttäjä on koskenut sivuun. Siksi alussa lukee vain ”touch”.', 'A browser lets sound through only after the user has touched the page. That is why it starts with just the word “touch”.'),
      x('Rytmi arvioidaan viimeisistä napautuksista: ratkaisevaa on tasaisuus, ei nopeus. Mittari on pieni ja rauhoittaa pelaajan huomaamatta.', 'The rhythm is judged from the latest taps: what counts is evenness, not speed. It is a small measure that calms the player unnoticed.') ],
    kirkkaus: [
      x('Taajuuksien parantavasta voimasta ei ole näyttöä. Hiljentymisestä on, eikä se kysy hertsejä.', 'There is no evidence that these frequencies heal. There is for quieting down, and that does not ask about hertz.'),
      x('Ohjelma, joka ei pyydä mitään eikä laske mitään. Sellaisia tehdään liian vähän.', 'A program that asks for nothing and counts nothing. Too few of those are made.'),
      x('Rauhoittava ruutu on pieni ristiriita. Paras lopetus olisi, että sovellus pyytää sulkemaan itsensä.', 'A calming screen is a small contradiction. The best ending would be the app asking you to close it.'),
      x('Kaaos järjestyy, kun kosketus on pehmeä. Voimalla yrittävä ei pääse eteenpäin, ja siinä on koko harjoitus.', 'Chaos falls into order when the touch is gentle. Force gets you nowhere, and that is the whole exercise.'),
      x('Mitä kuulet, kun ääni loppuu? Se hetki on harjoituksen tarkoitus.', 'What do you hear when the sound stops? That moment is the point of the exercise.') ] },
  'j-rjestelm-nvarjot': {
    loiste: [
      x('Käsikirja epäkohdista. Ohuempi kuin luulin, mutta kirjoittaja on selvästi suomalainen: hän ei halunnut valittaa.', 'A handbook of grievances. Thinner than I expected, but the author is clearly Finnish: they did not want to complain.'),
      x('Täältä löytyy oikea viranomainen oikeaan ongelmaan. Se on harvinaisempi yhdistelmä kuin lottovoitto.', 'Here you find the right authority for the right problem. A rarer combination than winning the lottery.'),
      x('Nimi kuulostaa dekkarilta. Syyllinen paljastuu sivulla kaksi, ja se on lomake.', 'The name sounds like a crime novel. The culprit is revealed on page two, and it is a form.'),
      x('Sivulla on uutisnauha. Epäkohdat liikkuvat siinä nopeammin kuin niiden käsittely.', 'The page has a news ticker. The grievances move along it faster than anyone processes them.'),
      x('Virallisia kanavia on yli kymmenen. Jokaisessa pyydetään ystävällisesti odottamaan.', 'There are more than ten official channels. Each of them kindly asks you to hold.') ],
    hionta: [
      x('Lähteinä ovat Finlex, Kilpailu- ja kuluttajavirasto ja FINE. Laki muuttuu, joten jokaisen kohdan viereen kannattaisi merkitä tarkistuspäivä.', 'The sources are Finlex, the consumer authority and FINE. Laws change, so each entry should carry the date it was checked.'),
      x('Sivu on yksi kevyt tiedosto ilman skriptikirjastoja. Se avautuu vanhallakin puhelimella, ja juuri siellä sitä tarvitaan.', 'The page is one light file without script libraries. It opens on an old phone, which is exactly where it is needed.'),
      x('Haku puuttuu. Kun ongelma on päällä, kukaan ei lue käsikirjaa alusta loppuun.', 'There is no search. When you have a problem, nobody reads a handbook from start to finish.'),
      x('Neljä tapausta kulkee samalla kaavalla: mitä tapahtui, mikä laki koskee sitä ja minne otetaan yhteyttä. Viides on helppo lisätä.', 'Four cases follow the same pattern: what happened, which law applies and whom to contact. A fifth is easy to add.'),
      x('Liikkuva nauha pitää voida pysäyttää. Se on saavutettavuusvaatimus ja samalla hyvä tapa kohdella lukijaa.', 'A moving ticker must have a way to stop it. That is an accessibility requirement and also a good way to treat a reader.') ],
    kirkkaus: [
      x('Oikeus, josta et tiedä, on sama kuin oikeus, jota ei ole. Siksi käsikirja on tärkeämpi kuin miltä se näyttää.', 'A right you do not know about is the same as a right you do not have. That makes a handbook more important than it looks.'),
      x('Epäkohtien luettelo voi masentaa tai antaa voimaa. Ratkaisevaa on, onko jokaisen perässä seuraava askel.', 'A list of grievances can depress or empower. What decides it is whether each one comes with a next step.'),
      x('Luottamus yhteiskuntaan ei synny siitä, ettei virheitä ole, vaan siitä, että niistä saa puhua.', 'Trust in society does not come from the absence of errors but from being allowed to talk about them.'),
      x('Yksi tapaus on huonoa tuuria, neljä on kuvio. Milloin kuviosta tulee jonkun työtehtävä?', 'One case is bad luck, four are a pattern. When does a pattern become someone’s job?'),
      x('Nimi puhuu varjoista, mutta sisältö sytyttää valoja. Sävyn voisi antaa näkyä myös otsikossa.', 'The name talks about shadows, but the content switches on lights. The title could let that show.') ] },
  suomisimulaattori: {
    loiste: [
      x('Suomi simulaattorina. Laitoin kaikki säätimet nollaan, ja siitä tuli helmikuu.', 'Finland as a simulator. I set every slider to zero and got February.'),
      x('Väestöpyramidi on nykyään enemmän väestöpäärynä. Hedelmä se on silti.', 'The population pyramid is more of a population pear these days. Still a fruit, though.'),
      x('Yritin tasapainottaa budjetin. Kaksi vuosisataa myöhemmin se on yhä käsittelyssä.', 'I tried to balance the budget. Two centuries later it is still being processed.'),
      x('Aikajana alkaa vuodesta 1800. Silloinkin joku kysyi, milloin remontti valmistuu.', 'The timeline starts in 1800. Even then someone was asking when the roadworks would be finished.'),
      x('Nostin tuloveron tappiin, ja kansa muuttui hyvin hiljaiseksi. Paitsi että se oli hiljainen jo valmiiksi.', 'I pushed income tax to the limit and the people went very quiet. Then again, they were quiet to begin with.') ],
    hionta: [
      x('Väestö jaetaan lapsiin, tulotasoihin ja eläkeläisiin, ja valtion kassa reagoi niihin. Kaksi mallia, jotka vetävät toisiaan.', 'The population is split into children, income levels and pensioners, and the state treasury reacts to them. Two models pulling at each other.'),
      x('Mallin oletuksia ei ole kirjattu. Ne ovat simulaation tärkein osa, koska tulos on aina niiden näköinen.', 'The model’s assumptions are not written down. They are the key part of a simulation, because the result always looks like them.'),
      x('Hyvä testi olisi palauttaa historia: osuuko malli vuoden 1950 väkilukuun, jos se aloittaa vuodesta 1900?', 'A good test would be to replay history: starting from 1900, does the model hit the population of 1950?'),
      x('Yhdessä tilassa jokainen hahmo edustaa sataa ihmistä. Mittakaava on hyvä kompromissi: tarpeeksi tarkka, eikä selain hyydy.', 'In one mode each figure stands for a hundred people. The scale is a good compromise: accurate enough, and the browser does not choke.'),
      x('Tilastoarviot ovat omassa JSON-tiedostossaan. Luvut voi päivittää koskematta malliin, ja vanhan version voi aina verrata uuteen.', 'The statistical estimates are in a JSON file of their own. You can update the numbers without touching the model and always compare old with new.') ],
    kirkkaus: [
      x('Tilastossa jokainen piste oli joku. Simulaatio on hyvä renki, jos sen muistaa.', 'In statistics every point was somebody. A simulation is a good servant if you remember that.'),
      x('Säätimet antavat vallan tunteen, jota yhdelläkään hallituksella ei ole ollut. Oppi on siinä, miten vähän ne auttavat.', 'Sliders give a sense of power no government has ever had. The lesson is how little they help.'),
      x('Mitä tästä mallista puuttuu? Kaikki, mitä ei voi laskea: luottamus, häpeä ja sauna.', 'What is missing from this model? Everything you cannot count: trust, shame and the sauna.'),
      x('Kahdessasadassa vuodessa ehtii vaihtua valtio, valuutta ja käsitys siitä, kuka lasketaan. Viimeinen on tärkein.', 'In two hundred years the state, the currency and the idea of who counts all change. The last matters most.'),
      x('Tukisäädin on yksi viiva ruudulla ja jonkun koko kuukausi. Etäisyys on simulaation vahvuus ja vaara.', 'The benefits slider is one line on a screen and someone’s whole month. Distance is a simulation’s strength and its danger.') ] },
  'factory-ultra': {
    loiste: [
      x('Tehdaspohja, jossa tekoälyt tekevät töitä vuoroissa. Pilli puuttuu, mutta kahvitauko on dokumentoitu.', 'A factory template where AIs work in shifts. There is no whistle, but the coffee break is documented.'),
      x('Ultra on tekniikan tapa sanoa ”lupaan, että tämä on viimeinen versio”.', 'Ultra is engineering’s way of saying “I promise this is the last version”.'),
      x('Kustannusseuranta tekoälylle. Vihdoin joku laskee, mitä maksaa sanoa koneelle ”kiitos”.', 'Cost tracking for AI. Finally someone counts what it costs to say “thank you” to a machine.'),
      x('Tekoälyt valitsevat mielipiteen konklaavissa. Odotin valkoista savua, mutta se oli tuuletin.', 'The AIs settle on an opinion in a conclave. I waited for white smoke, but it was the fan.'),
      x('Tehdas kehittää itse itseään. Minäkin lupasin niin tammikuussa.', 'The factory improves itself. I promised the same in January.') ],
    hionta: [
      x('BRDC-työnkulku alkaa punaisesta: ensin kirjataan, mikä on rikki, ja vasta sitten korjataan. Sama tapa näkyy myöhemmin Eldritchin tiketeissä.', 'The BRDC workflow starts from red: first you write down what is broken, and only then fix it. The same habit shows up later in Eldritch’s tickets.'),
      x('Muutoksen riski päättää tarkistuksen: pelkkä dokumentti menee läpi itsestään, arkkitehtuuri vaatii diffit ja testit. Järkevää.', 'The risk of a change decides the check: a mere document passes by itself, architecture needs diffs and tests. Sensible.'),
      x('Tehdaspohjasta puuttuu esimerkkituote. Yksi pieni läpiajo kertoisi enemmän kuin pitkä README.', 'The factory template lacks a sample product. One small run-through would say more than a long README.'),
      x('Lokin rivit on ketjutettu tiivisteillä, joten vanhaa merkintää ei voi muuttaa huomaamatta. Jälkikäteen se on ainoa todistaja.', 'The log entries are chained with hashes, so an old one cannot be changed unnoticed. Afterwards it is the only witness.'),
      x('Mukana on suoja kehotteiden kaappausta vastaan. Se ei poista riskiä, mutta pakottaa miettimään, kenen teksti saa antaa käskyjä.', 'It includes a guard against prompt injection. That does not remove the risk, but it forces you to ask whose text may give orders.') ],
    kirkkaus: [
      x('Prosessi on tapa olla luottamatta muistiin. Se kuulostaa kylmältä, mutta on ystävällistä huomiselle itselle.', 'A process is a way of not trusting memory. It sounds cold but is kind to your future self.'),
      x('Kuka on vastuussa, kun tehdas tekee virheen? Auditointi on yritys pitää vastaus ihmisen nimellä.', 'Who is responsible when the factory makes a mistake? Auditing is an attempt to keep a human name on the answer.'),
      x('Työkalu jäi, vaikka projekti päättyi. Vaikutus näkyy joskus vasta jonkun toisen repossa.', 'The tool stayed although the project ended. Sometimes influence shows only in another repo.'),
      x('Järjestelmä muistaa vanhat ratkaisut ja hakee ne esiin. Kuka muistuttaa sitä, että maailma on sillä välin muuttunut?', 'The system remembers old solutions and brings them up. Who reminds it that the world has changed in the meantime?'),
      x('Neljätoista ominaisuutta on paljon pohjalle, jolta odotetaan yksinkertaisuutta. Mitkä kolme jättäisit?', 'Fourteen features is a lot for a template that should be simple. Which three would you keep?') ] },
  'insurance-gap-review': {
    loiste: [
      x('Lukee vakuutusehdot, jotta sinun ei tarvitse. Urheilusuoritus, josta ei jaeta mitaleita.', 'It reads the insurance terms so you do not have to. An athletic feat for which no medals are given.'),
      x('Vakuutus korvaa kaiken paitsi sen, mitä tapahtui. Tämä löytää sen kohdan etukäteen.', 'Insurance covers everything except what happened. This finds that clause in advance.'),
      x('Aukko vakuutuksessa on kuin reikä sukassa: sen huomaa vasta kylässä.', 'A gap in your insurance is like a hole in your sock: you only notice it when visiting.'),
      x('Pienellä präntätty teksti näkyy täällä isona. Se oli kuin olisi nähnyt taikurin hihan sisään.', 'The small print shows up large here. It was like seeing up a magician’s sleeve.'),
      x('Kortit ovat magneettisia ja vetävät puoleensa. Omavastuu tekee samoin.', 'The cards are magnetic and pull you in. So does the excess.') ],
    hionta: [
      x('Tiedosto luetaan selaimen muistiin eikä sitä lähetetä minnekään. Yksityisyys on tässä rakenne eikä lupaus.', 'The file is read into browser memory and sent nowhere. Here privacy is a structure, not a promise.'),
      x('Klikkaa löydettyä kohtaa, niin näet alkuperäisen kappaleen. Perustelu on tärkeämpi kuin tulos, kun kyse on sopimuksesta.', 'Click a finding to see the original paragraph. With contracts, the grounds matter more than the result.'),
      x('Vertailu perustuu avainsanoihin, joten ”ei korvata” voi näyttää katetulta. Se on ensimmäinen kohta, jonka testaisin.', 'The comparison matches wording, so “not covered” can look like cover. That is the first thing I would test.'),
      x('Ehtoja verrataan kahteen suomalaiseen perustasoon, terveyteen ja kotiin. Vertailukohta on puolet analyysistä.', 'The terms are compared with two Finnish baselines, health and home. The yardstick is half of an analysis.'),
      x('PDF-lukija ladataan ulkoisesta palvelusta. Yksityisyyttä luvatessa sen voisi tuoda omaan pakettiin, jotta mikään ei riipu muista.', 'The PDF reader is loaded from an outside service. When you promise privacy, you could bundle it so nothing depends on others.') ],
    kirkkaus: [
      x('Vakuutus myy mielenrauhaa, ja aukkoanalyysi vie siitä palan pois. Silti rauha, joka perustuu tietoon, kestää kauemmin.', 'Insurance sells peace of mind, and gap analysis takes a piece of it away. Still, peace based on knowledge lasts longer.'),
      x('Miksi sopimus on kirjoitettu niin, että sen lukemiseen tarvitaan ohjelma? Se on kysymys kirjoittajalle eikä lukijalle.', 'Why is a contract written so that you need software to read it? That is a question for the writer, not the reader.'),
      x('Pieni työkalu, iso periaate: ihmisen pitää ymmärtää, mihin hän on suostunut.', 'A small tool, a big principle: people should understand what they have agreed to.'),
      x('Aukon löytäminen on helppoa, sen hinnan arviointi ei. Mikä riski on sellainen, jonka kanssa voi elää?', 'Finding a gap is easy, judging its price is not. Which risk is one you can live with?'),
      x('Vakuutus on lupaus huonon päivän varalle. Ehdot luetaan juuri silloin, kun lukeminen on vaikeinta.', 'Insurance is a promise for a bad day. The terms get read just when reading is hardest.') ] },
  'rag-demo': {
    loiste: [
      x('Karkkikauppa, jossa tekoäly hakee tietoa hyllyltä. Kysyin salmiakista, ja se löysi lähteen.', 'A candy store where an AI fetches knowledge from the shelf. I asked about salty liquorice and it found a source.'),
      x('Hakuun perustuva generointi selitettynä karkeilla. Hammaslääkäri suosittelee kahta tiedostoa päivässä.', 'Retrieval-augmented generation explained with sweets. Dentists recommend two documents a day.'),
      x('Malli ilman hakua on se kaveri, joka tietää kaiken. Malli haulla on se, joka katsoo puhelimesta.', 'A model without retrieval is the friend who knows everything. A model with it is the one who checks their phone.'),
      x('Teemoja on kaksi: vaalea ja tumma. Eli valkosuklaa ja se oikea.', 'There are two themes, light and dark. That is, white chocolate and the real one.'),
      x('Kysyin samaa asiaa suomeksi ja englanniksi. Karkki oli sama, mutta englanniksi se kehui itseään.', 'I asked the same thing in Finnish and in English. The sweet was the same, but in English it praised itself.') ],
    hionta: [
      x('Tekstit muutetaan vektoreiksi ja tallennetaan Chromaan, josta haetaan kysymystä lähimmät palat. Malli vastaa niiden pohjalta.', 'Texts become vectors stored in Chroma, and the pieces nearest to the question are fetched. The model answers from those.'),
      x('Haun laatu ratkaisee enemmän kuin mallin koko. Väärästä palasta ei synny oikeaa vastausta.', 'Retrieval quality matters more than model size. No right answer comes from the wrong piece.'),
      x('Avainta ei tarvita: ilman sitä demo vastaa valmiilla vastauksilla. Julkinen versio puuttuu silti, vaikka este on pieni.', 'No key is needed: without one the demo falls back to ready-made answers. There is still no public version, though the hurdle is small.'),
      x('Vaiheet näytetään yksi kerrallaan: kysymys, haku, osumat ja vastaus. Samaa näkymää kaipaisi moni tuotantojärjestelmä vianetsintään.', 'The steps are shown one at a time: question, search, matches and answer. Many production systems could use the same view for debugging.'),
      x('Palan pituus on säädöistä tärkein. Liian lyhyt kadottaa yhteyden, ja liian pitkä hukuttaa vastauksen.', 'Chunk length is the setting that matters most. Too short loses the context, too long drowns the answer.') ],
    kirkkaus: [
      x('Lähteen näyttäminen on koneen tapa sanoa ”älä usko minua, katso itse”. Kunpa se tarttuisi ihmisiinkin.', 'Showing the source is the machine’s way of saying “do not trust me, look for yourself”. If only people caught the habit.'),
      x('Vaikean asian selittäminen karkeilla ei ole yksinkertaistamista. Se on kohteliaisuutta oppijalle.', 'Explaining a hard thing with sweets is not dumbing down. It is courtesy to the learner.'),
      x('Tieto haetaan muualta, mutta kuka päätti, mitä hyllyllä on? Valinta tehtiin ennen ensimmäistä kysymystä.', 'The knowledge is fetched from elsewhere, but who decided what is on the shelf? The choice was made before the first question.'),
      x('Järjestelmä voi hakea väärästä hyllystä ja kuulostaa silti varmalta. Hyvä demo näyttäisi senkin kerran.', 'The system can fetch from the wrong shelf and still sound certain. A good demo would show that once too.'),
      x('Kun ymmärtää, miten vastaus syntyy, sitä osaa myös epäillä oikeasta kohdasta. Se on opetuksen paras tulos.', 'Once you understand how an answer is made, you can doubt it in the right place. That is teaching at its best.') ] },
  mergemaster: {
    loiste: [
      x('Kaksi samanlaista autoa yhdistyy yhdeksi hienommaksi. Katsastusmies haluaisi jutella tästä.', 'Two identical cars merge into one fancier car. The vehicle inspector would like a word.'),
      x('Tuoteomistaja oli 8-vuotias. Palaute oli suoraa, ja palaverissa oli mehua.', 'The product owner was eight. The feedback was direct, and there was juice at the meeting.'),
      x('Ainoa merge, josta ei tullut konfliktia. Autot suostuivat heti.', 'The only merge without a conflict. The cars agreed at once.'),
      x('Autokauppa on auki, eikä kukaan yritä myydä pidennettyä takuuta. Fantasiapeli siis.', 'The car shop is open and nobody tries to sell you an extended warranty. A fantasy game, then.'),
      x('Ennätyslistalla on yksi nimi moneen kertaan. Hän ei ole pahoillaan.', 'One name appears many times on the high-score list. Its owner is not sorry.') ],
    hionta: [
      x('Pelistä on kaksi versiota: verkkosovellus ja Chrome-laajennus. Laajennuksessa tallennus on selaimessa, joten palvelinta ei tarvita.', 'The game comes in two versions: a web app and a Chrome extension. The extension saves in the browser, so it needs no server.'),
      x('Yhdistämispelin ydin on yksi sääntö: sama taso plus sama taso on seuraava taso. Kaikki muu on houkuttelua.', 'The core of a merge game is one rule: level plus same level is the next level. Everything else is temptation.'),
      x('Dokumentaatiota on enemmän kuin useimmissa vuoden projekteissa. Hyvä malli myös seuraavalle konsultille.', 'There is more documentation than in most year-long projects. A good example for the next consultant too.'),
      x('Laajennus piirtää pelin Canvasille pieneen ponnahdusikkunaan. Rajallinen tila on hyvä opettaja: kaikki turha jää pois.', 'The extension draws the game on a Canvas in a small popup. Limited space is a good teacher: everything needless is left out.'),
      x('Ennätykset tallentuvat verkkoversiossa tietokantaan. Pisteet tulevat selaimesta, joten niihin voi luottaa juuri niin paljon kuin pelaajaan.', 'In the web version the high scores go to a database. The points come from the browser, so trust them exactly as much as the player.') ],
    kirkkaus: [
      x('Lapsi näki, että pelejä voi tehdä eikä vain pelata. Se on portfolion isoin tulos, eikä sille ole mittaria.', 'A child saw that games can be made, not just played. It is the biggest result in the portfolio, and there is no metric for it.'),
      x('Tunti on tarpeeksi, kun kukaan ei pelkää, että tulos on huono.', 'An hour is enough when nobody is afraid the result will be bad.'),
      x('Kannattaisi kysyä samalta konsultilta uudestaan. Hän on nyt vanhempi ja luultavasti ankarampi.', 'It would be worth asking the same consultant again. They are older now, and probably stricter.'),
      x('Kahdeksanvuotias ei kysy, onko idea kannattava. Hän kysyy, milloin saa pelata. Se on parempi kysymys.', 'An eight-year-old does not ask if an idea is viable. They ask when they get to play. It is the better question.'),
      x('Kaksi samanlaista yhdessä on enemmän kuin kaksi. Peli kertoo sen autoilla, koska autoilla sen uskoo.', 'Two alike together are more than two. The game says it with cars, because with cars you believe it.') ] },
  'aurora-security-dojo': {
    loiste: [
      x('Dojo, jossa salasanasi ”kissa123” saa mustan vyön häpeässä.', 'A dojo where your password “cat123” earns a black belt in shame.'),
      x('Tatamilla kumarretaan ennen hyökkäystä. Oikeat hakkerit unohtavat tämän aina.', 'On the mat you bow before you attack. Real hackers always forget this.'),
      x('Etsii reikiä ennen kuin joku muu löytää ne. Sama periaate kuin juustokaupassa.', 'It looks for holes before someone else finds them. The same principle as in a cheese shop.'),
      x('Raportin saa neljässä muodossa. Huonot uutiset kannattaa ottaa CSV:nä, silloin ne voi ainakin lajitella.', 'The report comes in four formats. Take bad news as CSV, then you can at least sort it.'),
      x('Haavoittuvuudet selitetään arjen vertauksilla. Nyt tiedän, että palvelimeni on mökki, jonka avain on kynnysmaton alla.', 'Vulnerabilities are explained with everyday comparisons. Now I know my server is a cabin with the key under the doormat.') ],
    hionta: [
      x('Tausta on Flask, ja työkalu testaa haavoittuvuuksia. Tällaista ajetaan vain omia tai luvan antaneita kohteita vastaan.', 'It runs on Flask and tests for vulnerabilities. Such a tool is only for targets you own or have permission to test.'),
      x('Testaustyökalulla on itsellään vain yksi testitiedosto. Väärä ”kaikki kunnossa” on vaarallisempi kuin löydetty aukko.', 'The testing tool has only one test file of its own. A false “all clear” is more dangerous than a found hole.'),
      x('Harjoituskohde samassa repossa olisi hyvä lisä: silloin tekniikoita voi kokeilla koskematta kenenkään oikeaan palveluun.', 'A practice target in the same repo would be a good addition: techniques could be tried without touching anyone’s real service.'),
      x('Tarkistettavana ovat OWASPin kymmenen kohtaa, kielimallien riskit sekä TLS, DNS ja sähköposti. Kaksi viimeistä unohtuvat useimmin.', 'It checks the OWASP top ten, language-model risks and TLS, DNS and email. The last two are forgotten most often.'),
      x('JSON-raportin voi antaa seuraavalle ohjelmalle ja HTML-raportin ihmiselle. Sama löydös, kaksi lukijaa.', 'The JSON report is for the next program and the HTML report for a person. Same finding, two readers.') ],
    kirkkaus: [
      x('Sama taito suojaa ja rikkoo. Ero ei ole työkalussa vaan siinä, kysyttiinkö lupa.', 'The same skill protects and breaks. The difference is not in the tool but in whether permission was asked.'),
      x('Turvallisuus on huomaamatonta, kun se onnistuu. Siksi siitä kiitetään harvoin.', 'Security is invisible when it works. That is why it is rarely thanked.'),
      x('Dojossa opitaan ensin kaatumaan. Hyvä järjestelmä osaa sen myös.', 'In a dojo you first learn how to fall. A good system knows that too.'),
      x('Vertaus on turvallisuuden paras työkalu. Pelko lamauttaa, mutta avoimen ikkunan osaa jokainen sulkea.', 'A comparison is security’s best tool. Fear paralyses, but anyone knows how to close an open window.'),
      x('Löydetty aukko on huono uutinen hyvään aikaan. Kuka kertoo siitä niin, että se myös korjataan?', 'A gap found is bad news at a good time. Who can tell it in a way that gets it fixed?') ] },
  'tarot-game': {
    loiste: [
      x('Nostin kortin, ja se oli Tyhjä repo. Se kuulemma tarkoittaa uutta alkua.', 'I drew a card and it was The Empty Repo. Apparently it means a new beginning.'),
      x('Tarot mobiilissa. Kohtalo mahtuu taskuun, mutta kysyy lupaa ilmoituksiin.', 'Tarot on mobile. Destiny fits in your pocket but asks for permission to send notifications.'),
      x('Kortit kysyvät, miltä sinusta tuntuu. Tunsin itseni tarkkailluksi, varsinkin Ylipapittaren taholta.', 'The cards ask how you feel. I felt watched, especially by the High Priestess.'),
      x('Kortti sanoi, että tiedossa on muutos. Siirsin tuolia hiukan vasemmalle varmuuden vuoksi.', 'The card said that change is coming. I moved my chair slightly to the left to be on the safe side.'),
      x('Hullu on pakan kortti numero nolla. Vihdoin joku, joka aloittaa laskemisen kuten ohjelmoija.', 'The Fool is card number zero in the deck. At last someone who counts like a programmer.') ],
    hionta: [
      x('Demo toimii, mutta sen lähdekoodi ei ole tässä repossa. Versionhallinta kaipaisi juuri sen tiedoston.', 'There is a demo, but its source is not in this repo. Version control is missing exactly that file.'),
      x('Pakan sekoitus kannattaa tehdä Fisher–Yates-algoritmilla. Silloin jokainen järjestys on yhtä todennäköinen, kohtaloa myöten.', 'A deck should be shuffled with Fisher–Yates. Then every order is equally likely, destiny included.'),
      x('Mobiili-ensin sopii tähän hyvin: yksi kortti kerrallaan täyttää ruudun, eikä mitään tarvitse vierittää.', 'Mobile-first suits this well: one card at a time fills the screen and nothing needs scrolling.'),
      x('Repossa on vain README. Yhdellä kopioinnilla demon lähdekoodi olisi tallessa, ennen kuin palvelu sen ympäriltä katoaa.', 'The repo holds only a README. One copy would save the demo’s source before the service around it disappears.'),
      x('Pakassa on 78 korttia, ja jokainen voi olla myös ylösalaisin. Sisältöä on siis tuplasti enemmän kuin miltä se kuulostaa.', 'A deck has 78 cards, and each can also be reversed. So there is twice as much content as it sounds.') ],
    kirkkaus: [
      x('Kortti ei tiedä sinusta mitään. Tulkinta tulee sinusta, ja siksi se osuu.', 'The card knows nothing about you. The interpretation comes from you, and that is why it hits.'),
      x('Tunnekysymys on rehellisempi kuin ennustus. Se myöntää, että vastaus on jo olemassa jossain.', 'A question about feelings is more honest than a prophecy. It admits that the answer already exists somewhere.'),
      x('Sattuma antaa luvan ajatella asiaa, jota muuten väistäisi. Se on pakan todellinen taika.', 'Chance gives you permission to think about what you would otherwise avoid. That is the deck’s real magic.'),
      x('Sama kortti merkitsee eri asiaa maanantaina ja lauantaina. Kortti ei ole muuttunut.', 'The same card means different things on a Monday and on a Saturday. The card has not changed.'),
      x('Mitä kysyisit, jos tietäisit, että vastaus tulee sinulta itseltäsi? Aloita siitä kortista.', 'What would you ask if you knew the answer came from you? Start with that card.') ] },
  healthconnectai: {
    loiste: [
      x('Kysyin, miksi olen väsynyt. Se ehdotti unta. Rohkea diagnoosi.', 'I asked why I am tired. It suggested sleep. A bold diagnosis.'),
      x('Parempi kuin hakukone, jonka mukaan jokainen yskä on joko flunssa tai trooppinen.', 'Better than a search engine, according to which every cough is either a cold or tropical.'),
      x('Odotushuone puuttuu, eikä pöydällä ole vanhoja lehtiä. En tiedä, voinko luottaa tähän.', 'There is no waiting room and no old magazines on the table. I am not sure I can trust this.'),
      x('Mukana ovat myös yrtit ja vanhat oppineet. Vihdoin lääkäri, joka on ollut kuollut kaksituhatta vuotta eikä silti ole myöhässä.', 'Herbs and ancient scholars are included. At last a doctor who has been dead for two thousand years and is still not running late.'),
      x('Kysyin yrteistä ja sain listan. Mummo olisi antanut saman listan ja villasukat.', 'I asked about herbs and got a list. My grandmother would have given the same list and woolly socks.') ],
    hionta: [
      x('Perplexity antaa vastauksen mukana lähteet. Terveysaiheessa se on tärkein syy valita juuri se rajapinta.', 'Perplexity gives sources with its answers. For health topics that is the main reason to pick that API.'),
      x('Tämä oli portfolion ensimmäinen kutsu kielimalliin. Sama rakenne löytyy myöhemmin monesta projektista siistimpänä.', 'This was the portfolio’s first call to a language model. The same structure appears later in many projects, only tidier.'),
      x('README puuttuu, joten käynnistysohje on arvailua. Terveysaiheessa haluaisin myös nähdä, mitä kysymyksistä tallentuu.', 'There is no README, so starting it is guesswork. With health I would also want to see what is stored about the questions.'),
      x('Yrtit ja lääketieteen historia ovat omia korttejaan, erillään kielimallin vastauksista. Tarkistettu ja tuotettu tieto kannattaa pitää näin erillään.', 'The herbs and the history of medicine are cards of their own, apart from the model’s answers. Checked and generated knowledge are best kept separate like this.'),
      x('Kieli vaihtuu napista, mutta lähteet ovat enimmäkseen englanniksi. Käännöksessä termi voi muuttua, joten alkuperäinen kannattaa näyttää vieressä.', 'The language switches with a button, but most sources are in English. A term can change in translation, so show the original next to it.') ],
    kirkkaus: [
      x('Yöllä kysytään koneelta sitä, mitä ei kehdata kysyä lääkäriltä. Se on luottamus, jota ei saa pettää.', 'At night people ask a machine what they are too shy to ask a doctor. That is a trust not to be betrayed.'),
      x('Hyvä vastaus terveydestä päättyy joskus sanoihin ”mene lääkäriin”. Osaako kone lopettaa ajoissa?', 'A good answer about health sometimes ends with “see a doctor”. Does the machine know when to stop?'),
      x('Pieni kokeilu, iso vastuu. Aihe oli valmis ennen kuin tekniikka.', 'A small experiment, a big responsibility. The subject was ready before the technology was.'),
      x('Vanhat tekstit kertovat, mitä uskottiin, eivät sitä, mikä toimii. Sivun pitää sanoa ero ääneen.', 'Old texts tell what people believed, not what works. The page has to say the difference out loud.'),
      x('Vastuuvapauslauseke on lyhyt teksti, jota kukaan ei lue. Mitä jos vastaus itse kertoisi, kuinka varma se on?', 'A disclaimer is a short text nobody reads. What if the answer itself said how sure it is?') ] },
  kali2030: {
    loiste: [
      x('Kuusi agenttia tekee työt, ja sinä saat vain päättää. Tätä on ennenkin kutsuttu keskijohdoksi.', 'Six agents do the work and you only make the decisions. This used to be called middle management.'),
      x('Kysyin Muistilta, missä avaimeni ovat. Se ei löytänyt hetkeä, mutta tiesi, mitä Mika pyysi.', 'I asked Muisti where my keys are. It could not find the moment, but it knew what Mika had asked for.'),
      x('Vuonna 2030 ikkunoita ei enää ole. Siivouspäivä lyhenee saman tien.', 'In 2030 there are no windows any more. Cleaning day just got shorter.'),
      x('Siksak kumoaa edellisen teon. Elämään sama ele on luvassa ehkä vuonna 2031.', 'A zigzag undoes the last thing you did. For the rest of life the gesture may arrive in 2031.'),
      x('Tulevaisuuden seinänäyttö tietää etäisyytesi, valon ja melun. Silti sen tärkein viesti on, että pyykit ovat koneessa.', 'The wall display of the future knows your distance, the light and the noise. Its most important message is still that the laundry is in the machine.') ],
    hionta: [
      x('Eleet tunnistaa laskukaava, ei tekoäly. Viivan käännökset lasketaan yhteen: yli 250 astetta ja päät lähekkäin tarkoittaa ympyrää.', 'A formula recognises the gestures, not AI. The turns of the line are added up: over 250 degrees with the ends close together means a circle.'),
      x('Jokainen konsepti ladataan vasta, kun sen avaa. Etusivulla ei ole vielä lainkaan Three.js:ää.', 'Each concept loads only when you open it. The front page has no Three.js at all yet.'),
      x('Puhelimessa valoa taittava lasi vaihtuu pelkkään läpikuultavaan pintaan. Näyttää lähes samalta, ja akku kiittää.', 'On a phone the light-bending glass is swapped for a plain translucent surface. It looks almost the same, and the battery is grateful.'),
      x('Fontit ovat mukana paketissa, eikä sivu hae mitään ulkoisista palveluista. Agentit ja anturit ovat simulaatioita.', 'The fonts are in the bundle, and the page fetches nothing from outside services. The agents and sensors are simulations.'),
      x('Jokainen konsepti on oma pakettinsa, ja yhteiset osat, kuten lasipaneeli, ladataan vain kerran. Ensimmäisen demon jälkeen seuraavat aukeavat siksi nopeammin.', 'Each concept is a bundle of its own, and shared parts such as the glass panel load only once. That is why the next demos open faster after the first one.') ],
    kirkkaus: [
      x('Seitsemän vastausta samaan kysymykseen: mitä jää jäljelle, kun ikkunat ja valikot otetaan pois? Ehkä huomio.', 'Seven answers to one question: what is left when windows and menus are taken away? Attention, perhaps.'),
      x('Ympäristö kertoo, miksi näyttö näyttää siltä kuin näyttää. Laite, joka mukautuu perustelematta, olisi vain arvaamaton.', 'Ympäristö explains why the display looks the way it does. A device that adapts without giving reasons would only be unpredictable.'),
      x('Piirretty ele on kaunis, kunnes käsi vapisee. Onneksi samat teot löytyvät yhä napeista.', 'A drawn gesture is beautiful until the hand trembles. Luckily the same actions are still there as buttons.'),
      x('Sisältö on esimerkkiä, joten kukaan ei ole vielä tehnyt täällä oikeaa työpäivää. Kumpi väsyttää enemmän, valikko vai kiertorata?', 'The content is an example, so nobody has done a real working day here yet. Which is more tiring, a menu or an orbit?'),
      x('Repossa on valmis tulos mutta ei lähdekoodia. Tulevaisuuden voi nähdä, mutta sen rakentamista ei voi vielä oppia.', 'The repo has the finished result but not the source code. You can see the future, but you cannot learn how it was built yet.') ] },
  angelicwaves: {
    loiste: [
      x('Hyräilin 432 hertsiä. Sovellus sanoi ”Grounding”, naapuri sanoi ”hiljaa”.', 'I hummed 432 hertz. The app said “Grounding”, the neighbour said “quiet”.'),
      x('Etusivulla nukkuu aurinko. Kun alat laulaa, sen kasvot vaihtuvat numeroksi. Tunnen tunteen.', 'A sun sleeps on the front page. Start singing and its face turns into a number. I know the feeling.'),
      x('Valikoimassa on Kölnin tuomiokirkon kello. Vihdoin herätysääni, johon herää koko kortteli.', 'The selection includes the bell of Cologne Cathedral. Finally an alarm sound that wakes the whole block.'),
      x('Vihelsin bussipysäkillä ja osuin 741 hertsiin. Se on intuition sävel, mutta bussi ei silti tullut.', 'I whistled at the bus stop and hit 741 hertz. That is the tone of intuition, yet the bus still did not come.'),
      x('Vanha versio keksi taajuuden, jos se ei kuullut mitään. Minä teen samoin palavereissa.', 'The old version made up a frequency when it heard nothing. I do the same in meetings.') ],
    hionta: [
      x('Sävel löytyy etsimällä äänestä yhden värähdyksen pituus. Menetelmä on YIN vuodelta 2002, eikä se sekoita 432:ta ja 440 hertsiä.', 'The pitch is found by looking for the length of one vibration in the sound. The method is YIN from 2002, and it does not mix up 432 and 440 hertz.'),
      x('Yksi 963 hertsin värähdys on vain 50 näytettä. Siksi tarkkuus haetaan mittaamalla monta värähdystä kerralla.', 'One vibration at 963 hertz is only 50 samples. That is why the precision comes from measuring many vibrations at once.'),
      x('Istunnon voi jakaa linkkinä, ja tiedot ovat linkissä itsessään. Silloin palvelinta ei tarvita lainkaan.', 'A session can be shared as a link, and the data is in the link itself. That way no server is needed at all.'),
      x('Reposta poistettiin 18 599 generoitua tiedostoa ennen uudistusta. Ne tulevat takaisin yhdellä komennolla, joten niitä ei kuulu tallentaa.', 'Before the rewrite 18,599 generated files were removed from the repo. One command brings them back, so they never belonged there.'),
      x('Selaimeen lähtee nyt React, kaksi fonttia ja oma koodi. Vanhassa versiossa riippuvuuksia oli kymmeniä, ja sivu jäi silti tyhjäksi.', 'The browser now gets React, two fonts and the app’s own code. The old version had dozens of dependencies, and the page was still blank.') ],
    kirkkaus: [
      x('Tausta-sivu sanoo suoraan, että sävelten merkitykset ovat uskomuksia. Kauneus ei vähene siitä, että lähde kerrotaan.', 'The Background page says openly that the meanings of the tones are beliefs. Beauty is not reduced by naming the source.'),
      x('Kirkoilla ei ollut yhtä pyhää taajuutta, vaan jokainen urku viritettiin omaansa. Se lohduttaa meitä, jotka laulamme vierestä.', 'Churches never shared one sacred frequency; each organ had its own pitch. That comforts those of us who sing off key.'),
      x('Sovellus ei arvioi, laulatko hyvin. Se kertoo, missä olet ja kumpaan suuntaan liikkua. Harva opettaja malttaa pysyä siinä.', 'The app does not judge whether you sing well. It tells you where you are and which way to move. Few teachers manage to stop there.'),
      x('Sävel lasketaan mukaan, kun sitä pitää puoli sekuntia. Kuinka moni ajatus saa sinulta yhtä kauan?', 'A tone counts once you hold it for half a second. How many of your thoughts get that long?'),
      x('Projekti poistettiin portfoliosta kesällä ja palasi jouluna uudelleen tehtynä. Joskus luopuminen on korjaamisen ensimmäinen vaihe.', 'The project was removed from the portfolio in summer and came back at Christmas, made anew. Sometimes letting go is the first step of repairing.') ] },
};

// Osioiden omat repliikit klikkauksille. Osion esittely tulee POINTS-listasta (content.ts).
export const SECTION_COMMENTS: Record<string, Comments> = {
  hero: {
    loiste: [
      x('Klikkasit minua. Rohkeaa. Yleensä ihmiset klikkaavat ensin evästeitä, mutta niitä täällä ei ole.', 'You clicked me. Bold. People usually click the cookies first, but there are none here.'),
      x('Vaihda teemaa yläpalkista, niin me kaikki vaihdamme vaatteet. Emme katso toisiamme sillä välin.', 'Change the theme in the top bar and we all change clothes. We do not look at each other meanwhile.'),
      x('Tämä on se kohta, jossa muut sivut kertovat intohimostaan. Meillä on taivas.', 'This is where other sites talk about their passion. We have a sky.'),
      x('Tuo iso kahdeksikko kyljellään on ääretön-merkki. Tai lasit, jotka taivas unohti sohvalle.', 'That big eight lying on its side is the infinity sign. Or a pair of glasses the sky left on the sofa.'),
      x('Vieritä vain rauhassa. Alempana on töitä, täällä ylhäällä vain näköala ja minä.', 'Scroll at your own pace. There is work further down, up here only the view and me.') ],
    hionta: [
      x('Koko maisema lasketaan näytönohjaimessa joka kuvassa uudelleen. Yhtään kuvatiedostoa ei ladata.', 'The whole landscape is recalculated on the graphics card every frame. No image files are downloaded.'),
      x('Kun maisema vierii pois näkyvistä, piirto pysähtyy. Akku kiittää, vaikka kukaan ei huomaa.', 'When the landscape scrolls out of view the drawing stops. Your battery is grateful even if nobody notices.'),
      x('Jos laitteesi pyytää vähentämään liikettä, maisema jää paikalleen ja me istumme aloillamme.', 'If your device asks for reduced motion, the landscape stands still and we stay put.'),
      x('Sivu muistaa valitsemasi teeman omassa selaimessasi. Muuta se ei muista, eikä kysykään.', 'The page remembers your theme in your own browser. It remembers nothing else, and it does not ask.'),
      x('Sivuston teksti on valmiina HTML:ssä. Se näkyy, vaikka skriptit eivät latautuisi, ja hakukone lukee saman kuin sinä.', 'The site’s text is ready in the HTML. It shows even if the scripts do not load, and a search engine reads what you read.') ],
    kirkkaus: [
      x('Taiteilijanimi Infinite on lupaus, jota kukaan ei voi pitää. Siksi se on hyvä nimi.', 'The artist name Infinite is a promise nobody can keep. That is why it is a good name.'),
      x('Portfolio näyttää, mitä on tehty. Kysy ennemmin, mitä jätettiin tekemättä ja miksi.', 'A portfolio shows what was done. Ask rather what was left undone, and why.'),
      x('Etusivu on kynnys. Hyvä kynnys on matala, mutta sen yli astuessa huomaa tulleensa jonnekin.', 'A front page is a threshold. A good one is low, but you notice you have arrived somewhere.'),
      x('Ensivaikutelma syntyy hetkessä ja muuttuu hitaasti. Anna tälle sivulle silti toinen vieritys.', 'A first impression forms in a moment and changes slowly. Still, give this page a second scroll.'),
      x('Maisema on koristelua, mutta se kertoo, että joku viipyi. Missä sinä viivyt, vaikka ei olisi pakko?', 'The landscape is decoration, but it says that someone lingered. Where do you linger when you do not have to?') ] },
  top5: {
    loiste: [
      x('Kymmenen suosikkia. Muut sanovat, etteivät välitä, mutta äänensävystä kuulee.', 'Ten favourites. The others say they do not mind, but you can hear it in their voice.'),
      x('Pyysin päästä listalle yhdenneksitoista. Minulle selitettiin, mitä ”top 10” tarkoittaa.', 'I asked to be eleventh on the list. They explained to me what “top 10” means.'),
      x('Palkintokorokkeella on kymmenen porrasta. Kukaan ei ole pudonnut, mutta minä seuraan tilannetta.', 'The podium has ten steps. Nobody has fallen off, but I am monitoring the situation.'),
      x('Lista kasvoi viidestä seitsemään ja siitä kymmeneen. Kutsun sitä inflaatioksi, tekijä kutsuu sitä vaikeaksi valinnaksi.', 'The list grew from five to seven and then to ten. I call it inflation, the maker calls it a hard choice.'),
      x('Kolme viimeistä sijaa täytettiin jouluaattona. Kukaan ei vielä tiedä, oliko se lahja vai velvollisuus.', 'The last three places were filled on Christmas Eve. Nobody knows yet whether that was a gift or a duty.') ],
    hionta: [
      x('Tuoreus painaa eniten, neljänneksen pisteistä. Hyvä projekti putoaa siis pelkästään siksi, että siihen ei kosketa.', 'Recency weighs the most, a quarter of the score. So a good project drops simply because nobody touches it.'),
      x('Laajuus mitataan logaritmisesti: kymmenen kertaa enemmän koodia ei anna kymmenen kertaa enemmän pisteitä.', 'Size is measured on a log scale: ten times more code does not give ten times more points.'),
      x('Kaava ei mittaa, onko projekti hauska tai hyödyllinen. Mittari on hyvä palvelija ja huono tuomari.', 'The formula does not measure whether a project is fun or useful. A metric is a good servant and a poor judge.'),
      x('Kortin pisteet ja sija ovat eri asioita: pisteet laskee kaava, sijan antaa tekijä. Siksi numerot eivät ole järjestyksessä.', 'A card’s score and its rank are different things: a formula works out the score, the maker gives the rank. That is why the numbers are not in order.'),
      x('Dokumentaatio ja testit ovat yhteensä neljännes pisteistä. Ne saa nostettua yhdessä illassa, toisin kuin laajuuden.', 'Documentation and tests make up a quarter of the score together. You can raise them in one evening, unlike size.') ],
    kirkkaus: [
      x('Kaava ja tekijä ovat eri mieltä järjestyksestä. Kumpaa uskot, on kysymys sinusta eikä projekteista.', 'The formula and the maker disagree on the order. Which one you believe says something about you, not the projects.'),
      x('Suosikin valitseminen on pieni tunnustus: tämän haluan, että minusta muistetaan.', 'Choosing a favourite is a small confession: this is what I want to be remembered for.'),
      x('Listalta puuttuu projekti, joka tehtiin tunnissa lapsen kanssa. Kaavalla se on lopussa, minun listallani kärjessä.', 'The list lacks the project made in an hour with a child. By the formula it is near the bottom; on my list it is at the top.'),
      x('Listalla on nyt projekti, joka kerran poistettiin, ja toinen, joka jäi kesken. Toinen mahdollisuus kertoo valitsijasta enemmän kuin ensimmäinen.', 'The list now has a project that was once removed and another that was left unfinished. A second chance says more about the chooser than the first one.'),
      x('Kymmenen projektia, eikä yhtäkään yhteistä käyttäjää. Yhteistä on se, että joku halusi nähdä, onnistuuko tämä.', 'Ten projects and not one user in common. What they share is that someone wanted to see whether it could be done.') ] },
  projektit: {
    loiste: [
      x('Kolmekymmentäseitsemän projektia. Toiset keräävät postimerkkejä, mutta niitä ei tarvitse päivittää.', 'Thirty-seven projects. Some people collect stamps, but stamps never need updating.'),
      x('Joukossa on peli, terapeutti, pankkiiri ja planeetta. Kuin huono vitsi, joka alkaa baarissa.', 'There is a game, a therapist, a bookmaker and a planet. Like a bad joke that starts in a bar.'),
      x('Uusimmat tulokkaat ovat Käli 2030, Ihanus ja Nekapool. Olkaa kilttejä, ne jännittävät.', 'The newest arrivals are Käli 2030, Ihanus and Nekapool. Be kind, they are nervous.'),
      x('Kuusi lukua ja monta sivujuonta. Murhaajaa ei paljasteta, mutta epäilen kovasti CSS:ää.', 'Six chapters and many subplots. The murderer is not revealed, but I strongly suspect CSS.'),
      x('Aikajanalla on nyt lippuja. Klikkaa sellaista, niin projekti juoksee luoksesi.', 'There are flags on the timeline now. Click one and the project comes running.') ],
    hionta: [
      x('Painikkeen luku kertoo valmiiksi, montako osumaa jää. Nollaan ei voi klikata, joten umpikujaa ei tule.', 'The number on a button tells how many matches remain. You cannot click a zero, so there are no dead ends.'),
      x('Järjestys perustuu ensimmäiseen committiin eikä repon luontipäivään. Ne eroavat joskus yli puoli vuotta.', 'The order is based on the first commit, not the repo’s creation date. They sometimes differ by more than half a year.'),
      x('Valitse aiheeksi ”Testattu ja saavutettava”. Se on lista, jolta minä aloittaisin.', 'Pick the topic “Tested and accessible”. That is the list I would start with.'),
      x('Aikajanan lippu on projektin aloituspäivän kohdalla ja palkin korkeus kuukauden työmäärässä. Kaksi mittaria, sama akseli.', 'A flag on the timeline sits at the project’s start date and a bar’s height is the month’s work. Two measures, one axis.'),
      x('Kortin tagit eivät ole mielipiteitä: jokaisen takana on lainaus repon tiedostosta. Avaa projekti, niin näet sen.', 'The tags on a card are not opinions: behind each is a quote from a file in the repo. Open the project to see it.') ],
    kirkkaus: [
      x('Hiljaiset kuukaudet kertovat yhtä paljon kuin kiireiset. Tauon jälkeen aiheet vaihtuivat kokonaan.', 'The quiet months say as much as the busy ones. After the break the subjects changed completely.'),
      x('Keskeneräinen projekti ei ole epäonnistuminen, jos siitä jäi kysymys, johon seuraava vastasi.', 'An unfinished project is not a failure if it left a question the next one answered.'),
      x('Etsi kaksi projektia, joilla ei näytä olevan mitään yhteistä. Tekijä löytyy siitä, mikä niissä on samaa.', 'Find two projects that seem to have nothing in common. You will find the maker in what they share.'),
      x('Lue tarina kerran lopusta alkuun. Silloin näkee, mitkä ideat olivat mukana jo ennen kuin niille oli nimeä.', 'Read the story once from the end to the beginning. Then you see which ideas were there before they had a name.'),
      x('Kolmekymmentäseitsemän alkua. Lopettaminen on oma taitonsa, eikä sitä näy yhdessäkään kortissa.', 'Thirty-seven beginnings. Finishing is a skill of its own, and no card shows it.') ] },
  artefaktipankki: {
    loiste: [
      x('Pankki, jossa ei jonoteta eikä kysytä henkilötunnusta. Tallelokerossa on yksi logo, ja se sykkii.', 'A bank with no queue and no questions about your ID. There is one logo in the vault, and it pulses.'),
      x('Holvissa on lehti, jonka testipelaaja suuttui kadonneesta napista. Laatujournalismia parhaimmillaan.', 'The vault holds a magazine whose playtester got angry about a missing button. Quality journalism at its best.'),
      x('Talletin yhden vitsin. Se palautettiin, koska vakuus ei riittänyt.', 'I deposited one joke. It was returned for lack of collateral.'),
      x('Kortissa ei ole linkkiä? Silloin artefakti nukkuu vielä. Älä koputa lasiin.', 'No link on a card? Then the artifact is still asleep. Do not tap on the glass.'),
      x('Pokeriopas ja vetokone samassa pankissa. Kiinteistövälittäjä sanoisi tätä monipuoliseksi salkuksi.', 'A poker guide and a betting machine in the same bank. An estate agent would call it a diverse portfolio.') ],
    hionta: [
      x('Artefakti on yleensä yksi HTML-sivu: tyylit, skripti ja sisältö samassa tiedostossa. Siksi se aukeaa ilman asennusta.', 'An artifact is usually one HTML page: styles, script and content in the same file. That is why it opens without installing anything.'),
      x('Artefaktipankin sivu toimii kokonaan ilman JavaScriptiä. Lista ei tarvitse sitä, joten sitä ei ole.', 'The Artifact bank’s page works entirely without JavaScript. A list does not need it, so it is not there.'),
      x('Kortit tulevat yhdestä datatiedostosta. Kun linkki lisätään sinne, se ilmestyy molemmille kielille samalla kertaa.', 'The cards come from one data file. When a link is added there, it appears in both languages at once.'),
      x('Pelitestilehdet vertaavat aina tiettyyn versioon. Versionumero otsikon vieressä tekee arviosta tarkistettavan.', 'The playtest magazines always refer to a specific version. A version number next to the headline makes a review checkable.'),
      x('Design-taulu on halvin prototyyppi: kolme vaihtoehtoa rinnakkain ennen ensimmäistäkään riviä tuotantokoodia.', 'A design board is the cheapest prototype: three options side by side before a single line of production code.') ],
    kirkkaus: [
      x('Luonnos kertoo enemmän kuin valmis työ. Siinä näkyvät myös ne ovet, joista ei menty.', 'A sketch tells more than the finished work. It also shows the doors nobody went through.'),
      x('Tekijä pyysi konetta arvostelemaan omat pelinsä. Harva pyytää palautetta, joka tulee varmasti.', 'The maker asked a machine to review the maker’s own games. Few people ask for feedback that is sure to come.'),
      x('Kuka on näiden tekijä, se joka pyysi vai se joka piirsi? Vastaus on ehkä se, joka valitsi, mikä jäi.', 'Who made these, the one who asked or the one who drew? Perhaps the one who chose what stayed.'),
      x('Osa jätettiin pois, koska niissä oli jotain henkilökohtaista. Hyvä kokoelma tunnetaan myös siitä, mitä se ei näytä.', 'Some were left out because there was something personal in them. A good collection is also known by what it does not show.'),
      x('Pelin arvosana nousi numerosta toiseen. Lue lehdet järjestyksessä, niin näet, miltä kuunteleminen näyttää.', 'The game’s score rose from issue to issue. Read the magazines in order and you will see what listening looks like.') ] },
  teknologiat: {
    loiste: [
      x('Puolet koodista on TypeScriptiä. Toinen puoli on katumusta siitä, ettei se ole TypeScriptiä.', 'Half the code is TypeScript. The other half is regret that it is not TypeScript.'),
      x('Kirjastoja on monta, mutta yhdestäkään ei tule muistutuskirjettä.', 'There are many libraries, and not one sends you a letter about late returns.'),
      x('Uusin tekniikka listalla on Teksti-TV. Sitä kutsutaan nykyään vintageksi.', 'The newest technology on the list is teletext. These days it is called vintage.'),
      x('Python on listalla pienellä osuudella. Käärmeeksi se on hyvin vaatimaton.', 'Python has a small share of the list. For a snake it is very modest.'),
      x('Vite tarkoittaa nopeaa ja Astro tähteä. Kukaan ei ole vielä uskaltanut nimetä kirjastoa Kohtalaiseksi.', 'Vite means fast and Astro means star. Nobody has yet dared to name a library Moderate.') ],
    hionta: [
      x('Testikirjastot ovat listan kärjessä, eivät käyttöliittymäkehykset. Harvassa portfoliossa järjestys on tämä.', 'The test libraries lead the list, not the UI frameworks. Few portfolios have it in this order.'),
      x('Uusin tulokas on Capacitor, jolla Eldritch muuttui Android-sovellukseksi ilman että koodi kirjoitettiin uudelleen.', 'The newest arrival is Capacitor, which turned Eldritch into an Android app without rewriting the code.'),
      x('Cloudflare Workers toistuu viidessä projektissa. Kun sama ratkaisu toimii viidesti, siitä kannattaisi tehdä oma pohja.', 'Cloudflare Workers recurs in five projects. When one solution works five times, it deserves a template of its own.'),
      x('Kielten osuudet lasketaan tavuista, eivät riveistä. Yksi iso HTML-sivu painaa siksi enemmän kuin kymmenen siistiä moduulia.', 'The language shares are counted in bytes, not lines. One large HTML page therefore weighs more than ten tidy modules.'),
      x('esbuild kääntää Ihanuksen laskentamoottorin selaimelle, ja testi vertaa tulosta lähteeseen. Kaksi kopiota ei pääse eroamaan huomaamatta.', 'esbuild compiles Ihanus’s engine for the browser, and a test compares the result with the source. Two copies cannot drift apart unnoticed.') ],
    kirkkaus: [
      x('Työkalulista kertoo, millä tehtiin. Se ei kerro, mitä opittiin. Kysy siitä mieluummin.', 'A list of tools tells what was used. It does not tell what was learned. Ask about that instead.'),
      x('Kirjaston poistaminen ei näy missään tilastossa, vaikka se on usein kypsin päätös.', 'Removing a library shows in no statistic, though it is often the most mature decision.'),
      x('Jokainen riippuvuus on luottamusta vieraaseen ihmiseen. Lista on samalla kiitoslista.', 'Every dependency is trust in a stranger. The list is also a list of thanks.'),
      x('Uutta työkalua valitessa kysytään, mitä sillä saa. Harvemmin kysytään, mistä sen vuoksi luopuu.', 'When choosing a new tool people ask what it gives. Less often they ask what it makes them give up.'),
      x('Suurin osa näistä on vapaaehtoisten työtä, jonka saa ilmaiseksi. Milloin viimeksi kiitit jotakuta kirjastosta?', 'Most of these are the work of volunteers, given for free. When did you last thank someone for a library?') ] },
  yhteys: {
    loiste: [
      x('Kirjoita viesti. Minä en vastaa, mutta luen sen ääneen muille.', 'Write a message. I will not answer, but I will read it aloud to the others.'),
      x('Pelkkä tervehdyskin kelpaa. Suomessa se on jo syvällinen keskustelu.', 'A mere hello is fine too. In Finland that already counts as a deep conversation.'),
      x('Lomake ei kysy syntymäaikaa eikä kengännumeroa. Kengännumeron voi silti kertoa.', 'The form does not ask for your birthday or shoe size. You may still tell us your shoe size.'),
      x('Kirjoitusvirheet ovat tervetulleita. Ne todistavat, että olet ihminen, ja säästämme yhden captchan.', 'Typos are welcome. They prove you are human, and we save one captcha.'),
      x('Jos et keksi aihetta, kehu fonttia. Se ilahtuu aina.', 'If you cannot think of a subject, praise the font. It is always delighted.') ],
    hionta: [
      x('Viesti lähtee omasta sähköpostistasi tai WhatsAppistasi. Sinulle jää kopio, eikä sivulle jää mitään.', 'The message leaves from your own email or WhatsApp. You keep a copy, and the page keeps nothing.'),
      x('Hyvässä kysymyksessä on kolme osaa: mitä haluat, mihin mennessä ja mitä olet jo kokeillut.', 'A good question has three parts: what you want, by when and what you have already tried.'),
      x('Voit valita valmiiksi projektin, jota viesti koskee. Se säästää yhden viestin molemmilta.', 'You can pick the project your message is about. That saves both of you one message.'),
      x('Bugista kannattaa kertoa selain, laite ja mitä teit juuri ennen. Kuvakaappaus korvaa kolme kysymystä.', 'When reporting a bug, tell the browser, the device and what you did just before. A screenshot replaces three questions.'),
      x('Koodia koskevan asian voi kirjata suoraan GitHubiin projektin kohdalle. Siellä vastauksesta hyötyy seuraavakin kysyjä.', 'Anything about the code can go straight to the project on GitHub. There the answer also helps whoever asks next.') ],
    kirkkaus: [
      x('Kolmekymmentäseitsemän projektia on pitkä monologi. Tästä alkaa se osa, jossa joku vastaa.', 'Thirty-seven projects make a long monologue. This is where someone answers.'),
      x('Paras yhteydenotto on usein eri mieltä. Siitä oppii enemmän kuin kiitoksesta.', 'The best message often disagrees. You learn more from it than from praise.'),
      x('Mikä sinulta jäi puuttumaan tältä sivulta? Se olisi arvokkain viesti.', 'What did you miss on this page? That would be the most valuable message of all.'),
      x('Tuntemattomalle kirjoittaminen vaatii hetken rohkeutta. Vastaanottaja harvoin tietää, kuinka pitkään viesti odotti.', 'Writing to a stranger takes a moment of courage. The recipient seldom knows how long the message waited.'),
      x('Sinun ei tarvitse tietää, mitä haluat. Moni hyvä projekti alkoi lauseesta ”en osaa selittää, mutta”.', 'You do not have to know what you want. Many a good project began with “I cannot explain it, but”.') ] },
};

// Hahmojen omat jutut teeman mukaan: madot, linnut, tontut ja haamut. Näistä yksi päättää jokaisen projektikeskustelun,
// ja klikatessa näitä kuulee, kun kukaan ei ole minkään kohdan luona.
export const CAST_COMMENTS: Record<'worms' | 'birds' | 'elves' | 'ghosts', Comments> = {
  worms: {
    loiste: [
      x('Hehkun pimeässä, joten minut kutsutaan aina telttaretkille. Kukaan ei kysy, haluanko.', 'I glow in the dark, so I always get invited camping. Nobody asks whether I want to go.'),
      x('Madonreikä on oikotie avaruuden halki. Me sanomme sitä eteiseksi.', 'A wormhole is a shortcut through space. We call it the hallway.'),
      x('Koodissa on bugi? Kerrankin toinen ötökkä saa syyt niskoilleen.', 'A bug in the code? For once some other crawler gets the blame.'),
      x('Minulla ei ole käsiä, mutta minulla on mielipiteitä. Ne liikkuvat paremmin.', 'I have no hands, but I do have opinions. They travel better.') ],
    hionta: [
      x('Panssarini on kidettä asteroidivyöhykkeeltä. Kestää kaiken paitsi tyypittämättömän JavaScriptin.', 'My armour is crystal from the asteroid belt. It withstands everything except untyped JavaScript.'),
      x('Jokainen jäseneni on tasan vakioetäisyydellä edellisestä. Olen mitannut sen.', 'Every segment of mine is exactly a constant distance from the previous one. I have measured it.'),
      x('Kuljen suoraan, koska se on lyhin reitti. Muut kutsuvat sitä luonteenpiirteeksi.', 'I travel straight because it is the shortest route. Others call it a personality trait.'),
      x('Visiirini löytää jokaisen puuttuvan puolipisteen. En kerro niistä kaikista, olen kohtelias.', 'My visor finds every missing semicolon. I do not mention them all; I am polite.') ],
    kirkkaus: [
      x('Kolmella silmällä näen menneen, nykyisen ja sen, mitä jätit README:stä pois.', 'With three eyes I see the past, the present and what you left out of the README.'),
      x('Avaruus on enimmäkseen tyhjää, ja silti siellä on kaikki. Hyvä käyttöliittymä on samanlainen.', 'Space is mostly empty, and yet everything is in it. A good interface is the same.'),
      x('Synnyin tähtisumussa. Siellä kukaan ei kysynyt, mitä teen työkseni.', 'I was born in a nebula. Nobody there asked what I do for a living.'),
      x('Valo tästä tähdestä lähti ennen kuin projekti alkoi. Kärsivällisyys on suhteellista.', 'The light from this star left before the project began. Patience is relative.') ] },
  birds: {
    loiste: [
      x('En varasta kiiltäviä esineitä. Siirrän ne pilveen.', 'I do not steal shiny things. I move them to the cloud.'),
      x('Pesässäni on kolme lusikkaa, yksi autonavain ja kaikki sinun evästeesi.', 'In my nest I have three spoons, one car key and all your cookies.'),
      x('Pyrstöni on puolet pituudestani. Kutsun sitä responsiiviseksi suunnitteluksi.', 'My tail is half my length. I call it responsive design.'),
      x('Räkätin puolen tunnin puheen pihakuusessa. Palaute oli selvä: ikkuna meni kiinni.', 'I gave a half-hour speech in the spruce. The feedback was clear: the window closed.'),
      x('Yksi harakka tuo surua, kaksi iloa. Minä olen yksin töissä, joten tasapainotan vitseillä.', 'One for sorrow, two for joy, they say. I work alone, so I balance it with jokes.') ],
    hionta: [
      x('Näen hauen kahden kilometrin päästä. Näen myös, ettei tuo painike ole ihan keskellä.', 'I can see a pike from two kilometres. I can also see that button is not quite centred.'),
      x('Lyön siipiä vain, kun on pakko. Sama sääntö pätee renderöintiin.', 'I flap only when I must. The same rule applies to rendering.'),
      x('Saaristossa tuuli testaa kaiken. Rakenne, joka kestää marraskuun, ei tarvitse esittelyä.', 'In the archipelago the wind tests everything. A structure that survives November needs no introduction.'),
      x('Korkealta näkee rakenteen, läheltä virheet. Siksi kierrän ensin ja syöksyn vasta sitten.', 'From high up you see the structure, from close by the errors. So I circle first and dive after.') ],
    kirkkaus: [
      x('Käännän pääni melkein ympäri. Suosittelen samaa ennen isoja päätöksiä.', 'I can turn my head almost all the way round. I recommend it before big decisions.'),
      x('Lumi peittää jäljet mutta ei sitä, että joku kulki. Versiohistoria toimii samoin.', 'Snow hides the tracks but not the fact that someone passed. Version history works the same way.'),
      x('Tunturissa on niin hiljaista, että kuulee oman ajatuksensa epäröivän. Suosittelen.', 'On the fell it is so quiet that you hear your own thought hesitate. I recommend it.'),
      x('Pöllöjä pidetään viisaina, koska emme vastaa heti. Kokeile sitä kokouksessa.', 'Owls are thought wise because we do not answer right away. Try it in a meeting.') ] },
  elves: {
    loiste: [
      x('Olen kurkkinut ikkunoista koko vuoden. Näin, kun painoit ”muistuta myöhemmin”.', 'I have peeked through windows all year. I saw you press “remind me later”.'),
      x('Tiuku lakissa on hyvä, paitsi piilosilla. Kukaan ei ole hävinnyt niin monta kertaa kuin minä.', 'A bell on your cap is lovely, except in hide-and-seek. Nobody has lost as often as I have.'),
      x('Kiltit saavat lahjoja, tuhmat saavat Internet Explorerin.', 'The nice get presents, the naughty get Internet Explorer.'),
      x('Joulupukki ei käytä versionhallintaa. Hänellä on lista, ja hän tarkistaa sen kahdesti.', 'Santa does not use version control. He has a list, and he checks it twice.') ],
    hionta: [
      x('Lelupajan julkaisupäivää ei ole siirretty kertaakaan. Se on ainoa projekti, josta voin sanoa niin.', 'The toy workshop’s release date has never been moved. It is the only project I can say that about.'),
      x('Mittaa kahdesti, höylää kerran, testaa yöllä. Jälkimmäistä ei ole vielä painettu mukeihin.', 'Measure twice, plane once, test at night. The last part is not on the mugs yet.'),
      x('Reessä on yksi kuljettaja, yhdeksän poroa eikä yhtään varajärjestelmää. Olen huomauttanut asiasta.', 'The sleigh has one driver, nine reindeer and no backup system. I have raised the matter.'),
      x('Hyvä liitos pitää ilman naulaa. Hyvä rajapinta myös.', 'A good joint holds without a nail. So does a good interface.') ],
    kirkkaus: [
      x('Lauteilla ei ole titteleitä. Siksi siellä sanotaan asiat, joista muualla lähetetään muistio.', 'There are no titles on the sauna benches. That is why things get said there that elsewhere become a memo.'),
      x('Löylyä heitetään vähän kerrallaan. Uusia ominaisuuksia kannattaisi samoin.', 'You throw water on the stones a little at a time. New features would be best added the same way.'),
      x('Paras lahja on aika, jota kukaan ei laskuta. Tunnin projekti lapsen kanssa on juuri sellainen.', 'The best gift is time nobody invoices. An hour-long project with a child is exactly that.'),
      x('Kiuas muistaa eilisen lämmön pitkään. Niin myös käyttäjä, jota kohdeltiin hyvin.', 'The stove remembers yesterday’s heat for a long time. So does a user who was treated well.') ] },
  ghosts: {
    loiste: [
      x('Pöö! Se oli testiviesti. Oikea pelottelu tulee tuotantoon perjantaina.', 'Boo! That was a test message. The real scare goes to production on Friday.'),
      x('Kuljen seinien läpi, mutta captchaan jään jumiin joka kerta.', 'I can walk through walls, but I get stuck at the captcha every time.'),
      x('Hattuni on kurpitsa. Se on biohajoava, toisin kuin vitsini.', 'My hat is a pumpkin. It is biodegradable, unlike my jokes.'),
      x('Kummittelen vanhoissa välilehdissä. Niitä on sinulla auki neljäkymmentä, joten viihdyn.', 'I haunt old tabs. You have forty of them open, so I feel at home.') ],
    hionta: [
      x('Lyhtyni valaisee kolme metriä. Lokitiedosto valaisee pidemmälle.', 'My lantern lights three metres. A log file lights further.'),
      x('Kuollutta koodia ei tarvitse pelätä. Se pitää vain poistaa.', 'Dead code is nothing to fear. It just needs deleting.'),
      x('Pimein nurkka on aina virheenkäsittelyssä. Käyn siellä ensin.', 'The darkest corner is always the error handling. I go there first.'),
      x('Liekki lepattaa kahden sinikäyrän summana. Aave saa olla tarkka.', 'The flame flickers as the sum of two sine waves. A ghost is allowed to be precise.') ],
    kirkkaus: [
      x('Kekrinä vainajille jätettiin ruokaa pöytään. Vanhoille projekteille voisi jättää edes README:n.', 'At Kekri food was left on the table for the departed. Old projects could at least be left a README.'),
      x('Usva ei peitä maisemaa vaan kertoo, mikä on lähellä. Rajaus on ystävällisyyttä.', 'Mist does not hide the landscape; it shows what is near. Leaving things out is a kindness.'),
      x('Sadonkorjuussa kysytään, mikä kannatti kylvää. Kysymys sopii myös vuoden viimeiseen iltaan.', 'At harvest one asks what was worth sowing. The question suits the last evening of the year too.'),
      x('Olin joskus idea. Moni meistä haamuista oli.', 'I was once an idea. Many of us ghosts were.') ] },
};
