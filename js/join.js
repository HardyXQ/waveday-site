// An invitation to a group: /join/#<leader's id>/<group id>?n=<name of the group>, with &a=1 when the group takes everybody at once. A link to a channel: /channel/#<channel id>?n=<title>
// (the page says data-link="channel"). What stands after «#» never reaches the server.
// The same checks as in the app (js-app/src/chat/groupInvite.js): a link from outside is not trusted.
(function () {
  var CHANNEL = document.body.getAttribute('data-link') === 'channel';
  var UID = /^[A-Za-z0-9_]{3,32}$/;
  var GROUP_ID = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;
  var MAX_NAME = 64;
  var MAX_LINK = 2048;
  // Control characters, line breaks and the marks that turn the direction of a text.
  var UNSAFE = /[\u0000-\u001f\u007f-\u009f\u061c\u200e\u200f\u2028-\u202e\u2066-\u2069\ufeff]/g;

  function decoded(part) {
    try { return decodeURIComponent(part || ''); } catch (e) { return ''; }
  }
  function cleanName(name) {
    return Array.from(name.replace(UNSAFE, '').trim()).slice(0, MAX_NAME).join('').trim();
  }
  function parse(url) {
    var start = url.indexOf('#');
    if (start < 0 || url.length > MAX_LINK) return null;
    var parts = url.slice(start + 1).split('?');
    var path = parts[0].split('/').map(decoded);
    if (CHANNEL ? path.length !== 1 || !GROUP_ID.test(path[0]) : path.length !== 2 || !UID.test(path[0]) || !GROUP_ID.test(path[1])) return null;
    var name = /(?:^|&)n=([^&]*)/.exec(parts[1] || '');
    return { app: CHANNEL ? 'waveday://channel/' + path[0].toLowerCase() : 'waveday://join/' + path[0] + '/' + path[1].toLowerCase(), name: name ? cleanName(decoded(name[1])) : '', atOnce: !CHANNEL && /(?:^|&)a=1(?:&|$)/.test(parts[1] || '') };
  }

  function show() {
    var invite = parse(location.href);
    document.getElementById('invite').hidden = !invite;
    document.getElementById('broken').hidden = !!invite;
    if (!invite) return;
    [].forEach.call(document.querySelectorAll('[data-group]'), function (n) {
      n.textContent = invite.name ? n.getAttribute('data-group').replace('{name}', function () { return invite.name; }) : '';
    });
    var link = invite.app + '?n=' + encodeURIComponent(invite.name) + (invite.atOnce ? '&a=1' : '');
    [].forEach.call(document.querySelectorAll('[data-open]'), function (a) { a.setAttribute('href', link); });
  }
  window.addEventListener('hashchange', show);
  show();
})();
