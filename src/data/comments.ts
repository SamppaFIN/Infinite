// Neuvonantajien repliikit: jokaisesta projektista 3–5 kommenttia per neuvonantaja. Kohtaan saavuttaessa kukin sanoo yhden,
// ja neuvonantajaa klikkaamalla kuulee seuraavan. Loiste vitsailee, Hionta kertoo tekniikan ja Kirkkaus kysyy, mitä varten ja mitä puuttuu.
// Tekniset väitteet ovat repojen README-, agentti- ja package.json-tiedostoista (26.12.2026); vitsit ja pohdinnat ovat tulkintaa.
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
      x('Insinöörejä voi klikata, ja he sanovat joka kerta jotain muuta. Tunnistan idean, mutta en aio syyttää ketään.', 'You can click the engineers, and they say something different every time. I recognise the idea, but I will not accuse anyone.') ],
    hionta: [
      x('Punainen testi estää julkaisun. Se on halvin laatupäällikkö, jonka voi palkata.', 'A red test blocks the release. It is the cheapest quality manager you can hire.'),
      x('Sivut ovat staattisia, ja React herää vain demoissa. Pelkkää tekstiä lukeva ei lataa turhaa koodia.', 'The pages are static and React wakes up only in the demos. If you just read the text, you download no needless code.'),
      x('Uusin luku kertoo, miten tekoälyä valvotaan julkaisun jälkeen. Testi sanoo, että malli toimi eilen, valvonta sanoo, toimiiko se nyt.', 'The newest chapter is about monitoring an AI after release. A test says the model worked yesterday, monitoring says whether it works now.'),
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
      x('Nyt kilpailijatkin oppivat: kolmen kokoinen kaupunki tuottaa vähintään yhden tieteen päivässä. Alaraja pitää huolen, ettei kukaan jää kivikaudelle.', 'Now the rivals learn too: a city of three brings at least one science a day. The floor makes sure nobody is stuck in the stone age.'),
      x('Osoitteen perään voi kirjoittaa ?seed ja numeron, niin maailma on joka kerta sama. Vian voi toistaa eikä vain muistella.', 'Add ?seed and a number to the address and the world is the same every time. A bug can be repeated, not just remembered.'),
      x('Pelin säännöt on erotettu piirtämisestä, joten ne testataan Nodessa ilman selainta. Yhden päivän voi simuloida näkemättä pikseliäkään.', 'The rules are separated from the drawing, so they are tested in Node without a browser. A day can be simulated without a single pixel.'),
      x('Selaintestit ajetaan GitHubissa ilman näytönohjainta, ohjelmallisella piirrolla. Jos planeetta näkyy siellä, se näkyy missä vain.', 'The browser tests run on GitHub without a graphics card, with software rendering. If the planet shows there, it shows anywhere.') ],
    kirkkaus: [
      x('Sama idea kolmatta kertaa. Toisto on jääräpäisyyttä siihen asti, kunnes se onnistuu. Sen jälkeen sitä sanotaan visioksi.', 'The same idea for the third time. Repetition is stubbornness until it works. After that it is called vision.'),
      x('Aloitat sumusta ja näet vain sen, minkä olet itse tutkinut. Historia on aina ollut sellainen, kartat piirrettiin jälkikäteen.', 'You start in the fog and see only what you have explored. History was always like that; the maps were drawn afterwards.'),
      x('Sokea pelitestaaja ei näe suunnitelmia, vain pelin. Jokainen tekijä tarvitsisi sellaisen, mutta harva uskaltaa pyytää.', 'A blind playtester sees no plans, only the game. Every maker needs one, but few dare to ask.'),
      x('Viisi agenttia rakentaa uutta nopeammin kuin yksi ihminen ehtii pelata. Kuka päättää, milloin peli on valmis?', 'Five agents build faster than one person can play. Who decides when the game is finished?'),
      x('Ydinsota on nyt mahdollinen, ja kaatunut kilpailija pysyy kaatuneena. Toivottavasti tämä jää ainoaksi paikaksi, jossa sitä kokeillaan.', 'Nuclear war is now possible, and a fallen rival stays fallen. Let us hope this remains the only place where anyone tries it.') ] },
  '3dihminen': {
    loiste: [
      x('Klikkaa kohtaa, johon sattuu. Koodarilla se on niska. Aina se on niska.', 'Click where it hurts. For a coder it is the neck. It is always the neck.'),
      x('Kun zoomaat, iho väistyy ja lihakset tulevat esiin. Sama tapahtuu minulle saunassa, mutta hitaammin.', 'Zoom in and the skin steps aside to show the muscles. The same happens to me in the sauna, only slower.'),
      x('Mallilla on täydellinen ryhti. Se ei ole koskaan istunut etätöissä keittiön jakkaralla.', 'The model has perfect posture. It has never worked from home on a kitchen stool.'),
      x('Lihastohtori tuntee lihaksesi latinaksi. Minä tunnen ne nimillä ”tuo” ja ”AI”.', 'The muscle doctor knows your muscles in Latin. I know them as “that one” and “ouch”.'),
      x('Luuranko tanssii diskoa, robottia ja valssia. Se on ainoa meistä, jolla ei mene lihas kipeäksi seuraavana päivänä.', 'The skeleton dances disco, robot and waltz. It is the only one of us whose muscles are not sore the next day.') ],
    hionta: [
      x('Anatomiamalli kulkee kahden pakkauksen läpi, Dracon ja meshoptimizerin, ennen kuin se tulee puhelimeesi. Muuten odottaisit.', 'The anatomy model goes through two compressors, Draco and meshoptimizer, before it reaches your phone. Otherwise you would be waiting.'),
      x('Kerrokset kuoriutuvat zoomin mukaan, joten erillistä valikkoa ei tarvita. Kamera on samalla käyttöliittymä.', 'The layers peel away with the zoom, so no separate menu is needed. The camera doubles as the interface.'),
      x('Mallinkäsittelylle on oma testattu putkensa. README:n puuttuminen on silti mittaustulos: nolla merkkiä.', 'The model processing has its own tested pipeline. The missing README is still a measurement: zero characters.'),
      x('Verisuonet lisättiin luurangon tanssiin ja poistettiin seuraavana aamuna. Kun kokeilu on halpa ja peruminen helppoa, huonokin idea on hyödyllinen.', 'Blood vessels were added to the skeleton’s dance and removed the next morning. When trying is cheap and undoing easy, even a bad idea is useful.'),
      x('Anatomiamallilla on eri lisenssi kuin koodilla, ja ne pidetään eri kansioissa. Tylsä yksityiskohta, joka ratkaisee, voiko työtä käyttää uudelleen.', 'The anatomy model has a different licence from the code, and they live in separate folders. A dull detail that decides whether the work can be reused.') ],
    kirkkaus: [
      x('Kipu on tunne, jota kukaan muu ei näe. Tässä sille annetaan paikka ja nimi, ja jo se helpottaa puhumista.', 'Pain is a feeling nobody else can see. Here it gets a place and a name, and that alone makes it easier to talk about.'),
      x('Sovellus sanoo selvästi, ettei se ole lääkäri. Rajan piirtäminen on osa hyvää suunnittelua, ei pienellä präntättyä tekstiä.', 'The app says clearly that it is not a doctor. Drawing that line is part of good design, not small print.'),
      x('Lihas on usein viaton. Kipukohdassa näkyvät nyt myös hermot, jänteet ja limapussit, joten epäiltyjä on enemmän ja tuomio varovaisempi.', 'The muscle is often innocent. The pain point now also shows nerves, tendons and bursae, so there are more suspects and a more careful verdict.'),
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
      x('Peliin tuli kauppa, jossa maksetaan askelilla. Kävelin kolme korttelia ja ostin itselleni syyn kävellä vielä yhden.', 'The game got a shop where you pay with steps. I walked three blocks and bought myself a reason to walk one more.') ],
    hionta: [
      x('Yhdessäkään tiedostossa ei saa olla yli 400 riviä, ja skripti valvoo sitä. Siksi koodi pysyy luettavana, vaikka peli kasvaa.', 'No file may exceed 400 lines, and a script enforces it. That keeps the code readable while the game grows.'),
      x('Päiväbonus lasketaan kalenteripäivistä eikä käynneistä. Kymmenen kierrosta samana iltana on yhä yksi päivä.', 'The day bonus counts calendar days, not visits. Ten laps on the same evening is still one day.'),
      x('Androidille on sovellus, iPhonelle ei, ja peli sanoo sen nyt suoraan. Selvä ”ei” auttaa enemmän kuin epämääräinen ”ei vielä”.', 'There is an app for Android but not for iPhone, and the game now says so plainly. A clear “no” helps more than a vague “not yet”.'),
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
      x('Jokaisella hirviöllä on vihdoin kasvot. Aiemmin sinut söi kirjain, ja se tuntui henkilökohtaisemmalta.', 'Every monster finally has a face. You used to be eaten by a letter, and it felt more personal.'),
      x('Kaksikymmentäneljä hirviötä ei ollut koskaan ilmestynyt peliin. Nyt ne ilmestyvät, ja ne ovat odottaneet tätä pitkään.', 'Twenty-four monsters had never appeared in the game. Now they do, and they have been waiting for this for a long time.'),
      x('Kaupungissa on pankki, majatalo ja velhontorni, mutta ei hammaslääkäriä. Örkeistä sen kyllä näkee.', 'The town has a bank, an inn and a wizard’s tower but no dentist. You can tell by the orcs.') ],
    hionta: [
      x('Tasot syntyvät säännöistä: huoneita, käytäviä ja luolia. Vaikeus kasvaa kerroksen numerosta, joten sisältö ei lopu.', 'The levels come from rules: rooms, corridors and caves. Difficulty grows with the floor number, so the content never runs out.'),
      x('Myrkytys, sokeus ja sekaannus ovat kaikki samaa tilakonetta. Uuden vaikutuksen lisääminen on silloin rivi, ei projekti.', 'Poison, blindness and confusion are the same kind of state. Adding a new effect is then a line, not a project.'),
      x('Testejä on 267, ja ne kaikki menevät läpi. Ne pelaavat ilman selainta, joten luolaston voi tarkistaa näkemättä siitä vilaustakaan.', 'There are 267 tests, and all of them pass. They play without a browser, so the dungeon can be checked without seeing a glimpse of it.'),
      x('Kuvatiedostoja ei ole: hirviöt, esineet ja ruudut piirretään koodilla. Siksi hahmon päällä näkyy juuri se haarniska, joka sillä on.', 'There are no image files: monsters, items and tiles are drawn by code. That is why the hero shows exactly the armour being worn.'),
      x('Kymmenennen kerroksen jälkeen vaikeus on enää kaava. Sellaisen voi testata ilman peliä: laske kerros sata ja katso, onko luku järkevä.', 'After the tenth floor the difficulty is only a formula. You can test that without playing: work out floor one hundred and see if the number makes sense.') ],
    kirkkaus: [
      x('Pelin voi tallentaa ja ladata, joten virheen saa perua. Olisiko luolasto pelottavampi, jos ei saisi?', 'You can save and load, so a mistake can be undone. Would the dungeon be scarier if it could not?'),
      x('Pohjaa ei ole. Mitä pelaaja silloin tavoittelee? Ehkä vain sitä, että seuraava yritys on hiukan viisaampi.', 'There is no bottom. What is the player after, then? Perhaps only that the next try is slightly wiser.'),
      x('Peli makasi kesästä jouluun, ja sitten sen luo palattiin. Tauko ei ollut loppu vaan luolaston hiljaisin kerros.', 'The game lay still from summer to Christmas, and then someone came back to it. The break was not the end but the quietest floor of the dungeon.'),
      x('Violetin seinän takana on aarre, ja avain on muualla. Hyvä peli näyttää oven ennen kuin antaa syyn etsiä avainta.', 'There is treasure behind the purple wall, and the key is elsewhere. A good game shows the door before it gives you a reason to look for the key.'),
      x('Balrog kohdataan viidessä osassa. Vanha tarina toimii, koska vihollinen saa aikaa kasvaa pelaajan mielessä.', 'The Balrog is met in five parts. The old story works because the enemy gets time to grow in the player’s mind.') ] },
  webshop: {
    loiste: [
      x('Hyllyt täyttyivät: 24 tuotetta, ja muki leijuu keskellä huonetta. Olen odottanut tätä kesäkuusta.', 'The shelves filled up: 24 products, and a mug floats in the middle of the room. I have waited for this since June.'),
      x('Aurinko kulkee kaupassa oikean kellon mukaan. Kolmelta yöllä ostoskorini näytti surullisemmalta kuin minä.', 'The sun in the shop follows the real clock. At three in the morning my cart looked sadder than I did.'),
      x('Haku ymmärtää sanat ”lahja alle 50 €”. Se on myös tarkka kuvaus minusta syntymäpäivänäni.', 'The search understands “gift under €50”. That is also an accurate description of me on my birthday.'),
      x('Maksoin testikortilla, ja tilaus vahvistettiin. Mitään ei tule, mutta tilaushistoria näyttää siltä kuin olisin varakas.', 'I paid with the test card, and the order was confirmed. Nothing will come, but my order history makes me look wealthy.'),
      x('Mukin nimi on Usva. Minulla on kotona muki, jonka nimi on Se toinen.', 'The mug is called Usva, Mist. At home I have a mug called The Other One.') ],
    hionta: [
      x('3D kevenee hitaalla laitteella ja vaihtuu kuvaan, jos se ei toimi lainkaan. Kaupassa tuotteen pitää näkyä aina.', 'The 3D gets lighter on a slow device and turns into an image if it does not work at all. In a shop the product must always be visible.'),
      x('Testimaksu ei kysy eikä lähetä korttitietoja. Demossa paras tietoturva on tieto, jota ei koskaan pyydetä.', 'The test payment neither asks for nor sends card details. In a demo the best security is data you never request.'),
      x('Maksun tila kannattaa lukea Stripen webhookista eikä selaimen paluuosoitteesta. Asiakas voi sulkea välilehden, mutta raha liikkuu silti.', 'Read the payment status from Stripe’s webhook, not from the browser’s return address. The customer may close the tab, but the money still moves.'),
      x('Prisma, Supabase ja semanttinen haku odottavat kansioissaan, eikä demo käytä niitä. README sanoo sen, joten kukaan ei etsi vikaa väärästä paikasta.', 'Prisma, Supabase and semantic search wait in their folders, and the demo does not use them. The README says so, so nobody looks for a bug in the wrong place.'),
      x('Sama kellonaika ohjaa sekä 3D-valoja että sivun värejä. Yksi lähde ja kaksi näkymää, jotka eivät voi olla eri mieltä.', 'The same time of day drives both the 3D lights and the page colours. One source and two views that cannot disagree.') ],
    kirkkaus: [
      x('Tuotteet seisovat samassa valossa eivätkä laatikoissa vierekkäin. Esinettä katsoo toisin, kun sillä on varjo.', 'The products stand in the same light instead of boxes side by side. You look at a thing differently when it has a shadow.'),
      x('Kauppa, jossa mitään ei veloiteta, on lähellä museota. Siellä saa ihastua ilman seurauksia.', 'A shop where nothing is charged is close to a museum. You may fall in love there without consequences.'),
      x('Verkkokaupassa kukaan ei tervehdi. Ehkä siksi hyvä haku tuntuu ystävälliseltä.', 'Nobody greets you in a web shop. Perhaps that is why good search feels friendly.'),
      x('Pohja odotti puoli vuotta jotakin myytävää, ja sitten tuli muki. Arkinen esine teki siitä kaupan.', 'The template waited half a year for something to sell, and then came a mug. An everyday object made it a shop.'),
      x('Selaimessa laskettuun summaan ei saa luottaa, sanoo ohje. Luottamuksesta puhutaan harvoin kaupassa noin suoraan.', 'A sum computed in the browser must not be trusted, says the guide. Trust is rarely discussed so openly in a shop.') ] },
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
      x('Napautin ikkunaa rytmissä, ja se syttyi. Kotona samalla tekniikalla sai vain huoltomiehen paikalle.', 'I tapped the window in rhythm and it lit up. At home the same technique only got me the repairman.'),
      x('Keskellä on aurinko, joka hiipuu hudeistani. Olen nyt soittanut kolme auringonlaskua.', 'In the middle is a sun that fades when I miss. I have now performed three sunsets.'),
      x('Rennossa pelissä on enemmän aikaa eikä valo lopu. Pyysin samoja ehtoja työsopimukseen.', 'Relaxed mode has more time and the light never runs out. I asked for the same terms in my employment contract.'),
      x('Kirkon ikkunat, basso ja kellot. Ensimmäinen konsertti, jossa saa hakata lasia.', 'Church windows, bass and bells. The first concert where you are allowed to bang on the glass.'),
      x('”Liian aikaisin”, sanoo peli. Kukaan muu ei ole koskaan syyttänyt minua siitä.', '“Too early,” says the game. Nobody has ever accused me of that before.') ],
    hionta: [
      x('Musiikki, valonsäde ja osumat lukevat samaa äänikelloa. Täsmällinen osuma on enintään 55 millisekunnin päässä iskusta.', 'The music, the beam and the hits all read the same audio clock. A spot-on hit lands within 55 milliseconds of the beat.'),
      x('Säännöt toimivat ilman selainta. Testissä virheetön pelaaja soittaa kaikki neljä kappaletta, ja tuloksen pitää olla tasan sata prosenttia.', 'The rules run without a browser. In the tests a flawless player plays all four pieces, and the result must be exactly one hundred per cent.'),
      x('Nuotit ovat dataa: 0:38 tarkoittaa askelta nolla ja säveltä 38. Kokonainen kappale mahtuu kolmelle riville.', 'The notes are data: 0:38 means step zero, pitch 38. A whole piece fits on three lines.'),
      x('Ikkuna piirretään uudelleen vain, kun jokin ruutu syttyy. Muun ajan liikkuu pelkkä säde, ja puhelimelle jää vähemmän työtä.', 'The window is redrawn only when a pane lights up. The rest of the time only the beam moves, which leaves less work for the phone.'),
      x('Lattian värivalo on 150 pikselin kuva, joka venytetään leveäksi. Venytys hoitaa suurimman osan pehmennyksestä.', 'The coloured light on the floor is a 150-pixel picture stretched wide. The stretching does most of the softening.') ],
    kirkkaus: [
      x('Jokainen osuma jää soimaan. Lopussa et enää kuuntele peliä vaan kaikkea, minkä teit oikein.', 'Every hit keeps playing. By the end you are no longer listening to the game but to everything you got right.'),
      x('Lasi on pimeä, kunnes joku tuo valon sen taakse. Tunnen ihmisiä, joille käy samoin.', 'Glass is dark until someone brings a light behind it. I know people like that.'),
      x('Ohi mennyt ruutu tulee vastaan seuraavalla kierroksella. Kuinka harvoin meille luvataan, että oikea hetki palaa?', 'A pane you missed comes round again on the next lap. How often are we promised that the right moment will return?'),
      x('Vanhasta pelistä jätettiin pois sade, vaarat ja yllätykset. Vasta sitten rytmin kuuli.', 'The rain, the hazards and the surprises of the old game were left out. Only then could you hear the rhythm.'),
      x('Ensimmäisen kierroksen saa vain kuunnella. Mitä ymmärtäisimme, jos keskustelutkin alkaisivat niin?', 'On the first lap you may simply listen. What would we understand if conversations began that way too?') ] },
  'nlp-ai': {
    loiste: [
      x('Terapeutit ovat nyt tarotkortteja. Valitsin Kuun, ja Freud kysyi heti, miksi en valinnut Aurinkoa.', 'The therapists are now tarot cards. I picked the Moon, and Freud asked at once why I had not picked the Sun.'),
      x('Narri on Kalle, kotipsykiatri 80-luvulta, ja hän teitittelee. Noin kohteliaasti minulle on puhunut viimeksi pankinjohtaja.', 'The Fool is Kalle, a home psychiatrist from the 80s, and he is very formal. The last one to address me so politely was a bank manager.'),
      x('Kuolema ja Hirtetty mies jätettiin pakasta pois. Kumpikaan ei ole tunnettu hyvänä kuuntelijana.', 'Death and the Hanged Man were left out of the deck. Neither is known as a good listener.'),
      x('Terapia-ajan sai heti eikä puolen vuoden päästä. Epäilin huijausta.', 'I got a therapy appointment at once, not in six months. I suspected a scam.'),
      x('Lopuksi saa kolme korttia mukaan. Hammaslääkäriltä olen saanut vain tarran.', 'At the end you get three cards to take with you. All I ever got from the dentist was a sticker.') ],
    hionta: [
      x('Oletuksena vastaa pieni ohjelma laitteella, ilman avainta ja ilman verkkoa. Tekoäly on lisäosa eikä edellytys.', 'By default a small program answers on the device, with no key and no network. The AI is an add-on, not a requirement.'),
      x('Kriisintunnistus mitattiin myös lauseilla, joita sääntöjä tehdessä ei käytetty: 30 hätäviestistä löytyi 11. Luku on heikko, ja siksi on tärkeää, että se on kirjattu.', 'Crisis detection was also measured with sentences not used in making the rules: 11 of 30 distress messages were found. The figure is poor, and that is why it matters that it is written down.'),
      x('Turhat hälytykset putosivat 13:sta yhteen. Testi kaatuu, jos tulos heikkenee, joten parannus ei hiivu huomaamatta.', 'False alarms fell from 13 to one. A test fails if the result gets worse, so the improvement cannot fade unnoticed.'),
      x('Riippuvuuksia ja käännösvaihetta ei ole, ja korttien kuvitus on koodilla piirrettyä SVG:tä. Kerran ladattu sovellus toimii myös ilman verkkoa.', 'There are no dependencies and no build step, and the card art is SVG drawn by code. Once loaded, the app also works offline.'),
      x('Kallen alkuperäiset kysymykset on lukittu testillä sanasta sanaan. Harva teksti saa yhtä hyvän suojan.', 'Kalle’s original questions are locked word for word by a test. Few texts get protection this good.') ],
    kirkkaus: [
      x('Kone ei väsy kuuntelemaan, mutta se ei myöskään huolestu. Juuri huoli erottaa terapeutin seinästä.', 'A machine never tires of listening, but it never worries either. Worry is exactly what separates a therapist from a wall.'),
      x('Kriisiapu on nyt punaisena nappina sivun ylälaidassa. Raja ihmisen ja koneen välillä näkyy ennen ensimmäistä sanaa.', 'Crisis help is now a red button at the top of the page. The line between human and machine shows before the first word.'),
      x('Kotipolku on pakka ihmiselle, jonka muisti on hauras. Siinä mikään ei testaa muistia, ja se on hoivaa pienimmässä muodossaan.', 'Kotipolku is a deck for someone whose memory is fragile. Nothing in it tests memory, and that is care in its smallest form.'),
      x('Kortti ei ennusta mitään, se vain antaa kuvan, josta aloittaa. Moni keskustelu tarvitsee juuri sen verran apua.', 'A card predicts nothing; it only gives a picture to start from. Many conversations need exactly that much help.'),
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
      x('Karttamerkit jumittuivat kulmaan, koska animaatio ja kartta siirsivät samaa ominaisuutta. Korjaus odottaa omassa haarassaan, joten pelaaja ei näe sitä vielä.', 'Map markers got stuck in the corner because the animation and the map moved the same property. The fix waits on its own branch, so players do not see it yet.'),
      x('Kartta, sijainti ja karttamerkit ovat kukin omassa tiedostossaan. Rakenne oli kunnossa jo luonnoksessa.', 'Map, location and map markers each have their own file. The structure was already sound in the sketch.'),
      x('Puhelimen sijainti heittää helposti kymmeniä metrejä. Jokainen GPS-peli on ensin kohinansuodatin ja vasta sitten peli.', 'A phone’s location is easily off by tens of metres. Every GPS game is first a noise filter and only then a game.'),
      x('Projektin tiedoissa on kentät myös vaikutukselle ja tarkoitukselle. Koneluettava otsake on hyvä tapa, vaikka arvot olisivat runoutta.', 'The project’s metadata has fields for impact and purpose too. A machine-readable header is a good habit even when the values are poetry.'),
      x('Seuraajassa kartta vaihtui heksoihin ja säännöt eristettiin omaan pakettiin. Juuri ne kaksi asiaa tästä puuttuivat.', 'In the successor the map moved to hexes and the rules got a package of their own. Those are the two things this one lacked.') ],
    kirkkaus: [
      x('Yli vuoden hiljaisuuden jälkeen luonnokseen palattiin jouluaattona. Vanhaan kirjeeseen voi vastata myöhäänkin.', 'After more than a year of silence, someone returned to the sketch on Christmas Eve. An old letter can be answered late.'),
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
      x('Hallitus sai joulutodistuksen, ja keskiarvo on 6,3. Minun todistuksessani luki vain ”osallistuu”.', 'The government got a Christmas report card with an average of 6.3. Mine only said “takes part”.'),
      x('Neljä lupausta 25:stä toteutui kokonaan. Ne on varmaan kehystetty eduskunnan käytävälle.', 'Four promises out of 25 were kept in full. They are probably framed in a corridor of Parliament.'),
      x('Rivejä voi suodattaa hallituksen mukaan. Kokeile ensin omaa suosikkiasi, niin tiedät, miltä nöyryys tuntuu.', 'You can filter by government. Try your favourite first and you will know what humility feels like.') ],
    hionta: [
      x('Sisältö on JSON-tiedostoissa, ja lukumäärät ja keskiarvo lasketaan niistä. Käsin päivitetty summa on lopulta aina väärä.', 'The content is in JSON files, and the counts and the average are computed from them. A sum updated by hand always ends up wrong.'),
      x('Jokaisella väitteellä on linkki lähteeseen. Jos lähteestä on luettu vain tiivistelmä, datassa on siitä merkintä, ja sellaisia on vielä 28.', 'Every claim links to its source. If only a summary of the source has been read, the data marks it, and 28 such marks remain.'),
      x('Tulos arvioidaan hallituksen omaa tavoitetta vasten eikä arvioijan. Se on ainoa mitta, jonka lukija voi tarkistaa.', 'The outcome is judged against the government’s own goal, not the judge’s. It is the only measure a reader can check.'),
      x('Näytön vahvuus on oma kenttänsä: vahva, kohtalainen tai heikko. Epävarmuus kuuluu dataan eikä alaviitteeseen.', 'The strength of evidence has its own field: strong, moderate or weak. Uncertainty belongs in the data, not in a footnote.'),
      x('Yksi päätös 25:stä on neljä prosenttiyksikköä. Näin pienessä aineistossa yksi ruutu kertoo enemmän kuin keskiarvo.', 'One decision out of 25 is four percentage points. In a set this small, a single square tells more than the average.') ],
    kirkkaus: [
      x('Kuka päättää, milloin lupaus on täytetty? Mittarin valinta on politiikkaa, vaikka grafiikka näyttää neutraalilta.', 'Who decides when a promise is kept? Choosing the measure is politics, even when the graphic looks neutral.'),
      x('Muistaminen on kansalaisen hiljaisin valta. Tämä sivu muistaa puolestasi.', 'Remembering is a citizen’s quietest power. This page remembers for you.'),
      x('Mielipide on omassa kentässään, erillään siitä, mitä tapahtui. Keskustelu muuttuisi paljon, jos ihmisetkin puhuisivat niin.', 'Opinion has a field of its own, apart from what happened. Conversation would change a lot if people talked that way too.'),
      x('Osittain toteutunut on arvosanoista kiinnostavin. Siinä joku yritti ja jokin tuli vastaan.', 'Partly kept is the most interesting grade. Someone tried, and something got in the way.'),
      x('Mitä luvattiin niille, jotka eivät äänestäneet? Sitä saraketta ei ole missään.', 'What was promised to those who did not vote? No table has that column.') ] },
  resonance: {
    loiste: [
      x('Levy käski lepäämään, ja tottelin heti. Harvoin olen ollut sovelluksen kanssa näin samaa mieltä.', 'The plate told me to rest, and I obeyed at once. I have rarely agreed with an app this much.'),
      x('Tuhansia hiekanjyviä eikä yhtään kengässä. Paras rantaloma tähän mennessä.', 'Thousands of grains of sand and not one in my shoe. The best beach holiday so far.'),
      x('Viimeisellä levyllä riittää, ettei tee mitään. Olen harjoitellut koko ikäni, ja silti se vei puoli minuuttia, koska nenä kutisi.', 'On the last plate it is enough to do nothing. I have trained for this all my life, and it still took half a minute because my nose itched.'),
      x('Liu’utin sormea ylös ja alas ja kuulostin avaruusalukselta, joka etsii parkkipaikkaa.', 'I slid my finger up and down and sounded like a spaceship looking for a parking spot.'),
      x('Hiekka järjestyy, kun lakkaan yrittämästä. Kokeilin samaa keittiöön, mutta tiskit eivät ole fysiikkaa.', 'The sand tidies itself when I stop trying. I tried the same in the kitchen, but dishes do not do physics.') ],
    hionta: [
      x('Soittajan ja levyn sävel soivat oikeasti yhtä aikaa. Kahden hertsin ero kuuluu kahtena sykäyksenä sekunnissa, eikä sitä tarvitse jäljitellä.', 'The player’s tone and the plate’s tone really sound together. A two-hertz difference is heard as two pulses a second, with nothing to fake.'),
      x('Jokainen jyvä vierii kohti viivaa, jolla levy ei liiku. Jyviä on puhelimessa 6 500 ja tietokoneella 9 000.', 'Every grain rolls towards a line where the plate does not move. There are 6,500 grains on a phone and 9,000 on a computer.'),
      x('Levy tarttuu säveleen vajaan puolisävelaskeleen päästä. Testi varmistaa, etteivät kahden sävelen alueet mene päällekkäin.', 'The plate catches a tone from just under a semitone away. A test makes sure that no two tones’ ranges overlap.'),
      x('Viisi pientä tiedostoa, ei riippuvuuksia eikä käännösvaihetta. Yksitoista testiä ajetaan ennen jokaista julkaisua.', 'Five small files, no dependencies and no build step. Eleven tests run before every release.'),
      x('Kuviot lasketaan levyn muodosta, niitä ei ole mitattu oikeasta levystä. README sanoo sen suoraan, ja niin pitääkin.', 'The figures are calculated from the plate’s shape, not measured from a real plate. The README says so plainly, as it should.') ],
    kirkkaus: [
      x('Liikkuva sormi ei saa kuviota, vaikka se kulkisi oikean sävelen yli. Kuinka monen asian ohi olen itse kiirehtinyt?', 'A moving finger gets no figure, even if it passes over the right tone. How many things have I hurried past myself?'),
      x('Solfeggio-taajuuksien parantavasta voimasta ei ole vahvaa näyttöä, ja sovellus kertoo sen itse. Hiljaisuus ei tarvitse lupauksia.', 'There is no strong evidence that Solfeggio frequencies heal, and the app says so itself. Silence needs no promises.'),
      x('Löydetty kuvio jää levyyn uuden alle. Muistikin on sellainen: vanha ei katoa, se vain himmenee.', 'A figure you have found stays on the plate beneath the new one. Memory is like that too: the old does not vanish, it only dims.'),
      x('Kun irrotat sormen, mikään ei nollaudu. Se hiipuu hitaasti, ja ehdit palata.', 'When you lift your finger, nothing resets. It fades slowly, and you have time to come back.'),
      x('Hiekka kertyy sinne, missä mikään ei liiku. Ehkä ajatuksetkin asettuvat niin.', 'Sand gathers where nothing moves. Perhaps thoughts settle the same way.') ] },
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
      x('Johdin Suomea ja nostin eläkeikää. Vaalit tulivat neljän vuoden päästä, ja kiitos oli lyhyt.', 'I led Finland and raised the retirement age. The election came four years later, and the thanks were brief.'),
      x('Aikajana alkaa vuodesta 1800. Silloinkin joku kysyi, milloin remontti valmistuu.', 'The timeline starts in 1800. Even then someone was asking when the roadworks would be finished.'),
      x('Seurasin yhtä pistettä koko sen elämän ajan. Se ei tiennyt, että joku katsoi, ja silti se käyttäytyi oikein hyvin.', 'I followed one dot for its whole life. It did not know anyone was watching, and still it behaved very well.') ],
    hionta: [
      x('Testit vertaavat väkilukua tilastoon joka vuosi 1800–2024. Toinen testi varmistaa, ettei kukaan asu järvessä.', 'Tests compare the population with the statistics for every year from 1800 to 2024. Another test makes sure nobody lives in a lake.'),
      x('Oletukset on nyt kirjattu: mikä osa ohjataan tilastolla ja mikä syntyy mallista. Tulosta voi siis epäillä oikeasta kohdasta.', 'The assumptions are now written down: what is steered by statistics and what comes from the model. So you can doubt the result in the right place.'),
      x('Sama siemenluku antaa saman historian. Ilman sitä kahden vaihtoehdon vertailu olisi vain kahden sattuman vertailua.', 'The same seed gives the same history. Without it, comparing two alternatives would only be comparing two coincidences.'),
      x('Yksi piste on sata ihmistä, joten nyky-Suomi on noin 56 000 pistettä. Näytönohjain piirtää ne, ja varalla on tavallinen piirtopinta.', 'One dot is a hundred people, so present-day Finland is about 56,000 dots. The graphics card draws them, with a plain canvas in reserve.'),
      x('Tilastoarviot ovat omassa JSON-tiedostossaan. Luvut voi päivittää koskematta malliin, ja vanhan version voi aina verrata uuteen.', 'The statistical estimates are in a JSON file of their own. You can update the numbers without touching the model and always compare old with new.') ],
    kirkkaus: [
      x('Tilastossa jokainen piste oli joku. Simulaatio on hyvä renki, jos sen muistaa.', 'In statistics every point was somebody. A simulation is a good servant if you remember that.'),
      x('Säätimet antavat vallan tunteen, jota yhdelläkään hallituksella ei ole ollut. Oppi on siinä, miten vähän ne auttavat.', 'Sliders give a sense of power no government has ever had. The lesson is how little they help.'),
      x('Mitä tästä mallista puuttuu? Kaikki, mitä ei voi laskea: luottamus, häpeä ja sauna.', 'What is missing from this model? Everything you cannot count: trust, shame and the sauna.'),
      x('Vuoden 1939 voi valita toisin, ja todellinen historia kulkee vieressä vertailuna. Se ei lohduta, mutta se näyttää, kuinka kapeita hetket olivat.', 'You can choose 1939 differently, and real history runs alongside for comparison. It does not comfort, but it shows how narrow the moments were.'),
      x('Sodan aikana pisteet siirtyvät rajalle, ja osa ei palaa. Kartta sanoo sen hiljempaa kuin mikään luku.', 'During the war dots move to the border, and some do not return. The map says it more quietly than any number.') ] },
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
      x('Avainta ei tarvita: ilman sitä demo vastaa valmiilla vastauksilla. Oikeasti selaimessa toimiva versio aiheesta on nyt RAG-leikkikentässä.', 'No key is needed: without one the demo gives prepared answers. A version of the idea that really runs in the browser is now in the RAG playground.'),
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
      x('Toimivassa työtilassa on pasianssi ja miinaharava. Vuosi 2030 on siis kuin 1995, mutta kauniimpi.', 'The working desktop has solitaire and minesweeper. So 2030 is like 1995, only prettier.') ],
    hionta: [
      x('Eleet tunnistaa laskukaava, ei tekoäly. Viivan käännökset lasketaan yhteen: yli 250 astetta ja päät lähekkäin tarkoittaa ympyrää.', 'A formula recognises the gestures, not AI. The turns of the line are added up: over 250 degrees with the ends close together means a circle.'),
      x('Jokainen konsepti ladataan vasta, kun sen avaa. Etusivulla ei ole vielä lainkaan Three.js:ää.', 'Each concept loads only when you open it. The front page has no Three.js at all yet.'),
      x('Puhelimessa valoa taittava lasi vaihtuu pelkkään läpikuultavaan pintaan. Näyttää lähes samalta, ja akku kiittää.', 'On a phone the light-bending glass is swapped for a plain translucent surface. It looks almost the same, and the battery is grateful.'),
      x('API-avain lähtee selaimesta vain Anthropicille ja säilyy oletuksena välilehden ajan. Ohje neuvoo silti käyttämään avainta, jolla on pieni kulukatto.', 'The API key leaves the browser only for Anthropic and by default lasts as long as the tab. The guide still advises a key with a small spending limit.'),
      x('Työtilan säännöt, laskin, eleet ja auringon korkeus ovat puhtaita funktioita, ja niillä on testit. Näkymä saa olla villi, kun logiikka on tylsää.', 'The desktop’s rules, calculator, gestures and sun height are pure functions, and they have tests. The view may be wild when the logic is boring.') ],
    kirkkaus: [
      x('Seitsemän vastausta samaan kysymykseen: mitä jää jäljelle, kun ikkunat ja valikot otetaan pois? Ehkä huomio.', 'Seven answers to one question: what is left when windows and menus are taken away? Attention, perhaps.'),
      x('Ympäristö kertoo, miksi näyttö näyttää siltä kuin näyttää. Laite, joka mukautuu perustelematta, olisi vain arvaamaton.', 'Ympäristö explains why the display looks the way it does. A device that adapts without giving reasons would only be unpredictable.'),
      x('Piirretty ele on kaunis, kunnes käsi vapisee. Onneksi samat teot löytyvät yhä napeista.', 'A drawn gesture is beautiful until the hand trembles. Luckily the same actions are still there as buttons.'),
      x('Agentti kysyy sinulta, kun päätös on sinun. Vaikeinta on tietää, mitkä päätökset haluaa pitää itsellään.', 'The agent asks you when the decision is yours. The hardest part is knowing which decisions you want to keep.'),
      x('Työtilassa jokainen teko on hetki, johon voi palata. Kumoaminen on koneen tapa antaa anteeksi.', 'In the desktop every action is a moment you can return to. Undo is a machine’s way of forgiving.') ] },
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
  'toisen-nahoissa': {
    loiste: [
      x('Valitsin koiran. Se tietää jokaisen salaisuuden, eikä kukaan kysy siltä mitään. Unelmatyö.', 'I chose the dog. It knows every secret and nobody asks it anything. A dream job.'),
      x('Vauvan maailma on puoli metriä korkea. Sieltä löytyi kaikki, mitä minulta on kadonnut vuodesta 2009.', 'The baby’s world is half a metre high. That is where I found everything I have lost since 2009.'),
      x('Palaverissa pysytään hereillä räpäyttämällä silmiä välilyönnillä. Harjoittelin tätä vuosia ennen kuin siitä tehtiin peli.', 'In the meeting you stay awake by blinking with the space bar. I practised this for years before anyone made it a game.'),
      x('Kolmas avaamaton kirje on häätö. Siksi avaan kaikki kirjeet, paitsi ne, joissa on ikkuna.', 'The third unopened letter is an eviction. That is why I open every letter, except the ones with a window.'),
      x('Jouluun pääsee yhdellä napilla. Oikeasti siihen menee vuosi ja kolme palaveria pikkujouluista.', 'One button takes you to Christmas. In real life it takes a year and three meetings about the office party.') ],
    hionta: [
      x('Noin puolitoista megatavua koodia ilman käännösvaihetta ja ilman testejä. Ensimmäisestä kannattaa pitää kiinni, toisesta ei.', 'About one and a half megabytes of code with no build step and no tests. The first is worth keeping, the second is not.'),
      x('Jokaisella on oma käsityksensä jokaisesta, eikä se ole sama molempiin suuntiin. Tietorakenteena se on taulukko, jossa rivi katsoo ja sarake on katsottavana.', 'Everyone has their own view of everyone, and it is not the same in both directions. As a data structure it is a table where the row looks and the column is looked at.'),
      x('Kun käännös puuttuu, peli näyttää suomenkielisen tekstin. Virhe näkyy pelaajalle vieraana sanana eikä tyhjänä nappina.', 'When a translation is missing, the game shows the Finnish text. The player sees a foreign word instead of an empty button.'),
      x('Tallennuksessa on aina suomi, ja muut kielet tulevat vasta näytölle. Siksi kielen voi vaihtaa kesken pelin.', 'The saved game is always in Finnish, and other languages appear only on screen. That is why you can change the language mid-game.'),
      x('Taksin reitin laskee reitinhaku, mutta rattia kääntää pelaaja. Laskenta ja ohjaus on pidetty erillään, joten kumpaakin voi korjata rikkomatta toista.', 'A route search works out the taxi’s way, but the player turns the wheel. Calculation and steering are kept apart, so either can be fixed without breaking the other.') ],
    kirkkaus: [
      x('Keskustelun jälkeen voi hypätä toisen päähän ja kuulla saman hetken sieltä. Harvoin saa tietää niin tarkasti, mitä jätti huomaamatta.', 'After a conversation you can jump into the other head and hear the same moment from there. One rarely learns so exactly what one missed.'),
      x('Toimitusjohtaja allekirjoittaa listan, ja joku muu saa kirjeen. Peli antaa käydä kummankin nahoissa saman päivän aikana.', 'The CEO signs a list, and someone else gets a letter. The game lets you be in both skins on the same day.'),
      x('Kukaan kaupungissa ei tiedä koko tarinaa, koska jokainen askel kuuluu eri ihmiselle. Niin on kaikissa kaupungeissa.', 'Nobody in the town knows the whole story, because each step belongs to a different person. It is so in every town.'),
      x('Edellinen ihminen jatkaa päiväänsä, kun lähdet hänestä. Se on pelin hiljaisin ajatus ja ehkä tärkein.', 'The previous person goes on with their day when you leave them. It is the quietest idea in the game and perhaps the most important.'),
      x('Asema vaihtuu, ja samalla vaihtuu se, mitä muut sinussa näkevät. Kuinka monta ihmistä olet itse nähnyt vain aseman läpi?', 'Your position changes, and so does what others see in you. How many people have you seen only through their position?') ] },
  venho: {
    loiste: [
      x('Kääntymishetki lasketaan soutunopeudella 3,5 kilometriä tunnissa. Minulla se on myös juoksunopeus.', 'The turning point is calculated at a rowing speed of 3.5 kilometres an hour. For me that is also running speed.'),
      x('Veneen lukko avataan pitämällä sitä painettuna. Sama ote kuin kaupan viimeisestä suklaapatukasta.', 'The boat lock opens when you press and hold. The same grip as on the last chocolate bar in the shop.'),
      x('Veneet ovat keksittyjä, joten yksikään niistä ei vuoda. Parempaa venekauppaa ei ole tehty.', 'The boats are made up, so not one of them leaks. There has never been a better boat deal.'),
      x('Kun omistajalla ei ole murheita, sivulla lukee ”Kaikki on kunnossa”. Haluan saman tekstin kotioveen.', 'When the owner has no worries, the page says “Everything is fine”. I want the same sign on my front door.'),
      x('Jos tuulesta ei ole tietoa, sovellus ei sano siitä mitään. Sukujuhlissa olen nähnyt, mitä muuten tapahtuu.', 'If nothing is known about the wind, the app says nothing about it. At family parties I have seen what happens otherwise.') ],
    hionta: [
      x('Toiveen voi kirjoittaa omin sanoin, ja säännöt tulkitsevat sen laitteessa. Aika, henkilömäärä ja hinta ovat niin rajattu sanasto, ettei kielimallia tarvita.', 'You can write a wish in your own words, and rules interpret it on the device. Time, headcount and price are such a narrow vocabulary that no language model is needed.'),
      x('Vene tulee kartalle vasta, kun siinä on lukko. Liiketoimintamalli ja tietomalli ovat tässä sama sääntö.', 'A boat appears on the map only once it has a lock. Here the business model and the data model are the same rule.'),
      x('Testit käyttävät oikeaa PostgreSQL-tietokantaa eivätkä jäljitelmää. Päällekkäinen varaus on juuri se kohta, jossa jäljitelmä valehtelisi.', 'The tests use a real PostgreSQL database, not an imitation. A double booking is exactly where an imitation would lie.'),
      x('Vuokralla olevan veneen sijainnin näkee kaksi ihmistä, ja reitti poistetaan 30 päivän jälkeen. Yksityisyys on kirjattu sääntöihin eikä lupauksiin.', 'Two people can see where a rented boat is, and the route is deleted after 30 days. Privacy is written into the rules, not into promises.'),
      x('Repossa asuu käyttötestaaja, joka ei saa lukea koodia eikä README:tä. Se kertoo vain, mitä näki, ja kahden kierroksen löydöt on jo korjattu.', 'A usability tester lives in the repo and may not read the code or the README. It tells only what it saw, and the findings of two rounds are already fixed.') ],
    kirkkaus: [
      x('Vesillä näytöllä on yksi asia kerrallaan, tavallisesti hetki, jolloin pitää kääntyä. Järvelle mennään, jotta kaikki muu unohtuisi.', 'On the water the screen shows one thing at a time, usually the moment to turn back. People go out on a lake to forget everything else.'),
      x('Rannalla makaa vene, jota kukaan ei souda, ja vähän kauempana asuu ihminen, joka haluaisi soutaa. Välistä puuttui vain lukko.', 'A boat nobody rows lies on the shore, and a little further away lives someone who would like to row. Only a lock was missing between them.'),
      x('Kokeellinen rajapinta antaa tekoälyn täyttää ehdotuksen, mutta varauksen vahvistaa ihminen. Raja on vedetty oikeaan kohtaan.', 'An experimental interface lets an AI fill in the suggestion, but a person confirms the booking. The line is drawn in the right place.'),
      x('Omistaja päättää hinnan ja saa vuokran itselleen. Alusta myy lukon eikä asetu väliin.', 'The owner sets the price and keeps the rent. The platform sells a lock and does not step in between.'),
      x('Palvelu alkaa toimia, kun ensimmäinen naapuri antaa veneensä vieraalle. Sitä kohtaa ei voi ohjelmoida.', 'The service starts to work when the first neighbour lends a boat to a stranger. That part cannot be programmed.') ] },
  ajanvaraus: {
    loiste: [
      x('Kirjoitin ”sauna perjantaina kuudelta”, ja botti ymmärsi heti. Taloyhtiön ilmoitustaulu ei ole vastannut minulle kertaakaan.', 'I wrote “sauna on Friday at six”, and the bot understood at once. The notice board in the hallway has never answered me.'),
      x('Teemat ovat Timantti, Titaani ja Kulta. Pesutupa ei ole koskaan tuntunut näin kalliilta.', 'The themes are Diamond, Titanium and Gold. The laundry room has never felt this expensive.'),
      x('Peräkärryn voi varata lauantaiksi. Niin ajattelivat kaikki muutkin, ja siksi tämä botti on olemassa.', 'You can book the trailer for Saturday. So thought everyone else, and that is why this bot exists.'),
      x('Botti pyytää aina vahvistuksen napilla. Se ei luota minuun, ja me molemmat tiedämme syyn.', 'The bot always asks for confirmation with a button. It does not trust me, and we both know why.'),
      x('Etusivu kysyy ”Mitä varataan?”. Varasin kerhohuoneen ja mietin vasta sitten, mitä kerho tekee.', 'The front page asks “What shall we book?”. I booked the clubroom and only then wondered what the club does.') ],
    hionta: [
      x('Tarkistus ja tallennus ovat yksi jakamaton toimenpide, ja tietokanta torjuu päällekkäisyyden vielä itsekin. Kaksi lukkoa samassa ovessa on tässä oikea määrä.', 'Checking and saving are one indivisible step, and the database rejects an overlap on its own as well. Two locks on the same door is the right number here.'),
      x('Riippuvuuksia on nolla: palvelin, tietokanta ja testit tulevat Noden mukana. Päivitettävää on siis tasan yksi asia.', 'There are zero dependencies: server, database and tests come with Node. So there is exactly one thing to update.'),
      x('Kaikki ajat ovat Suomen aikaa, ja kellojen siirto on otettu huomioon. Kaksi kertaa vuodessa se on varauksen ja riidan välinen ero.', 'All times are Finnish time, and daylight saving is taken into account. Twice a year that is the difference between a booking and an argument.'),
      x('Kokeiluversio käyttää samaa ydintä kuin palvelin. Kun demo toimii, tiedetään samalla jotain oikeasta ohjelmasta.', 'The trial version uses the same core as the server. When the demo works, you also learn something about the real program.'),
      x('README kertoo, miten henkilökohtaisen rajan voi kiertää toisella selaimella. Heikko kohta on helpompi korjata, kun se on kirjoitettu muistiin.', 'The README tells how a second browser gets around the personal limit. A weak spot is easier to fix once it is written down.') ],
    kirkkaus: [
      x('Teksti ei koskaan varaa yksin, vaan ihminen vahvistaa. Kone saa ymmärtää väärin, kun se ei saa päättää.', 'Text never books on its own; a person confirms. A machine may misunderstand as long as it may not decide.'),
      x('Yhteinen sauna vaatii enemmän luottamusta kuin oma. Kalenteri on tapa kirjoittaa se muistiin.', 'A shared sauna takes more trust than your own. A calendar is a way to write that down.'),
      x('Jos ylläpitäjä peruu ajan, varaaja näkee sen etusivullaan. Pieni kohteliaisuus, joka puuttuu monesta isommasta järjestelmästä.', 'If the admin cancels a time, the booker sees it on the front page. A small courtesy that many larger systems lack.'),
      x('Lista siitä, mitä puuttuu, on yhtä selvä kuin lista siitä, mikä toimii. Keskeneräisen voi näyttää, kun sen sanoo ääneen.', 'The list of what is missing is as clear as the list of what works. You can show something unfinished when you say so aloud.'),
      x('Mitä samassa talossa voisi vielä jakaa, jos varaaminen on näin helppoa? Porakone, tikkaat, ehkä yksi vapaailta.', 'What else could one building share if booking is this easy? A drill, a ladder, perhaps a free evening.') ] },
  retrogames: {
    loiste: [
      x('Räsymattoa kudotaan polkan tahdissa, ja vihollisena ovat koit. Kukaan ei ole ennen uskaltanut kertoa mummolasta totuutta.', 'A rag rug is woven to a polka, and the enemies are moths. Nobody has dared to tell the truth about grandma’s house before.'),
      x('Loikkarissa jänis matkustaa ilman lippua ja väistää tarkastajaa. Tunnen kolme ihmistä, joille tämä on simulaattori.', 'In Loikkari a hare travels without a ticket and dodges the inspector. I know three people for whom this is a simulator.'),
      x('Saunatonttu vangitsee pakkasolennot höyrypilviin. Meillä sama hoituu huutamalla ”ovi kiinni”.', 'A sauna elf traps frost creatures in clouds of steam. At our place shouting “shut the door” does the job.'),
      x('Jokkiksessa voi ostaa naapurin auton. Se tulee halvemmaksi kuin naapurin ohittaminen.', 'In Jokkis you can buy your neighbour’s car. It is cheaper than overtaking the neighbour.'),
      x('Yökissassa matkustetaan imurin päällä ja etsitään jääkaapin koodia. Kissalla on tismalleen sama ilta kuin minulla.', 'In Yökissa you ride a vacuum cleaner and hunt for the fridge code. The cat is having exactly the same evening as I am.') ],
    hionta: [
      x('Jokainen peli on yksi HTML-tiedosto ilman riippuvuuksia. Sellainen avautuu kymmenen vuoden päästä samalla tavalla kuin tänään.', 'Each game is one HTML file without dependencies. Such a file opens in ten years the same way it does today.'),
      x('Uudemmat pelit jakavat tallennuksen, äänen ja kosketusohjauksen. Runko kannattaa erottaa vasta, kun samaa on kirjoitettu pari kertaa, ja niin tässä tehtiin.', 'The newer games share saving, sound and touch controls. A frame is worth extracting only after writing the same thing a few times, and that is how it was done here.'),
      x('Äänet lasketaan selaimessa WebAudiolla, joten äänitiedostoja ei ladata. Koko kokoelman koodi mahtuu alle puoleen megatavuun.', 'Sounds are computed in the browser with WebAudio, so no sound files are downloaded. The code of the whole collection fits in under half a megabyte.'),
      x('Jokaisella pelillä on oma manifesti, joten sen saa kotinäytölle omana sovelluksenaan. Katalogi on vain ovi.', 'Every game has its own manifest, so it can go on the home screen as an app of its own. The catalogue is only a door.'),
      x('Ennätykset jäävät pelaajan selaimeen. Ensimmäisen testin kirjoittaisin juuri tallennukseen, koska kadonnut ennätys on virheistä ikävin.', 'High scores stay in the player’s browser. I would write the first test for saving, because a lost high score is the saddest bug.') ],
    kirkkaus: [
      x('Osa peleistä tehtiin kerran toisella alustalla ja rakennettiin nyt uudelleen. Leikkiin palaaminen on eri asia kuin sen jatkaminen.', 'Some of the games were once made on another platform and have now been rebuilt. Returning to play is not the same as continuing it.'),
      x('Revontulessa kettu sytyttää taivaan. Vanha tarina toimii, koska joku on aina katsonut samaa taivasta ja kysynyt, kuka sen teki.', 'In Revontuli a fox lights up the sky. The old story works because someone has always looked at the same sky and asked who did it.'),
      x('Lumisodassa osuma tekee vastustajasta lumiukon, jonka taakse pääsee suojaan. Kauniimpaa sääntöä en ole vähään aikaan nähnyt.', 'In Lumisota a hit turns your opponent into a snowman you can shelter behind. I have not seen a more beautiful rule in a while.'),
      x('Aiheiksi riittivät sauna, räsymatto, romuauto ja kaamos. Kaukomaita ei tarvittu.', 'A sauna, a rag rug, an old banger and the polar night were enough for themes. No distant lands were needed.'),
      x('Kaksi ihmistä voi ajaa samalla puhelimella. Olkapäät koskettavat, ja se on moninpelin vanhin muoto.', 'Two people can race on the same phone. Shoulders touch, and that is the oldest form of multiplayer.') ] },
  ragplayground: {
    loiste: [
      x('Kysyin, missä talvirenkaat ovat. Se vastasi: kellarin häkissä numero 12. Vuosien etsintä ja yksi lause.', 'I asked where the winter tyres are. It answered: in cellar cage number 12. Years of searching and one sentence.'),
      x('Malli painaa 397 megatavua ja mahtuu selaimeen. Minun koulumuistoni mahtuisivat samaan kuin pasianssi.', 'The model weighs 397 megabytes and fits in a browser. My school memories would fit in the space of a solitaire game.'),
      x('Esimerkissä Musti syö aamulla seitsemältä ja illalla kuudelta. Koiralla on parempi rytmi kuin kenelläkään tässä talossa.', 'In the example Musti the dog eats at seven in the morning and six in the evening. The dog keeps better hours than anyone in this house.'),
      x('Pikkumalli yritti jutella suomeksi, ja tulokseen kirjattiin ”ei kelpaa”. Minulle ei ole koskaan annettu yhtä selvää palautetta.', 'The little model tried to chat in Finnish, and the result was recorded as “not good enough”. Nobody has ever given me such clear feedback.'),
      x('Opetusohjelman nimi on Oma tekoäly. Kasvatusvastuu tulee samassa paketissa.', 'The tutorial is called Your Own AI. Parental responsibility comes in the same package.') ],
    hionta: [
      x('Opetus nosti oikeat vastaukset tutuissa aiheissa 11:stä 19:ään ja uusissa 9:stä 15:een, kun kysymyksiä oli 20. Jälkimmäinen luku on se, johon kannattaa katsoa.', 'Training raised correct answers from 11 to 19 on familiar topics and from 9 to 15 on new ones, out of 20 questions. The latter is the number to look at.'),
      x('Lauseet muuttuvat merkitysvektoreiksi ja jäävät selaimen omaan tietokantaan. Vain muuttuneet lauseet lasketaan uudelleen, joten toinen kerta on nopea.', 'Sentences turn into vectors of meaning and stay in the browser’s own database. Only changed sentences are computed again, so the second time is fast.'),
      x('Malli puhuu, mutta peli päättää: vastaus ei koskaan muuta kultaa, esineitä tai sääntöjä. Sama raja sopisi moneen muuhunkin ohjelmaan.', 'The model talks but the game decides: an answer never changes gold, items or rules. The same line would suit many other programs.'),
      x('Yksi lataus riittää kaikille saman osoitteen peleille. Lähes 400 megatavua kannattaa hakea vain kerran, ja lupa siihen kysytään ensin.', 'One download is enough for every game at the same address. Almost 400 megabytes are worth fetching only once, and permission is asked first.'),
      x('Kahden ja kolmen opetuskierroksen eroa ohje ei ylistä, vaan sanoo sen voivan olla sattumaa. Neljälläkymmenellä kysymyksellä se on oikea johtopäätös.', 'The guide does not praise the difference between two and three rounds of training but says it may be chance. With forty questions that is the right conclusion.') ],
    kirkkaus: [
      x('Kaikki tapahtuu omassa laitteessa, eikä yksikään lause lähde mihinkään. Pienelle mallille voi kertoa sen, mitä isolle ei kertoisi.', 'Everything happens on your own device, and not one sentence leaves it. You can tell a small model what you would not tell a big one.'),
      x('Malli opetetaan myöntämään, ettei tietoa ole. Se on taidoista vaikein, eikä vain koneelle.', 'The model is taught to admit when it does not know. That is the hardest of skills, and not only for a machine.'),
      x('Portfolion karkkikauppa selitti vuonna 2025, miten tekoäly hakee tietoa. Nyt saman saa rakentaa itse, ja se on eri tapa ymmärtää.', 'In 2025 the candy store in this portfolio explained how an AI looks things up. Now you can build it yourself, and that is another way to understand.'),
      x('Kun koneen sisään näkee, se ei enää tunnu taikuudelta. Menetys on pieni ja hyöty suuri.', 'Once you can see inside the machine, it no longer feels like magic. The loss is small and the gain is great.'),
      x('Kourallinen lauseita riittää, että kone alkaa näyttää siltä kuin tuntisi sinut. Hyvä syy miettiä, mitä muut ovat jo kirjoittaneet meistä.', 'A handful of sentences is enough for a machine to seem to know you. A good reason to think about what others have already written about us.') ] },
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
      x('Listalla on projekti, joka kerran poistettiin, ja toinen, joka makasi puoli vuotta. Molemmat palasivat jouluna parempina. Moni meistäkin yrittää samaa.', 'The list has a project that was once removed and another that lay still for half a year. Both came back better at Christmas. Many of us try the same.'),
      x('Kymmenen projektia, eikä yhtäkään yhteistä käyttäjää. Yhteistä on se, että joku halusi nähdä, onnistuuko tämä.', 'Ten projects and not one user in common. What they share is that someone wanted to see whether it could be done.') ] },
  projektit: {
    loiste: [
      x('Neljäkymmentäkaksi projektia. Toiset keräävät postimerkkejä, mutta niitä ei tarvitse päivittää.', 'Forty-two projects. Some people collect stamps, but stamps never need updating.'),
      x('Joukossa on peli, terapeutti, pankkiiri ja planeetta. Kuin huono vitsi, joka alkaa baarissa.', 'There is a game, a therapist, a bookmaker and a planet. Like a bad joke that starts in a bar.'),
      x('Uusimmat tulokkaat löytyivät joulupaketeista: soutuvene, saunavuoro ja pelihalli. Kuitteja ei ollut mukana.', 'The newest arrivals were found in the Christmas presents: a rowing boat, a sauna turn and an arcade. No receipts were included.'),
      x('Seitsemän lukua ja monta sivujuonta. Murhaajaa ei paljasteta, mutta epäilen kovasti CSS:ää.', 'Seven chapters and many subplots. The murderer is not revealed, but I strongly suspect CSS.'),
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
      x('Neljäkymmentäkaksi alkua. Lopettaminen on oma taitonsa, eikä sitä näy yhdessäkään kortissa.', 'Forty-two beginnings. Finishing is a skill of its own, and no card shows it.') ] },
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
      x('Neljäkymmentäkaksi projektia on pitkä monologi. Tästä alkaa se osa, jossa joku vastaa.', 'Forty-two projects make a long monologue. This is where someone answers.'),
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
