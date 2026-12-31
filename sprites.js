/* Original pixel icons drawn for this site (not official game sprites).
   Strings are rows of pixels. "m" sprites are the left half and get mirrored. */
const INK = {
  k:"#1b1720", w:"#f3efe4", g:"#a9adb8", d:"#666b7a", r:"#d9524f", R:"#97313c", p:"#ea93b0", P:"#b45584",
  o:"#ee9b4f", y:"#f3d06c", n:"#7bc06a", N:"#42794a", b:"#74b6ea", B:"#3f6fb5", v:"#a37bdc", V:"#66479c",
  t:"#a5744c", T:"#6d4932", c:"#8ae4e2"
};
const SPRITES = {
  house: { m:1, a:[".....R","....Rr","...Rrr","..Rrrr",".Rrrrr","RRRRRR",".Ttttt",".Ttyyt",".Ttyyt",".TtttT",".TttTT",".TttTT"] },
  hook: { a:["........gg..",".......g..g.","..........g.",".....g...gg.","....gwg.gg..",".....dgg....","....dtd.....","...dt.......","..dt........",".dt.........","dt..........","d..........."] },
  heart: { m:1, a:["..RR..",".RrrR.","RrprrR","Rrprrr","Rrrrrr","Rrrrrr",".Rrrrr","..Rrrr","...Rrr","....Rr",".....R"] },
  slime: { m:1, a:["...y.y","...yyy","...yry","..BBBB",".Bbbbb",".Bbwbb","Bbbbbb","Bbkkbb","Bbkkbb","Bbbbbb","Bbbbbb",".BBBBB"] },
  eye: { m:1, a:["...RRR",".RRwww",".Rwwww","Rwwwbb","Rwwbbb","Rwwbkk","Rwwbkk","Rwwbbb",".Rwwbb",".RRwww","..RRRR",".r.r.r"] },
  orb: { m:1, a:["...VVV","..Vvvv",".Vvvpp","Vvvpww","Vvvpwp","Vvvvpp","Vvvvvv","Vvvvvv",".Vvvvv","..Vvvv","...VVV"] },
  worm: { a:[".......VVV..","......VvvvV.",".....VvyvyvV",".....VvvvvvV","....VvVwkwV.","...VvvV.....","..VvvV......",".VvvV....VV.",".VvV....VvvV",".VvvVVVVvvV.","..VvvvvvvV..","...VVVVVV..."] },
  brain: { m:1, a:["..RRRR",".RpprR","RpprpR","RprppR","RrpprR","RprprR","RppRrR",".RrprR",".RRrrR","..r.rR","..r..r"] },
  pick: { a:["...VVVVV....","..VvvvvvV...","...VVVvvvV..","......tVvvV.",".....tT.VvV.","....tT..VvV.","...tT...VvV.","..tT....VvV.",".tT......V..","tT..........","T..........."] },
  bee: { m:1, a:[".k...k","..k..k","ww.kkk","wwwyyy",".wwyky",".wwyyy","..wkkk","...yyy","...kkk","....yy","....kk",".....k"] },
  paw: { m:1, a:["......","...tt.","..tttt","tt.tt.","ttt...","ttt..t",".t..tt","...ttt","..tttt","..tttt","...tt."] },
  skull: { m:1, a:["..gggg",".gwwww","gwwwww","gwwwww","gwkkkw","gwkrkw","gwkkkw",".gwwwk","..gwww","..gwgw","..gwgw","...ggg"] },
  sword: { a:[".........vvV","........vpvV",".......vpvV.","......vpvV..",".....vpvV...",".V..vpvV....",".VVvpvV.....","..VVvV......","..TVV.......",".Tt.VV......","Tt..........","T..........."] },
  boot: { a:["...rrrrr....","...ryyyr....","...Rrrrr..w.","...Rrrrr.ww.","...Rrrrrwww.","...Rrrrrww..","...Rrrrrr...","..RrrrrrrrR.",".RrrrrrrrrrR",".yyyyyyyyyyy",".TTTTTTTTTTT"] },
  wall: { m:1, a:["RRrRRr","Rrrrrr","rwwrrr","wwkwrr","rwwrRR","rrrRkk","rRwkwk","RRkkkk","rRkkkk","rRwkwk","RrrRRR","RRrrRr"] },
  hammer: { a:[".....ggg....","....gwwgg...","...gwpwwgg..","...gwwpwwgg.","....ggwwpwg.",".....tggwwg.","....tT.ggg..","...tT.......","..tT........",".tT.........","tT.........."] },
  wings: { m:1, a:["......",".ww...","wbww..","wbbww.","wwbbww",".wbbbw",".wwbbw","..wwbw","..wbww","...wbw","...www","....w."] },
  mechworm: { a:[".......ddd..","......dgggd.",".....dgrgrgd",".....dgggggd","....dgdwkwd.","...dgrd.....","..dggd......",".dgrd....dd.",".dgd....dggd",".dggddddgrd.","..dgrggrgd..","...dddddd..."] },
  fruit: { m:1, a:["....N.","...NnN","..NnnN","..oooo",".oyyyo","oyyyyy","oyyoyy","oyyyyy",".oyyyy","..oyyy","...ooo"] },
  flower: { m:1, a:["..PPP.",".Pppp.","PpppPp","Pppppp",".PppRR","PppRyy","PpRykk","PppRyw",".PpRRk","N.PPpR","nN.PPP",".nN.Nn"] },
  ghost: { m:1, a:["...ccc","..cwww",".cwwww",".cwkkw","cwwkkw","cwwwww","cwwwwk",".cwwww",".cwwww","..cwwc","..cwc.","...c.."] },
  terra: { a:[".........nnN","........nwnN",".......nwnN.","......nwnN..",".....nwnN...",".y..nwnN....",".yynwnN.....","..yynN......","..Tyy.......",".Tt.yy......","Tt..........","T..........."] },
  golem: { m:1, a:["..TTTT",".Ttttt",".Ttttt","TtoyTt","TtyoTt","Tttttt","TtTTTT","TtTkyk","TtTTTT",".Ttttt",".TTttt","..TTTT"] },
  pumpkin: { m:1, a:[".....N","....NN","..oooo",".ooooo","ooyooo","oyyyoo","oooooy","oooooo","oyoyoy","ooyyyy",".ooooo","..oooo"] },
  fish: { a:["......NN....",".....NnnN...","...NNnnnnNN.","..NnnnnnnnnN","N.NnnnnnwknN","nNnnnnnnnnnN","nnnnnnnnwwwN","nNnnnnnnnnN.","N.NnnnnnnN..","...NNnnNN...",".....NN....."] },
  ufo: { m:1, a:["....cc","...cww","..cwcc","..cccc",".ddggg","dggggg","dgrggy",".ddggg","...ddd","....y.","...y..","..y..."] },
  pillar: { m:1, a:[".....c","....cw","....cb","...cbb","...bbw","...Bbb","...Bbv","....Bb","....Bv","...B.B",".....B",".c...B"] },
  moon: { m:1, a:["..dddd",".dgggg",".dggcc","dggcww","dggwkk","dgggcc","dggggg","dgdgdg",".ddkdk",".d.gdg",".d.g.g","...d.d"] },
  helm: { m:1, a:["o.....","oo..oo","oyoooy",".oyyyy",".oyyyw",".oyyyy",".okkky",".oyyky","..oyky","..oyyy","...ooo"] },
  zenith: { a:[".........wwc","........wbwc",".......wvwc.","......wpwc..",".....wowc...",".y..wywc....",".yywnwc.....","..yywc......","..byy.......",".bb.yy......","bB..........","B..........."] },
  crown: { m:1, a:[".....y","y....y","yy..yy","yyy.yp","yoyyyp","yoyyyy","yoypyy","yooooo",".yyyyy"] }
};
function spriteSVG(key) {
  const s = SPRITES[key]; if (!s) return null;
  const rows = s.a.map(r => s.m ? r + [...r].reverse().join("") : r);
  const w = Math.max(...rows.map(r => r.length)), n = Math.max(w, rows.length);
  const ox = (n - w) / 2, oy = (n - rows.length) / 2, NS = "http://www.w3.org/2000/svg";
  const svg = document.createElementNS(NS, "svg");
  svg.setAttribute("viewBox", `0 0 ${n} ${n}`); svg.setAttribute("shape-rendering", "crispEdges");
  svg.setAttribute("aria-hidden", "true"); svg.classList.add("sprite");
  rows.forEach((row, y) => [...row].forEach((c, x) => {
    if (!INK[c]) return;
    const r = document.createElementNS(NS, "rect");
    r.setAttribute("x", x + ox); r.setAttribute("y", y + oy); r.setAttribute("width", 1); r.setAttribute("height", 1);
    r.setAttribute("fill", INK[c]); svg.append(r);
  }));
  return svg;
}
