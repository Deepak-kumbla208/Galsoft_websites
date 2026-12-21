// Turns <select data-custom-select> into a styled dropdown that matches the site's form fields.
// The original select stays in the form (hidden) and always holds the chosen value, so submitting works as before.
(function () {
  var counter = 0;

  function closeAll(except) {
    document.querySelectorAll('.gs-select.is-open').forEach(function (wrap) {
      if (wrap !== except && wrap.gsClose) wrap.gsClose();
    });
  }

  function enhance(select) {
    if (select.getAttribute('data-custom-select-ready')) return;
    select.setAttribute('data-custom-select-ready', '1');

    var id = 'gs-select-' + (++counter);
    var placeholder = select.options.length && select.options[0].value === '' ? select.options[0].text : '';
    var options = Array.prototype.filter.call(select.options, function (o) { return o.value !== ''; });

    var wrap = document.createElement('div');
    wrap.className = 'gs-select';
    select.parentNode.insertBefore(wrap, select);
    wrap.appendChild(select);
    select.classList.add('gs-select-native');
    select.setAttribute('tabindex', '-1');
    select.setAttribute('aria-hidden', 'true');

    var trigger = document.createElement('button');
    trigger.type = 'button';
    trigger.className = 'gs-select-trigger';
    trigger.setAttribute('role', 'combobox');
    trigger.setAttribute('aria-haspopup', 'listbox');
    trigger.setAttribute('aria-expanded', 'false');
    trigger.setAttribute('aria-controls', id);
    trigger.innerHTML = '<span class="gs-select-value"></span><i class="bi bi-chevron-down gs-select-chevron" aria-hidden="true"></i>';
    var valueEl = trigger.firstChild;

    var menu = document.createElement('ul');
    menu.className = 'gs-select-menu';
    menu.id = id;
    menu.setAttribute('role', 'listbox');
    if (placeholder) menu.setAttribute('aria-label', placeholder);

    var items = options.map(function (o, i) {
      var li = document.createElement('li');
      li.className = 'gs-select-option';
      li.id = id + '-opt-' + i;
      li.setAttribute('role', 'option');
      li.setAttribute('data-value', o.value);
      var text = document.createElement('span');
      text.textContent = o.text;
      li.appendChild(text);
      li.insertAdjacentHTML('beforeend', '<i class="bi bi-check2 gs-select-check" aria-hidden="true"></i>');
      menu.appendChild(li);
      return li;
    });

    wrap.appendChild(trigger);
    wrap.appendChild(menu);

    var active = -1;

    function isOpen() { return wrap.classList.contains('is-open'); }

    function sync() {
      var chosen = null;
      options.forEach(function (o) { if (o.value === select.value) chosen = o; });
      valueEl.textContent = chosen ? chosen.text : placeholder;
      wrap.classList.toggle('has-value', !!chosen);
      items.forEach(function (li) {
        li.setAttribute('aria-selected', li.getAttribute('data-value') === select.value ? 'true' : 'false');
      });
      trigger.setAttribute('aria-label', placeholder + (chosen ? ': ' + chosen.text : ''));
    }

    function setActive(i) {
      active = i;
      items.forEach(function (li, j) { li.classList.toggle('is-active', j === i); });
      if (i >= 0) {
        trigger.setAttribute('aria-activedescendant', items[i].id);
        if (items[i].scrollIntoView) items[i].scrollIntoView({ block: 'nearest' });
      } else {
        trigger.removeAttribute('aria-activedescendant');
      }
    }

    function open() {
      if (isOpen()) return;
      closeAll(wrap);
      wrap.classList.add('is-open');
      trigger.setAttribute('aria-expanded', 'true');
      var current = -1;
      items.forEach(function (li, j) { if (li.getAttribute('data-value') === select.value) current = j; });
      setActive(current >= 0 ? current : 0);
    }

    function close() {
      wrap.classList.remove('is-open');
      trigger.setAttribute('aria-expanded', 'false');
      setActive(-1);
    }
    wrap.gsClose = close;

    function choose(i) {
      var value = items[i].getAttribute('data-value');
      if (select.value !== value) {
        select.value = value;
        select.dispatchEvent(new Event('change', { bubbles: true }));
      }
      sync();
      close();
      trigger.focus();
    }

    trigger.addEventListener('click', function () { isOpen() ? close() : open(); });

    trigger.addEventListener('keydown', function (e) {
      var key = e.key;
      if (key === 'ArrowDown' || key === 'ArrowUp') {
        e.preventDefault();
        if (!isOpen()) { open(); return; }
        var step = key === 'ArrowDown' ? 1 : -1;
        setActive((active + step + items.length) % items.length);
      } else if ((key === 'Home' || key === 'End') && isOpen()) {
        e.preventDefault();
        setActive(key === 'Home' ? 0 : items.length - 1);
      } else if (key === 'Enter' || key === ' ') {
        e.preventDefault();
        if (isOpen() && active >= 0) choose(active); else open();
      } else if (key === 'Escape' && isOpen()) {
        e.preventDefault();
        close();
      } else if (key === 'Tab' && isOpen()) {
        close();
      } else if (key.length === 1 && /\S/.test(key)) {
        var letter = key.toLowerCase();
        for (var n = 1; n <= items.length; n++) {
          var j = (Math.max(active, -1) + n) % items.length;
          if (items[j].textContent.trim().toLowerCase().indexOf(letter) === 0) {
            if (!isOpen()) open();
            setActive(j);
            break;
          }
        }
      }
    });

    menu.addEventListener('mousedown', function (e) { e.preventDefault(); }); // keep focus on the trigger
    menu.addEventListener('click', function (e) {
      var li = e.target.closest('.gs-select-option');
      if (li) choose(items.indexOf(li));
    });
    menu.addEventListener('mousemove', function (e) {
      var li = e.target.closest('.gs-select-option');
      if (li && items.indexOf(li) !== active) setActive(items.indexOf(li));
    });

    select.addEventListener('change', sync);
    if (select.form) select.form.addEventListener('reset', function () { setTimeout(sync, 0); });
    sync();
  }

  document.addEventListener('click', function (e) {
    if (!e.target.closest || !e.target.closest('.gs-select')) closeAll(null);
  });

  function init() {
    document.querySelectorAll('select[data-custom-select]').forEach(enhance);
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init); else init();
})();
