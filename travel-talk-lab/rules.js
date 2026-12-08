(() => {
  const locales = window.travelTalkLocales;
  if (!locales) return;

  function promptAt({ destination, phase, index }) {
    return locales[destination]?.[phase]?.[index];
  }

  function apply(state, { id }) {
    if (id === 'wait') return;
    if (id.startsWith('destination:')) {
      state.destination = id.slice(12);
      state.phase = 'pre';
      return;
    }
    if (id.startsWith('option:')) {
      state.choice = Number(id.slice(7));
      if (state.phase === 'practice') state.attempts += 1;
      return;
    }
    if (id === 'retry') {
      state.choice = null;
      return;
    }
    if (id === 'next') {
      if (state.phase !== 'practice') state.answers[state.phase].push(state.choice);
      state.choice = null;
      state.index += 1;
      if (state.index >= locales[state.destination][state.phase].length) {
        state.phase = { pre: 'practice', practice: 'post', post: 'result' }[state.phase];
        state.index = 0;
      }
    }
  }

  const definition = {
    init: () => ({ phase: 'welcome', destination: null, index: 0, choice: null, answers: { pre: [], post: [] }, attempts: 0 }),
    actions(state) {
      const { phase, choice } = state;
      let ids;
      if (phase === 'welcome') ids = Object.keys(locales).map((id) => 'destination:' + id);
      else if (phase === 'practice' && choice !== null) ids = [choice === promptAt(state).correct ? 'next' : 'retry'];
      else if (promptAt(state)) {
        ids = promptAt(state).options.map((_, i) => 'option:' + i);
        if (choice !== null) ids.push('next');
      } else ids = [];
      return [...ids.map((id) => ({ id })), { id: 'wait', idle: true }];
    },
    apply,
    status: ({ phase }) => phase === 'result' ? 'won' : 'playing',
    progress(state) {
      if (state.phase === 'welcome') return 0;
      if (state.phase === 'result') return 1;
      return (({ pre: 0, practice: 3, post: 12 }[state.phase]) + state.index) / 15;
    },
  };

  window.travelTalkGame = { definition, promptAt };
})();
