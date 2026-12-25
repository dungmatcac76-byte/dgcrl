/* Hand-authored 8x8 Murim terrain atlas. Native 24x24 output, nearest-neighbour pixels. */
(() => {
  const atlas = {
    murim_quydong: {
      floor: [
        ["dddddddd","dssddssd","dsddddsd","dddddddd","ddssdddd","dddddsdd","dssdssdd","dddddddd"],
        ["dddddddd","ddssdddd","dssddssd","dddddddd","ssdddddd","dddddssd","ddddssdd","dddddddd"]
      ],
      wall: [
        ["cccccccc","cbbbbbbc","cbbbbbbc","cssccssc","cbbbbbbc","cbbbbbbc","cssccssc","cccccccc"],
        ["cccccccc","cbbbbbcc","cbbbbbbc","ccssccsc","cbbbbbbc","cbbbbbcc","cssccssc","cccccccc"]
      ],
      palette:{d:"#49333a",s:"#62434b",c:"#241d29",b:"#684651",e:"#b75b6d",g:"#d17a86",h:"#3a2734"}
    },
    murim_tuyet_tinh_coc: {
      floor:[
        ["ssssssss","smmssmms","smssssms","ssssssss","ssmmssss","sssssmss","smmssmss","ssssssss"],
        ["ssssssss","ssmmssss","smmssmms","ssssssss","mmssssss","sssssmms","ssssmmss","ssssssss"]
      ],
      wall:[
        ["cccccccc","cbbbbbbc","cbbbbbbc","cssccssc","cbbbbbbc","cbbbbbbc","cssccssc","cccccccc"],
        ["cccccccc","cbbbbbbc","cbgbbbbc","cssccssc","cbbbbbbc","cbbgbbbc","cssccssc","cccccccc"]
      ],
      palette:{s:"#777d70",m:"#71836c",c:"#414e49",b:"#8e9883",g:"#52744f",e:"#c2c8a4"}
    },
    murim_mathu_sonlam: {
      floor:[
        ["dddddddd","drrddrrd","drrddrrd","dddddddd","ddrrdddd","ddddrrdd","drrdrrdd","dddddddd"],
        ["dddddddd","ddrrdddd","drrddrrd","dddddddd","rrdddddd","ddddrrrd","dddrrrdd","dddddddd"]
      ],
      wall:[
        ["cccccccc","cbbbbbbc","cbgbbbbc","cssccssc","cbbbbbbc","cgbbbbbc","cssccssc","cccccccc"],
        ["cccccccc","cbbbbbbc","cbbbbbbc","cssccssc","cgbbbbbc","cbbbbbbc","cssccssc","cccccccc"]
      ],
      palette:{d:"#554b39",r:"#3b4e36",c:"#27362e",b:"#536847",g:"#78915a",e:"#b6bd72",s:"#68765a"}
    },
    murim_tien_cung: {
      floor:[
        ["pppppppp","pgpppgpp","pppppppp","ppggpppp","pppppppp","ppppggpp","pppppppp","pppppppp"],
        ["pppppppp","ppggpppp","pppppppp","pgppppgp","pppppppp","ppggpppp","pppppppp","pppppppp"]
      ],
      wall:[
        ["cccccccc","cbbbbbbc","cbbbbbbc","cyccycyc","cbbbbbbc","cbbbbbbc","cyccycyc","cccccccc"],
        ["cccccccc","cbbbbbbc","cbgbbbbc","cyccycyc","cbbbbbbc","cbbgbbbc","cyccycyc","cccccccc"]
      ],
      palette:{p:"#77758f",g:"#aaa6c0",c:"#3d3c59",b:"#9693ae",y:"#d9c98a",e:"#e8e1bd"}
    }
  };
  const overlays = {
    water:[
      ["........","........","..bbbb..",".bbbbbb.","........","....bbbb","..bbbb..","........"],
      ["........",".bbbb...","...bbbb.","........","..bbbb..","........",".....bbb","........"]
    ],
    ember:[
      ["........","...oo...","...yy...","..ooyy..","...oo...","..yy....","...o....","........"],
      ["........","..o.....","..yy....","...oo...","....yy..","...o....","........","........"]
    ]
  };
  const overlayPal={b:"#477e9b",o:"#d75c3d",y:"#ffd078"};
  function drawGrid(ctx,grid,palette,px,py,alpha=1){
    ctx.save();ctx.globalAlpha*=alpha;ctx.imageSmoothingEnabled=false;
    for(let y=0;y<8;y++)for(let x=0;x<8;x++){
      const key=grid[y][x],color=palette[key];
      if(key!=="."&&color){ctx.fillStyle=color;ctx.fillRect(px+x*3,py+y*3,3,3);}
    }
    ctx.restore();
  }
  function draw(ctx,kind,biome,px,py,seed){
    const set=atlas[biome];if(!set)return false;
    const variants=set[kind],index=Math.floor(Math.abs(seed)*variants.length)%variants.length;
    drawGrid(ctx,variants[index],set.palette,px,py);
    // Sparse fixed glints create tile variation without noisy procedural confetti.
    if(kind==="floor" && seed>0.78){
      const glint=biome==="murim_quydong"?"g":biome==="murim_tuyet_tinh_coc"?"e":biome==="murim_mathu_sonlam"?"e":"y";
      drawGrid(ctx,["........","........","........","........","........","..."+glint+"....","........","........"],set.palette,px,py,0.9);
    }
    return true;
  }
  function drawOverlay(ctx,terrain,px,py,seed){
    const key=terrain==="~"?"water":terrain==="^"?"ember":null;
    if(!key)return false;
    const variants=overlays[key],index=Math.floor(Math.abs(seed)*variants.length)%variants.length;
    drawGrid(ctx,variants[index],overlayPal,px,py,0.96);return true;
  }
  window.RPGMurimTiles=Object.freeze({draw,drawOverlay,atlas});
})();