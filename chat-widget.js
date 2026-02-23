(function () {
  var widget = document.getElementById('chat-widget');
  var trigger = document.getElementById('chat-widget-trigger');
  var panel = document.getElementById('chat-widget-panel');
  var closeBtn = document.getElementById('chat-widget-close');
  var messagesEl = document.getElementById('chat-widget-messages');
  var inputEl = document.getElementById('chat-widget-input');
  var sendBtn = document.getElementById('chat-widget-send');

  if (!widget || !trigger || !panel) return;

  function openChat() {
    widget.classList.add('is-open');
    widget.setAttribute('aria-expanded', 'true');
    inputEl.focus();
  }

  function closeChat() {
    widget.classList.remove('is-open');
    widget.setAttribute('aria-expanded', 'false');
  }

  function addMessage(text, isUser) {
    var placeholder = messagesEl.querySelector('.chat-widget__placeholder');
    if (placeholder) placeholder.remove();
    var p = document.createElement('p');
    p.className = 'chat-widget__message' + (isUser ? ' chat-widget__message--user' : '');
    p.textContent = text;
    messagesEl.appendChild(p);
    messagesEl.scrollTop = messagesEl.scrollHeight;
  }

  function sendMessage() {
    var text = (inputEl.value || '').trim();
    if (!text) return;
    addMessage(text, true);
    inputEl.value = '';
    addMessage('Thanks for your message. This is a demo — connect to your agent backend to get real replies.', false);
  }

  trigger.addEventListener('click', openChat);
  closeBtn.addEventListener('click', closeChat);
  sendBtn.addEventListener('click', sendMessage);
  inputEl.addEventListener('keydown', function (e) {
    if (e.key === 'Enter') {
      e.preventDefault();
      sendMessage();
    }
  });
})();
