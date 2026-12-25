/* Original Murim combat pixel-art atlas.
 * Each skill family has hand-authored 8x8 pixel frames and a dedicated palette.
 * Rendered at integer pixel scale; no vector glow or generic particle fallback.
 */
(() => {
  const fit12 = rows => rows.map(row => {
    const clipped = row.slice(0, 12);
    const left = Math.floor((12 - clipped.length) / 2);
    return ".".repeat(left) + clipped + ".".repeat(12 - left - clipped.length);
  });
  const glyphs = {
    blade: [
      fit12(["............","......w.....",".....wW.....","....wWW.....","...wWW......","..wWW.......",".wWW........","wWW.........","............","............","............","............"]),
      fit12(["............",".......w....","......wW....",".....wWW....","....wWW.....","...wWW......","..wWW.......",".wWW........","............","............","............","............"]),
      fit12(["............","........w...",".......wW...","......wWW...",".....wWW....","....wWW.....","...wWW......","..wWW.......",".wWW........","............","............","............"])
    ],
    petals: [
      fit12(["............",".....p......","....pPp.....","...ppPpp....","..pPPpPPp...","...ppPpp....","....pPp.....",".....p......","............","............","............","............"]),
      fit12(["............","....p...p...",".....pPp....","...ppPpPpp..","..pPPpPpPPp.","...ppPpPpp..",".....pPp....","....p...p...","............","............","............","............"]),
      fit12(["............",".....pP.....","....pPPP....","...ppPPPp...","..pPPpPPp...","...pPPpPPp..","....pPPP....",".....pP.....","............","............","............","............"])
    ],
    needles: [
      fit12(["n....n....n.","............","...n....n...","............","n..........n",".....n......","............","..n......n..","............","n....n....n.","............","............"]),
      fit12(["..n......n..","............","n....n....n.",".....n......","............","..n......n..","............","n....n....n.","......n.....","............","..n......n..","............"]),
      fit12(["n..........n","...n....n...","............",".....n......","..n......n..","............","n....n....n.","............","...n....n...","............","n..........n","............"])
    ],
    blood: [
      fit12(["............",".....r......","....rRr.....","...rRRRr....","....rRr.....",".....r......","............","............","............","............","............","............"]),
      fit12(["............","....r.......","...rRr......","..rRRRr.....","...rRRRr....","....rRr.....",".....r......","............","............","............","............","............"]),
      fit12(["............","......r.....",".....rRr....","....rRRRr...","...rRRRRRr..","....rRRRr...",".....rRr....","......r.....","............","............","............","............"])
    ],
    impact: [
      fit12(["............",".....g......",".....g......","....gGg.....","..ggGGGgg...","....gGg.....",".....g......",".....g......","............","............","............","............"]),
      fit12(["....g....g..",".....g..g...","......gg....","..g..GGG..g.","...gGGGGGg...","..g..GGG..g..","......gg....",".....g..g....","....g....g...","............","............","............"]),
      fit12(["g..........g.",".g........g..","..g......g...","...g....g....","....gGGg.....","...gGGGGg....","....gGGg.....","...g....g....","..g......g..."," .g........g.".trimStart(),"g..........g.","............"])
    ],
    sigils: [
      fit12(["............","...w....w...","....w..w....",".....WW.....","..w..WW..w..","...w.WW.w...",".....WW.....","....w..w....","...w....w...","............","............","............"]),
      fit12(["............","....wWW.....","...w.WW.w...","..w..WW..w..","....wWW......",".....WW......","....wWW......","..w..WW..w...","...w.WW.w....","....wWW......","............","............"]),
      fit12(["....w....w..",".....w..w...","..w...WW...w.","...w..WW..w..","....w.WW.w...",".....WWWW.....","....w.WW.w....","...w..WW..w...","..w...WW...w..",".....w..w.....","....w....w....","............"])
    ],
    lightning: [
      fit12([".....y......",".....y......","....yy......",".....yy.....","......yy....",".......y....","......yy....",".....yy.....","....yy......","...yy.......","............","............"]),
      fit12(["......y.....",".....yy.....","....yy......","...yy.......","....yy......",".....yy.....","......yy....",".......y....","......yy....",".....yy.....","............","............"]),
      fit12(["....y.......","....yy......",".....yy.....","......y.....",".....yy.....","....yy......","...yy.......","....yy.......",".....yy......","......y......","............","............"])
    ],
    veil: [
      fit12(["............","...v....v...","....v..v....",".....VV.....","....v..v.....","...v....v....","............","...v....v....","....v..v.....",".....VV.....","....v..v.....","............"]),
      fit12(["............","....v..v.....","...v....v....","....vVVv.....",".....vv.......","....v..v......","...v....v.....","............","............","............","............","............"]),
      fit12(["............",".....v.......","....vVv......","...vVVVv.....","....vVv......",".....v.......","...v....v.....","....v..v......",".....VV.......","....v..v......","............","............"])
    ]
  };
  const palettes = {
    wudang:{w:"#b8e5e8",W:"#f5ffff",g:"#70bfc5",G:"#d8ffff",p:"#83c9c5",P:"#e4ffff",n:"#c6e7e9",r:"#a7d9d6",R:"#f2ffff",y:"#e8d78e",v:"#9bcacb",V:"#f0ffff"},
    huashan:{w:"#f3c4e4",W:"#fff1fb",g:"#d98db8",G:"#ffe1f1",p:"#e78ab9",P:"#fff0fa",n:"#f6d2e8",r:"#d982a6",R:"#ffe0e8",y:"#f4d78d",v:"#d7a3cb",V:"#fff0fa"},
    tang:{w:"#d7e4a2",W:"#f7ffd5",g:"#8ebc56",G:"#dfff9c",p:"#b7d66b",P:"#efffb8",n:"#cce77b",r:"#b4d16a",R:"#eaffaa",y:"#e5d78c",v:"#9fbd6b",V:"#edffc4"},
    demon:{w:"#d5a0df",W:"#ffe1ff",g:"#9d4e78",G:"#e07ba5",p:"#c45b8c",P:"#ffb4d4",n:"#d5a0df",r:"#c3475b",R:"#ff9a9f",y:"#f1b36f",v:"#9e62bd",V:"#f2c6ff"},
    shaolin:{w:"#e5c58b",W:"#fff0c3",g:"#b38a4c",G:"#f4d38d",p:"#d7b66e",P:"#fff0c0",n:"#e7d19a",r:"#c58d4e",R:"#ffe1a0",y:"#f3d58a",v:"#bda36d",V:"#fff0c0"},
    swords:{w:"#9ed7fa",W:"#f0fbff",g:"#6aa7d9",G:"#c7edff",p:"#9acdf0",P:"#f0fbff",n:"#c2eaff",r:"#9ac8ed",R:"#e7f8ff",y:"#f2e6a0",v:"#8bb8e3",V:"#e6f7ff"},
    kunlun:{w:"#ffe08c",W:"#fff8ce",g:"#b88d42",G:"#f5d16b",p:"#e6bb62",P:"#fff0aa",n:"#ffe08c",r:"#d99a45",R:"#fff0a0",y:"#fff1a0",v:"#c7a1e5",V:"#f7e5ff"},
    emei:{w:"#b8e8d8",W:"#f0fff8",g:"#78bca7",G:"#c9f5e4",p:"#a4d9c9",P:"#edfff8",n:"#d0f5e9",r:"#8ecbb8",R:"#e7fff6",y:"#f4e6a5",v:"#a8d9d0",V:"#f0fff8"}
  };
  const variants = {
    wudang_guard:["impact","wudang"], wudang_sword:["blade","wudang"],
    huashan_blade:["petals","huashan"], tang_needles:["needles","tang"],
    tang_rain:["needles","tang"], demon_blood:["blood","demon"],
    demon_soul:["veil","demon"], shaolin_impact:["impact","shaolin"],
    shaolin_quake:["impact","shaolin"], sword_array:["swords","swords"],
    sword_rain:["swords","swords"], kunlun_lightning:["lightning","kunlun"],
    kunlun_leap:["lightning","kunlun"], emei_veil:["veil","emei"],
    emei_execute:["blade","emei"]
  };
  function frameFor(id, progress) {
    const variant=variants[id]; if(!variant) return null;
    const frames=glyphs[variant[0]];
    const index=Math.min(frames.length-1,Math.floor(Math.max(0,Math.min(.999,progress))*frames.length));
    return {grid:frames[index],palette:palettes[variant[1]]};
  }
  function draw(ctx,effect,centerX,centerY,tileSize) {
    const data=frameFor(effect.artId,effect.progress||0); if(!data) return false;
    const pixel=Math.max(1,Math.floor(tileSize/12));
    const originX=Math.round(centerX-pixel*6), originY=Math.round(centerY-pixel*6);
    ctx.save(); ctx.globalAlpha*=1-Math.pow(effect.progress||0,1.35);
    ctx.imageSmoothingEnabled=false;
    for(let y=0;y<12;y++) for(let x=0;x<12;x++) {
      const key=data.grid[y][x], color=data.palette[key];
      if(key!=="."&&color){ctx.fillStyle=color;ctx.fillRect(originX+x*pixel,originY+y*pixel,pixel,pixel);}
    }
    ctx.restore(); return true;
  }
  window.RPGMurimArt=Object.freeze({draw,frameFor,variants});
})();