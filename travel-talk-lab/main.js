(() => {
  const root = document.getElementById('game');
  const stage = document.getElementById('stage');
  const locales = window.travelTalkLocales;
  if (!locales || !window.travelTalkGame) {
    stage.innerHTML = '<h2 id="stage-title">Travel Talk Lab files are incomplete</h2><p>Extract the whole folder and open index.html again.</p>';
    return;
  }

  const { definition, promptAt } = window.travelTalkGame;
  const game = window.GAKernel(definition);
  const scenes = { flight: 'In flight', hotel: 'Hotel check-in', restaurant: 'Restaurant order' };
  const languages = { kr: 'Korean', jp: 'Japanese', cn: 'Mandarin Chinese' };
  const checks = { pre: 'Before practice', practice: 'Role-play practice', post: 'After practice' };

  function esc(value) {
    return String(value ?? '').replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c]);
  }

  function button(action, label, secondary) {
    return '<button type="button" data-ga-action="' + esc(action) + '"' + (secondary ? ' class="secondary"' : '') + '>' + esc(label) + '</button>';
  }

  function itinerary(scene) {
    return '<ul class="scene-tabs" aria-label="Travel situations">' + Object.entries(scenes).map(([id, name]) =>
      '<li' + (id === scene ? ' aria-current="step"' : '') + '>' + name + '</li>'
    ).join('') + '</ul>';
  }

  function speaker(locale, question, destination) {
    const { scene, prompt } = question;
    const character = locale.characters[scene];
    const initials = character.name.trim().split(/\s+/).slice(0, 2).map((part) => Array.from(part)[0]).join('');
    return '<div class="speaker" data-scene="' + esc(scene) + '"><div class="portrait" data-country="' +
      esc(destination) + '" data-role="' + esc(scene) + '" aria-hidden="true"><span>' + esc(initials) +
      '</span></div><div><p>' + esc(character.name) + ' · ' + esc(character.role) + '</p><p class="utterance" lang="' +
      esc(locale.lang) + '">' + esc(prompt) + '</p></div></div>';
  }

  function practiceFeedback(locale, question, choice) {
    if (choice === null) return '';
    const option = question.options[choice];
    const right = choice === question.correct;
    return '<aside class="feedback" data-correct="' + right + '" id="option-feedback" tabindex="-1" aria-label="Practice feedback">' +
      '<strong>' + (right ? 'Correct' : 'Try again') + '</strong>' +
      '<p>' + esc(option.meaning) + '</p><p>' + esc(option.feedback) + '</p>' +
      (right && question.tip ? '<p class="small">' + esc(question.tip) + '</p>' : '') + '</aside>';
  }

  function options(locale, question, state) {
    const graded = state.phase === 'practice' && state.choice !== null;
    return '<div class="options" role="group" aria-label="Choose your response">' + question.options.map((option, i) => {
      const chosen = state.choice === i;
      const resultClass = graded && chosen ? (i === question.correct ? ' result-right' : ' result-wrong') : '';
      return '<button type="button" class="option' + resultClass + '" data-option="' + i +
        '" data-ga-action="option:' + i + '" aria-pressed="' + chosen + '"' + (graded ? ' aria-disabled="true"' : '') + '>' +
        '<i aria-hidden="true">' + String.fromCharCode(65 + i) + '</i><span lang="' + esc(locale.lang) + '">' +
        esc(option.text) + '</span></button>';
    }).join('') + '</div>';
  }

  function answerControls(state, question, locale) {
    if (state.choice === null) return '';
    const preOrPost = state.phase !== 'practice';
    const canAdvance = preOrPost || state.choice === question.correct;
    const isLast = state.index + 1 === locale[state.phase].length;
    const actionLabel = isLast ? { pre: 'Start practice', practice: 'Start post-check', post: 'See results' }[state.phase] : 'Next question';
    return '<div class="actions">' +
      (canAdvance ? button('next', actionLabel) : button('retry', 'Try another answer')) + '</div>';
  }

  function checkScore(questions, given) {
    return questions.reduce((acc, question, index) => acc + Number(given[index] === question.correct), 0);
  }

  function results(state, locale) {
    const scores = ['pre', 'post'].map((phase) => '<div><dt>' + (phase === 'pre' ? 'Pre-check' : 'Post-check') +
      '</dt><dd data-score="' + phase + '">' + checkScore(locale[phase], state.answers[phase]) +
      ' / ' + locale[phase].length + '</dd></div>').join('');
    const explanations = ['post', 'pre'].map((phase) => {
      const rows = locale[phase].map((question, index) => {
        const correct = question.options[question.correct];
        const choice = state.answers[phase][index];
        const chosen = question.options[choice];
        const wasRight = choice === question.correct;
        const phrase = (option) => '<span lang="' + esc(locale.lang) + '">' + esc(option.text) + '</span><br>' + esc(option.meaning);
        const correction = wasRight ? '' : '<p class="small">' + esc(chosen.feedback) +
          '</p><p><strong>Better response</strong><br>' + phrase(correct) + '</p>';
        return '<div data-review-row><dt>' + scenes[question.scene] + ' · ' + (wasRight ? 'Correct' : 'Review') +
          '</dt><dd><p>' + esc(question.goal) + '</p><p><strong>Your answer</strong><br>' + phrase(chosen) +
          '</p>' + correction + '<p class="small">' + esc(correct.feedback) +
          (question.tip ? '<br>' + esc(question.tip) : '') + '</p></dd></div>';
      }).join('');
      return '<details data-review-phase="' + phase + '"' + (phase === 'post' ? ' open' : '') +
        '><summary>' + (phase === 'post' ? 'Review the post-check' : 'Review the pre-check') +
        '</summary><dl class="feedback-log">' + rows + '</dl></details>';
    }).join('');
    return '<p class="meta">' + esc(locale.name) + '</p><h2 id="stage-title" tabindex="-1">Review your trip</h2>' +
      '<dl class="scores">' + scores + '</dl>' +
      '<p>Compare how you handled three fresh situations after practice. Here are the responses to take with you.</p>' +
      '<div class="reviews">' + explanations + '</div><div class="actions">' +
      '<button type="button" data-ga-restart data-ga-ui="restart">Replay this destination</button>' +
      button('destinations', 'Choose another destination', true) + '</div>';
  }

  function render() {
    const state = game.S;
    stage.dataset.stage = state.phase;
    root.classList.toggle('active', state.phase !== 'welcome');
    if (state.phase === 'welcome') {
      stage.innerHTML = '<h2 id="stage-title" tabindex="-1">Pick a destination</h2>' +
        '<p>Take a three-question check, practise nine conversations, then try three new situations.</p>' +
        '<div class="destination-list">' + Object.entries(locales).map(([id, locale]) =>
          '<button type="button" class="destination" data-destination="' + esc(id) + '" data-ga-action="destination:' +
          esc(id) + '"><i>' + esc(id.toUpperCase()) + '</i><strong>' + esc(locale.name) + '</strong><span>' +
          esc(languages[id] || locale.lang) + '</span></button>').join('') + '</div>';
      return;
    }
    const locale = locales[state.destination];
    if (state.phase === 'result') {
      stage.innerHTML = results(state, locale);
      return;
    }

    const question = promptAt(state);
    stage.innerHTML = '<article data-question-id="' + esc(question.id) + '">' +
      '<div class="meta"><strong>' + esc(locale.name) + '</strong><span>' + checks[state.phase] + ' · ' +
      (state.index + 1) + ' / ' + locale[state.phase].length + '</span></div>' +
      itinerary(question.scene) + '<h2 id="stage-title" tabindex="-1">' + esc(question.goal) + '</h2>' +
      speaker(locale, question, state.destination) +
      '<p class="small">What would you say?</p>' + options(locale, question, state) +
      (state.phase === 'practice' ? practiceFeedback(locale, question, state.choice) : '') +
      answerControls(state, question, locale) + '</article>';
  }

  stage.addEventListener('click', (event) => {
    const selected = event.target.closest('button');
    if (!selected || selected.getAttribute('aria-disabled') === 'true') return;
    const action = selected.dataset.gaAction;
    if (selected.hasAttribute('data-ga-restart')) {
      const destination = game.S.destination;
      game.api.reset(1);
      game.api.step('destination:' + destination);
    } else if (action === 'destinations') game.api.reset(1);
    else if (action) game.api.step(action);

    if (action?.startsWith('option:')) {
      const element = stage.querySelector('#option-feedback') || stage.querySelector('[data-option="' + selected.dataset.option + '"]');
      element?.focus();
    } else if (action === 'retry') stage.querySelector('[data-option]')?.focus();
    else document.getElementById('stage-title')?.focus();
  });
  game.on(render);
  game.api.reset(1);
  window.__GA__ = game.api;
})();
