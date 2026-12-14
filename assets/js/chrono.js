/* La Ruche · révision chronométrée (Espace prof › Présenter) : un sujet d’entraînement projeté qui défile tout seul, question après question, selon le temps choisi pour chacune */
(function(){
  "use strict";
  var AX = window.AX; if(!AX || !AX.h) return;
  var esc = AX.esc || function(s){ return String(s).replace(/[&<>"']/g, function(c){ return "&#" + c.charCodeAt(0) + ";"; }); };
  var CLE = "ruche.chrono.v1";
  function lire(){ try{ return JSON.parse(localStorage.getItem(CLE) || "{}") || {}; }catch(e){ return {}; } }
  function ecrire(o){ try{ localStorage.setItem(CLE, JSON.stringify(o)); }catch(e){} }
  function nf(x){ return String(Math.round(x * 100) / 100).replace(".", ","); }
  function mmss(ms){ var s = Math.max(0, Math.ceil(ms / 1000)); return Math.floor(s / 60) + ":" + ("0" + s % 60).slice(-2); }
  function demi(x){ return Math.max(0.5, Math.round(x * 2) / 2); }
  function num(t){ var m = String(t || "").replace(",", ".").match(/[\d.]+/); return m ? parseFloat(m[0]) : 0; }

  /* ---------- styles (une seule fois) ---------- */
  var CSS = '' +
    /* « Exercice en direct » et « Question flash » : le panneau est clair, ses boutons doivent l'être aussi, même quand l'ordinateur est en mode sombre */
    '.present .live{--bg:#f4fbfb;--surface:#fff;--surface-2:#f0f7f8;--ligne:#d5e7ea;--texte:#10303f;--texte-2:#4a6672;--ecume:#eaf8f8;--lagon-3:#bdebee;--c-clair:#e2f5f6;color-scheme:light;color:#10303f}' +
    '.present .live .pick button:not([aria-pressed="true"]),.present .live .choices button:not(.good),.present .live .btn.ghost{background:#fff;color:#10303f;border-color:#c5d9de}' +
    '.present .live .q-skill{color:#0e7c86}' +
    '.present .live .sol{color:#10303f}' +
    '.ch-top-prof{display:grid;grid-template-columns:repeat(auto-fit,minmax(min(100%,230px),1fr));gap:12px;margin:14px 0 6px}' +
    '.ch-top-prof .grosbtn{display:flex;flex-direction:column;align-items:flex-start;gap:4px;min-width:0;padding:18px 20px;border-radius:18px;border:2px solid var(--ligne);background:var(--surface);color:var(--texte);font:inherit;text-align:left;cursor:pointer}' +
    '.ch-top-prof .grosbtn b{font-family:var(--titre);font-size:1.3rem;line-height:1.15}' +
    '.ch-top-prof .grosbtn span{font-size:.9rem;color:var(--texte-2);overflow-wrap:anywhere}' +
    '.ch-top-prof .grosbtn.principal{background:var(--lagon,#0e7c86);border-color:var(--lagon,#0e7c86);color:#fff}' +
    '.ch-top-prof .grosbtn.principal span{color:#e3fbfb}' +
    '.ch-top-prof .grosbtn:hover:not([disabled]){border-color:var(--lagon,#0e7c86)}' +
    '.ch-top-prof .grosbtn[disabled]{opacity:.55;cursor:default}' +
    '.ch-outils{opacity:.92}' +
    'details.ch-autres{margin-top:8px}' +
    'details.ch-autres>summary{cursor:pointer;font-weight:700;padding:8px 0;color:var(--texte-2)}' +
    '.chrono-set table{width:100%;border-collapse:collapse;font-size:.92rem}' +
    '.chrono-set td,.chrono-set th{padding:5px 6px;border-bottom:1px solid var(--ligne,#ddd);text-align:left;vertical-align:middle}' +
    '.chrono-set tr.ex td{background:var(--fond-2,#f3f6f8);font-weight:800}' +
    '.chrono-set .qt{color:var(--texte-2,#555);overflow:hidden;text-overflow:ellipsis;white-space:nowrap;max-width:360px}' +
    '.chrono-set input[type=number]{width:72px;padding:6px 8px;border-radius:10px;border:1px solid var(--ligne,#ccc);font:inherit;text-align:right}' +
    '.chrono-set .opts{display:flex;flex-wrap:wrap;gap:10px 18px;margin:12px 0}' +
    '.chrono-set .opts label{display:flex;gap:6px;align-items:center}' +
    '.chrono-set select{padding:6px 8px;border-radius:10px;border:1px solid var(--ligne,#ccc);font:inherit}' +
    '.chrono-set .tot{font-weight:800}' +
    '.chrono-set .scroll{max-height:46vh;overflow:auto;border:1px solid var(--ligne,#ddd);border-radius:12px}' +
    '.present.chrono .ch-top{display:flex;align-items:center;gap:12px;padding:8px 14px;background:#0F2733}' +
    '.present.chrono .ch-ex{font-family:var(--titre);font-weight:800;font-size:clamp(15px,1.9vw,28px);flex:1 1 auto;min-width:0;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}' +
    '.present.chrono .ch-ex small{font-weight:600;opacity:.75}' +
    '.present.chrono .ch-clock{font-variant-numeric:tabular-nums;font-weight:800;font-size:clamp(30px,4.6vw,66px);line-height:1;padding:4px 14px;border-radius:14px;background:#1B3A49;flex:none;transition:background .3s}' +
    '.present.chrono .ch-clock.vite{background:#C0392B}' +
    '.present.chrono .ch-clock.pause{opacity:.55}' +
    '.present.chrono .ch-tot{font-size:clamp(12px,1.2vw,17px);opacity:.85;text-align:right;white-space:nowrap;flex:none;line-height:1.35}' +
    '.present.chrono .ch-btns{display:flex;gap:6px;flex:none}' +
    '.present.chrono .ch-btns button{background:#1B3A49;color:#fff;border:1px solid #2C5466;border-radius:10px;padding:8px 11px;font-weight:700;font-size:15px;cursor:pointer}' +
    '.present.chrono .ch-btns button:hover{background:#25506A}' +
    '.present.chrono .ch-prog{display:flex;gap:3px;padding:0 14px 8px;background:#0F2733}' +
    '.present.chrono .ch-prog i{display:block;height:8px;border-radius:4px;background:#2C5466;position:relative;overflow:hidden;min-width:4px}' +
    '.present.chrono .ch-prog i.nx{margin-left:7px}' +
    '.present.chrono .ch-prog i b{position:absolute;left:0;top:0;bottom:0;width:0;background:var(--or,#FFC145)}' +
    '.present.chrono .ch-main{flex:1;overflow:hidden;position:relative;background:#0A1A22}' +
    '.present.chrono .ch-page{background:#fff;color:#1f1f1f;width:900px;margin:0 auto;padding:16px 30px 0;box-sizing:border-box}' +
    '.present.chrono .ch-page .sj-line,.present.chrono .ch-page .sj-name,.present.chrono .ch-page .sj-intro,.present.chrono .ch-page .sj-dots{display:none}' +
    '.present.chrono .ch-page .sj-q{border-left:6px solid transparent;border-radius:6px;padding:4px 8px 4px 8px;margin-left:-14px;transition:opacity .5s,background .5s}' +
    '.present.chrono .ch-page .sj-q.passe{opacity:.28}' +
    '.present.chrono .ch-page .sj-q.cur{border-left-color:var(--or,#FFC145);background:#FFF7DF}' +
    '.present.chrono .ch-page .sj-ex.passe .sj-exh{opacity:.35}' +
    '.present.chrono .ch-page .sj-ex.cor-on .sj-q.passe,.present.chrono .ch-page.voir-cor .sj-q.passe,.present.chrono .ch-page .sj-ex.cor-on .sj-exh{opacity:1}' +
    '.present.chrono .ch-page .ch-cor{display:none;margin-top:6px;padding:6px 10px;border-radius:8px;background:#EAF6EF;color:#1f6b45}' +
    '.present.chrono .ch-page .ch-cor .sj-ans{color:#1f6b45}' +
    '.present.chrono .ch-page .ch-cor .steps{margin:4px 0 0;color:#1f6b45}' +
    '.present.chrono .ch-page.voir-cor .ch-cor,.present.chrono .ch-page .sj-ex.cor-on .ch-cor{display:block}' +
    '.present.chrono .ch-pied{height:75vh}' +
    '.present.chrono .ch-fin{position:absolute;inset:0;display:grid;place-items:center;background:rgba(10,26,34,.86);z-index:3}' +
    '.present.chrono .ch-fin div{text-align:center;max-width:620px;padding:24px}' +
    '.present.chrono .ch-fin h2{font-family:var(--titre);font-size:clamp(28px,4vw,54px);margin:0 0 10px;color:#fff}' +
    '.present.chrono .ch-fin p{font-size:clamp(15px,1.6vw,22px);opacity:.9;margin:0 0 18px}' +
    '.present.chrono .ch-fin button{background:var(--or,#FFC145);color:#3B2A00;border:0;border-radius:12px;padding:12px 18px;font-weight:800;font-size:17px;margin:6px;cursor:pointer}' +
    '.present.chrono .ch-fin button.sec{background:#1B3A49;color:#fff;border:1px solid #2C5466}' +
    '.present.chrono .ch-aide{position:absolute;right:14px;bottom:10px;font-size:12px;opacity:.55;z-index:2;pointer-events:none}' +
    '@media (max-width:760px){.present.chrono .ch-top{flex-wrap:wrap}.present.chrono .ch-ex{flex-basis:100%}}';
  function styles(){ if(document.getElementById("chrono-css")) return; var s = document.createElement("style"); s.id = "chrono-css"; s.textContent = CSS; document.head.appendChild(s); }

  /* ---------- le sujet : fabriqué par le même moteur que l’onglet « Évaluation blanche » ---------- */
  function fabriquer(ix){
    var box = document.createElement("div");
    box.style.cssText = "position:absolute;left:-20000px;top:0;width:900px;visibility:hidden";
    document.body.appendChild(box);
    try{ AX.sujetView(box, ix); }catch(e){ box.remove(); return null; }
    var suj = box.querySelector(".sj-wrap > .sheet-sj"), cor = box.querySelector(".sj-cor-wrap .sheet-sj");
    var seed = String((box.querySelector(".sj-bar-top b") || {}).textContent || "").replace(/\D/g, "");
    if(!suj){ box.remove(); return null; }
    var exs = [], corQ = cor ? cor.querySelectorAll(".sj-q") : [], k = 0;
    Array.prototype.forEach.call(suj.querySelectorAll(".sj-ex"), function(s, i){
      var e = {titre: (s.querySelector(".sj-et") || {}).textContent || ("Exercice " + (i + 1)), qs: []};
      Array.prototype.forEach.call(s.querySelectorAll(".sj-q"), function(q){
        var c = corQ[k++], pts = c ? num((c.querySelector(".sj-bar") || {}).textContent) : 1;
        var qc = (q.querySelector(".sj-c") || q).cloneNode(true); Array.prototype.forEach.call(qc.querySelectorAll("svg, .q-fig, .sj-opts"), function(x){ x.remove(); });
        e.qs.push({txt: qc.textContent.replace(/\s+/g, " ").trim(), pts: pts || 1, cor: c ? (c.querySelector(".sj-c") || c).innerHTML : ""});
      });
      if(e.qs.length) exs.push(e);
    });
    var html = suj.outerHTML;
    box.remove();
    return {seed: seed, exs: exs, html: html};
  }

  /* ---------- répartir le temps selon le barème ---------- */
  function repartir(S, total){
    var pts = 0; S.exs.forEach(function(e){ e.qs.forEach(function(q){ pts += q.pts; }); });
    var out = [], w = []; S.exs.forEach(function(e){ e.qs.forEach(function(q){ out.push(demi(total * q.pts / (pts || 1))); w.push(q.pts); }); });
    var ordre = w.map(function(x, k){ return k; }).sort(function(a, b){ return w[b] - w[a] || a - b; }), d = Math.round((total - out.reduce(function(a, b){ return a + b; }, 0)) * 2) / 2, g = 0;
    while(Math.abs(d) >= 0.5 && g++ < 400){ var k = ordre[g % ordre.length]; if(d > 0){ out[k] += 0.5; d -= 0.5; } else if(out[k] > 0.5){ out[k] -= 0.5; d += 0.5; } }
    return out;
  }

  /* ---------- réglages avant de lancer ---------- */
  function reglages(clId, cid){
    var ix = AX.IDX && AX.IDX[cid]; if(!ix) return;
    styles();
    var mem = lire(), M = mem[cid] || {}, S = fabriquer(ix);
    if(!S || !S.exs.length){ if(AX.toast) AX.toast("Pas de sujet d’entraînement pour ce chapitre."); return; }
    var nq = S.exs.reduce(function(a, e){ return a + e.qs.length; }, 0);
    var opt = {total: M.total || 45, vis: M.vis || 2, cor: M.cor || "fin", son: M.son !== false};
    var durs = M.durs && M.durs.length === nq ? M.durs.slice() : repartir(S, opt.total);
    var bg = AX.h('<div class="modal-bg chrono-set" role="dialog" aria-modal="true" aria-label="Révision chronométrée"><div class="modal" style="max-width:820px"></div></div>');
    var md = bg.firstChild;
    function somme(){ return durs.reduce(function(a, b){ return a + b; }, 0); }
    function dessiner(){
      var k = 0, rows = "";
      S.exs.forEach(function(e, i){
        var d = 0; for(var j = 0; j < e.qs.length; j++) d += durs[k + j];
        rows += '<tr class="ex"><td colspan="2">Exercice ' + (i + 1) + ' · ' + esc(e.titre) + '</td><td class="tot" data-ext="' + i + '">' + nf(d) + ' min</td></tr>';
        e.qs.forEach(function(q, j){ rows += '<tr><td style="width:34px"><b>' + "abcdefgh"[j] + '.</b></td><td class="qt" title="' + esc(q.txt) + '">' + esc(q.txt.slice(0, 90)) + '</td><td style="width:120px;white-space:nowrap"><input type="number" min="0.5" max="60" step="0.5" value="' + durs[k] + '" data-k="' + k + '" aria-label="Durée de la question ' + (i + 1) + "abcdefgh"[j] + ' en minutes"> min</td></tr>'; k++; });
      });
      md.innerHTML = '<h2 style="margin-top:0">⏱️ Révision chronométrée</h2>' +
        '<p class="muted" style="text-align:center;margin-top:-6px">' + esc(ix.ch.titre) + ' · sujet d’entraînement n° ' + S.seed + ' (' + nq + ' questions)</p>' +
        '<p class="small">Le sujet est projeté en grand. Chaque question reste à l’écran le temps choisi, puis le sujet descend tout seul à la suivante. Tu peux mettre en pause, avancer, reculer ou ajouter du temps pendant la projection.</p>' +
        '<div class="row" style="gap:8px;align-items:center;flex-wrap:wrap"><label>Durée totale <input type="number" id="ch-total" min="5" max="180" step="1" value="' + opt.total + '"> min</label><button class="btn ghost sm" type="button" id="ch-rep">Répartir selon le barème</button><span class="spacer"></span><span>Total des questions : <b id="ch-somme">' + nf(somme()) + ' min</b></span></div>' +
        '<div class="scroll" style="margin-top:10px"><table>' + rows + '</table></div>' +
        '<div class="opts"><label>Questions visibles à la fois <select id="ch-vis"><option value="1">1</option><option value="2">2</option><option value="3">3</option></select></label>' +
        '<label>Correction <select id="ch-cor"><option value="fin">à la fin</option><option value="ex">après chaque exercice (pause)</option><option value="non">non</option></select></label>' +
        '<label><input type="checkbox" id="ch-son"' + (opt.son ? " checked" : "") + '> Petit son quand on passe à la question suivante</label></div>' +
        '<div class="row" style="gap:8px;flex-wrap:wrap"><button class="btn ghost" type="button" id="ch-autre">🔄 Un autre sujet</button><span class="spacer"></span><button class="btn ghost" type="button" id="ch-annul">Annuler</button><button class="btn or" type="button" id="ch-go">▶️ Lancer la projection</button></div>';
      md.querySelector("#ch-vis").value = String(opt.vis); md.querySelector("#ch-cor").value = opt.cor;
      Array.prototype.forEach.call(md.querySelectorAll("input[data-k]"), function(inp){ inp.oninput = function(){ var v = num(inp.value); if(v > 0){ durs[+inp.dataset.k] = Math.min(60, v); majTot(); } }; });
      md.querySelector("#ch-total").oninput = function(){ var v = num(this.value); if(v > 0) opt.total = v; };
      md.querySelector("#ch-rep").onclick = function(){ durs = repartir(S, opt.total); dessiner(); };
      md.querySelector("#ch-autre").onclick = function(){ var n = fabriquer(ix); if(n && n.exs.length){ var same = n.exs.reduce(function(a, e){ return a + e.qs.length; }, 0) === nq; S = n; if(!same){ nq = S.exs.reduce(function(a, e){ return a + e.qs.length; }, 0); durs = repartir(S, opt.total); } dessiner(); } };
      md.querySelector("#ch-annul").onclick = fermer;
      md.querySelector("#ch-go").onclick = function(){
        opt.vis = +md.querySelector("#ch-vis").value || 2; opt.cor = md.querySelector("#ch-cor").value; opt.son = md.querySelector("#ch-son").checked;
        var m = lire(); m[cid] = {total: opt.total, vis: opt.vis, cor: opt.cor, son: opt.son, durs: durs.slice(), z: (m[cid] || {}).z}; ecrire(m);
        fermer(); projeter(ix, S, durs.slice(), opt, cid);
      };
    }
    function majTot(){
      var t = md.querySelector("#ch-somme"); if(t) t.textContent = nf(somme()) + " min";
      var k = 0; S.exs.forEach(function(e, i){ var d = 0; for(var j = 0; j < e.qs.length; j++) d += durs[k + j]; k += e.qs.length; var c = md.querySelector('[data-ext="' + i + '"]'); if(c) c.textContent = nf(d) + " min"; });
    }
    function fermer(){ bg.remove(); document.body.style.overflow = ""; document.removeEventListener("keydown", echap, true); }
    function echap(e){ if(e.key === "Escape"){ e.stopPropagation(); fermer(); } }
    bg.addEventListener("click", function(e){ if(e.target === bg) fermer(); });
    document.addEventListener("keydown", echap, true);
    dessiner(); document.body.appendChild(bg); document.body.style.overflow = "hidden";
    var go = md.querySelector("#ch-go"); if(go) go.focus();
  }

  /* ---------- la projection ---------- */
  var ACTIF = null;
  function projeter(ix, S, durs, opt, cid){
    if(ACTIF) ACTIF.fermer();
    styles();
    var flat = []; S.exs.forEach(function(e, i){ e.qs.forEach(function(q, j){ flat.push({ex: i, j: j, q: q}); }); });
    var n = flat.length, i = 0, reste = durs[0] * 60000, marche = false, dernier = Date.now(), fini = false, attente = false, verrou = null, tm = null, z = (lire()[cid] || {}).z || 0;
    var el = AX.h('<div class="present chrono" role="dialog" aria-label="Révision chronométrée">' +
      '<div class="ch-top"><div class="ch-ex"></div><div class="ch-clock" aria-live="off"></div><div class="ch-tot"></div>' +
      '<div class="ch-btns"><button type="button" data-a="prec" title="Question précédente (←)">⏮</button><button type="button" data-a="jeu" title="Pause / reprendre (espace)">▶️</button><button type="button" data-a="suiv" title="Question suivante (→)">⏭</button><button type="button" data-a="plus" title="Ajouter une minute (+)">+1 min</button><button type="button" data-a="moins" title="Enlever 30 secondes (−)">−30 s</button><button type="button" data-a="cor" title="Montrer ou cacher la correction de cet exercice (C)">✅</button><button type="button" data-a="zm" title="Plus petit">A−</button><button type="button" data-a="zp" title="Plus grand">A+</button><button type="button" data-a="fs" title="Plein écran (F)">⛶</button><button type="button" data-a="x" title="Fermer (Échap)">✕</button></div></div>' +
      '<div class="ch-prog"></div>' +
      '<div class="ch-main"><div class="ch-page">' + S.html + '<div class="ch-pied"></div></div><div class="ch-aide">Espace : pause · ← → : question · + : une minute · C : correction · F : plein écran</div></div></div>');
    var main = el.querySelector(".ch-main"), page = el.querySelector(".ch-page"), clock = el.querySelector(".ch-clock"), lab = el.querySelector(".ch-ex"), tot = el.querySelector(".ch-tot"), prog = el.querySelector(".ch-prog");
    var secs = page.querySelectorAll(".sj-ex"), qn = page.querySelectorAll(".sj-q");
    /* la correction de chaque question, cachée sous la question */
    Array.prototype.forEach.call(qn, function(q, k){ if(flat[k] && flat[k].q.cor){ var c = document.createElement("div"); c.className = "ch-cor"; c.innerHTML = flat[k].q.cor; (q.querySelector(".sj-c") || q).appendChild(c); } });
    prog.innerHTML = flat.map(function(f, k){ return '<i style="flex:' + durs[k] + ' 1 0"' + (k && f.j === 0 ? ' class="nx"' : "") + '><b></b></i>'; }).join("");
    var barres = prog.querySelectorAll("i");
    if(AX.typo) try{ AX.typo(page); }catch(e){}
    document.body.appendChild(el); document.body.style.overflow = "hidden";

    /* taille : la question en cours et la suivante tiennent à l’écran */
    function bloc(k){
      var a = qn[k], b = qn[Math.min(n - 1, k + opt.vis - 1)]; if(!a || !b) return 0;
      var top = flat[k].j === 0 ? secs[flat[k].ex].offsetTop : a.offsetTop;
      return b.offsetTop + b.offsetHeight - top;
    }
    function ajuster(){
      page.style.zoom = 1;
      var H = main.clientHeight - 24, W = main.clientWidth - 24, hs = [];
      for(var k = 0; k < n; k++) hs.push(bloc(k));
      hs.sort(function(a, b){ return a - b; });
      var med = hs[Math.floor(hs.length * 0.6)] || 300, auto = Math.max(0.8, Math.min(2.6, H / (med + 40), W / 900));
      var f = Math.max(0.6, Math.min(3.2, auto * Math.pow(1.12, z)));
      page.style.zoom = f;
      placer(false);
    }
    function placer(doux){
      var a = qn[i]; if(!a) return;
      var cible = flat[i].j === 0 ? secs[flat[i].ex] : a;
      var y = cible.getBoundingClientRect().top - page.getBoundingClientRect().top - 12;
      main.scrollTo({top: Math.max(0, y), behavior: doux ? "smooth" : "auto"});
    }
    function etats(){
      Array.prototype.forEach.call(qn, function(q, k){ q.classList.toggle("cur", k === i && !fini); q.classList.toggle("passe", k < i || fini); });
      Array.prototype.forEach.call(secs, function(s, e){ s.classList.toggle("passe", e < flat[i].ex && !fini); });
    }
    function bip(double){
      if(!opt.son) return;
      try{ var C = window.AudioContext || window.webkitAudioContext; var ac = bip.ac || (bip.ac = new C()); [0, double ? 0.22 : null].forEach(function(t){ if(t === null) return; var o = ac.createOscillator(), g = ac.createGain(); o.type = "sine"; o.frequency.value = double ? 660 : 880; g.gain.setValueAtTime(0.0001, ac.currentTime + t); g.gain.exponentialRampToValueAtTime(0.25, ac.currentTime + t + 0.02); g.gain.exponentialRampToValueAtTime(0.0001, ac.currentTime + t + 0.18); o.connect(g); g.connect(ac.destination); o.start(ac.currentTime + t); o.stop(ac.currentTime + t + 0.2); }); }catch(e){}
    }
    function resteTotal(){ var s = Math.max(0, reste); for(var k = i + 1; k < n; k++) s += durs[k] * 60000; return s; }
    function afficher(){
      var f = flat[i], e = S.exs[f.ex];
      lab.innerHTML = fini ? "Fin du sujet" : attente ? 'Correction · exercice ' + (f.ex + 1) + ' <small>· ▶️ pour continuer</small>' : (correction ? 'Correction · ' : '') + 'Exercice ' + (f.ex + 1) + ' · ' + esc(e.titre) + ' <small>· question ' + "abcdefgh"[f.j] + '</small>';
      clock.textContent = correction || attente ? "✅" : mmss(reste);
      clock.classList.toggle("vite", marche && reste <= 15000 && !fini);
      clock.classList.toggle("pause", !marche && !fini);
      tot.innerHTML = 'Question ' + (i + 1) + ' / ' + n + '<br>' + (correction ? "Correction" : "Reste en tout " + mmss(resteTotal()));
      el.querySelector('[data-a="jeu"]').textContent = marche ? "⏸" : "▶️";
      for(var k = 0; k < n; k++){ var p = k < i ? 1 : k > i ? 0 : 1 - Math.max(0, reste) / (durs[k] * 60000); barres[k].firstChild.style.width = (fini ? 100 : Math.round(p * 1000) / 10) + "%"; }
    }
    function aller(k, doux){
      fini = false; attente = false; var f0 = el.querySelector(".ch-fin"); if(f0) f0.remove();
      i = Math.max(0, Math.min(n - 1, k)); reste = durs[i] * 60000;
      etats(); placer(doux !== false); afficher();
    }
    function finExercice(ex){ return opt.cor === "ex" && (i === n - 1 || flat[i + 1].ex !== ex); }
    function suivant(auto){
      var ex = flat[i].ex;
      if(auto && finExercice(ex)){
        secs[ex].classList.add("cor-on"); marche = false; attente = true;
        if(i < n - 1){ bip(true); afficher(); voirCor(ex); return; }
      }
      if(i >= n - 1){ terminer(); return; }
      bip(flat[i + 1].ex !== ex); aller(i + 1);
    }
    function voirCor(ex){ var s = secs[ex]; if(!s) return; var y = s.getBoundingClientRect().top - page.getBoundingClientRect().top - 12; main.scrollTo({top: Math.max(0, y), behavior: "smooth"}); }
    function terminer(){
      if(fini) return;
      marche = false; fini = true; reste = 0; bip(true); etats(); afficher();
      var d = AX.h('<div class="ch-fin"><div><h2>⏰ Temps écoulé</h2><p>Le sujet est terminé. Tu peux projeter la correction, question par question (← →).</p>' +
        (opt.cor !== "non" ? '<button type="button" data-f="cor">✅ Projeter la correction</button>' : "") + '<button type="button" class="sec" data-f="re">🔁 Recommencer</button><button type="button" class="sec" data-f="x">Fermer</button></div></div>');
      main.appendChild(d);
      var b = d.querySelector('[data-f="cor"]'); if(b){ b.onclick = function(){ d.remove(); page.classList.add("voir-cor"); fini = false; correction = true; aller(0); }; b.focus(); }
      d.querySelector('[data-f="re"]').onclick = function(){ d.remove(); page.classList.remove("voir-cor"); Array.prototype.forEach.call(secs, function(s){ s.classList.remove("cor-on"); }); correction = false; aller(0); };
      d.querySelector('[data-f="x"]').onclick = fermer;
    }
    var correction = false;
    function jeu(){
      if(fini || correction) return;
      if(attente){ attente = false; aller(i + 1); marche = true; dernier = Date.now(); afficher(); return; }
      marche = !marche; dernier = Date.now(); afficher();
      if(bip.ac && bip.ac.state === "suspended") try{ bip.ac.resume(); }catch(e){}
    }
    function action(a){
      if(a === "jeu") jeu();
      else if(a === "suiv"){ if(fini) return; if(attente){ jeu(); return; } if(i < n - 1) aller(i + 1); else if(!correction) terminer(); }
      else if(a === "prec") aller(i - 1);
      else if(a === "plus"){ if(!fini){ reste += 60000; durs[i] += 1; afficher(); } }
      else if(a === "moins"){ if(!fini){ reste = Math.max(5000, reste - 30000); afficher(); } }
      else if(a === "cor"){ var s = secs[flat[i].ex]; if(s) s.classList.toggle("cor-on"); }
      else if(a === "zp" || a === "zm"){ z += a === "zp" ? 1 : -1; z = Math.max(-6, Math.min(8, z)); var m = lire(); m[cid] = m[cid] || {}; m[cid].z = z; ecrire(m); ajuster(); }
      else if(a === "fs"){ try{ if(document.fullscreenElement) document.exitFullscreen(); else el.requestFullscreen(); }catch(e){} }
      else if(a === "x") fermer();
    }
    Array.prototype.forEach.call(el.querySelectorAll("[data-a]"), function(b){ b.onclick = function(){ action(b.dataset.a); b.blur(); }; });
    function touche(e){
      if(e.target && /^(INPUT|TEXTAREA|SELECT)$/.test(e.target.tagName)) return;
      var k = e.key, a = k === " " || k === "Spacebar" ? "jeu" : (k === "ArrowRight" || k === "PageDown") ? "suiv" : (k === "ArrowLeft" || k === "PageUp") ? "prec" : (k === "+" || k === "=") ? "plus" : (k === "-" || k === "−") ? "moins" : (k === "c" || k === "C") ? "cor" : (k === "f" || k === "F") ? "fs" : k === "Escape" && !document.fullscreenElement ? "x" : null;
      if(a){ e.preventDefault(); e.stopPropagation(); action(a); }
    }
    function tic(){
      var t = Date.now(), dt = t - dernier; dernier = t;
      if(marche && !fini){ reste -= dt; if(reste <= 0){ reste = 0; suivant(true); } }
      afficher();
    }
    function fermer(){
      clearInterval(tm); window.removeEventListener("keydown", touche, true); window.removeEventListener("resize", ajuster);
      try{ if(verrou) verrou.release(); }catch(e){}
      try{ if(document.fullscreenElement) document.exitFullscreen(); }catch(e){}
      if(AX.overlayClose === fermer) AX.overlayClose = null;
      el.remove(); document.body.style.overflow = ""; ACTIF = null;
    }
    window.addEventListener("keydown", touche, true); window.addEventListener("resize", ajuster);
    AX.overlayClose = fermer; ACTIF = {fermer: fermer};
    try{ if(navigator.wakeLock) navigator.wakeLock.request("screen").then(function(v){ verrou = v; }, function(){}); }catch(e){}
    try{ el.requestFullscreen().catch(function(){}); }catch(e){}
    etats(); ajuster(); afficher();
    setTimeout(ajuster, 350);
    tm = setInterval(tic, 200);
    marche = true; dernier = Date.now(); afficher();
  }

  /* ---------- diaporamas des séquences (chiffrés : ils ne s'ouvrent qu'une fois connecté) ---------- */
  var DIAPOS = {"2nde-sq05":{"enc":"4ba904163c15","pages":91},"2nde-sq06":{"enc":"ce65cd38f2e9","pages":80},"4e-sq04":{"enc":"e8eac547aa90","pages":167},"4e-sq05":{"enc":"965484989ea6","pages":214},"6e-sq07":{"enc":"20749694b84a","pages":176},"6e-sq08":{"enc":"a744dbb6741d","pages":196}};
  // les gros diaporamas sont découpés en plusieurs fichiers (data/x/<id>-1.js, -2.js…) : on les recolle avant de les ouvrir
  var PARTS = {"e8eac547aa90":3,"965484989ea6":3,"20749694b84a":2,"a744dbb6741d":3}, MORCEAUX = {};
  AX.blobPart = function(id, i, b){ (MORCEAUX[id] = MORCEAUX[id] || [])[i - 1] = b; };
  function chargeScript(src){ return new Promise(function(ok, ko){ var s = document.createElement("script"); s.src = src; s.onload = ok; s.onerror = function(){ ko(new Error(src)); }; document.head.appendChild(s); }); }
  var enCours = {};
  function chargeParts(id){
    if(AX.blobs && AX.blobs[id]) return Promise.resolve();
    if(enCours[id]) return enCours[id];
    var l = []; for(var i = 1; i <= PARTS[id]; i++) l.push(chargeScript("data/x/" + id + "-" + i + ".js"));
    return enCours[id] = Promise.all(l).then(function(){ var m = MORCEAUX[id] || []; for(var i = 0; i < PARTS[id]; i++) if(!m[i]) throw new Error("morceau manquant");
      AX.blob(id, m.join("")); delete MORCEAUX[id]; }).catch(function(e){ delete enCours[id]; throw e; });
  }
  function brancheDecrypt(){
    if(!window.AX || typeof AX.decrypt !== "function" || AX.decrypt.__parts) return;
    var orig = AX.decrypt, w = function(s, t){ return PARTS[s] ? chargeParts(s).then(function(){ return orig(s, t); }) : orig(s, t); };
    w.__parts = true; AX.decrypt = w;
  }
  brancheDecrypt();
  function ajouteDiapos(){
    brancheDecrypt();
    var cat = AX.DATA && AX.DATA.catalogue; if(!cat || !cat.classes) return;
    cat.classes.forEach(function(cl){ (cl.matieres || []).forEach(function(m){ (m.chapitres || []).forEach(function(ch){
      var d = DIAPOS[ch.id]; if(!d) return; ch.docs = ch.docs || [];
      if(ch.docs.some(function(x){ return x.type === "diapo"; })) return;
      ch.docs.push({type: "diapo", titre: "Diaporama – " + ch.titre, enc: d.enc, pages: d.pages});
    }); }); });
  }
  if(/^#\/prof/.test(location.hash)) ajouteDiapos();
  window.addEventListener("hashchange", function(){ if(/^#\/prof/.test(location.hash)) ajouteDiapos(); });

  /* ---------- le bouton, dans Espace prof › Présenter ---------- */
  function injecter(){
    var sel = document.getElementById("pch"); if(!sel || sel.getAttribute("data-chrono-ok")) return;
    var m = location.hash.match(/^#\/prof\/presenter\/([^\/]+)/); if(!m) return;
    sel.setAttribute("data-chrono-ok", "1");
    var card = sel.closest(".card"), t = card && card.querySelector('[data-tool="timer"]'), row = t ? t.parentNode : card;
    if(!row) return;
    var cid = sel.value, ix = AX.IDX && AX.IDX[cid], ok = !!(AX.GEN && AX.GEN.has && AX.GEN.has(cid) && AX.sujetView && ix);
    var docs = ix ? ix.ch.docs || [] : [], iDiapo = -1, iCours = -1;
    docs.forEach(function(d, i){ if(d.type === "diapo" && iDiapo < 0) iDiapo = i; if(d.type === "cours" && iCours < 0) iCours = i; });
    /* en haut, en gros : le diaporama de la séquence, la révision chronométrée, le cours */
    var top = document.createElement("div"); top.className = "ch-top-prof";
    function gros(cls, icone, titre, sous, onclick, attr){ var b = AX.h('<button type="button" class="grosbtn ' + cls + '"' + (attr || "") + '><b>' + icone + " " + esc(titre) + '</b><span>' + esc(sous) + '</span></button>'); b.onclick = onclick; top.appendChild(b); return b; }
    function ouvrir(i){ var b = card.querySelector('.docs .doc[data-i="' + i + '"]'); if(b && !b.disabled) b.click(); }
    if(iDiapo >= 0){ if(PARTS[docs[iDiapo].enc]) chargeParts(docs[iDiapo].enc).catch(function(){}); var dd = docs[iDiapo], bd = gros("principal", "▶️", "Mon diaporama", (ix.ch.titre || "") + (dd.pages ? " · " + dd.pages + " diapositives" : ""), function(){ ouvrir(iDiapo); }, " data-diapo");
      var bt = card.querySelector('.docs .doc[data-i="' + iDiapo + '"]'); if(bt && bt.disabled){ bd.disabled = true; bd.querySelector("span").textContent = "Connecte-toi pour l’ouvrir"; } }
    var bc = gros(iDiapo >= 0 ? "" : "principal", "⏱️", "Révision chronométrée", ok ? "Un sujet d’entraînement qui défile tout seul" : "Pas de sujet d’entraînement pour ce chapitre", function(){ reglages(m[1], sel.value); }, " data-chrono");
    if(!ok) bc.disabled = true;
    if(iCours >= 0) gros("", "📄", "Le cours", docs[iCours].titre.replace(/^Cours\s*[–-]\s*/, ""), function(){ ouvrir(iCours); });
    var tete = card.querySelector(".row"), reprendre = card.querySelector("#presume");
    var apres = reprendre ? reprendre.closest("p") || reprendre : tete;
    if(apres && apres.parentNode === card) card.insertBefore(top, apres.nextSibling); else card.insertBefore(top, row);
    /* les autres fichiers, repliés */
    var liste = card.querySelector(".docs");
    if(liste){ var det = document.createElement("details"); det.className = "ch-autres"; det.innerHTML = '<summary>📂 Autres fichiers (' + liste.querySelectorAll(".doc").length + ')</summary>'; liste.parentNode.insertBefore(det, liste); det.appendChild(liste); }
    row.classList.add("ch-outils");
  }
  if(window.MutationObserver) new MutationObserver(injecter).observe(document.documentElement, {childList: true, subtree: true});
  window.addEventListener("hashchange", function(){ setTimeout(injecter, 0); });
  styles();
  AX.chrono = {reglages: reglages};
})();
