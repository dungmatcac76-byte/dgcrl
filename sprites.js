// Pixel-art sprites. Each sprite is a grid of palette letters ("." is transparent).
// The renderer adds a dark 1px outline automatically, so the art only contains fills.
const BASE_PALETTE = {
  k: "#1b1424", w: "#f5f0e1", s: "#f2c391", S: "#c58a5c",
  r: "#d8423c", R: "#8e2430", o: "#f0913a", O: "#b45a24",
  y: "#f6d55c", Y: "#c49a2c", g: "#6cc04a", G: "#3b7a35",
  b: "#4f8fe0", B: "#2c4f9a", c: "#8fe3f0", p: "#9b5cd6", P: "#5b2f8f",
  m: "#e070b0", n: "#8a5a34", N: "#563620", a: "#a9adb8", A: "#6b6f7d",
  l: "#dfe3ec", d: "#4a4060", D: "#2a2438", t: "#e8d4a8", T: "#b89a68",
  x: "#241c2c", z: "#ff5a2a", f: "#ffd34a", h: "#3a2a1c", e: "#ff3b3b", v: "#7ee0c0"
};

const SPRITES = {
  // ───────────── HERO CLASSES ─────────────
  mace: { pal: { r: "#c9682f", o: "#d9773a", Y: "#7a4a22" }, rows: [
    "...sssss.aAa",
    "..sssssssaaa",
    "..skssskS.n.",
    "..sooooos.n.",
    "..ooooooo.n.",
    "...ooOoo..n.",
    "..rrrorrr.n.",
    "..srrrrrrsn.",
    "...rrYrr..n.",
    "...NNNNN....",
    "...NN.NN....",
    "..aaa.aaa..."
  ]},
  swordsman: { pal: { n: "#7a4a2a" }, rows: [
    "...nnnnn..l.",
    "..nnnnnnn.l.",
    "..nssssss.l.",
    "..sksssks.l.",
    "..ssssSss.l.",
    "...sssss.yyy",
    "..bbBbBbb.n.",
    "..sbbyybbsn.",
    "...bbbbb....",
    "...BBBBB....",
    "...BB.BB....",
    "...NN.NN...."
  ]},
  archer: { pal: {}, rows: [
    "...GGGGG.n..",
    "..GgggggGwn.",
    "..GgsssgGw.n",
    "..gsksksgw.n",
    "..gsssssgw.n",
    "..GgsSsgGw.n",
    "...GgggG.w.n",
    "..sgGgGgsw.n",
    "...gnnng.wn.",
    "...ggggg.n..",
    "...NN.NN....",
    "...NN.NN...."
  ]},
  mage: { pal: {}, rows: [
    "....b....c..",
    "...bbb..cwc.",
    "...byb...c..",
    "..bbbbb..n..",
    ".BBBBBBB.n..",
    "..skssks.n..",
    "..swwwws.n..",
    ".bbbwwbbbn..",
    ".sbbwwbbsn..",
    "..bbbbbb.n..",
    "..BbbbbB.n..",
    "..BBBBBB...."
  ]},
  witch: { pal: { P: "#43235f", p: "#9664bd", h: "#21182e", g: "#b6f27a", s: "#f0d4c2", G: "#6b3c8b", y: "#d8bd72", w: "#d8d0f0" }, rows: [
    "....PPPP....",
    "...PPPPPP...",
    "..PPPPPPPP..",
    "..hssssssh..",
    "..hskssskh..",
    "..hssssssh..",
    "...GPPPPG...",
    "..GPPPPPPG..",
    ".GPPpPPpPPG.",
    ".GPPPPPPPPG.",
    "..hh..hh..y.",
    "..pp..pp..y."
  ]},
  crusader: { pal: {}, rows: [
    "...aaaaa..l.",
    "..alllllA.l.",
    "..akkkkkA.l.",
    "..alllllA.l.",
    "...alllA..l.",
    "yyy.wwrww.l.",
    "yrywrrrwwyyy",
    "yryswwrwwsn.",
    ".y..wwwww...",
    "....aaaaa...",
    "....aa.aa...",
    "...aaa.aaa.."
  ]},
  berserker: { pal: { o: "#d9572a" }, rows: [
    ".w.....w..l.",
    ".waaaaaw.lll",
    "..aaaaa..nll",
    "..skssks.nl.",
    "..oooooo.n..",
    "..soooos.n..",
    ".ssNsssNssn.",
    ".sNssSssNsn.",
    "...NNNNN....",
    "...nNnNn....",
    "...ss.ss....",
    "..NNN.NNN..."
  ]},
  assassin: { pal: { d: "#3f3a52", D: "#26222f", k: "#ff3b3b" }, rows: [
    "...ddddd....",
    "..ddddddd...",
    "..ddsssdd...",
    "..dsksksd...",
    "..dxxxxxd...",
    "..rrrrrrrrr.",
    "..dDdddDd.r.",
    ".sdDdddDds..",
    ".l.ddddd.l..",
    ".l.DD.DD.l..",
    "...DD.DD....",
    "..xxx.xxx..."
  ]},

  // ───────────── GRASS BIOME ─────────────
  slime: { pal: {}, rows: [
    "............",
    "............",
    "............",
    "............",
    ".....gg.....",
    "....gggg....",
    "...gwgggg...",
    "..gwggggGg..",
    "..ggkggkgG..",
    "..gggggggG..",
    "..GgggggGG..",
    "...GGGGGG..."
  ]},
  goblin: { pal: { g: "#8bbf3c", G: "#5b8a2a" }, rows: [
    "............",
    "....gggg....",
    "...gggggg...",
    ".gggyggygg..",
    "...gwkkwg...",
    "....gggg....",
    "...nnnnnn...",
    "..gnNnnNngl.",
    "...nnnnnn.l.",
    "....g..g....",
    "...gg..gg...",
    "............"
  ]},
  snake: { pal: { g: "#79b84a", G: "#3d7737" }, rows: [
    "............",
    "............",
    ".......ggg..",
    "......gGgkg.",
    "...gggGggg..",
    "..gGGGg.....",
    ".gGggg......",
    ".gGg..ggg...",
    "..gg.gGGg...",
    "....gGg.....",
    "......gg....",
    "............"
  ]},
  wolf: { pal: { l: "#cfd3dc" }, rows: [
    "............",
    "............",
    "............",
    "........a.a.",
    "........aaa.",
    ".a.....aakaa",
    "a.aaaaaaaaak",
    "..aaallllaa.",
    "..aaaaaaaa..",
    "..aA..aA.aA.",
    "..aA..aA.aA.",
    "..kk..kk.kk."
  ]},
  mushroom: { pal: {}, rows: [
    "............",
    "............",
    "....rrrr....",
    "..rrwrrrrr..",
    ".rrrrrrrwrr.",
    ".rwrrrrrrrr.",
    ".RRRRRRRRRR.",
    "...tkttkt...",
    "...tttttt...",
    "...tTTTTt...",
    "..gtttttg...",
    ".gg.....gg.."
  ]},
  bee: { pal: { w: "#dff4ff", a: "#5a4a2a" }, rows: [
    "............",
    "............",
    "....ww.ww...",
    "...wwwwwww..",
    "....wwwww...",
    "..ykykykyyy.",
    "aykykykyyky.",
    "..ykykykyyy.",
    "...k.k.k....",
    "............",
    "............",
    "............"
  ]},
  boar: { pal: { S: "#e8a0a0" }, rows: [
    "............",
    "............",
    "............",
    "...NnNnNn...",
    "..nnnnnnnnn.",
    ".nnnnnnnnknn",
    ".nnnnnnnnnwS",
    "..nnnnnnnnn.",
    "..NN.NN.NN..",
    "..NN.NN.NN..",
    "..kk.kk.kk..",
    "............"
  ]},
  briarMatriarch: { pal: { G: "#477a35", g: "#78ad43", y: "#d8e77a", r: "#8b3c36" }, rows: [".....GGGGGG.....","...GGggggggGG...","..GggGggggGggG..",".GgggggYYgggggG.",".GgggYgkkgYgggG.","..GggggggggggG..","...ggggrggggg...","..ggGGGGGGGGgg..",".ggGggggggggGgg.",".gGgggGggGgggGg.",".GggggggggggggG.","..GGggggggggGG..","...GG......GG...","..GGG......GGG..",".GG..........GG.","GG............GG"] },
  treantKing: { pal: { y: "#ffe46a" }, rows: [
    "....gGgggGg.....",
    "..ggGggggGgggg..",
    ".gggggGggggGggg.",
    "gggGgggmgggGgggg",
    ".gGggnggggnggGg.",
    "..gg.nnnnnn.gg..",
    "n...nnnnnnnn...n",
    "nn.nnynnnnynn.nn",
    ".nnnnnnnnnnnnnn.",
    "...nnNkkkkNnn...",
    "...nnnNNNNnnn...",
    "...nnnnnnnnnn...",
    "...nNnnnnnnNn...",
    "..nnnn.nn.nnnn..",
    ".NNNN..NN..NNNN.",
    "NN............NN"
  ]},

  // ───────────── DESERT BIOME ─────────────
  scarabRegent: { pal: { Y: "#e7c16b", y: "#b8873d", B: "#59452d", b: "#8b6334", r: "#d94b32" }, rows: ["......YYYY......","....YYBBBBYY....","...YBBBBBBBBY...","..YBBYYBBYYBBY..",".YBBBBrrrrBBBBY.","YYBBBBBBBBBBBBYY",".YbBBBBBBBBBBbY.","..bbBBBBBBBBbb..","..bbBbbBBbbBbb..",".bb..bb..bb..bb.","bb...bb..bb...bb","................"] },
  scorpion: { pal: {}, rows: [
    "..oo........",
    ".o..o.......",
    ".r...o......",
    ".....o......",
    ".....oo.....",
    "......oo..OO",
    "..oooooooOO.",
    ".oOoOoOoooOo",
    "..oooooooO.O",
    ".k.k.k.k....",
    "............",
    "............"
  ]},
  mummy: { pal: { y: "#7effa8" }, rows: [
    "............",
    "....tttt....",
    "...tTtttt...",
    "...tyttyt...",
    "...TtttTt...",
    "....tttt....",
    "...tTttTtttt",
    "...ttTtttTtt",
    "...tTtttt...",
    "...ttTtTt...",
    "...tt..tt...",
    "...TT..TT..."
  ]},
  sandworm: { pal: { y: "#d9b26a", Y: "#a07a3c" }, rows: [
    "............",
    "...yyyyy....",
    "..yRwRwRy...",
    "..yRRRRRy...",
    "..ywRwRwy...",
    "...yyyyy....",
    "...YyyyY....",
    "...yYyyy....",
    "...yyYyy....",
    "..YyyyyyY...",
    ".ttyyyyyytt.",
    "tttTttttTttt"
  ]},
  cactus: { pal: {}, rows: [
    ".....mm.....",
    "....gggg....",
    "...gggggg...",
    "...gkggkg...",
    "g..gggggg...",
    "gg.gGggGg.gg",
    ".gggggggggg.",
    "...gGggGg..g",
    "...gggggg...",
    "...gGggGg...",
    "..tttttttt..",
    ".tTttttttTt."
  ]},
  vulture: { pal: { m: "#e8a0a8" }, rows: [
    "............",
    "........mm..",
    ".......mmkm.",
    ".......mmmyy",
    "NN....twt...",
    ".NNNnnnnnN..",
    "..NNNnnnnNN.",
    "...NNNnnNNNN",
    "....NnnnN...",
    ".....y..y...",
    "....yy.yy...",
    "............"
  ]},
  skeleton: { pal: { w: "#eae4d0", T: "#8a8270" }, rows: [
    "...rrrrr....",
    "..rrwwwwr...",
    "...wkwkw....",
    "...wwwww....",
    "....wkw.....",
    "....www...l.",
    "..wwTwTww.l.",
    ".w..wTw..wl.",
    "....www..y..",
    "....w.w.....",
    "...ww.ww....",
    "............"
  ]},
  pharaoh: { pal: { t: "#c8b088", e: "#7effa8" }, rows: [
    "......yyyy......",
    "....yyBBBByy....",
    "...yBByyyyBBy...",
    "..yByBttttByBy..",
    "..BybteteetbyB..",
    "..yBbttttttbBy..",
    "..BybttYYttbyB..",
    "..yB.ttYYtt.By..",
    "....yyyyyyyy....",
    "...tbBbBbBbBt.Y.",
    "..t.yyyyyyyy.tY.",
    "....BbBbBbBb..Y.",
    "....bBbBbBbB..Y.",
    "....BbBbBbBb..Y.",
    "....tt....tt..Y.",
    "...YYY....YYY.Y."
  ]},

  // ───────────── LIBRARY BIOME ─────────────
  inkboundCurator: { pal: { P: "#34214f", p: "#7650a8", c: "#72d9d0", w: "#d7f5e9" }, rows: [".....PPPPPP.....","....PppppppP....","...PppccccppP...","..Pppckwwkc.pp..","..PpppccccpppP..","...PPppppppPP...","..PPPPPPPPPPPP..",".PPpPPPPPPPPpPP.",".PpppPPPPPPpppP.","..PppPPPPPPppP..","...PPppppppPP...","...PP......PP...","..PP........PP..",".PP..........PP.","PP............PP","................"] },
  book: { pal: {}, rows: [
    "............",
    "............",
    "..yRRRRRRy..",
    "..RRRRRRRRw.",
    "..RRkRRkRRw.",
    "..RRRRRRRRw.",
    "..RwkwkwkwRw",
    "..RkwkwkwkRw",
    "..RRRRRRRRw.",
    "..yRRRRRRy..",
    "............",
    "............"
  ]},
  inkblob: { pal: { B: "#1f2a5c", x: "#0e1430" }, rows: [
    "............",
    "............",
    "............",
    ".....BB.....",
    "....BBBB....",
    "...BwwwB....",
    "..BBwkwBB...",
    "..BBBwBBBB..",
    ".BBBBBBBBBB.",
    "BBxBBBBxBBBx",
    ".x..x..x..x.",
    "............"
  ]},
  ghost: { pal: { c: "#cfe8ff", y: "#ffe46a" }, rows: [
    "............",
    "....cccc....",
    "...cccccc...",
    "..cyycyycc..",
    "..ckycykcc..",
    "..cccccccc..",
    "..ccckkccc..",
    ".cccccccccc.",
    ".cccccccccc.",
    "..cccccccc..",
    "..cc.cc.cc..",
    "...c..c..c.."
  ]},
  armor: { pal: { c: "#62f0ff" }, rows: [
    "....aaaa....",
    "...aAAAAa...",
    "...AcAAcA...",
    "...aAAAAa...",
    "..laaaaaal.l",
    ".lAaalaaAl.l",
    ".l.aaaaa...l",
    ".a.AaAaA.yyy",
    "...aaaaa..a.",
    "...aa.aa....",
    "...aa.aa....",
    "..AAA.AAA..."
  ]},
  wisp: { pal: {}, rows: [
    ".....z......",
    "....zyz.....",
    "...zyfyz....",
    "...zfkfkz...",
    "...zyffyz...",
    "....zzzz....",
    "....wwww....",
    "....wtww....",
    "....wwtw....",
    "....wwww....",
    "...TTTTTT...",
    "....TTTT...."
  ]},
  gargoyle: { pal: { y: "#ffcf3a" }, rows: [
    "............",
    "..a......a..",
    "..aa....aa..",
    "..aaaaaaaa..",
    "..aykaakya..",
    "..aaaoaaaa..",
    ".AaalllaaaA.",
    "AAaallllaaAA",
    ".AAalllaaAA.",
    "..AAaaaaAA..",
    "...oo..oo...",
    "..AAAAAAAA.."
  ]},
  archivist: { pal: { P: "#3a1d5c", p: "#6a3aa0", y: "#9ffcff" }, rows: [
    "......PPPP......",
    ".....PPPPPP.....",
    "....PPxxxxPP....",
    "....PxxxxxxP....",
    "....PxyxxyxP....",
    "...PPPxxxxPPP...",
    "..PPpPPPPPPpPP..",
    "RRPPpPPyPPPpPPrr",
    "RwPPpPyyyPPpPPwr",
    "RRwPpPPyPPPpPwrr",
    "...PpPPPPPPpP...",
    "...PpPPPPPPpP...",
    "...PPpPPPPpPP...",
    "..PPPpPPPPpPPP..",
    "..PPPPPPPPPPPP..",
    "...P.P.PP.P.P..."
  ]},

  // ───────────── HELL BIOME ─────────────
  cinderJuggernaut: { pal: { d: "#392b30", D: "#21171d", r: "#b73c32", R: "#f0783d", y: "#ffd16a" }, rows: ["....RR....RR....","...RrrR..RrrR...","..RrrrRRRRrrrR..","..RrrddddddrrR..",".RrrdDddDddDdrR.",".RddDyyddyyDddR.",".RddddrrrrddddR.","RRRddddddddddRRR",".RddddRRRRddddR.","..RdddrrrrdddR..","..RddDddddDddR...","...RddddddddR...","...RRddddddRR...","..DD..D..D..DD..",".DDD..D..D..DDD.","................"] },
  imp: { pal: { r: "#e0433a", R: "#7a1a24" }, rows: [
    "............",
    "...y....y...",
    "...rrrrrr...",
    "...ryrryr...",
    "R..rrwwrr..R",
    "RR..rrrr..RR",
    "RRRrrrrrrRRR",
    ".R.rRrrRr.R.",
    "...rrrrrr...",
    "....r..r..r.",
    "...rr..rr.r.",
    "............"
  ]},
  hellhound: { pal: {}, rows: [
    "............",
    "............",
    "........z.z.",
    ".z.....zfzz.",
    "zfz....xxexx",
    ".zxxxxxxxxxk",
    "..xxxxxxxxx.",
    "..xxxxxxxx..",
    "..xd..xd.xd.",
    "..xd..xd.xd.",
    "..zz..zz.zz.",
    "............"
  ]},
  fireElemental: { pal: { y: "#fff3b0" }, rows: [
    ".....f......",
    "....zf..f...",
    "...zfz.zf...",
    "..zffzzffz..",
    "..zfyffffz..",
    ".zfkyffkfz..",
    ".zffffffffz.",
    ".zfywwwyffz.",
    "..zfffffffz.",
    "...zzfffzz..",
    "....zzzzz...",
    ".....RRR...."
  ]},
  boneKnight: { pal: {}, rows: [
    "..R.....R.l.",
    "..RxxxxxR.l.",
    "...xwwwx..l.",
    "...wewew..l.",
    "...xwwwx..l.",
    "..xxRRRxx.l.",
    ".xxxRxRxxyyy",
    ".w.xxRxx.wn.",
    "...xxxxx....",
    "...xx.xx....",
    "...xx.xx....",
    "..RRR.RRR..."
  ]},
  demon: { pal: { R: "#8e2a52", r: "#c04070" }, rows: [
    ".y........y.",
    ".yy......yy.",
    "..yRRRRRRy..",
    "..RRyRRyRR..",
    "..RRRRRRRR..",
    "...RwRRwR...",
    ".RRRRRRRRRR.",
    "RRRrRRRRrRRR",
    "RR.RRRRRR.RR",
    "kk.RrrrrR.kk",
    "...RR..RR...",
    "..kkk..kkk.."
  ]},
  lavaGolem: { pal: { d: "#3a2a2a", D: "#231818" }, rows: [
    "............",
    "...dddddd...",
    "..ddzddzdd..",
    "..dddddddd..",
    ".dddzzzzddd.",
    "dddddddddddd",
    "ddzdDddDdzdd",
    "dd.dddzddd.d",
    "zd.ddzdddd.z",
    "...ddd.ddd..",
    "...dzd.dzd..",
    "..DDDD.DDDD."
  ]},
  demonLord: { pal: { R: "#7a1a24", r: "#c8343a", x: "#1a1218" }, rows: [
    ".yy..........yy.",
    "..yy..ffff..yy..",
    "...yyzfzzfzyy...",
    "....rrrrrrrr....",
    "....rerrrrer....",
    "....rrrwwrrr....",
    "xx...rrrrrr...xx",
    "xxxRRxxxxxxRRxxx",
    "xxRRRxyxxyxRRRxx",
    "x.rRRxxyyxxRRr.x",
    "..r.RxxxxxxR.r..",
    "....RRxxxxRR....",
    "....xxxRRxxx....",
    "....xxx..xxx....",
    "....xxx..xxx....",
    "...RRRR..RRRR..."
  ]},

  // ───────────── EVENTS & ITEMS ─────────────
  chest: { pal: {}, rows: [
    "............",
    "............",
    "............",
    "..nnnnnnnn..",
    ".nNnnnnnnNn.",
    ".nNNNNNNNNn.",
    ".YYYYyYYYYY.",
    ".nNnnyynnNn.",
    ".nNnnnnnnNn.",
    ".nNnnnnnnNn.",
    ".YYYYYYYYYY.",
    "............"
  ]},
  chestOpen: { pal: {}, rows: [
    "............",
    "..nnnnnnnn..",
    ".nNNNNNNNNn.",
    ".nN......Nn.",
    ".nNNNNNNNNn.",
    ".nyyfyyfyyn.",
    ".YYYYYYYYYY.",
    ".nNnnnnnnNn.",
    ".nNnnnnnnNn.",
    ".nNnnnnnnNn.",
    ".YYYYYYYYYY.",
    "............"
  ]},
  silverChest: { pal: { n: "#8995a3", N: "#46515f", Y: "#dce5ed", y: "#aebdca" }, rows: [
    "............",
    "............",
    "............",
    "..nnnnnnnn..",
    ".nNnnnnnnNn.",
    ".nNNNNNNNNn.",
    ".YYYYyYYYYY.",
    ".nNnnyynnNn.",
    ".nNnnnnnnNn.",
    ".nNnnnnnnNn.",
    ".YYYYYYYYYY.",
    "............"
  ]},
  silverChestOpen: { pal: { n: "#8995a3", N: "#46515f", Y: "#dce5ed", y: "#aebdca" }, rows: [
    "............",
    "..nnnnnnnn..",
    ".nNNNNNNNNn.",
    ".nN......Nn.",
    ".nNNNNNNNNn.",
    ".nyyfyyfyyn.",
    ".YYYYYYYYYY.",
    ".nNnnnnnnNn.",
    ".nNnnnnnnNn.",
    ".nNnnnnnnNn.",
    ".YYYYYYYYYY.",
    "............"
  ]},
  goldChest: { pal: { n: "#b47b2d", N: "#684019", Y: "#ffe27a", y: "#dba83d" }, rows: [
    "............",
    "............",
    "............",
    "..nnnnnnnn..",
    ".nNnnnnnnNn.",
    ".nNNNNNNNNn.",
    ".YYYYyYYYYY.",
    ".nNnnyynnNn.",
    ".nNnnnnnnNn.",
    ".nNnnnnnnNn.",
    ".YYYYYYYYYY.",
    "............"
  ]},
  goldChestOpen: { pal: { n: "#b47b2d", N: "#684019", Y: "#ffe27a", y: "#dba83d" }, rows: [
    "............",
    "..nnnnnnnn..",
    ".nNNNNNNNNn.",
    ".nN......Nn.",
    ".nNNNNNNNNn.",
    ".nyyfyyfyyn.",
    ".YYYYYYYYYY.",
    ".nNnnnnnnNn.",
    ".nNnnnnnnNn.",
    ".nNnnnnnnNn.",
    ".YYYYYYYYYY.",
    "............"
  ]},
  mimic: { pal: { m: "#e8506a" }, rows: [
    "............",
    "..nnnnnnnn..",
    ".nNnnnnnnNn.",
    ".nNyNNNNyNn.",
    ".YwkwkwkwkY.",
    ".x.xxxxxx.x.",
    ".YkwkwkwkwY.",
    ".nNnmmmnnNn.",
    ".nNnnmmnnNn.",
    ".nNnnnnnnNn.",
    ".YYYYYYYYYY.",
    "............"
  ]},
  mailman: { pal: { b: "#3f74c8", B: "#24467e" }, rows: [
    "...BBBBB....",
    "..BBBBBBBy..",
    "..yyyyyyy...",
    "..sksssks...",
    "..sssSsss...",
    "...sssss....",
    "..bbbbbbbn..",
    ".sbBbbbbnws.",
    "..bbbbbnwwn.",
    "..BBBBBnnnn.",
    "...BB.BB....",
    "...NN.NN...."
  ]},
  peddler: { pal: { n: "#9a6a3a" }, rows: [
    "........NNN.",
    "...ttt.NnnnN",
    "..ttttt.NnnN",
    "..tsksk.NnnN",
    "..tssss.NnnN",
    "...ss.ssNnnN",
    "..oooooonNN.",
    ".sooOooosy..",
    "..ooOoooo...",
    "..ooOoooo...",
    "...nn.nn....",
    "...NN.NN...."
  ]},
  blacksmith: { pal: {}, rows: [
    "....hhhh....",
    "...hhhhhh..a",
    "...sksksh.aa",
    "...ssssss.n.",
    "...shhhhs.n.",
    "..sNNNNNNsn.",
    "..sNNnnNN...",
    "...NNnnNN...",
    "...NNNNNN...",
    "AAAAAA......",
    ".AAAA.NN.NN.",
    ".AAAA.NN.NN."
  ]},
  enchanter: { pal: { v: "#9b71d2", V: "#5c3c91", c: "#84e5ef" }, rows: [
    "...VVVVV....",
    "..VVVVVVV...",
    "..vVvVvVv...",
    "..vsssssv...",
    "...sscss....",
    "...scccc....",
    "..VVVVVVV...",
    ".vVvvvvVVv..",
    "..VVvvvVV...",
    "...VVVVV....",
    "...NN.NN....",
    "..NNN.NNN..."
  ]},
  spring: { pal: { c: "#9ff0ff", b: "#3f9fe0", B: "#2a6ab0", m: "#ffb0e8" }, rows: [
    ".....m......",
    "....mwm.....",
    ".....m....w.",
    "..........c.",
    "...aaaaaa...",
    ".aaccbcccaa.",
    "aacbbcbbbcaa",
    "acbBbbbBbbca",
    "aabbBbbbBbaa",
    ".aabbbbbbaa.",
    "..aAAAAAAa..",
    "............"
  ]},
  springDry: { pal: {}, rows: [
    "............",
    "............",
    "............",
    "............",
    "...aaaaaa...",
    ".aaAAAAAAaa.",
    "aaAAAAAAAAaa",
    "aAAAAAAAAAAa",
    "aaAAAAAAAAaa",
    ".aaAAAAAAaa.",
    "..aAAAAAAa..",
    "............"
  ]},
  statue: { pal: { e: "#ffe46a" }, rows: [
    "....aaaa....",
    "...aaaaaa...",
    "...aeaaea...",
    "...aaaaaa...",
    "....aaaa....",
    "..aallllaa..",
    ".a.allllA.a.",
    ".a.allllA.a.",
    "...aallAa...",
    "..AAAAAAAA..",
    "..AlllllA...",
    ".AAAAAAAAAA."
  ]},
  "statue-war": { pal: { r: "#d94d42", R: "#742a2a", y: "#ffca62" }, rows: [
    "....aaaa....","...aRRRRa...","..aRRrrrrRa.","..aRrRRRrRa.","....aRRRR...","..aallllaa..",".a.rrrrrr.a.",".a.rrrrrr.a.","...aRRRRa...","..AAAAAAAA..","..ARRRRRRA..",".AAAAAAAAAA."
  ]},
  "statue-guard": { pal: { b: "#70cfff", B: "#315c9a", y: "#dff6ff" }, rows: [
    "....aaaa....","...aBBBBa...","..aBBbbbbBa.","..aBbbBBbbBa","...aBBBBa...","..aallllaa..",".a.bbbbbba..",".a.bbbbbba..","...aBBBBa...","..AAAAAAAA..","..ABBBBBBA..",".AAAAAAAAAA."
  ]},
  "statue-life": { pal: { g: "#8ce65d", G: "#376e3c", y: "#e4ff9b" }, rows: [
    "....aaaa....","...aGGGGa...","..aGGggGGa..","..aGggggGa..","...aGGGGa...","..aallllaa..",".a.gggggg.a.",".a.gggggg.a.","...aGGGGa...","..AAAAAAAA..","..AGGGGGGA..",".AAAAAAAAAA."
  ]},
  "statue-time": { pal: { p: "#c29aff", P: "#6543a1", y: "#f4e5ff" }, rows: [
    "....aaaa....","...aPPPPa...","..aPPppPPa..","..aPpPPpPa..","...aPPPPa...","..aallllaa..",".a.pppppp.a.",".a.pPPppp.a.","...aPPPPa...","..AAAAAAAA..","..APPPPPPA..",".AAAAAAAAAA."
  ]},
  "statue-shadow": { pal: { d: "#8061b6", D: "#33284d", y: "#d9c4ff" }, rows: [
    "....aaaa....","...aDDDDa...","..aDDddDDa..","..aDdkDddDa.","...aDDDDa...","..aallllaa..",".a.dddddd.a.",".a.dddddd.a.","...aDDDDa...","..AAAAAAAA..","..ADDDDDDA..",".AAAAAAAAAA."
  ]},
  "statue-fortune": { pal: { y: "#ffe46a", Y: "#a97824", g: "#fff1a1" }, rows: [
    "....aaaa....","...aYYYYa...","..aYYyyyyYa.","..aYyYYyyYa.","...aYYYYa...","..aallllaa..",".a.yyyyyy.a.",".a.yyyyyy.a.","...aYYYYa...","..AAAAAAAA..","..AYYYYYYA..",".AAAAAAAAAA."
  ]},
  potion: { pal: {}, rows: [
    "............",
    "............",
    "............",
    ".....nn.....",
    ".....ll.....",
    "....llll....",
    "...lrrrrl...",
    "...rwrrrr...",
    "...rrrrrR...",
    "....RRRR....",
    "............",
    "............"
  ]},
  gold: { pal: {}, rows: [
    "............",
    "............",
    "............",
    "............",
    "......yy....",
    ".....yfyY...",
    "...yyyYY....",
    "..yfyYyyY...",
    "..yyYyfyyY..",
    ".yyYYyyYYY..",
    "............",
    "............"
  ]},
  letter: { pal: {}, rows: [
    "............",
    "............",
    "............",
    "..tttttttt..",
    "..TttttttT..",
    "..tTttttTt..",
    "..ttTrrTtt..",
    "..tttrrttt..",
    "..tttttttt..",
    "............",
    "............",
    "............"
  ]},
  mercCaptain: { pal: { b: "#3568a0", B: "#243b69", y: "#dfbd67" }, rows: [
    "...yyyyyy...",
    "..ybbbbbby..",
    "..bsssssb...",
    "..bskksb....",
    "..bssSsb....",
    "...bBbb.....",
    "..bbBbbb....",
    ".bbyBbbbyb..",
    "...bbbbbb...",
    "...BB..BB...",
    "...NN..NN...",
    "..NNN..NNN.."
  ]},
  mercArcanist: { pal: { P: "#63369a", p: "#a675dc", c: "#7de7e8" }, rows: [
    ".....ccc....",
    "....ccccc...",
    "...PPPPPPP..",
    "..PppppppP..",
    "..psssssp...",
    "..pskkspp...",
    "...psSsp....",
    "...pPpPp.....",
    "..ppppppp...",
    "..ppPppp....",
    "..PP...PP....",
    ".PP.....PP..."
  ]},
  mercRanger: { pal: { G: "#416b36", g: "#81ba52", n: "#624329" }, rows: [
    "...GGGGGG...",
    "..GggggggG..",
    "..GgssssgG..",
    "...gskksg...",
    "...gssSsg...",
    "...gggggg....",
    "..gnnggnng...",
    ".ggnnggnngg..",
    "...gggggg....",
    "...GG..GG....",
    "...NN..NN....",
    "..NNN..NNN..."
  ]},
  mercTemplar: { pal: { a: "#b8c2c8", A: "#737d8c", y: "#f0d26c" }, rows: [
    "...aaaaaa...",
    "..aAAAAAAa..",
    "..aassssaa..",
    "..askksaa...",
    "..aassSaaa..",
    "...aAAAAa...",
    ".yyyaAaaayyy.",
    "...aArraa...",
    "...aaaaaa....",
    "...AA..AA....",
    "...NN..NN....",
    "..NNN..NNN..."
  ]},
  mercCutpurse: { pal: { d: "#443652", D: "#241a32", r: "#d15c71" }, rows: [
    "....dddd....",
    "...dDDddd...",
    "..ddssssdd..",
    "..dskkksd...",
    "..dsssSsd...",
    "...dDDdd.....",
    "..dddDddd....",
    ".dddrdddDdd..",
    "...dddddd....",
    "...DD..DD....",
    "...NN..NN....",
    "..NNN..NNN..."
  ]},
  librarian: { pal: { d: "#41304d", D: "#241b2c", t: "#d8bd83", T: "#9b7444", p: "#9b5cd6" }, rows: [
    "...tttttt....",
    "..tttttttt...",
    "..tssssttt...",
    "..tsskkstt...",
    "...tssssst...",
    "..dddddddd..",
    ".dDddddddDd.",
    ".dDttttttDd.",
    "..dddddddd..",
    "...dd..dd...",
    "...DD..DD...",
    "..TT....TT.."
  ]}
};

// Build canvases for every sprite (normal + mirrored + white flash) once.
const SpriteCache = (() => {
  const cache = {};
  const outline = "#140e1a";

  function build(name, tint) {
    const def = SPRITES[name];
    const pal = { ...BASE_PALETTE, ...def.pal };
    const h = def.rows.length;
    const w = Math.max(...def.rows.map(r => r.length));
    const canvas = document.createElement("canvas");
    canvas.width = w + 2;
    canvas.height = h + 2;
    const ctx = canvas.getContext("2d");
    const filled = (x, y) => y >= 0 && y < h && x >= 0 && x < (def.rows[y].length) && def.rows[y][x] !== ".";
    // outline pass
    ctx.fillStyle = outline;
    for (let y = -1; y <= h; y++) {
      for (let x = -1; x <= w; x++) {
        if (filled(x, y)) continue;
        if (filled(x - 1, y) || filled(x + 1, y) || filled(x, y - 1) || filled(x, y + 1)) ctx.fillRect(x + 1, y + 1, 1, 1);
      }
    }
    for (let y = 0; y < h; y++) {
      for (let x = 0; x < def.rows[y].length; x++) {
        const ch = def.rows[y][x];
        if (ch === ".") continue;
        ctx.fillStyle = tint || pal[ch] || "#ff00ff";
        ctx.fillRect(x + 1, y + 1, 1, 1);
      }
    }
    return canvas;
  }

  function mirror(src) {
    const c = document.createElement("canvas");
    c.width = src.width;
    c.height = src.height;
    const ctx = c.getContext("2d");
    ctx.translate(src.width, 0);
    ctx.scale(-1, 1);
    ctx.drawImage(src, 0, 0);
    return c;
  }

  function get(name, { flip = false, flash = false, tint = null } = {}) {
    const key = `${name}|${flip}|${flash}|${tint}`;
    if (!cache[key]) {
      const base = flip ? mirror(get(name, { flash, tint })) : build(name, flash ? "#ffffff" : tint);
      cache[key] = base;
    }
    return cache[key];
  }

  // Draw a sprite into an <canvas> element at an integer scale (for UI portraits).
  function portrait(canvas, name, scale = 4) {
    const src = get(name);
    canvas.width = src.width * scale;
    canvas.height = src.height * scale;
    const ctx = canvas.getContext("2d");
    ctx.imageSmoothingEnabled = false;
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    ctx.drawImage(src, 0, 0, canvas.width, canvas.height);
  }

  return { get, portrait };
})();
