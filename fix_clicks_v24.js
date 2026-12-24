(function(){
  const APPS = [
    'modes17_arena.html',
    'neuro_apps/stroop_trainer.html','neuro_apps/nback_trainer.html','neuro_apps/associations_reactor_24.html','neuro_apps/personal_academy_23.html',
    'neuro_apps/polymath_trainer_11d.html','neuro_apps/negotiation_sim.html','neuro_apps/memory_palace_pro.html','neuro_apps/sherlock_board.html',
    'neuro_apps/speed_reading_rsvp.html','neuro_apps/chain_riddles.html','neuro_apps/three_ways_trainer.html','neuro_apps/audit_trainer.html',
    'neuro_apps/math_physics_lab.html','neuro_apps/voice_life_trainer.html','neuro_apps/neuro_chart.html','neuro_apps/microexpressions_lab.html',
    'neuro_apps/singularity_trainer.html','neuro_apps/dimension_10_singularity.html','neuro_apps/cyber_scam_lab.html','neuro_apps/encyclopedia_999.html',
    'neuro_apps/reality_glitch_999.html'
  ];

  // Прямой переход по нажатию на любую строку меню
  document.addEventListener('pointerdown', function(e) {
    const row = e.target.closest('#full-21-injected > div');
    if (!row) return;
    const box = document.getElementById('full-21-injected');
    const idx = [...box.children].indexOf(row);
    if (idx >= 0 && idx < APPS.length) {
      e.preventDefault();
      e.stopImmediatePropagation();
      location.href = APPS[idx];
    }
  }, true);
})();
