/* Sinh từ slide gốc Poli88 — mỗi PX.def là một hình pixel: palette (bảng màu) + rows (mỗi ký tự = 1 ô, '.' = trong suốt).
   Đổi màu: sửa mã màu trong palette. Đặt lên slide: <px-art name="..." style="left:..;top:.."></px-art> */

/* Đường Tăng — dáng đi đường (slide 8). Lưới 256×144, 1 ô = 3.75px */
PX.def('tang-di', {
  px: 3.75,
  palette: { a: '#140c12', b: '#6c2a24', c: '#4e3833', d: '#8a3a30', e: '#724c42', f: '#5d5a4f', g: '#b84137', h: '#69635a', i: '#636e70', j: '#8e6a47', k: '#887165', l: '#d7544c', m: '#75a04f', n: '#ba9358', o: '#a5a48f', p: '#c3bdb2', q: '#ecbb66', r: '#f6c792', s: '#ddd9cc', t: '#fcfbf5' },
  rows: [
    '.................g',
    '.............e..dne',
    '.............bldqgqdod',
    '.............eqqqrqnnd',
    '..............dllllgd',
    '..............orrrrqe',
    '..............crrcrqrf',
    '..............errcrqre',
    '..............errrrqk',
    '..............errrlq',
    '.....hi........ekkeqe',
    '....hhti......cgsesllc',
    '..ossotkh.....blerbllb',
    '...hsstkpf...bldrldglb',
    '..itttjtppi..blplgbllb',
    '..itatjttppffllbbdlllb',
    '.itttjtottpsflfqrlllleb',
    '.hetjssottppobbqbqllggb',
    'ittephfstttpekbddqggggbfff.hi',
    'htpnfpfptttesjbllbqggbdpttisti',
    'sif..foejjjttnblldblbbnstttkssi',
    '......fosttttnbllgbbbjnsttttkssf',
    '.......fsttttnbllggebjnstttthosf',
    '.......fsttttnnbllgjbnnttttthosf',
    '.......fptttttjnbggbbqtttttphpsho',
    '.......hhpttttscpccsssotttthhosh',
    '.......ohfsttpsfccppphftttshmhpp',
    '......hpphhttkhhfhhhfoohtttfoo.pp',
    '.....hppfmfttfmmmmmmfpphhttsf..ff',
    '......p...ftt........foofhtt',
    '......ph...ht........foh...t',
    '......hof..ftf.......fph..ftf',
    '......fof.ohth......fof...fth',
    '.......cfj.kshjjjjjchokjjjksh',
    '....jjjjjjjcfjjjjjjcccjjjjcf',
    '...........jj......jjj'
  ]
});

/* Tôn Ngộ Không — dáng đi đường (slide 8). Lưới 256×144, 1 ô = 3.75px */
PX.def('ngokhong-di', {
  px: 3.75,
  palette: { a: '#322417', b: '#3b2c26', c: '#522b1c', d: '#5c411e', e: '#5a4331', f: '#7e362a', g: '#6e531d', h: '#b83d33', i: '#8a5a2c', j: '#8e6e48', k: '#d04f3f', l: '#b27331', m: '#e06953', n: '#869c58', o: '#c78f40', p: '#cb9a62', q: '#a2c8c4', r: '#f0b672', s: '#f6c247', t: '#fdd27a' },
  rows: [
    '..........eeee........ge',
    '.........elloode.....ittg',
    '........etlslllge..ggtii',
    '........gsssssssfqdssg',
    '........jtllrrilicmfd',
    '.......dpkttkmoipde',
    '.......epirrftoipe',
    '........drrrrllld',
    '........foffroid',
    '......edrdrroidmdn',
    '....qeppdffeechhsl',
    '...dfkldelohfkosssg.....g',
    '.ggthfcgoslhshsolssd...god',
    'gttg..dosgdssssoddsd..godd',
    '.gg....dd.essssodjdfd.dg',
    '...........abbbbeniodndd',
    '..........cooolkfdogndjd',
    '.........dssddssiddddld',
    '.........eddmcgsodiiidn',
    '.........chhcbffd.ddd',
    '.........ckhc.chkc',
    '.........bec...ccea',
    '.......cb.b.....jba',
    '......jjaaajjjjjaajjj',
    '........jjj......j'
  ]
});

/* Trư Bát Giới — dáng đi đường (slide 8). Lưới 256×144, 1 ô = 3.75px */
PX.def('batgioi-di', {
  px: 3.75,
  palette: { a: '#242422', b: '#282b32', c: '#3c3131', d: '#434650', e: '#61413a', f: '#99363e', g: '#535e6a', h: '#7a5848', i: '#906842', j: '#8f6b4e', k: '#73787f', l: '#b76458', m: '#998b8a', n: '#d78a82', o: '#cba35d', p: '#b2b8b9', q: '#f0ad9a', r: '#c7c9ce', s: '#f8b9a5', t: '#f4c7ba' },
  rows: [
    '...........bab',
    '..........bdddb........gd',
    '..........bhoddab.....grrgg',
    '.........dcoooeccbd....dmprgg',
    '........hnsqqqsltssc..cmmdkppd',
    '.......gqeqsssssnnqqcchcdpgdmpg',
    '........ehcqscttqqncieb..g.pgg',
    '........etnnnqssnehcc......g.g',
    '........htfnlqssnca',
    '.........essssqncba',
    '.....dececbnnnnckddb',
    '....ctthbcqssssgdddda',
    '...aenncbkqqsssgdddddb',
    '.bchhbbcdmnssnqgdbddda',
    'ahhbcmbbmsssssckdbdddda',
    'cba.bccamssssqagdbbdddb',
    '....bbbamssssqagdcadddda',
    '....gbbbgnnnqqcgdcadcdda',
    '.....bbbchddddjjjeanmbdb',
    '.......adcijhhhcdcbanna',
    '.......abcicjebgddcaaa',
    '........bcedcabaabba',
    '........bcddadadddb',
    '........apaba..abbmb',
    '.......agpra....brma',
    '.....iijaaajiijiabahii',
    '........iii.....jji'
  ]
});

/* Sa Tăng — dáng đi đường (slide 8). Lưới 256×144, 1 ô = 3.75px */
PX.def('satang-di', {
  px: 3.75,
  palette: { a: '#272624', b: '#222c32', c: '#313438', d: '#42342b', e: '#37444d', f: '#484746', g: '#5d4531', h: '#5b5551', i: '#485d65', j: '#725245', k: '#716869', l: '#4d777e', m: '#926f4c', n: '#7f868e', o: '#769d62', p: '#c19d6b', q: '#a6b3b9', r: '#efb085', s: '#e3b495', t: '#c2d4dc' },
  rows: [
    '............................i',
    '..............hjjh.........iti',
    '.............jsssrj.......iti',
    '............ftqtnqqe.....dftf',
    '...........bsrrrrrac...mdpgnqei',
    '...........bggsasscab..gpjdinnqi',
    '...........bsrrsrsdsaagmgpgtfhi',
    '...........brcccsfcfbjddpgk',
    '...........bfgshdfbdmathpgpd',
    '...........bffdccfacattgppmph',
    '........ffdjbabaaakjhagpppppg',
    '.......cssjddcqkqajjeejpppppgq',
    'ihh...djspaajcltcjjcilappppmg',
    'fttiddmddjibjanebjgallbmmmpjg',
    '.fqnkda.aqibjkbblmgbllbpgggg',
    '..ftna..belbjkblljhbllla',
    '..hth...beiadbliigcciila',
    '.hthh....ccoabbbbaaakkea',
    '..fk.......gdhiblkjarrd',
    '...........akbllbkkhdd',
    '...........aelllllcea',
    '...........bccbbbbbbb',
    '...........affa..aeca',
    '...........afca...dkqa',
    '...........ftf.....aba',
    '..........aaaammm.macmmm',
    '..........mmmm.....mm'
  ]
});

/* Đường Tăng — dáng đứng (slide 3) */
PX.def('tang-dung', {
  px: 3.75,
  palette: { a: '#49372d', b: '#2b5c39', c: '#97332b', d: '#467648', e: '#b04f32', f: '#7a674e', g: '#cd4c3e', h: '#c25147', i: '#896e57', j: '#948e86', k: '#d59341', l: '#99a298', m: '#d4946b', n: '#a8aca6', o: '#b3b3af', p: '#eeb74f', q: '#f1ba91', r: '#e7c877', s: '#dddec9', t: '#fdfdf9' },
  rows: [
    '............r',
    '...........hemprr',
    '.........kmekpppk',
    '.........kkkppppr',
    '..........kkkpkpr',
    '..........mpqqqqq',
    '..........mpqaqar',
    '..........mpqqqqr',
    '...........pqqqqr......t..t',
    '...........pqmmsr......tooo',
    '..........hpctqhr....oottoo',
    '.........hggheser...ootittt',
    '.........gghcphge..oostitdtt',
    '.........gggccccchoosttfftttt',
    '.........hgggggqheootttntittf',
    '.........chggggqqfottttnttiitt',
    '.........chggggccjtttttsosfttt',
    '...oo.ttsecgghchpiittttssfnsss',
    '..oootttskcchchgpttitttssf',
    '.ooottttskecchggptttiiiff',
    '.oosttttskkchgghptttttt',
    '.oostttttsqggggeptttttt',
    '.oo.sttttttghhhsttttttt',
    '.oo..ttttsttsaadtttttt',
    'ooo..ttttoootatttttttoo',
    'nn...tttonnldfnnnottdnn',
    '....tttdonl.......ttddon',
    '....tt..nn........tt..nn',
    '....tt..nn........t...oo',
    '....tt...nn.......t..ln',
    '....tt...nn.......t..fj',
    '.....tl..ff.......t',
    '.....jj...........ll',
    ''
  ]
});

/* Tôn Ngộ Không — dáng đứng (slide 3) */
PX.def('ngokhong-dung', {
  px: 3.75,
  palette: { a: '#2f3330', b: '#554129', c: '#753622', d: '#295837', e: '#8e3221', f: '#a33627', g: '#825c2a', h: '#4b7a41', i: '#9c6a30', j: '#c05f3b', k: '#c48c2e', l: '#cc8b4d', m: '#d9a43c', n: '#dc9b67', o: '#ebad79', p: '#f0b83c', q: '#edbf53', r: '#d7cd92', s: '#f0cc6a', t: '#d1dab2' },
  rows: [
    '.......giiii....m',
    '.....iggiqisi...q',
    '.....mmpqpqpq...m',
    '.....iiinnigl...l',
    '....nnilffjjfj..e',
    '....lniioaoobj..f',
    '.....iiiinoooi..f',
    '......giioiio...f',
    '.....fffilooo...f',
    '....ilnfffffj...f',
    '...sppppnfflmm.lnn',
    '...ppkkpempfmkbgnn',
    'g..mb.kpppppkkbgf',
    'i..babimpppq....f',
    'i...ilaaaaaa....e',
    'ig..gikkqabmi...e',
    '.igggmmqaiacp...f',
    '.....eecbcceec..f',
    '....cffc..beec..m',
    '....bec....aa...q',
    '....aa.....aa...k',
    '....aaa....aaa..q',
    ''
  ]
});

/* Trư Bát Giới — dáng đứng (slide 3) */
PX.def('batgioi-dung', {
  px: 3.75,
  palette: { a: '#1d2427', b: '#29262e', c: '#252f30', d: '#2e3741', e: '#383e43', f: '#304e3c', g: '#4c453f', h: '#2c603a', i: '#486067', j: '#506c7e', k: '#666c5d', l: '#a5563f', m: '#4c788d', n: '#c07f6c', o: '#9b9f9e', p: '#d09d86', q: '#b4b6b6', r: '#e8a58b', s: '#e1ac96', t: '#f5c561' },
  rows: [
    '.......eeee',
    '.....aadepe',
    '.....adeepe',
    '...rrptttttnn',
    '..snnrrsrsrpnn.oooqqq',
    '.snnrrsbsrsb...gqkqkqkq',
    '....nrrsnnnss...kqi.o.q',
    '....nrrrlnlrs....g',
    '....knrrrrrs.....g',
    '...edknnnnsbc....g',
    '..cdddjsrsspda...g',
    '.dddddmsrrrsoaag.g',
    'edddadmnnssrnbabpp',
    'ddddadmsrrrrrnaapp',
    'ddddadmsrrrrrnbbb',
    'cnngadmpsrnrsnbce',
    'dssdbjjnpppppickg',
    '..baaaj......a',
    '..aacbcbb.b.aa',
    '...abbbccccbaa',
    '...aaba...cbb',
    '....ps....kpp',
    '....aa....caa',
    ''
  ]
});

/* Sa Tăng — dáng đứng (slide 3) */
PX.def('satang-dung', {
  px: 3.75,
  palette: { a: '#202d34', b: '#23363f', c: '#29525f', d: '#2c593b', e: '#4c464d', f: '#3f6267', g: '#336d74', h: '#417846', i: '#377a7c', j: '#5c7c5b', k: '#6f7478', l: '#67a6a4', m: '#899c92', n: '#6daeb3', o: '#95a6ad', p: '#9cb6be', q: '#acb5b8', r: '#acbbae', s: '#a3d0b4', t: '#e6c863' },
  rows: [
    '.....nnntos...r...r',
    '.....tttttt...kq.qk',
    '....aannlnns...kkk',
    '...babnbllbs...kkk',
    '...blallllls....e',
    '...bbbllbbla....e',
    '....rbbbllaa....e',
    '...eeebbbbbe....e',
    '..igeebofpbee...e',
    '..iieeakpoaef...e',
    '.giifeealaeeggcnll',
    '.giibeeibeeeggclll',
    'iiiieeeafeeecgccb',
    'iiiibaaaaaaargcce',
    '.llieeefageejhhhe',
    '.lleeeeaggaeehhhe',
    '....e..ag...e',
    '...aaabbabaaa',
    '...baba..aaa....k',
    '....qq....oo...mom',
    '....qq....oo...m.m',
    '....aaa...aaa.r...r',
    ''
  ]
});

/* Đường Tăng chibi (slide 4). Lưới 384×216, 1 ô = 2.5px */
PX.def('tang-chibi', {
  px: 2.5,
  palette: { a: '#232506', b: '#07371e', c: '#51220c', d: '#7a1a11', e: '#413f17', f: '#9b1712', g: '#b71e19', h: '#735023', i: '#ce251e', j: '#4f6d18', k: '#ea2b1a', l: '#ea2c28', m: '#e7362c', n: '#9f6022', o: '#d24e13', p: '#c0743a', q: '#c37d0d', r: '#a0953e', s: '#de8b31', t: '#ed9714', u: '#e19d63', v: '#f7c52d', w: '#f8bb8a', x: '#fbe169' },
  rows: [
    '..........qv',
    '.........nvxq',
    '........eqtut',
    '.......affiggf',
    '......adgikmwmff',
    '.ae.astsggmvxxkgv.jre...a',
    'pvv.potvviovioqvtstxj...qx',
    'pvqtogtootvfkkvsmsoxh...qx',
    'nvgiiitomivgikvokkmxh..qtxrj',
    'hqtgigsoimvsgiviklste.qqtvqtj',
    '.aqoggtttvvvvxvvvvtrbeteqxasq',
    '..qqttqqqqqqqqqqqsvjbtrapxbatr',
    '..aqnnnnpssuuuuuspnebqrbqxbbsr',
    '...cnppuuuwwwwwwwuhbbqsapxbatr',
    '...cnpuuwwrwwwwruuhbbhtntxrsre',
    '..cpwpuuwwawwwwaeuhbbbbqvvqn',
    '..nwnwpuwwawwwwahwhbbbsqqxhhh',
    '..nwpupuwwauwwwaewnbbbabtxa',
    '..huwuuuwwwwwwwwwwnbbbbbsx',
    '...hhpuuwwwwwwwwwwhbbbbbhs',
    '.....puuuwwwppwwwuhbbbbbhs',
    '.....nunuuwwwwwwuebbbbbbhs',
    '.....htnnppppppphbbbbbbbhs',
    '...dpsvqwnnnnnnovcbbbbbbhs',
    '..diiovqswuuuupovofabbbbhs',
    '.cmllltotuwwwwtovimmbbbbhs',
    'adlllmmksvuwwstovglmilqppupe',
    'dglmliikotswwtoovglllltuswuh',
    'dillkggiioqstvmovfimlltnuwuh',
    'dmllkgfgiigqtmlovfgikktnuwue.e',
    'dlkllgfffffokiimsffilitdhnh..e',
    'dllllmlmvwwwiimmifdiiitcen...c',
    'dlllllmmvwwwikmmiifiigtcep...e',
    'dgimmmllvuwwilliiidggitchp',
    'dgiillmmvdddikmilifffgtchs',
    'cfggiimmvdfgmmmglgdcffqchs',
    '.dggggmlvdgilmmgmic.cdd.hs',
    '..cfgglkudillmgimic.....hs',
    '..cddddffgmmmifmlgc.....hs',
    '..cfffffgilmigmllgc.....hs',
    '..cfggggillmgflllgc.....hs',
    '..dfgiimmlkgfllllmd.....hs',
    '.cdgiimllmgfllllklf.....hs',
    'efgiiimmigimlllllmf.....hs',
    'cfgiiigffmmmmmfffff.....hs',
    '.caccccccceecdddcc......hs',
    '....cchhcb..acchnnc.....hs',
    '...cccccce..acccccc.....hp',
    '...eeecaae..eeeeeee......hnr',
    '....r.jjj................rr'
  ]
});

/* Tôn Ngộ Không chibi (slide 4) */
PX.def('ngokhong-chibi', {
  px: 2.5,
  palette: { a: '#0a3019', b: '#363311', c: '#522f0b', d: '#6c2f0a', e: '#8f1d0b', f: '#76440e', g: '#c31f17', h: '#4c7618', i: '#905612', j: '#e53527', k: '#d4470d', l: '#af5d0a', m: '#a3611d', n: '#846c54', o: '#bd6b32', p: '#819c2c', q: '#aa9022', r: '#d58813', s: '#d78c50', t: '#f5b41d', u: '#f6a86e', v: '#f8c037', w: '#fab37f', x: '#fce794' },
  rows: [
    '..............bdddddb',
    'h.............cfmmmmmdcb',
    'q.............cfimmmmmmi',
    'tq..........bfmmmmmmmmmmmc......ltvi',
    'tq.........bfilmmmmmmmmmimb.....ltxi',
    'tq.........cfimmmmmvvvivvri.....rtxi',
    'qb........bcffiilttvrvltttvf....rtxi',
    '..........frtttttlmmlirrssqud...rtxi',
    '..........bffffffouussmsuwuoc...rtxi',
    '..........bfffiimswwwuuuuwwoc...rtxi',
    '.........bdoofimswwncwwwnawfb...egod',
    '.........duuouimswxnbwwwnaxc....egjd',
    '.........fuomuimswxnbwwwnaxb....egjd',
    '.........fwomsfiswwwswwuwsxf....egjd',
    '..........dssdimmswwwwwuuwwib...egjd',
    '...........bddimmswwwuuuwwwd....egjd',
    '.............ciiiiuwwssswwib....egjd',
    '.............bccffoswwuusm......egjd',
    '............gggecdfimmlmic......ejjc',
    '..........cggggtcgddddcdgjgc....egjc',
    '...dff...clkjjkreeggedfkjekke...eejc',
    '.bdmmof..flttttciskkgerkjekkvdbissuof',
    '.cmdbfmd.bffdfcflvtkjekjkdlrtdirsswsf',
    '.cmaabicaltvsfcflrtjrvvkkcilvfmrouwsf',
    '.cfbabidfjgmlccfmttvvvvvvcfltffrouuob',
    '..bcabicbfimiccdirrttttttdcddddccded',
    '....bifbafmmmdcccimmiiiiid......egjc',
    '....flfaabfifuucitvvvvvtvf......egjc',
    '....cmdaaabcsuuddddddddddf......egjc',
    '.....dibaaacosseeekrgjgrkjd.....egjc',
    '.....bficbffddeggjktkjjtjjgb....egjc',
    '......bdiifdegjjjjritggtjjtrb...egjc',
    '.......bccbcrkkkkltdvlgtrrtvb...egjc',
    '...........bltttttdbdvgorrif....rtxf',
    '............bfeeeec.beeggef.....rtxf',
    '............clrrlf...colvtf.....rtxf',
    '............clqqrc...bcdfdc.....rtxf',
    '...........bcdfcc.....cifcc.....rtxf',
    '...........dmmlmb.....cfimmf....rtvh',
    '..........ccddddbh....ccccddc...lrs',
    '...........ccccbb.....bbbbbb.....f',
    '............hhh..........pp......p'
  ]
});

/* Chuyên gia chính sách — phần đầu (gật gù) (slide 12) */
PX.def('chuyengia-dau', {
  px: 2.5,
  palette: { a: '#071304', b: '#0d1710', c: '#352d1a', d: '#3f3d2f', e: '#5c350d', f: '#554330', g: '#854c13', h: '#77674a', i: '#9f825f', j: '#bc9266', k: '#e69c60', l: '#f0ae73', m: '#fbbf87', n: '#eac596', o: '#fbc68e', p: '#fbca96' },
  rows: [
    '........c.ddd.....d',
    '.......bmmoooooopon',
    '........ppooooopoon',
    '....lkopooooomkpmkmnp',
    '....lkmooooooolpolopp',
    '..jjlloooopppppopppoonn',
    '.ckkllmooopppokopllooom',
    '..kkllmoooooooloolmpooo',
    '..kkllmppoppooooopppooo',
    '..kklloppooooopppmpomoo',
    '..kkllopponjijppppniimm',
    '.hmoolopoombacpppohaanm',
    '.homklmoooobacpppohbbnm',
    '.hmlkloppppbacpooohbbnm',
    '.hmlkjjppppfcgoooojccpm',
    '.hoomjjopmooopppppppoom',
    '..ddmfffhmmmmohhhhjmmmn',
    '....lffddommnddddddhmoj',
    '..c.heddciiicddfffddiih',
    '.egggfddddddddffhfddddd',
    'cegeiiddddddddfffffdddd',
    '.eggggecccddddddddddd',
    '.dcegggli',
    '......g'
  ]
});

/* Chuyên gia chính sách — thân, bàn gỗ, laptop Excel (slide 12) */
PX.def('chuyengia-ban', {
  px: 2.5,
  palette: { a: '#0c3928', b: '#352c1c', c: '#5f340c', d: '#82270d', e: '#0a6c41', f: '#a92b12', g: '#365f4c', h: '#7b4815', i: '#5a5342', j: '#945617', k: '#6f706e', l: '#ae681c', m: '#9a6c3d', n: '#ad6c2a', o: '#87877b', p: '#d88d10', q: '#ce8c4b', r: '#afaea7', s: '#e8ab34', t: '#f9ad1a', u: '#f5bb7e', v: '#cfe8d1', w: '#f3e3b5', x: '#effaed' },
  rows: [
    '......................................................koooo',
    '....................................................xww',
    '.............................................rrrrwwvwww',
    '.............................................wwwwwwwwww',
    '.......................bbbbbbbbbbbbcb.....kkkkikkkkkkkkkkk',
    '......mjmnnnnnsttscc.hhbbbbbbbbbbbblj....roookkkkookkkkkkkk',
    '......jjlnnnnnsttspjhnhuubbbbbbbbbcjj....rkkkkkkkkkkkkkkkkki',
    '......jjnlnnnpttttttchcqqhcciccbbcdccc..grkkkkkkkkkkkkkkkkkr',
    '......jjnnnnnsttttttcccjjspsuuubddhjclb.orkkkkkgeaaegkkkkkk',
    '......jjnnnllttttttptshhhcssuuucddjjclj.rrkkkkgekeegakkkkk',
    '......jjnnlppttttttpttlcccjjtsdffjhddllbrkkkkkaexgxeakkkkg',
    '......jjnnnppttttttlttsbbcjdssdffjdddfjbrkkkkkaegxkeakkkkg',
    '......jjnnlppttttttlttttshhchcffdccddfhrrkkkkkeexvvekkkkk',
    '......jjnnlppttttplljjlllccchdddcdffffcrokkkkgeggevekkkkk',
    '......jjnnlppttttpsttttttsccccccccdfdfbrkkkkkgeaaaeakkkkb',
    '......jjnnlppttttttttttttbquuuuuuuddfdirkkkkkkkkkkkkkkkk',
    '......jjnnlpptttttttttttjcuuuuuuuuudfhkrkkkkkkkkkkkkkkkk',
    '......jjnnlpptttttttttttcuuuuuuuuquddbrkkkkkkkkkkkkkkkk',
    '......jjnnlppttttttttttpcquqqqoooooooirkkkkkkkkkkkkkkkg',
    '......llnnlllllllllllllljmnnnnmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmi',
    '......llnlnnnnnnnnnnnnlnnllnnlllllllllllllllllllllllllllllllllllj',
    '......nnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnj',
    '......dcccccccccccccccccchhhhhhhhhhhhhhjjjjhhhhhhhhhhhhhhhhhhhhhc',
    '......hhccccccccccccccccccccccccccccccccccccccccccccccccccccccccb',
    '......b.hhhhhjjhcccbbbbbbbbbbbhhjjjcbbbbbbbbbbbbbbbbbbbccjjjjjb',
    '........hjjjjjjhbbbbbbbbbbbbbbhhjllbbbbbbbbbaaaaaaaaaabcclljjj',
    '........hjjjjjjhbbbbbbbbbbbbbbhhjlnbbbbbbbbbbaaaaaaaaabhhnllll',
    '........hhjllljhbbbbbbbbbbbbbbjhjlnbbbbbbbbbbbaaaaaaaabhclllll',
    '........hjjnlljhbbbbbbbbbbbbbbjjlnnbbbbbbbbbbbaaaaaaaabcclllll',
    'ggggggggmnnqqnnmiiiiiiiiiiiiiimnnqqiiiiiiiiiiiggggggggijmqqqqqggggggg'
  ]
});

/* Quan Âm Bồ Tát — ngự đài sen trên mây vàng (bìa Tây Du Ký) */
PX.def('quan-am', {
  px: 3.2,
  palette: {
    a: '#1e1612', b: '#f5c69c', c: '#d89b72', d: '#fffdf7', e: '#e8e2d5',
    f: '#c7beae', g: '#f5d061', h: '#d49a2a', i: '#4e8f66', j: '#72b887',
    k: '#f28fa8', l: '#d65e7d', m: '#fae596', n: '#e8bc54', o: '#b97e28'
  },
  rows: [
    '.......gggggggg.......',
    '.....ggmmmmmmmmgg.....',
    '....gmmddddddddmmg....',
    '...gmdddddggdddddmg...',
    '...gmddddgddgddddmg...',
    '..gmddddaabbbaadddmg..',
    '..gmdddabbbbbbbaddmg..',
    '..gmdddabbabbbabddmg..',
    '..gmdddebbbcbbbcedmg..',
    '...gmdddebbbbbeddmg...',
    '...gmddggddddggddmg...',
    '..eedddghddddhgdddee..',
    '.eddddgddddddddgdddde.',
    '.edddgdddghhgdddgddde.',
    '.efddgddiijjddgdddfee.',
    '.efddgdijddijgdddfeee.',
    '..efdgdddddgdddddfee..',
    '..eedddghhhhhgdddeee..',
    '...eeddddddddddddeee..',
    '....efddddddddddfde...',
    '...kkllkkkkkkkkllkk...',
    '..kkkllllkkkkllllkkk..',
    '..mmmmmmmmmmmmmmmmmm..',
    '.mmmmggggggggggggmmmm.',
    '.nnnnnnnnnnnnnnnnnnnn.',
    '..oooo..oooooo..oooo..'
  ]
});

/* Thái Bạch Kim Tinh — tiên ông râu bạc cầm phất trần trên mây */
PX.def('thai-bach', {
  px: 3.0,
  palette: {
    a: '#1c1816', b: '#f4c498', c: '#d6976e', d: '#ffffff', e: '#dde5ea',
    f: '#5889b8', g: '#3b648f', h: '#f5cf5b', i: '#c98e26', j: '#8f5d2e',
    k: '#fae6a2', l: '#e4b856', m: '#b5802b'
  },
  rows: [
    '........hhhh........',
    '.......hiiiih.......',
    '......eeaaaaee......',
    '.....ebbbbbbbbe.....',
    '.....ebbabbbabe.....',
    '.....eddbbbbdde.....',
    '.....edddddddde.....',
    '.....eddddddde......',
    '...ddedddddddedd....',
    '..ddddfggggggfdddd..',
    '..eddfghhhhhhgfdde..',
    '.dddfgffffffffgfddd.',
    '.ddfggffhhhhffggfdd.',
    '.edjfgffffffffgfdde.',
    '..ejjgffffffffgjje..',
    '..e..fggggggggf..e..',
    '.....fggggggggf.....',
    '.....gggggggggg.....',
    '....kkkkkkkkkkkk....',
    '..kkkkkkkkkkkkkkkk..',
    '.kkkllllllllllllkkk.',
    '..llllllllllllllll..',
    '...mmmm..mm..mmmm...'
  ]
});

/* Thiên Thần Hộ Pháp — mũ cánh vàng, dải lụa đỏ trên mây */
PX.def('thien-than', {
  px: 3.0,
  palette: {
    a: '#1c1512', b: '#f2bf92', c: '#cf8e60', d: '#d9483b', e: '#a62a21',
    f: '#f7cf5b', g: '#cf9226', h: '#4e9170', i: '#2e6349', j: '#fff6dc',
    k: '#fae59e', l: '#e4b750', m: '#b07a24'
  },
  rows: [
    '........dddd........',
    '.......deeeed.......',
    '.....ffggggggff.....',
    '....ffggffffggff....',
    '.....gaabbbbaag.....',
    '.....abbbabbbba.....',
    '.....abbbcbbbca.....',
    '...dd.gbbbbbbg.dd...',
    '..dddgffffffffgddd..',
    '.dddfghhhhhhhhgfddd.',
    '.ddffhhffffffhhffdd.',
    '.ddffhhffjjffhhffdd.',
    '..dffiiiiiiiiiiiff..',
    '...ffihhiiiiihhiff..',
    '....fggggggggggf....',
    '....fiiihhhhiiif....',
    '...fiii......iiif...',
    '...fggf......fggf...',
    '....kkkkkkkkkkkk....',
    '..kkkkkkkkkkkkkkkk..',
    '.kkkllllllllllllkkk.',
    '..llllllllllllllll..',
    '...mmmm..mm..mmmm...'
  ]
});

/* Bồ Đề Tổ Sư — đạo sĩ râu tóc bạc, đạo bào tím chàm, cầm phất trần trên mây */
PX.def('bo-de', {
  px: 3.0,
  palette: {
    a: '#1c1614', b: '#f4c498', c: '#d6976e', d: '#ffffff', e: '#d9e2ec',
    f: '#7c5fa8', g: '#533b7a', h: '#f5cf5b', i: '#c98e26', j: '#8f5d2e',
    k: '#fae6a2', l: '#e4b856', m: '#b5802b'
  },
  rows: [
    '........dddd........',
    '.......dhhhhd.......',
    '......eeaaaaee......',
    '.....ebbbbbbbbe.....',
    '.....ebbabbbabe.....',
    '.....eddbbbbdde.....',
    '....eeddddddddee....',
    '..dd.edddddddde.....',
    '.dddd.edddddde......',
    '.edddfggggggggf.....',
    '..ddjgffhhhhffgf....',
    '..ejjgffhdhhffggf...',
    '...jjgfffhhfffggf...',
    '....fgffffffffggf...',
    '....fgggggggggggf...',
    '....fgffhhhhffggf...',
    '....fgggggggggggf...',
    '.....gggggggggg.....',
    '....kkkkkkkkkkkk....',
    '..kkkkkkkkkkkkkkkk..',
    '.kkkllllllllllllkkk.',
    '..llllllllllllllll..',
    '...mmmm..mm..mmmm...'
  ]
});

/* Thái Thượng Lão Quân — đạo quan vàng, râu bạc dài, áo lam Thái Cực, cầm phất trần & hồ lô vàng */
PX.def('thai-thuong', {
  px: 3.0,
  palette: {
    a: '#1c1816', b: '#f4c498', c: '#d6976e', d: '#ffffff', e: '#dde5ea',
    f: '#5b8fc2', g: '#38638f', h: '#f5cf5b', i: '#c98e26', j: '#8f5d2e',
    k: '#fae6a2', l: '#e4b856', m: '#b5802b'
  },
  rows: [
    '........hhhh........',
    '.......hiiiih.......',
    '......eeaaaaee......',
    '.....ebbbbbbbbe.....',
    '.....ebbabbbabe.....',
    '.....eddbbbbdde.....',
    '....eeddddddddee....',
    '..dd.edddddddde.....',
    '.dddd.edddddde..hh..',
    '.edddfggggggggf.ii..',
    '..ddjgffhhhhffgfhh..',
    '..ejjgffhdahffghhh..',
    '...jjgfffhhfffghih..',
    '....fgffffffffggih..',
    '....fgggggggggggf...',
    '....fgffffffffggf...',
    '....fgggggggggggf...',
    '.....gggggggggg.....',
    '....kkkkkkkkkkkk....',
    '..kkkkkkkkkkkkkkkk..',
    '.kkkllllllllllllkkk.',
    '..llllllllllllllll..',
    '...mmmm..mm..mmmm...'
  ]
});

/* Nguyên Thủy Thiên Tôn — mũ Đạo Tôn vàng kim, đạo bào ngọc bích viền vàng, nâng Hỗn Nguyên Châu */
PX.def('nguyen-thuy', {
  px: 3.0,
  palette: {
    a: '#1c1512', b: '#f2bf92', c: '#cf8e60', d: '#d9483b', e: '#a62a21',
    f: '#2e7d57', g: '#1a4f36', h: '#f7cf5b', i: '#c98e26', j: '#fff7cc',
    k: '#fae59e', l: '#e4b750', m: '#b07a24'
  },
  rows: [
    '........dddd........',
    '.......hiiiih.......',
    '.....hhiiiiiiih.....',
    '....hhihhhhhhihh....',
    '.....iaabbbbaai.....',
    '.....abbbabbbba.....',
    '.....abbbcbbbca.....',
    '....ddaabbbbaadd....',
    '...dddihhhhhhiddd...',
    '..dddfgffffffgfddd..',
    '..ddhffhhjjhhffhdd..',
    '..ddhffhjjjjhffhdd..',
    '...dhffhhjjhhffhd...',
    '....hgfggggggfgh....',
    '....hihhhhhhhhih....',
    '....hggffffffggh....',
    '....hggggggggggh....',
    '.....gggggggggg.....',
    '....kkkkkkkkkkkk....',
    '..kkkkkkkkkkkkkkkk..',
    '.kkkllllllllllllkkk.',
    '..llllllllllllllll..',
    '...mmmm..mm..mmmm...'
  ]
});
