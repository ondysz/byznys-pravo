// Obchod: zboží za hvězdičky. id se ukládá do postupu, proto ho nikdy neměň ani nemaž.
// cat = záložka, p = cena, d = popis, svg = kresba na Paragrafíkovi (kruh má střed 60,60 a poloměr 48).
{
const O=' stroke="#14161a" stroke-width="2.5" stroke-linejoin="round" stroke-linecap="round"';
window.SHOP={
cats:[
  {id:'hlava',n:'Na hlavu'},{id:'oblicej',n:'Na obličej'},{id:'krk',n:'Na krk'},{id:'ruka',n:'Do ruky'},
  {id:'telo',n:'Barva'},{id:'skin',n:'Vzhled appky'},{id:'konfety',n:'Konfety'},{id:'zvuk',n:'Zvuky'},{id:'pomoc',n:'Pomocníci'}
],
items:[
// hlava
{id:'santa',cat:'hlava',n:'Vánoční čepice',p:100,d:'Povinná výbava na prosinec.',svg:'<path d="M27 24C30-4 58-22 88-13c12 4 19 14 19 26l-9 1c-3-6-8-8-14-6 7 5 10 11 10 16z" fill="#e6261f"'+O+'/><circle cx="103" cy="18" r="7.5" fill="#fff"'+O+'/><rect x="21" y="18" width="78" height="14" rx="7" fill="#fff"'+O+'/>'},
{id:'kulich',cat:'hlava',n:'Kulich',p:150,d:'Na čekání na studeném nástupišti.',svg:'<path d="M26 26C24-9 96-9 94 26z" fill="#0a5cff"'+O+'/><path d="M44 1l-4 20M60-2v22M76 1l4 20" stroke="#fff" stroke-opacity=".45" stroke-width="3" stroke-linecap="round"/><circle cx="60" cy="-7" r="9" fill="#ffd23f"'+O+'/><rect x="21" y="18" width="78" height="14" rx="7" fill="#ffd23f"'+O+'/>'},
{id:'ksiltovka',cat:'hlava',n:'Kšiltovka',p:250,d:'Pro podnikatele, co teprve začíná.',svg:'<path d="M27 28C27-1 93-1 93 28z" fill="#00a05a"'+O+'/><path d="M56 27c18-8 48-7 60 4-15 5-40 5-60 2z" fill="#007a45"'+O+'/><circle cx="60" cy="6" r="3.5" fill="#fff"'+O+'/>'},
{id:'party',cat:'hlava',n:'Party čepička',p:300,d:'Na oslavu první zaplacené faktury.',svg:'<path d="M37 24L60-22l23 46q-23 9-46 0z" fill="#d10f74"'+O+'/><path d="M50 4l17-3M44 16l31-5" stroke="#ffd23f" stroke-width="5" stroke-linecap="round"/><circle cx="60" cy="-22" r="6.5" fill="#ffd23f"'+O+'/>'},
{id:'biret',cat:'hlava',n:'Čapka absolventa',p:600,d:'Titul z byznys práva, bez školného.',svg:'<path d="M33 8v20q27 13 54 0V8z" fill="#2b3040"'+O+'/><path d="M60-14l50 17-50 17L10 3z" fill="#3b4258"'+O+'/><path d="M60 3l37 6v17" stroke="#ffb400" stroke-width="3" fill="none" stroke-linecap="round"/><path d="M93 25h8l2 12H91z" fill="#ffb400"'+O+'/>'},
{id:'cylindr',cat:'hlava',n:'Cylindr',p:800,d:'Kapitalista ze staré školy.',svg:'<path d="M36-22h48l-4 42H40z" fill="#343a4a"'+O+'/><path d="M38.900 7h42.200L80 20H40z" fill="#e6261f"'+O+'/><rect x="20" y="17" width="80" height="10" rx="5" fill="#343a4a"'+O+'/>'},
{id:'paruka',cat:'hlava',n:'Soudcovská paruka',p:1200,d:'Ctihodnosti, máte slovo.',svg:'<path d="M12 72C2 10 38 0 60 0s58 10 48 72l-15 2c3-34-11-48-33-48S24 40 27 74z" fill="#f6f2e8"'+O+'/><path d="M34 17q6-8 13 0M53 11q7-8 14 0M73 17q7-8 13 0M22 34q5-8 11-2M87 32q6-6 11 2" stroke="#b9b09c" stroke-width="2.500" fill="none" stroke-linecap="round"/><g fill="#f6f2e8"'+O+'><circle cx="18" cy="74" r="8.500"/><circle cx="18" cy="89" r="8.500"/><circle cx="102" cy="74" r="8.500"/><circle cx="102" cy="89" r="8.500"/></g>'},
{id:'koruna',cat:'hlava',n:'Královská koruna',p:2500,d:'Jen pro ty, co projeli pořádný kus mapy.',svg:'<path d="M29 25L24-9l20 16L60-17 76 7l20-16-5 34q-31 9-62 0z" fill="#ffc42e"'+O+'/><circle cx="24" cy="-10" r="4.500" fill="#e6261f"'+O+'/><circle cx="60" cy="-18" r="4.500" fill="#0a5cff"'+O+'/><circle cx="96" cy="-10" r="4.500" fill="#e6261f"'+O+'/><circle cx="60" cy="16" r="5" fill="#00a05a"'+O+'/><circle cx="42" cy="15" r="3.500" fill="#fff"/><circle cx="78" cy="15" r="3.500" fill="#fff"/>'},
// obličej
{id:'bryle',cat:'oblicej',n:'Kulaté brýle',p:150,d:'Hned vypadá, že čte obchodní podmínky.',svg:'<g fill="#cfe6ff" fill-opacity=".35" stroke="#14161a" stroke-width="3.500"><circle cx="46" cy="56" r="12.500"/><circle cx="74" cy="56" r="12.500"/></g><path d="M58.500 54q1.500-2 3 0M33.500 54l-6-3M86.500 54l6-3" stroke="#14161a" stroke-width="3.500" fill="none" stroke-linecap="round"/>'},
{id:'slunecni',cat:'oblicej',n:'Sluneční brýle',p:350,d:'Pasivní příjem na obzoru.',svg:'<path d="M31 47h27v8c0 7-5 12-13 12s-13-5-14-12zM62 47h27v8c-1 7-6 12-14 12s-13-5-13-12z" fill="#1b1f29"'+O+'/><path d="M57 49h6M31 49l-6-2M89 49l6-2" stroke="#14161a" stroke-width="4" stroke-linecap="round"/><path d="M37 52l7 9M68 52l7 9" stroke="#fff" stroke-opacity=".55" stroke-width="3" stroke-linecap="round"/>'},
{id:'knir',cat:'oblicej',n:'Knír',p:400,d:'Vzbuzuje důvěru u notáře.',svg:'<path d="M60 65c-7-6-17-3-24 6 2 1 4 1 6 0-1 3 14 5 18-2 4 7 19 5 18 2 2 1 4 1 6 0-7-9-17-12-24-6z" fill="#6b3f1d"'+O+'/>'},
{id:'monokl',cat:'oblicej',n:'Monokl',p:700,d:'Na čtení drobného písma ve smlouvách.',svg:'<circle cx="73" cy="56" r="13" fill="#cfe6ff" fill-opacity=".3" stroke="#d99a00" stroke-width="4"/><path d="M85 61c6 10 6 22-2 32" stroke="#d99a00" stroke-width="2.500" fill="none" stroke-dasharray="1 5" stroke-linecap="round"/>'},
// krk
{id:'motylek',cat:'krk',n:'Motýlek',p:200,d:'Na slavnostní podpis smlouvy.',svg:'<path d="M60 101L39 90v22zM60 101l21-11v22z" fill="#e6261f"'+O+'/><circle cx="60" cy="101" r="5.500" fill="#b81b15"'+O+'/>'},
{id:'kravata',cat:'krk',n:'Kravata',p:250,d:'Schůzka s bankou v deset.',svg:'<path d="M56 102h8l5 19-9 9-9-9z" fill="#0a5cff"'+O+'/><path d="M55 117l12-7" stroke="#fff" stroke-width="3" stroke-linecap="round"/><path d="M52 92h16l-4 11h-8z" fill="#0a5cff"'+O+'/>'},
{id:'sala',cat:'krk',n:'Pletená šála',p:300,d:'Teplo i při čekání na úřadě.',svg:'<path d="M75 100l13 27 11-5-12-28z" fill="#ff8a1f"'+O+'/><path d="M19 86q41 34 82 0l-5 14q-36 27-72 0z" fill="#ff8a1f"'+O+'/><path d="M36 98l-3 10M52 104l-1 10M69 104l1 10M85 98l3 9" stroke="#fff" stroke-width="4" stroke-linecap="round"/>'},
{id:'medaile',cat:'krk',n:'Zlatá medaile',p:900,d:'Za vytrvalost v paragrafech.',svg:'<path d="M42 92l13 22 5-6 5 6 13-22z" fill="#e6261f"'+O+'/><circle cx="60" cy="117" r="12" fill="#ffc42e"'+O+'/><path d="M60 109.500l2.300 4.900 5.300.6-4 3.600 1.200 5.200-4.800-2.700-4.800 2.700 1.200-5.200-4-3.600 5.300-.6z" fill="#fff"/>'},
// ruka
{id:'kafe',cat:'ruka',n:'Káva s sebou',p:150,d:'Daňově uznatelná? To víš z linky Daně.',svg:'<path d="M98 86h22l-3 30h-16z" fill="#fff"'+O+'/><path d="M99.200 95h19.600l-1.200 12h-17.200z" fill="#a8683a"'+O+'/><rect x="95.500" y="80" width="27" height="7" rx="3" fill="#6b3f1d"'+O+'/>',hand:[99,101]},
{id:'balonek',cat:'ruka',n:'Srdíčkový balónek',p:350,d:'Pro sladěné dvojice.',svg:'<path d="M104 96c6-16-2-26 8-44" stroke="#14161a" stroke-width="2.500" fill="none" stroke-linecap="round"/><path d="M113 52C99 41 94 32 97 24c3-8 13-8 17 0 5-7 15-6 17 2 2 9-6 17-18 26z" fill="#ff3d7f"'+O+'/><path d="M102 27q1-4 5-4" stroke="#fff" stroke-width="3" fill="none" stroke-linecap="round"/>',hand:[104,97]},
{id:'kufrik',cat:'ruka',n:'Kufřík',p:500,d:'Uvnitř jsou jen svačiny a jedna faktura.',svg:'<path d="M100 99v-6h14v6" fill="none"'+O+'/><rect x="89" y="99" width="36" height="25" rx="4" fill="#8b5a2b"'+O+'/><path d="M89 109h36" stroke="#14161a" stroke-width="2.500"/><rect x="103" y="105" width="8" height="8" rx="2" fill="#ffc42e"'+O+'/>',hand:[107,94]},
{id:'kladivko',cat:'ruka',n:'Soudcovské kladívko',p:900,d:'Námitka se zamítá.',svg:'<path d="M101 106l13-25" stroke="#14161a" stroke-width="9" stroke-linecap="round"/><path d="M101 106l13-25" stroke="#a8683a" stroke-width="4.500" stroke-linecap="round"/><g transform="rotate(27 115 76)"><rect x="100" y="68" width="30" height="16" rx="4" fill="#8b5a2b"'+O+'/><path d="M107 68v16M123 68v16" stroke="#ffc42e" stroke-width="3"/></g>',hand:[103,102]},
// barva těla
{id:'t_noc',cat:'telo',n:'Půlnoční',p:400,d:'Tmavě modrý kabátek na každé lince.',stops:['#3c4a9e','#141a3d']},
{id:'t_duha',cat:'telo',n:'Duhový',p:1000,d:'Všechny linky najednou.',stops:['#e6261f','#ffb400','#00a05a','#0a5cff','#7b3fe4']},
{id:'t_zlato',cat:'telo',n:'Zlatý',p:2000,d:'Pevný jako zlatá rezerva.',stops:['#fff0a8','#ffc42e','#b87700']},
// vzhled appky
{id:'s_noc',cat:'skin',n:'Noční jízda',p:400,d:'Tmavě modrá mapa, ať je den nebo noc.',pv:['#0b1030','#eef1ff']},
{id:'s_papir',cat:'skin',n:'Starý plánek',p:400,d:'Mapa vytištěná na zažloutlém papíře.',pv:['#f6ecd2','#2b2418']},
{id:'s_vata',cat:'skin',n:'Cukrová vata',p:500,d:'Paragrafy v růžové.',pv:['#ffeaf2','#3a1026']},
{id:'s_vip',cat:'skin',n:'VIP salonek',p:1500,d:'Černá a zlatá. Vstup jen pro pilné.',pv:['#14110a','#ffd97a']},
// konfety
{id:'k_srdce',cat:'konfety',n:'Srdíčka',p:200,d:'Za každou správnou odpověď.',k:'heart',cols:['#ff3d7f','#e6261f','#ff8fb3','#d10f74']},
{id:'k_hvezdy',cat:'konfety',n:'Hvězdičky',p:250,d:'Hvězdy za hvězdičky.',k:'star',cols:['#ffb400','#ffd23f','#ff8a1f','#0a5cff']},
{id:'k_par',cat:'konfety',n:'Paragrafy',p:350,d:'Déšť znaků §.',k:'par',cols:['#e6261f','#0a5cff','#00a05a','#7b3fe4','#ff8a1f']},
{id:'k_penize',cat:'konfety',n:'Bankovky',p:600,d:'Sprška peněz. Nezapomeň je zdanit.',k:'cash',cols:['#2fa36b','#4cb884','#1f8a57']},
// zvuky
{id:'z_zvonky',cat:'zvuk',n:'Zvonkohra',p:200,d:'Jemné cinkání místo pípání.',k:'bell'},
{id:'z_retro',cat:'zvuk',n:'Retro konzole',p:300,d:'Osmibitové zvuky ze staré hry.',k:'retro'},
{id:'z_gong',cat:'zvuk',n:'Staniční gong',p:400,d:'Jako hlášení na nástupišti.',k:'gong'},
// pomocníci (spotřební)
{id:'mraz',cat:'pomoc',n:'Záchrana série',p:200,max:2,d:'Když vynecháš den, sama se použije a série ti zůstane.'},
{id:'joker',cat:'pomoc',n:'Joker 50:50',p:50,max:5,d:'V otázce s výběrem škrtne dvě špatné odpovědi.'}
]};
}
