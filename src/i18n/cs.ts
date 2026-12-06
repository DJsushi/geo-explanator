// All user-visible text lives here. Formulas are language-neutral and stay in code.
export const cs = {
  meta: {
    lang: 'cs',
    title: 'Pohyby Země, slapy a seismologie — interaktivní atlas',
    description: 'Interaktivní 3D výklad fyzické geografie: rotace Země, Coriolisova síla, roční období, precese, slapy a seismické vlny.',
  },
  masthead: {
    title: 'Země v pohybu',
    lead: 'Rotace, oběh, precese, slapy a seismické vlny. Sedm modelů, které si můžeš roztočit sám. Výklad vychází z poznámek k fyzické geografii.',
    scroll: 'Čti dál. Scéna se mění s kapitolou.',
  },
  nav: { label: 'Kapitoly', plate: 'Tabule' },
  units: {
    speed: 'm·s⁻¹',
    year: 'let',
    percent: '%',
    day: 'd',
    north: 's. š.',
    south: 'j. š.',
    deg: '°',
    irr: 'W·m⁻²',
    hour: 'h',
    min: 'min',
    mya: 'mil. let zpět',
    kyr: 'tis. let',
    acc: 'm·s⁻²',
    degph: '°/h',
  },
  ui: { on: 'zapnuto', off: 'vypnuto' },
  overview: { title: 'Přehled a hledání (/)', search: 'Hledat v textu…', none: 'Nic nenalezeno.', close: 'Zavřít' },
  chapters: {
    rotation: {
      nav: 'Rotace Země',
      title: 'Rotace Země',
      sections: [
        {
          heading: 'Obvodová rychlost',
          p: [
            'Země se otáčí od západu k východu, při pohledu ze severního pólu tedy proti směru hodinových ručiček. Jedno otočení vůči hvězdám trvá **siderický den: 23 h 56 min 4,1 s**.',
            'Úhlová rychlost $\\omega_Z = 2\\pi / T$ je pro všechny body povrchu stejná. Obvodová rychlost se ale mění se zeměpisnou šířkou: největší je na rovníku (465 m·s⁻¹), na pólech je nulová.',
            'Posuň bod po poledníku a sleduj šipku. Na 50° s. š. dostaneš 299 m·s⁻¹. Stejně se mění i odstředivé zrychlení, které rotace uděluje každému bodu: nejvyšší je na rovníku, na pólech nulové.',
          ],
        },
        {
          heading: 'Osa drží směr',
          p: [
            'Platí zákon zachování momentu hybnosti: součin úhlové rychlosti $\\omega_Z$ a momentu setrvačnosti $I_Z$ nezmění žádná vnitřní síla. Osa rotace proto zůstává v prostoru rovnoběžná sama se sebou.',
            'Největší změny $I_Z$ způsobuje **přerozdělení hmoty** v krajinné sféře, třeba v ledovcích a oceánech. Rychlost rotace nebo orientaci osy mohou měnit jen vnější síly, případně deformace tělesa.',
            'Vnitřní síly orientaci osy v prostoru nezmění. Při přerozdělení hmot ale pootočí těleso vůči ose, takže body na povrchu změní zeměpisné souřadnice. Tak vnitřní a vnější síly vyvolávají různé geografické jevy a mohou posunout i polohu pólů.',
          ],
        },
        {
          heading: 'Rotace není rovnoměrná',
          p: [
            'Změny rotace dělíme na dlouhodobé (sekulární), nepravidelné (skoky) a sezónní (periodické).',
            '**Dlouhodobě** se Země zpomaluje: den se za století prodlouží o 0,001 až 0,002 s. Zjistilo se to z přírůstků fosilních korálů. V kambriu (před 500 miliony let) měl den asi 21 h a rok 415 dní. V permu a karbonu (před 280 miliony let) 22,5 až 22,8 h a 385 až 390 dní. Na konci křídy (před 70 miliony let) 23,67 h a 370,3 dne.',
            '**Nepravidelné skoky** (nejčastěji 0,0034 s) souvisejí s pohyby litosférických desek a s řícením skal, které rotaci zpomalí nebo zrychlí.',
            '**Sezónní** kolísání má roční periodu (amplituda 0,022 s, tlakové útvary) a půlroční (0,010 s, kvůli eliptické dráze Země). Měsíc přidává periody 13,8 a 27,6 dne, ale s amplitudou pod 0,001 s. Dlouhoperiodická složka 18,66 roku má amplitudu 0,15 s a způsobují ji hlavně Jupiter a Měsíc.',
          ],
        },
        {
          heading: 'Důkazy rotace',
          p: [
            'Nepřímé důkazy plynou ze zdánlivého otáčení nebeské sféry. Kdyby se vzdálená tělesa otočila kolem Země za 24 h, musela by mít nepředstavitelné rychlosti. Je také velmi nepravděpodobné, že by různě vzdálená tělesa měla přesně stejnou oběžnou dobu. A všechna pozorovatelná vesmírná tělesa se otáčejí.',
            'Přímé důkazy: **Coriolisova síla** a **Foucaultovo kyvadlo** (další kapitola) a **odchylka volně padajících těles** k východu, která na rovníku nevzniká.',
          ],
        },
        {
          heading: 'Důsledky rotace',
          p: [
            'Rotace způsobuje **vychylování pohybujících se objektů** (Coriolisova síla), **střídání dne a noci** s denním rytmem dějů a denním chodem meteorologických prvků, **pohyb slapové vlny** a **zdánlivý pohyb nebeské sféry**.',
            'Rotace také dává Zemi její **tvar**: odstředivá síla vytváří rovníkové vzdutí a polární zploštění. Další tvary najdeš v další kapitole.',
          ],
        },
        {
          heading: 'Tvar Země',
          p: [
            'Země není koule, ale **rotační elipsoid**. Rotace vytváří odstředivou sílu, ta je největší na rovníku a zde se hmota hromadí. Rovníkové přebytky hmoty dávají dvojice sil, na kterých stojí precese (další kapitoly).',
            'Polární zploštění se dlouhodobě zmenšuje. Litosférické desky se kvůli tomu posouvají směrem k rovníku (pólová síla, viz precese). Zapni zvětšené zploštění a sleduj, jak se bod na povrchu drží tvaru.',
          ],
        },
      ],
      controls: {
        lat: { label: 'Zeměpisná šířka', unit: '°' },
        spin: { label: 'Rotace Země' },
        oblate: { label: 'Zvětšené zploštění' },
      },
      readouts: { speed: 'Obvodová rychlost', centr: 'Odstředivé zrychlení' },
      plots: { day: 'Délka dne podle přírůstků fosilních korálů: kambrium 21 h, perm a karbon 22,5 až 22,8 h (zde 22,65 h), konec křídy 23,67 h.' },
      caption: 'Rotace je zrychlena. Délka šipky odpovídá rychlosti bodu, ne uražené dráze. Zploštění je zvětšeno, ve skutečnosti je mnohem menší.',
      labels: { pole: 'severní pól', equator: 'rovník', point: 'bod' },
    },
    shape: {
      nav: 'Tvary Země',
      title: 'Tvary Země',
      sections: [
        {
          heading: 'Koule, nebo ne?',
          p: [
            'Z dálky vypadá Země jako koule a v prvním přiblížení jí také je. Její skutečný tvar ale určuje to, co na ni působí: rotace, rozložení hmoty a slapové síly.',
            'Vpravo je jedna planeta ve čtyřech tvarech. Všechny odchylky jsou **silně zvětšené**, jinak by na kouli nebyly poznat. Poloměr na rovníku je 6378 km. Modrá drátěná koule je přesná koule, takže vidíš, kde se tvar od ní liší.',
          ],
        },
        {
          heading: 'Rotační elipsoid',
          p: [
            'Rotace uděluje každému bodu odstředivé zrychlení, největší na rovníku a nulové na pólech. Hmota se proto na rovníku hromadí. Vznikají **rovníkové přebytky hmoty** a Země je **rotační elipsoid** zploštělý u pólů.',
            'Míru zploštění udává $f$ z rovníkového poloměru $a$ a polárního $c$. Skutečné $c$ je asi 6357 km a zploštění asi 1/298 (údaj mimo poznámky). V modelu je zploštění zvětšeno asi 30krát. Právě rovníkové přebytky způsobují precesi.',
            'Přepínej tvary jezdcem. Vypni modrou kouli, pokud ti překáží.',
          ],
        },
        {
          heading: 'Geoid',
          p: [
            'Skutečná hladina oceánů bez slapů a větru není elipsoid, ale plocha stejné tíže, **geoid**. Kontinenty, pohoří a nestejně hustá hornina pod nimi ji zvlní: odchylky od elipsoidu jsou nanejvýš kolem 100 m (údaj mimo poznámky).',
            'Tvar na obrázku je jen schematický a asi 1500krát zvětšený. Platí pro něj to, co poznámky říkají o rotaci: přerozdělení hmoty mění moment setrvačnosti a tím i polohu osy vůči povrchu.',
          ],
        },
        {
          heading: 'Přílivový elipsoid',
          p: [
            'Měsíc tahá za vodu a vytváří **přílivový elipsoid**. Ten je protažený na opak než rotační: ve směru k Měsíci, se dvěma vzdutími na protilehlých stranách. Jde o stav statické rovnováhy a elipsoid se otočí kolem své osy jednou za oběh Měsíce.',
            'Teoretická výška přílivu je v průměru jen 0,8 m, v modelu je zvětšena stovkykrát. Vidíš ho podrobně v kapitole o slapech.',
          ],
        },
        {
          heading: 'Tvar se mění',
          p: [
            'Polární zploštění se dlouhodobě zmenšuje. Litosférické desky se proto pomalu posouvají k rovníku, což způsobuje pólová síla (kapitola o precesi). Je největší na 45° šířky.',
            'Tvar tedy není hotová věc. Mění ho rotace, pohyby desek, ledovce i oceány, a ty zase mění moment setrvačnosti a polohu pólů.',
          ],
        },
      ],
      controls: {
        shape: { label: 'Tvar' },
        ref: { label: 'Modrá srovnávací koule' },
        spin: { label: 'Rotace Země' },
      },
      readouts: { real: 'Skutečná odchylka od koule' },
      modes: ['koule', 'elipsoid', 'geoid', 'příliv'],
      real: [
        '0 m (ideální koule)',
        '21 km (rovník proti pólu, mimo poznámky)',
        '100 m, nejvýš (od elipsoidu, mimo poznámky)',
        '0,8 m (teoretický příliv)',
      ],
      caption: 'Všechny odchylky od koule jsou zvětšené, nejvíc geoid. Modrá drátěná koule má poloměr 1.',
      labels: { moon: 'Měsíc', pole: 'severní pól', equator: 'rovník', axis: 'osa rotace' },
    },
    coriolis: {
      nav: 'Coriolisova síla',
      title: 'Coriolisova síla',
      sections: [
        {
          heading: 'Pokus s kotoučem',
          p: [
            'Na vodorovném kotouči vypustíme z bodu A kouli konstantní rychlostí $v$. Stojí-li kotouč, koule opíše přímku. Otáčí-li se, posune se kotouč pod koulí a na něm zůstane **zakřivená stopa**: vůči kotouči koule uhýbá.',
            'Za čas $t$ je koule ve vzdálenosti $r = r_0 + vt$ od středu a kotouč se otočí o úhel $\\omega t$. Odchylka od původního směru roste jako $z = z_0 + (r_0 + vt)\\,\\omega t$. První derivace dá rychlost $r_0\\omega + 2v\\omega t$ a druhá zrychlení, **Coriolisovo zrychlení**.',
            'Zapni a vypni rotaci a porovnej přímou dráhu s uchýlenou stopou. Kotouč se točí proti směru hodinových ručiček jako severní polokoule při pohledu shora a koule uhýbá **doprava**. Přepni na jižní polokouli a odchylka se obrátí doleva.',
          ],
        },
        {
          heading: 'Vektorově',
          p: [
            'Zrychlení je $a_C = 2v_1\\omega$, kde $v_1$ je složka rychlosti kolmá k ose rotace. Obecně závisí na úhlu $\\alpha$ mezi rychlostí a osou.',
            'Vektor úhlové rychlosti se na Zemi rozkládá na dvě části, jak ukazuje další oddíl.',
          ],
        },
        {
          heading: 'Na Zemi',
          p: [
            'Úhlová rychlost zemské rotace se v místě o šířce $\\varphi$ rozloží na složku **kolmou k povrchu**, $\\omega_1 = \\omega_Z \\sin\\varphi$, a složku **vodorovnou**, $\\omega_2 = \\omega_Z \\cos\\varphi$.',
            'Pohyb po povrchu ovlivňuje jen složka $\\omega_1$. Proto je uchylující síla nulová na rovníku a největší na pólech.',
            'Každé pohybující se těleso se na severní polokouli odchyluje ve směru pohybu doprava, na jižní doleva.',
          ],
        },
        {
          heading: 'Foucaultovo kyvadlo',
          p: [
            'Kyvadlo si drží rovinu kyvu, zatímco se pod ním otáčí Země. Na severním pólu se rovina otáčí od východu k západu, protože se povrch otáčí opačně úhlovou rychlostí $\\omega_1 = \\omega_Z = 360° / T$, tedy o 15° za hvězdnou hodinu.',
            'V obecné šířce je to $15° \\cdot \\sin\\varphi$ za hodinu. Na rovníku je $\\omega_1 = 0$ a rovina se neotáčí vůbec. Posuň šířku a sleduj graf: modrá křivka je $\\omega_1$, žlutá $\\omega_2$ (obě v jednotkách $\\omega_Z$).',
          ],
        },
        {
          heading: 'Odchylka padajících těles',
          p: [
            'Volně padající těleso se odchyluje k východu. Na rovníku tento jev nevzniká. Je to třetí přímý důkaz rotace Země.',
          ],
        },
        {
          heading: 'Co Coriolisova síla dělá',
          p: [
            'Stáčí vzdušné masy a mořské proudy (například Peruánský proud) i pohyb ledů. Tropické cyklony proto nevznikají přímo na rovníku, kde je síla malá.',
            'Podle **Bauerova zákona** jsou na severní polokouli za jinak stejných podmínek pravé břehy řek strmější než levé.',
          ],
        },
      ],
      controls: {
        rotate: { label: 'Kotouč se otáčí' },
        south: { label: 'Jižní polokoule' },
        launch: { label: 'Vypustit kouli' },
        lat: { label: 'Zeměpisná šířka' },
      },
      readouts: { dir: 'Odchylka stopy', foucault: 'Otáčení roviny kyvu', share: 'Coriolisova síla proti pólu' },
      plots: { omega: 'Složky úhlové rychlosti Země podle šířky, v jednotkách $\\omega_Z$. Svislá čára je zvolená šířka.' },
      axes: { y: '× ωZ' },
      caption: 'Pohled shora. Rotace kotouče je mnohonásobně rychlejší než rotace Země, aby byl účinek vidět.',
      labels: { start: 'A', straight: 'přímá dráha', trace: 'stopa na kotouči', right: 'doprava', left: 'doleva', none: 'žádná' },
    },
    orbit: {
      nav: 'Oběh a roční období',
      title: 'Oběh kolem Slunce a roční období',
      sections: [
        {
          heading: 'Oběh Země',
          p: [
            'Země obíhá kolem společného těžiště se Sluncem. To leží tak blízko středu Slunce, že stačí počítat s pohybem kolem nehybného Slunce podle Keplerových zákonů. Hmotnost Země je vůči Slunci zanedbatelná, a tak bylo dlouho jasné, že Země obíhá kolem Slunce, a ne naopak.',
            'Zdánlivý roční pohyb Slunce se promítá na nebeskou sféru jako kružnice, **ekliptika**. Polohu Země na hvězdné sféře během roku určuje 12 ekliptikálních souhvězdí. Doba jednoho oběhu je **siderický rok**.',
          ],
        },
        {
          heading: 'Důkazy oběhu',
          p: [
            '**Roční paralaxa hvězd** je velká poloosa zdánlivé paralaktické elipsy, tedy úhel, pod kterým je ze hvězdy vidět poloměr zemské dráhy: Proxima Centauri 0,763″, Sirius 0,376″, Polárka 0,008″.',
            '**Aberace světla** je jev, kdy se pohybující se pozorovatel dívá na zdroj v jiném směru, než by ho viděl v klidu. Ze sinové věty plyne $\\sin\\alpha = (v/c)\\sin\\beta$, kde $v$ je rychlost Země a $c$ rychlost světla. Pro $\\beta = 90°$ vyjde **aberační konstanta** 20,5″. Roční aberace na rozdíl od paralaxy nezávisí na vzdálenosti hvězdy, denní aberace je asi 0,3″.',
          ],
        },
        {
          heading: 'Sklon osy a roční období',
          p: [
            'Osa zůstává při oběhu rovnoběžná sama se sebou a svírá s rovinou ekliptiky 66°33′. Rovník proto svírá s ekliptikou 23°27′ a Slunce stojí v poledne kolmo nad stále jinou šířkou, tzv. **podslunečným bodem**. Tento sklon je příčinou ročních období.',
            'Na letní slunovrat (21. 6.) je Slunce kolmo nad obratníkem Raka a začíná astronomické léto. Na podzimní rovnodennost (23. 9.) je kolmo nad rovníkem a začíná podzim. Na zimní slunovrat (22. 12.) je nad obratníkem Kozoroha a začíná zima. Na jarní rovnodennost (21. 3.) je zase nad rovníkem a začíná jaro. Táhni za datum a sleduj i terminátor, tedy hranici dne a noci.',
            'Úhel dopadu paprsků v poledne je $90° - (\\varphi - \\varepsilon)$ o letním slunovratu, $90° - \\varphi$ o rovnodennostech a $90° - (\\varphi + \\varepsilon)$ o zimním slunovratu. Společný vztah je v dalším oddílu.',
          ],
        },
        {
          heading: 'Výška Slunce nad obzorem',
          p: [
            'Rozhoduje úhel dopadu paprsků. V poledne je Slunce v šířce $\\varphi$ ve výšce $h = 90° - |\\varphi - \\delta|$, kde $\\delta$ je šířka podslunečného bodu.',
            'Podle výšky Slunce se dělí **klimatické pásy**. V tropickém pásu je polední Slunce vždy vysoko (43° až 90°). V mírných pásech obou polokoulí se mění od nízkého po vysoké. V polárních pásech někdy Slunce vůbec nevyjde.',
          ],
        },
        {
          heading: 'Solární konstanta',
          p: [
            '**Solární konstanta** $I_0 = 1366$ W·m⁻² je celková intenzita záření Slunce, které dopadá na horní hranici atmosféry na plochu kolmou k paprskům při střední vzdálenosti Země–Slunce (1 AU).',
            'Skutečná intenzita závisí na okamžité vzdálenosti: $I_S = I_0\\,(r/r_S)^2$. V přísluní je o 3,44 % větší než $I_0$, v odsluní o 3,23 % menší. Pro severní polokouli jsou tak astronomicky příznivější zimy a méně příznivá léta než pro jižní.',
          ],
        },
        {
          heading: 'Insolace na vodorovnou plochu',
          p: [
            '**Insolace** je intenzita záření na jednotku vodorovné plochy za jednotku času. Paprsky dopadají šikmo, proto $I_h = I_S \\cos z_S$, kde $z_S = 90° - h$ je zenitová vzdálenost Slunce.',
            'Po dosazení ($\\varphi$ je šířka, $\\delta_S$ šířka podslunečného bodu a $t_S$ hodinový úhel Slunce) dostaneme **extraterestrální insolaci**: intenzitu záření na vodorovnou plochu na horní hranici atmosféry.',
          ],
        },
        {
          heading: 'Roční režim insolace',
          p: [
            'Roční průběh insolace se nazývá **solární klima**. Na **rovníku** jsou dvě maxima kolem rovnodenností a dvě minima kolem slunovratů, rozkmit je malý.',
            'V **mimotropických šířkách** je jedno minimum a jedno maximum. V den letního slunovratu dostane pól o 36 % víc než rovník a druhotné maximum je kolem 40° s. š. O rovnodennostech jsou hodnoty souměrné kolem rovníku. V zimě je rozdíl mezi rovníkem a pólem největší.',
            'Nestejná rychlost Země vyrovnává úhrny insolace ve stejných šířkách severní a jižní polokoule ve stejných obdobích.',
            'Nastav šířku a datum. Graf ukazuje denní průměr extraterestrální insolace během roku pro tvou šířku a pro rovník (šedě).',
          ],
        },
        {
          heading: 'Nestejně dlouhá období a kalendář',
          p: [
            'Země se na dráze pohybuje nestejně rychle, proto jsou astronomická roční období různě dlouhá. Na severní polokouli je nejdelší léto a nejkratší zima. Léto a podzim se prodlužují, zima a jaro zkracují.',
            'Základem kalendáře je **tropický rok**, tedy doba mezi dvěma průchody Slunce jarním bodem. Je asi o 20 minut kratší než siderický. Meteory se hojněji vyskytují v druhé polovině noci.',
          ],
        },
        {
          heading: 'Milankovičovy cykly',
          p: [
            'Parametry dráhy se pomalu mění. Podle Milankovičovy astronomické hypotézy (1930) vysvětlují klimatickou cykličnost čtvrtohor, tedy střídání **glaciálů** (stadiálů a interstadiálů) a **interglaciálů**. Glaciály se jmenují Günz, Mindel, Riss a Würm (před nimi Donau), s teplejšími mezidobími mezi nimi.',
            '**Sklon osy** $\\varepsilon$ kolísá mezi 22°04′ a 24°34′ s periodou 41 000 let. Větší sklon znamená vyšší Slunce v létě (teplejší léto) a nižší v zimě (chladnější zima).',
            '**Délka perihelu** $\\Pi$ je úhlová vzdálenost přísluní od jarního bodu, perioda je 21 000 let a plyne z precese. Země je tak nejblíž Slunci v různých částech roku. V přísluní je období kratší a teplejší.',
            'Při $\\Pi = 0°$ je přísluní o jarní rovnodennosti a odsluní o podzimní. Při $90°$ je přísluní o zimním slunovratu: zima je kratší a teplejší, léto delší a chladnější. Při $180°$ je přísluní o podzimní rovnodennosti. Při $270°$ je přísluní o letním slunovratu: léto je kratší a teplejší, zima delší a chladnější.',
            '**Výstřednost** dráhy $e$ kolísá od 0,0007 do 0,0658 s periodou asi 100 000 let. Čím je období kratší, tím je teplejší.',
            'Zalednění vzniká při relativně teplé zimě a chladném létě na severní polokouli: při nejmenším sklonu osy, největší výstřednosti a perihelu blízko 90° nebo 270°. Pak se hodně ledu nahromadí a málo roztaje.',
            '**Ekvivalentní šířka** pro 65° s. š. je šířka, která dostává v létě dnes stejně tepla, jako dostávala 65° s. š. v minulosti. Její růst znamená méně záření a ochlazení, pokles oteplení.',
          ],
        },
      ],
      controls: {
        day: { label: 'Datum' },
        lat: { label: 'Zeměpisná šířka' },
      },
      readouts: { decl: 'Šířka podslunečného bodu', noon: 'Polední výška Slunce', insol: 'Polední insolace na horní hranici atmosféry' },
      plots: {
        insol: 'Denní průměr extraterestrální insolace během roku. Svislá čára je zvolené datum, šedá křivka je rovník.',
        noon: 'Polední výška Slunce během roku na zvolené šířce.',
        milan: 'Schematicky: sklon osy (modře, 41 000 let), precese perihelu (žlutě, 21 000 let) a výstřednost (šedě, 100 000 let). Fáze jsou libovolné.',
      },
      caption: 'Vzdálenosti a velikosti nejsou v měřítku. Sklon osy je skutečný.',
      axes: { month: ['I', 'IV', 'VII', 'X'] },
      labels: {
        spring: 'jarní rovnodennost',
        summer: 'letní slunovrat',
        autumn: 'podzimní rovnodennost',
        winter: 'zimní slunovrat',
        sun: 'Slunce',
        subsolar: 'podsluneční bod',
        terminator: 'terminátor',
        point: 'tvé místo',
        below: 'pod obzorem',
      },
    },
    precession: {
      nav: 'Precese a nutace',
      title: 'Precese a nutace',
      sections: [
        {
          heading: 'Precese',
          p: [
            'Kdyby byla Země homogenní koule (nebo koule ze sférických vrstev stejné hustoty), měla by osa i perioda rotace stálé. Země je ale rotační elipsoid a na rovníku má přebytek hmoty. Gravitace Slunce a Měsíce na něj působí dvojicí sil a osa rotace opisuje **plášť dvojkužele** s vrcholem ve středu Země.',
            'Precese má tři části. **Lunisolární** (Slunce 60 %, Měsíc 40 %) je hlavní. **Planetární** způsobuje hlavně Jupiter. Jejich součet je **celková** (generální) precese.',
            'Jeden oběh trvá asi **26 000 let** (platónský rok), přesněji 25 800 let. Světový pól se posune o 1° za 72 let. Polárka je tedy jen dočasná: nejblíže pólu byla roku 2013 (27′) a za zhruba 12 000 let ji vystřídá Vega. Pól se nevrátí úplně přesně na stejné místo.',
          ],
        },
        {
          heading: 'Nutace',
          p: [
            'Nutace jsou kmity volně rotujícího setrvačníku, jehož osa rotace není souměrná s rozložením hmoty. Na pomalý pohyb osy se skládají drobné kolísání pólu kolem střední polohy, s periodou 18,66 roku. Souvisí s otáčením uzlové přímky měsíční dráhy, takže jde hlavně o vliv Měsíce.',
            'Skutečné kmity mají jen asi 9″ ve sklonu osy a 17″ v ekliptikální délce. V modelu jsou asi tisíckrát zvětšené a zrychlené, aby byly vidět.',
          ],
        },
        {
          heading: 'Důsledky',
          p: [
            'Mění se poloha světového pólu a také poloha **bodů rovnodennosti**, protože se mění poloha světového rovníku a ekliptiky. Na počátku roku jsou ekliptika $E_0$, rovník $r_0$ a jarní bod $\\gamma_0$, po roce jsou jiné. Lunisolární precese posune jarní bod jedním směrem, planetární ho ještě poopraví.',
            'Začátky astronomických ročních období se proto pomalu posouvají vůči hvězdám. Vzhled nebeské sféry se mění: za desítky tisíc let už neuvidíme například Orion. Tropický rok je asi o 20 minut kratší než siderický, protože o tolik se jarní bod posune za rok. Mění se také souřadnice hvězd (ekliptikální délka, deklinace, rektascenze).',
            'V modelu je jarní bod vyznačen na ekliptice. Posuň čas a sleduj, jak se s pólem otáčí přímka rovnodenností.',
          ],
        },
        {
          heading: 'Pohyby pólů po povrchu',
          p: [
            'Osa rotace a osa symetrie Země nesplývají, a tak se zemské těleso posouvá vůči ose rotace a póly se po povrchu drobně pohybují. Tyto krátkodobé pohyby sleduje Mezinárodní služba pro pohyby pólů.',
            'Pohyb má periodický charakter. **Chandlerova perioda** trvá 14 měsíců a plyne z pružnosti Země (perioda volné nutace). **Eulerova perioda** trvá 12 měsíců a způsobují ji sezónní změny množství vzduchu a vody. Obě se skládají, jak ukazuje graf.',
          ],
        },
        {
          heading: 'Pólová síla',
          p: [
            'Dlouhodobě póly posouvá **pólová síla**. Je úměrná výšce desky a $\\sin 2\\varphi$, takže je nulová na pólech i na rovníku a největší na 45° s. š.',
            'Podle ní se litosférické desky posouvají směrem k rovníku, rychlostí v centimetrech za rok, tedy asi o 1000 km za 10 milionů let. Spolu se slapovými silami jsou to dvě základní síly pohybu desek.',
          ],
        },
      ],
      controls: {
        time: { label: 'Čas od dneška' },
        nutation: { label: 'Zvětšená nutace' },
      },
      readouts: { year: 'Rok', star: 'Pól míří k', vernal: 'Posun jarního bodu' },
      plots: {
        wobble: 'Schematický pohyb pólu za 7 let. Chandlerova složka (14 měsíců) a Eulerova (12 měsíců) se střídavě sčítají a ruší.',
        force: 'Velikost pólové síly podle šířky (relativně).',
      },
      caption: 'Sklon osy je skutečný. Nutace je zvětšena asi tisíckrát.',
      labels: { polaris: 'Polárka', vega: 'Vega', thuban: 'Thuban', polarisDat: 'Polárce', vegaDat: 'Vegě', thubanDat: 'Thubanu', none: 'žádné jasné hvězdě', ecliptic: 'rovina ekliptiky', path: 'dráha pólu', vernal: 'jarní bod' },
    },
    tides: {
      nav: 'Slapy',
      title: 'Slapy',
      sections: [
        {
          heading: 'Odkud se slapy berou',
          p: [
            'Vzájemná gravitace těles sluneční soustavy mění jejich rotaci i oběh a periodicky je deformuje. Na Zemi se uplatňuje hlavně **Měsíc**: je lehký, ale velmi blízko. Slunce je sice těžké, ale daleko, a ostatní tělesa jsou zanedbatelná.',
            'Země a Měsíc obíhají kolem společného těžiště, **barycentra**, které leží uvnitř Země v plášti. Vzniká odstředivá síla, která je všude v Zemi stejně velká a ve středu Země se rovná přitažlivosti Měsíce.',
            'Měsíc přitahuje blízkou stranu Země (bod Z) silněji než střed (S) a vzdálenou stranu (N) slaběji. Po odečtení stejné odstředivé síly zbývají dvě stejně velké slapové síly, které míří opačně. Voda se proto vzdouvá pod Měsícem i na opačné straně a stéká z oblasti pólů k rovníku.',
            'Vzniká **přílivový elipsoid**, stav statické rovnováhy. Při jednom oběhu Měsíce kolem Země udělá elipsoid přesně jednu otočku kolem své osy.',
          ],
        },
        {
          heading: 'Slapové působení Slunce',
          p: [
            'Slapové zrychlení klesá s třetí mocninou vzdálenosti, proto je Slunce asi 2krát slabší než Měsíc. Má na dmutí jen pozměňující vliv: mění jeho průběh, intenzitu a dobu výskytu.',
            'Vzorec je stejný jako u Měsíce, jen s hmotností Slunce a jeho vzdáleností. Symbol $r_Z$ je poloměr Země.',
          ],
        },
        {
          heading: 'Skočný a hluchý příliv',
          p: [
            'Slunce vytváří vlastní, slabší elipsoid. Kolem novu a úplňku (syzygií) se oba sčítají: nastává **skočný příliv**. V první a poslední čtvrti se částečně ruší: nastává **hluchý příliv**.',
            'Amplituda přílivu se mění během synodického měsíce podle fází Měsíce. Tomu říkáme **půlroční nerovnost**, má periodu 14,8 dne, tedy polovinu synodického měsíce.',
            'Posuň fázi Měsíce a sleduj tvar hladiny. Amplituda je v poměru k samotnému Měsíci.',
          ],
        },
        {
          heading: 'Základní pojmy',
          p: [
            '**Velká voda** je největší výška přílivu, **malá voda** nejmenší. **SUM** je střední úroveň moře, **0H** (nula hlubin) je hladina, od které se měří hloubky a výška vody.',
            '**Výška přílivu** je poloha hladiny vůči nule hlubin. **Amplituda přílivu** je výška velké nebo malé vody nad SUM. **Interval dmutí** je čas mezi kulminací Měsíce a maximem nejbližší velké vody.',
            'Když jsou během dne dvě velké vody, rozlišujeme **vysokou (B1)** a **nízkou (B2)** velkou vodu a stejně **vysokou (C1)** a **nízkou (C2)** malou vodu. Rozdíl mezi nimi je **denní nerovnost** velkých a malých vod (D1, D2).',
            'Bod na Zemi se vrátí pod stejnou hvězdu za siderický den, Měsíc se ale mezitím posune po dráze. Aby nastala další horní kulminace Měsíce, musí se Země otáčet o kus déle. Doba mezi dvěma kulminacemi je **lunární den: 24 h 50 min**. Přílivový elipsoid se otáčí spolu s Měsícem a voda mu stále dodržuje tvar.',
          ],
        },
        {
          heading: 'Nerovnosti přílivu',
          p: [
            'Kdyby dráha Měsíce ležela v rovině ekliptiky, žádné nerovnosti by nebyly. Měsíční dráha ale svírá s ekliptikou 5°9′, takže **deklinace Měsíce** kolísá od −28°36′ do +28°36′. Deklinace Slunce je od −23°27′ do +23°27′. Navíc se mění vzdálenosti Měsíce a Slunce od Země.',
            'Když má Měsíc největší kladnou deklinaci, je přílivový elipsoid nakloněný. Na rovníku je hladina stejná jako při nulové deklinaci: pravidelný půldenní příliv. Za šířkou přibližně 61,5° (je to 90° minus deklinace Měsíce) je jen jeden příliv a jeden odliv za den. Mezi tím jsou dvě velké vody nestejně vysoké.',
            'Měsíc obíhá po elipse. V přízemí je slapová síla asi o 40 % větší než v odzemí. Z toho vzniká **paralaktická nerovnost** v průběhu siderického měsíce.',
            'Nastav deklinaci Měsíce (nejvíc 28,5°) a šířku pozorovatele. Žluté kružnice jsou mezní šířky, azurová je tvé místo.',
          ],
        },
        {
          heading: 'Typy přílivů',
          p: [
            '**Půldenní** příliv má dvě velké a dvě malé vody, perioda je 12 h 25 min (polovina lunárního dne). Denní nerovnost se téměř neprojeví, výrazná je půlměsíční nerovnost.',
            '**Denní** příliv má jednu velkou a jednu malou vodu. Největší amplituda je po největší deklinaci Měsíce (tropický příliv), nejmenší při průchodu Měsíce rovníkem (rovnodennostní příliv).',
            '**Anomální** (mělčinový) příliv je například čtvrtdenní: čtyři velké a malé vody za den.',
            '**Smíšené** přílivy jsou dva druhy. U nepravidelného půldenního se během lunárního dne objeví dvě velké a dvě malé vody a s deklinací Měsíce roste denní nerovnost. U nepravidelného denního je jedna velká a jedna malá voda, a když Měsíc přechází rovník, vznikne na několik dní druhá velká voda.',
          ],
        },
        {
          heading: 'Vliv pobřeží',
          p: [
            'Maximum přílivu se na místě opožďuje za kulminací Měsíce a Slunce často o několik hodin, protože se zpožďuje pohyb vodních částic. Interval dmutí při syzygiích se nazývá **přístavní čas**.',
            'Teoretická výška přílivu je v průměru 0,8 m, v zálivu Fundy ale 15 až 20 m. Příliv tvoří přílivové plošiny, **vaty**, a pohání přílivové a odlivové proudy.',
            'Přílivová vlna jde proti proudu řek (na Labi 150 km až po Geesthacht). Mořská voda je hustší a teče do řeky u dna, někde se tvoří přílivový příboj, třeba **pororoca** na Amazonce.',
            '**Bouřlivý příboj** vzniká, když se astronomický příliv spojí s větrem. V některých katastrofách při něm zahynulo mnoho lidí.',
          ],
        },
        {
          heading: 'Využití slapů',
          p: [
            'Každý přístav má znát své **konstanty přílivu**, tedy přístavní čas a výšku přílivu. Mělké přístavy jsou totiž pro lodě přístupné jen při přílivu. Spojnice stejných přístavních časů na mapě jsou **izorhachie** a ukazují postup přílivové vlny.',
            'Přílivové elektrárny stojí na přehradní hrázi přes řeku, turbíny pohání voda, která teče na jednu nebo na druhou stranu. Ideální je příliv vysoký 5 až 10 m. První stála ve Francii na řece La Rance u Saint-Malo.',
          ],
        },
        {
          heading: 'Slapy kůry a atmosféry',
          p: [
            'Slapy zvedají i zemskou kůru, nejčastěji svisle. Mění se hodnota tíže (Měsíc 1,3, Slunce 0,6, vždy v jednotkách $10^{-6}$ m·s⁻²) a svislice se vychyluje o 0,018″ (Měsíc) a 0,008″ (Slunce). Tíži měří **gravimetry**. S pólovou silou jde o dvě základní síly, které pohybují litosférickými deskami.',
            'Slapové zrychlení při skočném přílivu může uvolnit energii a vyvolat zemětřesení. Vliv ostatních planet je zanedbatelný.',
            'Atmosféra má také slapy, tam se ale víc než Měsíc uplatňuje Slunce a ohřev vzduchu. Tlak kolísá hlavně v rovníkových oblastech s dvanáctihodinovým cyklem. Přílivový vítr má u země jen cm·s⁻¹, ve výšce 80 až 110 km (mezosféra) 10 až 50 m·s⁻¹.',
          ],
        },
        {
          heading: 'Zpomalení rotace a librace Měsíce',
          p: [
            'Měsíc působí na Zemi silami F₁ a F₂. F₁ částečně brzdí rotaci Země a F₂ ji částečně urychluje. Bod blíž k Měsíci má ale větší sílu, výslednice proto míří proti směru rotace a Zemi **zpomaluje**. Za 50 let se tím nasbírá asi 25 s, které se musí přidávat do kalendáře.',
            'Stejně se zpomalil Měsíc a má **vázanou rotaci**: ze Země vidíme vždy jen jednu jeho stranu. Měsíc se při oběhu mírně kývá, tomu říkáme **librace**, a díky ní vidíme až 59 % jeho povrchu.',
            'Librace je **fyzická** (Měsíc není koule), **optická** v délce a v šířce, a **paralaktická** (pozorovatel se pohybuje s rotující Zemí).',
          ],
        },
      ],
      controls: {
        phase: { label: 'Fáze Měsíce' },
        spin: { label: 'Rotace Země' },
        dec: { label: 'Deklinace Měsíce' },
        lat: { label: 'Šířka pozorovatele' },
      },
      readouts: { amp: 'Amplituda přílivu', kind: 'Příliv', crit: 'Mezní šířka jednodenního dmutí', type: 'Příliv na tvé šířce' },
      plots: { month: 'Amplituda přílivu během synodického měsíce v procentech samotného Měsíce. Svislá čára je zvolená fáze, šedá čára je Měsíc sám.', tide: 'Výška hladiny během jednoho lunárního dne (24 h 50 min) na zvolené šířce, jen vliv Měsíce. Šedá čára je střední úroveň (SUM).' },
      caption: 'Elipsoid je zvětšen a Měsíc leží blíž, než odpovídá měřítku. Slunce je ve skutečnosti 400krát dál.',
      labels: {
        moon: 'Měsíc', sun: 'Slunce, velmi daleko', spring: 'skočný', neap: 'hluchý', between: 'přechodný', new: 'nov', full: 'úplněk', quarter: 'čtvrť',
        semidiurnal: 'půldenní pravidelný', unequal: 'půldenní nestejný', diurnal: 'denní',
      },
    },
    seismic: {
      nav: 'Stavba Země a seismické vlny',
      title: 'Stavba Země a seismické vlny',
      sections: [
        {
          heading: 'Seismické vlny a jejich zákony',
          p: [
            '**Seismologie** (seismos = otřes) studuje, jak elastické vlny procházejí tělesem Země. **Užitá seismika** zkoumá pohyby těchto vln a využívá je třeba při průzkumu. Vlny vznikají při zemětřesení nebo při odpalu nálože.',
            'Vlna rozkmitá částici prostředí a ta předá pohyb sousedním částicím. Tak se vlnění šíří. Obvykle jde o krátký impuls o trvání $\\delta T$. V pozdním čase $t$ kmitají jen body, jejichž vzdálenost $r$ od zdroje leží mezi **čelem vlny** $r = Vt$ a **týlem vlny** $r = V(t-\\delta T)$.',
            '**Hodochrona** je závislost času příchodu vlny na vzdálenosti od zdroje. **Zápis vlny** je časový průběh pohybu částic, **první nasazení** $t_0$ označuje příchod čela vlny. Profil vlny popisuje amplituda a vlnová délka.',
            'Šíření se řídí třemi principy. **Huygens**: každý bod čela vlny je nový zdroj vlnění. **Fermat**: vlna jde po dráze s nejkratším časem, který nemusí být nejkratší geometrická dráha, vlna si vybírá nejrychlejší směr. **Superpozice**: vlny se šíří nezávisle a neovlivňují se, například po výbuchu dvou náloží TNT.',
          ],
        },
        {
          heading: 'Vlny P a S',
          p: [
            'V neohraničeném prostředí existují dva druhy objemových vln. **P-vlny** (podélné) procházejí pevnými i tekutými látkami. **S-vlny** (příčné) procházejí jen pevnými a jsou o 50 až 60 % pomalejší: $V_S \\approx 0{,}5 \\text{ až } 0{,}6\\, V_P$. Příčné vlny se dělí na horizontální (SH) a vertikální (SV).',
            'Rychlost vln závisí na elastických parametrech a na hustotě prostředí. Spusť zemětřesení. S-vlny se zastaví na vnějším jádru, P-vlny se na něm lámou. Na povrchu proto vznikne **stínová zóna**, kam přímé P-vlny nedorazí.',
          ],
        },
        {
          heading: 'Povrchové vlny',
          p: [
            'Mezi dvěma prostředími s různými vlastnostmi vznikají vlny hraniční. Je-li jedním z nich vzduch, jsou to **vlny povrchové**.',
            '**Rayleighova vlna** rozkmitá částice po eliptické dráze v rovině šíření. **Loveova vlna** kmitá napříč směru šíření a vzniká tam, kde má vrchní vrstva větší hustotu než podloží.',
            'Zapni povrchové vlny a spusť zemětřesení. Azurové body jsou Rayleighova vlna, červené Loveova.',
          ],
        },
        {
          heading: 'Co se děje na rozhraní',
          p: [
            'Na rozhraní dvou vrstev s různými rychlostmi a hustotami se vlna **odrazí**, **přemění** a **láme**. Odraz nastane, když se liší **vlnové odpory** (součin hustoty a rychlosti vln), a řídí se Snellovým zákonem. Při přeměně z dopadající P-vlny vznikne i S-vlna a naopak.',
            'Větší část energie se neodráží, ale proniká do podloží (lom). Když rychlost roste plynule a prostředí není vrstevnaté, paprsek se spojitě zakřivuje: je to **refragovaná vlna**. V Zemi se proto paprsky ohýbají zpět k povrchu.',
            'S rostoucí vzdáleností od zdroje energie ubývá ze tří příčin: čelo vlny se sféricky rozšiřuje (amplituda klesá), vlny se na rozhraních odrážejí a mění a nedokonalá pružnost přeměňuje část energie v teplo (absorpce).',
            'Rychlost vln závisí na minerálním složení hornin (teplotě), na pórovitosti a výplni pórů. Čím víc je hornina narušená, tím je rychlost nižší.',
          ],
        },
        {
          heading: 'Co je pod nohama',
          p: [
            'O nitru Země víme z hodochron vln P a S, z nich se určí rychlost v jednotlivých částech Země. Australský fyzik **Bullen** z nich sestavil základní seismický model: **kůra, plášť a jádro**.',
            '**Mohorovičićova diskontinuita** odděluje kůru od pláště, rychlost vln tu vzroste o 0,5 až 1 km·s⁻¹. **Gutenbergova diskontinuita** odděluje plášť od jádra: rychlost P-vln náhle klesne a S-vlny mizí. Vnější jádro je tedy tekuté, vnitřní pevné. Tloušťka kůry je v modelu přehnaná.',
            'Bullen rozdělil Zemi na vrstvy A až G. **A** je kůra do 33 km. **B** svrchní plášť do 400 km, **C** střední plášť do 1000 km a **D** spodní plášť do 2900 km. **E** je vnější jádro do 4980 km, **F** přechodná zóna do 5120 km a **G** vnitřní jádro až do středu (6378 km). Plášť tvoří vrstvy B až D, jádro E až G. Zapni vrstvy a porovnej s modelem. Vrstvy B a C jsou v modelu rozšířené.',
            '**Conradova diskontinuita** odděluje v kůře granitickou a čedičovou vrstvu. **Astenosféra** je vrstva se sníženou rychlostí vln, silná 100 až 150 km.',
          ],
        },
        {
          heading: 'Zemětřesení',
          p: [
            'Konvekční proudy, izostatické síly a gravitace v kůře a svrchním plášti dlouho vytvářejí napětí. Když překročí pevnost horniny, nejčastěji ve smyku, mechanická energie se náhle uvolní: je to **zemětřesení**. Je to soubor krátkých pohybů při změně napětí v horninách.',
            '**Ohnisko** je prostor konečných rozměrů, kde zemětřesení vzniká. Jeho těžiště je **hypocentrum**, kolmý průmět na povrch je **epicentrum**. **Hloubka ohniska** je vzdálenost mezi nimi. **Epicentrální vzdálenost** je vzdálenost epicentra od místa pozorování. **Epicentrální čas** je okamžik, kdy se otřes projeví v epicentru, **hypocentrální čas** okamžik vzniku v ohnisku. Okolí epicentra nejvíc postižené otřesem je **pleistoseistní oblast**.',
            'Podle původu je 90 % zemětřesení tektonických (smykový pohyb ker, svislé posuny do 12 m, vodorovné do 9 m, katastrofální). Sopečných je 7 % (hypocentrum do 10 km, malá intenzita, **zemětřesné roje**: sled otřesů o stejné síle bez hlavního). Řítivých je 3 % (propad stropů podzemních prostor, mělké a místní, ale mohou škodit).',
            'Podle hloubky rozlišujeme mělká (do 60 km, všechny druhy), středně hluboká (60 až 300 km, svrchní plášť, endogenní děje v subdukčních zónách) a hluboká (až 700 km, subdukční zóny). Asi 80 % hlubokých zemětřesení je v pacifické oblasti.',
          ],
        },
        {
          heading: 'Tsunami',
          p: [
            'Podmořské zemětřesení může vyvolat vlnu **tsunami**. Příčinou bývá i sopečná činnost, sesuvy, řícení břehů nebo skluzy sedimentů.',
            'Vlnová délka je 150 až 300 km, na volném moři měří vlna do 1 m a běží až 1000 km·h⁻¹. U pobřeží klesá hloubka a pobřeží se často zužuje, voda se nemá kam rozpínat, a proto vlna roste do výšky.',
            'Příklady: souostroví Samoa 30. 9. 2009 (magnitudo 8,3) a Tóhoku v Japonsku 11. 3. 2011 (magnitudo 9,0).',
          ],
        },
        {
          heading: 'Intenzita a účinky',
          p: [
            'Účinky se dělí na **makroseismické** a **mikroseismické**. Makroseismické vidíme: praskliny, sesuvy, posuny bloků, změny řečišť, zvuky i škody na budovách. Od pleistoseistní oblasti intenzita na všechny strany klesá.',
            'Intenzitu hodnotí stupnice podle účinků. Mezinárodní je dvanáctistupňová **MCS** (Mercalli–Cancani–Sieberg). Další jsou dvanáctistupňová **MSK-64** (Medveděv–Sponheuer–Kárník) a **EMS-98** (evropská makroseismická stupnice).',
            'Na mapách se spojují místa se stejným projevem: **izoseisty** (stejná intenzita), **izobaby** (stejné škody) a **izokusty** (stejný zvukový doprovod).',
          ],
        },
        {
          heading: 'Magnitudo a energie',
          p: [
            '**Magnitudo** $M$ je dekadický logaritmus amplitudy $a$ v mikrometrech, zaznamenané standardním Woodovým–Andersonovým krátkoperiodickým seismografem ve vzdálenosti 100 km od epicentra.',
            'Energie roste podle druhého vztahu, o jeden stupeň magnituda asi 32krát. Posuň jezdec a sleduj, kolikrát je energie větší než u magnituda 5.',
            '**Richterova stupnice** (1935, Richter a Gutenberg) vychází ze středního zemětřesení v jižní Kalifornii, asi 5. Má horní limit, velká zemětřesení mají kolem 7. Je silně zkreslená, když je epicentrum dál než 600 km.',
            '**Momentová stupnice** (1979, Hanks a Kanamori) je logaritmická a opravuje Richterovu. U středních zemětřesení dává stejné hodnoty, nemá horní limit a zkresluje jen nízké stupně pod 3.',
          ],
        },
        {
          heading: 'Seismografy a rozložení zemětřesení',
          p: [
            'Mikroseismické účinky měří **seismografy** na principu setrvačné hmoty. Zaznamenávají pohyb ve směru sever–jih, východ–západ a svislý. Jeden přístroj měří zpravidla jen jeden z nich.',
            'Podle počtu otřesů jsou oblasti **seismické** (hodně), **peneseismické** (málo) a **aseismické** (prakticky žádné). Prognóza zemětřesení (seismické rajónování) dělá mapy rizika. Užitá seismika využívá i nálože v moři, například k poznání stavby dna.',
            'Zemětřesení leží na rozhraních litosférických desek: **cirkumpacifický pás** má 80 %, **mediteránní pás** (zlomy, vulkanismus, třeba Itálie) a střední oceánské hřbety s aktivními hlubinnými zlomy.',
            'Povrch se navíc stále slabě hýbe: **seismický neklid** s periodami 0,1 až 10 000 s. Kmity s frekvencí nad 1 Hz způsobuje lidská činnost (doprava, průmysl), kmity s periodou 3 až 9 s oceánské mikroseismy.',
          ],
        },
      ],
      controls: {
        quake: { label: 'Spustit zemětřesení' },
        showP: { label: 'Vlny P' },
        showS: { label: 'Vlny S' },
        surf: { label: 'Povrchové vlny' },
        layers: { label: 'Bullenovy vrstvy A–G' },
        mag: { label: 'Magnitudo' },
      },
      readouts: { shadow: 'Stínová zóna P-vln', energy: 'Energie proti magnitudu 5' },
      plots: { hodo: 'Hodochrony modelu: čas příchodu P-vln (azurově) a S-vln (žlutě) podle vzdálenosti od epicentra. Mezi křivkami P-vln je stínová zóna. Časy jsou jen modelové.' },
      caption: 'Dráhy paprsků jsou zjednodušený model. Kůra je kvůli čitelnosti několikanásobně silnější a vrstvy B a C jsou rozšířené.',
      labels: {
        crust: 'kůra',
        mantle: 'plášť',
        outer: 'vnější jádro (tekuté)',
        inner: 'vnitřní jádro',
        moho: 'Moho',
        gutenberg: 'Gutenberg',
        epicentre: 'epicentrum',
        focus: 'hypocentrum',
        shadow: 'stínová zóna',
        s: 'S-vlny sem nedorazí',
        la: 'A', lb: 'B', lc: 'C', ld: 'D', le: 'E', lf: 'F', lg: 'G',
      },
    },
  },
}

export type Dict = typeof cs
