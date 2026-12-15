/* Nhân vật Tây Du Ký — vẽ pixel thủ công sạch viền, trong suốt hoàn toàn bên ngoài nét viền.
   Mỗi PX.def là một hình pixel: palette (bảng màu) + rows (mỗi ký tự = 1 ô, '.' = trong suốt). */

/* Đường Tăng — dáng đi đường (slide 8), cưỡi Bạch Long Mã quay trái (33×36, px 3.75) */
PX.def('tang-di', {
  px: 3.75,
  palette: {
    a: '#231610', b: '#f5c69c', c: '#d6986d', d: '#cf3b32', e: '#9c231c',
    f: '#f2c44d', g: '#c48b22', h: '#ffffff', i: '#dfe5ea', j: '#aebbc4', k: '#7a502c'
  },
  rows: [
    '................aa...............',
    '...............affa..............',
    '.............aadddda.............',
    '............afdfddfffa...........',
    '............afffffffa............',
    '............aggggggga............',
    '............aabbbbba.............',
    '...........abbbbbbbba............',
    '...........ababbbbbca............',
    '...........abbbbbbbca............',
    '...........aabbbbbcca............',
    '............aaabbbba.............',
    '............addddffda............',
    '...........addddffddda...........',
    '..........adddddddddda...........',
    '......aa.adddfdddddfdda..........',
    '.....ahhaaddffddddffddaa.........',
    '....ahhihaddddddddddddaa.........',
    '...ahhhhbaabdddddddddaaa.........',
    '..ahhhhha..addddddddaahhha.......',
    '..ahhihk...adddfdddaahhhhha......',
    '..aaakkh..addffgfffaahhhhhha.....',
    '.....ahhaakafffffffahhhhhhiha....',
    '.....ahhhahhhhhhhhhhhhhhhhihha...',
    '.....ahhhihhhhhhhhhhhhhhhhiihha..',
    '.....ahhhihhhhhaeedddahhhhjijha..',
    '.....ahhhjhhhhhaaaaaahhhhj..jha..',
    '......aaahhhhaa.....ahhhahhhaaa..',
    '.......ahh.ahha.....ahha..ahha...',
    '......ahha.ahha....ahha...ahha...',
    '......ahha..ahha...ahha...ahha...',
    '......ahha..ahha...ahha...ahha...',
    '......ajja...ajja..ajja...ajja...',
    '......aaa....aaa...aaa....aaa....',
    '..................................'.slice(0, 33),
    '..................................'.slice(0, 33)
  ]
});

/* Tôn Ngộ Không — dáng đi đường (slide 8), vác Kim Cô Bổng quay trái (26×25, px 3.75) */
PX.def('ngokhong-di', {
  px: 3.75,
  palette: {
    a: '#231610', b: '#f5c69c', c: '#8f5932', d: '#633a1d',
    e: '#d93b2e', f: '#9e2017', g: '#f2c44d', h: '#c28922'
  },
  rows: [
    '........aaaaa.............',
    '.......agggggaa...........',
    '......accccccga...........',
    '.....aceebbccca.....aaa...',
    '.....acbabbbbca....agga...',
    '.....accbbbbcca...aeea....',
    '......aaabbbaa...aeea.....',
    '......aeeeeeaa..agga......',
    '.....aeeggggeeaagga.......',
    '.....aeggggggeeeea........',
    '....abgggggggggga.........',
    '....aaaggggggggaa.........',
    '......aaaaaaaaaa..aa......',
    '.....agggggggggg..acca....',
    '....aeeaeeeeeeea...acca...',
    '...agga.aeeeeeea....acca..',
    '..agga..aeeaaeea....acca..',
    '.aeea...aff..affa..acca...',
    '.aa.....aff..affa.acca....',
    '.......aeea...aeeacca.....',
    '.......aeea...aeeaaa......',
    '......aeea.....aeea.......',
    '......aaaa.....aaaa.......',
    '......aaaa.....aaaa.......',
    '..........................'.slice(0, 26)
  ]
});

/* Trư Bát Giới — dáng đi đường (slide 8), vác Cửu Xỉ Đinh Ba quay trái (31×27, px 3.75) */
PX.def('batgioi-di', {
  px: 3.75,
  palette: {
    a: '#231610', b: '#f5b8b0', c: '#d48980', d: '#323d47',
    e: '#1f272e', f: '#8c5a32', g: '#f2c44d', h: '#d8e0e6', i: '#8e9aa3'
  },
  rows: [
    '.........aaaaaa................',
    '........aaddddaa...............',
    '.......aadggggdaa..............',
    '.......aaaaaaaaaa......aaa.....',
    '......abbbbbbbbba.....ahha.....',
    '.....acccbabbbbba....ahiia.....',
    '.....acccbbbbbbca...ahhiia.....',
    '......aaabbbbbba...ahhhia......',
    '........aaaaaaa...afffia.......',
    '......aaddbbbbddaaeffa.........',
    '.....adddbbbbbbbddffa..........',
    '....adddbbbbbbbbdfda...........',
    '...addddbbbbbbbbffda...........',
    '..affdddbbbbbbbddda............',
    '.affa.adffffffffdda............',
    '.aa...addddddddddd.............',
    '......adddeeeeadda.............',
    '......addda..addda.............',
    '......addda..addda.............',
    '......aeeea...aeeea............',
    '......aeeea...aeeea............',
    '.....aaaaa.....aaaaa...........',
    '.....aaaaa.....aaaaa...........',
    '...............................'.slice(0, 31),
    '...............................'.slice(0, 31),
    '...............................'.slice(0, 31),
    '...............................'.slice(0, 31)
  ]
});

/* Sa Tăng — dáng đi đường (slide 8), gánh hành lý quay trái (32×27, px 3.75) */
PX.def('satang-di', {
  px: 3.75,
  palette: {
    a: '#231610', b: '#f2be94', c: '#cf9164', d: '#548596',
    e: '#365c6b', f: '#8f5a32', g: '#d4a96a', h: '#f2c44d',
    i: '#d8e0e6', j: '#8e9aa3'
  },
  rows: [
    '.........aaaaaa.................',
    '........abbbbbba................',
    '.......ahhhhhhhha...............',
    '.......ababbabbba.......aaa.....',
    '.......abbbbbbbba......aiia.....',
    '.......aaaaaaaaaa.....ajia......',
    '......aaaaaaaaaaa....affa.......',
    '......aaaaaaaaaa....affa........',
    '.....adddffffddda..affa.........',
    '....adddffhhffdddaaffaa.........',
    '....addddffffddddffgggga........',
    '...adddddddddddddfgggggga.......',
    '..affddddddddddddggggggga.......',
    '.aiiafdddddddddddfgggggga.......',
    'aiija.addddddddda.agggga........',
    'aiia..adddeeeedda..aaaa.........',
    '.aa...addda..addda..............',
    '......addda..addda..............',
    '......aeeea...aeeea.............',
    '......aeeea...aeeea.............',
    '.....aaaaa.....aaaaa............',
    '.....aaaaa.....aaaaa............',
    '................................'.slice(0, 32),
    '................................'.slice(0, 32),
    '................................'.slice(0, 32),
    '................................'.slice(0, 32),
    '................................'.slice(0, 32)
  ]
});

/* Đường Tăng — dáng đứng (slide 3, 15), cưỡi Bạch Long Mã quay phải (30×34, px 3.75) */
PX.def('tang-dung', {
  px: 3.75,
  palette: {
    a: '#231610', b: '#f5c69c', c: '#d6986d', d: '#cf3b32', e: '#9c231c',
    f: '#f2c44d', g: '#c48b22', h: '#ffffff', i: '#dfe5ea', j: '#aebbc4', k: '#7a502c'
  },
  rows: [
    '.............aa...............',
    '............affa..............',
    '...........addddaa............',
    '..........afffdfdfa...........',
    '...........affffffa...........',
    '...........agggggga...........',
    '............abbbbbaa..........',
    '...........abbbbbbba..........',
    '...........acbbbbaba..........',
    '...........acbbbbbba..........',
    '...........accbbbbaa..........',
    '............abbbbaaa..........',
    '...........adffdddda..........',
    '..........adddffdddda.........',
    '..........adddddddddda........',
    '.........addfdddddfddaa.aa....',
    '........aaddffddddffddaahha...',
    '........aaddddddddddddahihha..',
    '........aaadddddddddbaahhhha..',
    '.....ahhhaaddddddddda..ahhhha.',
    '....ahhhhhaadddfddda...khhhha.',
    '...ahhhhhhaafffgffda..hkkaa...',
    '..ahihhhhhahffffffaa.ahha.....',
    '.ahihhhhhhhhhhhhhhhahhhha.....',
    'ahhiihhhhhhhhhhhhhhihhhha.....',
    'ahjijhhhadddeeahhhhihhhha.....',
    'ahj..jhhhaaaaaahhhhjhhha......',
    '.aa..ahhhaa...aahhhhaaa.......',
    '.....ahha.ahha..ahha.ahha.....',
    '.....ahha.ahha..ahha.ahha.....',
    '....ahha..ahha..ahha..ahha....',
    '....ajja..ajja..ajja..ajja....',
    '....aaa...aaa...aaa...aaa.....',
    '..............................'.slice(0, 30)
  ]
});

/* Tôn Ngộ Không — dáng đứng chống gậy (slide 3, 10, 15, 31) (20×24, px 3.5) */
PX.def('ngokhong-dung', {
  px: 3.5,
  palette: {
    a: '#231610', b: '#f5c69c', c: '#8f5932', d: '#633a1d',
    e: '#d93b2e', f: '#9e2017', g: '#f2c44d', h: '#c28922'
  },
  rows: [
    '......aaaaaa........',
    '.....agggggga.....aa',
    '....accccccca....agg',
    '....aceebbeca....aee',
    '....acbabbbca....aee',
    '.....acbbbca.....aee',
    '.....aaabaaa.....aee',
    '.....aeeeeea.....aee',
    '....aegggggea....aee',
    '....aggggggga....aee',
    '...aagggggggaa...aee',
    '...ab.agggga.ba..aee',
    '...aa.aaaaaa.aaaaaee',
    '..aa..agggga..abbbba',
    '.aca..aeeeea...aaaee',
    'acca..aeeaea.....aee',
    'acca..aee.aea....aee',
    '.aca..aff.affa...aee',
    '..aa..aff.affa...aee',
    '......aeea.aeea..aee',
    '......aeea.aeea..aee',
    '.....aaaa...aaaa.agg',
    '.....aaaa...aaaa..aa',
    '....................'
  ]
});

/* Trư Bát Giới — dáng đứng cầm đinh ba (slide 3, 15) (23×24, px 3.75) */
PX.def('batgioi-dung', {
  px: 3.75,
  palette: {
    a: '#231610', b: '#f5b8b0', c: '#d48980', d: '#323d47',
    e: '#1f272e', f: '#8c5a32', g: '#f2c44d', h: '#d8e0e6', i: '#8e9aa3'
  },
  rows: [
    '......aaaaaa...........',
    '.....adddddda..........',
    '....addggggdda...aa.aa.',
    '....aaaaaaaaaa..ahhahha',
    '....abbbbbbbba..ahiiiha',
    '...acbbbbbabba...ahiha.',
    '...acccbbbbbba....afa..',
    '....aaabbbbbaa....afa..',
    '......aaaaaa......afa..',
    '....addbbbbdda....afa..',
    '...addbbbbbbdda...afa..',
    '..adddbbbbbbbdda..afa..',
    '..adddbbbbbbbbbaabbfa..',
    '..adddbbbbbbbdddaffaa..',
    '..adddffffffffda..afa..',
    '..adddddddddddda..afa..',
    '...adddeeeeedda...afa..',
    '...addda..addda...afa..',
    '...addda..addda...afa..',
    '...aeeea..aeeea...afa..',
    '...aeeea..aeeea...afa..',
    '..aaaaa....aaaaa..aaa..',
    '..aaaaa....aaaaa.......',
    '.......................'
  ]
});

/* Sa Tăng — dáng đứng cầm trượng (slide 3, 15, 29) (20×24, px 3.5) */
PX.def('satang-dung', {
  px: 3.5,
  palette: {
    a: '#231610', b: '#f2be94', c: '#cf9164', d: '#548596',
    e: '#365c6b', f: '#8f5a32', g: '#d4a96a', h: '#f2c44d',
    i: '#d8e0e6', j: '#8e9aa3'
  },
  rows: [
    '.....aaaaaa......aaa',
    '....abbbbbba....aiia',
    '....ahhhhhha....ajia',
    '....ababbaba....affa',
    '....abbbbbba.....afa',
    '....aaaaaaaa.....afa',
    '...aaaaaaaaaa....afa',
    '...aaaaaaaaaa....afa',
    '..adddffffddda...afa',
    '..addffhhffdda...afa',
    '.addddffffdddda..afa',
    '.addddddddddddaaaffa',
    '.abdddddddddddbbbaa.',
    '.aaaddddddddda...afa',
    '....adddeeedda...afa',
    '....adddaaddda...afa',
    '....adddaaddda...afa',
    '....aeeea.aeeea..afa',
    '....aeeea.aeeea..afa',
    '...aaaaa...aaaaa.afa',
    '...aaaaa...aaaaa.ajj',
    '..................aa',
    '....................',
    '....................'
  ]
});

/* Đường Tăng chibi — cầm Tích Trượng (slide 4, 9) (22×34, px 3.5) */
PX.def('tang-chibi', {
  px: 3.5,
  palette: {
    a: '#231610', b: '#f5c69c', c: '#d6986d', d: '#cf3b32',
    e: '#9c231c', f: '#f2c44d', g: '#c48b22', h: '#ffffff'
  },
  rows: [
    '.......aaaa...........',
    '......affffa..........',
    '.....adddddda.........',
    '....affddddffa........',
    '...afffddddfffa.......',
    '...addffffffdda...aaa.',
    '...affffffffffa..afgfa',
    '....agggggggga...af.fa',
    '...aabbbbbbbbaa..afgfa',
    '..abbbbbbbbbbbba..afa.',
    '..abbbbabbbabbba..afa.',
    '..abbbbhbbbhbbba..afa.',
    '..abbbbabbbabbba..afa.',
    '..abbbbbbbbbbbba..afa.',
    '..acbbbbccbbbcca..afa.',
    '...aaabbbbbbaaa...afa.',
    '....aaaffffaaa....afa.',
    '...adddffddddda...afa.',
    '..addddffddddddaaaffa.',
    '..addddffdddddddbbbba.',
    '..addddffdddddda..afa.',
    '..addddffddddddaa.afa.',
    '..addddffddddddba.afa.',
    '..addddffdddddda..afa.',
    '..addddffdddddda..afa.',
    '..aeeeafffeeeeea..afa.',
    '..aeeeafffeeeeea..afa.',
    '...affffffffffa...afa.',
    '...aaaaaaaaaaaa...afa.',
    '....aaaa..aaaa....afa.',
    '...aaaaa..aaaaa...afa.',
    '...aaaaa..aaaaa...afa.',
    '..................aaa.',
    '......................'
  ]
});

/* Tôn Ngộ Không chibi — cầm Kim Cô Bổng (slide 4) (26×30, px 3.5) */
PX.def('ngokhong-chibi', {
  px: 3.5,
  palette: {
    a: '#231610', b: '#f5c69c', c: '#8f5932', d: '#633a1d',
    e: '#d93b2e', f: '#9e2017', g: '#f2c44d', h: '#c28922', i: '#ffffff'
  },
  rows: [
    '........aaaaaaaa..........',
    '.......agggggggga.......aa',
    '......acccccccccca.....agg',
    '.....agggggggggggga....aee',
    '....acccceeeeeecccca...aee',
    '....acceebbbbbbbecca...aee',
    '...acccbbabbbbabbccca..aee',
    '...acccbbibbbbibbccca..aee',
    '....accbbabbbbabbcca...aee',
    '....accbbbbccbbbbcca...aee',
    '.....aaabbbbbbbbaaa....aee',
    '......aaeeeeeeeeaa.....aee',
    '.....aeeggggggggeea....aee',
    '....aeggggggggggggea...aee',
    '....agggggggggggggga...aee',
    '...aagggggggggggggaa...aee',
    '...ab.agggggggggga.ba..aee',
    '...aa.aaaaaaaaaaaa.aaaaaee',
    '..aa..agggggggggga..abbbba',
    '.aca..aeeeeeeeeeea...aaaee',
    'acca..aeeeeaaeeeea.....aee',
    'acca..aeeea..aeeea.....aee',
    '.aca..aeeea..aeeea.....aee',
    '..aa..afffa..afffa.....aee',
    '......aeeeaa.aeeeaa....aee',
    '.....aaaaa...aaaaa.....aee',
    '.....aaaaa...aaaaa.....agg',
    '........................aa',
    '..........................',
    '..........................'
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
