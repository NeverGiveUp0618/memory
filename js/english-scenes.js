(function () {
  'use strict';
  const pool = (window.MEMORY_PRACTICE_DATA || []).filter(c => c.track === 'k12' && c.subject === '英语');
  const $ = id => document.getElementById(id);
  const esc = value => String(value || '').replace(/[&<>"']/g, ch => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[ch]));
  const count = kind => pool.filter(c => c.sceneMnemonic && c.sceneMnemonic.kind === kind).length;
  const sound = count('sound-scene'), borrowed = count('borrowed-sound');
  $('summary').innerHTML = `<div class="stat"><b>${pool.length}</b>核心词</div><div class="stat"><b>${sound}</b>情景谐音</div><div class="stat"><b>${borrowed}</b>译名联想</div><div class="stat"><b>${pool.length - sound - borrowed}</b>谐音待打磨</div>`;
  const initialSearch = window.location ? new URLSearchParams(window.location.search).get('q') : '';
  if (initialSearch) { $('search').value = initialSearch; $('kind').value = ''; }
  let audio;
  function fallback(word) {
    if (!('speechSynthesis' in window)) { $('status').textContent = '暂时无法播放发音，请稍后重试。'; return; }
    const utterance = new SpeechSynthesisUtterance(word);
    utterance.lang = 'en-US'; utterance.rate = 0.85;
    window.speechSynthesis.cancel(); window.speechSynthesis.speak(utterance);
  }
  function speak(word) {
    if (audio) { audio.pause(); audio.onerror = null; }
    if ('speechSynthesis' in window) window.speechSynthesis.cancel();
    const player = new Audio(`https://dict.youdao.com/dictvoice?audio=${encodeURIComponent(word)}&type=2`);
    audio = player;
    let usedFallback = false;
    const recover = error => {
      // 切换单词主动暂停旧音频时，旧Promise的拒绝不能抢读旧词。
      if (audio !== player || (error && error.name === 'AbortError')) return;
      if (!usedFallback) { usedFallback = true; fallback(word); }
    };
    player.onerror = recover;
    player.play().catch(recover);
  }
  function render() {
    const phase = $('phase').value, kind = $('kind').value, q = $('search').value.trim().toLowerCase();
    const list = pool.filter(c => (!phase || c.phase === phase) && (!kind || (c.sceneMnemonic ? c.sceneMnemonic.kind : 'pending') === kind) && (!q || [c.front,c.detail,c.sceneMnemonic && c.sceneMnemonic.cue,c.sceneMnemonic && c.sceneMnemonic.scene].join(' ').toLowerCase().includes(q)));
    $('status').textContent = `当前显示 ${list.length} 词 · 构词与词义情景是草稿，不计作情景谐音。`;
    $('cards').innerHTML = list.length ? list.map(c => {
      const m = c.sceneMnemonic;
      return `<article class="card"><div class="top"><span class="word">${esc(c.front)}</span><button class="audio" data-word="${esc(c.front)}" aria-label="朗读 ${esc(c.front)}">听发音</button></div><div class="meta">${esc(c.phase)} · ${esc(c.term || c.grade)}</div><p class="meaning">${esc(String(c.detail).split(' ｜ ')[0])}</p>${m ? `<div class="box"><div class="label">${esc({'sound-scene':'情景谐音','borrowed-sound':'熟悉译名联想','word-parts':'构词情景 · 谐音待打磨','meaning-scene':'词义情景 · 谐音待打磨'}[m.kind] || '词义情景')}</div>${m.cue ? `<div class="cue">${esc(m.cue)}</div>` : ''}<p class="scene">${esc(m.scene)}</p><p class="link">${esc(m.link)}</p></div>${['sound-scene','borrowed-sound'].includes(m.kind) ? '<p class="note">中文只帮联想；单词读音请听标准发音。</p>' : ''}` : '<p class="pending">这条助记尚待编写。</p>'}</article>`;
    }).join('') : '<div class="empty">没有匹配的单词，换个筛选条件试试。</div>';
  }
  ['phase','kind'].forEach(id => $(id).addEventListener('change',render));
  $('search').addEventListener('input',render);
  $('cards').addEventListener('click',e => { const button = e.target.closest('button[data-word]'); if (button) speak(button.dataset.word); });
  render();
})();
