/* Procedural chiptune audio engine — Web Audio only, no external assets. */
const RPGSound = (() => {
  let ctx = null, master = null, sfxBus = null, bgmBus = null;
  let muted = false, volume = 0.7, bgmTimer = null, bgmMode = null, step = 0;
  const tracks = {
    menu: { tempo: 340, lead: [220,0,262,294,330,0,294,262,196,0,220,262,247,0,196,0], bass: [110,110,131,131,98,98,110,110,82,82,98,98,110,110,110,0], wave:"triangle" },
    grass: { tempo: 300, lead: [330,392,440,392,330,294,262,294,330,440,494,440,392,330,294,0], bass: [131,0,196,0,147,0,220,0,165,0,247,0,196,0,147,0], wave:"triangle" },
    desert: { tempo: 320, lead: [294,311,370,392,440,392,370,311,294,0,247,294,311,294,220,0], bass: [147,147,0,147,156,156,0,156,147,147,0,110,147,0,147,0], wave:"sawtooth" },
    library: { tempo: 380, lead: [247,294,370,494,466,370,294,247,220,262,330,440,415,330,262,0], bass: [124,0,185,0,110,0,165,0,98,0,147,0,110,0,124,0], wave:"sine" },
    hell: { tempo: 260, lead: [165,175,165,131,165,196,185,175,147,156,147,110,131,147,156,165], bass: [82,82,87,82,82,82,98,87,73,73,78,73,65,73,78,82], wave:"sawtooth" },
    boss: { tempo: 210, lead: [220,233,220,196,220,262,247,233,294,311,294,262,247,220,196,220], bass: [110,110,117,110,110,110,131,117,147,147,156,147,124,110,98,110], wave:"square" }
  };
  function ensure() {
    if (!ctx) {
      const AC = window.AudioContext || window.webkitAudioContext;
      if (!AC) return null;
      ctx = new AC(); master = ctx.createGain(); sfxBus = ctx.createGain(); bgmBus = ctx.createGain();
      sfxBus.gain.value = 0.85; bgmBus.gain.value = 0.25;
      sfxBus.connect(master); bgmBus.connect(master); master.connect(ctx.destination); apply();
    }
    if (ctx.state === "suspended") ctx.resume().catch(() => {});
    return ctx;
  }
  function apply() { if (master && ctx) master.gain.setTargetAtTime(muted ? 0 : volume, ctx.currentTime, 0.02); }
  function setVolume(v) { volume = Math.max(0, Math.min(1, Number(v) || 0)); apply(); }
  function setMuted(v) { muted = Boolean(v); apply(); }
  function tone(freq, duration=0.12, opts={}) {
    const c=ensure(); if(!c || muted) return;
    const now=c.currentTime+(opts.delay||0), osc=c.createOscillator(), gain=c.createGain();
    osc.type=opts.type||"square"; osc.frequency.setValueAtTime(Math.max(20,freq),now);
    if(opts.endFreq) osc.frequency.exponentialRampToValueAtTime(Math.max(20,opts.endFreq),now+duration);
    gain.gain.setValueAtTime(0.0001,now); gain.gain.linearRampToValueAtTime(opts.gain??0.18,now+Math.min(0.015,duration*0.2));
    gain.gain.exponentialRampToValueAtTime(0.0001,now+duration);
    osc.connect(gain); gain.connect(opts.bgm?bgmBus:sfxBus); osc.start(now); osc.stop(now+duration+0.02);
  }
  function noise(duration=0.12, opts={}) {
    const c=ensure(); if(!c || muted) return;
    const now=c.currentTime+(opts.delay||0), size=Math.max(1,Math.floor(c.sampleRate*duration));
    const buffer=c.createBuffer(1,size,c.sampleRate), data=buffer.getChannelData(0);
    for(let i=0;i<size;i++) data[i]=Math.random()*2-1;
    const src=c.createBufferSource(), filter=c.createBiquadFilter(), gain=c.createGain();
    src.buffer=buffer; filter.type=opts.filterType||"bandpass"; filter.frequency.setValueAtTime(opts.freq||1000,now);
    if(opts.endFreq) filter.frequency.exponentialRampToValueAtTime(Math.max(40,opts.endFreq),now+duration);
    filter.Q.value=1.2; gain.gain.setValueAtTime(0.0001,now);
    gain.gain.linearRampToValueAtTime(opts.gain??0.16,now+0.01); gain.gain.exponentialRampToValueAtTime(0.0001,now+duration);
    src.connect(filter); filter.connect(gain); gain.connect(sfxBus); src.start(now); src.stop(now+duration+0.02);
  }
  function seq(notes, interval=0.06, opts={}) { notes.forEach((n,i)=>{ if(n) tone(n,interval*1.15,{...opts,delay:(opts.delay||0)+i*interval}); }); }
  function stopBgm() { if(bgmTimer) clearInterval(bgmTimer); bgmTimer=null; bgmMode=null; }
  function startBgm(mode) {
    if(bgmMode===mode && bgmTimer) return;
    stopBgm(); ensure(); bgmMode=mode; step=0; const track=tracks[mode]||tracks.menu;
    bgmTimer=setInterval(()=>{
      if(muted || document.hidden) return;
      const i=step++%track.lead.length;
      if(track.lead[i]) tone(track.lead[i],track.tempo/1000*0.85,{type:track.wave,gain:0.12,bgm:true});
      if(track.bass[i]) tone(track.bass[i],track.tempo/1000*0.9,{type:"triangle",gain:0.14,bgm:true});
    },track.tempo);
  }
  const SFX = {
    uiClick:()=>tone(680,0.045,{gain:0.11}), uiOpen:()=>seq([420,560],0.045,{type:"triangle"}),
    uiClose:()=>seq([520,360],0.045,{type:"triangle"}), error:()=>seq([190,145],0.06,{type:"sawtooth"}),
    step:(biome="grass")=>biome==="library"?tone(175,0.045,{type:"triangle",endFreq:110}):noise(0.05,{freq:biome==="hell"?650:1400,endFreq:500,gain:0.07}),
    stealth:()=>noise(0.14,{freq:2200,endFreq:1200,gain:0.09}), ignite:()=>{noise(0.28,{freq:900,endFreq:260,gain:0.2});tone(140,0.22,{type:"sawtooth",endFreq:65});},
    attack:(c="swordsman")=>{ if(c==="archer"){tone(620,0.12,{type:"triangle",endFreq:240});noise(0.09,{freq:2400});} else if(c==="mage"||c==="witch") tone(480,0.16,{type:"sine",endFreq:760}); else {noise(0.1,{freq:1500,endFreq:400});tone(c==="mace"||c==="crusader"?180:340,0.13,{type:"sawtooth",endFreq:90});} },
    crit:()=>{tone(520,0.08,{endFreq:980});tone(880,0.18,{type:"sawtooth",endFreq:220,delay:0.05});noise(0.12,{freq:2500});},
    dodge:()=>tone(420,0.12,{type:"sine",endFreq:740}), miss:()=>noise(0.1,{freq:1200,endFreq:400}),
    hurt:()=>{tone(190,0.18,{type:"sawtooth",endFreq:72});noise(0.1,{freq:600});},
    shieldBlock:()=>tone(740,0.14,{type:"triangle",endFreq:520}),
    monsterAttack:(ranged=false)=>tone(ranged?540:160,0.15,{type:"sawtooth",endFreq:ranged?210:75}),
    alert:()=>seq([440,660,880],0.055,{type:"sawtooth",gain:0.16}),
    howl:()=>{tone(185,0.42,{type:"sawtooth",endFreq:370,gain:0.14});tone(277,0.34,{type:"triangle",endFreq:554,delay:0.12,gain:0.1});},
    beeBurst:()=>{noise(0.16,{freq:1600,endFreq:180,gain:0.2});tone(110,0.2,{type:"sawtooth",endFreq:48,gain:0.18});},
    monsterDeath:(boss=false)=>boss?seq([220,196,165,130,98,65],0.09,{type:"sawtooth",gain:0.25}):tone(240,0.2,{endFreq:68}),
    bossAbility:()=>seq([130,110,146,98],0.08,{type:"sawtooth",gain:0.23}),
    skill:(id)=>{
      switch(id){
        case "stunStrike": tone(210,0.2,{type:"square",endFreq:58,gain:0.25}); tone(760,0.14,{type:"sine",delay:0.08,gain:0.16}); break;
        case "quake": noise(0.4,{freq:320,endFreq:70,gain:0.25}); seq([110,92,78,65],0.08,{type:"sawtooth",gain:0.23}); break;
        case "whirl": noise(0.24,{freq:2400,endFreq:600,gain:0.2}); seq([330,440,554,440],0.05,{type:"sawtooth",gain:0.18}); break;
        case "lunge": tone(260,0.18,{type:"sawtooth",endFreq:680,gain:0.22}); noise(0.12,{freq:1800,delay:0.06,gain:0.18}); break;
        case "pierceShot": tone(880,0.22,{type:"triangle",endFreq:280,gain:0.22}); noise(0.16,{freq:3000,gain:0.14}); break;
        case "arrowRain": for(let i=0;i<5;i++) tone(740-i*40,0.1,{type:"triangle",endFreq:260,delay:i*0.05,gain:0.15}); break;
        case "fireball": tone(360,0.22,{type:"sawtooth",endFreq:120,gain:0.22}); noise(0.32,{freq:950,endFreq:180,delay:0.12,gain:0.24}); break;
        case "frost": seq([880,1046,1318,987,1174],0.055,{type:"sine",gain:0.18}); noise(0.26,{freq:3400,endFreq:1600,gain:0.13}); break;
        case "curse": seq([246,233,207,185],0.075,{type:"sawtooth",gain:0.2}); break;
        case "drain": seq([220,293,392,523,659],0.06,{type:"sine",gain:0.2}); break;
        case "holyShield": seq([523,659,784,1046],0.065,{type:"triangle",gain:0.2}); break;
        case "judgement": seq([392,523,784],0.055,{type:"square",gain:0.22}); tone(140,0.22,{type:"sawtooth",endFreq:65,delay:0.1,gain:0.22}); break;
        case "rage": seq([146,185,220,293],0.06,{type:"sawtooth",gain:0.23}); break;
        case "leap": tone(200,0.16,{type:"triangle",endFreq:480,gain:0.18}); tone(130,0.24,{type:"square",endFreq:55,delay:0.14,gain:0.25}); noise(0.2,{freq:450,delay:0.14,gain:0.2}); break;
        case "vanish": noise(0.24,{freq:2600,endFreq:500,gain:0.16}); tone(660,0.18,{type:"sine",endFreq:220,gain:0.13}); break;
        case "execute": tone(780,0.09,{type:"square",endFreq:190,gain:0.24}); tone(180,0.2,{type:"sawtooth",endFreq:55,delay:0.07,gain:0.25}); break;
        default: seq([440,660],0.06,{type:"triangle",gain:0.18});
      }
    },
    potion:()=>seq([392,523,659,784],0.055,{type:"sine"}), consumable:(type)=>{const map={heal:[392,523,659],cleanse:[523,659,784],fire:[360,240,120],stun:[110,92,78],smoke:[660,440,220],ward:[523,659,784],poison:[246,207,185],torch:[440,587,880],key:[523,659,784,1046]};seq(map[type]||[440,660],0.055,{type:"triangle"});},
    chestOpen:(special=false)=>seq(special?[392,494,587,784,988]:[330,440,554,659],0.06,{type:"triangle"}),
    mimic:()=>seq([196,185,165,131],0.07,{type:"sawtooth"}), pickup:(rarity="common")=>seq(rarity==="legend"||rarity==="mythic"||rarity==="legendary"||rarity==="epic"?[523,659,784,1046,1318]:rarity==="rare"||rarity==="uncommon"?[494,659,880]:[523,698],0.055,{type:"triangle"}),
    equip:()=>tone(310,0.07,{endFreq:460}), gold:()=>seq([988,1318],0.045,{type:"sine"}),
    levelUp:()=>seq([392,494,587,784,659,1046],0.075,{gain:0.22}), skillTree:()=>seq([523,659,988],0.06,{type:"triangle"}),
    craft:()=>{seq([620,420,740],0.08);noise(0.08,{freq:2800});}, enchant:()=>seq([440,554,659,880,1109],0.055,{type:"sine"}),
    blessing:()=>seq([392,523,659,784,1046],0.07,{type:"sine"}), sacrifice:()=>seq([220,196,165,294],0.08,{type:"sawtooth"}),
    floorClear:()=>seq([392,494,587,784],0.08,{type:"triangle"}), victory:()=>seq([523,659,784,1046,784,1046,1318],0.11),
    defeat:()=>seq([330,294,262,220,165],0.15,{type:"sawtooth"})
  };
  document.addEventListener("visibilitychange",()=>{ if(document.hidden) stopBgm(); });
  return {SFX,startBgm,stopBgm,setVolume,setMuted,toggleMute:()=>{setMuted(!muted);return muted;},isMuted:()=>muted,getVolume:()=>volume,unlock:ensure};
})();