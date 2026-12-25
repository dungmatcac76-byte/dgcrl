(function (root) {
  const ANIMATION_CONFIGS = Object.freeze({
    idle: { id: "idle", frameCount: 2, frameDuration: 500, loop: true },
    move: { id: "move", frameCount: 4, frameDuration: 70, loop: false },
    cast: { id: "cast", frameCount: 3, frameDuration: 90, loop: false },
    windup: { id: "windup", frameCount: 2, frameDuration: 100, loop: false },
    attack: { id: "attack", frameCount: 3, frameDuration: 65, loop: false },
    projectile: { id: "projectile", frameCount: 4, frameDuration: 55, loop: true },
    impact: { id: "impact", frameCount: 4, frameDuration: 55, loop: false },
    hit: { id: "hit", frameCount: 2, frameDuration: 85, loop: false },
    death: { id: "death", frameCount: 4, frameDuration: 90, loop: false },
    special: { id: "special", frameCount: 5, frameDuration: 70, loop: false }
  });
  const MAX_EFFECTS = 72;
  const tracks = new WeakMap();
  const effects = [];

  function play(entity, state, options = {}) {
    if (!entity || !ANIMATION_CONFIGS[state]) return false;
    const config = ANIMATION_CONFIGS[state];
    tracks.set(entity, { state, startedAt: performance.now(), duration: config.frameCount * config.frameDuration, config });
    if (options.effect) emit(options.effect, options.x ?? entity.x, options.y ?? entity.y, options.color, options.count || 1, { artId: options.artId || null });
    return true;
  }

  function stateOf(entity, now = performance.now()) {
    const track = tracks.get(entity);
    if (!track) return "idle";
    if (now - track.startedAt >= track.duration && !track.config.loop) {
      tracks.delete(entity);
      return "idle";
    }
    return track.state;
  }

  function progressOf(entity, now = performance.now()) {
    const track = tracks.get(entity);
    if (!track) return 0;
    if (track.config.loop) return ((now - track.startedAt) % track.duration) / track.duration;
    return Math.min(1, (now - track.startedAt) / track.duration);
  }

  function pushEffect(effect) {
    if (effects.length >= MAX_EFFECTS) effects.shift();
    effects.push(effect);
  }

  function emit(type, x, y, color = "#ffd38a", count = 1, options = {}) {
    for (let index = 0; index < count; index++) {
      pushEffect({
        ...options,
        type, x, y, color, artId: options.artId || null, age: 0, duration: options.duration || (type === "projectile" ? 450 : 260),
        offset: index - (count - 1) / 2
      });
    }
  }

  function emitProjectile(from, to, color = "#ffd38a", options = {}) {
    const count = Math.max(1, options.count || 1);
    const dx = to.x - from.x, dy = to.y - from.y;
    const length = Math.hypot(dx, dy) || 1;
    const spread = options.spread || 0;
    for (let index = 0; index < count; index++) {
      const offset = (index - (count - 1) / 2) * spread;
      const perpendicularX = -dy / length * offset;
      const perpendicularY = dx / length * offset;
      pushEffect({
        type: "projectile",
        x: to.x + perpendicularX,
        y: to.y + perpendicularY,
        fromX: from.x + perpendicularX,
        fromY: from.y + perpendicularY,
        toX: to.x + perpendicularX,
        toY: to.y + perpendicularY,
        projectileStyle: options.style || "orb",
        artId: options.artId || null,
        color,
        age: 0,
        duration: options.duration || 300,
        offset: index - (count - 1) / 2
      });
    }
  }

  function update(delta) {
    for (let index = effects.length - 1; index >= 0; index--) {
      effects[index].age += delta;
      if (effects[index].age >= effects[index].duration) effects.splice(index, 1);
    }
  }

  function snapshot() {
    return effects.map(effect => ({ ...effect, progress: effect.age / effect.duration }));
  }

  root.RPGCombatAnimation = Object.freeze({ ANIMATION_CONFIGS, play, stateOf, progressOf, emit, emitProjectile, update, snapshot });
})(globalThis);
