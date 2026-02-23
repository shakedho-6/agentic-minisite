/* Diagram: hover persona to highlight connected agents */
(function () {
  var personaButtons = document.querySelectorAll('.agent-network__personas .persona-circle[data-persona]');
  var agentNodes = document.querySelectorAll('.agent-network__diagram .agent-node');
  var diagram = document.getElementById('agent-network-diagram');
  if (!personaButtons.length || !agentNodes.length || !diagram) return;

  var personaToAgents = {
    'Account Manager': ['execution'],
    'Account Executive': ['outreach', 'sdr', 'execution'],
    'Sales Manager': ['sdr', 'risk'],
    'RevOps': ['prospecting', 'risk', 'execution'],
    'Marketer': ['prospecting', 'outreach'],
    'CRO': ['risk']
  };

  function highlightAgents(persona) {
    diagram.classList.add('is-persona-hovered');
    diagram.setAttribute('data-hovered-persona', persona);
    var agents = personaToAgents[persona] || [];
    agentNodes.forEach(function (node) {
      var agent = node.getAttribute('data-agent');
      node.classList.toggle('is-highlighted', agents.indexOf(agent) !== -1);
    });
  }

  function clearHighlights() {
    diagram.classList.remove('is-persona-hovered');
    diagram.removeAttribute('data-hovered-persona');
    agentNodes.forEach(function (node) {
      node.classList.remove('is-highlighted');
    });
  }

  personaButtons.forEach(function (btn) {
    btn.addEventListener('mouseenter', function () {
      highlightAgents(btn.getAttribute('data-persona'));
    });
    btn.addEventListener('focus', function () {
      highlightAgents(btn.getAttribute('data-persona'));
    });
  });

  diagram.addEventListener('mouseleave', clearHighlights);
})();

(function () {
  var wrap = document.getElementById('agent-cards-wrap');
  var container = document.getElementById('agent-cards-container');
  var personasEl = document.querySelector('.agent-network__personas');
  var personaButtons = document.querySelectorAll('.persona-circle[data-persona]');
  if (!wrap || !container || !personaButtons.length) return;

  var cards = Array.from(container.querySelectorAll('.agent-card'));
  var lastPersona = null;

  function getPersonas(card) {
    var raw = (card.getAttribute('data-personas') || '').trim();
    return raw ? raw.split(/\s*,\s*/).map(function (p) { return p.trim(); }) : [];
  }

  function personaMatchesCard(persona, card) {
    var cardPersonas = getPersonas(card);
    if (persona === 'CRO') return cardPersonas.indexOf('Sales Leader') !== -1;
    return cardPersonas.indexOf(persona) !== -1;
  }

  function showAgentsForPersona(persona) {
    lastPersona = persona;
    wrap.classList.add('is-active');
    cards.forEach(function (card) {
      card.classList.toggle('is-hidden', !personaMatchesCard(persona, card));
    });
  }

  function hideAgents() {
    lastPersona = null;
    wrap.classList.remove('is-active');
    cards.forEach(function (card) {
      card.classList.add('is-hidden');
    });
  }

  personaButtons.forEach(function (btn) {
    var persona = btn.getAttribute('data-persona');
    btn.addEventListener('mouseenter', function () {
      showAgentsForPersona(persona);
    });
    btn.addEventListener('focus', function () {
      showAgentsForPersona(persona);
    });
  });

  wrap.addEventListener('mouseenter', function () {
    if (lastPersona) showAgentsForPersona(lastPersona);
  });

  var leaveTimer = null;
  function checkLeave() {
    leaveTimer = window.setTimeout(function () {
      leaveTimer = null;
      var hovered = document.querySelector('.persona-circle:hover');
      var wrapHovered = wrap && (wrap.matches(':hover') || wrap.querySelector(':hover'));
      if (!hovered && !wrapHovered) hideAgents();
    }, 80);
  }

  function cancelLeave() {
    if (leaveTimer) {
      window.clearTimeout(leaveTimer);
      leaveTimer = null;
    }
  }

  if (personasEl) {
    personasEl.addEventListener('mouseleave', checkLeave);
    personasEl.addEventListener('mouseenter', cancelLeave);
  }
  wrap.addEventListener('mouseleave', checkLeave);
  wrap.addEventListener('mouseenter', cancelLeave);
})();
