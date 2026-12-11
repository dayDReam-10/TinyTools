'use strict';
const escape = value => String(value ?? '').replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
function friendCards(entries, fallback = 'assets/images/avatar.svg') {
    if (!Array.isArray(entries)) throw new Error('siteConfig.friends must be an array');
    return entries.map((entry, index) => {
        if (!entry || typeof entry.name !== 'string' || !entry.name.trim()) throw new Error('Friend ' + index + ': name is required');
        const url = new URL(entry.url);
        if (!['http:', 'https:'].includes(url.protocol) || url.username || url.password) throw new Error('Friend ' + index + ': invalid URL');
        const avatar = entry.avatar || fallback;
        if (!/^assets\/images\/[\w./-]+$/.test(avatar) || avatar.includes('..')) throw new Error('Friend ' + index + ': avatar must be under assets/images/');
        return '<a class="friend-card" style="--entry-delay:' + Math.min(index * 90, 720) + 'ms" href="' + escape(url.href) + '" target="_blank" rel="noopener noreferrer">' +
            '<img class="friend-avatar" src="' + escape(avatar) + '" alt="" width="48" height="48">' +
            '<span class="friend-copy"><span class="friend-name">' + escape(entry.name) + '</span><span class="friend-description">' + escape(entry.description) + '</span></span>' +
            '<span class="friend-domain">' + escape(url.hostname) + '</span></a>';
    }).join('\n');
}
module.exports = { friendCards };
