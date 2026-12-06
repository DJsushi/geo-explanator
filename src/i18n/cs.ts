// All user-visible text lives here. Formulas are language-neutral and stay in code.
export const cs = {
  meta: {
    lang: 'cs',
    title: 'Pohyby Země, slapy a seismologie — interaktivní atlas',
    description: 'Interaktivní 3D výklad fyzické geografie: rotace Země, Coriolisova síla, roční období, precese, slapy a seismické vlny.',
  },
  masthead: {
    title: 'Země v pohybu',
    lead: 'Rotace, oběh, precese, slapy a seismické vlny. Šest modelů, které si můžeš roztočit sám. Výklad vychází z poznámek k fyzické geografii.',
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
  },
  ui: { on: 'zapnuto', off: 'vypnuto' },
  chapters: {
    rotation: {
      nav: 'Rotace Země',
      title: 'Rotace Země',
      sections: [
        {
          heading: 'Obvodová rychlost',
          p: [
            'Země se otáčí od západu k východu, při pohledu ze severního pólu tedy proti směru hodinových ručiček. Jedno otočení vůči hvězdám trvá **siderický den: 23 h 56 min 4,1 s**.',
            'Úhlová rychlost $\\omega = 2\\pi / T$ je pro všechny body povrchu stejná. Obvodová rychlost se ale mění se zeměpisnou šířkou: největší je na rovníku (465 m·s⁻¹), na pólech je nulová.',
            'Posuň bod po poledníku a sleduj šipku. Na 50° s. š. dostaneš 299 m·s⁻¹. Stejně se mění i odstředivé zrychlení: nejvyšší je na rovníku, na pólech nulové.',
          ],
        },
        {
          heading: 'Osa drží směr',
          p: [
            'Platí zákon zachování momentu hybnosti: součin úhlové rychlosti $\\omega_Z$ a momentu setrvačnosti $I_Z$ nezmění žádná vnitřní síla. Osa rotace proto zůstává v prostoru rovnoběžná sama se sebou.',
            'Změnit ho mohou jen vnější síly nebo **přerozdělení hmoty**, třeba v ledovcích a oceánech. Pak se těleso pootočí vůči ose a body na povrchu změní zeměpisné souřadnice.',
          ],
        },
        {
          heading: 'Rotace není rovnoměrná',
          p: [
            'Dlouhodobě se Země zpomaluje: den se za století prodlouží o 0,001 až 0,002 s. Zjistilo se to z přírůstků fosilních korálů. V kambriu měl den asi 21 h a rok 415 dní, na konci křídy 23,67 h a 370,3 dne.',
            'K tomu přicházejí nepravidelné skoky (nejčastěji 0,0034 s, způsobené pohyby desek nebo skalními říceními) a sezónní kolísání: roční o 0,022 s, půlroční o 0,010 s.',
          ],
        },
        {
          heading: 'Důkazy rotace',
          p: [
            'Nepřímé: kdyby se nebeská sféra otočila za 24 h kolem nehybné Země, musela by mít vzdálená tělesa nepředstavitelné rychlosti a všechna by měla shodnou oběžnou dobu.',
            'Přímé: Coriolisova síla a Foucaultovo kyvadlo (další kapitola) a odchylka volně padajících těles k východu, která na rovníku nevzniká.',
          ],
        },
      ],
      controls: {
        lat: { label: 'Zeměpisná šířka', unit: '°' },
        spin: { label: 'Rotace Země' },
      },
      readouts: { speed: 'Obvodová rychlost' },
      caption: 'Rotace je zrychlena. Délka šipky odpovídá rychlosti bodu, ne uražené dráze.',
      labels: { pole: 'severní pól', equator: 'rovník', point: 'bod' },
    },
    coriolis: {
      nav: 'Coriolisova síla',
      title: 'Coriolisova síla',
      sections: [
        {
          heading: 'Pokus s kotoučem',
          p: [
            'Na vodorovném kotouči vypustíme z bodu A kouli konstantní rychlostí. Stojí-li kotouč, koule opíše přímku. Otáčí-li se, posune se kotouč pod koulí a na něm zůstane **zakřivená stopa**: vůči kotouči koule uhýbá.',
            'Zrychlení, které tuto odchylku způsobuje, je $a_C = 2v\\omega$. Zapni a vypni rotaci a porovnej přímou dráhu s uchýlenou stopou. Kotouč se točí proti směru hodinových ručiček jako severní polokoule při pohledu shora a koule uhýbá **doprava**.',
            'Přepni na jižní polokouli a odchylka se obrátí doleva.',
          ],
        },
        {
          heading: 'Na Zemi',
          p: [
            'Pohyb po zemském povrchu ovlivňuje jen složka úhlové rychlosti kolmá k povrchu, $\\omega_Z \\sin\\varphi$. Proto je uchylující síla nulová na rovníku a největší na pólech.',
            'Každé pohybující se těleso se na severní polokouli odchyluje doprava, na jižní doleva.',
          ],
        },
        {
          heading: 'Foucaultovo kyvadlo',
          p: [
            'Kyvadlo si drží rovinu kyvu, zatímco se pod ním otáčí Země. Na pólu se rovina otočí o 360° za hvězdný den, tedy o 15° za hodinu. V obecné šířce je to $15° \\cdot \\sin\\varphi$ za hodinu a na rovníku se rovina neotáčí vůbec.',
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
      },
      readouts: { dir: 'Odchylka stopy' },
      caption: 'Pohled shora. Rotace kotouče je mnohonásobně rychlejší než rotace Země, aby byl účinek vidět.',
      labels: { start: 'A', straight: 'přímá dráha', trace: 'stopa na kotouči', right: 'doprava', left: 'doleva', none: 'žádná' },
    },
    orbit: {
      nav: 'Oběh a roční období',
      title: 'Oběh kolem Slunce a roční období',
      sections: [
        {
          heading: 'Oběh a jeho důkazy',
          p: [
            'Země obíhá kolem společného těžiště se Sluncem. To leží tak blízko středu Slunce, že stačí počítat s pohybem kolem nehybného Slunce podle Keplerových zákonů.',
            'Oběh dokazuje **roční paralaxa hvězd** (Proxima Centauri 0,763″, Sirius 0,376″, Polárka 0,008″) a **aberace světla** s konstantou 20,5″.',
          ],
        },
        {
          heading: 'Sklon osy a roční období',
          p: [
            'Osa zůstává při oběhu rovnoběžná sama se sebou a svírá s rovinou ekliptiky 66°33′. Rovník proto svírá s ekliptikou úhel $\\varepsilon = 23{,}44°$ a Slunce stojí v poledne kolmo nad stále jinou šířkou, tzv. **podslunečným bodem**.',
            'Na letní slunovrat (21. 6.) je to obratník Raka, na zimní (22. 12.) obratník Kozoroha, o rovnodennostech (21. 3., 23. 9.) rovník. Táhni za datum a sleduj i terminátor, tedy hranici dne a noci.',
          ],
        },
        {
          heading: 'Výška Slunce nad obzorem',
          p: [
            'Rozhoduje úhel dopadu paprsků. V poledne je Slunce v šířce $\\varphi$ ve výšce $h = 90° - |\\varphi - \\delta|$. Podle ní se dělí klimatické pásy: v tropech je polední Slunce vždy vysoko (43° až 90°), v polárních pásech někdy vůbec nevyjde.',
            'Na horní hranici atmosféry dopadá na plochu kolmou k paprskům solární konstanta $I_0 = 1366$ W·m⁻². Na vodorovnou plochu pak $I_h = I_S \\cos z_S$, kde $z_S = 90° - h$.',
          ],
        },
        {
          heading: 'Nestejně dlouhá období',
          p: [
            'Země se na dráze pohybuje nestejně rychle, proto jsou astronomická roční období různě dlouhá. Na severní polokouli je nejdelší léto a nejkratší zima. V přísluní dostává Země o 3,44 % více záření než $I_0$, v odsluní o 3,23 % méně.',
          ],
        },
        {
          heading: 'Milankovičovy cykly',
          p: [
            'Parametry dráhy se pomalu mění a podle Milankovičovy hypotézy (1930) řídí střídání glaciálů a interglaciálů čtvrtohor.',
            'Sklon osy kolísá mezi 22°04′ a 24°34′ s periodou 41 000 let. Délka perihelu se mění s periodou 21 000 let kvůli precesi. Výstřednost dráhy $e$ (0,0007 až 0,0658) má periodu asi 100 000 let.',
            'Zalednění vzniká při relativně teplé zimě a chladném létě na severní polokouli: při nejmenším sklonu osy, největší výstřednosti a perihelu blízko 90° nebo 270°.',
          ],
        },
      ],
      controls: {
        day: { label: 'Datum' },
        lat: { label: 'Zeměpisná šířka' },
      },
      readouts: { decl: 'Šířka podslunečného bodu', noon: 'Polední výška Slunce' },
      caption: 'Vzdálenosti a velikosti nejsou v měřítku. Sklon osy je skutečný.',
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
            'Země není dokonalá koule, na rovníku má přebytek hmoty. Gravitace Slunce a Měsíce na něj působí dvojicí sil a osa rotace opisuje **plášť dvojkužele** s vrcholem ve středu Země. Na lunisolární precesi se Slunce podílí asi 60 %, Měsíc 40 %. K tomu přistupuje planetární precese, způsobená hlavně Jupiterem.',
            'Jeden oběh trvá asi **26 000 let** (platónský rok). Světový pól se posune o 1° za 72 let. Polárka je tedy jen dočasná: nejblíže pólu byla roku 2013 (27′) a za zhruba 12 000 let ji vystřídá Vega.',
          ],
        },
        {
          heading: 'Nutace',
          p: [
            'Na pomalý pohyb osy se skládají drobné kmity kolem střední polohy, **nutace**, s periodou 18,66 roku. Souvisí s otáčením uzlové přímky měsíční dráhy, takže jde hlavně o vliv Měsíce.',
            'Skutečné kmity mají jen asi 9″ ve sklonu osy a 17″ v ekliptikální délce. V modelu jsou asi tisíckrát zvětšené a zrychlené, aby byly vidět.',
          ],
        },
        {
          heading: 'Důsledky',
          p: [
            'Mění se poloha světového pólu a **jarního bodu**. Začátky ročních období se proto pomalu posouvají vůči hvězdám, tropický rok je asi o 20 minut kratší než siderický a mění se souřadnice hvězd (ekliptikální délka, deklinace, rektascenze). Za desítky tisíc let se změní i vzhled oblohy.',
          ],
        },
        {
          heading: 'Pohyby pólů po povrchu',
          p: [
            'Osa rotace a osa symetrie Země nesplývají, a tak se póly vůči povrchu drobně pohybují. Chandlerova perioda trvá 14 měsíců (pružnost Země), Eulerova 12 měsíců (sezónní přesuny vzduchu a vody).',
            'Dlouhodobě je posouvá **pólová síla**. Je úměrná $\\sin 2\\varphi$, takže je nulová na pólech i rovníku a největší na 45° šířky.',
          ],
        },
      ],
      controls: {
        time: { label: 'Čas od dneška' },
        nutation: { label: 'Zvětšená nutace' },
      },
      readouts: { year: 'Rok', star: 'Pól míří k' },
      caption: 'Sklon osy je skutečný. Nutace je zvětšena asi tisíckrát.',
      labels: { polaris: 'Polárka', vega: 'Vega', thuban: 'Thuban', polarisDat: 'Polárce', vegaDat: 'Vegě', thubanDat: 'Thubanu', none: 'žádné jasné hvězdě', ecliptic: 'rovina ekliptiky', path: 'dráha pólu' },
    },
    tides: {
      nav: 'Slapy',
      title: 'Slapy',
      sections: [
        {
          heading: 'Odkud se slapy berou',
          p: [
            'Měsíc přitahuje blízkou stranu Země silněji než střed a vzdálenou stranu slaběji. Rozdíl sil natahuje Zemi do **přílivového elipsoidu** se dvěma vzdutími: pod Měsícem a na opačné straně. Na odvrácené straně k tomu přispívá odstředivá síla pohybu Země kolem společného těžiště se Měsícem.',
            'Slapové zrychlení klesá s třetí mocninou vzdálenosti. Proto Měsíc, byť mnohem lehčí, působí asi dvakrát silněji než Slunce.',
          ],
        },
        {
          heading: 'Skočný a hluchý příliv',
          p: [
            'Slunce vytváří vlastní, slabší elipsoid. Kolem novu a úplňku se oba sčítají: nastává **skočný příliv**. V první a poslední čtvrti se částečně ruší: nastává **hluchý příliv**.',
            'Posuň fázi Měsíce a sleduj tvar hladiny. Amplituda je v poměru k samotnému Měsíci.',
          ],
        },
        {
          heading: 'Typy přílivů',
          p: [
            'Půldenní příliv má dvě velké a dvě malé vody za 12 h 50 min. Denní příliv má jednu velkou a jednu malou vodu a nastává hlavně při velké deklinaci Měsíce. Dále existují smíšené a anomální (mělčinové) přílivy.',
            'Výška přílivu závisí na pobřeží. Teoreticky je asi 0,8 m, v zálivu Fundy ale 15 až 20 m. Využívají ji přílivové elektrárny, první stála na řece La Rance ve Francii.',
          ],
        },
        {
          heading: 'Kůra, atmosféra a rotace Země',
          p: [
            'Slapy zvedají i zemskou kůru a pohybují atmosférou. Slapové tření zároveň zpomaluje rotaci Země, den se proto prodlužuje a kalendář potřebuje korekce. Totéž dříve zpomalilo Měsíc, a proto k nám míří vždy stejná strana.',
          ],
        },
      ],
      controls: {
        phase: { label: 'Fáze Měsíce' },
        spin: { label: 'Rotace Země' },
      },
      readouts: { amp: 'Amplituda přílivu', kind: 'Příliv' },
      caption: 'Elipsoid je zvětšen a Měsíc leží blíž, než odpovídá měřítku. Slunce je ve skutečnosti 400krát dál.',
      labels: { moon: 'Měsíc', sun: 'Slunce, velmi daleko', spring: 'skočný', neap: 'hluchý', between: 'přechodný', new: 'nov', full: 'úplněk', quarter: 'čtvrť' },
    },
    seismic: {
      nav: 'Stavba Země a seismické vlny',
      title: 'Stavba Země a seismické vlny',
      sections: [
        {
          heading: 'Co je pod nohama',
          p: [
            'O nitru Země víme z průchodu seismických vln. Bullenův model dělí Zemi na **kůru, plášť a jádro**. Hranice se poznají podle skoku v rychlosti vln.',
            '**Mohorovičićova diskontinuita** odděluje kůru od pláště, rychlost vln tu vzroste o 0,5 až 1 km·s⁻¹. **Gutenbergova diskontinuita** odděluje plášť od jádra: rychlost P-vln náhle klesne a S-vlny mizí. Vnější jádro je tedy tekuté, vnitřní pevné. Tloušťka kůry je v modelu přehnaná.',
          ],
        },
        {
          heading: 'Vlny P a S',
          p: [
            'Zemětřesení vysílá dva druhy objemových vln. **P-vlny** (podélné) procházejí pevnými i tekutými látkami. **S-vlny** (příčné) jen pevnými a jsou zhruba dvakrát pomalejší: $V_S \\approx 0{,}5 \\text{ až } 0{,}6\\, V_P$.',
            'Spusť zemětřesení. S-vlny se zastaví na vnějším jádru, P-vlny se na něm lámou. Na povrchu proto vznikne **stínová zóna**, kam přímé P-vlny nedorazí.',
          ],
        },
        {
          heading: 'Zemětřesení',
          p: [
            'Vzniká, když napětí v kůře a svrchním plášti překročí pevnost hornin, nejčastěji ve smyku. Místo vzniku je **hypocentrum** (ohnisko), jeho kolmý průmět na povrch je **epicentrum**.',
            'Podle původu je 90 % zemětřesení tektonických, 7 % sopečných a 3 % řítivých. Podle hloubky rozlišujeme mělká (do 60 km), středně hluboká (60 až 300 km) a hluboká (až 700 km), která jsou vázaná na subdukční zóny. Asi 80 % zemětřesení se odehrává kolem Tichého oceánu.',
          ],
        },
        {
          heading: 'Jak se měří',
          p: [
            'Intenzitu hodnotí makroseismické stupnice podle účinků na budovy a krajinu: dvanáctistupňové MCS, MSK-64 a evropská EMS-98. Velikost zdroje měří **magnitudo**, $M = \\log a$.',
            'Uvolněná energie roste podle vztahu níže, o jeden stupeň magnituda je to asi 32krát více. Richterova stupnice (1935) má horní limit, proto se dnes používá momentová stupnice (1979).',
            'Podmořské zemětřesení může vyvolat tsunami: na moři měří do 1 m a běží až 1000 km·h⁻¹, u pobřeží se zpomalí a vyroste. Tóhoku 11. 3. 2011 mělo magnitudo 9,0.',
          ],
        },
      ],
      controls: {
        quake: { label: 'Spustit zemětřesení' },
        showP: { label: 'Vlny P' },
        showS: { label: 'Vlny S' },
      },
      readouts: { shadow: 'Stínová zóna P-vln' },
      caption: 'Dráhy paprsků jsou zjednodušený model. Kůra je kvůli čitelnosti několikanásobně silnější.',
      labels: {
        crust: 'kůra',
        mantle: 'plášť',
        outer: 'vnější jádro (tekuté)',
        inner: 'vnitřní jádro',
        moho: 'Moho',
        gutenberg: 'Gutenberg',
        focus: 'hypocentrum',
        shadow: 'stínová zóna',
        s: 'S-vlny sem nedorazí',
      },
    },
  },
}

export type Dict = typeof cs
