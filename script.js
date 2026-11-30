(function(){
const RM = window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches;
const $ = (s, r) => (r || document).querySelector(s);
const $$ = (s, r) => Array.from((r || document).querySelectorAll(s));
const wait = ms => new Promise(res => setTimeout(res, RM ? 0 : ms));
const fmt = n => typeof n === 'number' ? n.toLocaleString('en-AU') : n;
const esc = s => String(s).replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;');

/* ---------- syntax highlight + copy ---------- */
const KW = new Set(('SELECT FROM WHERE AND OR NOT IN EXISTS JOIN LEFT INNER ON AS GROUP BY ORDER DESC ASC TOP INSERT INTO VALUES UPDATE SET DELETE OUTPUT CREATE ALTER DROP TABLE INDEX NONCLUSTERED CLUSTERED COLUMNSTORE INCLUDE PROCEDURE IF ELSE BEGIN END TRY CATCH TRAN COMMIT ROLLBACK THROW DECLARE EXEC WHILE BREAK OVER PARTITION ROWS UNBOUNDED PRECEDING CROSS OUTER APPLY WITH OPTION RECOMPILE OPTIMIZE FOR UNKNOWN NULL IS CASE WHEN THEN ADD NOCOUNT XACT_ABORT DATABASE CURRENT OF WITHIN LIKE ALL PERSISTED STATISTICS IO TIME OFF SEQUENCE NEXT VALUE START PATH JSON PRIMARY KEY INT CHAR VARCHAR NVARCHAR DECIMAL MAX IMMEDIATE READ_COMMITTED_SNAPSHOT QUERY_STORE UPDLOCK HOLDLOCK WAITFOR DELAY DELETED INSERTED FUNCTION RETURNS RETURN UNION CURSOR LOCAL FAST_FORWARD FETCH OPEN CLOSE DEALLOCATE FULLSCAN OFFSET ONLY EXCEPT INTERSECT TIES ROWVERSION BETWEEN MAXRECURSION RECONFIGURE FILE FILENAME SIZE FILEGROWTH DISTINCT HAVING FULL RIGHT ROLLUP CUBE SETS UNIQUEIDENTIFIER IDENTITY NEWSEQUENTIALID FILLFACTOR REBUILD FLOAT DATETIME DATETIME2 DEFAULT CONSTRAINT REFERENCES CHECK UNIQUE TRANSACTION ISOLATION LEVEL SNAPSHOT SERIALIZABLE REPEATABLE COMMITTED UNCOMMITTED ALLOW_SNAPSHOT_ISOLATION READPAST ROWLOCK NOLOCK TABLOCK XLOCK LOCK_ESCALATION LOCK_TIMEOUT AUTO GRANT DENY REVOKE TO ROLE LOGIN USER SCHEMA MEMBER WINDOWS EXECUTE CERTIFICATE SIGNATURE ENCRYPTION PASSWORD SUBJECT MASKED SCHEMABINDING SECURITY POLICY FILTER BLOCK PREDICATE AFTER STATE GO AUDIT SPECIFICATION ALGORITHM SERVER BACKUP PRIVATE REVERT USE WITHOUT UNMASK RESTORE DISK DIFFERENTIAL COMPRESSION CHECKSUM STATS COPY_ONLY NORECOVERY RECOVERY NO_TRUNCATE REPLACE MOVE STOPAT VERIFYONLY SIMPLE BULK_LOGGED PAGE PAGE_VERIFY DBCC CHECKDB NO_INFOMSGS ALL_ERRORMSGS LOG AVAILABILITY GROUP REPLICA ENDPOINT_URL AVAILABILITY_MODE SYNCHRONOUS_COMMIT ASYNCHRONOUS_COMMIT FAILOVER_MODE AUTOMATIC MANUAL SECONDARY_ROLE PRIMARY_ROLE ALLOW_CONNECTIONS READ_ONLY AUTOMATED_BACKUP_PREFERENCE SECONDARY LISTENER IP PORT MODIFY READ_ONLY_ROUTING_LIST READ_ONLY_ROUTING_URL FAILOVER FORCE_FAILOVER_ALLOW_DATA_LOSS OPERATION_MODE READ_WRITE QUERY_CAPTURE_MODE MAX_STORAGE_SIZE_MB INTERVAL_LENGTH_MINUTES CLEANUP_POLICY STALE_QUERY_THRESHOLD_DAYS SIZE_BASED_CLEANUP_MODE WAIT_STATS_CAPTURE_MODE AUTOMATIC_TUNING FORCE_LAST_GOOD_PLAN COMPATIBILITY_LEVEL MAXDOP RANGE SCHEME SWITCH MERGE SPLIT USED TRUNCATE PARTITIONS DATA_COMPRESSION INCREMENTAL BIGINT DATE COLUMNSTORE_ARCHIVE COMPRESS_ALL_ROW_GROUPS COMPRESSION_DELAY REORGANIZE DROP_EXISTING ONLINE XML SHOWPLAN_XML SCOPED CONFIGURATION LAST_QUERY_PLAN_STATS HINT SAMPLE PERCENT RESAMPLE NORECOMPUTE PERSIST_SAMPLE_PERCENT AUTO_CREATE_STATISTICS AUTO_UPDATE_STATISTICS AUTO_UPDATE_STATISTICS_ASYNC LEGACY_CARDINALITY_ESTIMATION SHOW_STATISTICS HISTOGRAM DISABLE SHRINKDATABASE RESUMABLE MAX_DURATION MINUTES ANSI_NULLS QUOTED_IDENTIFIER OPTIMIZE_FOR_SEQUENTIAL_KEY').split(' '));
const FN = new Set(('SUM COUNT ROW_NUMBER LAG LEAD STRING_AGG STRING_SPLIT GREATEST LEAST TRY_CAST TRY_CONVERT OPENJSON OBJECT_ID COL_LENGTH QUOTENAME GETDATE YEAR SUBSTRING DATALENGTH OBJECT_NAME OBJECT_SCHEMA_NAME GENERATE_SERIES DB_ID sp_executesql sp_query_store_force_plan MIN MAX DATEDIFF DATEADD APPROX_COUNT_DISTINCT HASHBYTES FORMAT ISNULL COALESCE CONCAT CONVERT CAST ERROR_NUMBER sp_configure NEWID GROUPING IIF SYSUTCDATETIME IS_MEMBER SESSION_CONTEXT sp_set_session_context fn_my_permissions HAS_PERMS_BY_NAME sp_getapplock USER_NAME DB_NAME xp_cmdshell JSON_VALUE sp_query_store_unforce_plan sp_query_store_set_hints sp_query_store_clear_hints STUFF OBJECTPROPERTY NULLIF sp_updatestats').split(' '));
function hl(src){
  return esc(src).replace(/(--[^\n]*)|(N?'(?:[^'\n]|'')*')|(@@?\w+|#\w+)|(\b\d+(?:\.\d+)?\b)|\b([A-Za-z_][A-Za-z0-9_]*)\b/g,
    (m, com, str, v, num, w) => {
      if (com) return '<span class="tk-com">' + com + '</span>';
      if (str) return '<span class="tk-str">' + str + '</span>';
      if (v) return '<span class="tk-var">' + v + '</span>';
      if (num) return '<span class="tk-num">' + num + '</span>';
      if (w && KW.has(w.toUpperCase())) return '<span class="tk-kw">' + w + '</span>';
      if (w && (FN.has(w.toUpperCase()) || FN.has(w))) return '<span class="tk-fn">' + w + '</span>';
      return m;
    });
}
function paint(codeEl){ codeEl.innerHTML = hl(codeEl.textContent); }
$$('pre.code code').forEach(c => { if (c.id !== 'tpSql') paint(c); });
$$('.codewrap').forEach(w => {
  const b = document.createElement('button');
  b.type = 'button'; b.className = 'copy'; b.textContent = 'Copy';
  b.addEventListener('click', () => {
    const txt = $('code', w).textContent;
    const done = () => { b.textContent = 'Copied'; setTimeout(() => b.textContent = 'Copy', 1400); };
    const fallback = () => { const r = document.createRange(); r.selectNodeContents($('code', w)); const s = getSelection(); s.removeAllRanges(); s.addRange(r); b.textContent = 'Selected'; setTimeout(() => b.textContent = 'Copy', 1400); };
    try { navigator.clipboard.writeText(txt).then(done, fallback); } catch(e){ fallback(); }
  });
  w.appendChild(b);
});

function seg(el, cb){
  el.addEventListener('click', e => {
    const b = e.target.closest('button[data-v]'); if (!b) return;
    $$('button[data-v]', el).forEach(x => x.setAttribute('aria-pressed', x === b ? 'true' : 'false'));
    cb(b.dataset.v);
  });
}

/* ---------- TOC active ---------- */
const links = $$('.toc a');
if ('IntersectionObserver' in window){
  const io = new IntersectionObserver(es => {
    es.forEach(e => { if (e.isIntersecting){ links.forEach(a => a.classList.toggle('on', a.getAttribute('href') === '#' + e.target.id)); } });
  }, { rootMargin: '-30% 0px -60% 0px' });
  $$('main > section').forEach(s => io.observe(s));
}

/* ---------- window functions ---------- */
const W = [
  {id:1, app:101, amt:250},{id:2, app:101, amt:400},{id:3, app:101, amt:150},
  {id:4, app:102, amt:900},{id:5, app:102, amt:300},
  {id:6, app:103, amt:120},{id:7, app:103, amt:610},{id:8, app:103, amt:80}];
const WF = {
  sum:{h:'RunningTotal', e:'SUM(Amount) OVER (PARTITION BY AppId ORDER BY Id ROWS UNBOUNDED PRECEDING)',
    c:i => W.filter(r => r.app === W[i].app && r.id <= W[i].id).reduce((s,r) => s + r.amt, 0),
    f:i => W.map((r,j) => (r.app === W[i].app && r.id <= W[i].id) ? j : -1).filter(j => j >= 0),
    n:'Frame = every row in the same AppId up to and including the current one. The total resets when AppId changes.'},
  rn:{h:'rn', e:'ROW_NUMBER() OVER (PARTITION BY AppId ORDER BY Amount DESC)',
    c:i => W.filter(r => r.app === W[i].app && r.amt > W[i].amt).length + 1,
    f:i => W.map((r,j) => r.app === W[i].app ? j : -1).filter(j => j >= 0),
    n:'Numbering restarts per AppId. Filter rn = 1 for "biggest per group", or delete rn > 1 to dedupe.'},
  lag:{h:'PrevAmount', e:'LAG(Amount) OVER (PARTITION BY AppId ORDER BY Id)',
    c:i => { const p = W.filter(r => r.app === W[i].app && r.id < W[i].id); return p.length ? p[p.length-1].amt : 'NULL'; },
    f:i => { const p = W.map((r,j) => (r.app === W[i].app && r.id < W[i].id) ? j : -1).filter(j => j >= 0); return p.length ? [p[p.length-1]] : []; },
    n:'Reads the previous row in the partition with no self-join. The first row of each AppId has no previous row, so it gets NULL.'}
};
let wfn = 'sum', wgen = 0;
function wRender(cur, filled){
  const F = WF[wfn], fr = cur >= 0 ? F.f(cur) : [];
  let h = '<thead><tr><th class="num">Id</th><th class="num">AppId</th><th class="num">Amount</th><th class="num">' + F.h + '</th></tr></thead><tbody>';
  W.forEach((r,j) => {
    const cls = [];
    if (j > 0 && W[j-1].app !== r.app) cls.push('part-start');
    if (cur >= 0){ if (j === cur) cls.push('is-cur'); else if (fr.includes(j)) cls.push('in-frame'); else if (r.app !== W[cur].app) cls.push('dim'); }
    h += '<tr class="' + cls.join(' ') + '"><td class="num">' + r.id + '</td><td class="num">' + r.app + '</td><td class="num">' + fmt(r.amt) + '</td><td class="num res">' + (j < filled ? fmt(F.c(j)) : '') + '</td></tr>';
  });
  $('#winTbl').innerHTML = h + '</tbody>';
  $('#winExpr').textContent = F.e;
  $('#winNote').textContent = F.n;
}
seg($('#win .seg'), v => { wfn = v; wgen++; wRender(-1, W.length); });
$('#winPlay').addEventListener('click', async () => {
  const g = ++wgen;
  for (let i = 0; i < W.length; i++){ wRender(i, i + 1); await wait(850); if (g !== wgen) return; }
  wRender(-1, W.length);
});
wRender(-1, W.length);

/* ---------- APPLY ---------- */
const APPS = [101,102,103]; let agen = 0;
function aRender(step){
  $('#aplOuter').innerHTML = APPS.map((a,i) => '<div class="o' + (i === step ? ' on' : '') + '">AppId ' + a + '</div>').join('');
  const app = APPS[Math.max(0, step)];
  const rows = W.filter(r => r.app === app).sort((a,b) => b.amt - a.amt);
  $('#aplQ').textContent = 'TOP (2) … WHERE AppId = ' + app + ' ORDER BY Amount DESC';
  $('#aplInner').innerHTML = rows.map((r,i) => '<div class="r ' + (i < 2 ? 'keep' : 'cut') + '"><span>Id ' + r.id + '</span><span>' + fmt(r.amt) + '</span></div>').join('');
  const res = [];
  APPS.forEach((a,i) => { if (i <= step) W.filter(r => r.app === a).sort((x,y) => y.amt - x.amt).slice(0,2).forEach(r => res.push(r)); });
  $('#aplRes').innerHTML = res.map(r => '<div class="r"><span>' + r.app + ' · Id ' + r.id + '</span><span>' + fmt(r.amt) + '</span></div>').join('') || '<div class="note">empty</div>';
}
$('#aplPlay').addEventListener('click', async () => {
  const g = ++agen; aRender(-1);
  $('#aplRes').innerHTML = '<div class="note">empty</div>';
  for (let i = 0; i < APPS.length; i++){ await wait(350); if (g !== agen) return; aRender(i); await wait(1100); if (g !== agen) return; }
});
aRender(APPS.length - 1);

/* ---------- NOT IN ---------- */
let ninNull = false;
function ninRender(anim){
  const outer = [1,2,3,4], sub = ninNull ? [2,3,null] : [2,3];
  const chip = (v, cls) => '<span class="chip ' + (cls || '') + (anim ? ' pop' : '') + '">' + (v === null ? 'NULL' : v) + '</span>';
  $('#ninOuter').innerHTML = outer.map(v => '<span class="chip">' + v + '</span>').join('');
  $('#ninSub').innerHTML = sub.map(v => v === null ? chip(null, 'null') : '<span class="chip">' + v + '</span>').join('');
  const a = ninNull ? [] : outer.filter(v => !sub.includes(v));
  const b = outer.filter(v => !sub.includes(v));
  $('#ninA').innerHTML = a.length ? a.map(v => chip(v, 'hit')).join('') : '<span class="pill bad">0 rows: x &lt;&gt; NULL is UNKNOWN</span>';
  $('#ninB').innerHTML = b.map(v => chip(v, 'hit')).join('');
  $('#ninToggle').textContent = ninNull ? 'Remove the NULL' : 'Add a NULL to the subquery';
}
$('#ninToggle').addEventListener('click', () => { ninNull = !ninNull; ninRender(true); });
ninRender(false);

/* ---------- B-tree ---------- */
const NS = 'http://www.w3.org/2000/svg';
const btSvg = $('#btSvg');
const leaves = ['2022 H2','2023 H1','2023 H2','2024 H1','2024 H2','2025 H1','2025 H2','2026 H1','2026 H2'];
const ints = [{c:110,l:'2022 – 2023'},{c:320,l:'2024 – 2025 H1'},{c:530,l:'2025 H2 – 2026'}];
const node = {};
function mk(tag, attrs, parent){ const e = document.createElementNS(NS, tag); for (const k in attrs) e.setAttribute(k, attrs[k]); (parent || btSvg).appendChild(e); return e; }
(function(){
  ints.forEach(n => mk('line', {x1:320, y1:48, x2:n.c, y2:96}));
  leaves.forEach((l,i) => { const ic = ints[Math.floor(i/3)].c; mk('line', {x1:ic, y1:130, x2:14 + i*70 + 30, y2:180}); });
  for (let i = 0; i < 8; i++) mk('path', {class:'sib', d:'M' + (14 + i*70 + 60) + ' 203 L ' + (14 + (i+1)*70) + ' 203'});
  const g0 = mk('g', {}); mk('rect', {x:260, y:14, width:120, height:34, rx:5}, g0); mk('text', {x:320, y:35}, g0).textContent = 'root page'; node.root = g0;
  ints.forEach((n,i) => { const g = mk('g', {}); mk('rect', {x:n.c-62, y:96, width:124, height:34, rx:5}, g); mk('text', {x:n.c, y:117}, g).textContent = n.l; node['i'+i] = g; });
  leaves.forEach((l,i) => { const g = mk('g', {}); const x = 14 + i*70; mk('rect', {x:x, y:180, width:60, height:46, rx:5}, g); const [y1,y2] = l.split(' '); mk('text', {x:x+30, y:200}, g).textContent = y1; mk('text', {x:x+30, y:216}, g).textContent = y2; node['l'+i] = g; });
  const t = mk('text', {x:324, y:246}); t.textContent = 'leaf pages are chained together, so a scan walks them left → right';
})();
const BT = {
  bad:{op:'Index Scan', path:['root','i0','l0','l1','l2','l3','l4','l5','l6','l7','l8'], note:'YEAR() hides the column from the B-tree, so SQL Server walks every leaf page and evaluates YEAR() on every row. On a 2M-row table that is roughly 9,800 reads instead of 4.'},
  good:{op:'Index Seek', path:['root','i2','l7','l8'], note:'The range gives the engine a start key and an end key. It navigates root → intermediate → the first matching leaf, then reads forward until it passes the end key.'}
};
let btMode = 'bad', btGen = 0;
function btClear(){ Object.values(node).forEach(g => g.classList.remove('read','match')); }
function btFinal(){
  btClear(); const B = BT[btMode];
  B.path.forEach(k => node[k].classList.add('read'));
  ['l7','l8'].forEach(k => node[k].classList.add('match'));
  $('#btOp').textContent = B.op; $('#btReads').textContent = B.path.length; $('#btNote').textContent = B.note;
  $('#btMsg').innerHTML = '<b>Try it</b>Click Run query to watch SQL Server read the pages one at a time, with a note on each.';
}
seg($('#bt .seg'), v => { btMode = v; btGen++; btFinal(); });
function btSay(i){
  const k = BT[btMode].path[i];
  if (btMode === 'good') return ['Root page: "2026? Take the right-hand branch."', 'Middle page: "2026 starts at the 2026 H1 leaf."', 'Leaf 2026 H1: these rows match. Keep reading to the right.', 'Leaf 2026 H2: still 2026. The next page is 2027, so stop. Done after 4 pages.'][i];
  if (k === 'root') return 'Root page: the signposts are sorted by date, but we asked about YEAR(date), so they can\'t help. Start at the far left.';
  if (k.charAt(0) === 'i') return 'Middle page: head down to the very first leaf.';
  const li = +k.slice(1);
  return 'Leaf ' + leaves[li] + ': work out YEAR() for every row on this page. ' + (li >= 7 ? 'These match!' : 'No match. Next page…');
}
$('#btRun').addEventListener('click', async () => {
  const g = ++btGen, B = BT[btMode]; btClear();
  $('#btOp').textContent = B.op; $('#btNote').textContent = B.note;
  for (let i = 0; i < B.path.length; i++){
    node[B.path[i]].classList.add('read'); $('#btReads').textContent = i + 1;
    $('#btMsg').innerHTML = '<b>Page ' + (i + 1) + '</b>' + esc(btSay(i));
    await wait(btMode === 'bad' ? 700 : 1300); if (g !== btGen) return;
  }
  ['l7','l8'].forEach(k => node[k].classList.add('match'));
  $('#btMsg').innerHTML = '<b>Done</b>' + (btMode === 'bad' ? 'Read 11 pages to find rows sitting on just 2. On a real table that gap is thousands of pages.' : 'Read only 4 pages: the signposts led straight to the answer.');
});
btFinal();

/* ---------- blocking ---------- */
const BLK0 = [
  {id:52, by:0,  st:'sleeping',  wt:'',        ms:0,     sleeping:true},
  {id:61, by:52, st:'suspended', wt:'LCK_M_X', ms:48210},
  {id:74, by:61, st:'suspended', wt:'LCK_M_S', ms:31544},
  {id:75, by:61, st:'suspended', wt:'LCK_M_S', ms:12907}];
let blk = [], blkTimer = null, blkGen = 0;
function blkRender(){
  $('#blkRows').innerHTML = blk.map(r => '<tr><td>' + r.id + '</td><td>' + (r.by || '0') + '</td><td>' + r.st + '</td><td>' + (r.wt || '—') + '</td><td class="num">' + (r.wt ? fmt(r.ms) : '—') + '</td></tr>').join('');
}
function blkSet(id, cls){ $('#s' + id).setAttribute('class', cls); }
function blkReset(){
  blkGen++; blk = BLK0.map(r => Object.assign({}, r));
  blkSet(52,'head'); blkSet(61,'wait'); blkSet(74,'wait'); blkSet(75,'wait');
  ['l1','l2','l3'].forEach(i => $('#' + i).setAttribute('class','ln'));
  blkRender();
}
function tick(){ blk.forEach(r => { if (r.wt) r.ms += 1000; }); blkRender(); }
blkReset();
if (!RM) blkTimer = setInterval(tick, 1000);
$('#blkReset').addEventListener('click', blkReset);
$('#blkGo').addEventListener('click', async () => {
  const g = ++blkGen; const r = id => blk.find(x => x.id === id);
  blkSet(52,'done'); r(52).st = 'committed'; $('#l1').setAttribute('class','ln off');
  Object.assign(r(61), {by:0, st:'running', wt:''}); blkSet(61,''); blkRender();
  await wait(1100); if (g !== blkGen) return;
  blkSet(61,'done'); r(61).st = 'committed'; $('#l2').setAttribute('class','ln off'); $('#l3').setAttribute('class','ln off');
  Object.assign(r(74), {by:0, st:'running', wt:''}); Object.assign(r(75), {by:0, st:'running', wt:''}); blkSet(74,''); blkSet(75,''); blkRender();
  await wait(900); if (g !== blkGen) return;
  blkSet(74,'done'); blkSet(75,'done'); r(74).st = 'done'; r(75).st = 'done'; blkRender();
});

/* ---------- waits ---------- */
const WAITS = [
  {n:'PAGEIOLATCH_SH', p:38, m:'Waiting for data pages to be read from disk into memory.', a:'A chef standing around waiting for ingredients to arrive from the warehouse.', f:'Read less data: fix scans with sargable filters and better indexes (usually the real cause). Then check memory, and only then storage speed.'},
  {n:'LCK_M_X', p:22, m:'Waiting for a lock another session is holding. In other words, blocking.', a:'Waiting outside the bathroom while someone has the door locked.', f:'Find the head blocker (sp_WhoIsActive). Keep transactions short, never leave one open, and consider RCSI.'},
  {n:'CXPACKET', p:18, m:'The helper threads of one parallel query waiting for each other to finish their share.', a:'A group project where everyone waits for the slowest member.', f:'Raise Cost Threshold for Parallelism from 5 to around 50 so small queries stay single-threaded, and set a sensible MAXDOP. There\'s a demo under Speed playbook → Quick wins.'},
  {n:'WRITELOG', p:12, m:'Waiting for the transaction log to be written to disk when a change is committed.', a:'Queueing at the post office for a receipt for every single letter you send.', f:'Commit in batches instead of once per row in a loop, and put the log on fast storage.'},
  {n:'SOS_SCHEDULER_YIELD', p:10, m:'Queries taking turns on a busy CPU.', a:'A queue for the only microwave in the office at lunchtime.', f:'Find the queries using the most CPU (Query Store) and tune them. Scalar functions and huge scans are common culprits.'}];
$('#waitBars').innerHTML = WAITS.map((w,i) => '<div class="hbar"><button type="button" class="nm" data-i="' + i + '" aria-pressed="' + (i === 0) + '">' + w.n + '</button><div class="track"><div class="fill' + (i === 0 ? ' hot' : '') + '" style="width:' + (w.p / 40 * 100) + '%"></div></div><span class="v">' + w.p + '%</span></div>').join('');
function waitShow(i){
  const w = WAITS[i];
  $$('#waitBars .hbar').forEach((h,j) => { $('.fill', h).classList.toggle('hot', j === i); $('button', h).setAttribute('aria-pressed', j === i ? 'true' : 'false'); });
  $('#waitInfo').innerHTML = '<b>' + w.n + '</b>' +
    '<div style="margin-top:6px"><span class="k2">Means</span>' + esc(w.m) + '</div>' +
    '<div><span class="k2">Like</span>' + esc(w.a) + '</div>' +
    '<div><span class="k2">Usual fix</span>' + esc(w.f) + '</div>';
}
$('#waitBars').addEventListener('click', e => { const b = e.target.closest('button[data-i]'); if (b) waitShow(+b.dataset.i); });
waitShow(0);

/* ---------- parameter sniffing ---------- */
const ST = [{s:'NSW', r:1200000},{s:'VIC', r:900000},{s:'QLD', r:600000},{s:'TAS', r:1200},{s:'NT', r:300}];
const PAGES = 45000;
const seekReads = r => r * 3 + 3;
const bestPlan = r => seekReads(r) < PAGES ? 'seek' : 'scan';
const planName = p => p === 'seek' ? 'A · one by one' : 'B · whole table';
const planReads = (p, r) => p === 'seek' ? seekReads(r) : PAGES;
let snCache = null, snRecompile = false, snLog = [], snN = 0;
$('#snBars').innerHTML = ST.map((x,i) => '<div class="hbar"><span class="nm">' + x.s + ' <button type="button" class="runbtn" data-i="' + i + '">Run</button></span><div class="track"><div class="fill" style="width:' + Math.max(0.4, x.r / 1200000 * 100) + '%"></div></div><span class="v">' + fmt(x.r) + '</span></div>').join('');
function snRender(){
  $('#snCache').innerHTML = snRecompile
    ? '<span class="pill">RECOMPILE</span> No plan reuse. Every call compiles a plan for its own value.'
    : (snCache ? '<span class="pill hot">Cached</span> ' + planName(snCache.p) + ' <span class="note">compiled for \'' + snCache.s + '\'</span>' : '<span class="pill mute">Empty</span> The next call compiles a plan.');
  $('#snLog').innerHTML = snLog.slice(0, 6).map(l => {
    const ratio = l.reads / l.best;
    const v = ratio <= 1.0001 ? '<span class="pill good">best</span>' : '<span class="pill bad">' + (ratio >= 10 ? Math.round(ratio) : ratio.toFixed(1)) + '× reads</span>';
    return '<tr><td>#' + l.n + ' \'' + l.s + '\'' + (l.compiled ? ' <span class="pill mute">compile</span>' : '') + '</td><td>' + planName(l.p) + '</td><td class="num">' + fmt(l.reads) + '</td><td>' + v + '</td></tr>';
  }).join('') || '<tr><td colspan="4" class="note">No calls yet.</td></tr>';
}
function snRun(i){
  const x = ST[i]; let p, compiled = false;
  if (snRecompile || !snCache){ p = bestPlan(x.r); compiled = true; if (!snRecompile) snCache = {p, s:x.s}; }
  else p = snCache.p;
  snLog.unshift({n:++snN, s:x.s, p, reads:planReads(p, x.r), best:planReads(bestPlan(x.r), x.r), compiled});
  snRender();
}
$('#snBars').addEventListener('click', e => { const b = e.target.closest('.runbtn'); if (b) snRun(+b.dataset.i); });
$('#snClear').addEventListener('click', () => { snCache = null; snRender(); });
seg($('#sn .seg'), v => { snRecompile = v === 'on'; snRender(); });
snRun(3); snRun(0); snRun(1);

/* ---------- key lookup ---------- */
const klDots = $('#klDots');
for (let i = 0; i < 6; i++){
  const c = document.createElementNS(NS, 'circle');
  c.setAttribute('cx', 236); c.setAttribute('cy', 95); c.setAttribute('r', 5);
  c.setAttribute('class', 'dot' + (RM ? '' : ' anim'));
  c.style.animationDelay = (i * 0.3) + 's';
  if (RM) c.setAttribute('cx', 236 + i * 32);
  klDots.appendChild(c);
}
function klSet(v){
  const cov = v === 'yes';
  $('#klInc').style.visibility = cov ? 'visible' : 'hidden';
  klDots.style.display = cov ? 'none' : '';
  $('#klRight').setAttribute('class', cov ? 'faded' : '');
  $('#klLbl').textContent = cov ? 'not touched' : 'Key Lookup × 500 rows';
  $('#klPlan').textContent = cov ? 'Index Seek' : 'Seek → Nested Loops → Key Lookup';
  $('#klReads').textContent = cov ? '5' : '1,503';
}
seg($('#kl .seg'), klSet); klSet('no');

/* ---------- temp vs var ---------- */
const TV = {
  v1:{e:1, s:'loops', t:12.4, note:'Before SQL Server 2019, a table variable has no statistics, so SQL Server always guesses it holds 1 row.'},
  v2:{e:50000, s:'hash', t:0.3, note:'From SQL Server 2019 (compatibility level 150+), the real row count is used when the query first compiles. It still has no column statistics, so a filter on its columns is still a guess.'},
  t:{e:50000, s:'hash', t:0.3, note:'A #temp table keeps real statistics, so the guess matches reality. Prefer #temp for anything over a few hundred rows.'}};
const STRAT = {
  loops:{n:'Nested Loops', d:'Look up each row one at a time. Perfect for 1 row. For 50,000 rows it means 50,000 separate lookups.'},
  hash:{n:'Hash Match', d:'Build a quick lookup table once, then match everything in a single pass. Best when there are lots of rows.'}};
let tvMode = 'v1', tvGen = 0;
$('#tvAct').innerHTML = '<i></i>'.repeat(50);
function tvPaint(p){
  const t = TV[tvMode], S = STRAT[t.s], wrong = t.e === 1;
  $('#tvExp').className = 'dots ' + (wrong ? 'exp' : 'ok');
  $('#tvExp').innerHTML = '<i></i>'.repeat(wrong ? 1 : 50);
  $('#tvExpN').textContent = wrong ? '1 row (a guess)' : '50,000 rows';
  $('#tvExpN').style.color = wrong ? 'var(--hot)' : 'var(--good)';
  $('#tvStrat').innerHTML = '<div class="nm" style="color:' + (wrong ? 'var(--bad)' : 'var(--good)') + '">' + S.n + '</div><p>' + S.d + '</p>';
  const w = p * t.t / 12.4 * 100;
  $('#tvRes').innerHTML = '<div class="hbars"><div class="hbar"><span class="nm">Query time</span><div class="track"><div class="fill" style="transition:none;width:' + Math.max(0.5, w) + '%;background:var(--' + (wrong ? 'bad' : 'good') + ')"></div></div><span class="v">' + (p >= 1 ? t.t + ' s' : '…') + '</span></div></div>' +
    (p >= 1 ? '<p class="verdict ' + (wrong ? 'bad' : 'good') + '" style="margin-top:8px">' + (wrong ? 'Wrong guess → wrong strategy → slow query.' : 'Right guess → right strategy → fast query.') + '</p>' : '') +
    '<p class="note" style="margin-top:4px">' + esc(t.note) + '</p>';
}
seg($('#tv .seg'), v => { tvMode = v; tvGen++; tvPaint(1); });
$('#tvRun').addEventListener('click', async () => {
  const g = ++tvGen, slow = TV[tvMode].e === 1, steps = slow ? 30 : 3;
  for (let i = 0; i <= steps; i++){ tvPaint(i / steps); await wait(100); if (g !== tvGen) return; }
});
tvPaint(1);

/* ---------- XACT_ABORT ---------- */
const XS = [
  "BEGIN TRAN;",
  "INSERT dbo.Loan (LoanId, Amount) VALUES (5521, 450000);",
  "INSERT dbo.Fee (LoanId, FeeCode) VALUES (5521, 'XX');",
  "UPDATE dbo.Account SET Balance = Balance - 450000 WHERE AccountId = 9;",
  "COMMIT;"];
let xaMode = 'off', xaGen = 0;
function xaPaint(st, msgs, state, verdict){
  $('#xaStmts').innerHTML = '<div class="stmt"><span class="src">SET XACT_ABORT ' + xaMode.toUpperCase() + ';</span><span class="pill mute">setting</span></div>' +
    XS.map((s,i) => {
      const k = st[i] || '';
      const pill = k === 'ok' ? '<span class="pill good">OK</span>' : k === 'err' ? '<span class="pill bad">ERROR</span>' : k === 'skip' ? '<span class="pill mute">not run</span>' : k === 'run' ? '<span class="pill">running</span>' : '';
      return '<div class="stmt ' + k + '"><span class="src">' + hl(s) + '</span>' + pill + (msgs[i] ? '<div class="msg">' + esc(msgs[i]) + '</div>' : '') + '</div>';
    }).join('');
  $('#xaState').innerHTML = '<div><div class="k">dbo.Loan</div><div class="v">' + state.loan + ' row' + (state.loan === 1 ? '' : 's') + '</div></div><div><div class="k">dbo.Fee</div><div class="v">' + state.fee + ' rows</div></div><div><div class="k">Account 9 balance</div><div class="v">' + fmt(state.bal) + '</div></div>';
  $('#xaVerdict').className = 'verdict ' + (verdict ? verdict.c : '');
  $('#xaVerdict').textContent = verdict ? verdict.t : '';
}
const XA0 = {loan:0, fee:0, bal:1000000};
const xaMsgFk = "Msg 547: The INSERT statement conflicted with the FOREIGN KEY constraint \"FK_Fee_FeeCode\".";
function xaPlan(){
  if (xaMode === 'off') return {st:['ok','ok','err','ok','ok'], msgs:{2: xaMsgFk + ' The statement has been terminated.'}, end:{loan:1, fee:0, bal:550000}, v:{c:'bad', t:'Committed half a loan: the loan and the balance change are saved, the fee is missing.'}};
  return {st:['ok','ok','err','skip','skip'], msgs:{2: xaMsgFk + ' Batch aborted, transaction rolled back.'}, end:XA0, v:{c:'good', t:'All or nothing: the whole transaction rolled back, so the data is consistent.'}};
}
function xaFinal(){ const p = xaPlan(); xaPaint(p.st, p.msgs, p.end, p.v); }
seg($('#xa .seg'), v => { xaMode = v; xaGen++; xaFinal(); });
$('#xaRun').addEventListener('click', async () => {
  const g = ++xaGen, p = xaPlan(); const st = [], msgs = {}; let s = Object.assign({}, XA0);
  for (let i = 0; i < XS.length; i++){
    st[i] = p.st[i] === 'skip' ? 'skip' : 'run'; xaPaint(st, msgs, s, null);
    await wait(p.st[i] === 'skip' ? 200 : 600); if (g !== xaGen) return;
    st[i] = p.st[i]; if (p.msgs[i]) msgs[i] = p.msgs[i];
    if (st[i] === 'ok'){ if (i === 1) s.loan = 1; if (i === 3) s.bal = 550000; }
    if (st[i] === 'err' && xaMode === 'on') s = Object.assign({}, XA0);
    xaPaint(st, msgs, s, null);
  }
  xaPaint(st, msgs, p.end, p.v);
});
xaFinal();

/* ---------- RCSI timeline ---------- */
let rcMode = 'lock', rcGen = 0;
const RC = {
  lock:{w:[0,7,'editing Loan 5521 (row locked)'], r:[[2,7,'wait','waiting… 5 s'],[7,9,'rd',"reads 'Approved'"]], n:'The writer starts changing Loan 5521 from Submitted to Approved, which locks the row. At 2 s the reader asks for the row and has to wait. At 7 s the writer saves (COMMIT), the lock comes off, and the reader finally sees the new value, Approved. 5 seconds wasted waiting.'},
  rcsi:{w:[0,7,'editing Loan 5521 (row locked)'], r:[[2,4.5,'rd',"reads 'Submitted'"]], n:'Same edit, same lock. But at 2 s the reader is handed the last saved copy straight away and sees Submitted, the value before the edit. No waiting. Once the writer has saved, the reader\'s next read shows Approved.'}};
function rcDraw(upTo){
  const R = RC[rcMode];
  const bar = (a,b,cls,txt) => { const L = a, Rr = Math.min(b, upTo); if (Rr <= L) return ''; return '<div class="seg-bar ' + cls + '" style="left:' + (L*10) + '%;width:' + ((Rr-L)*10) + '%">' + esc(txt) + '</div>'; };
  $('#rcW').innerHTML = bar(R.w[0], R.w[1], 'w', R.w[2]) + (upTo < 10 ? '<div class="playhead" style="left:' + (upTo*10) + '%"></div>' : '');
  $('#rcR').innerHTML = R.r.map(x => bar(x[0], x[1], x[2], x[3])).join('') + (upTo < 10 ? '<div class="playhead" style="left:' + (upTo*10) + '%"></div>' : '');
  $('#rcNote').textContent = R.n;
}
seg($('#rc .seg'), v => { rcMode = v; rcGen++; rcDraw(10); });
$('#rcPlay').addEventListener('click', async () => {
  const g = ++rcGen;
  for (let t = 0; t <= 10.001; t += 0.25){ rcDraw(t); await wait(70); if (g !== rcGen) return; }
  rcDraw(10);
});
rcDraw(10);

/* ---------- idempotent deploy ---------- */
const DP = [
  {raw:"ALTER TABLE dbo.Loan ADD NewCol INT NULL;", guard:"IF COL_LENGTH('dbo.Loan','NewCol') IS NULL ALTER TABLE …", err:"Msg 2705: Column names in each table must be unique. Column name 'NewCol' in table 'dbo.Loan' is specified more than once."},
  {raw:"CREATE INDEX IX_Loan_Status ON dbo.Loan (Status);", guard:"IF NOT EXISTS (… sys.indexes …) CREATE INDEX …", err:"Msg 1913: The operation failed because an index or statistics with name 'IX_Loan_Status' already exists on table 'dbo.Loan'."},
  {raw:"INSERT dbo.LoanStatus (Code, Description) VALUES ('WD','Withdrawn');", guard:"IF NOT EXISTS (… Code = 'WD') INSERT …", err:"Msg 2627: Violation of PRIMARY KEY constraint 'PK_LoanStatus'. Cannot insert duplicate key."}];
let dpMode = 'raw', dpApplied = false, dpRuns = 0, dpGen = 0;
function dpPaint(st, msgs, verdict){
  $('#dpStmts').innerHTML = DP.map((d,i) => {
    const k = st[i] || '';
    const pill = k === 'ok' ? '<span class="pill good">applied</span>' : k === 'skip' ? '<span class="pill mute">skipped: exists</span>' : k === 'err' ? '<span class="pill bad">FAILED</span>' : k === 'run' ? '<span class="pill">running</span>' : k === 'halt' ? '<span class="pill mute">not run</span>' : '<span class="pill mute">pending</span>';
    return '<div class="stmt ' + (k === 'halt' ? 'skip' : k === 'skip' ? '' : k) + '"><span class="src">' + hl(dpMode === 'raw' ? d.raw : d.guard) + '</span>' + pill + (msgs[i] ? '<div class="msg">' + esc(msgs[i]) + '</div>' : '') + '</div>';
  }).join('');
  $('#dpVerdict').className = 'verdict ' + (verdict ? verdict.c : '');
  $('#dpVerdict').textContent = verdict ? verdict.t : 'Fresh database. Nothing applied yet.';
}
seg($('#dp .seg'), v => { dpMode = v; dpGen++; dpApplied = false; dpRuns = 0; dpPaint([], {}, null); });
$('#dpReset').addEventListener('click', () => { dpGen++; dpApplied = false; dpRuns = 0; dpPaint([], {}, null); });
$('#dpRun').addEventListener('click', async () => {
  const g = ++dpGen; dpRuns++; const st = [], msgs = {};
  for (let i = 0; i < DP.length; i++){
    st[i] = 'run'; dpPaint(st, msgs, null); await wait(500); if (g !== dpGen) return;
    if (!dpApplied){ st[i] = 'ok'; }
    else if (dpMode === 'guard'){ st[i] = 'skip'; }
    else { st[i] = 'err'; msgs[i] = DP[i].err; for (let j = i + 1; j < DP.length; j++) st[j] = 'halt'; dpPaint(st, msgs, {c:'bad', t:'Run ' + dpRuns + ': pipeline failed. The database is fine, but the release is red and someone has to intervene.'}); return; }
    dpPaint(st, msgs, null);
  }
  const first = !dpApplied; dpApplied = true;
  dpPaint(st, msgs, first ? {c:'good', t:'Run ' + dpRuns + ': all changes applied. Click Run deploy again to simulate a re-deploy.'} : {c:'good', t:'Run ' + dpRuns + ': nothing to do, and the pipeline stays green. Safe to re-run any number of times.'});
});
dpPaint([], {}, null);

/* ---------- dynamic SQL ---------- */
const STATE_ROWS = {NSW:1200000, VIC:900000, QLD:600000, TAS:1200, NT:300};
const TOTAL = 2701500;
function dyRender(){
  const v = $('#dyIn').value;
  const q = v.indexOf("'");
  const pre = "SELECT * FROM dbo.Loan\nWHERE State = '";
  const a = q < 0 ? esc(pre + v + "'") : esc(pre + v.slice(0, q)) + '<span class="inj">' + esc(v.slice(q)) + "'</span>";
  $('#dyA').innerHTML = a;
  let ar;
  if (q < 0){ const n = STATE_ROWS[v.toUpperCase()] || 0; ar = '<span class="pill' + (n ? ' good' : ' mute') + '">' + fmt(n) + ' rows</span> <span class="note">Works for honest input, and compiles a new plan per distinct value.</span>'; }
  else if (/'\s*;\s*DROP\s+TABLE/i.test(v)) ar = '<span class="pill bad">dbo.Loan dropped</span> <span class="note">The quote closed the string and everything after it ran as code.</span>';
  else if (/'\s*OR\s+'?1'?\s*=\s*'?1/i.test(v)) ar = '<span class="pill bad">' + fmt(TOTAL) + ' rows</span> <span class="note">OR 1=1 is always true, and -- comments out the trailing quote.</span>';
  else ar = '<span class="pill hot">Msg 105</span> <span class="note">Unclosed quotation mark. The input broke the SQL text.</span>';
  $('#dyAr').innerHTML = ar;
  $('#dyB').innerHTML = esc("SELECT * FROM dbo.Loan\nWHERE State = @s\n-- @s = ") + '<span class="prm">' + esc("N'" + v.replace(/'/g, "''") + "'") + '</span>';
  const n = STATE_ROWS[v] || 0;
  $('#dyBr').innerHTML = '<span class="pill' + (n ? ' good' : ' mute') + '">' + fmt(n) + ' rows</span> <span class="note">' + (n ? 'Same answer, one reusable plan.' : 'The whole input is just a string to compare. No State is literally called that.') + '</span>';
  $('#dyParts').innerHTML = dyExplain(v);
}
$('#dyIn').addEventListener('input', dyRender);
$$('#dy [data-p]').forEach(b => b.addEventListener('click', () => { $('#dyIn').value = b.dataset.p; dyRender(); }));
dyRender();

/* ---------- log chart ---------- */
const lg = $('#lgSvg');
const X0 = 46, X1 = 606, Y0 = 196, Y1 = 16;
const sx = t => X0 + (X1 - X0) * t / 100, sy = p => Y0 - (Y0 - Y1) * p / 100;
function lgBuild(){
  lg.innerHTML = '';
  [0,25,50,75,100].forEach(p => { mk('line', {class:'grid', x1:X0, x2:X1, y1:sy(p), y2:sy(p)}, lg); const t = mk('text', {class:'ax', x:X0 - 6, y:sy(p) + 3, 'text-anchor':'end'}, lg); t.textContent = p + '%'; });
  [0,20,40,60,80,100].forEach(t => { const e = mk('text', {class:'ax', x:sx(t), y:Y0 + 16, 'text-anchor':'middle'}, lg); e.textContent = t + ' min'; });
  const p1 = [], p2 = [];
  for (let t = 0; t <= 100; t += 1){ p1.push([t, t <= 62 ? t / 62 * 100 : 100]); }
  let lvl = 2; p2.push([0, lvl]);
  for (let t = 0; t < 100; t += 6){ p2.push([t + 5, 16]); p2.push([t + 6, 2]); }
  const pts = a => a.map(([t,p]) => sx(Math.min(t,100)).toFixed(1) + ',' + sy(p).toFixed(1)).join(' ');
  const s2 = mk('polyline', {class:'s2', points:pts(p2)}, lg);
  const s1 = mk('polyline', {class:'s1', points:pts(p1)}, lg);
  const m = mk('text', {class:'mk', x:sx(63), y:sy(100) + 16}, lg); m.textContent = 'Msg 9002: log full → rollback';
  return [s1, s2, m];
}
function lgPlay(){
  const [s1, s2, m] = lgBuild();
  if (RM) return;
  [s1, s2].forEach(s => { const L = s.getTotalLength(); s.style.strokeDasharray = L; s.style.strokeDashoffset = L; s.getBoundingClientRect(); s.style.transition = 'stroke-dashoffset 3.2s linear'; s.style.strokeDashoffset = 0; });
  m.style.opacity = 0; m.style.transition = 'opacity .4s 2s'; requestAnimationFrame(() => m.style.opacity = 1);
}
$('#lgPlay').addEventListener('click', lgPlay);
lgBuild();

/* ---------- temporal ---------- */
// slider unit = 6 hours from 01/03/2026 00:00, max 56 = 15/03/2026
const VERS = [
  {s:'Draft',     from:1.5,  fromTxt:'2026-03-01 09:00', cls:'v1'},
  {s:'Submitted', from:14.4, fromTxt:'2026-03-04 14:30', cls:'v2'},
  {s:'Approved',  from:41.7, fromTxt:'2026-03-11 10:05', cls:'v3'}];
const pad = n => String(n).padStart(2, '0');
function tTxt(u){ const h = u * 6; const d = 1 + Math.floor(h / 24); return '2026-03-' + pad(d) + 'T' + pad(h % 24) + ':00'; }
$('#tpBar').innerHTML = '<div class="v0" style="width:' + (1.5/56*100) + '%"></div>' + VERS.map((v,i) => { const to = i < 2 ? VERS[i+1].from : 56; return '<div class="' + v.cls + '" style="width:' + ((to - v.from)/56*100) + '%">' + v.s + '</div>'; }).join('');
function tpRender(){
  const u = +$('#tpRange').value; const at = tTxt(u);
  $('#tpSql').innerHTML = hl("SELECT LoanId, Status, ValidFrom, ValidTo\nFROM dbo.Loan FOR SYSTEM_TIME AS OF '" + at + "'\nWHERE LoanId = 5521;");
  let idx = -1; VERS.forEach((v,i) => { if (u >= v.from) idx = i; });
  if (idx < 0){ $('#tpRes').innerHTML = '<tr><td colspan="4" class="note">0 rows. The loan didn\'t exist yet.</td></tr>'; return; }
  const v = VERS[idx]; const to = idx < 2 ? VERS[idx+1].fromTxt : '9999-12-31 23:59';
  $('#tpRes').innerHTML = '<tr><td>5521</td><td><span class="pill ' + (idx === 2 ? 'good' : idx === 1 ? 'hot' : '') + '">' + v.s + '</span></td><td>' + v.fromTxt + '</td><td>' + to + '</td></tr>';
}
$('#tpRange').addEventListener('input', tpRender);
tpRender();

/* ---------- speed ladder ---------- */
const CURSOR_SQL = `DECLARE c CURSOR FOR
    SELECT LoanId, Balance FROM dbo.Loan
    WHERE YEAR(DueDate) = 2026 AND Status = 'Arrears';
OPEN c;
FETCH NEXT FROM c INTO @LoanId, @Balance;
WHILE @@FETCH_STATUS = 0
BEGIN
    INSERT #Report (LoanId, Balance, DaysLate)
    VALUES (@LoanId, @Balance, dbo.fn_DaysLate(@LoanId));  -- runs 9,000 times
    FETCH NEXT FROM c INTO @LoanId, @Balance;
END
CLOSE c; DEALLOCATE c;`;
const LAD = [
  {t:'Starting point: cursor loop, YEAR() filter, scalar function', ms:38400, r:1912000,
   why:'It works, but it is slow. It walks through about 9,000 overdue loans one at a time, filters dates with YEAR() (so no index can help), and calls a function separately for every loan.',
   after:CURSOR_SQL},
  {t:'Replace the cursor loop with one INSERT … SELECT', ms:4100, r:212000,
   why:'One statement instead of about 18,000 small ones (a FETCH and an INSERT per loan). SQL Server stops paying the set-up cost of a statement for every row, and can pick an efficient way to handle all the rows together.',
   before:CURSOR_SQL,
   after:`INSERT #Report (LoanId, Balance, DaysLate)
SELECT l.LoanId, l.Balance, dbo.fn_DaysLate(l.LoanId)
FROM dbo.Loan l
WHERE YEAR(l.DueDate) = 2026 AND l.Status = 'Arrears';`},
  {t:'Make the date filter sargable', ms:820, r:41800,
   why:'YEAR(DueDate) makes SQL Server work out the year for every loan before it can compare. A plain date range lets it jump straight to 2026 in the index, like the B-tree demo in Sargability.',
   before:`WHERE YEAR(l.DueDate) = 2026
  AND l.Status = 'Arrears';`,
   after:`WHERE l.DueDate >= '20260101'
  AND l.DueDate <  '20270101'
  AND l.Status = 'Arrears';`},
  {t:'Swap the scalar function for an inline function', ms:310, r:41800,
   why:'A scalar function is called separately for every row, like phoning someone 9,000 times with one question each. An inline table-valued function gets merged into the main query, so SQL Server answers all 9,000 in one go. Pages read stay the same, but the CPU work drops.',
   before:`SELECT l.LoanId, l.Balance,
       dbo.fn_DaysLate(l.LoanId)
FROM dbo.Loan l`,
   after:`SELECT l.LoanId, l.Balance, d.DaysLate
FROM dbo.Loan l
CROSS APPLY dbo.tvf_DaysLate(l.LoanId) d`},
  {t:'Add a covering index', ms:38, r:2950,
   why:'The new index is sorted by Status, then DueDate, and also carries Balance. SQL Server jumps straight to "Arrears, 2026", reads just those few pages, and never has to open the main table.',
   before:`-- no suitable index:
-- SQL Server reads the whole dbo.Loan table`,
   after:`CREATE INDEX IX_Loan_Status_DueDate
ON dbo.Loan (Status, DueDate)
INCLUDE (Balance);`}];
const msTxt = ms => ms >= 1000 ? (ms / 1000).toFixed(1) + ' s' : ms + ' ms';
const spd = x => x >= 10 ? Math.round(x) + '×' : x.toFixed(1) + '×';
const codeBlock = src => '<pre class="code"><code>' + hl(src) + '</code></pre>';
let ls = LAD.length - 1, lgen = 0;
function ldRender(){
  $('#ldSteps').innerHTML = LAD.map((s,i) => '<li><button type="button" class="step' + (i <= ls ? ' on' : '') + (i === ls ? ' cur' : '') + '" data-i="' + i + '"><span class="ck">' + (i === 0 ? '●' : (i <= ls ? '✓' : '○')) + '</span><span>' + (i === 0 ? '' : 'Fix ' + i + ': ') + esc(s.t) + '</span></button></li>').join('');
  const c = LAD[ls], b = LAD[0];
  $('#ldX').textContent = ls === 0 ? '38.4 s' : Math.round(b.ms / c.ms).toLocaleString('en-AU') + '× faster';
  $('#ldXN').textContent = ls === 0 ? 'to run, before any fixes. Click Apply next fix.' : 'From ' + msTxt(b.ms) + ' down to ' + msTxt(c.ms) + ' after ' + ls + ' fix' + (ls > 1 ? 'es' : '') + '.';
  $('#ldTbl').innerHTML = LAD.slice(0, ls + 1).map((s,i) => {
    let sp = '<span class="note">—</span>';
    if (i > 0) sp = '<span class="pill good">' + spd(LAD[i-1].ms / s.ms) + ' faster</span>' + (s.r === LAD[i-1].r ? ' <span class="note">(less CPU, same pages)</span>' : '');
    return '<tr' + (i === ls ? ' class="is-cur"' : '') + '><td>' + (i === 0 ? 'Start' : 'Fix ' + i) + '</td><td class="num">' + msTxt(s.ms) + '</td><td class="num">' + fmt(s.r) + '</td><td>' + sp + '</td></tr>';
  }).join('');
  const s = LAD[ls];
  $('#ldChange').innerHTML = '<h4>' + (ls === 0 ? 'The starting code' : 'What changed in fix ' + ls + ': ' + esc(s.t)) + '</h4><p>' + esc(s.why) + '</p>' +
    (s.before ? '<div class="pair"><div><div class="lbl bad">Before</div>' + codeBlock(s.before) + '</div><div><div class="lbl good">After</div>' + codeBlock(s.after) + '</div></div>' : codeBlock(s.after));
  $('#ldNext').disabled = ls >= LAD.length - 1;
  $('#ldNext').style.opacity = ls >= LAD.length - 1 ? .5 : 1;
}
$('#ldSteps').addEventListener('click', e => { const b = e.target.closest('button[data-i]'); if (!b) return; lgen++; ls = +b.dataset.i; ldRender(); });
$('#ldNext').addEventListener('click', () => { lgen++; if (ls < LAD.length - 1){ ls++; ldRender(); } });
$('#ldReset').addEventListener('click', () => { lgen++; ls = 0; ldRender(); });
$('#ldPlay').addEventListener('click', async () => {
  const g = ++lgen; ls = 0; ldRender();
  for (let i = 1; i < LAD.length; i++){ await wait(2200); if (g !== lgen) return; ls = i; ldRender(); }
});
ldRender();

/* ---------- RBAR vs set ---------- */
const rbGrid = $('#rbGrid'); let rbGen = 0;
rbGrid.innerHTML = '<i></i>'.repeat(60);
const cells = $$('i', rbGrid);
function rbFill(n, set){ cells.forEach((c,i) => { c.className = i < n ? ('on' + (set ? ' set' : '')) : ''; }); }
$('#rbCur').addEventListener('click', async () => {
  const g = ++rbGen;
  for (let i = 1; i <= 60; i++){
    rbFill(i, false);
    $('#rbStmts').textContent = fmt(Math.round(i / 60 * 50000));
    $('#rbTime').textContent = (i / 60 * 31.8).toFixed(1) + ' s';
    await wait(55); if (g !== rbGen) return;
  }
});
$('#rbSet').addEventListener('click', async () => {
  const g = ++rbGen; rbFill(0, true); $('#rbStmts').textContent = '1'; $('#rbTime').textContent = '…';
  await wait(250); if (g !== rbGen) return;
  rbFill(60, true); $('#rbTime').textContent = '0.4 s';
});
rbFill(60, true); $('#rbStmts').textContent = '1'; $('#rbTime').textContent = '0.4 s';

/* ---------- phone book: seek vs scan ---------- */
const AZ = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ'.split('');
$('#pbBook').innerHTML = AZ.map(l => '<i>' + l + '</i>').join('');
$('#pbTabs').innerHTML = ['A–F','G–M','N–S','T–Z'].map(t => '<i>' + t + '</i>').join('');
const pbL = $$('#pbBook i'), pbT = $$('#pbTabs i');
let pbMode = 'scan', pbGen = 0;
function pbClear(){ pbL.forEach(e => e.className = ''); pbT.forEach(e => e.className = ''); }
function pbFinal(){
  pbClear();
  if (pbMode === 'scan'){ pbL.forEach(e => e.className = 'read'); pbL[13].className = 'hit'; $('#pbReads').textContent = String(pbL.length); }
  else { pbT[2].className = 'read'; pbL[13].className = 'hit'; $('#pbReads').textContent = '2'; }
  $('#pbMsg').textContent = pbMode === 'scan'
    ? 'Scan: turn every page from A to Z. It passes Nguyen on page 14 but keeps going, because a scan doesn’t use the sort order to know there are no more further on. 26 pages.'
    : 'Seek: read the tabs (1 page), then jump straight to N (1 page). 2 pages, and it stays small however big the book gets.';
}
seg($('#pb .seg'), v => { pbMode = v; pbGen++; pbFinal(); });
$('#pbRun').addEventListener('click', async () => {
  const g = ++pbGen; pbClear(); let n = 0; $('#pbReads').textContent = '0';
  if (pbMode === 'scan'){
    for (let i = 0; i < pbL.length; i++){ pbL[i].className = i === 13 ? 'hit' : 'read'; $('#pbReads').textContent = ++n; await wait(120); if (g !== pbGen) return; }
  } else {
    pbT[2].className = 'read'; $('#pbReads').textContent = ++n; await wait(600); if (g !== pbGen) return;
    pbL[13].className = 'hit'; $('#pbReads').textContent = ++n; await wait(300); if (g !== pbGen) return;
  }
  pbFinal();
});
pbFinal();

/* ---------- paging ---------- */
$('#pgStrip').innerHTML = '<i></i>'.repeat(50);
const pgCells = $$('#pgStrip i'); let pgMode = 'offset';
function pgRender(){
  const p = +$('#pgR').value;
  $('#pgN').textContent = p;
  pgCells.forEach((c,i) => { c.className = i < p - 1 ? (pgMode === 'offset' ? 'skip' : '') : (i === p - 1 ? 'show' : ''); });
  const read = pgMode === 'offset' ? p * 20 : 20;
  $('#pgRead').textContent = fmt(read);
  $('#pgWaste').textContent = fmt(read - 20);
}
seg($('#pg .seg'), v => { pgMode = v; pgRender(); });
$('#pgR').addEventListener('input', pgRender);
pgRender();

/* ---------- deadlock ---------- */
const DL = {
  bad:[
    {e:{aL:'hold'}, m:'Session A updates dbo.Loan, and SQL Server locks that row for A.'},
    {e:{aL:'hold', bF:'hold'}, m:'Meanwhile session B updates dbo.Fee and locks that row for B.'},
    {e:{aL:'hold', bF:'hold', aF:'want'}, s:{A:'wait'}, m:'A now needs the Fee row. B holds it, so A waits.'},
    {e:{aL:'hold', bF:'hold', aF:'want', bL:'want'}, s:{A:'wait', B:'wait'}, m:'B now needs the Loan row. A holds it, so B waits. Each is waiting for the other, a circle nobody can break: this is the deadlock.'},
    {e:{aL:'hold', aF:'hold'}, s:{A:'done', B:'victim'}, m:'SQL Server spots the circle and kills one session, the victim. B gets error 1205 and is rolled back. A takes the Fee row and finishes. B must retry.'}],
  good:[
    {e:{aL:'hold'}, m:'Session A updates dbo.Loan first and locks that row.'},
    {e:{aL:'hold', bL:'want'}, s:{B:'wait'}, m:'Session B also starts with dbo.Loan. A has it, so B waits in line, and B holds nothing yet.'},
    {e:{aL:'hold', aF:'hold', bL:'want'}, s:{B:'wait'}, m:'A takes the Fee row too. Nobody is in its way.'},
    {e:{bL:'hold'}, s:{A:'done'}, m:'A commits and releases both rows. B gets the Loan row.'},
    {e:{bL:'hold', bF:'hold'}, s:{A:'done', B:'done'}, m:'B takes the Fee row and commits. Same order means a queue, never a circle.'}]};
let dlMode = 'bad', dlStep = 3, dlGen = 0;
function dlRender(){
  const s = DL[dlMode][dlStep];
  ['aL','aF','bL','bF'].forEach(k => $('#dl_' + k).setAttribute('class', s.e[k] || ''));
  ['A','B'].forEach(k => $('#dl' + k).setAttribute('class', (s.s && s.s[k]) || ''));
  $('#dlMsg').innerHTML = '<b>Step ' + (dlStep + 1) + ' of ' + DL[dlMode].length + '</b>' + esc(s.m);
}
seg($('#dl .seg'), v => { dlMode = v; dlGen++; dlStep = 0; dlRender(); });
$('#dlNext').addEventListener('click', () => { dlGen++; dlStep = (dlStep + 1) % DL[dlMode].length; dlRender(); });
$('#dlPlay').addEventListener('click', async () => {
  const g = ++dlGen;
  for (let i = 0; i < DL[dlMode].length; i++){ dlStep = i; dlRender(); await wait(2200); if (g !== dlGen) return; }
});
dlRender();

/* ---------- gaps and islands ---------- */
const MN = ['Jan','Feb','Mar','Apr','May','Jun','Jul','Aug','Sep','Oct','Nov','Dec'];
const PAID = [0,1,2,4,5,8,9,10,11];
const GRPS = []; PAID.forEach((m,i) => { const g = m - (i + 1); if (!GRPS.includes(g)) GRPS.push(g); });
const ISC = ['accent','hot','good'];
const IS_MSG = [
  'Start: the months this loan was paid on time. April, July and August are missing. Where are the streaks?',
  'Step 1: turn each month into a number, counting months since January (Jan = 0).',
  'Step 2: number the rows 1, 2, 3… in date order. This is ROW_NUMBER().',
  'Step 3: subtract. Inside a streak both numbers rise by 1 together, so the difference stays the same. Same colour = same streak.'];
let isStep = 3, isGen = 0;
function isRender(){
  let h = '<thead><tr><th>Month paid</th>' + (isStep >= 1 ? '<th class="num">MonthNo</th>' : '') + (isStep >= 2 ? '<th class="num">rn</th>' : '') + (isStep >= 3 ? '<th class="num">MonthNo − rn</th>' : '') + '</tr></thead><tbody>';
  PAID.forEach((m,i) => {
    const g = m - (i + 1), c = isStep >= 3 ? 'isl' + GRPS.indexOf(g) : '';
    h += '<tr><td class="' + c + '">' + MN[m] + ' 2026</td>' + (isStep >= 1 ? '<td class="num">' + m + '</td>' : '') + (isStep >= 2 ? '<td class="num">' + (i + 1) + '</td>' : '') + (isStep >= 3 ? '<td class="num res ' + c + '">' + g + '</td>' : '') + '</tr>';
  });
  $('#isTbl').innerHTML = h + '</tbody>';
  $('#isMsg').innerHTML = '<b>Step ' + isStep + ' of 3</b>' + esc(IS_MSG[isStep]);
  $('#isOut').innerHTML = isStep >= 3
    ? '<span class="note">Streaks found:</span> ' + GRPS.map((g,k) => { const ms = PAID.filter((m,i) => m - (i + 1) === g); return '<span class="pill" style="background:var(--' + ISC[k] + '-soft);color:var(--' + ISC[k] + ')">' + MN[ms[0]] + '–' + MN[ms[ms.length - 1]] + ' · ' + ms.length + ' months</span>'; }).join(' ')
    : '<span class="note">Streaks appear after step 3.</span>';
}
$('#isNext').addEventListener('click', () => { isGen++; isStep = (isStep + 1) % 4; isRender(); });
$('#isPlay').addEventListener('click', async () => {
  const g = ++isGen;
  for (let i = 0; i < 4; i++){ isStep = i; isRender(); await wait(1800); if (g !== isGen) return; }
});
isRender();

/* ---------- recursive CTE tree ---------- */
const BR = [
  {id:1, n:'Head Aggregator', p:0, l:0, x:300},
  {id:2, n:'Broker North', p:1, l:1, x:160},
  {id:3, n:'Broker South', p:1, l:1, x:440},
  {id:4, n:'Sub-broker A', p:2, l:2, x:90},
  {id:5, n:'Sub-broker B', p:2, l:2, x:230},
  {id:6, n:'Sub-broker C', p:3, l:2, x:440},
  {id:7, n:'Trainee D', p:4, l:3, x:90}];
const trSvg = $('#trSvg'), trG = {};
const ty = l => 14 + l * 62;
BR.forEach(b => { if (b.p){ const P = BR.find(x => x.id === b.p); mk('line', {x1:P.x, y1:ty(P.l) + 34, x2:b.x, y2:ty(b.l)}, trSvg); } });
BR.forEach(b => { const g = mk('g', {}, trSvg); mk('rect', {x:b.x - 64, y:ty(b.l), width:128, height:34, rx:6}, g); mk('text', {x:b.x, y:ty(b.l) + 21}, g).textContent = b.n; trG[b.id] = g; });
const TR_MSG = [
  'Anchor: fetch the top of the tree, the row with no parent (ParentId IS NULL). 1 row.',
  'Pass 1: find everyone whose parent was found in the last pass. 2 new rows.',
  'Pass 2: the children of those. 3 new rows.',
  'Pass 3: 1 new row.',
  'Pass 4: finds nobody new, so the recursion stops. 7 rows in total, each tagged with its level.'];
let trPass = 4, trGen = 0;
function trRender(){
  BR.forEach(b => trG[b.id].setAttribute('class', trPass === 4 || b.l < trPass ? 'on' : (b.l === trPass ? 'new' : '')));
  $('#trMsg').innerHTML = '<b>' + (trPass === 0 ? 'Anchor' : 'Pass ' + trPass) + '</b>' + esc(TR_MSG[trPass]);
  $('#trRes').innerHTML = BR.filter(b => b.l <= trPass).map(b => '<tr' + (b.l === trPass ? ' class="is-cur"' : '') + '><td>' + esc(b.n) + '</td><td class="num">' + b.l + '</td></tr>').join('');
}
$('#trNext').addEventListener('click', () => { trGen++; trPass = (trPass + 1) % 5; trRender(); });
$('#trPlay').addEventListener('click', async () => {
  const g = ++trGen;
  for (let i = 0; i < 5; i++){ trPass = i; trRender(); await wait(1600); if (g !== trGen) return; }
});
trRender();

/* ---------- BETWEEN date trap ---------- */
function dtRender(){
  const m = +$('#dtR').value;
  $('#dtT').textContent = '31/03/2026 ' + pad(Math.floor(m / 60)) + ':' + pad(m % 60);
  $('#dtA').innerHTML = m === 0 ? '<span class="pill good">caught</span>' : '<span class="pill bad">missed</span>';
  $('#dtB').innerHTML = '<span class="pill good">caught</span>';
  $$('#dt .dtmark').forEach(e => e.style.left = 'calc(' + (m / 1439 * 100) + '% - 1px)');
}
$('#dtR').addEventListener('input', dtRender);
dtRender();

/* ---------- key column order ---------- */
function koRender(v){
  const items = [], S = ['A','C','O'];
  if (v === 'a') S.forEach(s => { for (let m = 1; m <= 8; m++) items.push({s, m}); });
  else for (let m = 1; m <= 8; m++) S.forEach(s => items.push({s, m}));
  let read = 0;
  $('#koStrip').innerHTML = items.map(it => {
    const match = it.s === 'O' && it.m >= 6;
    const inRange = v === 'a' ? match : it.m >= 6;
    if (inRange) read++;
    return '<i class="' + (match ? 'keep' : (inRange ? 'skip' : '')) + '">' + it.s + it.m + '</i>';
  }).join('');
  $('#koRead').textContent = read;
  $('#koNote').textContent = v === 'a'
    ? 'Sorted by Status first, so all the Open entries sit together, in date order. Jump to "Open, June" and read 3 entries in a row.'
    : 'Sorted by date first, so the Open entries are mixed in with Arrears and Closed. SQL Server can jump to June, but then has to read every status for every month and throw two-thirds away. With 10 statuses and years of data, it reads far more.';
}
seg($('#ko .seg'), koRender); koRender('a');

/* ---------- columnstore ---------- */
const CS_C = ['LoanId','PaidDate','Amount','Method','Notes','CreatedBy'];
const CS_R = [[5521,'03/01','2,140.00','DD','auto','sys'],[5522,'03/01','1,980.50','BPAY','','web'],[5530,'04/01','3,005.00','DD','late fee','sys'],[5531,'04/01','2,140.00','DD','','sys'],[5544,'05/01','890.00','EFT','partial','ops'],[5545,'05/01','2,140.00','DD','','sys'],[5561,'06/01','1,450.25','BPAY','','web'],[5562,'06/01','2,140.00','DD','','sys']];
$('#csGrid').innerHTML = CS_C.map(c => '<span class="h">' + c + '</span>').join('') + CS_R.map(r => r.map(v => '<span>' + (v === '' ? '&nbsp;' : esc(v)) + '</span>').join('')).join('');
const csCells = $$('#csGrid span:not(.h)');
let csMode = 'row', csGen = 0;
function csPaint(upTo){
  csCells.forEach((c,i) => {
    const r = Math.floor(i / 6), col = i % 6; let cls = '';
    if (csMode === 'row'){ if (r < upTo) cls = col === 2 ? 'use' : 'read'; }
    else if (col === 2 && upTo > 0) cls = 'use';
    c.className = cls;
  });
}
function csFinal(){
  csPaint(8);
  $('#csPct').textContent = csMode === 'row' ? '100%' : '≈ 2%';
  $('#csNote').textContent = csMode === 'row'
    ? 'Every column of every row was read just to add up one column. On 50 million repayments, that\'s the whole table.'
    : 'Only the Amount column was read. It\'s stored compressed (often about 10× smaller) and processed in batches of around 900 rows at a time. Totals over millions of rows often get 10× to 100× faster.';
}
seg($('#cs .seg'), v => { csMode = v; csGen++; csFinal(); });
$('#csRun').addEventListener('click', async () => {
  const g = ++csGen; csPaint(0); $('#csPct').textContent = '…';
  if (csMode === 'row'){ for (let r = 1; r <= 8; r++){ csPaint(r); await wait(280); if (g !== csGen) return; } }
  else { await wait(350); if (g !== csGen) return; csPaint(8); }
  csFinal();
});
csFinal();

/* ---------- dynamic SQL explainer ---------- */
function dyExplain(v){
  const q = v.indexOf("'");
  const row = (p, d) => '<div class="part"><code class="injc">' + esc(p) + '</code><span>' + d + '</span></div>';
  let h = '<b>How the concatenated query reads your input, piece by piece</b>';
  if (q < 0) return h + '<p class="note" style="margin-top:6px">There\'s no quote in the input, so nothing escapes the text. Safe this time, but only by luck.</p>';
  const rest = v.slice(q + 1);
  if (q > 0) h += row(v.slice(0, q), 'Ordinary text. Probably matches no State.');
  h += row("'", 'Closes the text early. From here on, SQL Server treats what you typed as <b>code</b>, not as a State name.');
  let known = false;
  if (/OR\s+'?1'?\s*=\s*'?1/i.test(rest)){ h += row('OR 1=1', '1 always equals 1, so this is true for every single row.'); known = true; }
  if (/;\s*DROP\s+TABLE/i.test(rest)){
    h += row(';', 'Ends the first command.');
    h += row(rest.replace(/^\s*;\s*/, '').replace(/\s*--.*$/, ''), 'A brand-new command the attacker chose: delete the whole table.');
    known = true;
  }
  if (rest.indexOf('--') >= 0){ h += row('--', 'Starts a comment. It hides your own closing quote, so the broken SQL still runs.'); known = true; }
  if (!known) h += row(rest, 'Leftover text that breaks the SQL, so it fails with an error.');
  return h + '<p class="note" style="margin-top:8px">In the parameterised version, the quote is doubled (<code>\'\'</code>), which means "a quote character inside the text". Nothing escapes, so it\'s just an odd State name.</p>';
}
dyRender();

/* ---------- quick win: scalar UDF ---------- */
function udfRender(m){
  let h = '';
  for (let w = 1; w <= 4; w++){
    const active = m === 'inline' || w === 1;
    let inner = '';
    if (!active) inner = '<span class="wk-idle">idle: not allowed to help</span>';
    else {
      if (m === 'scalar') inner += '<span class="wk-fn">fn()</span>';
      const n = m === 'inline' ? 3 : 1;
      for (let d = 0; d < n; d++){
        const delay = m === 'inline' ? d * 0.37 + w * 0.11 : 0;
        inner += '<i style="animation-delay:-' + delay.toFixed(2) + 's' + (RM ? ';left:' + (15 + d * 30) + '%' : '') + '"></i>';
      }
    }
    h += '<div class="wk' + (active ? '' : ' idle') + '"><span>worker ' + w + '</span><div class="wk-track ' + (m === 'inline' ? 'fast' : 'slow') + '">' + inner + '</div></div>';
  }
  $('#udfViz').innerHTML = h;
  $('#udfW').textContent = m === 'inline' ? '4, sharing the work' : '1 (forced)';
  $('#udfT').textContent = m === 'inline' ? '0.3 s' : '6.1 s';
}
seg($('#w-udf .seg'), udfRender); udfRender('scalar');

/* ---------- quick win: SELECT * ---------- */
const SCOLS = [['LoanId',4,1],['Status',10,1],['Balance',9,1],['Amount',9,0],['DueDate',3,0],['BorrowerId',4,0],['CreatedBy',40,0],['DocumentsXml',1950,0],['Notes',4000,0]];
function selRender(m){
  const star = m === 'star';
  $('#selCols').innerHTML = SCOLS.map(c => '<span class="chip' + (star || c[2] ? ' hit' : '') + '">' + c[0] + ' · ' + fmt(c[1]) + ' B</span>').join('');
  $('#selPage').innerHTML = star ? '<div class="rowfat">1 row (about 6 KB) fills most of the page</div>' : '<i class="rowthin"></i>'.repeat(40);
  $('#selCap').textContent = star ? 'One 8 KB page holds 1 row.' : 'One 8 KB page holds about 320 rows (only 40 drawn).';
  $('#selB').textContent = star ? '≈ 6,030' : '≈ 25';
  $('#selP').textContent = star ? '9,000' : '29';
}
seg($('#w-sel .seg'), selRender); selRender('star');

/* ---------- quick win: OR vs UNION ---------- */
['orT','orB','orG'].forEach(id => { $('#' + id).innerHTML = '<i></i>'.repeat(30); });
const ORH = {T:[4,17,26], B:[11,12], G:[20]};
let orMode = 'or', orGen = 0;
function orPaint(n){
  const T = $$('#orT i'), B = $$('#orB i'), G = $$('#orG i');
  T.concat(B, G).forEach(c => { c.className = ''; });
  if (orMode === 'or') T.forEach((c,i) => { if (i < n) c.className = ORH.T.includes(i) ? 'keep' : 'skip'; });
  else { if (n >= 1) ORH.B.forEach(i => { B[i].className = 'keep'; }); if (n >= 2) ORH.G.forEach(i => { G[i].className = 'keep'; }); }
  $$('#w-or .rowline').forEach((r,k) => { r.style.opacity = (orMode === 'or' ? k === 0 : k > 0) ? '1' : '.35'; });
}
function orFinal(){
  orPaint(orMode === 'or' ? 30 : 2);
  $('#orRead').textContent = orMode === 'or' ? '30 of 30' : '3';
  $('#orReal').textContent = orMode === 'or' ? '1,200,000 rows' : '≈ 6 rows';
}
seg($('#w-or .seg'), v => { orMode = v; orGen++; orFinal(); });
$('#orRun').addEventListener('click', async () => {
  const g = ++orGen; $('#orRead').textContent = '…'; $('#orReal').textContent = '…';
  const steps = orMode === 'or' ? 30 : 2;
  for (let i = 0; i <= steps; i++){ orPaint(i); await wait(orMode === 'or' ? 70 : 600); if (g !== orGen) return; }
  orFinal();
});
orFinal();

/* ---------- quick win: statistics ---------- */
const STA = [38,41,40,39,42,40,41,43,39,40,41,40.2];
$('#stHist').innerHTML = STA.map((a,i) => '<div class="col' + (i >= 10 ? ' q' : '') + '"><div class="act" style="height:' + (a / 45 * 100) + '%"></div><div class="est"></div></div>').join('');
$('#stLbl').innerHTML = ['Jan','Feb','Mar','Apr','May','Jun','Jul','Aug','Sep','Oct','Nov','Dec'].map(x => '<span>' + x + '</span>').join('');
let stMode = 'stale';
function stRender(){
  const fresh = stMode === 'fresh';
  $$('#stHist .est').forEach((e,i) => { const known = fresh || i < 10; e.style.height = (known ? STA[i] / 45 * 100 : 1.5) + '%'; e.classList.toggle('miss', !known); });
  $('#stEst').textContent = fresh ? '81,200 rows' : '1 row';
  $('#stEst').style.color = fresh ? 'var(--good)' : 'var(--hot)';
  $('#stPlan').textContent = fresh ? 'read in bulk' : 'look up one by one';
  $('#stTime').textContent = fresh ? '0.6 s' : '9.8 s';
}
seg($('#w-stats .seg'), v => { stMode = v; stRender(); });
stRender();

/* ---------- quick win: DISTINCT vs EXISTS ---------- */
const DS = {
  join:{l1:'JOIN makes', a:['L1 · fee a','L1 · fee b','L1 · fee c','L2 · fee d','L2 · fee e'], l2:'DISTINCT leaves', b:['L1','L2'], made:'5, then 3 thrown away', sort:'Yes, all 5 rows'},
  exists:{l1:'EXISTS checks', a:['L1 ✓ found fee a, stops','L2 ✓ found fee d, stops','L3 ✗ no fees'], l2:'Result', b:['L1','L2'], made:'2', sort:'No'}};
let dsMode = 'join', dsGen = 0;
function dsPaint(nA, nB, anim){
  const d = DS[dsMode];
  $('#dsL1').textContent = d.l1; $('#dsL2').textContent = d.l2;
  $('#dsA').innerHTML = d.a.slice(0, nA).map((x,i) => '<span class="chip' + (x.indexOf('✗') >= 0 ? ' null' : '') + (anim && i === nA - 1 ? ' pop' : '') + '">' + esc(x) + '</span>').join('');
  $('#dsB').innerHTML = d.b.slice(0, nB).map(x => '<span class="chip hit' + (anim ? ' pop' : '') + '">' + x + '</span>').join('');
  $('#dsMade').textContent = d.made; $('#dsSort').textContent = d.sort;
}
seg($('#w-ds .seg'), v => { dsMode = v; dsGen++; dsPaint(9, 9); });
$('#dsRun').addEventListener('click', async () => {
  const g = ++dsGen, d = DS[dsMode]; dsPaint(0, 0);
  for (let i = 1; i <= d.a.length; i++){ dsPaint(i, 0, true); await wait(420); if (g !== dsGen) return; }
  await wait(450); if (g !== dsGen) return;
  dsPaint(d.a.length, d.b.length, true);
});
dsPaint(9, 9);

/* ---------- quick win: parallelism ---------- */
const PQ = [{n:'Look up one loan', c:8}, {n:'Monthly arrears report', c:35}, {n:'Year-end interest run', c:420}];
function ptRender(){
  const t = +$('#ptR').value; $('#ptV').textContent = t;
  $('#ptRows').innerHTML = PQ.map(q => {
    const par = q.c > t; let v;
    if (q.c === 8) v = par ? '<span class="pill bad">8 workers for a tiny job: wasted effort</span>' : '<span class="pill good">1 worker: done instantly</span>';
    else if (q.c === 35) v = par ? '<span class="pill hot">8 workers: works, but hogs the CPUs</span>' : '<span class="pill good">1 worker: fine for a medium job</span>';
    else v = '<span class="pill good">8 workers: big job, worth it</span>';
    return '<div class="pt"><div>' + q.n + '<div class="cost">cost ' + q.c + (par ? ' &gt; ' : ' ≤ ') + t + '</div></div><div class="wdots">' + '<i></i>'.repeat(par ? 8 : 1) + '</div><div>' + v + '</div></div>';
  }).join('');
}
$('#ptR').addEventListener('input', ptRender); ptRender();

/* ---------- quick win: tempdb files ---------- */
function tdRender(m){
  const files = m === 'one' ? 1 : 4, per = 16 / files;
  let h = '';
  for (let f = 0; f < files; f++){
    let dots = '';
    for (let i = 0; i < per; i++) dots += '<i class="' + (i === 0 ? 'ok' : '') + '"></i>';
    h += '<div class="file">tempdev' + (f + 1) + '<div class="tq">' + dots + '</div></div>';
  }
  $('#tdFiles').innerHTML = h;
  $('#tdQ').textContent = (per - 1) + ' sessions waiting';
  $('#tdW').textContent = m === 'one' ? 'PAGELATCH_UP (queueing)' : 'barely any';
}
seg($('#w-td .seg'), tdRender); tdRender('one');

/* ---------- order of operations ---------- */
const OQ = [
  {t:"SELECT   BrokerId, COUNT(*) AS Loans", n:5},
  {t:"FROM     dbo.Loan", n:1},
  {t:"WHERE    Status = 'Settled'", n:2},
  {t:"GROUP BY BrokerId", n:3},
  {t:"HAVING   COUNT(*) >= 2", n:4},
  {t:"ORDER BY Loans DESC;", n:6}];
const OD = [[1,'B1','Settled'],[2,'B2','Settled'],[3,'B1','Settled'],[4,'B3','Declined'],[5,'B2','Settled'],[6,'B3','Settled'],[7,'B1','Draft'],[8,'B2','Settled']];
const OMSG = ['',
  'FROM: fetch every row of dbo.Loan. Nothing has been filtered yet.',
  'WHERE: throw away the rows that aren\'t Settled (loans 4 and 7). WHERE looks at one row at a time, before any grouping.',
  'GROUP BY: sort the remaining rows into one bucket per BrokerId.',
  'HAVING: throw away whole buckets with fewer than 2 loans (B3). HAVING looks at groups, after grouping.',
  'SELECT: work out the output columns, one row per bucket. The alias "Loans" is created here.',
  'ORDER BY: sort the output. It runs after SELECT, so it can use the alias Loans.'];
let oStep = 6, oGen = 0;
function oRender(){
  $('#oQuery').innerHTML = OQ.map(q => '<div class="oline' + (q.n === oStep ? ' cur' : (q.n < oStep ? ' done' : '')) + '"><span class="obadge">' + q.n + '</span><code>' + hl(q.t) + '</code></div>').join('');
  let h;
  if (oStep <= 2){
    h = '<table class="grid"><thead><tr><th class="num">LoanId</th><th>BrokerId</th><th>Status</th></tr></thead><tbody>' +
      OD.map(r => '<tr class="' + (oStep === 2 && r[2] !== 'Settled' ? 'struck' : '') + '"><td class="num">' + r[0] + '</td><td>' + r[1] + '</td><td>' + r[2] + '</td></tr>').join('') + '</tbody></table>';
  } else if (oStep <= 4){
    const g = {};
    OD.filter(r => r[2] === 'Settled').forEach(r => { (g[r[1]] = g[r[1]] || []).push(r[0]); });
    h = '<div class="buckets">' + Object.keys(g).map(b => '<div class="bucket' + (oStep === 4 && g[b].length < 2 ? ' struck' : '') + '"><b>' + b + '</b><div class="chips">' + g[b].map(id => '<span class="chip">' + id + '</span>').join('') + '</div><span class="note">' + g[b].length + ' loan' + (g[b].length > 1 ? 's' : '') + '</span></div>').join('') + '</div>';
  } else {
    const rows = oStep === 5 ? [['B1',2],['B2',3]] : [['B2',3],['B1',2]];
    h = '<table class="grid"><thead><tr><th>BrokerId</th><th class="num">Loans</th></tr></thead><tbody>' + rows.map(r => '<tr><td>' + r[0] + '</td><td class="num res">' + r[1] + '</td></tr>').join('') + '</tbody></table>';
  }
  $('#oData').innerHTML = h;
  $('#oMsg').innerHTML = '<b>Step ' + oStep + ' of 6</b>' + esc(OMSG[oStep]);
}
$('#oNext').addEventListener('click', () => { oGen++; oStep = oStep % 6 + 1; oRender(); });
$('#oPlay').addEventListener('click', async () => {
  const g = ++oGen;
  for (let i = 1; i <= 6; i++){ oStep = i; oRender(); await wait(2000); if (g !== oGen) return; }
});
oRender();

/* ---------- joins ---------- */
const JL = [[101,'B1'],[102,'B2'],[103,null],[104,'B9']];
const JB = [['B1','Alice',1],['B2','Bao',0],['B3','Chen',1]];
const JNOTE = {
  inner:'INNER keeps only loans with a matching broker. Loans 103 and 104 and broker Chen are left out.',
  left:'LEFT keeps every loan. Loans 103 and 104 have no matching broker, so the broker columns are NULL.',
  right:'RIGHT keeps every broker. Chen has no loans, so the loan columns are NULL.',
  full:'FULL keeps everyone from both sides, matched where possible and NULL where not.'};
const JSQL = {inner:'INNER JOIN', left:'LEFT JOIN', right:'RIGHT JOIN', full:'FULL JOIN'};
const nc = v => v === null ? '<span class="nullc">NULL</span>' : esc(v);
function jRows(mode){
  const out = [];
  JL.forEach(l => { const b = JB.find(x => x[0] === l[1]); if (b) out.push([l[0], l[1], b[1]]); else if (mode === 'left' || mode === 'full') out.push([l[0], l[1], null]); });
  if (mode === 'right' || mode === 'full') JB.forEach(b => { if (!JL.some(l => l[1] === b[0])) out.push([null, null, b[1]]); });
  return out;
}
function jRender(mode){
  const rows = jRows(mode);
  const inL = new Set(rows.map(r => r[0]).filter(x => x !== null));
  const inB = new Set(rows.map(r => r[2]).filter(x => x !== null));
  $('#jL').innerHTML = '<thead><tr><th class="num">LoanId</th><th>BrokerId</th></tr></thead><tbody>' + JL.map(l => '<tr class="' + (inL.has(l[0]) ? 'inres' : 'dim') + '"><td class="num">' + l[0] + '</td><td>' + nc(l[1]) + '</td></tr>').join('') + '</tbody>';
  $('#jB').innerHTML = '<thead><tr><th>BrokerId</th><th>Name</th></tr></thead><tbody>' + JB.map(b => '<tr class="' + (inB.has(b[1]) ? 'inres' : 'dim') + '"><td>' + b[0] + '</td><td>' + b[1] + '</td></tr>').join('') + '</tbody>';
  $('#jR').innerHTML = '<thead><tr><th class="num">l.LoanId</th><th>l.BrokerId</th><th>b.Name</th></tr></thead><tbody>' + rows.map(r => '<tr><td class="num">' + nc(r[0]) + '</td><td>' + nc(r[1]) + '</td><td>' + nc(r[2]) + '</td></tr>').join('') + '</tbody>';
  $('#jSql').innerHTML = hl('FROM dbo.Loan l ' + JSQL[mode] + ' dbo.Broker b ON b.BrokerId = l.BrokerId');
  $('#vL').setAttribute('class', mode === 'left' || mode === 'full' ? 'on' : '');
  $('#vR').setAttribute('class', mode === 'right' || mode === 'full' ? 'on' : '');
  $('#jNote').textContent = JNOTE[mode] + ' Result: ' + rows.length + ' rows.';
}
seg($('#jn .seg'), jRender); jRender('inner');

const JT = {
  where:{sql:"SELECT l.LoanId, b.Name\nFROM dbo.Loan l\nLEFT JOIN dbo.Broker b ON b.BrokerId = l.BrokerId\nWHERE b.Active = 1;", rows:[[101,'Alice']], c:'bad',
    n:'Only 1 of 4 loans left. Loans 103 and 104 have no broker, so b.Active is NULL, and NULL = 1 is not true. Bao is inactive, so loan 102 goes too. The LEFT JOIN quietly became an INNER JOIN.'},
  on:{sql:"SELECT l.LoanId, b.Name\nFROM dbo.Loan l\nLEFT JOIN dbo.Broker b ON b.BrokerId = l.BrokerId\n                     AND b.Active = 1;", rows:[[101,'Alice'],[102,null],[103,null],[104,null]], c:'good',
    n:'All 4 loans kept. The Active check now only decides which broker gets attached, so an inactive or missing broker just shows as NULL.'}};
function jtRender(v){
  const t = JT[v];
  $('#jtSql').innerHTML = hl(t.sql);
  $('#jtR').innerHTML = '<thead><tr><th class="num">LoanId</th><th>Name</th></tr></thead><tbody>' + t.rows.map(r => '<tr><td class="num">' + r[0] + '</td><td>' + nc(r[1]) + '</td></tr>').join('') + '</tbody>';
  $('#jtNote').className = 'verdict ' + t.c;
  $('#jtNote').textContent = t.n;
}
seg($('#jt .seg'), jtRender); jtRender('where');

/* ---------- join algorithms ---------- */
const JA_O = [3,1,4,1,5,2].map((k,i) => ({n:i + 1, k})), JA_I = [1,2,3,4,5,6];
const JA_SUM = {
  nl:'Nested Loops: 6 loans, 6 index lookups. Brilliant for a handful of rows when the other side has an index. With a million loans, that is a million lookups.',
  hash:'Hash Match: build the trays once, then each loan goes straight to its tray. It looks like extra work on 6 rows, but it wins easily with millions of unsorted rows. The trays need memory, though.',
  merge:'Merge Join: both lines were already sorted, so one walk down each line did the whole job. The cheapest of the three, but only when both sides arrive sorted, usually from an index.'};
function jaOuter(){ return jaMode === 'merge' ? JA_O.slice().sort((a,b) => a.k - b.k) : JA_O; }
function jaSteps(){
  const st = [], outer = jaOuter();
  if (jaMode === 'nl') outer.forEach((o,i) => st.push({o:i, i:o.k - 1, m:'Loan ' + o.n + ' needs broker ' + o.k + '. Look it up in the broker index: found.'}));
  else if (jaMode === 'hash'){
    JA_I.forEach((k,j) => st.push({i:j, b:k % 3, add:k, m:'Build: drop broker ' + k + ' into tray ' + (k % 3) + ' (' + k + ' ÷ 3 leaves ' + (k % 3) + ').'}));
    outer.forEach((o,i) => st.push({o:i, b:o.k % 3, i:o.k - 1, m:'Probe: loan ' + o.n + ' needs broker ' + o.k + '. Go straight to tray ' + (o.k % 3) + ': found.'}));
  } else {
    let a = 0, b = 0;
    while (a < outer.length && b < JA_I.length){
      if (outer[a].k === JA_I[b]){ st.push({o:a, i:b, m:'Both lines say ' + JA_I[b] + ': match. Move down the loans line.'}); a++; }
      else { st.push({o:a, i:b, skip:true, m:'Loans line says ' + outer[a].k + ', brokers line says ' + JA_I[b] + '. The brokers line is behind, so move it down one.'}); b++; }
    }
  }
  return st;
}
let jaMode = 'nl', jaGen = 0;
function jaPaint(n, final){
  const steps = jaSteps(), outer = jaOuter(), matched = new Set(), trays = [[],[],[]];
  let cur = null;
  for (let s = 0; s < Math.min(n, steps.length); s++){
    const x = steps[s];
    if (x.add !== undefined) trays[x.b].push(x.add);
    if (x.o !== undefined && !x.skip) matched.add(x.o);
    cur = x;
  }
  if (final) cur = null;
  $('#jaOH').textContent = jaMode === 'merge' ? 'Loans, sorted by broker' : 'Loans (need a broker)';
  $('#jaIH').textContent = jaMode === 'nl' ? 'Broker index' : (jaMode === 'merge' ? 'Brokers, sorted' : 'Brokers');
  $('#jaO').innerHTML = outer.map((o,i) => '<span class="chip' + (cur && cur.o === i ? ' cur' : (matched.has(i) ? ' hit' : '')) + '">loan ' + o.n + ' → ' + o.k + '</span>').join('');
  $('#jaI').innerHTML = JA_I.map((k,j) => '<span class="chip' + (cur && cur.i === j ? ' cur' : '') + '">broker ' + k + '</span>').join('');
  $('#jaBk').parentElement.classList.toggle('off', jaMode !== 'hash');
  $('#jaBk').innerHTML = jaMode !== 'hash' ? '<span class="note">Only Hash Match uses trays.</span>' :
    [0,1,2].map(t => '<div class="bkt' + (cur && cur.b === t ? ' cur' : '') + '">tray ' + t + (trays[t].length ? trays[t].map(k => '<span class="chip">' + k + '</span>').join('') : '') + '</div>').join('');
  $('#jaMsg').innerHTML = final || !cur ? '<b>Summary</b>' + esc(JA_SUM[jaMode]) : '<b>Step ' + Math.min(n, steps.length) + ' of ' + steps.length + '</b>' + esc(cur.m);
}
seg($('#ja .seg'), v => { jaMode = v; jaGen++; jaPaint(99, true); });
$('#jaRun').addEventListener('click', async () => {
  const g = ++jaGen, total = jaSteps().length;
  for (let n = 1; n <= total; n++){ jaPaint(n, false); await wait(jaMode === 'hash' ? 750 : 1100); if (g !== jaGen) return; }
  jaPaint(99, true);
});
jaPaint(99, true);

/* ---------- page splits ---------- */
function lcg(seed){ let s = seed; return () => { s = (s * 1103515245 + 12345) % 2147483648; return s / 2147483648; }; }
function spSim(mode){
  const rnd = lcg(11), pages = [[]], snaps = []; let splits = 0;
  for (let n = 0; n < 24; n++){
    const k = mode === 'seq' ? n + 1 : Math.floor(rnd() * 256);
    let pi = pages.findIndex(p => p.length && p[p.length - 1] >= k);
    if (pi < 0) pi = pages.length - 1;
    let ev = 'fit', splitAt = -1;
    if (pages[pi].length >= 4){
      if (pi === pages.length - 1 && k > pages[pi][pages[pi].length - 1]){ pages.push([]); pi++; ev = 'new'; }
      else {
        const half = pages[pi].splice(2); pages.splice(pi + 1, 0, half);
        splits++; ev = 'split'; splitAt = pi;
        if (k > pages[pi][pages[pi].length - 1]) pi++;
      }
    }
    pages[pi].push(k); pages[pi].sort((a,b) => a - b);
    snaps.push({pages: pages.map(p => p.slice()), k, pi, ev, splitAt, splits});
  }
  return snaps;
}
let spMode = 'rnd', spGen = 0;
const spK = k => spMode === 'seq' ? String(k) : k.toString(16).padStart(2, '0');
function spRender(sn, final){
  $('#spPages').innerHTML = sn.pages.map((p,i) => '<div class="pg' + (!final && sn.ev === 'split' && (i === sn.splitAt || i === sn.splitAt + 1) ? ' split' : '') + '">' +
    [0,1,2,3].map(s => s < p.length ? '<i class="' + (!final && i === sn.pi && p[s] === sn.k ? 'new' : '') + '">' + spK(p[s]) + '</i>' : '<i class="e"></i>').join('') + '</div>').join('');
  const rows = sn.pages.reduce((a,p) => a + p.length, 0), full = Math.round(rows / (sn.pages.length * 4) * 100);
  $('#spS').textContent = sn.splits; $('#spP').textContent = sn.pages.length; $('#spF').textContent = full + '%';
  if (final) $('#spMsg').innerHTML = '<b>After 24 inserts</b>' + (spMode === 'seq' ? 'No splits, and every page is completely full. 24 rows fit on 6 pages.' : sn.splits + ' page splits, and pages are only ' + full + '% full on average. The same 24 rows need ' + sn.pages.length + ' pages instead of 6.');
  else $('#spMsg').innerHTML = sn.ev === 'split' ? '<b>Split!</b>Row ' + spK(sn.k) + ' belongs on a full page, so half of that page moved to a brand-new page (red).'
    : sn.ev === 'new' ? '<b>New page</b>Row ' + spK(sn.k) + ' goes after everything else. The last page is full, so a fresh page starts. Nothing had to move.'
    : '<b>Fits</b>Row ' + spK(sn.k) + ' slots into a page that still has room.';
}
seg($('#sp .seg'), v => { spMode = v; spGen++; const s = spSim(v); spRender(s[s.length - 1], true); });
$('#spRun').addEventListener('click', async () => {
  const g = ++spGen, snaps = spSim(spMode);
  for (const sn of snaps){ spRender(sn, false); await wait(420); if (g !== spGen) return; }
  spRender(snaps[snaps.length - 1], true);
});
(function(){ const s = spSim('rnd'); spRender(s[s.length - 1], true); })();

/* ---------- memory grants ---------- */
const MG = {
  under:{book:1, exp:'1,000 rows', t:'4.2 s', n:'Q1 booked memory for 1,000 rows, but 100,000 arrived. Most of the sort had to be written out to tempdb on disk and read back in, which shows up as a yellow warning triangle in the plan.'},
  right:{book:6, exp:'100,000 rows', t:'0.4 s', n:'The booking matches what arrived. Everything sorts in memory, and the other queries still have room.'},
  over:{book:20, exp:'10,000,000 rows', t:'0.4 s', n:'Q1 booked memory for 10 million rows, but only 100,000 arrived. Q1 is fast, but its empty booked memory locks other queries out, and they wait with RESOURCE_SEMAPHORE.'}};
function mgRender(v){
  const m = MG[v], need = 6, used = Math.min(need, m.book), spill = need - used, avail = 24 - m.book;
  const served = Math.min(4, Math.floor(avail / 2)), waiting = 4 - served, cells = [];
  for (let c = 0; c < 24; c++){
    if (c < used) cells.push('<i class="use">Q1</i>');
    else if (c < m.book) cells.push('<i class="book"></i>');
    else if (c < m.book + served * 2) cells.push('<i class="oth">Q' + (2 + Math.floor((c - m.book) / 2)) + '</i>');
    else cells.push('<i></i>');
  }
  $('#mgGrid').innerHTML = cells.join('');
  $('#mgSpill').innerHTML = spill ? Array.from({length: spill}, () => '<span class="chip cur pop">Q1 rows</span>').join('') : '<span class="note">nothing</span>';
  $('#mgWait').innerHTML = waiting ? Array.from({length: waiting}, (_, w) => '<span class="chip cur pop">Q' + (2 + served + w) + ' waiting</span>').join('') : '<span class="note">nobody</span>';
  $('#mgExp').textContent = m.exp; $('#mgT').textContent = m.t; $('#mgW').textContent = waiting;
  $('#mgNote').textContent = m.n;
}
seg($('#mg .seg'), mgRender); mgRender('under');

/* ---------- data types ---------- */
function ftRender(){
  const a = parseFloat($('#ftA').value), n = +$('#ftN').value;
  $('#ftNV').textContent = n;
  if (!isFinite(a)){ $('#ftF').textContent = '—'; $('#ftD').textContent = '—'; $('#ftV').className = 'verdict'; $('#ftV').textContent = 'Type a number, like 0.10.'; return; }
  let f = 0; for (let i = 0; i < n; i++) f += a;
  const d = (Math.round(a * 10000) * n / 10000).toFixed(4), exact = Number(d);
  $('#ftF').textContent = String(f);
  $('#ftD').textContent = d;
  const eq = f === exact;
  $('#ftV').className = 'verdict ' + (eq ? 'good' : 'bad');
  $('#ftV').textContent = eq ? 'This time FLOAT happens to land exactly. Try 0.10 × 10, or 0.07 × 3.'
    : 'FLOAT is off by ' + Math.abs(f - exact).toExponential(1) + '. A check like "total = ' + exact + '" fails, and the errors grow across millions of rows.';
}
$('#ftA').addEventListener('input', ftRender); $('#ftN').addEventListener('input', ftRender); ftRender();

function dtmRender(){
  const ms = +$('#dtmR').value, map = [0,0,3,3,3,7,7,7,7,10], r = ms - ms % 10 + map[ms % 10];
  $('#dtmN').textContent = '.' + ms;
  $('#dtm2').textContent = '2026-03-31 23:59:59.' + ms;
  const next = r >= 1000;
  $('#dtm1').textContent = next ? '2026-04-01 00:00:00.000' : '2026-03-31 23:59:59.' + String(r).padStart(3, '0');
  $('#dtm1').style.color = next ? 'var(--bad)' : (r !== ms ? 'var(--hot)' : '');
  $('#dtmV').className = 'verdict ' + (next ? 'bad' : (r !== ms ? '' : 'good'));
  $('#dtmV').textContent = next ? 'Rounded up into the next day. A row saved "at the end of 31 March" now belongs to 1 April.'
    : (r !== ms ? 'Rounded from .' + ms + ' to .' + String(r).padStart(3, '0') + '. DATETIME can only end in 0, 3 or 7.' : 'Stored exactly, because .' + ms + ' already ends in 0, 3 or 7.');
}
$('#dtmR').addEventListener('input', dtmRender); dtmRender();

const NV = {
  n:{sql:"DECLARE @Ref NVARCHAR(20) = N'LN-5521';\nSELECT LoanId, Balance FROM dbo.Loan WHERE LoanRef = @Ref;", plan:'Index Scan', reads:'9,840', c:'var(--bad)',
    note:'The plan shows CONVERT_IMPLICIT(nvarchar(20), [LoanRef]): every row\'s LoanRef is converted before comparing, so the index order can\'t be used. (With some collations SQL Server can still seek, but more slowly. Don\'t rely on it.)'},
  v:{sql:"DECLARE @Ref VARCHAR(20) = 'LN-5521';\nSELECT LoanId, Balance FROM dbo.Loan WHERE LoanRef = @Ref;", plan:'Index Seek', reads:'3', c:'var(--good)',
    note:'Same type on both sides, so nothing is converted and SQL Server jumps straight to LN-5521. In .NET, use Parameters.Add with SqlDbType.VarChar and a size instead of AddWithValue.'}};
function nvRender(v){
  const t = NV[v];
  $('#nvSql').innerHTML = hl(t.sql);
  $('#nvPlan').textContent = t.plan; $('#nvPlan').style.color = t.c;
  $('#nvReads').textContent = t.reads;
  $('#nvNote').textContent = t.note;
}
seg($('#nv .seg'), nvRender); nvRender('n');

/* ---------- subtotals ---------- */
const TD = [['NSW','Settled',120],['NSW','Declined',30],['VIC','Settled',90],['VIC','Declined',25]];
const TSQL = {plain:'GROUP BY State, Status', rollup:'GROUP BY ROLLUP (State, Status)', cube:'GROUP BY CUBE (State, Status)'};
const TNOTE = {plain:'Plain GROUP BY: one row per State and Status combination. No totals.',
  rollup:'ROLLUP adds a subtotal for each State (Status rolled up into "All") and a grand total at the bottom. 7 rows from one query.',
  cube:'CUBE adds every combination: subtotals per State, subtotals per Status across all states, and the grand total.'};
function ttRender(mode){
  const rows = [], sum = f => TD.filter(f).reduce((x,r) => x + r[2], 0);
  ['NSW','VIC'].forEach(s => {
    TD.filter(r => r[0] === s).forEach(r => rows.push([r[0], r[1], r[2], '']));
    if (mode !== 'plain') rows.push([s, 'All', sum(r => r[0] === s), 'tsub']);
  });
  if (mode === 'cube') ['Settled','Declined'].forEach(st => rows.push(['All states', st, sum(r => r[1] === st), 'tsub']));
  if (mode !== 'plain') rows.push(['All states', 'All', sum(() => true), 'tgrand']);
  $('#ttSql').innerHTML = hl(TSQL[mode]);
  $('#ttR').innerHTML = '<thead><tr><th>State</th><th>Status</th><th class="num">Loans</th></tr></thead><tbody>' + rows.map(r => '<tr class="' + r[3] + '"><td>' + r[0] + '</td><td>' + r[1] + '</td><td class="num">' + r[2] + '</td></tr>').join('') + '</tbody>';
  $('#ttNote').textContent = TNOTE[mode];
}
seg($('#tt .seg'), ttRender); ttRender('rollup');

/* ---------- mindset: scale ---------- */
const SC = [
  {n:'Index seek', d:'jumps to the rows it needs', f:r => 0.0005},
  {n:'Full table scan', d:'reads every page once', f:r => r / 100 / 200000},
  {n:'Row-by-row loop', d:'one statement per row', f:r => r * 0.00002},
  {n:'Every row vs every row', d:'a loop inside a loop', f:r => r * r / 1e8}];
const SC_N = {3:'1 thousand', 4:'10 thousand', 5:'100 thousand', 6:'1 million', 7:'10 million', 8:'100 million'};
function durTxt(s){
  if (s < 0.001) return 'under 1 ms';
  if (s < 1) return Math.round(s * 1000) + ' ms';
  if (s < 60) return s.toFixed(1) + ' s';
  if (s < 3600) return Math.round(s / 60) + ' min';
  if (s < 86400) return (s / 3600).toFixed(1) + ' hours';
  if (s < 86400 * 365) return Math.round(s / 86400) + ' days';
  return (s / 86400 / 365).toFixed(1) + ' years';
}
function scRender(){
  const e = +$('#scR').value, r = Math.pow(10, e);
  $('#scN').textContent = SC_N[e];
  $('#scBars').innerHTML = SC.map(x => {
    const t = x.f(r), w = Math.max(1, Math.min(100, (Math.log10(t) + 4) / 12 * 100));
    const col = t < 1 ? 'var(--good)' : (t < 60 ? 'var(--hot)' : 'var(--bad)');
    return '<div class="hbar"><span class="nm" title="' + x.d + '">' + x.n + '</span><div class="track"><div class="fill" style="width:' + w + '%;background:' + col + '"></div></div><span class="v" style="color:' + col + '">' + durTxt(t) + '</span></div>';
  }).join('');
}
$('#scR').addEventListener('input', scRender); scRender();

/* ---------- mindset: constraints ---------- */
const CN = [
  {row:"9001 · LN-9001 · B1 · 450,000 · 'Settled'", ok:true},
  {row:"9002 · LN-9002 · B2 · -500 · 'Draft'", err:'Msg 547: conflicted with the CHECK constraint "CK_Loan_Amount".', why:'negative amount'},
  {row:"9003 · LN-5521 · B1 · 320,000 · 'Draft'", err:"Msg 2627: Violation of UNIQUE KEY constraint 'UQ_Loan_LoanRef'. Cannot insert duplicate key.", why:'duplicate loan reference'},
  {row:"9004 · LN-9004 · B9 · 275,000 · 'Draft'", err:'Msg 547: conflicted with the FOREIGN KEY constraint "FK_Loan_Broker".', why:'broker that doesn\'t exist'},
  {row:"9005 · LN-9005 · B1 · 510,000 · NULL", err:"Msg 515: Cannot insert the value NULL into column 'Status'.", why:'missing status'},
  {row:"9006 · LN-9006 · B2 · 380,000 · 'Setled'", err:'Msg 547: conflicted with the CHECK constraint "CK_Loan_Status".', why:'misspelt status'}];
let cnMode = 'off', cnGen = 0;
function cnPaint(n){
  const on = cnMode === 'on';
  $('#cnRows').innerHTML = CN.map((c,i) => {
    if (i >= n) return '<div class="stmt"><span class="src">' + esc(c.row) + '</span><span class="pill mute">pending</span></div>';
    if (c.ok) return '<div class="stmt ok"><span class="src">' + esc(c.row) + '</span><span class="pill good">inserted</span></div>';
    if (on) return '<div class="stmt err"><span class="src">' + esc(c.row) + '</span><span class="pill bad">rejected</span><div class="msg">' + esc(c.err) + '</div></div>';
    return '<div class="stmt"><span class="src">' + esc(c.row) + '</span><span class="pill hot">inserted: ' + esc(c.why) + '</span></div>';
  }).join('');
  if (n >= CN.length){
    $('#cnV').className = 'verdict ' + (on ? 'good' : 'bad');
    $('#cnV').textContent = on ? '1 good row in, 5 bad rows stopped at the door, each with an error that says exactly what\'s wrong.' : '6 rows in, 5 of them bad. Nobody notices until a report is wrong, a payment fails or a customer calls.';
  } else { $('#cnV').className = 'verdict'; $('#cnV').textContent = ''; }
}
seg($('#cn .seg'), v => { cnMode = v; cnGen++; cnPaint(CN.length); });
$('#cnRun').addEventListener('click', async () => {
  const g = ++cnGen;
  for (let i = 0; i <= CN.length; i++){ cnPaint(i); await wait(450); if (g !== cnGen) return; }
});
cnPaint(CN.length);

/* ---------- mindset: checklist ---------- */
const CK = [
  ['I\'ve read the actual execution plan', '#triage'],
  ['I\'ve checked logical reads with SET STATISTICS IO ON', '#triage'],
  ['Filters are sargable and parameter types match column types', '#sargable'],
  ['It\'s set-based: no cursor or row-by-row loop', '#speed'],
  ['Each frequent query has a supporting index, and there are no unused ones', '#indexing'],
  ['I\'ve tested with production-sized data, not 50 test rows', '#scale'],
  ['Transactions are short, with SET XACT_ABORT ON and TRY/CATCH', '#transactions'],
  ['Constraints enforce what must always be true', '#guard'],
  ['The deploy script can run twice safely and has a rollback script', '#deploy'],
  ['No SELECT *: only the columns the caller needs', '#speed'],
  ['Any dynamic SQL uses sp_executesql with parameters', '#dynamic'],
  ['Money is DECIMAL, dates are DATETIME2, keys are narrow and ever-increasing', '#types'],
  ['Concurrent writes are safe: no read-then-write without UPDLOCK or a rowversion check', '#locking'],
  ['The app login has only the permissions it needs: EXECUTE on its procs, not db_owner', '#security'],
  ['Backups are tested by restoring them, and the restore time fits the RTO', '#backup']];
let ckState = [];
try { ckState = JSON.parse(localStorage.getItem('sqlguide-checklist') || '[]'); } catch(e){ ckState = []; }
function ckRender(){
  const done = CK.filter((_, i) => ckState[i]).length;
  $('#ckList').innerHTML = CK.map((c,i) => '<label class="' + (ckState[i] ? 'done' : '') + '"><input type="checkbox" id="ck' + i + '" data-i="' + i + '"' + (ckState[i] ? ' checked' : '') + '><span>' + esc(c[0]) + ' <a href="' + c[1] + '">why?</a></span></label>').join('');
  $('#ckP').textContent = done + ' of ' + CK.length;
  $('#ckP').className = 'pill' + (done === CK.length ? ' good' : '');
  $('#ckBar').style.width = (done / CK.length * 100) + '%';
}
function ckSave(){ try { localStorage.setItem('sqlguide-checklist', JSON.stringify(ckState)); } catch(e){} }
$('#ckList').addEventListener('change', e => { const i = +e.target.dataset.i; ckState[i] = e.target.checked; ckSave(); ckRender(); });
$('#ckClear').addEventListener('click', () => { ckState = []; ckSave(); ckRender(); });
ckRender();

/* ---------- locking: compatibility matrix ---------- */
const LM = ['IS','S','U','IX','X'];
const LM_OK = {IS:{IS:1,S:1,U:1,IX:1,X:0}, S:{IS:1,S:1,U:1,IX:0,X:0}, U:{IS:1,S:1,U:0,IX:0,X:0}, IX:{IS:1,S:0,U:0,IX:1,X:0}, X:{IS:0,S:0,U:0,IX:0,X:0}};
const LM_D = {IS:'is reading something inside it', S:'is reading it', U:'is reading it and has reserved it to change next', IX:'is changing something inside it', X:'is changing it'};
const LM_W = {IS:'to read something inside it', S:'to read it', U:'to reserve it for an update', IX:'to change something inside it', X:'to change it'};
const LM_X = {
  'S|U':'This is exactly why U exists: B can reserve the row while A is still reading. B just can\'t turn it into a write (X) until A has finished.',
  'U|U':'Only one session can hold the reservation. The second one queues, instead of both reading and then deadlocking when they try to write.',
  'IX|IX':'Both are changing different rows of the same table. The intent locks on the table don\'t clash; the row locks underneath sort out any real conflict.',
  'S|IX':'A holds a shared lock on the whole table (for example after lock escalation), so B can\'t change any row in it.',
  'IS|X':'B wants the whole table to itself, but A is reading a row inside it. The intent lock lets SQL Server see that instantly, without checking every row.',
  'X|S':'This is everyday blocking: a reader waiting for a writer. With RCSI on, the reader would read the last committed version instead of waiting.',
  'S|X':'A writer waiting for a reader. Under READ COMMITTED the reader\'s lock is released as soon as the row is read, so this wait is usually short.'};
let lmA = 'X', lmB = 'S';
function lmRender(){
  let h = '<thead><tr><th>A holds ↓ · B wants →</th>' + LM.map(b => '<th>' + b + '</th>').join('') + '</tr></thead><tbody>';
  LM.forEach(a => {
    h += '<tr><th>' + a + '</th>' + LM.map(b => {
      const ok = LM_OK[a][b], cur = a === lmA && b === lmB;
      return '<td class="' + (ok ? 'ok' : 'no') + (cur ? ' cur' : '') + '"><button type="button" data-a="' + a + '" data-b="' + b + '" aria-pressed="' + cur + '">' + (ok ? '✓ share' : '✗ wait') + '</button></td>';
    }).join('') + '</tr>';
  });
  $('#lmT').innerHTML = h + '</tbody>';
  const ok = LM_OK[lmA][lmB], extra = LM_X[lmA + '|' + lmB];
  $('#lmSay').innerHTML = '<b>A holds ' + lmA + '</b> (A ' + LM_D[lmA] + '). <b>B wants ' + lmB + '</b> (' + LM_W[lmB] + '). ' +
    (ok ? '<span class="lm-ok">They can share: B gets its lock straight away.</span>' : '<span class="lm-no">They clash: B waits until A releases its lock.</span>') + (extra ? ' ' + extra : '');
}
$('#lmT').addEventListener('click', e => { const b = e.target.closest('button[data-a]'); if (!b) return; lmA = b.dataset.a; lmB = b.dataset.b; lmRender(); });
lmRender();

/* ---------- locking: hierarchy and escalation ---------- */
const LH = [1, 10, 100, 1000, 4000, 6000, 20000];
(function(){ let h = ''; for (let i = 0; i < 200; i++) h += '<i></i>'; $('#lhG').innerHTML = h; })();
function lhRender(){
  const rows = LH[+$('#lhR').value], esc = rows >= 5000;
  $('#lhN').textContent = fmt(rows) + ' row' + (rows > 1 ? 's' : '');
  const sq = Math.ceil(rows / 100);
  $$('#lhG i').forEach((q, i) => { q.className = esc ? 'esc' : (i < sq ? 'x' : ''); });
  const pages = Math.ceil(rows / 50);
  const cell = (k, v, c) => '<div><div class="k">' + k + '</div><div class="v"' + (c ? ' style="color:var(--' + c + ')"' : '') + '>' + v + '</div></div>';
  $('#lhS').innerHTML = esc
    ? cell('Row locks (X)', '0') + cell('Page locks (IX)', '0') + cell('Table lock', 'X: whole table', 'bad') + cell('Someone updating row 19,000', 'blocked', 'bad')
    : cell('Row locks (X)', fmt(rows)) + cell('Page locks (IX)', fmt(pages)) + cell('Table lock', 'IX: "busy inside"') + cell('Someone updating row 19,000', 'goes ahead', 'good');
  $('#lhV').className = 'verdict ' + (esc ? 'bad' : 'good');
  $('#lhV').textContent = esc
    ? 'Escalated. Instead of ' + fmt(rows + pages) + ' small locks, SQL Server holds one table lock. Cheap for memory, but every other writer on dbo.Loan now waits.'
    : fmt(rows + pages + 1) + ' locks in total. Lots of bookkeeping, but other sessions can still work on every row this UPDATE isn\'t touching.';
}
$('#lhR').addEventListener('input', lhRender); lhRender();

/* ---------- locking: isolation levels ---------- */
const ISO_LOCKWAIT = {rc:1, rr:1, ser:1};
const ISO_PLAIN = {
  dirty:'<b>Dirty read</b>: reading someone\'s work before they\'ve saved it. B sets the balance to 0, then changes its mind and rolls back. Does A see the 0? Pick an isolation level and press <b>Play</b>.',
  nonrep:'<b>Non-repeatable read</b>: you read a value, someone changes it, and the same SELECT in the same transaction gives a different answer. Like checking a price tag, turning around, and finding it changed.',
  phantom:'<b>Phantom</b>: you count the matching rows, someone inserts another one, and your next count has an extra "ghost" row.'};
function isoEvents(sc, lv){
  const S = [], st = (who, sql, out, c) => S.push({who, sql, out, c});
  let v;
  if (sc === 'dirty'){
    st('B', 'BEGIN TRAN; UPDATE Account SET Balance = 0 WHERE Id = 1;', 'set to 0, not committed', 'info');
    if (lv === 'ru') st('A', 'SELECT Balance FROM Account WHERE Id = 1;', '0', 'bad');
    else if (ISO_LOCKWAIT[lv]) st('A', 'SELECT Balance FROM Account WHERE Id = 1;', 'waiting…', 'wait');
    else st('A', 'SELECT Balance FROM Account WHERE Id = 1;', '500 (old version)', 'ok');
    st('B', 'ROLLBACK;', 'undone: back to 500', 'info');
    if (ISO_LOCKWAIT[lv]) st('A', '…SELECT carries on', '500', 'ok');
    v = lv === 'ru' ? [0, 'Dirty read. A saw a balance of 0 that was rolled back and never really existed. Imagine declining a loan because of it.']
      : ISO_LOCKWAIT[lv] ? [1, 'No dirty read, but A had to wait until B finished. That wait is blocking.']
      : [1, 'No dirty read and no waiting: A was handed the last committed version from the version store in tempdb.'];
  } else if (sc === 'nonrep'){
    const holds = lv === 'rr' || lv === 'ser';
    st('A', 'BEGIN TRAN; SELECT Balance FROM Account WHERE Id = 1;', '500', 'ok');
    st('B', 'UPDATE Account SET Balance = 200 WHERE Id = 1;', holds ? 'waiting…' : 'committed', holds ? 'wait' : 'info');
    const same = holds || lv === 'snap';
    st('A', 'SELECT Balance FROM Account WHERE Id = 1;  -- again', same ? '500' : '200', same ? 'ok' : 'bad');
    st('A', 'COMMIT;', 'done', 'info');
    if (holds) st('B', '…UPDATE carries on', 'committed', 'info');
    v = holds ? [1, 'Prevented by waiting. A keeps its shared lock until COMMIT, so B\'s update queued behind it.']
      : lv === 'snap' ? [1, 'Prevented without waiting. SNAPSHOT shows A the data as it was when A\'s transaction began. B\'s change is saved, A just doesn\'t see it yet.']
      : [0, 'Non-repeatable read. The same SELECT inside one transaction returned 500, then 200.' + (lv === 'rcsi' ? ' RCSI gives each statement a fresh snapshot, not the whole transaction.' : ' A total worked out from the first read no longer adds up.')];
  } else {
    const ser = lv === 'ser';
    st('A', "BEGIN TRAN; SELECT COUNT(*) FROM Loan WHERE Status = 'Overdue';", '3', 'ok');
    st('B', "INSERT Loan (LoanId, Status) VALUES (99, 'Overdue');", ser ? 'waiting…' : 'committed', ser ? 'wait' : 'info');
    const same = ser || lv === 'snap';
    st('A', "SELECT COUNT(*) FROM Loan WHERE Status = 'Overdue';  -- again", same ? '3' : '4', same ? 'ok' : 'bad');
    st('A', 'COMMIT;', 'done', 'info');
    if (ser) st('B', '…INSERT carries on', 'committed', 'info');
    v = ser ? [1, 'Prevented by waiting. SERIALIZABLE locks the whole range "Status = Overdue", gaps included, so the new row had to wait.']
      : lv === 'snap' ? [1, 'Prevented without waiting. A keeps seeing the snapshot from when its transaction began.']
      : lv === 'rr' ? [0, 'Phantom, even under REPEATABLE READ. It locks the 3 rows it read, but not the gaps where new rows can go.']
      : [0, 'Phantom. A row that didn\'t exist a moment ago appeared in the middle of A\'s transaction.'];
  }
  return {S, v};
}
const ISO_M = [
  ['ru','READ UNCOMMITTED',1,1,1,0],['rc','READ COMMITTED',0,1,1,1],['rcsi','READ COMMITTED + RCSI',0,1,1,0],
  ['rr','REPEATABLE READ',0,0,1,1],['ser','SERIALIZABLE',0,0,0,1],['snap','SNAPSHOT',0,0,0,0]];
const ISO_COL = {dirty:2, nonrep:3, phantom:4};
let isoSc = 'dirty', isoGen = 0;
const PILL = {ok:'good', bad:'bad', wait:'hot', info:'mute', warn:'hot'};
function tlRow(s){
  return '<div class="tl-row ' + s.who.toLowerCase() + '"><span class="who">' + s.who + '</span><div class="stmt ' + (s.c === 'bad' ? 'err' : s.c === 'wait' ? 'wt' : s.c === 'ok' ? 'ok' : '') + '"><span class="src">' + hl(s.sql) + '</span><span class="pill ' + PILL[s.c] + '">' + esc(s.out) + '</span></div></div>';
}
function isoMatrix(){
  const lv = $('#isoL').value, col = ISO_COL[isoSc];
  $('#isoM').innerHTML = '<thead><tr><th>Level</th><th>Dirty read</th><th>Non-repeatable</th><th>Phantom</th><th>Readers wait for writers?</th></tr></thead><tbody>' +
    ISO_M.map(r => '<tr class="' + (r[0] === lv ? 'inres' : '') + '"><td>' + r[1] + '</td>' + [2,3,4].map(i => '<td class="' + (i === col ? 'hcol' : '') + '"><span class="pill ' + (r[i] ? 'bad' : 'good') + '">' + (r[i] ? 'can happen' : 'prevented') + '</span></td>').join('') +
      '<td><span class="pill ' + (r[5] ? 'hot' : 'good') + '">' + (r[5] ? 'yes' : 'no') + '</span></td></tr>').join('') + '</tbody>';
}
function isoPaint(n){
  const lv = $('#isoL').value, ev = isoEvents(isoSc, lv);
  $('#isoT').innerHTML = ev.S.slice(0, n).map(tlRow).join('') + ev.S.slice(n).map(s => '<div class="tl-row ' + s.who.toLowerCase() + ' pending"><span class="who">' + s.who + '</span><div class="stmt"><span class="src">' + hl(s.sql) + '</span><span class="pill mute">…</span></div></div>').join('');
  if (n >= ev.S.length){ $('#isoV').className = 'verdict ' + (ev.v[0] ? 'good' : 'bad'); $('#isoV').textContent = ev.v[1]; }
  else { $('#isoV').className = 'verdict'; $('#isoV').textContent = ''; }
  return ev.S.length;
}
function isoAll(){ isoGen++; $('#isoPlain').innerHTML = ISO_PLAIN[isoSc]; isoPaint(99); isoMatrix(); }
seg($('#iso .seg'), v => { isoSc = v; isoAll(); });
$('#isoL').addEventListener('change', isoAll);
$('#isoPlay').addEventListener('click', async () => {
  const g = ++isoGen, n = isoPaint(0);
  for (let i = 1; i <= n; i++){ await wait(1100); if (g !== isoGen) return; isoPaint(i); }
});
isoAll();

/* ---------- locking: lost update ---------- */
const LU = {
  naive:{steps:[
    ['A','SELECT @b = Balance FROM Account WHERE Id = 1;','500','info'],
    ['B','SELECT @b = Balance FROM Account WHERE Id = 1;','500','info'],
    ['A','UPDATE Account SET Balance = @b + 100 WHERE Id = 1;','600','ok'],
    ['B','UPDATE Account SET Balance = @b + 100 WHERE Id = 1;','600: overwrote A','bad']], fin:600,
    v:'Lost update. Both tellers started from 500, so B\'s save wiped out A\'s deposit. No error, no warning.'},
  atomic:{steps:[
    ['A','UPDATE Account SET Balance = Balance + 100 WHERE Id = 1;','600','ok'],
    ['B','UPDATE Account SET Balance = Balance + 100 WHERE Id = 1;','waits briefly, then 700','ok']], fin:700,
    v:'Correct. Each UPDATE reads and writes the row in one step while holding its lock, so B always starts from A\'s result.'},
  updlock:{steps:[
    ['A','BEGIN TRAN; SELECT @b = Balance FROM Account WITH (UPDLOCK) WHERE Id = 1;','500, reserved','info'],
    ['B','BEGIN TRAN; SELECT @b = Balance FROM Account WITH (UPDLOCK) WHERE Id = 1;','waiting…','wait'],
    ['A','UPDATE Account SET Balance = @b + 100 WHERE Id = 1; COMMIT;','600','ok'],
    ['B','…SELECT carries on','600','info'],
    ['B','UPDATE Account SET Balance = @b + 100 WHERE Id = 1; COMMIT;','700','ok']], fin:700,
    v:'Correct. B couldn\'t even read the balance until A had saved, so B started from 600.'},
  rowver:{steps:[
    ['A','SELECT @b = Balance, @rv = RowVer FROM Account WHERE Id = 1;','500 · rv 0x07D1','info'],
    ['B','SELECT @b = Balance, @rv = RowVer FROM Account WHERE Id = 1;','500 · rv 0x07D1','info'],
    ['A','UPDATE Account SET Balance = 600 WHERE Id = 1 AND RowVer = @rv;','1 row · rv now 0x07D2','ok'],
    ['B','UPDATE Account SET Balance = 600 WHERE Id = 1 AND RowVer = @rv;','0 rows: stale','warn'],
    ['B','-- reload (600, 0x07D2) and try again\nUPDATE Account SET Balance = 700 WHERE Id = 1 AND RowVer = @rv;','1 row','ok']], fin:700,
    v:'Correct, with no locks held while people think. B\'s first save changed 0 rows, which told the app the record had moved on, so it reloaded and retried.'}};
let luMode = 'naive', luGen = 0;
function luPaint(n){
  const m = LU[luMode], done = n >= m.steps.length;
  $('#luT').innerHTML = m.steps.map((s, i) => i < n ? tlRow({who:s[0], sql:s[1], out:s[2], c:s[3]}) : '<div class="tl-row ' + s[0].toLowerCase() + ' pending"><span class="who">' + s[0] + '</span><div class="stmt"><span class="src">' + hl(s[1]) + '</span><span class="pill mute">…</span></div></div>').join('');
  const cell = (k, v, c) => '<div><div class="k">' + k + '</div><div class="v"' + (c ? ' style="color:var(--' + c + ')"' : '') + '>' + v + '</div></div>';
  $('#luS').innerHTML = cell('Should be', '$700') + cell('Actually is', done ? '$' + m.fin : '…', done ? (m.fin === 700 ? 'good' : 'bad') : '') + cell('Money lost', done ? '$' + (700 - m.fin) : '…', done ? (m.fin === 700 ? 'good' : 'bad') : '');
  $('#luV').className = 'verdict' + (done ? (m.fin === 700 ? ' good' : ' bad') : '');
  $('#luV').textContent = done ? m.v : '';
  return m.steps.length;
}
seg($('#lu .seg'), v => { luMode = v; luGen++; luPaint(99); });
$('#luPlay').addEventListener('click', async () => {
  const g = ++luGen, n = luPaint(0);
  for (let i = 1; i <= n; i++){ await wait(1000); if (g !== luGen) return; luPaint(i); }
});
luPaint(99);

/* ---------- locking: READPAST queue ---------- */
let qpMode = 'plain', qpGen = 0;
function qpPlan(){
  const P = [];
  if (qpMode === 'plain') for (let t = 0; t < 9; t++) P.push({t, w:t % 3, j:t});
  else for (let t = 0; t < 3; t++) for (let w = 0; w < 3; w++) P.push({t, w, j:t * 3 + w});
  return P;
}
function qpPaint(tick){
  const P = qpPlan(), total = qpMode === 'plain' ? 9 : 3;
  $('#qpJ').innerHTML = Array.from({length:9}, (_, j) => {
    const p = P.find(x => x.j === j), cls = !p || p.t >= tick ? '' : (p.t === tick - 1 ? ' run' : ' hit');
    return '<span class="chip' + cls + '">J' + (j + 1) + '</span>';
  }).join('');
  let h = '';
  for (let w = 0; w < 3; w++){
    let bars = '';
    for (let t = 0; t < Math.min(tick, total); t++){
      const p = P.find(x => x.t === t && x.w === w), L = t / 9 * 100, W = 100 / 9;
      bars += p ? '<div class="seg-bar w" style="left:calc(' + L + '% + 1px);width:calc(' + W + '% - 2px)">J' + (p.j + 1) + '</div>'
                : '<div class="seg-bar wait" style="left:calc(' + L + '% + 1px);width:calc(' + W + '% - 2px)">wait</div>';
    }
    h += '<div class="lane"><span>Worker ' + (w + 1) + '</span><div class="track2">' + bars + '</div></div>';
  }
  $('#qpL').innerHTML = h;
  const done = tick >= total;
  $('#qpV').className = 'verdict' + (done ? (qpMode === 'plain' ? ' bad' : ' good') : '');
  $('#qpV').textContent = !done ? '' : qpMode === 'plain'
    ? '9 time units. At every moment two workers were stuck waiting on the row the third had locked: three workers, the speed of one.'
    : '3 time units. Every worker was busy the whole time, each on a different job: three times faster.';
  return total;
}
seg($('#qp .seg'), v => { qpMode = v; qpGen++; qpPaint(99); });
$('#qpPlay').addEventListener('click', async () => {
  const g = ++qpGen, n = qpPaint(0);
  for (let i = 1; i <= n; i++){ await wait(qpMode === 'plain' ? 500 : 1200); if (g !== qpGen) return; qpPaint(i); }
});
qpPaint(99);

/* ---------- security: principals ---------- */
const PR = {
  app:{c:[['1 · Login (server)','app_loans','SQL login, strong password','ok'],['2 · User (LoanDB)','app_loans','mapped to the login','ok'],['3 · Role','app_exec','the app\'s team','ok'],['4 · Permission','EXECUTE ON SCHEMA::api','a key to the proc cabinet','ok'],['5 · Result','EXEC api.SaveLoan ✓','SELECT * FROM dbo.Loan ✗ (Msg 229)','ok']],
    v:[1,'Exactly enough. The app does its whole job through procs and can\'t read a single table directly.']},
  ben:{c:[['1 · Login (server)','CORP\\ben','Windows login, no password stored in SQL','ok'],['2 · User (LoanDB)','ben','mapped to the login','ok'],['3 · Role','reporting','the reporting team','ok'],['4 · Permission','SELECT ON SCHEMA::rpt','a key to the report views','ok'],['5 · Result','rpt.LoanSummary ✓','dbo.Borrower ✗ (names, phones)','ok']],
    v:[1,'Ben reads the summary views he needs and never sees raw customer details. When he moves team, one ALTER ROLE ... DROP MEMBER removes it all.']},
  cat:{c:[['1 · Login (server)','cat_temp','SQL login','ok'],['2 · User (LoanDB)','none','Msg 916: not able to access the database "LoanDB" under the current security context','no'],['3 · Role','—','','off'],['4 · Permission','—','','off'],['5 · Result','—','','off']],
    v:[1,'Through the front door but not onto the floor. A login on its own gives no access to any database\'s data. That\'s the system working.']}};
function fcard(c){ return '<div class="fcard ' + c[3] + '"><span class="k">' + esc(c[0]) + '</span><b>' + esc(c[1]) + '</b>' + (c[2] ? '<span class="note">' + esc(c[2]) + '</span>' : '') + '</div>'; }
function prRender(k){
  $('#prF').innerHTML = PR[k].c.map(fcard).join('');
  $('#prV').className = 'verdict good'; $('#prV').textContent = PR[k].v[1];
}
seg($('#pr .seg'), prRender); prRender('app');

/* ---------- security: GRANT / DENY ---------- */
const PM_ROLES = [['reporting', true], ['interns', false]];
const PM_E = [
  {t:'GRANT', p:'SELECT', on:'SCHEMA::dbo', to:'reporting', a:true},
  {t:'GRANT', p:'SELECT', on:'SCHEMA::rpt', to:'reporting', a:true},
  {t:'DENY',  p:'SELECT', on:'dbo.Salary',  to:'interns',   a:true},
  {t:'GRANT', p:'SELECT', on:'dbo.Salary',  to:'ben',       a:false},
  {t:'DENY',  p:'SELECT', on:'dbo.Loan',    to:'public',    a:false}];
const PM_O = ['dbo.Loan','dbo.Salary','rpt.LoanSummary'];
const pmTxt = e => e.t + ' ' + e.p + ' ON ' + e.on + (e.t === 'REVOKE' ? ' FROM ' : ' TO ') + e.to;
function pmRender(){
  const mem = new Set(['ben','public'].concat(PM_ROLES.filter(r => r[1]).map(r => r[0])));
  $('#pmSet').innerHTML = '<h4>Ben is a member of</h4>' + PM_ROLES.map((r, i) => '<label><input type="checkbox" data-r="' + i + '"' + (r[1] ? ' checked' : '') + '><span>role ' + r[0] + '</span></label>').join('') +
    '<label class="fixed"><input type="checkbox" checked disabled><span>public (everyone always is)</span></label>' +
    '<h4>Permissions in LoanDB (untick = REVOKE)</h4>' + PM_E.map((e, i) => '<label class="' + e.t.toLowerCase() + (e.a ? '' : ' off') + '"><input type="checkbox" data-e="' + i + '"' + (e.a ? ' checked' : '') + '><span>' + esc(pmTxt(e)) + '</span></label>').join('');
  $('#pmRes').innerHTML = PM_O.map(o => {
    const sch = o.split('.')[0], name = o.split('.')[1];
    const hits = PM_E.filter(e => e.a && mem.has(e.to) && (e.on === o || e.on === 'SCHEMA::' + sch));
    const d = hits.find(e => e.t === 'DENY'), g = hits.find(e => e.t === 'GRANT');
    let cls, pill, why;
    if (d){ cls = 'nope'; pill = '<span class="pill bad">denied</span>'; why = 'DENY wins: ' + pmTxt(d) + (g ? ' beats ' + pmTxt(g) : '') + '.'; }
    else if (g){ cls = 'yes'; pill = '<span class="pill good">allowed</span>'; why = 'Allowed by ' + pmTxt(g) + '.'; }
    else { cls = 'nope'; pill = '<span class="pill bad">no access</span>'; why = 'Nothing grants it, and no GRANT means no.'; }
    return '<div class="pmobj ' + cls + '"><div class="top"><span>SELECT * FROM ' + o + '</span>' + pill + '</div><div class="why">' + esc(why) + '</div>' +
      (cls === 'nope' ? '<div class="msg">Msg 229: The SELECT permission was denied on the object \'' + name + '\', database \'LoanDB\', schema \'' + sch + '\'.</div>' : '') + '</div>';
  }).join('');
}
$('#pmSet').addEventListener('change', e => {
  const t = e.target;
  if (t.dataset.r !== undefined) PM_ROLES[+t.dataset.r][1] = t.checked;
  if (t.dataset.e !== undefined) PM_E[+t.dataset.e].a = t.checked;
  pmRender();
});
pmRender();

/* ---------- security: ownership chaining ---------- */
let ocOwner = 'same', ocBody = 'static', ocGen = 0;
function ocCards(){
  const tOwner = ocOwner === 'same' ? 'dbo' : 'loan_owner';
  const c = [['1 · Caller','app_loans','EXEC dbo.GetLoan @LoanId = 42','ok'],
             ['2 · Check EXECUTE','dbo.GetLoan','app_exec has EXECUTE ✓ · proc owner: dbo','ok']];
  let ok, v;
  if (ocBody === 'signed'){
    c.push(['3 · Check SELECT','dbo.Loan','table owner: ' + tOwner + ' · the proc\'s certificate user has SELECT ✓', 'ok']); ok = true;
    v = 'Works, with or without a broken chain. The signature adds exactly one permission (SELECT on dbo.Loan) for code inside this one proc, dynamic SQL included.';
  } else if (ocBody === 'dyn'){
    c.push(['3 · Check SELECT','dbo.Loan','dynamic SQL is a new batch: chain doesn\'t carry over, so app_loans\'s own SELECT is checked ✗','no']); ok = false;
    v = 'Denied. Ownership chains never reach inside sp_executesql or EXEC(@sql). The tempting fix, GRANT SELECT to the app, throws the boundary away. Sign the proc instead.';
  } else if (ocOwner === 'same'){
    c.push(['3 · Check SELECT','dbo.Loan','table owner: dbo = proc owner, so the check is skipped ✓','ok']); ok = true;
    v = 'Works. Same owner, unbroken chain: the app reads the loan through the proc without having any permission on the table itself.';
  } else {
    c.push(['3 · Check SELECT','dbo.Loan','table owner: loan_owner ≠ dbo, chain broken, so app_loans\'s own SELECT is checked ✗','no']); ok = false;
    v = 'Denied. Different owners break the chain. Keep the proc and the tables under one owner (usually dbo), or sign the proc.';
  }
  c.push(ok ? ['4 · Result','1 row returned','','ok'] : ['4 · Result','Msg 229','The SELECT permission was denied on the object \'Loan\'','no']);
  return {c, ok, v};
}
function ocPaint(n){
  const r = ocCards();
  $('#ocF').innerHTML = r.c.map((c, i) => i < n ? fcard(c) : fcard([c[0], '…', '', 'off'])).join('');
  const done = n >= r.c.length;
  $('#ocV').className = 'verdict' + (done ? (r.ok ? ' good' : ' bad') : '');
  $('#ocV').textContent = done ? r.v : '';
  return r.c.length;
}
seg($('#ocO'), v => { ocOwner = v; ocGen++; ocPaint(9); });
seg($('#ocB'), v => { ocBody = v; ocGen++; ocPaint(9); });
$('#ocRun').addEventListener('click', async () => {
  const g = ++ocGen, n = ocPaint(0);
  for (let i = 1; i <= n; i++){ await wait(750); if (g !== ocGen) return; ocPaint(i); }
});
ocPaint(9);

/* ---------- security: least privilege ---------- */
const LP = [
  ['EXEC api.GetLoan @LoanId = 42;', 'what the app does', {sa:1, owner:1, rw:1, exec:1}, true],
  ['SELECT * FROM dbo.Borrower;  -- copy every customer', '', {sa:1, owner:1, rw:1, exec:0}],
  ['UPDATE dbo.Loan SET Rate = 0.01;  -- quietly change data', '', {sa:1, owner:1, rw:1, exec:0}],
  ['DROP TABLE dbo.Loan;', '', {sa:1, owner:1, rw:0, exec:0}],
  ["CREATE USER backdoor WITHOUT LOGIN; ALTER ROLE db_owner ADD MEMBER backdoor;", '', {sa:1, owner:1, rw:0, exec:0}],
  ['SELECT * FROM PayrollDB.dbo.Salary;  -- other databases', '', {sa:1, owner:0, rw:0, exec:0}],
  ["EXEC xp_cmdshell 'whoami';  -- run programs on the server", '', {sa:1, owner:0, rw:0, exec:0}]];
const LP_V = {
  sa:[0,'6 of 6 attacks work. The attacker owns the whole server, every database on it, and can run programs on the machine.'],
  owner:[0,'4 of 6 attacks work. Every customer record can be read, changed or deleted, and the attacker can leave a back door.'],
  rw:[0,'2 of 6 attacks work. No dropping tables, but every customer can still be copied and any number quietly changed.'],
  exec:[1,'0 of 6 attacks work. The attacker can only do what the app does: call procs with parameters, which still check their own rules.']};
function lpRender(k){
  $('#lpL').innerHTML = LP.map(r => {
    const can = r[2][k];
    const pill = r[3] ? '<span class="pill good">app needs this ✓</span>' : (can ? '<span class="pill bad">works</span>' : '<span class="pill good">blocked</span>');
    return '<div class="stmt' + (r[3] ? ' ok' : (can ? ' err' : '')) + '"><span class="src">' + hl(r[0]) + '</span>' + pill + '</div>';
  }).join('');
  $('#lpV').className = 'verdict ' + (LP_V[k][0] ? 'good' : 'bad'); $('#lpV').textContent = LP_V[k][1];
}
seg($('#lp .seg'), lpRender); lpRender('owner');

/* ---------- security: row-level security ---------- */
const RLS = [[101,'B1','Ng',450000],[102,'B2','Patel',320000],[103,'B1','Rossi',510000],[104,'B3','Kim',275000],[105,'B2','Lee',600000],[106,'B1','Tan',380000]];
function rlsRender(k){
  const vis = r => k === 'mgr' || k === 'off' || r[1] === k;
  $('#rlsT').innerHTML = '<thead><tr><th class="num">LoanId</th><th>BrokerId</th><th>Borrower</th><th class="num">Amount</th></tr></thead><tbody>' +
    RLS.map(r => '<tr class="' + (vis(r) ? '' : 'dim struck') + '"><td class="num">' + r[0] + '</td><td>' + r[1] + '</td><td>' + r[2] + '</td><td class="num">' + fmt(r[3]) + '</td></tr>').join('') + '</tbody>';
  const n = RLS.filter(vis).length;
  $('#rlsN').textContent = k === 'off' ? 'No policy: every broker sees all 6 loans, unless every query anyone ever writes remembers its WHERE clause.'
    : k === 'mgr' ? 'IS_MEMBER(\'managers\') = 1, so the predicate lets every row through: 6 of 6.'
    : 'Broker ' + k + ' gets ' + n + ' of 6 rows. The query had no WHERE clause; the policy added "BrokerId = ' + k + '" behind the scenes.';
}
seg($('#rls .seg'), rlsRender); rlsRender('B1');

/* ---------- security: dynamic data masking ---------- */
const DM = [['Jo Bloggs','jo.bloggs@mail.com','0412 345 678',182500],['Sam Lee','sam.lee@corp.com.au','0498 765 432',96000],['Ana Diaz','ana@diaz.net','0400 111 222',131000]];
let dmMode = 'mask', dmGen = 0;
function dmTable(){
  const m = dmMode === 'mask';
  $('#dmT').innerHTML = '<thead><tr><th>Name</th><th>Email</th><th>Phone</th><th class="num">Income</th></tr></thead><tbody>' +
    DM.map(r => '<tr><td>' + r[0] + '</td><td>' + (m ? r[1][0] + 'XXX@XXXX.com' : r[1]) + '</td><td>' + (m ? 'XXXX XXX ' + r[2].slice(-3) : r[2]) + '</td><td class="num">' + (m ? '0' : fmt(r[3])) + '</td></tr>').join('') + '</tbody>';
}
function dmReset(){ dmGen++; $('#dmQ').innerHTML = ''; $('#dmV').className = 'verdict'; $('#dmV').textContent = ''; }
seg($('#dm .seg'), v => { dmMode = v; dmTable(); dmReset(); });
$('#dmHack').addEventListener('click', async () => {
  const g = ++dmGen, x = DM[0][3];
  $('#dmQ').innerHTML = '<div class="stmt"><span class="src">' + hl("SELECT Name FROM dbo.Borrower WHERE Name = 'Jo Bloggs' AND Income > @guess;") + '</span><span class="pill mute">1 row = yes</span></div><div class="chips" id="dmC"></div>';
  $('#dmV').className = 'verdict'; $('#dmV').textContent = '';
  let lo = 0, hi = 1000000, n = 0;
  while (hi - lo > 1){
    const mid = Math.floor((lo + hi) / 2), yes = x > mid; n++;
    if (yes) lo = mid; else hi = mid;
    $('#dmC').insertAdjacentHTML('beforeend', '<span class="chip ' + (yes ? 'hit' : 'null') + ' pop">&gt; ' + fmt(mid) + (yes ? ' ✓' : ' ✗') + '</span>');
    await wait(170); if (g !== dmGen) return;
  }
  $('#dmV').className = 'verdict bad';
  $('#dmV').textContent = 'Income = ' + fmt(hi) + ', found in ' + n + ' yes/no questions without ever seeing the column. Masking stops casual eyes, not someone who can write their own queries. Protect real secrets with permissions or Always Encrypted.';
});
dmTable();

/* ---------- security: encryption vs threats ---------- */
const ENC_F = [['TDE','Transparent Data Encryption'],['Backup encryption','BACKUP ... WITH ENCRYPTION'],['TLS','Encrypt=True on the connection'],['Always Encrypted','column keys held by the app']];
const ENC = {
  backup:{p:'Someone copies a .bak file from a file share and restores it on their own server.',
    r:[['yes','Backups of a TDE database are encrypted too. Without the certificate the restore fails.'],['yes','Encrypted with its own certificate.'],['nope','Only protects data while it travels.'],['part','Encrypted columns stay scrambled in the backup. Other columns don\'t.']],
    v:'TDE or backup encryption. And back up the certificate somewhere safe: without it, you can\'t restore either.'},
  disk:{p:'Someone copies the .mdf and .ldf files from the server, or from a snapshot of its disk.',
    r:[['yes','Data and log files are encrypted on disk.'],['nope','Only covers backup files.'],['nope','Only protects data while it travels.'],['part','Only the encrypted columns.']],
    v:'TDE is built for exactly this: stolen files or disks are unreadable without the server\'s certificate.'},
  wire:{p:'Someone on the network captures the traffic between the app and SQL Server.',
    r:[['nope','Data is decrypted before it\'s sent to the app.'],['nope','Only covers backup files.'],['yes','Encrypts the whole connection.'],['part','Encrypted columns travel scrambled. Everything else still needs TLS.']],
    v:'TLS. Set Encrypt=True and keep TrustServerCertificate=False so the client checks it\'s really talking to your server.'},
  dba:{p:'Someone with full admin rights on the server reads data they shouldn\'t, or their account is stolen.',
    r:[['nope','"Transparent": anyone who can run a query sees plain data.'],['nope','Doesn\'t affect live data.'],['nope','Only protects data while it travels.'],['yes','The keys live with the app, not the server. Admins only ever see scrambled bytes.']],
    v:'Always Encrypted, for the few columns that really need it (tax file numbers, card numbers). It limits what you can query on those columns, so use it sparingly.'},
  inject:{p:'An attacker types SQL into a search box and the app runs it.',
    r:[['nope','The query runs inside the server, after decryption.'],['nope','Doesn\'t affect live data.'],['nope','The attack arrives through the encrypted connection.'],['nope','The app holds the keys, so data fetched through the app is decrypted for the attacker too.']],
    v:'None of them. Encryption can\'t help when the attacker talks through your own app. The fixes are parameters (see Dynamic SQL) and least privilege.'}};
const ENC_PILL = {yes:'<span class="pill good">protects</span>', part:'<span class="pill hot">partly</span>', nope:'<span class="pill mute">no help</span>'};
function encRender(k){
  const t = ENC[k];
  $('#encP').textContent = t.p;
  $('#encC').innerHTML = ENC_F.map((f, i) => '<div class="ecard e-' + t.r[i][0] + '"><div class="top"><b>' + f[0] + '</b>' + ENC_PILL[t.r[i][0]] + '</div><span class="note">' + f[1] + '</span><p>' + esc(t.r[i][1]) + '</p></div>').join('');
  $('#encV').className = 'verdict ' + (k === 'inject' ? 'bad' : 'good'); $('#encV').textContent = 'Use: ' + t.v;
}
seg($('#enc .seg'), encRender); encRender('backup');

/* ---------- backup: restore chain ---------- */
const BK_SPAN = 114, BK_D = 96 + 14 + 37 / 60, BK_LAST = 96 + 14.5, BK_DAYS = ['Sun','Mon','Tue','Wed','Thu'];
let bkMode = 'log';
const bkPos = h => (h / BK_SPAN * 100).toFixed(3) + '%';
const bkDay = h => BK_DAYS[Math.floor(h / 24)];
function bkClock(h){ const d = h % 24, hh = Math.floor(d + 1e-9), mm = Math.round((d - hh) * 60); return bkDay(h) + ' ' + String(hh).padStart(2,'0') + ':' + String(mm).padStart(2,'0'); }
function bkDur(hours){
  let m = Math.round(hours * 60); if (m <= 0) return 'nothing';
  const d = Math.floor(m / 1440); m -= d * 1440; const h = Math.floor(m / 60); m -= h * 60;
  return [d ? d + (d > 1 ? ' days' : ' day') : '', h ? h + ' h' : '', m ? m + ' min' : ''].filter(Boolean).join(' ');
}
const bkMin = m => m >= 60 ? Math.floor(m / 60) + ' h ' + Math.round(m % 60) + ' min' : Math.round(m) + ' min';
function bkCalc(){
  const adhoc = $('#bkAdhoc').checked, tail = $('#bkTail').checked;
  const fulls = bkMode === 'nightly' ? [0,24,48,72,96] : [0];
  const diffs = bkMode === 'nightly' ? [] : [24,48,72,96];
  const baseFull = Math.max(...fulls.filter(h => h <= BK_D));
  const okDiffs = diffs.filter(h => h > baseFull && h <= BK_D && !(adhoc && h > 58));
  const baseDiff = okDiffs.length ? Math.max(...okDiffs) : null;
  let rp = baseDiff !== null ? baseDiff : baseFull;
  const base = rp, items = [];
  items.push({k:'DATABASE', f:'LoanDB_FULL_' + bkDay(baseFull) + '.bak', m:40, t:'full'});
  if (baseDiff !== null) items.push({k:'DATABASE', f:'LoanDB_DIFF_' + bkDay(baseDiff) + '.bak', m:8, t:'diff'});
  let nLog = 0;
  if (bkMode === 'log'){
    nLog = Math.round((BK_LAST - base) / 0.25);
    items.push({k:'LOG', f:'LoanDB_LOG_*.trn  ×' + nLog + ' files (' + bkClock(base + 0.25) + ' → ' + bkClock(BK_LAST) + ')', m:nLog / 3, t:'log'});
    rp = BK_LAST;
    if (tail){ items.push({k:'LOG', f:'LoanDB_tail.trn', m:1, t:'tail'}); rp = BK_D; }
  }
  const files = items.reduce((a, i) => a + (i.t === 'log' ? nLog : 1), 0);
  const mins = items.reduce((a, i) => a + i.m, 0);
  return {adhoc, tail, fulls, diffs, baseFull, baseDiff, base, rp, items, files, mins, nLog, lost:BK_D - rp};
}
function bkRender(){
  const c = bkCalc(), crash = '<div class="bk-crash" style="left:' + bkPos(BK_D) + '"></div>';
  const mark = (h, cls, txt) => '<div class="bk-m ' + cls + '" style="left:' + bkPos(h) + '" title="' + bkClock(h) + '">' + txt + '</div>';
  let full = c.fulls.map(h => mark(h, 'full ' + (h === c.baseFull ? 'use' : 'dim'), 'F')).join('');
  if (c.adhoc) full += mark(58, 'full gone', 'F');
  const diff = c.diffs.map(h => mark(h, 'diff ' + (h === c.baseDiff ? 'use' : (c.adhoc && h > 58 ? 'bad' : 'dim')), 'D')).join('');
  let log = '';
  if (bkMode === 'log'){
    log = '<div class="bk-band" style="left:0;width:' + bkPos(BK_LAST) + '"></div><div class="bk-band use" style="left:' + bkPos(c.base) + ';width:' + bkPos(BK_LAST - c.base) + '"></div>';
    if (c.tail) log += mark(BK_D, 'tail use', 'T');
  }
  const lostW = Math.max(0, c.lost);
  const lost = lostW > 0 ? '<div class="bk-lost" style="left:' + bkPos(c.rp) + ';width:max(4px,' + bkPos(lostW) + ')">' + (lostW > 3 ? 'lost' : '') + '</div>' : '';
  const lane = (n, inner) => '<div class="lane"><span>' + n + '</span><div class="track2">' + inner + crash + '</div></div>';
  $('#bkL').innerHTML = lane('Full', full) + lane('Differential', diff || '<span class="bk-none">none</span>') + lane('Log', log || '<span class="bk-none">none</span>') + lane('Work lost', lost);
  $('#bkAx').innerHTML = BK_DAYS.map((d, i) => '<span style="left:' + bkPos(i * 24 + 12) + '">' + d + '</span>').join('');
  const cell = (k, v, col) => '<div><div class="k">' + k + '</div><div class="v"' + (col ? ' style="color:var(--' + col + ')"' : '') + '>' + v + '</div></div>';
  $('#bkS').innerHTML = cell('Files to restore', fmt(c.files)) + cell('Work lost', bkDur(c.lost), c.lost <= 0 ? 'good' : (c.lost < 1 ? 'hot' : 'bad')) + cell('Restore time ≈', bkMin(c.mins), c.mins > 120 ? 'hot' : '');
  let pre = '';
  if (bkMode === 'log' && c.tail) pre = '<div class="stmt run"><span class="src">' + hl("BACKUP LOG LoanDB TO DISK = 'LoanDB_tail.trn' WITH NO_TRUNCATE, NORECOVERY;  -- first, save the tail") + '</span><span class="pill">1 min</span></div>';
  $('#bkR').innerHTML = pre + c.items.map((it, i) => {
    const last = i === c.items.length - 1;
    return '<div class="stmt ok"><span class="src">' + hl('RESTORE ' + it.k + ' LoanDB FROM DISK = \'' + it.f + '\' WITH ' + (last ? 'RECOVERY;' : 'NORECOVERY;')) + '</span><span class="pill">' + bkMin(it.m) + '</span></div>';
  }).join('');
  let v, good = false;
  if (bkMode === 'nightly') v = 'Lost ' + bkDur(c.lost) + ': everything since midnight. One file, quick restore, but most of the day\x27s work has to be typed in again.';
  else if (bkMode === 'diff') v = c.adhoc
    ? 'The Wednesday and Thursday differentials were built on the deleted ad-hoc full, so they\'re useless. Back to Tuesday: ' + bkDur(c.lost) + ' lost. A COPY_ONLY backup would have left the chain alone.'
    : 'Only the newest differential is needed (it already holds Monday to Wednesday\'s changes), but you still lose ' + bkDur(c.lost) + '.';
  else if (c.tail){ good = c.mins <= 120;
    v = c.adhoc ? 'Still zero loss: full backups don\'t break the log chain, so the log backups bridge the gap. But ' + c.nLog + ' log files take about ' + bkMin(c.mins) + ' to restore. Check that fits your RTO.'
                : 'Zero work lost. The tail-log backup caught the last 7 minutes, so the database comes back exactly as it was at 14:37.'; }
  else v = 'Lost ' + bkDur(c.lost) + ': the gap between the last log backup (14:30) and the crash. Your log backup interval is your RPO.';
  $('#bkV').className = 'verdict ' + (good ? 'good' : ((c.lost > 0 && c.lost < 1) || (bkMode === 'log' && c.tail) ? '' : 'bad'));
  $('#bkV').textContent = v;
}
seg($('#bk .seg'), v => { bkMode = v; bkRender(); });
$('#bkTail').addEventListener('change', bkRender);
$('#bkAdhoc').addEventListener('change', bkRender);
bkRender();

/* ---------- backup: recovery models ---------- */
let rmMode = 'full', rmGen = 0;
const rmUse = h => +(1 + 0.8 * Math.abs(Math.sin(h * 1.7))).toFixed(1);
function rmAt(h){
  if (rmMode === 'full'){ const u = Math.min(30, 1.5 * h); return {u, size:Math.min(30, Math.max(10, Math.ceil(u / 5) * 5)), err:1.5 * h >= 30}; }
  return {u:rmUse(h), size:10, err:false};
}
function rmPaint(n){
  let bars = '';
  for (let h = 1; h <= 24; h++){
    if (h > n){ bars += '<div class="rm-b empty"></div>'; continue; }
    const s = rmAt(h), cls = s.err ? 'err' : (s.u > 20 ? 'warn' : '');
    bars += '<div class="rm-b ' + cls + (rmMode === 'fulllog' ? ' lb' : '') + '" style="height:' + (s.u / 30 * 100) + '%" title="hour ' + h + ': ' + s.u + ' GB"></div>';
  }
  $('#rmC').innerHTML = bars;
  const h = Math.max(1, Math.min(n, 24)), s = rmAt(h);
  const cell = (k, v, col) => '<div><div class="k">' + k + '</div><div class="v"' + (col ? ' style="color:var(--' + col + ')"' : '') + '>' + v + '</div></div>';
  const wait = rmMode === 'full' ? 'LOG_BACKUP' : rmMode === 'fulllog' ? 'LOG_BACKUP between backups, NOTHING just after' : 'NOTHING';
  const pit = rmMode === 'simple' ? ['no', 'bad'] : rmMode === 'full' ? ['only once you back up the log', 'hot'] : ['yes, to any second', 'good'];
  $('#rmS').innerHTML = cell('Hour ' + h + ': log in use', s.u.toFixed(1) + ' GB', s.err ? 'bad' : '') + cell('Log file size', s.size + ' GB', s.size >= 30 ? 'bad' : '') + cell('log_reuse_wait_desc', wait, rmMode === 'simple' ? 'good' : 'hot') + cell('Point-in-time restore?', pit[0], pit[1]);
  const done = n >= 24;
  let v = '', cls = '';
  if (rmMode === 'full' && n >= 20){ cls = 'bad'; v = 'Hour 20: Msg 9002, "The transaction log for database \'LoanDB\' is full due to \'LOG_BACKUP\'." No more inserts, updates or deletes until someone takes a log backup or frees disk space.'; }
  else if (done && rmMode === 'simple'){ v = 'The log stays small, but you can only restore to the moment a full or differential backup was taken. Fine for staging or reporting copies; rarely right for production.'; }
  else if (done && rmMode === 'fulllog'){ cls = 'good'; v = 'The log stays small and every change is kept in the log backups, so you can restore to any second. This is the production setup.'; }
  $('#rmV').className = 'verdict ' + cls; $('#rmV').textContent = v;
}
seg($('#rm .seg'), v => { rmMode = v; rmGen++; rmPaint(24); });
$('#rmPlay').addEventListener('click', async () => {
  const g = ++rmGen;
  for (let i = 0; i <= 24; i++){ rmPaint(i); await wait(180); if (g !== rmGen) return; }
});
rmPaint(24);

/* ---------- backup: point in time ---------- */
const PIT_BASE = [[101,'B1',450000],[102,'B2',320000],[103,'B1',510000],[104,'B3',275000]];
const PIT_E = [
  {m:5,  sql:'INSERT dbo.Loan VALUES (107, \'B2\', 350000);', ok:true},
  {m:11, sql:'UPDATE dbo.Loan SET Amount = 525000 WHERE LoanId = 103;', ok:true},
  {m:17, sql:'DELETE FROM dbo.Loan;  -- oops: no WHERE', ok:false},
  {m:21, sql:'INSERT dbo.Loan VALUES (108, \'B1\', 410000);', ok:true}];
const pitClock = m => { const t = 13 * 60 + 45 + m; return String(Math.floor(t / 60)).padStart(2,'0') + ':' + String(t % 60).padStart(2,'0'); };
function pitRender(){
  const s = +$('#pitR').value;
  $('#pitN').textContent = pitClock(s) + ':59';
  const rows = new Map(PIT_BASE.map(r => [r[0], r.slice()]));
  PIT_E.forEach(e => {
    if (e.m > s) return;
    if (e.m === 5) rows.set(107, [107,'B2',350000]);
    if (e.m === 11 && rows.has(103)) rows.get(103)[2] = 525000;
    if (e.m === 17) rows.clear();
    if (e.m === 21) rows.set(108, [108,'B1',410000]);
  });
  $('#pitE').innerHTML = PIT_E.map(e => {
    const inc = e.m <= s;
    return '<div class="stmt ' + (inc ? (e.ok ? 'ok' : 'err') : 'skip') + '"><span class="src">' + pitClock(e.m) + '  ' + hl(e.sql) + '</span><span class="pill ' + (inc ? (e.ok ? 'good' : 'bad') : 'mute') + '">' + (inc ? 'in the copy' : 'not in the copy') + '</span></div>';
  }).join('');
  $('#pitT').innerHTML = '<thead><tr><th class="num">LoanId</th><th>BrokerId</th><th class="num">Amount</th><th>In restored copy?</th></tr></thead><tbody>' +
    [101,102,103,104,107,108].map(id => {
      const r = rows.get(id), base = PIT_BASE.find(x => x[0] === id) || (id === 107 ? [107,'B2',350000] : [108,'B1',410000]);
      if (!r) return '<tr class="dim"><td class="num">' + id + '</td><td>' + base[1] + '</td><td class="num">—</td><td>missing</td></tr>';
      return '<tr><td class="num">' + id + '</td><td>' + r[1] + '</td><td class="num' + (id === 103 && r[2] !== 510000 ? ' res' : '') + '">' + fmt(r[2]) + '</td><td>yes</td></tr>';
    }).join('') + '</tbody>';
  let v, cls;
  if (s < 5){ cls = ''; v = 'Safe from the DELETE, but the copy is missing two good changes made before it: loan 107 and the new amount on loan 103. Slide later.'; }
  else if (s < 11){ cls = ''; v = 'Safe, but the copy misses the 13:56 change to loan 103. Slide a little later.'; }
  else if (s < 17){ cls = 'good'; v = 'Just right: every good change before the accident, none of the damage. Loan 108 (added at 14:06, after the accident) isn\'t in the copy, which is why you merge the copy back into the live database instead of overwriting it.'; }
  else { cls = 'bad'; v = 'Too late: the DELETE is included, so the copy\'s table is empty too' + (s >= 21 ? ', apart from loan 108.' : '.'); }
  $('#pitV').className = 'verdict ' + cls; $('#pitV').textContent = v;
}
$('#pitR').addEventListener('input', pitRender); pitRender();

/* ---------- HA: the nines ---------- */
const HA_NINES = [
  {p:99,     say:'Over 3 days a year. Fine for an internal report tool, not for anything customers use.'},
  {p:99.9,   say:'About 9 hours a year. One bad patch night or a slow restore uses most of it.'},
  {p:99.95,  say:'About 4 hours a year. Monthly patching with reboots already spends this, so you need a failover partner.'},
  {p:99.99,  say:'About 53 minutes a year. Only automatic failover is fast enough; a person can\'t even log in and diagnose in that time.'},
  {p:99.999, say:'About 5 minutes a year. Automatic failover, multiple zones, rehearsed runbooks, and apps that retry. Very expensive.'}];
function haDur(min){
  if (min < 1) return Math.round(min * 60) + ' s';
  if (min < 60) return (min < 10 ? min.toFixed(1) : Math.round(min)) + ' min';
  if (min < 1440) return (min / 60).toFixed(1) + ' h';
  return (min / 1440).toFixed(1) + ' days';
}
function haNRender(i){
  const n = HA_NINES[i], down = 1 - n.p / 100, yr = down * 365.25 * 1440;
  const cell = (k, v) => '<div><div class="k">' + k + '</div><div class="v">' + v + '</div></div>';
  $('#haNS').innerHTML = cell('Down per year', haDur(yr)) + cell('Down per month', haDur(yr / 12)) + cell('Down per week', haDur(down * 7 * 1440));
  $('#haNB').innerHTML = HA_NINES.map((x, j) => {
    const y = (1 - x.p / 100) * 365.25 * 1440, w = Math.max(3, (Math.log10(y) + 1) / 5 * 100);
    return '<div class="hbar"><span class="nm">' + x.p + '%</span><div class="track"><div class="fill' + (j === i ? ' hot' : '') + '" style="width:' + Math.min(100, w) + '%;' + (j === i ? '' : 'opacity:.35') + '"></div></div><span class="v">' + haDur(y) + '</span></div>';
  }).join('');
  $('#haNV').className = 'verdict'; $('#haNV').textContent = n.say;
}
seg($('#haN .seg'), v => haNRender(+v)); haNRender(1);

/* ---------- HA: sync vs async commit ---------- */
let haCmMode = 'sync', haCmGen = 0;
const HA_CRASH = 5;
function haCmTx(t){
  const T = [];
  for (let k = 1; k <= 5; k++){
    const s = haCmMode === 'sync' ? 2 * k - 1 : k;
    if (s > t) break;
    const onSec = haCmMode === 'sync' ? s + 1 <= t : s + 2 <= t;
    const told = haCmMode === 'sync' ? s + 2 <= t : true;
    T.push({k, onSec, told});
  }
  return T;
}
function haCmPaint(t, crashed){
  const T = haCmTx(t), sync = haCmMode === 'sync';
  const flying = T.filter(x => !x.onSec).map(x => 'T' + x.k);
  const acks = sync ? T.filter(x => x.onSec && !x.told).map(x => 'T' + x.k) : [];
  $('#haCmW').innerHTML =
    '<div class="ha-box' + (crashed ? ' down' : ' prim') + '"><span class="k">' + (crashed ? 'SQL-A · crashed' : 'SQL-A · primary') + '</span><b>' + T.length + ' saved</b></div>' +
    '<div class="ha-pipe"><div class="ha-pkts">' + (crashed ? '<span class="ha-pk lost">connection lost</span>' :
      flying.map(x => '<span class="ha-pk">' + x + ' →</span>').join('') + acks.map(x => '<span class="ha-pk ack">← ack ' + x + '</span>').join('')) + '</div></div>' +
    '<div class="ha-box' + (crashed ? ' prim' : '') + '"><span class="k">' + (crashed ? 'SQL-B · new primary' : 'SQL-B · secondary') + '</span><b>' + T.filter(x => x.onSec).length + ' saved</b></div>';
  $('#haCmT').innerHTML = T.map(x => {
    let cls = '', pill;
    if (crashed && x.told && !x.onSec){ cls = ' err'; pill = '<span class="pill bad">app was told "saved": LOST</span>'; }
    else if (crashed && !x.told){ pill = '<span class="pill hot">app got an error: outcome unknown, check before retrying</span>'; }
    else if (x.onSec){ cls = ' ok'; pill = '<span class="pill good">' + (x.told ? 'committed · on both' : 'on both · ack on its way') + '</span>'; }
    else pill = sync ? '<span class="pill hot">app waiting for SQL-B</span>' : '<span class="pill hot">committed · not on SQL-B yet</span>';
    return '<div class="stmt' + cls + '"><span class="src">' + hl('T' + x.k + ': INSERT dbo.Payment … ; COMMIT;') + '</span>' + pill + '</div>';
  }).join('') || '<p class="note">Press Play to start sending transactions.</p>';
  const told = T.filter(x => x.told).length, lost = T.filter(x => x.told && !x.onSec).length;
  const cell = (k, v, c) => '<div><div class="k">' + k + '</div><div class="v"' + (c ? ' style="color:var(--' + c + ')"' : '') + '>' + v + '</div></div>';
  $('#haCmS').innerHTML = cell('Each commit waits', sync ? '≈ 3 ms (round trip)' : '≈ 1 ms (local only)') + cell('App told "committed"', told) +
    cell('Lost after failover', crashed ? lost : '…', crashed ? (lost ? 'bad' : 'good') : '');
  $('#haCmV').className = 'verdict' + (crashed ? (lost ? ' bad' : ' good') : '');
  $('#haCmV').textContent = !crashed ? '' : sync
    ? 'Nothing the app was told about is lost: every "committed" was already on SQL-B. The cost: each commit waited for the round trip, so only ' + told + ' finished in the time async did 5.'
    : lost + ' transactions the app was told were saved are gone: they were still on their way to SQL-B. Fast commits, but a crash costs whatever was in flight. And async replicas never fail over by themselves: a DBA has to force the failover and accept this loss.';
}
seg($('#haCm .seg'), v => { haCmMode = v; haCmGen++; haCmPaint(HA_CRASH, true); });
$('#haCmPlay').addEventListener('click', async () => {
  const g = ++haCmGen;
  for (let t = 0; t <= HA_CRASH; t++){ haCmPaint(t, false); await wait(900); if (g !== haCmGen) return; }
  haCmPaint(HA_CRASH, true);
});
haCmPaint(0, false);

/* ---------- HA: quorum ---------- */
const HA_Q_CFG = {two:['SQL-A','SQL-B'], witness:['SQL-A','SQL-B','Witness'], three:['SQL-A','SQL-B','SQL-C']};
let haQCfg = 'witness', haQDown = new Set();
function haQRender(){
  const voters = HA_Q_CFG[haQCfg], cut = $('#haQCut').checked, need = Math.floor(voters.length / 2) + 1;
  const up = v => !haQDown.has(v);
  const sideA = cut ? voters.filter(v => v === 'SQL-A' && up(v)) : voters.filter(up);
  const sideB = cut ? voters.filter(v => v !== 'SQL-A' && up(v)) : [];
  const qA = sideA.length >= need, qB = sideB.length >= need;
  const pickPrim = side => side.includes('SQL-A') ? 'SQL-A' : side.find(v => v !== 'Witness');
  let prim = null;
  if (qA) prim = pickPrim(sideA); else if (qB) prim = pickPrim(sideB);
  $('#haQN').innerHTML = voters.map((v, i) => {
    const w = v === 'Witness', cls = 'ha-node' + (w ? ' wit' : '') + (up(v) ? '' : ' off') + (v === prim ? ' prim' : '');
    const role = !up(v) ? 'switched off' : w ? 'tie-breaker vote' : v === prim ? 'PRIMARY' : (prim ? 'secondary' : 'offline: no quorum');
    return (cut && i === 1 ? '<div class="ha-cut" aria-hidden="true">✂ network cut</div>' : '') +
      '<button type="button" class="' + cls + '" data-n="' + v + '" aria-pressed="' + up(v) + '"><span class="k">' + (w ? 'File share' : 'Node') + '</span><b>' + v + '</b><span class="note">' + role + '</span></button>';
  }).join('');
  const cell = (k, v, c) => '<div><div class="k">' + k + '</div><div class="v"' + (c ? ' style="color:var(--' + c + ')"' : '') + '>' + v + '</div></div>';
  const best = Math.max(sideA.length, sideB.length);
  $('#haQS').innerHTML = cell('Votes needed', need + ' of ' + voters.length) + cell(cut ? 'Biggest group has' : 'Votes online', best) +
    cell('Database is', prim ? 'online on ' + prim : 'offline', prim ? 'good' : 'bad');
  let v, ok = !!prim;
  if (cut){
    v = prim ? 'Split handled. SQL-A alone has only 1 vote, so it stops serving. The other side has a majority, so ' + prim + ' takes over. Only one primary ever exists: no split-brain.'
      : 'Neither side has a majority, so both stop. That\'s an outage, but a safe one: two primaries taking different orders would be far worse. ' + (haQCfg === 'two' ? 'This is exactly why a 2-node cluster needs a witness.' : '');
  } else if (!prim){
    v = 'Only ' + best + ' of ' + voters.length + ' votes left, which isn\'t a majority. The cluster shuts down on purpose and the database goes offline, even on a healthy server.' + (haQCfg === 'two' ? ' With 2 nodes and no witness, losing a node can stop everything. Dynamic quorum sometimes saves you, but don\'t count on it: add a witness.' : '');
  } else if (prim !== 'SQL-A'){
    v = 'SQL-A is gone, but ' + best + ' of ' + voters.length + ' votes remain, so the cluster keeps quorum and fails over to ' + prim + ' automatically, typically within seconds.';
  } else {
    v = best + ' of ' + voters.length + ' votes online. Quorum is kept and SQL-A stays primary. Try switching servers off, or cutting the network.';
  }
  $('#haQV').className = 'verdict ' + (ok ? 'good' : 'bad'); $('#haQV').textContent = v;
}
$('#haQN').addEventListener('click', e => {
  const b = e.target.closest('button[data-n]'); if (!b) return;
  const n = b.dataset.n; haQDown.has(n) ? haQDown.delete(n) : haQDown.add(n); haQRender();
});
seg($('#haQ .seg'), v => { haQCfg = v; haQDown = new Set(); haQRender(); });
$('#haQCut').addEventListener('change', haQRender);
haQRender();

/* ---------- HA: listener ---------- */
let haLIntent = 'rw';
function haLRender(){
  const fo = $('#haLF').checked, msf = $('#haLM').checked;
  const prim = fo ? 'SQL-B' : 'SQL-A', sec = fo ? 'SQL-A' : 'SQL-B';
  const ip = fo ? '10.2.0.50' : '10.1.0.50';
  const slow = fo && !msf;
  const target = haLIntent === 'ro' ? sec : prim;
  const cards = [
    ['1 · App', 'loans-ag.corp.local', 'ApplicationIntent=' + (haLIntent === 'ro' ? 'ReadOnly' : 'ReadWrite') + (msf ? '; MultiSubnetFailover=True' : ''), 'ok'],
    ['2 · DNS gives the listener\'s IPs', '10.1.0.50 · 10.2.0.50', 'online now: ' + ip + (msf ? ' · tried both at once' : ' · tried one at a time'), slow ? 'no' : 'ok'],
    ['3 · Primary ' + prim, haLIntent === 'ro' ? 'redirects to ' + sec : 'accepts the login', haLIntent === 'ro' ? 'read-only routing list' : 'reads and writes', slow ? 'off' : 'ok'],
    ['4 · Result', slow ? 'timeout after 15 s' : 'connected to ' + target, slow ? 'waited on 10.1.0.50, which is offline after the failover' : (haLIntent === 'ro' ? 'reports run on the secondary' : 'can read and write'), slow ? 'no' : 'ok']];
  $('#haLC').innerHTML = cards.map(fcard).join('');
  $('#haLV').className = 'verdict ' + (slow ? 'bad' : 'good');
  $('#haLV').textContent = slow
    ? 'Without MultiSubnetFailover the driver tries the listener\'s IPs one by one. The old subnet\'s address is now offline, and that dead address only gives up after about 21 seconds of TCP retries. The app\'s 15-second connect timeout fires first, so the connection fails. Add MultiSubnetFailover=True.'
    : haLIntent === 'ro'
      ? 'ReadOnly connections land on ' + sec + ', so heavy reports don\'t slow down the primary. The app used the same name; read-only routing did the rest.'
      : 'The app reached the primary (' + prim + ') through the listener' + (fo ? ', even though it moved to another subnet. Nobody changed a config file.' : '. After a failover, the same name will lead to the new primary.');
}
seg($('#haL .seg'), v => { haLIntent = v; haLRender(); });
$('#haLF').addEventListener('change', haLRender);
$('#haLM').addEventListener('change', haLRender);
haLRender();

/* ---------- HA: monitoring ---------- */
const HA_MON = {
  quiet:{rows:[['SQL-A','yes','SYNCHRONIZED','NULL','NULL'],['SQL-B','no','SYNCHRONIZED',0,12],['SQL-DR','no','SYNCHRONIZING',35,180]], bad:0,
    v:'Healthy. SQL-B is in step with the primary. SQL-DR (asynchronous) is a fraction of a second behind, which is normal over a long-distance link.'},
  rebuild:{rows:[['SQL-A','yes','SYNCHRONIZED','NULL','NULL'],['SQL-B','no','SYNCHRONIZED',0,2516582],['SQL-DR','no','SYNCHRONIZING',6291456,950000]], bad:1,
    v:'An index rebuild writes gigabytes of log. SQL-B still has every change (send queue 0, so no data at risk), but has 2.4 GB left to replay: a failover now would take minutes, not seconds. SQL-DR is 6 GB behind: that\'s data at risk. Rebuild in smaller pieces, or use RESUMABLE = ON.'},
  wan:{rows:[['SQL-A','yes','SYNCHRONIZED','NULL','NULL'],['SQL-B','no','SYNCHRONIZED',0,20],['SQL-DR','no','SYNCHRONIZING',901120,40]], bad:1,
    v:'The link to the DR site can\'t keep up. 880 MB of changes haven\'t left the primary for SQL-DR: if the main site burned down now, that\'s the work you\'d lose. Check the bandwidth, or move the DR replica somewhere closer.'},
  down:{rows:[['SQL-A','yes','SYNCHRONIZING','NULL','NULL'],['SQL-B','no','NOT SYNCHRONIZING','—','—'],['SQL-DR','no','SYNCHRONIZING',40,150]], bad:1,
    v:'SQL-B is offline, so there\'s no automatic failover partner right now. Also, the primary must keep all the log SQL-B hasn\'t received, so the log file grows until SQL-B returns. Fix it or remove it from the AG before the log disk fills.'}};
function haMRender(k){
  const m = HA_MON[k];
  const kb = v => typeof v === 'number' ? (v >= 1000000 ? (v / 1048576).toFixed(1) + ' GB' : v >= 1000 ? Math.round(v / 1024) + ' MB' : v + ' KB') : v;
  const st = s => '<span class="pill ' + (s === 'SYNCHRONIZED' ? 'good' : s === 'SYNCHRONIZING' ? 'mute' : 'bad') + '">' + s + '</span>';
  const q = v => typeof v === 'number' && v >= 500000 ? ' class="num ha-warn"' : ' class="num"';
  $('#haMT').innerHTML = '<thead><tr><th>replica</th><th>primary?</th><th>synchronization_state</th><th class="num">send queue (RPO)</th><th class="num">redo queue (RTO)</th></tr></thead><tbody>' +
    m.rows.map(r => '<tr><td>' + r[0] + '</td><td>' + r[1] + '</td><td>' + st(r[2]) + '</td><td' + q(r[3]) + '>' + kb(r[3]) + '</td><td' + q(r[4]) + '>' + kb(r[4]) + '</td></tr>').join('') + '</tbody>';
  $('#haMV').className = 'verdict ' + (m.bad ? 'bad' : 'good'); $('#haMV').textContent = m.v;
}
seg($('#haM .seg'), haMRender); haMRender('quiet');

/* ---------- Query Store: storage and READ_ONLY ---------- */
let qsStMode = 'all', qsStGen = 0;
function qsStSim(){
  const rate = qsStMode === 'all' ? 40 : 10, clean = $('#qsStClean').checked, out = [];
  let u = 0, ro = 0, roDay = 0;
  for (let d = 1; d <= 60; d++){
    if (!ro){
      u += rate;
      if (d > 30) u -= rate;
      if (clean && u >= 900) u = 800;
      if (!clean && u >= 1000){ u = 1000; ro = 1; roDay = d; }
    }
    out.push({u, ro, warn: u >= 900});
  }
  return {out, roDay, clean};
}
function qsStPaint(n){
  const s = qsStSim(), cur = s.out[Math.max(0, Math.min(n, 60) - 1)];
  $('#qsStC').innerHTML = s.out.map((x, i) => i >= n ? '<div class="qs-b qs-empty"></div>'
    : '<div class="qs-b' + (x.ro ? ' qs-ro' : x.warn ? ' qs-warn' : '') + '" style="height:' + (x.u / 1000 * 100) + '%" title="day ' + (i + 1) + ': ' + x.u + ' MB"></div>').join('');
  const cell = (k, v, c) => '<div><div class="k">' + k + '</div><div class="v"' + (c ? ' style="color:var(--' + c + ')"' : '') + '>' + v + '</div></div>';
  const day = Math.max(1, Math.min(n, 60));
  $('#qsStS').innerHTML = cell('Day', day) + cell('current_storage_size_mb', fmt(cur.u) + ' / 1,000', cur.ro ? 'bad' : cur.warn ? 'hot' : '') +
    cell('actual_state_desc', cur.ro ? 'READ_ONLY' : 'READ_WRITE', cur.ro ? 'bad' : 'good') + cell('readonly_reason', cur.ro ? '65536 (full)' : '0', cur.ro ? 'bad' : '');
  let v = '', c = '';
  if (n >= 60 || (s.roDay && n >= s.roDay)){
    if (s.roDay){ c = 'bad'; v = 'Day ' + s.roDay + ': Query Store filled up and quietly switched to READ_ONLY. Nothing new is recorded, so next week’s slowdown won’t be in it. No error, no alert unless you set one up.'; }
    else if (qsStMode === 'all'){ c = ''; v = 'Still recording, but only because cleanup keeps deleting data to make room. With ALL, most of the space goes on one-off queries you’ll never look at, and useful history gets thrown away first.'; }
    else { c = 'good'; v = 'AUTO skips the noise, so 30 days of history fits in under a third of the space. This is the setup you want.'; }
  }
  $('#qsStV').className = 'verdict ' + c; $('#qsStV').textContent = v;
}
seg($('#qsSt .seg'), v => { qsStMode = v; qsStGen++; qsStPaint(60); });
$('#qsStClean').addEventListener('change', () => { qsStGen++; qsStPaint(60); });
$('#qsStPlay').addEventListener('click', async () => {
  const g = ++qsStGen;
  for (let i = 0; i <= 60; i++){ qsStPaint(i); await wait(70); if (g !== qsStGen) return; }
});
qsStPaint(60);

/* ---------- Query Store: plan regression ---------- */
const QS_A = [48, 52, 45, 50, 55, 47, 51, 49, 46, 53, 50, 48, 52, 47];
const QS_B = [7400, 8200, 7900, 8600, 7700, 8100, 8300, 7800, 8000, 8400, 7600, 8200, 7900, 8100];
let qsRgMode = 'none', qsRgGen = 0;
function qsRgPoint(i){
  if (i < 4) return {p:'A', ms:QS_A[i], f:false};
  if (qsRgMode === 'force' && i >= 8) return {p:'A', ms:QS_A[i], f:true};
  return {p:'B', ms:QS_B[i], f:false, tried: qsRgMode === 'fail' && i >= 8};
}
function qsRgPaint(n){
  const hgt = ms => Math.max(4, (Math.log10(ms) - 1) / 3 * 100);
  let h = '';
  for (let i = 0; i < 14; i++){
    if (i >= n){ h += '<div class="qs-b qs-empty"></div>'; continue; }
    const x = qsRgPoint(i);
    h += '<div class="qs-b ' + (x.p === 'A' ? 'qs-pa' : 'qs-pb') + (x.f ? ' qs-forced' : '') + (x.tried ? ' qs-tried' : '') + '" style="height:' + hgt(x.ms) + '%" title="' + fmt(x.ms) + ' ms, plan ' + x.p + '"></div>';
  }
  const marks = '<div class="qs-flag" style="left:' + (4 / 14 * 100) + '%">stats updated</div>' + (qsRgMode !== 'none' ? '<div class="qs-flag qs-flag-f" style="left:' + (8 / 14 * 100) + '%">' + (qsRgMode === 'fail' ? 'force (index gone)' : 'force plan A') + '</div>' : '');
  $('#qsRgC').innerHTML = h + marks;
  const last = qsRgPoint(Math.max(0, Math.min(n, 14) - 1));
  const cell = (k, v, c) => '<div><div class="k">' + k + '</div><div class="v"' + (c ? ' style="color:var(--' + c + ')"' : '') + '>' + v + '</div></div>';
  const forced = qsRgMode !== 'none' && n > 8;
  $('#qsRgS').innerHTML = cell('Plan in use', 'plan ' + last.p, last.p === 'A' ? 'good' : 'hot') + cell('Duration', fmt(last.ms) + ' ms', last.p === 'A' ? 'good' : 'bad') +
    cell('is_forced_plan (A)', forced ? '1' : '0') + cell('last_force_failure_reason', qsRgMode === 'fail' && n > 8 ? 'NO_INDEX' : 'NONE', qsRgMode === 'fail' && n > 8 ? 'bad' : '');
  let v = '', c = '';
  if (n >= 14){
    if (qsRgMode === 'none'){ c = 'bad'; v = 'Since Wednesday’s statistics update the query uses plan B and runs about 160 times slower. Same code, same data. Query Store kept both plans, so you can prove what changed and when.'; }
    else if (qsRgMode === 'force'){ c = 'good'; v = 'From Friday the query is back to about 50 ms: Query Store makes SQL Server compile plan A every time. Now find out why the optimizer liked plan B, fix that, and unforce.'; }
    else { c = 'bad'; v = 'Forcing failed: plan A needs an index that no longer exists, so SQL Server compiles its own plan (B again) and records NO_INDEX in last_force_failure_reason_desc. Nothing errors; you only see it if you check forced plans.'; }
  }
  $('#qsRgV').className = 'verdict ' + c; $('#qsRgV').textContent = v;
}
seg($('#qsRg .seg'), v => { qsRgMode = v; qsRgGen++; qsRgPaint(14); });
$('#qsRgPlay').addEventListener('click', async () => {
  const g = ++qsRgGen;
  for (let i = 0; i <= 14; i++){ qsRgPaint(i); await wait(280); if (g !== qsRgGen) return; }
});
qsRgPaint(14);

/* ---------- Query Store: top queries by metric ---------- */
const QS_Q = [
  {n:'Get loan by id', x:2400000, cpu:0.4, dur:0.5},
  {n:'Monthly arrears report', x:30, cpu:45000, dur:60000},
  {n:'Search borrowers (LIKE %name%)', x:18000, cpu:85, dur:120},
  {n:'Dashboard counts', x:86400, cpu:6, dur:9},
  {n:'Nightly interest run', x:1, cpu:600000, dur:900000},
  {n:'Get fees for loan', x:900000, cpu:1.1, dur:1.5}];
const QS_TN = {
  cpu:'Total CPU = executions × CPU per run. The borrower search wins: not the slowest query, but busy all day. Fix this one and the whole server gets quieter.',
  dur:'Average duration is what one person waits. The nightly run tops this list, but it runs once while everyone sleeps. It’s only a problem if it threatens its time window.',
  exec:'Execution counts find the chatty queries. 2.4 million lookups a day are each tiny, but caching them in the app or batching them could remove most of the round trips.'};
const qsDur = ms => ms >= 60000 ? (ms / 60000).toFixed(1) + ' min' : ms >= 1000 ? (ms / 1000).toFixed(1) + ' s' : ms + ' ms';
function qsTpRender(k){
  const val = q => k === 'cpu' ? q.x * q.cpu / 1000 : k === 'dur' ? q.dur : q.x;
  const rows = QS_Q.slice().sort((a, b) => val(b) - val(a)).slice(0, 5), max = val(rows[0]);
  const show = q => k === 'cpu' ? fmt(Math.round(val(q))) + ' s' : k === 'dur' ? qsDur(q.dur) : fmt(q.x);
  $('#qsTpT').innerHTML = '<thead><tr><th class="num">#</th><th>Query</th><th class="num">Runs</th><th class="num">Avg duration</th><th class="num">Total CPU</th><th class="qs-barcol">' + ({cpu:'Total CPU', dur:'Avg duration', exec:'Executions'})[k] + '</th></tr></thead><tbody>' +
    rows.map((q, i) => '<tr' + (i === 0 ? ' class="inres"' : '') + '><td class="num">' + (i + 1) + '</td><td>' + esc(q.n) + '</td><td class="num">' + fmt(q.x) + '</td><td class="num">' + qsDur(q.dur) + '</td><td class="num">' + fmt(Math.round(q.x * q.cpu / 1000)) + ' s</td><td class="qs-barcol"><div class="qs-bar"><i style="width:' + Math.max(2, val(q) / max * 100) + '%"></i><span>' + show(q) + '</span></div></td></tr>').join('') + '</tbody>';
  $('#qsTpN').textContent = QS_TN[k];
}
seg($('#qsTp .seg'), qsTpRender); qsTpRender('cpu');

/* ---------- Query Store: waits per query ---------- */
const QS_W = {
  search:{w:[['CPU',68],['Buffer IO',24],['Network IO',5],['Lock',3]],
    v:'Mostly CPU and Buffer IO: it reads and checks far too many rows. LIKE ‘%name%’ can’t seek, so it scans. Fix the query or the index, not the server.', l:'#sargable'},
  status:{w:[['Lock',81],['CPU',9],['Tran Log IO',7],['Buffer IO',3]],
    v:'81% Lock: the query itself is fast, it just queues behind other sessions. Look for the head blocker and long transactions.', l:'#locking'},
  report:{w:[['Memory',42],['Parallelism',27],['CPU',21],['Buffer IO',10]],
    v:'Memory waits usually mean it queued for a memory grant before it could even start, and Parallelism means threads waited on each other. Check the estimates and the grant size.', l:'#spills'}};
function qsWtRender(k){
  const m = QS_W[k];
  $('#qsWtB').innerHTML = m.w.map(r => '<div class="hbar"><span class="nm">' + r[0] + '</span><div class="track"><div class="fill' + (r[1] > 40 ? ' hot' : '') + '" style="width:' + r[1] + '%"></div></div><span class="v">' + r[1] + '%</span></div>').join('');
  $('#qsWtV').innerHTML = esc(m.v) + ' <a href="' + m.l + '">Related lesson →</a>';
}
seg($('#qsWt .seg'), qsWtRender); qsWtRender('search');

/* ---------- Query Store: forcing vs hints vs PSP ---------- */
const QS_H = {
  one:{s:[['EXEC sp_query_store_force_plan @query_id = 42, @plan_id = 7;','force plan','ok']],
    v:'Plan forcing. Works on any version with Query Store (2016+). Best when one plan is good for every value the query receives.'},
  hint:{s:[["EXEC sys.sp_query_store_set_hints @query_id = 57, @query_hints = N'OPTION (MAXDOP 2)';",'hint','ok'],["EXEC sys.sp_query_store_set_hints @query_id = 42, @query_hints = N'OPTION (RECOMPILE)';",'hint','ok']],
    v:'A Query Store hint (SQL Server 2022+, Azure SQL). Same effect as editing OPTION(...) into the query (not every hint is supported), for a vendor app or a query buried in code you can’t deploy today.'},
  psp:{s:[['ALTER DATABASE LoanDB SET COMPATIBILITY_LEVEL = 160;','turn on PSP','ok'],["EXEC dbo.GetLoans @BrokerId = 'B1';   -- 12 loans: seek plan",'variant 1','info'],["EXEC dbo.GetLoans @BrokerId = 'B9';   -- 800,000 loans: scan plan",'variant 2','info']],
    v:'Parameter Sensitive Plan optimization (SQL Server 2022). Forcing one plan would hurt either the small or the big broker; PSP keeps a plan per size bucket and picks one per call.'}};
function qsHnRender(k){
  const m = QS_H[k];
  $('#qsHnS').innerHTML = m.s.map(r => '<div class="stmt' + (r[2] === 'ok' ? ' ok' : '') + '"><span class="src">' + hl(r[0]) + '</span><span class="pill' + (r[2] === 'ok' ? ' good' : ' mute') + '">' + r[1] + '</span></div>').join('');
  $('#qsHnV').className = 'verdict good'; $('#qsHnV').textContent = m.v;
}
seg($('#qsHn .seg'), qsHnRender); qsHnRender('one');

/* ---------- partitioning: RANGE LEFT vs RIGHT ---------- */
const PRT_BND = ['2026-01-01', '2026-02-01', '2026-03-01'];
const PRT_ROWS = ['2025-12-31', '2026-01-01', '2026-01-20', '2026-02-01', '2026-02-14', '2026-03-01', '2026-03-09'];
const PRT_LBL = {
  right:['before 1 Jan', '1 Jan to 31 Jan', '1 Feb to 28 Feb', '1 Mar onwards'],
  left:['up to and including 1 Jan', '2 Jan to 1 Feb', '2 Feb to 1 Mar', 'after 1 Mar']};
let prtBMode = 'right', prtBGen = 0;
function prtBSlot(d){ return PRT_BND.filter(b => prtBMode === 'right' ? b <= d : b < d).length; }
function prtBPaint(n){
  const slots = [[], [], [], []];
  PRT_ROWS.slice(0, n).forEach(d => slots[prtBSlot(d)].push(d));
  $('#prtBD').innerHTML = slots.map((s, i) => '<div class="prt-drawer"><span class="prt-dk">Partition ' + (i + 1) + '</span><span class="note">' + PRT_LBL[prtBMode][i] + '</span><div class="chips">' +
    s.map(d => '<span class="chip pop' + (d === '2026-02-01' ? (prtBMode === 'right' ? ' hit' : ' null') : '') + '">' + d.slice(5) + '</span>').join('') + '</div></div>').join('');
  const done = n >= PRT_ROWS.length;
  $('#prtBV').className = 'verdict' + (done ? (prtBMode === 'right' ? ' good' : ' bad') : '');
  $('#prtBV').textContent = !done ? '' : prtBMode === 'right'
    ? '1 Feb landed in the February partition, and every partition holds exactly one calendar month. RANGE RIGHT is the natural choice for dates.'
    : '1 Feb landed in the January partition (and 1 Jan with December, 1 Mar with February). To fix it you would need boundaries like 31 Jan, which break as soon as the column holds times too. Use RANGE RIGHT for dates.';
}
seg($('#prtB .seg'), v => { prtBMode = v; prtBGen++; prtBPaint(99); });
$('#prtBPlay').addEventListener('click', async () => {
  const g = ++prtBGen;
  for (let i = 0; i <= PRT_ROWS.length; i++){ prtBPaint(i); await wait(450); if (g !== prtBGen) return; }
});
prtBPaint(99);

/* ---------- partitioning: elimination ---------- */
const PRT_MON = ['Jan','Feb','Mar','Apr','May','Jun','Jul','Aug','Sep','Oct','Nov','Dec'];
const PRT_Q = {
  month:{sql:"SELECT SUM(Amount) FROM dbo.Orders WHERE OrderDate >= '2026-03-01' AND OrderDate < '2026-04-01';", read:[2], rows:'2.5 million', acc:'3', ok:1,
    v:'1 of 12 partitions read. The filter is a plain range on the partition column, so SQL Server knows only March can match.'},
  open:{sql:"SELECT SUM(Amount) FROM dbo.Orders WHERE OrderDate >= '2026-03-01';", read:[2,3,4,5,6,7,8,9,10,11], rows:'25 million', acc:'3..12', ok:1,
    v:'10 of 12 partitions read. Still elimination: January and February are skipped because they can’t contain a match.'},
  fn:{sql:'SELECT SUM(Amount) FROM dbo.Orders WHERE YEAR(OrderDate) = 2026 AND MONTH(OrderDate) = 3;', read:'all', rows:'30 million', acc:'1..12', ok:0,
    v:'All 12 partitions read. SQL Server can’t know which partition holds "MONTH(OrderDate) = 3" without calculating it for every row. Rewrite it as a plain date range.'},
  conv:{sql:"SELECT SUM(Amount) FROM dbo.Orders WHERE CONVERT(char(7), OrderDate, 120) = '2026-03';", read:'all', rows:'30 million', acc:'1..12', ok:0,
    v:'All 12 partitions read. Turning the column into text hides it from both the index and the partition function. Same fix: a plain date range.'},
  or:{sql:"SELECT SUM(Amount) FROM dbo.Orders WHERE OrderDate = '2026-03-15' OR CustomerId = 42;", read:'all', rows:'30 million', acc:'1..12', ok:0,
    v:'All 12 partitions read. Customer 42’s orders could be in any month, so the OR forces every partition open. If this is a hot path, split it into two queries combined with UNION (or exclude the first branch\u2019s rows in the second query) so rows matching both aren\u2019t counted twice.'},
  other:{sql:'SELECT SUM(Amount) FROM dbo.Orders WHERE CustomerId = 42;', read:'all', rows:'about 40', acc:'1..12', ok:2,
    v:'All 12 partitions opened, but each one is a tiny seek on the aligned CustomerId index: 12 small seeks instead of 1. Not a disaster, just a reminder that partitioning doesn’t make queries like this faster, and can make them a little slower.'}};
let prtEGen = 0;
function prtEPaint(lit, done){
  const q = PRT_Q[$('#prtEQ').value], rd = q.read === 'all' ? PRT_MON.map((_, i) => i) : q.read;
  $('#prtESql').innerHTML = hl(q.sql);
  $('#prtEC').innerHTML = PRT_MON.map((m, i) => {
    const on = rd.indexOf(i) >= 0 && rd.indexOf(i) < lit;
    return '<div class="prt-cell' + (on ? (q.ok === 1 ? ' prt-read' : q.ok === 2 ? ' prt-seek' : ' prt-scan') : (done && rd.indexOf(i) < 0 ? ' prt-skip' : '')) + '"><b>' + m + '</b><span>2.5M</span></div>';
  }).join('');
  const cell = (k, v, c) => '<div><div class="k">' + k + '</div><div class="v"' + (c ? ' style="color:var(--' + c + ')"' : '') + '>' + v + '</div></div>';
  $('#prtES').innerHTML = done
    ? cell('Partitions read', rd.length + ' of 12', rd.length === 12 ? (q.ok === 2 ? 'hot' : 'bad') : 'good') + cell('Rows read', q.rows) + cell('Actual Partitions Accessed', q.acc)
    : cell('Partitions read', '…') + cell('Rows read', '…') + cell('Actual Partitions Accessed', '…');
  $('#prtEV').className = 'verdict' + (done ? (q.ok === 1 ? ' good' : q.ok === 2 ? '' : ' bad') : '');
  $('#prtEV').textContent = done ? q.v : '';
  return rd.length;
}
$('#prtEQ').addEventListener('change', () => { prtEGen++; prtEPaint(99, true); });
$('#prtEPlay').addEventListener('click', async () => {
  const g = ++prtEGen, n = prtEPaint(0, false);
  for (let i = 1; i <= n; i++){ await wait(160); if (g !== prtEGen) return; prtEPaint(i, false); }
  await wait(200); if (g !== prtEGen) return; prtEPaint(99, true);
});
prtEPaint(99, true);

/* ---------- partitioning: sliding window ---------- */
const PRT_S0 = [['before Jan', 0], ['Jan', 2.5], ['Feb', 2.5], ['Mar', 2.5], ['Apr', 2.5], ['May', 2.5], ['Jun', 2.5], ['Jul onwards', 0]];
const PRT_SW = [
  {sql:'ALTER TABLE dbo.Orders SWITCH PARTITION 2 TO dbo.Orders_Archive\n  WITH (WAIT_AT_LOW_PRIORITY (MAX_DURATION = 1 MINUTES, ABORT_AFTER_WAIT = SELF));', say:'January moves to the archive table. Only metadata changes: no rows are copied. First it needs a Sch-M lock, which waits for running queries on the table to finish.',
    t:'0.01 s', log:'a few KB', lk:'Sch-M lock, once granted',
    f:p => { p[1][1] = 0; return 2.5; }},
  {sql:"ALTER PARTITION FUNCTION pfMonth() MERGE RANGE ('2026-01-01');", say:'The empty "before Jan" and empty January partitions merge. Both are empty, so nothing moves.',
    t:'0.01 s', log:'a few KB', lk:'Sch-M lock, once granted',
    f:p => { p.splice(0, 2, ['before Feb', 0]); }},
  {sql:"ALTER PARTITION SCHEME psMonth NEXT USED [PRIMARY];\nALTER PARTITION FUNCTION pfMonth() SPLIT RANGE ('2026-08-01');", say:'The empty last partition splits into July and "Aug onwards". Empty again, so instant.',
    t:'0.01 s', log:'a few KB', lk:'Sch-M lock, once granted',
    f:p => { p.splice(p.length - 1, 1, ['Jul', 0], ['Aug onwards', 0]); }},
  {sql:'ALTER TABLE dbo.Orders_Stage SWITCH TO dbo.Orders PARTITION 7;', say:'July, loaded into a staging table, switches in. See the next lesson.',
    t:'0.01 s', log:'a few KB', lk:'Sch-M lock, once granted',
    f:p => { p[p.length - 2][1] = 2.5; }}];
const PRT_DEL = {sql:"DELETE FROM dbo.Orders WHERE OrderDate < '2026-02-01';", t:'about 6 min', log:'about 1.5 GB', lk:'table lock: everyone waits'};
let prtSMode = 'switch', prtSStep = 0, prtSGen = 0, prtSDrain = 1;
function prtSState(){
  const p = PRT_S0.map(x => x.slice()); let arch = 0;
  if (prtSMode === 'switch') for (let i = 0; i < prtSStep; i++){ const a = PRT_SW[i].f(p); if (a) arch = a; }
  else p[1][1] = +(2.5 * prtSDrain).toFixed(2);
  return {p, arch};
}
function prtSPaint(){
  const s = prtSState(), steps = prtSMode === 'switch' ? PRT_SW : [PRT_DEL];
  $('#prtSC').innerHTML = s.p.map(x => '<div class="prt-cell' + (x[1] ? ' prt-full' : ' prt-empty') + '"><b>' + x[0] + '</b><span>' + (x[1] ? x[1] + 'M' : 'empty') + '</span></div>').join('');
  $('#prtSA').innerHTML = s.arch ? '<div class="prt-cell prt-full prt-arrive"><b>Jan</b><span>2.5M</span></div>' : '<span class="note">' + (prtSMode === 'delete' ? 'not used: DELETE just throws the rows away' : 'empty') + '</span>';
  const n = prtSMode === 'switch' ? prtSStep : (prtSDrain < 1 ? 1 : 0);
  $('#prtSL').innerHTML = steps.map((st, i) => '<div class="stmt ' + (i < n ? (prtSMode === 'switch' ? 'ok' : 'err') : '') + (i >= n ? ' skip' : '') + '"><span class="src">' + hl(st.sql) + '</span><span class="pill ' + (i < n ? (prtSMode === 'switch' ? 'good' : 'bad') : 'mute') + '">' + (i < n ? st.t : 'step ' + (i + 1)) + '</span></div>').join('');
  const cell = (k, v, c) => '<div><div class="k">' + k + '</div><div class="v"' + (c ? ' style="color:var(--' + c + ')"' : '') + '>' + v + '</div></div>';
  const done = prtSMode === 'switch' ? prtSStep >= PRT_SW.length : prtSDrain <= 0;
  if (prtSMode === 'switch'){
    const last = prtSStep ? PRT_SW[prtSStep - 1] : null;
    $('#prtSS').innerHTML = cell('Total time', prtSStep ? 'under 1 s' : '…', 'good') + cell('Log written', prtSStep ? 'a few KB' : '…', 'good') + cell('Locks', prtSStep ? 'Sch-M, once granted' : '…', 'hot');
    $('#prtSV').className = 'verdict' + (done ? ' good' : '');
    $('#prtSV').textContent = done ? 'Done in well under a second of actual work: January archived, the window slid one month, and July is in. Each step is instant once it gets its Sch-M lock, but that lock request waits behind running queries and blocks new ones queued behind it, which is why the first step uses WAIT_AT_LOW_PRIORITY.' : (last ? last.say : 'Press Next step or Play.');
  } else {
    const going = prtSDrain < 1;
    $('#prtSS').innerHTML = cell('Total time', going ? PRT_DEL.t : '…', 'bad') + cell('Log written', going ? PRT_DEL.log : '…', 'bad') + cell('Locks', going ? PRT_DEL.lk : '…', 'bad');
    $('#prtSV').className = 'verdict' + (done ? ' bad' : '');
    $('#prtSV').textContent = done ? 'Every one of 2.5 million rows was deleted and logged one by one, the table was locked the whole time, and the empty January partition is still there. Rough figures, but the gap is always this dramatic.' : (going ? 'Deleting row by row, writing each one to the log…' : 'Press Play.');
  }
}
seg($('#prtS .seg'), v => { prtSMode = v; prtSGen++; prtSStep = 0; prtSDrain = 1; prtSPaint(); });
$('#prtSNext').addEventListener('click', () => {
  prtSGen++;
  if (prtSMode === 'switch') prtSStep = prtSStep >= PRT_SW.length ? 0 : prtSStep + 1;
  else prtSDrain = prtSDrain <= 0 ? 1 : 0;
  prtSPaint();
});
$('#prtSPlay').addEventListener('click', async () => {
  const g = ++prtSGen;
  if (prtSMode === 'switch'){
    for (let i = 0; i <= PRT_SW.length; i++){ prtSStep = i; prtSPaint(); await wait(1300); if (g !== prtSGen) return; }
  } else {
    for (let i = 20; i >= 0; i--){ prtSDrain = i / 20; prtSPaint(); await wait(160); if (g !== prtSGen) return; }
  }
});
prtSPaint();

/* ---------- partitioning: SWITCH IN checks ---------- */
const PRT_CK = [
  ['Same columns in the same order, with the same names, types and NULL settings', "ALTER TABLE SWITCH statement failed: table 'Orders_Stage' has 3 columns and table 'Orders' has 4. (wording simplified)"],
  ['Same clustered key, plus a matching copy of every index on dbo.Orders', "ALTER TABLE SWITCH statement failed: no identical index in source table 'Orders_Stage' for index 'IX_Orders_Customer' in target table 'Orders'. (wording simplified)"],
  ['A trusted CHECK constraint that matches partition 7 (July)', "Msg 4982: ALTER TABLE SWITCH statement failed. Check constraints of source table 'Orders_Stage' allow values that are not allowed by range defined by partition 7 on target table 'Orders'."],
  ['Same data compression on both tables', "ALTER TABLE SWITCH statement failed: source and target partitions use different data compression settings. (wording simplified)"],
  ['On the same filegroup as partition 7', "ALTER TABLE SWITCH statement failed: table 'Orders_Stage' is in filegroup 'FG_Stage' but partition 7 of 'Orders' is in 'PRIMARY'. (wording simplified)"],
  ['Partition 7 of dbo.Orders is empty', "ALTER TABLE SWITCH statement failed: partition 7 of target table 'Orders' must be empty. (wording simplified)"]];
const prtIOn = [true, true, false, true, true, true];
let prtIGen = 0;
function prtIBoxes(){
  $('#prtIC').innerHTML = PRT_CK.map((c, i) => '<label><input type="checkbox" data-i="' + i + '"' + (prtIOn[i] ? ' checked' : '') + '><span>' + esc(c[0]) + '</span></label>').join('');
}
$('#prtIC').addEventListener('change', e => { const i = e.target.dataset.i; if (i === undefined) return; prtIOn[+i] = e.target.checked; prtIGen++; $('#prtIR').innerHTML = ''; });
$('#prtIRun').addEventListener('click', async () => {
  const g = ++prtIGen; let h = '';
  $('#prtIR').innerHTML = '';
  for (let i = 0; i < PRT_CK.length; i++){
    await wait(300); if (g !== prtIGen) return;
    if (!prtIOn[i]){
      h += '<div class="stmt err"><span class="src">' + esc(PRT_CK[i][0]) + '</span><span class="pill bad">fails</span><div class="msg">' + esc(PRT_CK[i][1]) + '</div></div>';
      $('#prtIR').innerHTML = h; return;
    }
    h += '<div class="stmt ok"><span class="src">' + esc(PRT_CK[i][0]) + '</span><span class="pill good">ok</span></div>';
    $('#prtIR').innerHTML = h;
  }
  await wait(300); if (g !== prtIGen) return;
  $('#prtIR').innerHTML = h + '<div class="verdict good">Switched: 2,500,000 July rows are now partition 7 of dbo.Orders, in a few milliseconds. Readers never saw a half-loaded month.</div>';
});
prtIBoxes();

/* ---------- columnstore: compression ---------- */
const CST_N = 1048576;
const CST_STATES = ['NSW','VIC','QLD','NSW','WA','VIC','NSW','QLD','VIC','WA','NSW','QLD','VIC','NSW','WA','QLD','NSW','VIC','QLD','NSW','WA','VIC','NSW','QLD'];
const CST_DICT = {NSW:0, VIC:1, QLD:2, WA:3};
const CST_LOANS = [900417,900103,900988,900256,900731,900042,900615,900309,900874,900190,900562,900021,900703,900348,900911,900137,900480,900826,900255,900669,900094,900537,900780,900311];
let cstCCol = 'state', cstCOrd = 'random';
const cstBytes = b => b >= 1048576 ? (b / 1048576).toFixed(1) + ' MB' : b >= 1024 ? Math.round(b / 1024) + ' KB' : b + ' B';
function cstRuns(a){ const r = []; a.forEach(v => { if (r.length && r[r.length - 1][0] === v) r[r.length - 1][1]++; else r.push([v, 1]); }); return r; }
function cstCRender(){
  const st = cstCCol === 'state', sorted = cstCOrd === 'sorted';
  let vals = st ? CST_STATES.slice() : CST_LOANS.slice();
  if (sorted) vals.sort((a, b) => st ? CST_DICT[a] - CST_DICT[b] : a - b);
  const runs = cstRuns(vals);
  const chip = (t, cls) => '<span class="chip ' + (cls || '') + '">' + t + '</span>';
  const row = (k, inner) => '<div class="cst-step"><span class="k">' + k + '</span><div class="chips">' + inner + '</div></div>';
  let h = row('Raw values', vals.map(v => chip(v, st ? 'cst-v' + CST_DICT[v] : '')).join(''));
  if (st){
    h += row('Dictionary', Object.keys(CST_DICT).map(k => chip(k + ' → ' + CST_DICT[k], 'cst-v' + CST_DICT[k])).join(''));
    h += row('Bit-packed (2 bits each)', vals.map(v => chip(CST_DICT[v].toString(2).padStart(2, '0'), 'cst-v' + CST_DICT[v])).join(''));
    h += row('Run-length', sorted ? runs.map(r => chip(CST_DICT[r[0]] + ' ×' + r[1], 'cst-v' + CST_DICT[r[0]])).join('') : chip('shown unsorted: ' + runs.length + ' runs in 24 values. Inside a rowgroup SQL Server may reorder rows to make longer runs'));
  } else {
    h += row('Value encoding', chip('a million distinct ids span about a million values, so after subtracting the smallest each fits in 20 bits instead of 32'));
    h += row('Run-length', chip('every value is different: no runs to shorten', 'null'));
  }
  $('#cstCS').innerHTML = h;
  const raw = st ? 3 * CST_N : 4 * CST_N, packed = st ? CST_N * 2 / 8 : CST_N * 20 / 8;
  const fin = st && sorted ? 1024 : packed;
  const bars = [['Raw values (uncompressed)', raw], ['Dictionary + bit-packing', packed], ['+ run-length, if it helps', fin]];
  $('#cstCB').innerHTML = bars.map((b, i) => '<div class="hbar"><span class="nm">' + b[0] + '</span><div class="track"><div class="fill' + (i === 2 ? ' hot' : '') + '" style="width:' + Math.max(0.6, b[1] / raw * 100) + '%"></div></div><span class="v">' + (i === 2 && st && sorted ? '≈ 1 KB' : cstBytes(b[1])) + '</span></div>').join('');
  const ratio = Math.round(raw / fin);
  $('#cstCV').className = 'verdict ' + (ratio >= 10 ? 'good' : '');
  $('#cstCV').textContent = st
    ? (sorted ? 'Thousands of times smaller for this one column (an idealised best case: 4 runs plus a tiny dictionary). Whole tables typically end up about 5\u201310× smaller.'
              : 'About ' + ratio + '× smaller from the dictionary and bit-packing alone (illustrative). Inside a rowgroup SQL Server may reorder rows to create runs, but it can only do that well for some columns. Sorting the load mainly tightens min/max ranges across rowgroups (segment elimination) and helps compression across rowgroups.')
    : 'Only about ' + (raw / fin).toFixed(1) + '× smaller. Unique values have no repeats to exploit, whatever the order. Columnstore shines on columns with few distinct values: dates, states, statuses, product codes.';
}
seg($('#cstCCol'), v => { cstCCol = v; cstCRender(); });
seg($('#cstCOrd'), v => { cstCOrd = v; cstCRender(); });
cstCRender();

/* ---------- columnstore: batch mode ---------- */
const CST_ROWS = 10000000;
let cstBMode = 'row', cstBGen = 0;
const CST_BM = {row:{calls:CST_ROWS, sec:3.8, ms:3000}, batch:{calls:Math.ceil(CST_ROWS / 900), sec:0.12, ms:500}};
function cstBPaint(frac){
  const m = CST_BM[cstBMode], done = frac >= 1;
  $('#cstBP').innerHTML = ['Columnstore Scan', 'Hash Match (Aggregate)', 'Compute Scalar'].map(n => '<div class="cst-op ' + cstBMode + '"><b>' + n + '</b><span>' + (cstBMode === 'row' ? '1 row per hand-off' : 'up to ~900 rows per hand-off') + '</span></div>').join('');
  $('#cstBF').style.width = (frac * 100) + '%';
  $('#cstBF').className = 'cst-fill ' + cstBMode;
  const cell = (k, v, c) => '<div><div class="k">' + k + '</div><div class="v"' + (c ? ' style="color:var(--' + c + ')"' : '') + '>' + v + '</div></div>';
  $('#cstBS').innerHTML = cell('Rows processed', fmt(Math.round(CST_ROWS * frac))) + cell('Hand-offs per operator', fmt(Math.round(m.calls * frac))) + cell('CPU time (illustrative)', done ? m.sec + ' s' : '…', done ? (cstBMode === 'row' ? 'bad' : 'good') : '');
  $('#cstBV').className = 'verdict' + (done ? (cstBMode === 'row' ? ' bad' : ' good') : '');
  $('#cstBV').textContent = !done ? '' : cstBMode === 'row'
    ? 'Ten million hand-offs per operator. Most of the CPU goes on the overhead of passing single rows around, not on the actual adding up.'
    : 'About 11,000 hand-offs instead of 10 million, and each batch is processed column by column in a tight loop. Roughly 30× less CPU here; real gains vary from about 2× to 100×.';
}
seg($('#cstB .seg'), v => { cstBMode = v; cstBGen++; cstBPaint(1); });
$('#cstBPlay').addEventListener('click', async () => {
  const g = ++cstBGen, steps = 30, ms = CST_BM[cstBMode].ms;
  for (let i = 0; i <= steps; i++){ cstBPaint(i / steps); await wait(ms / steps); if (g !== cstBGen) return; }
});
cstBPaint(1);

/* ---------- columnstore: segment elimination ---------- */
const CST_MON = ['Jan','Feb','Mar','Apr','May','Jun','Jul','Aug'];
const CST_MDAYS = [31,28,31,30,31,30,31,31];
const CST_Q = {mar:[2,2,'March'], q1:[0,2,'January to March'], wk:[7,7,'the last week of August']};
let cstELoad = 'random';
function cstERender(){
  const q = CST_Q[$('#cstEQ').value], byMonth = cstELoad !== 'random';
  let read = 0;
  $('#cstER').innerHTML = CST_MON.map((m, i) => {
    const lo = byMonth ? i : 0, hi = byMonth ? i : 7;
    const hit = !(hi < q[0] || lo > q[1]);
    if (hit) read++;
    const range = byMonth ? '1 ' + m + ' – ' + CST_MDAYS[i] + ' ' + m : '1 Jan – 31 Aug';
    return '<div class="cst-rg ' + (hit ? 'read' : 'skip') + '"><span class="k">Rowgroup ' + (i + 1) + '</span><b>' + range + '</b><span class="pill ' + (hit ? '' : 'mute') + '">' + (hit ? 'read' : 'skipped') + '</span></div>';
  }).join('');
  const cell = (k, v, c) => '<div><div class="k">' + k + '</div><div class="v"' + (c ? ' style="color:var(--' + c + ')"' : '') + '>' + v + '</div></div>';
  $('#cstES').innerHTML = cell('Rowgroups read', read + ' of 8', read === 8 ? 'bad' : 'good') + cell('Rowgroups skipped', 8 - read) + cell('Rows read', fmt(read * CST_N));
  $('#cstEIO').innerHTML = '<div class="stmt"><span class="src">' + esc("Table 'FactRepayment'. Segment reads " + read + ", segment skipped " + (8 - read) + '.') + '</span><span class="pill mute">STATISTICS IO</span></div>';
  $('#cstEV').className = 'verdict ' + (read === 8 ? 'bad' : 'good');
  $('#cstEV').textContent = read === 8
    ? 'Every rowgroup holds dates from January to August, so no min/max label can rule any of them out. All 8 million rows are read to find ' + q[2] + '.'
    : 'Each rowgroup holds one month, so the min/max labels rule out ' + (8 - read) + ' of them without reading a byte.' + (cstELoad === 'ordered' ? ' The ORDER clause (SQL Server 2022+) sorts while building the index, so you get this layout without a separate sorting step.' : '');
  $('#cstEV').textContent += ' ("Segment reads" counts column segments; it matches the rowgroup count here because the query reads one column.)';
}
seg($('#cstE .seg'), v => { cstELoad = v; cstERender(); });
$('#cstEQ').addEventListener('change', cstERender);
cstERender();

/* ---------- columnstore: delta store + tuple mover ---------- */
let cstDRG = [], cstDMsg = '';
function cstDReset(){
  cstDRG = [{s:'COMPRESSED', t:CST_N, d:0}, {s:'COMPRESSED', t:CST_N, d:0}, {s:'OPEN', t:300000, d:0}];
  cstDMsg = 'Starting point: two full compressed rowgroups, and an open delta rowgroup holding 300,000 rows that arrived one by one.';
}
function cstDAct(a){
  if (a === 'reset'){ cstDReset(); return; }
  if (a === 'trickle'){
    let n = 200000, closed = false;
    while (n > 0){
      let open = cstDRG.find(r => r.s === 'OPEN');
      if (!open){ open = {s:'OPEN', t:0, d:0}; cstDRG.push(open); }
      const add = Math.min(n, CST_N - open.t); open.t += add; n -= add;
      if (open.t >= CST_N){ open.s = 'CLOSED'; closed = true; }
    }
    cstDMsg = closed ? 'The open delta rowgroup hit 1,048,576 rows and became CLOSED. It is still uncompressed rowstore until the tuple mover gets to it; the rest went into a new OPEN rowgroup.'
                     : 'Small inserts land in the OPEN delta rowgroup, an ordinary b-tree. Queries must scan it row by row, without compression or segment elimination.';
  } else if (a === 'bulk'){
    cstDRG.push({s:'COMPRESSED', t:500000, d:0});
    cstDMsg = '500,000 rows arrived in one bulk batch (at least 102,400), so they skipped the delta store and were compressed straight away into a new rowgroup.';
  } else if (a === 'del'){
    let n = 300000;
    for (const r of cstDRG){ if (n <= 0) break; if (r.s !== 'COMPRESSED') continue; const k = Math.min(n, r.t - r.d); r.d += k; n -= k; }
    cstDMsg = n > 0 ? 'Not enough compressed rows left to delete.' : 'Deleting a row in a compressed rowgroup doesn\u2019t remove it: 300,000 rows were ticked in the delete bitmap, so they still take space and scans still read them. Rows still in a delta rowgroup are deleted for real. (A nonclustered columnstore parks deletes in a deleted buffer first.)';
  } else if (a === 'tm'){
    const c = cstDRG.filter(r => r.s === 'CLOSED'); c.forEach(r => { r.s = 'COMPRESSED'; });
    cstDMsg = c.length ? 'The tuple mover compressed ' + c.length + ' CLOSED rowgroup' + (c.length > 1 ? 's' : '') + '. It ignores the OPEN one: that is still filling up.' : 'Nothing to do: the tuple mover only compresses CLOSED rowgroups, and there are none.';
  } else if (a === 'reorg'){
    let cleaned = 0;
    cstDRG.forEach(r => {
      if (r.s === 'OPEN' || r.s === 'CLOSED') r.s = 'COMPRESSED';
      if (r.d && r.d / r.t >= 0.1){ r.t -= r.d; r.d = 0; cleaned++; }
    });
    cstDRG = cstDRG.filter(r => r.t > 0);
    cstDMsg = 'REORGANIZE WITH (COMPRESS_ALL_ROW_GROUPS = ON) compressed every delta rowgroup, open ones included, and rewrote ' + cleaned + ' rowgroup' + (cleaned === 1 ? '' : 's') + ' with 10% or more deleted rows, so the dead rows are really gone. It runs online.';
  }
}
function cstDRender(){
  $('#cstDG').innerHTML = cstDRG.map((r, i) => {
    const comp = r.s === 'COMPRESSED', live = (r.t - r.d) / CST_N * 100, dead = r.d / CST_N * 100;
    return '<div class="cst-rg2 ' + r.s.toLowerCase() + '"><div class="cst-rgh"><span class="k">Rowgroup ' + i + '</span><span class="pill ' + (comp ? '' : 'hot') + '">' + r.s + '</span></div>' +
      '<div class="cst-bar"><div class="cst-live ' + (comp ? 'c' : 'd') + '" style="width:' + live + '%"></div><div class="cst-dead" style="width:' + dead + '%"></div></div>' +
      '<span class="note">' + fmt(r.t) + ' rows' + (r.d ? ', ' + fmt(r.d) + ' deleted' : '') + '</span></div>';
  }).join('');
  const delta = cstDRG.filter(r => r.s !== 'COMPRESSED').reduce((a, r) => a + r.t, 0);
  const comp = cstDRG.filter(r => r.s === 'COMPRESSED').reduce((a, r) => a + r.t - r.d, 0);
  const dead = cstDRG.reduce((a, r) => a + r.d, 0);
  const cell = (k, v, c) => '<div><div class="k">' + k + '</div><div class="v"' + (c ? ' style="color:var(--' + c + ')"' : '') + '>' + v + '</div></div>';
  $('#cstDS').innerHTML = cell('Rows in the delta store', fmt(delta), delta > 500000 ? 'hot' : '') + cell('Live compressed rows', fmt(comp)) + cell('Deleted but still stored', fmt(dead), dead ? 'bad' : '');
  $('#cstDV').textContent = cstDMsg;
}
$('#cstD .cst-acts').addEventListener('click', e => { const b = e.target.closest('button[data-a]'); if (!b) return; cstDAct(b.dataset.a); cstDRender(); });
cstDReset(); cstDRender();

/* ---------- columnstore: should I use it? ---------- */
const CST_H = {
  dw:{r:'Clustered columnstore', c:'good', why:'Hundreds of millions of rows, loaded in batches, read by totals and trends. This is exactly what columnstore was built for: big compression, batch mode and segment elimination all at once.', sql:'CREATE CLUSTERED COLUMNSTORE INDEX CCI_FactRepayment ON dbo.FactRepayment;'},
  htap:{r:'Nonclustered columnstore', c:'good', why:'Keep the rowstore for the app’s single-row reads and writes, and add an NCCI on the columns reports need. Filter out hot rows and add COMPRESSION_DELAY so rows that still change don’t churn the delta store.', sql:"CREATE NONCLUSTERED COLUMNSTORE INDEX NCCI_Loan ON dbo.Loan (BrokerId, Status, Amount, SettledOn) WHERE Status = 'Settled';"},
  lookup:{r:'Stay with rowstore b-trees', c:'bad', why:'"Get loan 42" wants one row. A b-tree seek reads 3 or 4 pages; a columnstore has to open a segment per column and find the row inside. Use a normal clustered index and the right nonclustered indexes.', sql:'CREATE UNIQUE CLUSTERED INDEX PK_Loan ON dbo.Loan (LoanId);'},
  small:{r:'Not worth it', c:'bad', why:'Under about a million rows, a table fills less than one rowgroup, so there is little to compress and nothing to skip. A sensible rowstore index is simpler and just as fast.', sql:'-- no columnstore needed'},
  churn:{r:'Usually no (or NCCI with care)', c:'hot', why:'Every update is a delete plus an insert, so constant row-by-row changes fill the delete bitmap and the delta store. If reports still need it, use a filtered NCCI on rows that have stopped changing, plus COMPRESSION_DELAY.', sql:'CREATE NONCLUSTERED COLUMNSTORE INDEX NCCI_Loan ON dbo.Loan (BrokerId, Amount) WITH (COMPRESSION_DELAY = 120);'},
  cold:{r:'Clustered columnstore, archive compression', c:'good', why:'Years nobody changes and few people read. COLUMNSTORE_ARCHIVE squeezes them further, trading some read speed for space. Pair it with monthly or yearly partitions.', sql:'ALTER INDEX CCI_FactRepayment ON dbo.FactRepayment REBUILD PARTITION = 1 WITH (DATA_COMPRESSION = COLUMNSTORE_ARCHIVE);'}};
function cstHRender(k){
  const h = CST_H[k];
  $('#cstHR').innerHTML = '<div class="cst-rech"><b>' + esc(h.r) + '</b><span class="pill ' + h.c + '">' + (h.c === 'good' ? 'good fit' : h.c === 'bad' ? 'poor fit' : 'it depends') + '</span></div><p>' + esc(h.why) + '</p><div class="stmt"><span class="src">' + hl(h.sql) + '</span></div>';
}
seg($('#cstH .seg'), cstHRender); cstHRender('dw');

/* ---------- plans: interactive plan ---------- */
const XPL_W = 125, XPL_H = 60;
const XPL_N = {
  sel:{x:10, y:95, t:'SELECT', o:'', c:'0%', est:'10', act:'10', ex:'1',
    p:'The root. It returns rows to the app, and its properties hold facts about the whole query. Open these first.',
    pr:['Memory Grant: 4.2 MB (for the Hash Match and the Sort; a Top N Sort of 10 rows needs little)', 'Degree of Parallelism: 1', 'Warnings: none', 'QueryTimeStats (newer versions): CPU 41 ms, elapsed 44 ms (illustrative)']},
  sort:{x:175, y:95, t:'Top N Sort', o:'ORDER BY Amount', c:'38%', est:'10', act:'10', ex:'1',
    p:'Keeps the 10 rows with the biggest Amount. It is blocking: it must read its whole input before it can return its first row.',
    pr:['Order By: l.Amount DESC', 'Top Rows: 10', 'Needs memory: yes (part of the grant)']},
  hash:{x:345, y:95, t:'Hash Match', o:'Inner Join', c:'22%', est:'46,500', act:'48,000', ex:'1',
    p:'Joins loans to brokers. It builds a hash table from the top input (the smaller one), then streams the bottom input through it.',
    pr:['Hash Keys Build: b.BrokerId', 'Hash Keys Probe: l.BrokerId', 'Top input = build, bottom input = probe']},
  brok:{x:615, y:25, t:'Clustered Index Scan', o:'dbo.Broker', c:'4%', est:'120', act:'120', ex:'1',
    p:'Reads the whole Broker table. That sounds bad, but it is only 120 rows, so a scan is the cheapest choice.',
    pr:['Object: PK_Broker', 'Ordered: False', 'Output List: b.BrokerId, b.Name']},
  loan:{x:615, y:165, t:'Index Seek', o:'IX_Loan_Status', c:'36%', est:'46,500', act:'48,000', ex:'1',
    p:'Jumps straight to the Settled loans in the index on Status. The index INCLUDEs Amount and BrokerId, so no Key Lookup is needed.',
    pr:["Seek Predicates: l.Status = 'Settled'", 'Output List: l.LoanId, l.Amount, l.BrokerId', 'Ordered: True', 'Number of Rows Read: 48,000']}};
const XPL_A = [
  {k:'brok', rows:120, d:'M615 55 L540 55 L540 115 L476 115', lx:578, ly:47, hx:470, hy:115},
  {k:'loan', rows:48000, d:'M615 195 L540 195 L540 135 L476 135', lx:578, ly:187, hx:470, hy:135},
  {k:'hash', rows:48000, d:'M345 125 L306 125', lx:325, ly:115, hx:300, hy:125},
  {k:'sort', rows:10, d:'M175 125 L141 125', lx:158, ly:115, hx:135, hy:125}];
const XPL_STEPS = [
  {n:['sel','sort'], a:['sort'], s:'1. SELECT asks Top N Sort: "give me a row".'},
  {n:['sort','hash'], a:['hash'], s:'2. Top N Sort is blocking: it can’t return anything until it has seen every row, so it keeps asking Hash Match for more.'},
  {n:['hash','brok'], a:['brok'], s:'3. Hash Match builds first: it pulls all 120 brokers from its top input into a hash table in memory.'},
  {n:['hash','loan'], a:['loan'], s:'4. Then it probes: it pulls Settled loans one at a time from the Index Seek and looks each BrokerId up in the hash table.'},
  {n:['hash','sort'], a:['hash'], s:'5. Joined rows stream left into Top N Sort, which keeps only the 10 biggest amounts seen so far. It never sorts all 48,000.'},
  {n:['sort','sel'], a:['sort'], s:'6. The input has run out. Only now can Top N Sort hand its 10 rows, biggest first, to SELECT. Done.'}];
let xplSel = 'sel', xplStep = -1, xplGen = 0;
function xplDraw(){
  const st = XPL_STEPS[xplStep], onN = st ? st.n : [], onA = st ? st.a : [];
  let h = '';
  XPL_A.forEach(a => {
    const w = (1.5 + Math.log10(a.rows) * 1.7).toFixed(1);
    h += '<path class="xpl-arrow' + (onA.includes(a.k) ? ' on' : '') + '" d="' + a.d + '" stroke-width="' + w + '"/>' +
         '<polygon class="xpl-head' + (onA.includes(a.k) ? ' on' : '') + '" points="' + a.hx + ',' + a.hy + ' ' + (a.hx + 8) + ',' + (a.hy - 6) + ' ' + (a.hx + 8) + ',' + (a.hy + 6) + '"/>' +
         '<text class="xpl-rows" x="' + a.lx + '" y="' + a.ly + '">' + fmt(a.rows) + '</text>';
  });
  Object.keys(XPL_N).forEach(k => {
    const n = XPL_N[k], cls = 'xpl-node' + (k === xplSel ? ' sel' : '') + (onN.includes(k) ? ' on' : '');
    h += '<g class="' + cls + '" data-n="' + k + '" tabindex="0" role="button" aria-label="' + n.t + ' ' + n.o + '">' +
      '<rect x="' + n.x + '" y="' + n.y + '" width="' + XPL_W + '" height="' + XPL_H + '" rx="6"/>' +
      '<text class="xpl-t1" x="' + (n.x + XPL_W / 2) + '" y="' + (n.y + 20) + '">' + n.t + '</text>' +
      (n.o ? '<text class="xpl-t2" x="' + (n.x + XPL_W / 2) + '" y="' + (n.y + 36) + '">' + n.o + '</text>' : '') +
      '<text class="xpl-t3" x="' + (n.x + XPL_W / 2) + '" y="' + (n.y + 52) + '">Cost: ' + n.c + '</text></g>';
  });
  $('#xplPSvg').innerHTML = h;
  $('#xplPSay').textContent = st ? st.s : 'Press Next step or Play to watch SELECT pull rows through the plan. Arrow thickness shows how many rows travelled; the numbers are actual rows.';
}
function xplInfo(){
  const n = XPL_N[xplSel];
  const bad = n.est !== n.act;
  $('#xplPInfo').innerHTML = '<div class="xpl-ihead"><b>' + esc(n.t) + (n.o ? ' · ' + esc(n.o) : '') + '</b><span class="pill">cost ' + n.c + ' (estimated)</span></div>' +
    '<p>' + esc(n.p) + '</p>' +
    '<div class="statebox kv4 xpl-mini4">' +
      '<div><div class="k">Estimated rows (per execution)</div><div class="v">' + n.est + '</div></div>' +
      '<div><div class="k">Actual rows (all executions)</div><div class="v"' + (bad ? ' style="color:var(--hot)"' : '') + '>' + n.act + '</div></div>' +
      '<div><div class="k">Estimated executions</div><div class="v">' + n.ex + '</div></div>' +
      '<div><div class="k">Actual executions</div><div class="v">' + n.ex + '</div></div></div>' +
    '<ul class="xpl-props">' + n.pr.map(p => '<li>' + esc(p) + '</li>').join('') + '</ul>' +
    (bad ? '<p class="note">Estimated ' + n.est + ', actual ' + n.act + ': close enough. Worry when they are 10× or more apart.</p>' : '') +
    '<p class="note">On the inner side of a Nested Loops join, estimated rows are per execution and actual rows are a total, so divide actual rows by Number of Executions before comparing.</p>';
}
$('#xplPSql').innerHTML = hl("SELECT TOP (10) l.LoanId, l.Amount, b.Name FROM dbo.Loan l JOIN dbo.Broker b ON b.BrokerId = l.BrokerId WHERE l.Status = 'Settled' ORDER BY l.Amount DESC;");
$('#xplPSvg').addEventListener('click', e => { const g = e.target.closest('.xpl-node'); if (!g) return; xplSel = g.dataset.n; xplDraw(); xplInfo(); });
$('#xplPSvg').addEventListener('keydown', e => { if (e.key !== 'Enter' && e.key !== ' ') return; const g = e.target.closest('.xpl-node'); if (!g) return; e.preventDefault(); xplSel = g.dataset.n; xplDraw(); xplInfo(); });
$('#xplPNext').addEventListener('click', () => { xplGen++; xplStep = xplStep + 1 >= XPL_STEPS.length ? -1 : xplStep + 1; xplDraw(); });
$('#xplPPlay').addEventListener('click', async () => {
  const g = ++xplGen;
  for (let i = 0; i < XPL_STEPS.length; i++){ xplStep = i; xplDraw(); await wait(2200); if (g !== xplGen) return; }
});
xplDraw(); xplInfo();

/* ---------- plans: estimated vs actual ---------- */
const XPL_EN = [1, 10, 100, 1000, 10000, 100000], XPL_SCAN = 12500;
function xplERender(){
  const n = XPL_EN[+$('#xplER').value], off = n >= 10, spill = n >= 10000, reads = 3 + 3 * n;
  $('#xplEN').textContent = fmt(n);
  $('#xplEF').innerHTML = [
    ['Index Seek', 'IX_Loan_BrokerId', 'estimated 1 row · actual ' + fmt(n), off ? 'no' : 'ok'],
    ['Key Lookup', 'PK_Loan (clustered)', 'Number of Executions: ' + fmt(n) + ' (estimated 1)', off ? 'no' : 'ok'],
    ['Nested Loops', 'Inner Join', 'one lookup per row from the seek', off ? 'no' : 'ok'],
    ['Sort', 'ORDER BY Amount', spill ? '⚠ spilled to tempdb: memory was sized for 1 row' : 'fits in its memory grant', spill ? 'no' : 'ok']].map(fcard).join('');
  const cell = (k, v, c) => '<div><div class="k">' + k + '</div><div class="v"' + (c ? ' style="color:var(--' + c + ')"' : '') + '>' + v + '</div></div>';
  $('#xplES').innerHTML = cell('Estimated rows', '1') + cell('Actual rows', fmt(n), off ? 'hot' : '') + cell('Logical reads (this plan)', fmt(reads), reads > XPL_SCAN ? 'bad' : '') + cell('Sort', spill ? 'spilled ⚠' : 'in memory', spill ? 'bad' : 'good');
  const mx = Math.max(reads, XPL_SCAN);
  const bar = (nm, v, c) => '<div class="hbar"><span class="nm" title="' + nm + '">' + nm + '</span><div class="track"><div class="fill' + c + '" style="width:' + Math.max(1, v / mx * 100) + '%"></div></div><span class="v">' + fmt(v) + '</span></div>';
  $('#xplEB').innerHTML = bar('Seek + Key Lookups', reads, reads > XPL_SCAN ? ' hot' : '') + bar('Scan + Hash Match', XPL_SCAN, ' ghost');
  let v, c;
  if (n < 10){ c = 'good'; v = 'Estimate and reality roughly agree. A seek plus a few Key Lookups is the cheapest plan here: ' + fmt(reads) + ' reads.'; }
  else if (n <= 100){ c = 'good'; v = 'The estimate is ' + fmt(n) + '× off, but it doesn’t matter yet: ' + fmt(reads) + ' reads is still cheap. A wrong estimate only hurts once it changes which plan is best.'; }
  else if (n <= 1000){ c = ''; v = '1,000 Key Lookups = ' + fmt(reads) + ' reads. Still under the ' + fmt(XPL_SCAN) + ' of a full scan, but the gap is closing.'; }
  else { c = 'bad'; v = 'Past the tipping point: ' + fmt(reads) + ' reads where a scan would need ' + fmt(XPL_SCAN) + ', and the Sort spilled to tempdb because its memory was sized for 1 row. Same query, same index. Only the estimate was wrong.'; }
  $('#xplEV').className = 'verdict ' + c; $('#xplEV').textContent = v;
}
$('#xplER').addEventListener('input', xplERender); xplERender();

/* ---------- plans: cost % vs reality ---------- */
const XPL_C = {cost:[5, 95], time:[9400, 310]};
function xplCRender(k){
  const v = XPL_C[k], tot = v[0] + v[1];
  const lab = i => k === 'cost' ? v[i] + '%' : (v[i] >= 1000 ? (v[i] / 1000).toFixed(1) + ' s' : v[i] + ' ms') + ' · ' + Math.round(v[i] / tot * 100) + '%';
  const nm = ['Query 1 · scalar UDF', 'Query 2 · GROUP BY scan'];
  $('#xplCB').innerHTML = [0, 1].map(i => '<div class="hbar"><span class="nm" title="' + nm[i] + '">' + nm[i] + '</span><div class="track"><div class="fill' + (k === 'time' && i === 0 ? ' hot' : '') + '" style="width:' + (v[i] / tot * 100) + '%"></div></div><span class="v">' + lab(i) + '</span></div>').join('');
  $('#xplCV').className = 'verdict ' + (k === 'time' ? 'bad' : '');
  $('#xplCV').textContent = k === 'cost'
    ? 'On paper, query 2 is the problem: 95% of the batch cost. Query 1 looks almost free.'
    : 'In reality query 1 took about 97% of the time. Its scalar function runs once for every row, but the optimizer costed it as nearly nothing. Measure with SET STATISTICS TIME, or the actual time in the plan’s properties, not with cost %.';
}
seg($('#xplC .seg'), xplCRender); xplCRender('cost');

/* ---------- plans: seek predicate vs predicate ---------- */
const XPL_IX1 = 'CREATE INDEX IX_Loan_Broker_Status ON dbo.Loan (BrokerId, Status) INCLUDE (Amount);';
const XPL_S = {
  a:{ix:XPL_IX1, w:"WHERE BrokerId = 'B7' AND Status = 'Settled'", read:[30,31], keep:[30,31], seek:"BrokerId = 'B7' AND Status = 'Settled'", pred:'(none)', rr:1200, ar:1200, c:'good',
     v:'Everything read was kept. Both filters are key columns, so the seek lands exactly on the 1,200 matching rows.'},
  b:{ix:XPL_IX1, w:"WHERE BrokerId = 'B7' AND Amount > 500000", read:[30,31,32,33,34], keep:[31,33], seek:"BrokerId = 'B7'", pred:'Amount > 500000', rr:5000, ar:300, c:'',
     v:'The seek found broker B7’s 5,000 rows, then the residual Predicate checked each one and kept 300. Amount is only an INCLUDE column, so it can filter but can’t narrow the seek.'},
  c:{ix:XPL_IX1, w:"WHERE Status = 'Settled' AND Amount > 500000", read:'all', keep:[2,8,13,19,24,27,33,38,42,47], seek:'(none: Index Scan)', pred:"Status = 'Settled' AND Amount > 500000", rr:50000, ar:3000, c:'bad',
     v:'No BrokerId filter, and BrokerId is the index’s first key column, so it can’t seek. It scans all 50,000 rows to keep 3,000, like looking for everyone called John in a phone book sorted by surname.'},
  d:{ix:'CREATE INDEX IX_Loan_Broker_Amount ON dbo.Loan (BrokerId, Amount) INCLUDE (Status);', w:"WHERE BrokerId = 'B7' AND Amount > 500000", read:[34], keep:[34], seek:"BrokerId = 'B7' AND Amount > 500000", pred:'(none)', rr:300, ar:300, c:'good',
     v:'With Amount as the second key column, the seek starts at B7’s first loan over 500,000 and stops at the end of B7. Rows read = rows returned.'}};
function xplSRender(k){
  const s = XPL_S[k];
  $('#xplSSql').innerHTML = hl(s.ix) + '<br>' + hl('SELECT LoanId, Amount FROM dbo.Loan ' + s.w + ';');
  let h = '';
  for (let b = 0; b < 10; b++){
    h += '<div class="xpl-grp"><span>B' + (b + 1) + '</span><div>';
    for (let i = b * 5; i < b * 5 + 5; i++){
      const rd = s.read === 'all' || s.read.includes(i), kp = s.keep.includes(i);
      h += '<i class="' + (kp ? 'keep' : rd ? 'read' : '') + '"></i>';
    }
    h += '</div></div>';
  }
  $('#xplSG').innerHTML = h;
  const cell = (k2, v, c) => '<div><div class="k">' + k2 + '</div><div class="v"' + (c ? ' style="color:var(--' + c + ')"' : '') + '>' + esc(v) + '</div></div>';
  $('#xplSS').innerHTML = cell('Seek Predicates', s.seek) + cell('Predicate (residual)', s.pred, s.pred === '(none)' ? '' : 'hot') + cell('Number of Rows Read', fmt(s.rr), s.rr > s.ar ? 'hot' : 'good') + cell('Actual Number of Rows', fmt(s.ar));
  $('#xplSV').className = 'verdict ' + s.c; $('#xplSV').textContent = s.v;
}
seg($('#xplS .seg'), xplSRender); xplSRender('a');

/* ---------- plans: red flags gallery ---------- */
const XPL_G = [
  {n:'Key Lookup', look:'"Key Lookup (Clustered)" under a Nested Loops, next to an Index Seek.', why:'For every row the seek finds, SQL Server makes one more trip into the clustered index to fetch the missing columns. Fine for 10 rows, painful for 100,000.', check:'Number of Executions on the lookup, and its Output List: those columns could be added to the index as INCLUDE.', l:['#indexing','Indexing']},
  {n:'RID Lookup', look:'"RID Lookup (Heap)": the same pattern, on a table with no clustered index.', why:'The table is a heap, so each lookup follows a row ID. Heaps also suffer from forwarded records.', check:'Does this table deserve a clustered index? Can the nonclustered index cover the query?', l:['#indexing','Indexing']},
  {n:'Scan', look:'"Table Scan" or "Clustered Index Scan" reading the whole table.', why:'Fine for small tables or when you need most rows. A problem when the WHERE clause should find only a few.', check:'Is the filter sargable? Is there an index on it? Compare Number of Rows Read with Actual Number of Rows.', l:['#sargable','Sargability']},
  {n:'Implicit conversion', look:'Yellow warning on SELECT, often two messages: Type conversion in expression (CONVERT_IMPLICIT(...)) may affect "CardinalityEstimate" in query plan choice, and ... may affect "SeekPlan" in query plan choice.', why:'The column had to be converted to match the other side, which can turn a seek into a scan and spoil the estimate.', check:'Parameter and variable types against column types, especially NVARCHAR vs VARCHAR.', l:['#types','Data types']},
  {n:'Sort spill', look:'Warning on a Sort: "Operator used tempdb to spill data during execution with spill level 1".', why:'The memory grant was too small, usually because the row estimate was too low, so the sort finished on disk.', check:'Estimated vs actual rows going into the Sort; statistics; whether the sort is needed at all.', l:['#spills','Memory and spills']},
  {n:'Hash spill', look:'Warning on a Hash Match: spill to tempdb (Hash Warning in traces).', why:'Same cause: the hash table didn’t fit in the memory granted from the estimate.', check:'Estimated vs actual rows on the build input (the top one).', l:['#spills','Memory and spills']},
  {n:'Memory grant warning', look:'Warning on SELECT, for example "Excessive Grant": granted far more memory than was used.', why:'Over-granting makes other queries queue for memory (RESOURCE_SEMAPHORE waits).', check:'Memory Grant Info in SELECT properties; overestimated rows; wide columns being sorted.', l:['#spills','Memory and spills']},
  {n:'Missing Index hint', look:'Green text above the plan: "Missing Index (Impact 98.5): CREATE NONCLUSTERED INDEX ..."', why:'It’s a suggestion for this one query. It ignores your existing indexes, uses a naive column order and often INCLUDEs everything.', check:'Combine it with existing indexes and the rest of the workload. Never create it blindly.', l:['#indexing','Indexing']},
  {n:'Eager Index Spool', look:'"Index Spool (Eager Spool)", often on the inner side of a Nested Loops.', why:'SQL Server builds a temporary index in tempdb on every execution, because a permanent one is missing.', check:'Its Seek Predicates give the key columns for the index to create, and its Output List gives the INCLUDE columns.', l:['#indexing','Indexing']},
  {n:'Huge Nested Loops', look:'The inner side of a Nested Loops shows Number of Executions = 500,000.', why:'Nested Loops is great when the outer input is small. The optimizer probably expected a few rows.', check:'Estimated vs actual rows on the outer (top) input.', l:['#joinalgo','Join strategies']},
  {n:'Parallel skew', look:'Repartition Streams or a parallel scan where one thread has nearly all the rows (look at Actual Number of Rows per thread).', why:'Eight cores allocated, one doing the work.', check:'Skewed values in the hash or partitioning column; out-of-date statistics.', l:['#speed','Speed playbook']},
  {n:'Hidden UDF', look:'A cheap-looking Compute Scalar whose Defined Values call dbo.fn_Something.', why:'A scalar function runs once per row and its cost isn’t shown in the plan. It also prevents parallelism.', check:'Actual time; SQL Server 2019 scalar UDF inlining; rewrite as an inline table-valued function.', l:['#speed','Speed playbook']},
  {n:'No Join Predicate', look:'Warning on a join: "No Join Predicate".', why:'Usually an accidental Cartesian product: a missing ON condition or an old-style comma join. Rows multiply.', check:'The join conditions in the query.', l:['#joins','JOINs']},
  {n:'Row goal', look:'TOP, EXISTS, IN or FAST n with a surprisingly low Estimated Number of Rows. Newer versions record the estimate without the row goal (EstimateRowsWithoutRowGoal in the plan XML).', why:'The optimizer expects to stop early. If matching rows are rare, it ends up scanning far more than planned.', check:"Compare the estimate without the row goal (plan XML) with the estimate; test OPTION (USE HINT ('DISABLE_OPTIMIZER_ROWGOAL')).", l:['#patterns','Query patterns']}];
let xplGSel = 0;
function xplGRender(){
  $('#xplGL').innerHTML = XPL_G.map((g, i) => '<button type="button" class="xpl-gbtn" data-i="' + i + '" aria-pressed="' + (i === xplGSel) + '">' + esc(g.n) + '</button>').join('');
  const g = XPL_G[xplGSel];
  $('#xplGD').innerHTML = '<b>' + esc(g.n) + '</b>' +
    '<div class="xpl-row"><span class="k">Looks like</span><span>' + esc(g.look) + '</span></div>' +
    '<div class="xpl-row"><span class="k">Why it matters</span><span>' + esc(g.why) + '</span></div>' +
    '<div class="xpl-row"><span class="k">Check</span><span>' + esc(g.check) + '</span></div>' +
    '<a href="' + g.l[0] + '">' + esc(g.l[1]) + ' →</a>';
}
$('#xplGL').addEventListener('click', e => { const b = e.target.closest('button[data-i]'); if (!b) return; xplGSel = +b.dataset.i; xplGRender(); });
xplGRender();

/* ---------- statistics: histogram ---------- */
const SDD_STEPS = [[18,0,1200,0],[25,9800,2100,6],[30,8400,2600,4],[35,9200,3100,4],[45,19800,2000,9],[55,16200,1700,9],[65,11700,1500,9],[80,8400,300,14]];
function sddStep(age){ return SDD_STEPS.find(s => s[0] >= age); }
function sddAvg(s){ return s[3] ? s[1] / s[3] : 0; }
function sddActual(age){
  const s = sddStep(age);
  if (s[0] === age) return s[2];
  if (age === 40) return 4800;
  return Math.round(sddAvg(s) * (0.6 + ((age * 37) % 9) / 10));
}
function sddEst(age){ const s = sddStep(age); return s[0] === age ? s[2] : Math.round(sddAvg(s)); }
const sddCell = (k, v, c) => '<div><div class="k">' + k + '</div><div class="v"' + (c ? ' style="color:var(--' + c + ')"' : '') + '>' + v + '</div></div>';
function sddHRender(){
  const age = +$('#sddHR').value, s = sddStep(age), onStep = s[0] === age, est = sddEst(age), act = sddActual(age);
  $('#sddHN').textContent = age;
  let max = 0; for (let a = 18; a <= 80; a++) max = Math.max(max, sddActual(a));
  let h = '';
  for (let a = 18; a <= 80; a++){
    const isStep = SDD_STEPS.some(x => x[0] === a), cls = 'sdd-hb' + (isStep ? ' sdd-step' : '') + (a === age ? ' sdd-sel' : '');
    h += '<button type="button" class="' + cls + '" data-a="' + a + '" title="Age ' + a + ': ' + fmt(sddActual(a)) + ' rows" aria-label="Age ' + a + '"><i style="height:' + (sddActual(a) / max * 100).toFixed(1) + '%"></i>' +
      (a === age ? '<em style="height:' + (Math.min(est, max) / max * 100).toFixed(1) + '%"></em>' : '') + '</button>';
  }
  $('#sddHC').innerHTML = h;
  const prev = SDD_STEPS[SDD_STEPS.indexOf(s) - 1];
  const ratio = Math.max(est, act) / Math.max(1, Math.min(est, act));
  $('#sddHS').innerHTML =
    sddCell('Lands in', onStep ? 'step ' + s[0] + ' (exact)' : 'gap ' + (prev ? prev[0] + 1 : 18) + '–' + (s[0] - 1)) +
    sddCell('Estimate', fmt(est) + (onStep ? ' · EQ_ROWS' : ' · AVG_RANGE_ROWS')) +
    sddCell('Actual', fmt(act)) +
    sddCell('Off by', ratio < 1.05 ? 'nothing' : ratio.toFixed(1) + '×', ratio < 1.05 ? 'good' : ratio < 1.6 ? 'hot' : 'bad');
  let v, c;
  if (onStep){ c = 'good'; v = 'Exact. ' + age + ' is a step (a RANGE_HI_KEY), so EQ_ROWS says precisely how many rows have that value.'; }
  else if (ratio < 1.6){ c = ''; v = age + ' is between steps, so the estimate is the gap’s average (AVG_RANGE_ROWS = ' + fmt(+sddAvg(s).toFixed(1)) + '). Close enough here: the ages in this gap are fairly even.'; }
  else { c = 'bad'; v = 'Way off. Age ' + age + ' is unusually common, but it sits in a gap, and for gaps the histogram only keeps the average (' + fmt(Math.round(sddAvg(s))) + '). With only 200 steps for a whole column, spikes between steps are a classic source of bad estimates.'; }
  $('#sddHV').className = 'verdict ' + c; $('#sddHV').textContent = v;
  $('#sddHT').innerHTML = '<thead><tr><th class="num">RANGE_HI_KEY</th><th class="num">RANGE_ROWS</th><th class="num">EQ_ROWS</th><th class="num">DISTINCT_RANGE_ROWS</th><th class="num">AVG_RANGE_ROWS</th></tr></thead><tbody>' +
    SDD_STEPS.map(x => '<tr class="' + (x === s ? 'inres' : '') + '"><td class="num">' + x[0] + '</td><td class="num">' + fmt(x[1]) + '</td><td class="num">' + fmt(x[2]) + '</td><td class="num">' + x[3] + '</td><td class="num">' + (x[3] ? fmt(+sddAvg(x).toFixed(1)) : 1) + '</td></tr>').join('') + '</tbody>';
}
$('#sddHR').addEventListener('input', sddHRender);
$('#sddHC').addEventListener('click', e => { const b = e.target.closest('button[data-a]'); if (!b) return; $('#sddHR').value = b.dataset.a; sddHRender(); });
sddHRender();

/* ---------- statistics: auto-update threshold ---------- */
const SDD_U = [1e3, 1e4, 1e5, 1e6, 1e7, 1e8, 1e9];
const SDD_UN = ['1 thousand', '10 thousand', '100 thousand', '1 million', '10 million', '100 million', '1 billion'];
function sddURender(){
  const i = +$('#sddUR').value, n = SDD_U[i], old = 500 + 0.2 * n, neu = Math.min(old, Math.sqrt(1000 * n));
  $('#sddUN').textContent = SDD_UN[i];
  const bar = (lab, v, cls) => '<div class="sdd-bar"><span class="sdd-bl">' + lab + '</span><div class="sdd-bt"><div class="sdd-bf ' + cls + '" style="width:' + Math.max(0.8, Math.min(100, v / n * 100)).toFixed(2) + '%"></div></div><span class="sdd-bv">' + fmt(Math.round(v)) + '</span></div>';
  $('#sddUB').innerHTML = bar('Old rule: 20% + 500', old, 'sdd-old') + bar('New rule: √(1000 × rows)', neu, 'sdd-new');
  $('#sddUS').innerHTML = sddCell('Old rule needs', fmt(Math.round(old)) + ' changes') + sddCell('New rule needs', fmt(Math.round(neu)) + ' changes', 'good') + sddCell('New rule, % of table', (neu / n * 100 < 0.1 ? (neu / n * 100).toFixed(2) : (neu / n * 100).toFixed(1)) + '%');
  const x = old / neu;
  $('#sddUV').className = 'verdict' + (x > 2 ? ' good' : '');
  $('#sddUV').textContent = x < 1.05
    ? 'For small tables the two rules give the same answer: the new rule only kicks in once 20% would be a lot of rows.'
    : 'The new rule refreshes after ' + fmt(Math.round(neu)) + ' changes instead of ' + fmt(Math.round(old)) + ': about ' + fmt(Math.round(x)) + '× sooner. Bars show the changes needed as a share of the table.';
}
$('#sddUR').addEventListener('input', sddURender); sddURender();

/* ---------- statistics: sampling ---------- */
let sddSPct = 5, sddSSeed = 3;
function sddRand(seed){ let t = seed >>> 0; return () => { t += 0x6D2B79F5; let r = Math.imul(t ^ t >>> 15, 1 | t); r ^= r + Math.imul(r ^ r >>> 7, 61 | r); return ((r ^ r >>> 14) >>> 0) / 4294967296; }; }
const SDD_HOT = [60, 61, 62, 63, 64];
function sddSRender(){
  const rnd = sddRand(sddSSeed * 7919 + sddSPct), pick = new Set();
  if (sddSPct >= 100) for (let i = 0; i < 100; i++) pick.add(i);
  else while (pick.size < sddSPct) pick.add(Math.floor(rnd() * 100));
  let h = '';
  for (let i = 0; i < 100; i++) h += '<i class="' + (SDD_HOT.includes(i) ? 'sdd-hot' : '') + (pick.has(i) ? ' sdd-pick' : '') + '"></i>';
  $('#sddSP').innerHTML = h;
  const hits = SDD_HOT.filter(p => pick.has(p)).length, actual = 5000;
  const est = sddSPct >= 100 ? actual : hits === 0 ? 12 : Math.round(hits * 1000 * 100 / sddSPct);
  const off = Math.max(est, actual) / Math.min(est, actual);
  $('#sddSS').innerHTML = sddCell('Pages read', sddSPct + ' of 100') + sddCell('B777 pages in the sample', hits + ' of 5', hits ? '' : 'bad') + sddCell('Estimate for B777', fmt(est) + ' (actual 5,000)', off < 1.5 ? 'good' : 'bad');
  let v, c;
  if (sddSPct >= 100){ c = 'good'; v = 'FULLSCAN read every page, so the histogram knows B777 has exactly 5,000 rows. Slower to build, but exact.'; }
  else if (hits === 0){ c = 'bad'; v = 'Missed. None of B777’s pages were sampled, so the histogram never saw it and the estimate falls back to a between-steps average of about 12 rows: over 400× too low (illustrative).'; }
  else if (off >= 1.5){ c = 'bad'; v = 'Overshot. The sample hit ' + hits + ' of B777’s 5 pages and scaled up by ' + Math.round(100 / sddSPct) + '×, giving ' + fmt(est) + ' rows. Clumped values make sampled estimates swing wildly.'; }
  else { c = ''; v = 'Lucky this time: the sample hit about the right share of B777’s pages. Take another sample and see how much it moves.'; }
  $('#sddSV').className = 'verdict ' + c; $('#sddSV').textContent = v;
}
seg($('#sddS .seg'), v => { sddSPct = +v; sddSRender(); });
$('#sddSGo').addEventListener('click', () => { sddSSeed++; sddSRender(); });
sddSRender();

/* ---------- statistics: ascending key ---------- */
let sddACe = 'new', sddAUpd = false;
const sddARows = d => 2000 + (((d * 53) % 7) - 3) * 60;
function sddARender(){
  const d = +$('#sddAR').value, covered = x => sddAUpd || x <= 20, act = sddARows(d);
  $('#sddAN').textContent = "'2026-11-" + d + "'";
  let h = '';
  for (let x = 11; x <= 30; x++) h += '<button type="button" class="sdd-day' + (covered(x) ? ' sdd-cov' : '') + (x === d ? ' sdd-sel' : '') + '" data-d="' + x + '" aria-label="' + x + ' Nov"><i style="height:' + (sddARows(x) / 2200 * 100).toFixed(1) + '%"></i><span>' + x + '</span></button>';
  $('#sddAD').innerHTML = h;
  let est, src, v, c;
  if (covered(d)){ est = Math.round(act / 10) * 10; src = 'histogram'; c = 'good'; v = sddAUpd && d > 20 ? 'After the update the histogram reaches 30 Nov, so the newest days get real estimates again, until new rows pile up past the last step.' : 'This day is inside the histogram, so the estimate comes from real numbers and is close.'; }
  else if (sddACe === 'legacy'){ est = 1; src = 'beyond last step: 1 row'; c = 'bad'; v = 'The legacy estimator sees a value past the last histogram step and assumes it barely exists: 1 row instead of about ' + fmt(act) + '. Plans built on that guess use nested loops, key lookups and tiny memory grants.'; }
  else { est = 2000; src = 'average density'; c = ''; v = 'The new estimator (compatibility level 120+) assumes the value exists and uses the column’s average: 5,000,000 rows ÷ 2,500 distinct dates = 2,000. Not exact, but close enough for a sensible plan.'; }
  $('#sddAS').innerHTML = sddCell('Estimate', fmt(est), c === 'bad' ? 'bad' : '') + sddCell('Actual', fmt(act)) + sddCell('Where it came from', src);
  $('#sddAV').className = 'verdict ' + c; $('#sddAV').textContent = v;
  $('#sddAUp').textContent = sddAUpd ? 'Undo the update' : 'UPDATE STATISTICS';
}
seg($('#sddA .seg'), v => { sddACe = v; sddARender(); });
$('#sddAR').addEventListener('input', sddARender);
$('#sddAUp').addEventListener('click', () => { sddAUpd = !sddAUpd; sddARender(); });
$('#sddAD').addEventListener('click', e => { const b = e.target.closest('button[data-d]'); if (!b) return; $('#sddAR').value = b.dataset.d; sddARender(); });
sddARender();

/* ---------- statistics: cardinality estimator ---------- */
const SDD_P = [['City = \'Sydney\'', 0.20], ['State = \'NSW\'', 0.32], ['Postcode LIKE \'2%\'', 0.35]];
function sddCRender(k){
  const ps = SDD_P.slice(0, k), N = 1000000, actual = 200000;
  const legacy = N * ps.reduce((a, p) => a * p[1], 1);
  const sorted = ps.map(p => p[1]).sort((a, b) => a - b);
  const neu = N * sorted.reduce((a, s, i) => a * Math.pow(s, 1 / Math.pow(2, i)), 1);
  const max = Math.max(legacy, neu, actual);
  const bar = (lab, v, cls) => '<div class="sdd-bar"><span class="sdd-bl">' + lab + '</span><div class="sdd-bt"><div class="sdd-bf ' + cls + '" style="width:' + (v / max * 100).toFixed(1) + '%"></div></div><span class="sdd-bv">' + fmt(Math.round(v)) + '</span></div>';
  $('#sddCB').innerHTML = bar('Legacy CE: independence', legacy, 'sdd-old') + bar('New CE: exponential backoff', neu, 'sdd-new') + bar('Actual rows', actual, 'sdd-act');
  const pct = s => s.toFixed(2);
  $('#sddCF').textContent = 'Legacy: 1,000,000 × ' + sorted.map(pct).join(' × ') + ' = ' + fmt(Math.round(legacy)) + '    New: 1,000,000 × ' + sorted.map((s, i) => i === 0 ? pct(s) : i === 1 ? '√' + pct(s) : '⁴√' + pct(s)).join(' × ') + ' = ' + fmt(Math.round(neu));
  $('#sddCV').className = 'verdict bad';
  $('#sddCV').textContent = 'Both guess low: legacy ' + (actual / legacy).toFixed(1) + '× too low, new ' + (actual / neu).toFixed(1) + '× too low. Every Sydney borrower is in NSW' + (k > 2 ? ' with a 2xxx postcode' : '') + ', but single-column statistics can’t know that. Filtered statistics (City WHERE State = \'NSW\') can give it a better picture of the City/State link (the postcode filter is still a guess), but only for queries whose WHERE matches the filter.';
}
seg($('#sddC .seg'), v => sddCRender(+v)); sddCRender(2);

/* ---------- statistics: maintenance ---------- */
const SDD_M0 = [['IX_Loan_Date', 'index', 'Fri 27 Nov', '4.1%', 40000], ['PK_Loan', 'index', 'Fri 27 Nov', '4.1%', 0], ['_WA_Sys_00000004_5EBF139D (Status)', 'auto-created column', 'Fri 27 Nov', '4.1%', 40000]];
const SDD_MA = {
  rebuild:{f:r => r[1] === 'index' ? [r[0], r[1], 'today', '100% (full scan)', 0] : r,
    v:'Rebuilding an index refreshes that index’s statistics with a full scan, for free. Column statistics like _WA_Sys_ aren’t touched, so they still need their own update.'},
  reorg:{f:r => r, v:'REORGANIZE tidies the pages but leaves every statistics object exactly as it was. If your maintenance only reorganizes, it must update statistics as a separate step.'},
  upd:{f:r => [r[0], r[1], 'today', 'default sample', 0], v:'Every statistics object on the table is refreshed, using the default sample size (or a persisted one). Quick, but see the sampling demo for skewed columns.'},
  full:{f:r => [r[0], r[1], 'today', '100% (full scan)', 0], v:'Every statistics object, every row. The most accurate, and the slowest on big tables: schedule it for quiet hours.'},
  sp:{f:r => r[4] > 0 ? [r[0], r[1], 'today', 'default sample', 0] : r, v:'sp_updatestats skips statistics with no changes (PK_Loan), and refreshes the rest across the whole database with the default sample (or a persisted sample percent, if one is set). Handy, but it may lower a sample rate that someone had set higher (use @resample = \'resample\' to keep it), and running it after a REBUILD can replace the full-scan index statistics with a sampled update.'}};
function sddMRender(k){
  const a = SDD_MA[k];
  $('#sddMT').innerHTML = '<thead><tr><th>stats</th><th>kind</th><th>last_updated</th><th>rows sampled</th><th class="num">modification_counter</th></tr></thead><tbody>' +
    SDD_M0.map(r0 => { const r = a.f(r0), ch = r !== r0; return '<tr class="' + (ch ? 'inres' : '') + '"><td>' + esc(r[0]) + '</td><td>' + r[1] + '</td><td>' + r[2] + '</td><td>' + r[3] + '</td><td class="num">' + fmt(r[4]) + '</td></tr>'; }).join('') + '</tbody>';
  $('#sddMV').className = 'verdict' + (k === 'reorg' ? ' bad' : ''); $('#sddMV').textContent = a.v;
}
seg($('#sddM .seg'), sddMRender); sddMRender('rebuild');
/* ---------- indexing strategy: shared ---------- */
const ixsCell = (k, v, c) => '<div><div class="k">' + k + '</div><div class="v"' + (c ? ' style="color:var(--' + c + ')"' : '') + '>' + v + '</div></div>';
function ixsRand(seed){ let t = seed >>> 0; return () => { t += 0x6D2B79F5; let r = Math.imul(t ^ t >>> 15, 1 | t); r ^= r + Math.imul(r ^ r >>> 7, 61 | r); return ((r ^ r >>> 14) >>> 0) / 4294967296; }; }
const ixsBar = (lab, v, max, cls) => '<div class="ixs-bar"><span class="ixs-bl">' + lab + '</span><div class="ixs-bt"><div class="ixs-bf ' + cls + '" style="width:' + Math.max(0.6, Math.min(100, v / max * 100)).toFixed(2) + '%"></div></div><span class="ixs-bv">' + fmt(Math.round(v)) + '</span></div>';

/* ---------- indexing strategy: key order ---------- */
const IXS_ROWS = (() => { const r = ixsRand(17), out = []; for (let i = 0; i < 60; i++) out.push({id:i, b:'ABCD'[i % 4], s:r() < 0.4 ? 'O' : 'C', m:1 + Math.floor(r() * 12)}); return out; })();
const IXS_KQ = [
  {t:"BrokerId = 'B' AND Status = 'Open' AND Month >= 6", p:{b:['eq','B'], s:['eq','O'], m:['ge',6]}},
  {t:"BrokerId = 'B' AND Month >= 6", p:{b:['eq','B'], m:['ge',6]}},
  {t:"Status = 'Open' AND Month BETWEEN 3 AND 5", p:{s:['eq','O'], m:['bt',3,5]}},
  {t:'Month = 7', p:{m:['eq',7]}}];
const IXS_KI = [['b','s','m'], ['b','m','s'], ['s','m','b'], ['m','b']];
const IXS_KN = {b:'BrokerId', s:'Status', m:'Month'};
function ixsKMatch(row, p){ return p[0] === 'eq' ? row === p[1] : p[0] === 'ge' ? row >= p[1] : row >= p[1] && row <= p[2]; }
function ixsKPlan(qi, ii){
  const q = IXS_KQ[qi], cols = IXS_KI[ii], seek = [];
  for (const c of cols){ const p = q.p[c]; if (!p) break; seek.push(c); if (p[0] !== 'eq') break; }
  const resid = Object.keys(q.p).filter(c => !seek.includes(c)), missing = resid.filter(c => !cols.includes(c));
  const sorted = IXS_ROWS.slice().sort((x, y) => { for (const c of cols){ if (x[c] < y[c]) return -1; if (x[c] > y[c]) return 1; } return x.id - y.id; });
  const cells = sorted.map(r => { const inSeek = seek.every(c => ixsKMatch(r[c], q.p[c])), keep = Object.keys(q.p).every(c => ixsKMatch(r[c], q.p[c])); return {r, read:inSeek, keep}; });
  const read = cells.filter(c => c.read).length, kept = cells.filter(c => c.keep).length;
  return {cols, seek, resid, missing, cells, read, kept, q};
}
function ixsKRender(){
  const P = ixsKPlan(+$('#ixsKQ').value, +$('#ixsKI').value);
  $('#ixsKG').innerHTML = P.cells.map(c => '<i class="' + (c.keep ? 'ixs-keep' : c.read ? 'ixs-read' : '') + '">' + c.r.b + c.r.s + c.r.m + '</i>').join('');
  const desc = c => IXS_KN[c] + (P.q.p[c][0] === 'eq' ? ' =' : ' range');
  $('#ixsKS').innerHTML =
    ixsCell('Operation', P.seek.length ? 'Index Seek' : 'Index Scan', P.seek.length ? '' : 'bad') +
    ixsCell('Seek uses', P.seek.length ? P.seek.map(desc).join(', ') : 'nothing') +
    ixsCell('Checked row by row', P.resid.length ? P.resid.map(c => IXS_KN[c]).join(', ') : 'nothing', P.resid.length ? 'hot' : 'good') +
    ixsCell('Read → kept', P.read + ' → ' + P.kept, P.read === P.kept ? 'good' : P.read > P.kept * 3 ? 'bad' : 'hot');
  let v, c;
  if (!P.seek.length){ c = 'bad'; v = 'No seek: the first key column (' + IXS_KN[P.cols[0]] + ') isn’t in the WHERE clause, so there’s no block to jump to. All 60 entries are read to keep ' + P.kept + '.'; }
  else if (P.read === P.kept){ c = 'good'; v = 'Perfect fit. The seek lands on exactly the ' + P.kept + ' rows needed and reads nothing else.'; }
  else { c = P.read > P.kept * 3 ? 'bad' : ''; v = 'Partial fit. The seek narrows to ' + P.read + ' entries, but ' + P.resid.map(x => IXS_KN[x]).join(' and ') + ' can only be checked one entry at a time, so ' + (P.read - P.kept) + ' are read and thrown away.'; }
  if (P.missing.length) v += ' ' + P.missing.map(x => IXS_KN[x]).join(' and ') + ' isn’t in this index at all, so every candidate row also needs a Key Lookup to check it.';
  $('#ixsKV').className = 'verdict ' + c; $('#ixsKV').textContent = v;
}
$('#ixsKQ').addEventListener('change', ixsKRender); $('#ixsKI').addEventListener('change', ixsKRender); ixsKRender();

/* ---------- indexing strategy: tipping point ---------- */
const IXS_T = [10, 100, 500, 800, 1000, 2500, 10000, 50000];
const ixsTCost = n => ({look:3 + Math.ceil(n / 400) + 3 * n, scan:2500, cover:3 + Math.ceil(n / 150)});
function ixsTRender(){
  const n = IXS_T[+$('#ixsTR').value], k = ixsTCost(n), max = Math.max(k.look, k.scan, k.cover);
  $('#ixsTN').textContent = fmt(n) + ' (' + (n / 1000).toFixed(n < 1000 ? 2 : 1) + '%)';
  $('#ixsTB').innerHTML = ixsBar('Seek + Key Lookups', k.look, max, 'ixs-hot') + ixsBar('Clustered index scan', k.scan, max, 'ixs-acc') + ixsBar('Covering seek (INCLUDE)', k.cover, max, 'ixs-good');
  const tip = k.look > k.scan;
  $('#ixsTS').innerHTML = ixsCell('Seek + lookups', fmt(k.look) + ' reads', tip ? 'bad' : '') + ixsCell('Scan', fmt(k.scan) + ' reads', tip ? '' : 'muted') + ixsCell('Covering seek', fmt(k.cover) + ' reads', 'good');
  $('#ixsTV').className = 'verdict ' + (tip ? 'bad' : 'good');
  $('#ixsTV').textContent = tip
    ? 'Past the tipping point. ' + fmt(n) + ' lookups would cost ' + fmt(k.look) + ' reads, more than reading all 2,500 pages, so the optimiser ignores the index and scans. Only ' + (n / 1000).toFixed(1) + '% of rows! A covering index would need just ' + fmt(k.cover) + '.'
    : 'Lookups still win: ' + fmt(k.look) + ' reads vs 2,500 for a scan. The tipping point here is about 830 rows, under 1% of the table. The covering index needs only ' + fmt(k.cover) + '.';
}
$('#ixsTR').addEventListener('input', ixsTRender); ixsTRender();

/* ---------- indexing strategy: write cost ---------- */
const IXS_W = [
  {n:'IX_Loan_Borrower', k:['BorrowerId'], i:[]},
  {n:'IX_Loan_Broker_Status_Created', k:['BrokerId','Status','CreatedDate'], i:['Amount','BorrowerId']},
  {n:'IX_Loan_Status_Created', k:['Status','CreatedDate'], i:['Amount']},
  {n:'IX_Loan_Created', k:['CreatedDate'], i:[]},
  {n:'IX_Loan_Amount', k:['Amount'], i:[]},
  {n:'IX_Loan_Settled', k:['SettledDate'], i:[], f:'WHERE SettledDate IS NOT NULL'},
  {n:'IX_Loan_Broker', k:['BrokerId'], i:[]},
  {n:'IX_Loan_Rate', k:['Rate'], i:['Amount']},
  {n:'IX_Loan_Status', k:['Status'], i:[]},
  {n:'IX_Loan_Borrower_Created', k:['BorrowerId','CreatedDate'], i:[]}];
let ixsWMode = 'ins', ixsWGen = 0;
function ixsWPlan(n, mode){
  const col = mode === 'st' ? 'Status' : 'Amount';
  const list = [{n:'PK_Loan (clustered: the row itself)', w:1, why:mode === 'ins' ? 'new row' : 'row changed'}];
  IXS_W.slice(0, n).forEach(x => {
    let w = 0, why = 'not touched';
    if (mode === 'ins'){ if (x.f){ why = 'skipped: new loan isn’t settled'; } else { w = 1; why = 'new entry'; } }
    else if (x.k.includes(col)){ w = 2; why = col + ' is a key: entry moves (delete + insert)'; }
    else if (x.i.includes(col)){ w = 1; why = col + ' is INCLUDEd: updated in place'; }
    list.push({n:x.n, w, why, f:x.f});
  });
  return list;
}
function ixsWRender(animate){
  const n = +$('#ixsWR').value, list = ixsWPlan(n, ixsWMode), gen = ++ixsWGen;
  $('#ixsWN').textContent = n;
  const rows = list.reduce((a, x) => a + x.w, 0), touched = list.filter(x => x.w).length, base = ixsWMode === 'ins' ? 1 : 1;
  $('#ixsWL').innerHTML = list.map((x, i) => '<div class="ixs-wi' + (animate ? '' : x.w ? ' ixs-on' : ' ixs-off') + '" data-i="' + i + '"><b>' + esc(x.n) + (x.f ? ' <em>(filtered)</em>' : '') + '</b><span>' + esc(x.why) + '</span><i>' + (x.w ? '×' + x.w : '–') + '</i></div>').join('');
  $('#ixsWS').innerHTML = ixsCell('Structures touched', touched + ' of ' + list.length) + ixsCell('Index rows written', rows, rows > 4 ? 'bad' : rows > 2 ? 'hot' : 'good') + ixsCell('vs table alone', (rows / base).toFixed(0) + '× the work');
  const what = ixsWMode === 'ins' ? 'Each insert' : ixsWMode === 'st' ? 'Each Status change' : 'Each Amount change';
  $('#ixsWV').className = 'verdict' + (rows >= 6 ? ' bad' : '');
  $('#ixsWV').textContent = n === 0
    ? what + ' writes just the row. Fast writes, but every query that isn’t by LoanId has to scan the table.'
    : what + ' writes ' + rows + ' index rows instead of 1, each with its own log record and lock. ' + (ixsWMode === 'ins' ? 'Inserts and deletes pay for every index (except filtered ones whose filter the row fails).' : 'Updates only pay for indexes that contain the changed column, which is why INCLUDE lists should stay short.');
  if (animate){
    (async () => {
      const els = $$('#ixsWL .ixs-wi');
      for (let i = 0; i < els.length; i++){
        if (gen !== ixsWGen) return;
        els[i].classList.add(list[i].w ? 'ixs-on' : 'ixs-off', 'ixs-now');
        await wait(260);
        els[i].classList.remove('ixs-now');
      }
    })();
  }
}
seg($('#ixsW .seg'), v => { ixsWMode = v; ixsWRender(false); });
$('#ixsWR').addEventListener('input', () => ixsWRender(false));
$('#ixsWGo').addEventListener('click', () => ixsWRender(true));
ixsWRender(false);

/* ---------- indexing strategy: unused and duplicate ---------- */
const IXS_D = [
  {n:'PK_Loan', k:'LoanId', i:'', u:1, c:1, r:912400, w:610200},
  {n:'IX_Loan_Broker_Status_Created', k:'BrokerId, Status, CreatedDate', i:'Amount, BorrowerId', r:48210, w:590100},
  {n:'IX_Loan_Broker', k:'BrokerId', i:'', r:310, w:600050},
  {n:'IX_Loan_Status_Created', k:'Status, CreatedDate', i:'Amount', r:21040, w:600200},
  {n:'IX_Loan_StatusDate', k:'Status, CreatedDate', i:'Amount', r:0, w:600200},
  {n:'IX_Loan_Rate', k:'Rate', i:'Amount', r:0, w:600100},
  {n:'UQ_Loan_Reference', k:'Reference', i:'', u:1, r:0, w:600000},
  {n:'IX_Loan_Settled', k:'SettledDate', i:'', f:1, r:6, w:8200, rare:1}];
let ixsDDays = 45, ixsDGen = 0;
function ixsDJudge(days){
  return IXS_D.map((x, idx) => {
    const r = days === 45 ? x.r : x.rare ? 0 : Math.round(x.r * 2 / 45), w = Math.round(x.w * days / 45);
    let v, c;
    const dup = IXS_D.slice(0, idx).find(y => y.k === x.k && !y.c && !x.u);
    const wider = !x.c && !x.u && IXS_D.find(y => y !== x && !y.c && y.k.startsWith(x.k + ', '));
    if (x.c){ v = 'Keep: it is the table'; c = 'good'; }
    else if (dup){ v = 'Drop: exact duplicate of ' + dup.n; c = 'bad'; }
    else if (wider){ v = 'Drop: ' + wider.n + ' starts with the same key'; c = 'bad'; }
    else if (x.u && r === 0){ v = 'Keep: enforces uniqueness'; c = 'good'; }
    else if (r === 0 && days < 45){ v = 'Unknown: 2 days is too little history'; c = 'hot'; }
    else if (r === 0){ v = 'Candidate: disable, check rare jobs first'; c = 'hot'; }
    else { v = 'Keep'; c = 'good'; }
    return {x, r, w, v, c};
  });
}
function ixsDRender(animate){
  const rows = ixsDJudge(ixsDDays), gen = ++ixsDGen;
  $('#ixsDT').innerHTML = '<thead><tr><th>index</th><th>key (INCLUDE)</th><th class="num">reads</th><th class="num">writes</th><th>verdict</th></tr></thead><tbody>' +
    rows.map(o => '<tr><td>' + esc(o.x.n) + (o.x.f ? ' <span class="ixs-tag">filtered</span>' : '') + '</td><td>' + esc(o.x.k) + (o.x.i ? ' <span class="ixs-inc">(' + esc(o.x.i) + ')</span>' : '') + '</td><td class="num">' + fmt(o.r) + '</td><td class="num">' + fmt(o.w) + '</td><td class="ixs-dv ' + (animate ? '' : 'ixs-' + o.c) + '">' + (animate ? '…' : esc(o.v)) + '</td></tr>').join('') + '</tbody>';
  const drop = rows.filter(o => o.c === 'bad'), cand = rows.filter(o => /^Candidate/.test(o.v)), unk = rows.filter(o => /^Unknown/.test(o.v));
  const saved = drop.concat(cand).reduce((a, o) => a + o.w, 0);
  $('#ixsDV').className = 'verdict' + (unk.length ? ' bad' : '');
  $('#ixsDV').textContent = ixsDDays === 45
    ? 'Drop ' + drop.length + ' now (' + drop.map(o => o.x.n).join(', ') + '), and disable ' + cand.length + ' after checking quarterly and year-end jobs. Together they absorbed ' + fmt(saved) + ' index writes in 45 days while doing almost no reading. UQ_Loan_Reference has zero reads but stays: it enforces a rule.'
    : 'Duplicates and left-prefix overlaps are safe to spot at any uptime: they come from the definitions, not the counters. Zero reads after 2 days proves nothing. IX_Loan_Settled now looks unused because month-end hasn’t run since the restart.';
  if (animate){
    (async () => {
      const cells = $$('#ixsDT .ixs-dv');
      for (let i = 0; i < cells.length; i++){
        if (gen !== ixsDGen) return;
        await wait(220);
        if (gen !== ixsDGen) return;
        cells[i].textContent = rows[i].v; cells[i].className = 'ixs-dv ixs-' + rows[i].c;
      }
    })();
  }
}
seg($('#ixsD .seg'), v => { ixsDDays = +v; ixsDRender(false); });
$('#ixsDGo').addEventListener('click', () => ixsDRender(true));
ixsDRender(false);

/* ---------- indexing strategy: missing-index suggestions ---------- */
const IXS_M = [
  {id:'S1', eq:'BrokerId, Status', ne:'CreatedDate', inc:'Amount, BorrowerId', imp:91, sk:4200, one:['ok', 'Served fully: same keys, same INCLUDE']},
  {id:'S2', eq:'BrokerId', ne:'CreatedDate', inc:'Amount', imp:87, sk:1900, one:['', 'Served well: seeks on BrokerId, checks CreatedDate inside that broker\x27s rows']},
  {id:'S3', eq:'Status', ne:'', inc:'Amount, BorrowerId, Rate, CreatedDate, SettledDate, Notes, Reference', imp:62, sk:350, one:['no', 'Rejected: a near-copy of the table for 350 seeks. Tune that query instead']},
  {id:'S4', eq:'BrokerId, Status', ne:'', inc:'Amount', imp:84, sk:2600, one:['ok', 'Served fully: its keys are the first two of the new index']}];
const ixsMCols = s => s.eq.split(', ').length + (s.ne ? s.ne.split(', ').length : 0) + s.inc.split(', ').length;
function ixsMRender(mode){
  $('#ixsMC').innerHTML = IXS_M.map(s => fcard([s.id + ' · impact ' + s.imp + '% · ' + fmt(s.sk) + ' seeks',
    'eq: ' + s.eq + (s.ne ? ' | range: ' + s.ne : '') + ' | include: ' + s.inc,
    mode === 'all' ? 'Becomes its own index: +1 write on every insert' : s.one[1], mode === 'all' ? '' : s.one[0]])).join('');
  const all = mode === 'all', cols = all ? IXS_M.reduce((a, s) => a + ixsMCols(s), 0) : 5;
  $('#ixsMS').innerHTML = ixsCell('New indexes', all ? '4' : '1', all ? 'bad' : 'good') + ixsCell('Extra writes per insert', all ? '+4' : '+1', all ? 'bad' : 'good') + ixsCell('Columns stored', cols);
  $('#ixsMV').className = 'verdict ' + (all ? 'bad' : 'good');
  $('#ixsMV').textContent = all
    ? 'Four overlapping indexes: S1 and S4 share their first two keys, S2 shares the first, and S3 copies most of the table. Every insert now maintains all four.'
    : 'One index, (BrokerId, Status, CreatedDate) INCLUDE (Amount, BorrowerId), serves three of the four queries. The fourth is better fixed in the query than with a huge index.';
}
seg($('#ixsM .seg'), ixsMRender); ixsMRender('all');

/* ---------- indexing strategy: fill factor ---------- */
let ixsFMode = 'rnd', ixsFGen = 0;
function ixsFModel(f, mode){
  const N = 1e6, I = mode === 'ro' ? 0 : 1e5, p0 = Math.ceil(N / f);
  let p1 = p0, splits = 0;
  if (mode === 'rnd'){ const inc = I / p0; if (f + inc > 100){ splits = p0; p1 = 2 * p0; } }
  else if (mode === 'seq') p1 = p0 + Math.ceil(I / 100);
  return {f, p0, p1, splits, rows:N + I, dens:(N + I) / (p1 * 100), inc:I / p0, ideal:Math.ceil((N + I) / 100)};
}
function ixsFBoxes(m, after){
  const n0 = Math.round(m.p0 / 1000);
  let h = '';
  if (!after) for (let i = 0; i < n0; i++) h += '<div class="ixs-pg"><i style="height:' + m.f + '%"></i></div>';
  else if (ixsFMode === 'rnd' && m.splits) for (let i = 0; i < n0 * 2; i++) h += '<div class="ixs-pg ixs-split"><i style="height:' + ((m.f + m.inc) / 2).toFixed(1) + '%"></i></div>';
  else if (ixsFMode === 'rnd') for (let i = 0; i < n0; i++) h += '<div class="ixs-pg"><i style="height:' + m.f + '%"></i><i class="ixs-new" style="bottom:' + m.f + '%;height:' + m.inc.toFixed(1) + '%"></i></div>';
  else { for (let i = 0; i < n0; i++) h += '<div class="ixs-pg"><i style="height:' + m.f + '%"></i></div>'; if (ixsFMode === 'seq') h += '<div class="ixs-pg"><i class="ixs-new" style="height:100%"></i></div>'; }
  return h;
}
function ixsFRender(){
  ++ixsFGen;
  const f = +$('#ixsFR').value, m = ixsFModel(f, ixsFMode);
  $('#ixsFN').textContent = f + '%';
  $('#ixsFP').innerHTML = ixsFBoxes(m, false);
  $('#ixsFS').innerHTML = ixsCell('Pages: built → after', fmt(m.p0) + ' → ' + fmt(m.p1)) + ixsCell('Mid-page splits', fmt(m.splits), m.splits ? 'bad' : 'good') +
    ixsCell('Density after', Math.round(m.dens * 100) + '%', m.dens < 0.75 ? 'bad' : m.dens < 0.9 ? 'hot' : 'good') + ixsCell('Memory to cache it', fmt(Math.round(m.p1 * 8 / 1024)) + ' MB');
  const extra = Math.round((m.p1 / m.ideal - 1) * 100);
  let v, c;
  if (ixsFMode === 'rnd'){
    if (m.splits){ c = 'bad'; v = 'Every page split. ' + (f === 100 ? 'Pages were packed full' : 'Each page had room for ' + (100 - f) + ' more rows') + ' but got about ' + m.inc.toFixed(0) + ' new ones, so all ' + fmt(m.p0) + ' pages split. The index doubled to ' + fmt(m.p1) + ' pages at ' + Math.round(m.dens * 100) + '% full. In this simplified model, a fill factor of 90 would have absorbed the week. Real inserts land unevenly, so some pages still split, just far fewer.'; }
    else if (f >= 90){ c = 'good'; v = 'No splits: each page had room for the ~' + m.inc.toFixed(0) + ' new rows it received, and ends ' + Math.round(m.dens * 100) + '% full. This is what fill factor is for.'; }
    else { c = ''; v = 'No splits, but you paid for it: ' + fmt(m.p1) + ' pages instead of about ' + fmt(m.ideal) + ' (' + extra + '% more reading and memory) for free space the week didn\x27t need. In this model FILLFACTOR = 90 was enough.'; }
  } else if (ixsFMode === 'seq'){
    c = f === 100 ? 'good' : 'bad';
    v = f === 100 ? 'Perfect. New rows always go on new pages at the end, which fill to 100%. Nothing ever lands in the middle, so no splits.' : 'Wasted. New rows go on new pages at the end (filled to 100%), never into the gaps in the older pages. The ' + (100 - f) + '% left empty on every older page stays empty: ' + extra + '% more pages than needed.';
  } else {
    c = f === 100 ? 'good' : 'bad';
    v = f === 100 ? 'Perfect for a table that never grows: pages packed full, fewest pages to read and cache.' : 'Pure waste. Nothing is ever inserted, so the free space is never used: ' + extra + '% more pages to read, cache and back up, forever.';
  }
  $('#ixsFV').className = 'verdict ' + c; $('#ixsFV').textContent = v;
}
async function ixsFRun(){
  ixsFRender();
  const gen = ixsFGen, m = ixsFModel(+$('#ixsFR').value, ixsFMode);
  await wait(350); if (gen !== ixsFGen) return;
  if (ixsFMode === 'rnd' && m.splits){
    $('#ixsFP').innerHTML = ixsFBoxes(m, false).replace(/<\/i><\/div>/g, '</i><i class="ixs-new ixs-over" style="bottom:' + m.f + '%;height:' + m.inc.toFixed(1) + '%"></i></div>');
    await wait(600); if (gen !== ixsFGen) return;
  }
  $('#ixsFP').innerHTML = ixsFBoxes(m, true);
}
$('#ixsFR').addEventListener('input', ixsFRender);
seg($('#ixsF .seg'), v => { ixsFMode = v; ixsFRender(); });
$('#ixsFGo').addEventListener('click', ixsFRun);
ixsFRender();

/* ---------- indexing strategy: fragmentation decision ---------- */
function ixsGJudge(d, fr, a){
  const extra = Math.round((100 / d - 1) * 100);
  const order = a === 'seek' ? 'Negligible' : fr < 40 ? 'Low' : a === 'ssd' ? 'Low' : 'High';
  let act, v, c;
  if (d <= 70){ act = 'REORGANIZE or REBUILD'; c = 'bad'; v = 'Act. Pages are only ' + d + '% full, so this index needs ' + extra + '% more pages, memory and IO than it should, on any storage. REORGANIZE compacts pages online; REBUILD also refreshes its statistics. If density keeps falling, find the cause: random keys, or updates that make rows grow.'; }
  else if (order === 'High'){ act = 'REORGANIZE or REBUILD'; c = ''; v = 'Worth doing. Big scans on spinning disks rely on reading long runs of pages in order; out-of-order pages break those runs into many short reads. Schedule it in a quiet window.'; }
  else if (fr >= 40){ act = 'Leave it'; c = 'good'; v = 'Leave it. Pages are full, and ' + (a === 'seek' ? 'seeks read only a few pages' : 'on SSD, reading pages out of order costs little') + '. A rebuild here mostly buys fresh statistics, and UPDATE STATISTICS does that far more cheaply.'; }
  else { act = 'Leave it'; c = 'good'; v = 'Leave it. Nothing here needs fixing.'; }
  return {extra, order, act, v, c};
}
function ixsGRender(){
  const j = ixsGJudge(+$('#ixsGD').value, +$('#ixsGF').value, $('#ixsGA').value);
  $('#ixsGS').innerHTML = ixsCell('Extra pages from empty space', '+' + j.extra + '%', j.extra > 30 ? 'bad' : j.extra > 10 ? 'hot' : 'good') + ixsCell('Cost of out-of-order pages', j.order, j.order === 'High' ? 'bad' : '') + ixsCell('Tonight', j.act, j.act === 'Leave it' ? 'good' : 'hot');
  $('#ixsGV').className = 'verdict ' + j.c; $('#ixsGV').textContent = j.v;
}
['#ixsGD', '#ixsGF', '#ixsGA'].forEach(s => $(s).addEventListener('change', ixsGRender)); ixsGRender();

/* ---------- indexing strategy: filtered index and parameters ---------- */
const IXS_P = {
  lit:{q:"SELECT LoanId, CreatedDate, Amount\nFROM dbo.Loan\nWHERE Status = 'Open' AND CreatedDate >= @from;", ix:'IX_Loan_Open (seek)', rd:45, cp:'Once, then reused', c:'good',
    v:'The literal \x27Open\x27 matches the filter, so the optimiser can prove every row it needs is in IX_Loan_Open: a small seek.'},
  par:{q:"SELECT LoanId, CreatedDate, Amount\nFROM dbo.Loan\nWHERE Status = @status AND CreatedDate >= @from;", ix:'PK_Loan (scan)', rd:50000, cp:'Once, then reused', c:'bad',
    v:'The plan is cached and reused for any @status. IX_Loan_Open can\x27t answer \x27Closed\x27, so it\x27s ruled out, even when you pass \x27Open\x27. The plan XML lists it under UnmatchedIndexes as a warning.'},
  rec:{q:"SELECT LoanId, CreatedDate, Amount\nFROM dbo.Loan\nWHERE Status = @status AND CreatedDate >= @from\nOPTION (RECOMPILE);", ix:'IX_Loan_Open (seek)', rd:45, cp:'Every run', c:'',
    v:'With RECOMPILE, the plan is built for this call\x27s actual values and never reused, so @status = \x27Open\x27 is treated like a literal and the filtered index matches. The price: a compile (CPU) on every run.'},
  br:{q:"IF @status = 'Open'\n    SELECT LoanId, CreatedDate, Amount FROM dbo.Loan\n    WHERE Status = 'Open' AND CreatedDate >= @from;\nELSE\n    SELECT LoanId, CreatedDate, Amount FROM dbo.Loan\n    WHERE Status = @status AND CreatedDate >= @from;", ix:'IX_Loan_Open (seek) for Open', rd:45, cp:'Once, then reused', c:'good',
    v:'Each statement in the procedure gets its own plan. The \x27Open\x27 branch uses a literal, so it matches the filtered index; other statuses use the general branch.'}};
function ixsPRender(k){
  const p = IXS_P[k];
  $('#ixsPQ').innerHTML = hl(p.q);
  $('#ixsPS').innerHTML = ixsCell('Index used', p.ix, p.c === 'bad' ? 'bad' : 'good') + ixsCell('Pages read', '~' + fmt(p.rd), p.rd > 1000 ? 'bad' : 'good') + ixsCell('Compiles', p.cp, p.cp === 'Every run' ? 'hot' : '');
  $('#ixsPV').className = 'verdict ' + p.c; $('#ixsPV').textContent = p.v;
}
seg($('#ixsP .seg'), ixsPRender); ixsPRender('lit');

/* ---------- indexing strategy: clustered key ---------- */
const IXS_C = [
  {n:'INT IDENTITY', b:4, u:1, s:1, i:1, v:'The classic choice: 4 bytes, unique, never changes, always increasing. Room for about 2.1 billion positive values.'},
  {n:'BIGINT IDENTITY', b:8, u:1, s:1, i:1, v:'Same strengths as INT with room for 9.2 quintillion rows. Twice the bytes, still small. A safe default for tables that might grow huge.'},
  {n:'UNIQUEIDENTIFIER NEWID()', b:16, u:1, s:1, i:0, v:'Four times the size of INT in every index, and random: inserts land all over the table and split pages (see Page splits).'},
  {n:'UNIQUEIDENTIFIER NEWSEQUENTIALID()', b:16, u:1, s:1, i:1, v:'Fixes the random inserts, but still 16 bytes. After a Windows restart, the sequence can start from a lower value. Use it when a GUID key is unavoidable.'},
  {n:'Email NVARCHAR(200)', b:60, u:1, s:0, i:0, v:'About 60 bytes copied into every index row, random insert order, and people change their email, which moves the row and rewrites every index. Make it a unique nonclustered index instead.'},
  {n:'(BrokerId, CreatedDate) not unique', b:11, u:0, s:1, i:0, v:'Duplicates get a hidden 4-byte uniquifier, and inserts land in the middle of each broker\x27s range. Usually better as a nonclustered index with a narrow surrogate key in front.'}];
function ixsCRender(){
  const k = IXS_C[+$('#ixsCK').value], n = +$('#ixsCR').value, gb = 50e6 * k.b * n / 1e9, base = 50e6 * 4 * n / 1e9;
  $('#ixsCN').textContent = n;
  const chip = (ok, t) => '<span class="ixs-chip ' + (ok ? 'ixs-yes' : 'ixs-no') + '">' + (ok ? '✓ ' : '✗ ') + t + '</span>';
  $('#ixsCC').innerHTML = chip(k.b <= 8, 'Narrow (' + k.b + ' bytes)') + chip(k.u, 'Unique') + chip(k.s, 'Static') + chip(k.i, 'Ever-increasing');
  $('#ixsCS').innerHTML = ixsCell('Key bytes per row', k.b + (k.b === 11 ? ' (7 + uniquifier)' : k.b === 60 ? ' (average)' : '')) + ixsCell('Copied into ' + n + ' index' + (n > 1 ? 'es' : ''), gb.toFixed(1) + ' GB', gb > 5 ? 'bad' : gb > 2 ? 'hot' : 'good') + ixsCell('vs INT IDENTITY', (gb / base).toFixed(1) + '×');
  const score = (k.b <= 8) + k.u + k.s + k.i;
  $('#ixsCV').className = 'verdict ' + (score === 4 ? 'good' : score <= 2 ? 'bad' : '');
  $('#ixsCV').textContent = k.v;
}
$('#ixsCK').addEventListener('change', ixsCRender); $('#ixsCR').addEventListener('input', ixsCRender); ixsCRender();

})();
