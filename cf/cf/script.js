const IMGS = {
  "p3_1": "images/p3_1.jpg", "p3_2": "images/p3_2.jpg", "p3_3": "images/p3_3.jpg", "p3_4": "images/p3_4.jpg",
  "p4_1": "images/p4_1.jpg", "p4_2": "images/p4_2.jpg", "p4_3": "images/p4_3.jpg", "p4_4": "images/p4_4.jpg",
  "p5_1": "images/p5_1.jpg", "p5_2": "images/p5_2.jpg", "p5_3": "images/p5_3.jpg", "p5_4": "images/p5_4.jpg",
  "p6_1": "images/p6_1.jpg", "p6_2": "images/p6_2.jpg", "p7_1": "images/p7_1.jpg", "p7_2": "images/p7_2.jpg",
  "p8_1": "images/p8_1.jpg", "p8_2": "images/p8_2.jpg", "p9_1": "images/p9_1.jpg", "p9_2": "images/p9_2.jpg",
  "p10_1": "images/p10_1.jpg", "p10_2": "images/p10_2.jpg", "p11_1": "images/p11_1.jpg", "p11_2": "images/p11_2.jpg",
  "p12_1": "images/p12_1.jpg", "p12_2": "images/p12_2.jpg", "p13_1": "images/p13_1.jpg", "p13_2": "images/p13_2.jpg",
  "p14_1": "images/p14_1.jpg", "p14_2": "images/p14_2.jpg", "p15_1": "images/p15_1.jpg", "p15_2": "images/p15_2.jpg",
  "p16_1": "images/p16_1.jpg", "p16_2": "images/p16_2.jpg", "p17_1": "images/p17_1.jpg", "p17_2": "images/p17_2.jpg",
  "p18_1": "images/p18_1.jpg", "p18_2": "images/p18_2.jpg", "p19_1": "images/p19_1.jpg", "p19_2": "images/p19_2.jpg",
  "p20_1": "images/p20_1.jpg", "p20_2": "images/p20_2.jpg", "p21_1": "images/p21_1.jpg", "p21_2": "images/p21_2.jpg",
  "p22_1": "images/p22_1.jpg", "p22_2": "images/p22_2.jpg", "p23_1": "images/p23_1.jpg", "p23_2": "images/p23_2.jpg",
  "p24_1": "images/p24_1.jpg", "p24_2": "images/p24_2.jpg", "p25_1": "images/p25_1.jpg", "p25_2": "images/p25_2.jpg",
  "p26_1": "images/p26_1.jpg", "p26_2": "images/p26_2.jpg",
  "p27_1": "images/p27_1.jpg", "p27_2": "images/p27_2.jpg", "p27_3": "images/p27_3.jpg",
  "p28_1": "images/p28_1.jpg", "p28_2": "images/p28_2.jpg", "p28_3": "images/p28_3.jpg",
  "p29_1": "images/p29_1.jpg", "p29_2": "images/p29_2.jpg", "p29_3": "images/p29_3.jpg",
  "p30_1": "images/p30_1.jpg", "p30_2": "images/p30_2.jpg", "p30_3": "images/p30_3.jpg",
  "p31_1": "images/p31_1.jpg", "p31_2": "images/p31_2.jpg", "p31_3": "images/p31_3.jpg",
  "about_banner": "images/about_banner.jpg"
};

const PRODUCTS = [
  // Полотна
  
  {id:"1.244",cat:"fabrics",img:"p3_1",dens:"180–220 g/m² ±5%",sizes:"—",name:{ru:"Интерлок (набивной)",en:"Interlock (printed)",uz:"Interlok (gulli)"},fabric:{ru:"Интерлок",en:"Interlock",uz:"Interlok"},comp:{ru:"100% хлопок",en:"100% cotton",uz:"100% paxta"}},
  {id:"1.245",cat:"fabrics",img:"p3_2",dens:"180–220 g/m² ±5%",sizes:"—",name:{ru:"Интерлок (гладкокрашеный)",en:"Interlock (solid)",uz:"Interlok (tekis rang)"},fabric:{ru:"Интерлок",en:"Interlock",uz:"Interlok"},comp:{ru:"100% хлопок",en:"100% cotton",uz:"100% paxta"}},
  {id:"1.246",cat:"fabrics",img:"p3_3",dens:"160–200 g/m² ±5%",sizes:"—",name:{ru:"Пике (лакоста)",en:"Pique",uz:"Pike (lakosta)"},fabric:{ru:"Пике",en:"Pique",uz:"Pike"},comp:{ru:"100% хлопок",en:"100% cotton",uz:"100% paxta"}},
  {id:"1.247",cat:"fabrics",img:"p3_4",dens:"210–230 g/m² ±5%",sizes:"—",name:{ru:"Кашкорсе",en:"Kashkorse",uz:"Kashkorse"},fabric:{ru:"Кашкорсе",en:"Kashkorse",uz:"Kashkorse"},comp:{ru:"95% хлопок, 5% лайкра",en:"95% cotton, 5% lycra",uz:"95% paxta, 5% laykra"}},
  {id:"1.248",cat:"fabrics",img:"p4_1",dens:"200–300 g/m² ±5%",sizes:"—",name:{ru:"Велюр",en:"Velor (brushed / non-brushed)",uz:"Velur"},fabric:{ru:"Велюр",en:"Velor",uz:"Velur"},comp:{ru:"80% хлопок, 20% полиэстер",en:"80% cotton, 20% polyester",uz:"80% paxta, 20% poliester"}},
  {id:"1.249",cat:"fabrics",img:"p4_2",dens:"180–240 g/m² ±5%",sizes:"—",name:{ru:"Рибана",en:"Ribana",uz:"Ribana"},fabric:{ru:"Рибана",en:"Ribana",uz:"Ribana"},comp:{ru:"95% хлопок, 5% лайкра",en:"95% cotton, 5% lycra",uz:"95% paxta, 5% laykra"}},
  {id:"1.250",cat:"fabrics",img:"p4_3",dens:"130–150 g/m² ±5%",sizes:"—",name:{ru:"Кулирная гладь (меланж)",en:"Single jersey (melange)",uz:"Kulir (melanj)"},fabric:{ru:"Кулирная гладь (Supreme)",en:"Single jersey (Supreme)",uz:"Kulir (Supreme)"},comp:{ru:"100% хлопок",en:"100% cotton",uz:"100% paxta"}},
  {id:"1.251",cat:"fabrics",img:"p4_4",dens:"165–180 g/m² ±5%",sizes:"—",name:{ru:"Кулирная гладь с лайкрой",en:"Single jersey with lycra",uz:"Laykrali kulir"},fabric:{ru:"Кулирная гладь (Supreme)",en:"Single jersey (Supreme)",uz:"Kulir (Supreme)"},comp:{ru:"95% хлопок, 5% лайкра",en:"95% cotton, 5% lycra",uz:"95% paxta, 5% laykra"}},
  {id:"1.252",cat:"fabrics",img:"p5_1",dens:"180–240 g/m² ±5%",sizes:"—",name:{ru:"Футер (двухнитка с начёсом)",en:"Footer (double-thread, brushed)",uz:"Futer (ikkinchi ipli, tuki bilan)"},fabric:{ru:"Футер 20/10, 20/20, 30/10, 30/20",en:"Footer 20/10, 20/20, 30/10, 30/20",uz:"Futer 20/10, 20/20, 30/10, 30/20"},comp:{ru:"100% хлопок",en:"100% cotton",uz:"100% paxta"}},
  {id:"1.253",cat:"fabrics",img:"p5_2",dens:"200–250 g/m² ±5%",sizes:"—",name:{ru:"Футер (двухнитка с лайкрой)",en:"Footer (double-thread, poly/lycra)",uz:"Futer (ikkinchi ipli, laykrali)"},fabric:{ru:"Футер (двухнитка)",en:"Footer (double-thread)",uz:"Futer (ikkinchi ipli)"},comp:{ru:"70% хлопок, 25% полиэстер, 5% лайкра",en:"70% cotton, 25% polyester, 5% lycra",uz:"70% paxta, 25% poliester, 5% laykra"}},
  {id:"1.254",cat:"fabrics",img:"p5_3",dens:"130–150 g/m² ±5%",sizes:"—",name:{ru:"Кулирная гладь (набивная)",en:"Single jersey (printed)",uz:"Kulir (gulli)"},fabric:{ru:"Кулирная гладь (Supreme)",en:"Single jersey (Supreme)",uz:"Kulir (Supreme)"},comp:{ru:"100% хлопок",en:"100% cotton",uz:"100% paxta"}},
  {id:"1.255",cat:"fabrics",img:"p5_4",dens:"210–230 g/m² ±5%",sizes:"—",name:{ru:"Кашкорсе (жёлтый)",en:"Kashkorse",uz:"Kashkorse"},fabric:{ru:"Кашкорсе",en:"Kashkorse",uz:"Kashkorse"},comp:{ru:"95% хлопок, 5% лайкра",en:"95% cotton, 5% lycra",uz:"95% paxta, 5% laykra"}},
 {id:"Y-03",cat:"yarns",img:"p27_3",dens:"—",sizes:"—",name:{ru:"Пряжа Ангора",en:"Angora Yarn",uz:"Angora ipi"},fabric:{ru:"Шерстяная пряжа",en:"Wool yarn",uz:"Jun ip"},comp:{ru:"Пух ангорского кролика в смеси с мериносом/акрилом",en:"Angora rabbit wool blended with merino/acrylic",uz:"Angor quyon juni (merinos/akril bilan)"}},
  {id:"YC-01",cat:"yarnclothes",img:"p29_1",dens:"300–400 g/m²",sizes:"XS–XXXL",name:{ru:"Вязаный джемпер",en:"Knitted Jumper",uz:"To'qilgan jemper"},fabric:{ru:"Вязаный трикотаж",en:"Yarn knitwear",uz:"To'qilgan trikotaj"},comp:{ru:"100% акрил / хлопок (под заказ)",en:"100% acrylic / cotton (custom)",uz:"100% akril / paxta"}},
  {id:"YC-02",cat:"yarnclothes",img:"p29_2",dens:"300–400 g/m²",sizes:"XS–XXXL",name:{ru:"Вязаная юбка",en:"Knitted Skirt",uz:"To'qilgan yubka"},fabric:{ru:"Вязаный трикотаж",en:"Yarn knitwear",uz:"To'qilgan trikotaj"},comp:{ru:"100% акрил / хлопок (под заказ)",en:"100% acrylic / cotton (custom)",uz:"100% akril / paxta"}},
  {id:"YC-05",cat:"yarnclothes",img:"p30_2",dens:"300–400 g/m²",sizes:"XS–XXXL",name:{ru:"Шерстяные / вязаные брюки",en:"Wool Trousers",uz:"To'qilgan shim"},fabric:{ru:"Вязаный трикотаж",en:"Yarn knitwear",uz:"To'qilgan trikotaj"},comp:{ru:"100% акрил / хлопок (под заказ)",en:"100% acrylic / cotton (custom)",uz:"100% akril / paxta"}},


  
 // Детское
  {id:"1.201",cat:"kids",img:"p6_1",dens:"170–200 g/m²",sizes:"XS–XXXL",name:{ru:"Детское поло",en:"Kids Polo T-Shirt",uz:"Bolalar polo futbolkasi"},fabric:{ru:"Пике",en:"Pique",uz:"Pike"},comp:{ru:"100% хлопок (возможно добавление ПЭ/лайкры)",en:"100% cotton (poly/lycra optional)",uz:"100% paxta (poliester/laykra qo'shish mumkin)"}},
  {id:"1.202",cat:"kids",img:"p6_2",dens:"125–150 g/m²",sizes:"XS–XXXL",name:{ru:"Детская футболка",en:"Kids T-Shirt",uz:"Bolalar futbolkasi"},fabric:{ru:"Кулирная гладь (Supreme)",en:"Supreme jersey",uz:"Kulir (Supreme)"},comp:{ru:"100% хлопок",en:"100% cotton",uz:"100% paxta"}},
  {id:"1.203",cat:"kids",img:"p8_1",dens:"180–200 g/m²",sizes:"XS–XXXL",name:{ru:"Детские шорты",en:"Kids Shorts",uz:"Bolalar shortigi"},fabric:{ru:"Футер (двухнитка)",en:"Footer (double-thread)",uz:"Futer (ikkinchi ipli)"},comp:{ru:"100% хлопок",en:"100% cotton",uz:"100% paxta"}},
  {id:"1.204",cat:"kids",img:"p8_2",dens:"180–200 g/m²",sizes:"XS–XXXL",name:{ru:"Детские штаны / джоггеры",en:"Kids Trousers / Tights",uz:"Bolalar shimi"},fabric:{ru:"Футер (двухнитка)",en:"Footer (double-thread)",uz:"Futer (ikkinchi ipli)"},comp:{ru:"100% хлопок",en:"100% cotton",uz:"100% paxta"}},
  {id:"1.205",cat:"kids",img:"p7_1",dens:"180–200 g/m²",sizes:"XS–XXXL",name:{ru:"Детское худи",en:"Kids Hoodie",uz:"Bolalar xudi"},fabric:{ru:"Футер (двухнитка)",en:"Footer (double-thread)",uz:"Futer (ikkinchi ipli)"},comp:{ru:"100% хлопок",en:"100% cotton",uz:"100% paxta"}},
  {id:"1.206",cat:"kids",img:"p7_2",dens:"170–200 g/m²",sizes:"XS–XXXL",name:{ru:"Детский свитшот",en:"Kids Sweatshirt",uz:"Bolalar svitshoti"},fabric:{ru:"Футер (двухнитка)",en:"Footer (double-thread)",uz:"Futer (ikkinchi ipli)"},comp:{ru:"100% хлопок",en:"100% cotton",uz:"100% paxta"}},
  
  {id:"1.208",cat:"kids",img:"p9_2",dens:"200–240 g/m²",sizes:"XS–XXXL",name:{ru:"Детский спортивный костюм",en:"Kids Sports Suit",uz:"Bolalar sport kostyumi"},fabric:{ru:"Футер (двухнитка)",en:"Footer (double-thread)",uz:"Futer (ikkinchi ipli)"},comp:{ru:"75% хлопок, 20% полиэстер, 5% лайкра",en:"75% cotton, 20% polyester, 5% lycra",uz:"75% paxta, 20% poliester, 5% laykra"}},
  {id:"1.209",cat:"kids",img:"p11_1",dens:"130–135 g/m²",sizes:"XS–XXXL",name:{ru:"Детская майка",en:"Kids Tank Top",uz:"Bolalar maykasi"},fabric:{ru:"Кулирная гладь (Supreme)",en:"Supreme jersey",uz:"Kulir (Supreme)"},comp:{ru:"100% хлопок",en:"100% cotton",uz:"100% paxta"}},
  {id:"1.210",cat:"kids",img:"p11_2",dens:"130–145 g/m²",sizes:"XS–XXXL",name:{ru:"Детские трусы",en:"Kids Underpants",uz:"Bolalar ichki shortigi"},fabric:{ru:"Кулирная гладь (меланж)",en:"Supreme melange",uz:"Kulir (melanj)"},comp:{ru:"100% хлопок",en:"100% cotton",uz:"100% paxta"}},
  {id:"1.211",cat:"kids",img:"p10_1",dens:"165–200 g/m²",sizes:"XS–XXXL",name:{ru:"Детская пижама",en:"Kids Pajamas",uz:"Bolalar pijamasi"},fabric:{ru:"Интерлок",en:"Interlock",uz:"Interlok"},comp:{ru:"100% хлопок",en:"100% cotton",uz:"100% paxta"}},
  {id:"1.212",cat:"kids",img:"p10_2",dens:"170–180 g/m²",sizes:"XS–XXXL",name:{ru:"Детский комбинезон",en:"Kids Jumpsuit",uz:"Bolalar kombinezoni"},fabric:{ru:"Футер (двухнитка), подкладка супрем",en:"Footer (double-thread), supreme lining",uz:"Futer (ikkinchi ipli), suprem astar"},comp:{ru:"100% хлопок",en:"100% cotton",uz:"100% paxta"}},

  // Женское
  {id:"1.213",cat:"women",img:"p12_1",dens:"165–190 g/m²",sizes:"XS–XXXL",name:{ru:"Женское поло",en:"Women's Polo T-Shirt",uz:"Ayollar polo futbolkasi"},fabric:{ru:"Кулирная гладь с лайкрой",en:"Jersey with lycra",uz:"Laykrali kulir"},comp:{ru:"95% хлопок, 5% лайкра",en:"95% cotton, 5% lycra",uz:"95% paxta, 5% laykra"}},
  {id:"1.214",cat:"women",img:"p12_2",dens:"165–190 g/m²",sizes:"XS–XXXL",name:{ru:"Женская футболка",en:"Women's T-Shirt",uz:"Ayollar futbolkasi"},fabric:{ru:"Кулирная гладь с лайкрой",en:"Jersey with lycra",uz:"Laykrali kulir"},comp:{ru:"95% хлопок, 5% лайкра",en:"95% cotton, 5% lycra",uz:"95% paxta, 5% laykra"}},
  {id:"1.215",cat:"women",img:"p13_1",dens:"175–200 g/m²",sizes:"XS–XXXL",name:{ru:"Женские шорты",en:"Women's Shorts",uz:"Ayollar shortigi"},fabric:{ru:"Футер с лайкрой",en:"Footer with lycra",uz:"Laykrali futer"},comp:{ru:"95% хлопок, 5% лайкра",en:"95% cotton, 5% lycra",uz:"95% paxta, 5% laykra"}},
  {id:"1.216",cat:"women",img:"p13_2",dens:"175–200 g/m²",sizes:"XS–XXXL",name:{ru:"Женские штаны / трико",en:"Women's Tights / Pants",uz:"Ayollar shimi"},fabric:{ru:"Футер с лайкрой",en:"Footer with lycra",uz:"Laykrali futer"},comp:{ru:"95% хлопок, 5% лайкра",en:"95% cotton, 5% lycra",uz:"95% paxta, 5% laykra"}},
  {id:"1.217",cat:"women",img:"p14_1",dens:"180–220 g/m²",sizes:"XS–XXXL",name:{ru:"Женский свитшот",en:"Women's Sweatshirt",uz:"Ayollar svitshoti"},fabric:{ru:"Футер с начёсом",en:"Footer with fleece",uz:"Tuki bor futer"},comp:{ru:"100% хлопок",en:"100% cotton",uz:"100% paxta"}},
  {id:"1.218",cat:"women",img:"p14_2",dens:"180–220 g/m²",sizes:"XS–XXXL",name:{ru:"Женское худи",en:"Women's Hoodie",uz:"Ayollar xudi"},fabric:{ru:"Футер с начёсом",en:"Footer with fleece",uz:"Tuki bor futer"},comp:{ru:"75% хлопок, 20% полиэстер, 5% лайкра",en:"75% cotton, 20% polyester, 5% lycra",uz:"75% paxta, 20% poliester, 5% laykra"}},
  {id:"1.219",cat:"women",img:"p15_1",dens:"200–240 g/m²",sizes:"XS–XXXL",name:{ru:"Женский спортивный костюм",en:"Women's Sports Suit",uz:"Ayollar sport kostyumi"},fabric:{ru:"Футер с начёсом",en:"Footer with fleece",uz:"Tuki bor futer"},comp:{ru:"75% хлопок, 20% полиэстер, 5% лайкра",en:"75% cotton, 20% polyester, 5% lycra",uz:"75% paxta, 20% poliester, 5% laykra"}},
  {id:"1.220",cat:"women",img:"p15_2",dens:"180–220 g/m²",sizes:"XS–XXXL",name:{ru:"Женское термобельё (комплект)",en:"Women's Underwear Pants",uz:"Ayollar issiq ichki kiyimi"},fabric:{ru:"Футер с лайкрой",en:"Footer with lycra",uz:"Laykrali futer"},comp:{ru:"95% хлопок, 5% лайкра",en:"95% cotton, 5% lycra",uz:"95% paxta, 5% laykra"}},
  
 
  {id:"1.223",cat:"women",img:"p16_1",dens:"135–150 g/m²",sizes:"XS–XXXL",name:{ru:"Женская туника",en:"Women's Tunic",uz:"Ayollar tunikasi"},fabric:{ru:"Кулирная гладь (Supreme)",en:"Supreme jersey",uz:"Kulir (Supreme)"},comp:{ru:"100% хлопок",en:"100% cotton",uz:"100% paxta"}},
  {id:"1.224",cat:"women",img:"p16_2",dens:"135–150 g/m²",sizes:"XS–XXXL",name:{ru:"Женская пижама",en:"Women's Pajamas",uz:"Ayollar pijamasi"},fabric:{ru:"Кулирная гладь (набивная)",en:"Printed supreme jersey",uz:"Gulli kulir"},comp:{ru:"100% хлопок",en:"100% cotton",uz:"100% paxta"}},
  {id:"1.225",cat:"women",img:"p17_1",dens:"135–150 g/m²",sizes:"XS–XXXL",name:{ru:"Домашний халат (летний)",en:"Women's Home Robe",uz:"Ayollar uy xalati"},fabric:{ru:"Кулирная гладь (набивная)",en:"Printed supreme jersey",uz:"Gulli kulir"},comp:{ru:"100% хлопок",en:"100% cotton",uz:"100% paxta"}},
  {id:"1.226",cat:"women",img:"p17_2",dens:"250–300 g/m²",sizes:"XS–XXXL",name:{ru:"Банный халат (махровый)",en:"Women's Bathrobe",uz:"Ayollar vanna xalati"},fabric:{ru:"Трикотажная махра",en:"Knitted terry",uz:"Trikotaj maxra"},comp:{ru:"100% хлопок",en:"100% cotton",uz:"100% paxta"}},

  // Мужское
  {id:"1.227",cat:"men",img:"p19_1",dens:"165–200 g/m²",sizes:"XS–XXXL",name:{ru:"Мужское поло",en:"Men's Polo T-Shirt",uz:"Erkaklar polo futbolkasi"},fabric:{ru:"Пике с лайкрой",en:"Pique with lycra",uz:"Laykrali pike"},comp:{ru:"95% хлопок, 5% лайкра",en:"95% cotton, 5% lycra",uz:"95% paxta, 5% laykra"}},
  {id:"1.228",cat:"men",img:"p19_2",dens:"165–180 g/m²",sizes:"XS–XXXL",name:{ru:"Мужская футболка",en:"Men's T-Shirt",uz:"Erkaklar futbolkasi"},fabric:{ru:"Фулайкра",en:"Fullycra",uz:"Fulaykra"},comp:{ru:"95% хлопок, 5% лайкра",en:"95% cotton, 5% lycra",uz:"95% paxta, 5% laykra"}},
  {id:"1.229",cat:"men",img:"p20_1",dens:"180–220 g/m²",sizes:"XS–XXXL",name:{ru:"Мужской свитшот",en:"Men's Sweatshirt",uz:"Erkaklar svitshoti"},fabric:{ru:"Футер с начёсом",en:"Footer with fleece",uz:"Tuki bor futer"},comp:{ru:"100% хлопок",en:"100% cotton",uz:"100% paxta"}},
  {id:"1.230",cat:"men",img:"p20_2",dens:"180–220 g/m²",sizes:"XS–XXXL",name:{ru:"Мужское худи на молнии",en:"Men's Zip Hoodie",uz:"Erkaklar zamokli xudi"},fabric:{ru:"Футер с начёсом",en:"Footer with fleece",uz:"Tuki bor futer"},comp:{ru:"100% хлопок",en:"100% cotton",uz:"100% paxta"}},
  {id:"1.231",cat:"men",img:"p21_1",dens:"175–200 g/m²",sizes:"XS–XXXL",name:{ru:"Мужские шорты",en:"Men's Shorts",uz:"Erkaklar shortigi"},fabric:{ru:"Футер с лайкрой",en:"Footer with lycra",uz:"Laykrali futer"},comp:{ru:"95% хлопок, 5% лайкра",en:"95% cotton, 5% lycra",uz:"95% paxta, 5% laykra"}},
  {id:"1.232",cat:"men",img:"p21_2",dens:"175–200 g/m²",sizes:"XS–XXXL",name:{ru:"Мужские спортивные штаны",en:"Men's Tights / Joggers",uz:"Erkaklar sport shimi"},fabric:{ru:"Футер с лайкрой",en:"Footer with lycra",uz:"Laykrali futer"},comp:{ru:"95% хлопок, 5% лайкра",en:"95% cotton, 5% lycra",uz:"95% paxta, 5% laykra"}},
  {id:"1.233",cat:"men",img:"p22_1",dens:"200–240 g/m²",sizes:"XS–XXXL",name:{ru:"Мужской спортивный костюм",en:"Men's Sports Suit",uz:"Erkaklar sport kostyumi"},fabric:{ru:"Футер (двухнитка)",en:"Footer (double-thread)",uz:"Futer (ikkinchi ipli)"},comp:{ru:"75% хлопок, 20% полиэстер, 5% лайкра",en:"75% cotton, 20% polyester, 5% lycra",uz:"75% paxta, 20% poliester, 5% laykra"}},
  {id:"1.234",cat:"men",img:"p22_2",dens:"180–220 g/m²",sizes:"XS–XXXL",name:{ru:"Мужское термобельё (комплект)",en:"Men's Underwear Pants",uz:"Erkaklar issiq ichki kiyimi"},fabric:{ru:"Футер с лайкрой",en:"Footer with lycra",uz:"Laykrali futer"},comp:{ru:"95% хлопок, 5% лайкра",en:"95% cotton, 5% lycra",uz:"95% paxta, 5% laykra"}},
  {id:"1.235",cat:"men",img:"p24_1",dens:"165–185 g/m²",sizes:"XS–XXXL",name:{ru:"Мужская майка",en:"Men's Tank Top",uz:"Erkaklar maykasi"},fabric:{ru:"Фулайкра",en:"Fullycra",uz:"Fulaykra"},comp:{ru:"100% хлопок",en:"100% cotton",uz:"100% paxta"}},
  {id:"1.236",cat:"men",img:"p24_2",dens:"165–185 g/m²",sizes:"XS–XXXL",name:{ru:"Мужские трусы",en:"Men's Underpants",uz:"Erkaklar ichki shortigi"},fabric:{ru:"Кулирная гладь (Supreme)",en:"Supreme jersey",uz:"Kulir (Supreme)"},comp:{ru:"100% хлопок",en:"100% cotton",uz:"100% paxta"}},
  {id:"1.237",cat:"men",img:"p23_1",dens:"165–185 g/m²",sizes:"XS–XXXL",name:{ru:"Мужская безрукавка / футболка",en:"Men's Sleeveless Shirt",uz:"Erkaklar yengsiz futbolkasi"},fabric:{ru:"Фулайкра",en:"Fullycra",uz:"Fulaykra"},comp:{ru:"100% хлопок",en:"100% cotton",uz:"100% paxta"}},
  {id:"1.238",cat:"men",img:"p23_2",dens:"250–300 g/m²",sizes:"XS–XXXL",name:{ru:"Мужской банный халат",en:"Men's Bathrobe",uz:"Erkaklar vanna xalati"},fabric:{ru:"Трикотажная махра",en:"Knitted terry",uz:"Trikotaj maxra"},comp:{ru:"100% хлопок",en:"100% cotton",uz:"100% paxta"}},

  // Другое
  {id:"1.239",cat:"other",img:"p25_1",dens:"210–240 g/m²",sizes:"XS–XXXL",name:{ru:"Спецодежда (куртка / костюм)",en:"Workwear (set)",uz:"Maxsus kiyim (kostyum)"},fabric:{ru:"Смесовая ткань",en:"Blend fabric",uz:"Aralash mato"},comp:{ru:"15% хлопок, 85% полиэстер",en:"15% cotton, 85% polyester",uz:"15% paxta, 85% poliester"}},
  
  {id:"1.243-B",cat:"other",img:"p26_1",dens:"130–140 g/m²",sizes:"Assorted",name:{ru:"Постельное бельё (простыни)",en:"Bed Sheets",uz:"Choyshablar"},fabric:{ru:"Трикотажная махра",en:"Knitted terry",uz:"Trikotaj maxra"},comp:{ru:"100% хлопок",en:"100% cotton",uz:"100% paxta"}},
  {id:"1.243-E",cat:"other",img:"p26_2",dens:"150–160 g/m²",sizes:"Standard",name:{ru:"Эко-сумки (шопперы)",en:"Eco Bags",uz:"Eko-sumkalar"},fabric:{ru:"Бязь (Calico)",en:"Calico",uz:"Boz (Calico)"},comp:{ru:"100% хлопок",en:"100% cotton",uz:"100% paxta"}},

  // Пряжа
  {id:"Y-01",cat:"yarns",img:"p27_1",dens:"—",sizes:"—",name:{ru:"Пряжа Меринос",en:"Merino Wool Yarn",uz:"Merinos ipi"},fabric:{ru:"Шерстяная пряжа",en:"Wool yarn",uz:"Jun ip"},comp:{ru:"Тонкорунная шерсть, гипоаллергенная",en:"Fine merino wool, hypoallergenic",uz:"Nozik jun, allergiya bermaydi"}},
  {id:"Y-02",cat:"yarns",img:"p27_2",dens:"—",sizes:"—",name:{ru:"Пряжа Мохер",en:"Mohair Yarn",uz:"Moxer ipi"},fabric:{ru:"Шерстяная пряжа",en:"Wool yarn",uz:"Jun ip"},comp:{ru:"До 82% ангорской козьей шерсти, акрил",en:"Up to 82% Angora goat wool, acrylic",uz:"82% gacha angor echki juni, akril"}},
 
  {id:"Y-04",cat:"yarns",img:"p28_1",dens:"—",sizes:"—",name:{ru:"Пряжа Акрил",en:"Acrylic Yarn",uz:"Akril ipi"},fabric:{ru:"Синтетическая пряжа",en:"Synthetic yarn",uz:"Sintetik ip"},comp:{ru:"Износостойкое невыгорающее волокно",en:"Durable, fade-resistant synthetic fiber",uz:"Chidamli, rangi o'chmaydigan tola"}},
  {id:"Y-05",cat:"yarns",img:"p28_2",dens:"—",sizes:"—",name:{ru:"Эластан",en:"Elastane Yarn",uz:"Elastan ipi"},fabric:{ru:"Синтетическая пряжа",en:"Synthetic yarn",uz:"Sintetik ip"},comp:{ru:"Полиуретановое эластичное волокно",en:"Segmented polyurethane elastic fiber",uz:"Elastik poliuretan tola"}},
  {id:"Y-06",cat:"yarns",img:"p28_3",dens:"—",sizes:"—",name:{ru:"Нейлон",en:"Nylon Yarn",uz:"Neylon ipi"},fabric:{ru:"Синтетическая пряжа",en:"Synthetic yarn",uz:"Sintetik ip"},comp:{ru:"Высокопрочное полиамидное волокно",en:"High-strength polyamide fiber",uz:"Yuqori chidamli poliamid tola"}},

  // Вязаная одежда
 
 
  {id:"YC-03",cat:"yarnclothes",img:"p29_3",dens:"300–400 g/m²",sizes:"XS–XXXL",name:{ru:"Длинный жилет (джеркин)",en:"Knitted Jerkin",uz:"Uzun to'qilgan jilet"},fabric:{ru:"Вязаный трикотаж",en:"Yarn knitwear",uz:"To'qilgan trikotaj"},comp:{ru:"100% акрил / хлопок (под заказ)",en:"100% acrylic / cotton (custom)",uz:"100% akril / paxta"}},
  {id:"YC-04",cat:"yarnclothes",img:"p30_1",dens:"300–400 g/m²",sizes:"XS–XXXL",name:{ru:"Вязаный свитер (джерси)",en:"Knitted Jersey",uz:"To'qilgan sviter"},fabric:{ru:"Вязаный трикотаж",en:"Yarn knitwear",uz:"To'qilgan trikotaj"},comp:{ru:"100% акрил / хлопок (под заказ)",en:"100% acrylic / cotton (custom)",uz:"100% akril / paxta"}},
  {id:"YC-05",cat:"yarnclothes",img:"p30_2",dens:"300–400 g/m²",sizes:"XS–XXXL",name:{ru:"Шерстяные / вязаные брюки",en:"Wool Trousers",uz:"To'qilgan shim"},fabric:{ru:"Вязаный трикотаж",en:"Yarn knitwear",uz:"To'qilgan trikotaj"},comp:{ru:"100% акрил / хлопок (под заказ)",en:"100% acrylic / cotton (custom)",uz:"100% akril / paxta"}},
  {id:"YC-06",cat:"yarnclothes",img:"p30_3",dens:"300–400 g/m²",sizes:"XS–XXXL",name:{ru:"Классический жилет",en:"Knitted Vest",uz:"Klassik to'qilgan jilet"},fabric:{ru:"Вязаный трикотаж",en:"Yarn knitwear",uz:"To'qilgan trikotaj"},comp:{ru:"100% акрил / хлопок (под заказ)",en:"100% acrylic / cotton (custom)",uz:"100% akril / paxta"}}
];

const LOGISTICS = [
  {img:"p31_1",title:{ru:"Автоперевозки",en:"Road Transportation",uz:"Avtotransport"},desc:{ru:"Собственный автопарк тягачей Mercedes-Benz (Actros), MAN, DAF. Тентованные полуприцепы и рефрижераторы.",en:"Own fleet of Mercedes-Benz (Actros), MAN, and DAF trucks. Tilt semi-trailers and refrigerated trailers.",uz:"O'z avtoparki: Mercedes-Benz (Actros), MAN, DAF. Tentli yarim tirkamalar va refrijeratorlar."}},
  {img:"p31_2",title:{ru:"Ж/Д перевозки",en:"Rail Transportation",uz:"Temir yo'l tashuvlari"},desc:{ru:"Экспедирование железнодорожных грузов и отслеживание доставки в страны СНГ и Балтии.",en:"Railway freight forwarding and cargo tracking across CIS and Baltic countries.",uz:"MDH va Boltiqbo'yi mamlakatlariga temir yo'l yuklarini ekspeditsiya qilish va kuzatish."}},
  {img:"p31_3",title:{ru:"Авиаперевозки",en:"Air Transportation",uz:"Avia tashuvlar"},desc:{ru:"Быстрая и надёжная доставка коммерческих грузов авиатранспортом для срочных поставок.",en:"Fast and punctual air cargo shipping for urgent commercial orders worldwide.",uz:"Shoshilinch tijoriy yuklar uchun tez va ishonchli havo transporti yetkazib berish."}}
];

const I18N = {
  ru: {
    nav_catalog: "Каталог", nav_about: "О фабрике", nav_logistics: "Логистика", nav_contacts: "Контакты",
    hero_badge: "Узбекистан · Производство с 2012 года",
    hero_title: "Трикотажное полотно и готовая одежда высокого качества",
    hero_desc: "Современное европейское оборудование, полный цикл производства — от вязания и крашения полотна до пошива и международной логистики в СНГ и Европу.",
    btn_catalog: "Смотреть каталог", btn_contact: "Связаться с нами",
    stat_tons: "тонн полотна в месяц", stat_year: "год основания", stat_items: "позиций в каталоге", stat_export: "экспорт и доставка",
    cat_heading: "Каталог продукции", search_ph: "Поиск по артикулу или названию...",
    shown: "Показано позиций:", details: "Подробнее →",
    lbl_fabric: "Полотно", lbl_comp: "Состав", lbl_dens: "Плотность", lbl_sizes: "Размеры",
    btn_inquiry: "Запросить прайс / заказ",
    about_title: "О компании GT Group",
    about_p1: "С 2012 года компания GT Group (Республика Узбекистан) производит широкий ассортимент трикотажного полотна из хлопчатобумажной и смесовой пряжи с добавлением лайкры и полиэстера, а также шьёт трикотажную одежду и постельное бельё.",
    about_p2: "Производственный цикл включает вязание полотна, крашение, пошив и контроль качества готовой продукции. Мощность фабрики — свыше 60 тонн трикотажного полотна в месяц.",
    log_title: "Логистика — TML (Trans Maximum Logistics)",
    log_sub: "Авто-, ж/д и авиаперевозки грузов · www.tml.uz · info@tml.uz",
    contacts_title: "Наши офисы и контакты",
    off_zangiata: "Офис в Зангиате", addr_zangiata: "111818, Ташкентская область, Зангиатинский район, МСГ Эркин, 14 км, М-39",
    off_yangiyul: "Офис в Янгиюле", addr_yangiyul: "Янгиюльский район, МСГ Югонтепа, махалля «Обод»",
    off_tashkent: "Офис в Ташкенте", addr_tashkent: "г. Ташкент, Юнусабадский район, Ц-6, 85/21",
    footer_text: "Каталог трикотажного полотна и готовых изделий (www.grandtex.uz)",
    cats: {
      all: "Все товары", fabrics: "Полотна", kids: "Детское", women: "Женское",
      men: "Мужское", other: "Другое", yarns: "Пряжа", yarnclothes: "Вязаная одежда"
    }
  },
  en: {
    nav_catalog: "Catalog", nav_about: "About", nav_logistics: "Logistics", nav_contacts: "Contacts",
    hero_badge: "Uzbekistan · Manufacturing since 2012",
    hero_title: "High-quality knitted fabric & finished garments",
    hero_desc: "Modern European equipment and full-cycle production — from knitting and dyeing to sewing and international logistics across CIS and Europe.",
    btn_catalog: "Explore catalog", btn_contact: "Contact us",
    stat_tons: "tons of fabric / month", stat_year: "year founded", stat_items: "catalog items", stat_export: "export & delivery",
    cat_heading: "Product Catalog", search_ph: "Search by SKU or product name...",
    shown: "Items shown:", details: "Details →",
    lbl_fabric: "Fabric", lbl_comp: "Composition", lbl_dens: "Density", lbl_sizes: "Sizes",
    btn_inquiry: "Request price / order",
    about_title: "About GT Group",
    about_p1: "Since 2012, GT Group (Republic of Uzbekistan) has been producing knitted fabrics from cotton and blended yarn with lycra and polyester, as well as knitted clothing and bed linen.",
    about_p2: "Our production covers knitting, dyeing, sewing, and quality control. Factory capacity exceeds 60 tons of knitted fabric per month.",
    log_title: "Logistics — TML (Trans Maximum Logistics)",
    log_sub: "Road, rail, and air freight · www.tml.uz · info@tml.uz",
    contacts_title: "Our Offices & Contacts",
    off_zangiata: "Office in Zangiata", addr_zangiata: "111818, Tashkent region, Zangiata district, Erkin MFY, 14 km, M-39",
    off_yangiyul: "Office in Yangiyul", addr_yangiyul: "Yangiyul district, Yugontepa MFY, Mahalla Obod",
    off_tashkent: "Office in Tashkent", addr_tashkent: "Tashkent city, Yunusabad district, Center 6, 85/21",
    footer_text: "Catalog of knitted fabric and finished products (www.grandtex.uz)",
    cats: {
      all: "All items", fabrics: "Fabrics", kids: "Children", women: "Women",
      men: "Men", other: "Other", yarns: "Yarns", yarnclothes: "Yarn Clothes"
    }
  },
  uz: {
    nav_catalog: "Katalog", nav_about: "Fabrika haqida", nav_logistics: "Logistika", nav_contacts: "Aloqa",
    hero_badge: "O'zbekiston · 2012-yildan beri ishlab chiqarish",
    hero_title: "Yuqori sifatli trikotaj mato va tayyor kiyimlar",
    hero_desc: "Zamonaviy Yevropa uskunalari va to'liq ishlab chiqarish sikli — mato to'qish va bo'yashdan tortib tikish hamda MDH va Yevropaga yetkazib berishgacha.",
    btn_catalog: "Katalogni ko'rish", btn_contact: "Bog'lanish",
    stat_tons: "tonna mato / oyiga", stat_year: "tashkil etilgan yil", stat_items: "katalog mahsulotlari", stat_export: "eksport va yetkazish",
    cat_heading: "Mahsulotlar katalogi", search_ph: "Artikul yoki nom bo'yicha qidirish...",
    shown: "Ko'rsatilgan mahsulotlar:", details: "Batafsil →",
    lbl_fabric: "Mato", lbl_comp: "Tarkibi", lbl_dens: "Zichligi", lbl_sizes: "O'lchamlar",
    btn_inquiry: "Narx so'rash / buyurtma",
    about_title: "GT Group kompaniyasi haqida",
    about_p1: "2012-yildan beri GT Group (O'zbekiston Respublikasi) paxta va aralash iplardan laykra hamda poliester qo'shilgan trikotaj matolar, tayyor kiyimlar va choyshablar ishlab chiqaradi.",
    about_p2: "Ishlab chiqarish jarayoni mato to'qish, bo'yash, tikish va sifat nazoratini o'z ichiga oladi. Quvvati oyiga 60 tonnadan ortiq trikotaj mato.",
    log_title: "Logistika — TML (Trans Maximum Logistics)",
    log_sub: "Avto, temir yo'l va avia tashuvlar · www.tml.uz · info@tml.uz",
    contacts_title: "Bizning ofislar va aloqa",
    off_zangiata: "Zangiata ofisi", addr_zangiata: "111818, Toshkent viloyati, Zangiata tumani, Erkin MFY, 14 km, M-39",
    off_yangiyul: "Yangiyo'l ofisi", addr_yangiyul: "Yangiyo'l tumani, Yugontepa MFY, «Obod» mahallasi",
    off_tashkent: "Toshkent ofisi", addr_tashkent: "Toshkent sh., Yunusobod tumani, M-6, 85/21",
    footer_text: "Trikotaj mato va tayyor mahsulotlar katalogi (www.grandtex.uz)",
    cats: {
      all: "Barchasi", fabrics: "Matolar", kids: "Bolalar", women: "Ayollar",
      men: "Erkaklar", other: "Boshqa", yarns: "Iplar", yarnclothes: "To'qilgan kiyim"
    }
  }
};

let lang = localStorage.getItem("gt_lang") || "ru";
let activeCat = "all";
let searchQuery = "";

document.getElementById("aboutImg").src = IMGS["about_banner"];

function setLang(l) {
  lang = l;
  localStorage.setItem("gt_lang", l);
  document.documentElement.lang = l;
  document.querySelectorAll(".lang-btn").forEach(b => b.classList.toggle("active", b.dataset.lang === l));
  document.querySelectorAll("[data-i18n]").forEach(el => {
    const key = el.dataset.i18n;
    if (I18N[l][key]) el.textContent = I18N[l][key];
  });
  document.getElementById("searchInput").placeholder = I18N[l].search_ph;
  renderTabs();
  renderGrid();
  renderLogistics();
}

function renderTabs() {
  const tabsEl = document.getElementById("tabs");
  const cats = I18N[lang].cats;
  tabsEl.innerHTML = Object.keys(cats).map(k =>
    `<button class="tab ${activeCat === k ? "active" : ""}" data-cat="${k}">${cats[k]}</button>`
  ).join("");
  tabsEl.querySelectorAll(".tab").forEach(btn => {
    btn.addEventListener("click", () => { activeCat = btn.dataset.cat; renderTabs(); renderGrid(); });
  });
}

function renderGrid() {
  const q = searchQuery.trim().toLowerCase();
  const list = PRODUCTS.filter(p => {
    const matchCat = activeCat === "all" || p.cat === activeCat;
    const text = (p.id + " " + p.name[lang] + " " + p.fabric[lang] + " " + p.comp[lang]).toLowerCase();
    return matchCat && (!q || text.includes(q));
  });
  document.getElementById("countLabel").textContent = `${I18N[lang].shown} ${list.length}`;
  const grid = document.getElementById("grid");
  grid.innerHTML = list.map(p => {
    const isCover = (p.cat === "fabrics" || p.cat === "yarns");
    return `
      <div class="card" data-id="${p.id}">
        <div class="card-img ${isCover ? "cover" : ""}">
          <span class="sku">${p.id}</span>
          <img src="${IMGS[p.img] || ""}" alt="${p.name[lang]}" loading="lazy" />
        </div>
        <div class="card-body">
          <div class="card-title">${p.name[lang]}</div>
          <div class="card-meta"><b>${I18N[lang].lbl_fabric}:</b> ${p.fabric[lang]}</div>
          <div class="card-meta"><b>${I18N[lang].lbl_comp}:</b> ${p.comp[lang]}</div>
          ${p.dens !== "—" ? `<div class="card-meta"><b>${I18N[lang].lbl_dens}:</b> ${p.dens}</div>` : ""}
          <div class="card-foot">
            <span>${p.sizes !== "—" ? p.sizes : ""}</span>
            <span>${I18N[lang].details}</span>
          </div>
        </div>
      </div>`;
  }).join("");

  grid.querySelectorAll(".card").forEach(card => {
    card.addEventListener("click", () => {
      const item = PRODUCTS.find(x => x.id === card.dataset.id);
      if (item) openModal(item);
    });
  });
}

function renderLogistics() {
  document.getElementById("logGrid").innerHTML = LOGISTICS.map(l => `
    <div class="log-card">
      <img src="${IMGS[l.img] || ""}" alt="${l.title[lang]}" />
      <div class="log-body">
        <h3>${l.title[lang]}</h3>
        <p>${l.desc[lang]}</p>
      </div>
    </div>`).join("");
}

function openModal(item) {
  document.getElementById("mImg").src = IMGS[item.img] || "";
  document.getElementById("mSku").textContent = item.id;
  document.getElementById("mTitle").textContent = item.name[lang];
  document.getElementById("mFabric").textContent = item.fabric[lang];
  document.getElementById("mComp").textContent = item.comp[lang];
  document.getElementById("mDens").textContent = item.dens;
  document.getElementById("mSizes").textContent = item.sizes;
  document.getElementById("modalBackdrop").classList.add("open");
}

function closeModal() {
  document.getElementById("modalBackdrop").classList.remove("open");
}

document.getElementById("modalClose").addEventListener("click", closeModal);
document.getElementById("mOrderBtn").addEventListener("click", closeModal);
document.getElementById("modalBackdrop").addEventListener("click", e => {
  if (e.target.id === "modalBackdrop") closeModal();
});
document.querySelectorAll(".lang-btn").forEach(btn => {
  btn.addEventListener("click", () => setLang(btn.dataset.lang));
});
document.getElementById("searchInput").addEventListener("input", e => {
  searchQuery = e.target.value; renderGrid();
});

// Theme toggle
const themeBtn = document.getElementById("themeBtn");
function applyTheme(t) {
  document.documentElement.setAttribute("data-theme", t);
  themeBtn.textContent = t === "dark" ? "☀️" : "🌙";
  localStorage.setItem("gt_theme", t);
}
applyTheme(localStorage.getItem("gt_theme") || "light");
themeBtn.addEventListener("click", () => {
  applyTheme(document.documentElement.getAttribute("data-theme") === "dark" ? "light" : "dark");
});

setLang(lang);
