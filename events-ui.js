// Rendert Event-Karten (Startseite, Events-Seite) und die Event-Detailseite aus events.js
(() => {
  const all = (window.AZAKI_EVENTS || []).slice().sort((a, b) => (a.date + a.start).localeCompare(b.date + b.start));
  const todayStr = new Date().toISOString().slice(0, 10);
  const upcoming = all.filter((e) => !e.date || e.date >= todayStr);
  const past = all.filter((e) => e.date && e.date < todayStr).reverse();

  const esc = (s) => String(s ?? '').replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const d = (e) => (e.date ? new Date(e.date + 'T12:00:00') : null);
  const fmt = (e, opts) => (d(e) ? d(e).toLocaleDateString('de-DE', opts) : 'Termin folgt');
  const time = (e) => [e.start, e.end].filter(Boolean).join(' – ') + (e.start ? ' Uhr' : '');
  const price = (e) => (e.price === 0 ? 'kostenlos' : e.price != null && e.price !== '' ? `${Number(e.price).toLocaleString('de-DE', { minimumFractionDigits: Number(e.price) % 1 ? 2 : 0 })} €` : 'Preis folgt');
  const left = (e) => (e.capacity ? Math.max(0, e.capacity - (e.sold || 0)) : null);

  function status(e) {
    if (e.date && e.date < todayStr) return { key: 'past', label: 'Vergangen' };
    if (e.soldOut || left(e) === 0) return { key: 'soldout', label: 'Ausverkauft' };
    if (!e.ticketUrl) return { key: 'soon', label: 'Tickets bald' };
    const l = left(e);
    if (l != null && l <= 5) return { key: 'few', label: `Noch ${l} ${l === 1 ? 'Platz' : 'Plätze'}` };
    return { key: 'open', label: 'Tickets verfügbar' };
  }

  const icon = {
    cal: '<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><rect x="3.5" y="5" width="17" height="15" rx="3"/><path d="M3.5 10h17M8 3v4M16 3v4"/></svg>',
    clock: '<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round"><circle cx="12" cy="12" r="8.5"/><path d="M12 7.5V12l3 2"/></svg>',
    pin: '<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><path d="M12 21s-6.5-5.6-6.5-11a6.5 6.5 0 0 1 13 0c0 5.4-6.5 11-6.5 11z"/><circle cx="12" cy="10" r="2.3"/></svg>',
    ticket: '<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><path d="M3.5 8.5V6.5a1 1 0 0 1 1-1h15a1 1 0 0 1 1 1v2a2.5 2.5 0 0 0 0 5v4a1 1 0 0 1-1 1h-15a1 1 0 0 1-1-1v-4a2.5 2.5 0 0 0 0-5z"/><path d="M14.5 6v12" stroke-dasharray="1.6 2.4"/></svg>',
    arrow: '<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><path d="M5 12h14M13 6l6 6-6 6"/></svg>',
    check: '<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><path d="M5 12.5l4.5 4.5L19 7.5"/></svg>',
  };

  // Bild oder gestalteter Flyer (e.poster)
  function media(e) {
    if (e.poster) {
      const p = e.poster;
      const [place, city] = (e.location || '').split(' in ');
      const day = d(e) ? `${fmt(e, { weekday: 'short' }).replace('.', '').toUpperCase()}.<br>${d(e).getDate()} ${fmt(e, { month: 'short' }).replace('.', '').toUpperCase()}.<br>${d(e).getFullYear()}${e.start ? `<br>${e.start}${e.end ? '–' + e.end : ''}` : ''}` : '';
      return `<div class="poster" role="img" aria-label="Flyer: ${esc(e.title)}"><div class="poster-paper">
        <span class="poster-brand">azakï’s table</span>
        <span class="poster-title">${esc(e.title)}</span>
        <span class="poster-rule"><i></i><em>${esc(p.vol || '')}</em><i></i></span>
        <span class="poster-mid"><small>${day}</small><span><small class="at">AT</small><b>${esc(place || '')}</b><em>${esc(city || '')}</em></span><small>${day}</small></span>
        ${(p.tagline || []).length ? `<span class="poster-tag">${p.tagline.map(esc).join('<br>')}</span>` : ''}
        <span class="poster-foot">Reserve your place at the table</span>
      </div></div>`;
    }
    return `<img src="${esc(e.image || 'assets/img/linen-hd.jpg')}" alt="" loading="lazy"${e.imagePos ? ` style="object-position:${esc(e.imagePos)}"` : ''}>`;
  }

  function card(e) {
    const s = status(e);
    return `<a class="ev-card" href="event.html?id=${encodeURIComponent(e.id)}">
      <figure class="ev-img">${media(e)}
        <span class="ev-date"><b>${d(e) ? d(e).getDate() : '–'}</b>${d(e) ? fmt(e, { month: 'short' }).replace('.', '') : ''}</span>
        ${e.sample ? '<span class="ev-sample">Beispiel</span>' : ''}
      </figure>
      <div class="ev-body">
        <div class="ev-meta"><span>${esc(e.type || 'Event')}</span><span class="ev-status ${s.key}">${s.label}</span></div>
        <h3>${esc(e.title)}</h3>
        <p class="serif">${esc(e.teaser || '')}</p>
        <div class="ev-foot"><span>${fmt(e, { weekday: 'short', day: 'numeric', month: 'long' })}${e.start ? ' · ' + e.start + ' Uhr' : ''}</span><span class="ev-price">${price(e)}</span></div>
      </div>
    </a>`;
  }

  const empty = `<div class="ev-empty"><p class="serif">Gerade ist kein Event geplant – die nächsten sind schon in Arbeit.</p><button class="btn" data-open-signup>Als Erste:r erfahren</button></div>`;

  // Startseite: die nächsten 3, Events-Seite: alle
  document.querySelectorAll('[data-events]').forEach((el) => {
    const n = Number(el.dataset.events) || Infinity;
    const cur = 'excludeCurrent' in el.dataset ? new URLSearchParams(location.search).get('id') : null;
    const list = upcoming.filter((e) => e.id !== cur).slice(0, n);
    if (cur && !list.length) { el.closest('section').hidden = true; return; }
    el.innerHTML = list.length ? list.map(card).join('') : empty;
    el.classList.toggle('is-empty', !list.length);
  });
  // Pfeile für horizontale Event-Reihen
  document.querySelectorAll('.ev-scroll').forEach((row) => {
    const btns = row.closest('section')?.querySelectorAll('.ev-arrow') || [];
    const update = () => {
      const max = row.scrollWidth - row.clientWidth - 2;
      btns.forEach((b) => { b.disabled = b.dataset.dir === '-1' ? row.scrollLeft <= 2 : row.scrollLeft >= max; });
      btns[0]?.parentElement && (btns[0].parentElement.hidden = max <= 0);
    };
    btns.forEach((b) => b.addEventListener('click', () => {
      const card = row.querySelector('.ev-card');
      const step = card ? card.offsetWidth + parseFloat(getComputedStyle(row).columnGap || 16) : row.clientWidth;
      row.scrollBy({ left: step * Number(b.dataset.dir) });
    }));
    row.addEventListener('scroll', update, { passive: true });
    window.addEventListener('resize', update);
    update();
  });

  document.querySelectorAll('[data-past-events]').forEach((el) => {
    const sec = el.closest('section');
    if (!past.length) { if (sec) sec.hidden = true; return; }
    el.innerHTML = past.map(card).join('');
  });

  // Detailseite
  const detail = document.getElementById('eventDetail');
  if (detail) {
    const id = new URLSearchParams(location.search).get('id');
    const e = all.find((x) => x.id === id);
    if (!e) {
      detail.innerHTML = `<div class="ev-missing"><h1>Event nicht gefunden</h1><p class="serif">Vielleicht ist es schon vorbei oder der Link hat sich geändert.</p><a class="btn" href="events.html">Alle Events ansehen</a></div>`;
      return;
    }
    document.title = `${e.title} – Azakï's Table`;
    const s = status(e);
    const l = left(e);
    let action;
    if (s.key === 'open' || s.key === 'few') {
      action = `<a class="btn btn-dark ticket-btn" href="${esc(e.ticketUrl)}" target="_blank" rel="noopener">${icon.ticket}Ticket kaufen</a>
        <p class="ticket-note">Du wirst zu unserem sicheren Ticketshop weitergeleitet.</p>`;
    } else if (s.key === 'soldout') {
      action = `<button class="btn btn-dark ticket-btn" disabled>Ausverkauft</button>
        <p class="ticket-note">Melde dich zum Newsletter an – wenn Plätze frei werden oder es einen neuen Termin gibt, erfährst du es zuerst.</p>
        <button class="btn" data-open-signup>Benachrichtige mich</button>`;
    } else if (s.key === 'past') {
      action = `<button class="btn btn-dark ticket-btn" disabled>Event vorbei</button><a class="more-link" href="events.html">Kommende Events ${icon.arrow}</a>`;
    } else {
      action = `<button class="btn btn-dark ticket-btn" disabled>Tickets bald verfügbar</button>
        <p class="ticket-note">Der Ticketverkauf startet zuerst für unsere Newsletter-Community.</p>
        <button class="btn" data-open-signup>Benachrichtige mich</button>`;
    }
    detail.innerHTML = `
      <a class="back-link" href="events.html"><svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><path d="M19 12H5M11 6l-6 6 6 6"/></svg>Alle Events</a>
      <div class="evd-grid">
        <div class="evd-main">
          <figure class="evd-img">${media(e)}${e.sample ? '<span class="ev-sample">Beispiel-Event</span>' : ''}</figure>
          <span class="eyebrow">${esc(e.type || 'Event')}</span>
          <h1>${esc(e.title)}</h1>
          ${(e.tags || []).length ? `<p class="evd-tags">${e.tags.map((t) => `<span>${esc(t)}</span>`).join('')}</p>` : ''}
          ${(e.description || []).map((p) => `<p class="serif evd-text">${esc(p)}</p>`).join('')}
          ${(e.includes || []).length ? `<h2 class="evd-sub">Im Ticket enthalten</h2><ul class="evd-incl">${e.includes.map((i) => `<li>${icon.check}${esc(i)}</li>`).join('')}</ul>` : ''}
        </div>
        <aside class="ticket" id="tickets">
          <div class="ticket-price"><b>${price(e)}</b>${e.priceNote ? `<span>${esc(e.priceNote)}</span>` : ''}</div>
          <ul class="ticket-facts">
            <li>${icon.cal}${fmt(e, { weekday: 'long', day: 'numeric', month: 'long', year: 'numeric' })}</li>
            ${e.start ? `<li>${icon.clock}${time(e)}</li>` : ''}
            ${e.location ? `<li>${icon.pin}<span>${esc(e.location)}${e.address ? `<small>${esc(e.address)}</small>` : ''}</span></li>` : ''}
          </ul>
          ${l != null && s.key !== 'past' ? `<div class="ticket-seats"><div class="bar"><i style="width:${Math.min(100, Math.round(((e.sold || 0) / e.capacity) * 100))}%"></i></div><span>${s.key === 'soldout' ? 'Alle Plätze vergeben' : `Noch ${l} von ${e.capacity} Plätzen frei`}</span></div>` : ''}
          <div class="ticket-actions">${action}</div>
        </aside>
      </div>
      ${s.key !== 'past' ? `<div class="ticket-bar"><div><b>${price(e)}</b><span>${fmt(e, { day: 'numeric', month: 'short' })}${e.start ? ' · ' + e.start + ' Uhr' : ''}</span></div>
        ${s.key === 'open' || s.key === 'few' ? `<a class="btn btn-dark" href="${esc(e.ticketUrl)}" target="_blank" rel="noopener">Ticket kaufen</a>` : `<a class="btn btn-dark" href="#tickets">${s.label}</a>`}</div>` : ''}`;
    // Leiste ausblenden, sobald die Ticket-Box sichtbar ist
    const bar = detail.querySelector('.ticket-bar');
    if (bar) new IntersectionObserver(([en]) => bar.classList.toggle('hide', en.isIntersecting)).observe(detail.querySelector('.ticket'));
  }
})();
