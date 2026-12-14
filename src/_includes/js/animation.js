let animation = function () {
  const animStages = [
    document.getElementById('stage-0'),
    document.getElementById('stage-1'),
    document.getElementById('stage-2'),
  ];
  let currentStage = 0;
  let animTimer = null;

  function setStage(index) {
    currentStage = index;
    animStages.forEach((el, i) => {
      el.classList.toggle('active', i === index);
    });
  }

  function startAnimLoop() {
    if (animTimer) {
      clearInterval(animTimer);
    }
    const reduced =
      window.matchMedia &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduced) {
      return;
    }
    animTimer = setInterval(() => {
      setStage((currentStage + 1) % animStages.length);
    }, 2600);
  }

  return {
    start: function () {
      startAnimLoop();
    },
  };
}();

animation.start();
