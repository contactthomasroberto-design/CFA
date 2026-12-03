// Minimal markdown renderer: ## headings, paragraphs, - / 1. lists, **bold**, *italic*,
// `code`, > callouts, | tables |, $math$ and $$display math$$ (rendered by KaTeX).
(function () {
  const esc = s => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
  function inline(s) {
    // protect math
    const math = [];
    s = s.replace(/\\\$/g, '\u0001');
    s = s.replace(/\$\$([\s\S]+?)\$\$/g, (_, m) => { math.push([m, true]); return '\u0000' + (math.length - 1) + '\u0000'; });
    s = s.replace(/\$([^$\n]+?)\$/g, (_, m) => { math.push([m, false]); return '\u0000' + (math.length - 1) + '\u0000'; });
    s = esc(s)
      .replace(/\*\*(.+?)\*\*/g, '<strong>$1</strong>')
      .replace(/(^|[^*])\*(?!\s)(.+?)\*/g, '$1<em>$2</em>')
      .replace(/`(.+?)`/g, '<code>$1</code>');
    return s.replace(/\u0000(\d+)\u0000/g, (_, i) => renderMath(math[+i][0], math[+i][1])).replace(/\u0001/g, '$');
  }
  function renderMath(tex, display) {
    if (window.katex) {
      try { return katex.renderToString(tex, { displayMode: display, throwOnError: false }); } catch (e) { }
    }
    return display ? '<div class="math">' + esc(tex) + '</div>' : '<span class="math">' + esc(tex) + '</span>';
  }
  function md(src) {
    if (!src) return '';
    const lines = src.replace(/\r/g, '').split('\n');
    let out = [], i = 0;
    while (i < lines.length) {
      let l = lines[i];
      if (!l.trim()) { i++; continue; }
      if (/^\$\$/.test(l.trim())) {
        let buf = [l.trim().replace(/^\$\$/, '')];
        if (!/\$\$$/.test(l.trim()) || l.trim() === '$$') {
          i++;
          while (i < lines.length && !/\$\$\s*$/.test(lines[i])) buf.push(lines[i++]);
          if (i < lines.length) buf.push(lines[i].replace(/\$\$\s*$/, ''));
        } else buf = [l.trim().slice(2, -2)];
        out.push('<div class="mblock">' + renderMath(buf.join('\n'), true) + '</div>');
        i++; continue;
      }
      let h = l.match(/^(#{2,4})\s+(.*)/);
      if (h) { const n = h[1].length; out.push(`<h${n}>${inline(h[2])}</h${n}>`); i++; continue; }
      if (/^\s*[-•]\s+/.test(l)) {
        out.push('<ul>');
        while (i < lines.length && /^\s*[-•]\s+/.test(lines[i])) {
          const sub = /^\s{2,}/.test(lines[i]);
          out.push(`<li${sub ? ' class="sub"' : ''}>` + inline(lines[i].replace(/^\s*[-•]\s+/, '')) + '</li>'); i++;
        }
        out.push('</ul>'); continue;
      }
      if (/^\s*\d+[.)]\s+/.test(l)) {
        out.push('<ol>');
        while (i < lines.length && /^\s*\d+[.)]\s+/.test(lines[i])) { out.push('<li>' + inline(lines[i].replace(/^\s*\d+[.)]\s+/, '')) + '</li>'); i++; }
        out.push('</ol>'); continue;
      }
      if (/^>\s?/.test(l)) {
        let buf = [];
        while (i < lines.length && /^>\s?/.test(lines[i])) buf.push(lines[i++].replace(/^>\s?/, ''));
        out.push('<div class="callout">' + inline(buf.join(' ')) + '</div>'); continue;
      }
      if (/^\|/.test(l)) {
        let rows = [];
        while (i < lines.length && /^\|/.test(lines[i])) rows.push(lines[i++]);
        rows = rows.filter(r => !/^\|[\s:|-]+\|$/.test(r));
        const cells = r => r.replace(/^\||\|$/g, '').split('|').map(c => c.trim());
        let t = '<div class="tbl"><table><thead><tr>' + cells(rows[0]).map(c => '<th>' + inline(c) + '</th>').join('') + '</tr></thead><tbody>';
        rows.slice(1).forEach(r => t += '<tr>' + cells(r).map(c => '<td>' + inline(c) + '</td>').join('') + '</tr>');
        out.push(t + '</tbody></table></div>'); continue;
      }
      let buf = [];
      while (i < lines.length && lines[i].trim() && !/^(#{2,4}\s|\s*[-•]\s|\s*\d+[.)]\s|>|\||\$\$)/.test(lines[i])) buf.push(lines[i++]);
      out.push('<p>' + inline(buf.join(' ')) + '</p>');
    }
    return out.join('\n');
  }
  window.MD = { md, inline };
})();
