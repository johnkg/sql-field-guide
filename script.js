(function(){
const RM = window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches;
const $ = (s, r) => (r || document).querySelector(s);
const $$ = (s, r) => Array.from((r || document).querySelectorAll(s));
let pace = 1;
const wait = ms => new Promise(res => setTimeout(res, RM ? 0 : ms * pace));
const fmt = n => typeof n === 'number' ? n.toLocaleString('en-AU') : n;
const esc = s => String(s).replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;');

/* ---------- syntax highlight + copy ---------- */
const KW = new Set(('SELECT FROM WHERE AND OR NOT IN EXISTS JOIN LEFT INNER ON AS GROUP BY ORDER DESC ASC TOP INSERT INTO VALUES UPDATE SET DELETE OUTPUT CREATE ALTER DROP TABLE INDEX NONCLUSTERED CLUSTERED COLUMNSTORE INCLUDE PROCEDURE IF ELSE BEGIN END TRY CATCH TRAN COMMIT ROLLBACK THROW DECLARE EXEC WHILE BREAK OVER PARTITION ROWS UNBOUNDED PRECEDING CROSS OUTER APPLY WITH OPTION RECOMPILE OPTIMIZE FOR UNKNOWN NULL IS CASE WHEN THEN ADD NOCOUNT XACT_ABORT DATABASE CURRENT OF WITHIN LIKE ALL PERSISTED STATISTICS IO TIME OFF SEQUENCE NEXT VALUE START PATH JSON PRIMARY KEY INT CHAR VARCHAR NVARCHAR DECIMAL MAX IMMEDIATE READ_COMMITTED_SNAPSHOT QUERY_STORE UPDLOCK HOLDLOCK WAITFOR DELAY DELETED INSERTED FUNCTION RETURNS RETURN UNION CURSOR LOCAL FAST_FORWARD FETCH OPEN CLOSE DEALLOCATE FULLSCAN OFFSET ONLY EXCEPT INTERSECT TIES ROWVERSION BETWEEN MAXRECURSION RECONFIGURE FILE FILENAME SIZE FILEGROWTH DISTINCT HAVING FULL RIGHT ROLLUP CUBE SETS UNIQUEIDENTIFIER IDENTITY NEWSEQUENTIALID FILLFACTOR REBUILD FLOAT DATETIME DATETIME2 DEFAULT CONSTRAINT REFERENCES CHECK UNIQUE TRANSACTION ISOLATION LEVEL SNAPSHOT SERIALIZABLE REPEATABLE COMMITTED UNCOMMITTED ALLOW_SNAPSHOT_ISOLATION READPAST ROWLOCK NOLOCK TABLOCK XLOCK LOCK_ESCALATION LOCK_TIMEOUT AUTO GRANT DENY REVOKE TO ROLE LOGIN USER SCHEMA MEMBER WINDOWS EXECUTE CERTIFICATE SIGNATURE ENCRYPTION PASSWORD SUBJECT MASKED SCHEMABINDING SECURITY POLICY FILTER BLOCK PREDICATE AFTER STATE GO AUDIT SPECIFICATION ALGORITHM SERVER BACKUP PRIVATE REVERT USE WITHOUT UNMASK RESTORE DISK DIFFERENTIAL COMPRESSION CHECKSUM STATS COPY_ONLY NORECOVERY RECOVERY NO_TRUNCATE REPLACE MOVE STOPAT VERIFYONLY SIMPLE BULK_LOGGED PAGE PAGE_VERIFY DBCC CHECKDB NO_INFOMSGS ALL_ERRORMSGS LOG AVAILABILITY GROUP REPLICA ENDPOINT_URL AVAILABILITY_MODE SYNCHRONOUS_COMMIT ASYNCHRONOUS_COMMIT FAILOVER_MODE AUTOMATIC MANUAL SECONDARY_ROLE PRIMARY_ROLE ALLOW_CONNECTIONS READ_ONLY AUTOMATED_BACKUP_PREFERENCE SECONDARY LISTENER IP PORT MODIFY READ_ONLY_ROUTING_LIST READ_ONLY_ROUTING_URL FAILOVER FORCE_FAILOVER_ALLOW_DATA_LOSS OPERATION_MODE READ_WRITE QUERY_CAPTURE_MODE MAX_STORAGE_SIZE_MB INTERVAL_LENGTH_MINUTES CLEANUP_POLICY STALE_QUERY_THRESHOLD_DAYS SIZE_BASED_CLEANUP_MODE WAIT_STATS_CAPTURE_MODE AUTOMATIC_TUNING FORCE_LAST_GOOD_PLAN COMPATIBILITY_LEVEL MAXDOP RANGE SCHEME SWITCH MERGE SPLIT USED TRUNCATE PARTITIONS DATA_COMPRESSION INCREMENTAL BIGINT DATE COLUMNSTORE_ARCHIVE COMPRESS_ALL_ROW_GROUPS COMPRESSION_DELAY REORGANIZE DROP_EXISTING ONLINE XML SHOWPLAN_XML SCOPED CONFIGURATION LAST_QUERY_PLAN_STATS HINT SAMPLE PERCENT RESAMPLE NORECOMPUTE PERSIST_SAMPLE_PERCENT AUTO_CREATE_STATISTICS AUTO_UPDATE_STATISTICS AUTO_UPDATE_STATISTICS_ASYNC LEGACY_CARDINALITY_ESTIMATION SHOW_STATISTICS HISTOGRAM DISABLE SHRINKDATABASE RESUMABLE MAX_DURATION MINUTES ANSI_NULLS QUOTED_IDENTIFIER OPTIMIZE_FOR_SEQUENTIAL_KEY FOREIGN CASCADE ACTION NO VIEW BULK CHECK_CONSTRAINTS CHECKCONSTRAINTS FOLLOWING ROW WINDOW VIEW NOEXPAND COLUMN LANGUAGE DATEFORMAT DATEFIRST AT ZONE SMALLDATETIME DATETIMEOFFSET TINYINT SMALLINT BIT ROW PRINT TRIGGER INSTEAD RECURSIVE_TRIGGERS FIRE_TRIGGERS COLLATE ESCAPE DATABASE_DEFAULT XMLNAMESPACES ROOT ELEMENTS XSINIL ROOT INCLUDE_NULL_VALUES WITHOUT_ARRAY_WRAPPER RAISERROR SAVE NOWAIT DEADLOCK_PRIORITY LOW NORMAL HIGH EVENT SESSION TARGET STOP STARTUP_STATE MAX_DISPATCH_LATENCY EVENT_RETENTION_MODE ALLOW_SINGLE_EVENT_LOSS NO_EVENT_LOSS SECONDS KB MAX_MEMORY SQLPERF CLEAR USING OWNER INCREMENT CACHE GENERATED ALWAYS HIDDEN PERIOD SYSTEM_TIME SYSTEM_VERSIONING HISTORY_TABLE HISTORY_RETENTION_PERIOD YEARS CONTAINED CHANGE_TRACKING CHANGE_RETENTION DAYS AUTO_CLEANUP ENABLE CHANGES LEDGER APPEND_ONLY BINARY SYSTEM_VERSIONING HISTORY_TABLE IDENTITY_INSERT SYSTEM_TIME MINUTE UNPIVOT MATCHED').split(' '));
const FN = new Set(('SUM COUNT ROW_NUMBER LAG LEAD STRING_AGG STRING_SPLIT GREATEST LEAST TRY_CAST TRY_CONVERT OPENJSON OBJECT_ID COL_LENGTH QUOTENAME GETDATE YEAR SUBSTRING DATALENGTH OBJECT_NAME OBJECT_SCHEMA_NAME GENERATE_SERIES DB_ID sp_executesql sp_query_store_force_plan MIN MAX DATEDIFF DATEADD APPROX_COUNT_DISTINCT HASHBYTES FORMAT ISNULL COALESCE CONCAT CONVERT CAST ERROR_NUMBER sp_configure NEWID GROUPING IIF SYSUTCDATETIME IS_MEMBER SESSION_CONTEXT sp_set_session_context fn_my_permissions HAS_PERMS_BY_NAME sp_getapplock USER_NAME DB_NAME xp_cmdshell JSON_VALUE sp_query_store_unforce_plan sp_query_store_set_hints sp_query_store_clear_hints STUFF OBJECTPROPERTY NULLIF sp_updatestats AVG CONCAT_WS RANK DENSE_RANK NTILE FIRST_VALUE LAST_VALUE AVG sp_refreshview COUNT_BIG AVG MONTH EOMONTH DATEFROMPARTS DATETRUNC DATEPART DATENAME MONTH DATEDIFF_BIG SYSDATETIME COLUMNS_UPDATED TRIGGER_NESTLEVEL ORIGINAL_LOGIN sp_settriggerorder SCOPE_IDENTITY ERROR_MESSAGE LEN TRIM LTRIM RTRIM SERVERPROPERTY DATABASEPROPERTYEX nodes exist query modify JSON_QUERY ISJSON JSON_MODIFY JSON_PATH_EXISTS JSON_OBJECT JSON_ARRAY ERROR_LINE ERROR_PROCEDURE ERROR_SEVERITY ERROR_STATE XACT_STATE XACT_STATE fn_xe_file_target_read_file fn_xe_file_target_read_file NewTestClass FakeTable SpyProcedure AssertEquals AssertEqualsTable ExpectException RunAll XmlResultFormatter ApplyConstraint sp_add_job sp_add_jobstep sp_add_schedule sp_attach_schedule sp_add_jobserver sp_delete_job sp_add_operator sp_add_alert sp_add_notification sp_send_dbmail agent_datetime sp_releaseapplock sp_cdc_enable_db sp_cdc_enable_table fn_cdc_increment_lsn fn_cdc_get_max_lsn CHANGE_TRACKING_CURRENT_VERSION CHANGE_TRACKING_MIN_VALID_VERSION CHANGETABLE DAY ROUND POWER DAY IDENT_CURRENT sp_help sp_columns sp_helptext OBJECT_DEFINITION TYPE_NAME COL_NAME COLUMNPROPERTY SYSDATETIMEOFFSET').split(' '));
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
  const counts = [0, 0, 0];
  rows.forEach(([loan, , broker]) => counts[loan === null ? 2 : broker === null ? 0 : 1]++);
  $$('.venn .region').forEach((label, i) => label.textContent = counts[i]);
  $('.venn svg').setAttribute('aria-label', counts[0] + ' loan only, ' + counts[1] + ' matched, ' + counts[2] + ' broker only');
  const inL = new Set(rows.map(r => r[0]).filter(x => x !== null));
  const inB = new Set(rows.map(r => r[2]).filter(x => x !== null));
  $('#jL').innerHTML = '<thead><tr><th class="num">LoanId</th><th>BrokerId</th></tr></thead><tbody>' + JL.map(l => '<tr class="' + (inL.has(l[0]) ? 'inres' : 'dim') + '"><td class="num">' + l[0] + '</td><td>' + nc(l[1]) + '</td></tr>').join('') + '</tbody>';
  $('#jB').innerHTML = '<thead><tr><th>BrokerId</th><th>Name</th><th class="num">Active</th></tr></thead><tbody>' + JB.map(b => '<tr class="' + (inB.has(b[1]) ? 'inres' : 'dim') + '"><td>' + b[0] + '</td><td>' + b[1] + '</td><td class="num">' + b[2] + '</td></tr>').join('') + '</tbody>';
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
  let pace = 1;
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


/* ---------- NULL traps: shared ---------- */
const nulCell = (k, v, c) => '<div><div class="k">' + k + '</div><div class="v"' + (c ? ' style="color:var(--' + c + ')"' : '') + '>' + v + '</div></div>';
const NUL_WORD = {T:'TRUE', F:'FALSE', U:'UNKNOWN'};
const nulChip = r => '<i class="nul-r nul-' + r.toLowerCase() + '">' + NUL_WORD[r] + '</i>';
const nulNullTag = '<span class="nullc">NULL</span>';
const nulLit = v => v == null ? 'NULL' : typeof v === 'number' ? String(v) : '\x27' + v + '\x27';
const nulShow = v => v == null ? nulNullTag : esc(typeof v === 'number' ? fmt(v) : v);
function nulCmp(a, b, op){
  if (a == null || b == null) return 'U';
  const ok = op === '=' ? a === b : op === '<>' ? a !== b : a > b;
  return ok ? 'T' : 'F';
}
const nulNot = r => r === 'T' ? 'F' : r === 'F' ? 'T' : 'U';
const nulAnd = rs => rs.includes('F') ? 'F' : rs.includes('U') ? 'U' : 'T';
const nulOr = rs => rs.includes('T') ? 'T' : rs.includes('U') ? 'U' : 'F';

/* ---------- NULL traps: WHERE playground ---------- */
const NUL_B = [
  {id:1, n:'Ava', st:'NSW', inc:92000},
  {id:2, n:'Ben', st:'VIC', inc:61000},
  {id:3, n:'Chloe', st:null, inc:75000},
  {id:4, n:'Dev', st:'NSW', inc:null},
  {id:5, n:'Ella', st:'QLD', inc:48000},
  {id:6, n:'Finn', st:null, inc:null},
  {id:7, n:'Grace', st:'VIC', inc:105000},
  {id:8, n:'Hamish', st:'NSW', inc:54000}];
const NUL_P = [
  {q:"State = 'NSW'", f:b => [nulCmp(b.st, 'NSW', '='), nulLit(b.st) + " = 'NSW'"]},
  {q:"State <> 'NSW'", f:b => [nulCmp(b.st, 'NSW', '<>'), nulLit(b.st) + " <> 'NSW'"]},
  {q:'State = NULL', f:b => ['U', nulLit(b.st) + ' = NULL']},
  {q:'State IS NULL', f:b => [b.st == null ? 'T' : 'F', nulLit(b.st) + ' IS NULL']},
  {q:"State NOT IN ('NSW', 'VIC', NULL)", f:b => { const p = [nulCmp(b.st, 'NSW', '<>'), nulCmp(b.st, 'VIC', '<>'), 'U']; return [nulAnd(p), p.map(x => NUL_WORD[x]).join(' AND ')]; }},
  {q:"State <> 'NSW' OR State IS NULL", f:b => { const p = [nulCmp(b.st, 'NSW', '<>'), b.st == null ? 'T' : 'F']; return [nulOr(p), p.map(x => NUL_WORD[x]).join(' OR ')]; }},
  {q:"State IS DISTINCT FROM 'NSW'", f:b => [b.st === 'NSW' ? 'F' : 'T', nulLit(b.st) + " IS DISTINCT FROM 'NSW'"]},
  {q:"ISNULL(State, '') <> 'NSW'", f:b => { const v = b.st == null ? '' : b.st; return [nulCmp(v, 'NSW', '<>'), nulLit(v) + " <> 'NSW'"]; }},
  {q:'Income > 60000', f:b => [nulCmp(b.inc, 60000, '>'), nulLit(b.inc) + ' > 60000']},
  {q:'NOT (Income > 60000)', f:b => { const r = nulCmp(b.inc, 60000, '>'); return [nulNot(r), 'NOT ' + NUL_WORD[r]]; }}];
const NUL_PV = [
  'Ava, Dev and Hamish are in NSW. Chloe and Finn have no state, so "is it NSW?" is UNKNOWN and they’re dropped. Fair enough here.',
  'The opposite filter should find the other 5 borrowers, but it finds only 3. Chloe and Finn are UNKNOWN for both = and <>, so they fall into neither list. Add OR State IS NULL if blanks count as “not NSW”.',
  'Zero rows and no error. Comparing anything with NULL gives UNKNOWN, even when the State really is NULL. This bug often ships because the query still runs.',
  'IS NULL is the one test that asks “is this value missing?” and gets a real TRUE or FALSE back. Use it, and IS NOT NULL, every time.',
  'Nothing comes back. NSW and VIC rows are FALSE, and every other row hits “<> NULL”, which is UNKNOWN. One NULL in a NOT IN list empties the result (see Query patterns).',
  'All 5 borrowers outside NSW, including the 2 with no state. Each part of the OR is a normal test, so an index on State can still be used.',
  'SQL Server 2022+ (compatibility level 160): never UNKNOWN. A NULL is “distinct from” any real value, and two NULLs are not distinct from each other. Same 5 rows as the OR version, in one step.',
  'Right answer (5 rows): the blanks become empty strings before the test. But wrapping the column in a function usually stops SQL Server seeking an index on State.',
  'Four borrowers earn more than $60,000. Dev and Finn have no income on file, so the test is UNKNOWN and they’re dropped.',
  'NOT flips TRUE and FALSE, but NOT UNKNOWN is still UNKNOWN. So only 2 rows come back, and 4 + 2 is 6, not 8. Dev and Finn are in neither list.'];
let nulWGen = 0;
function nulWRender(animate){
  const i = +$('#nulWP').value, P = NUL_P[i], gen = ++nulWGen;
  const res = NUL_B.map(b => P.f(b));
  const n = {T:0, F:0, U:0}; res.forEach(r => n[r[0]]++);
  $('#nulWQ').innerHTML = hl('SELECT BorrowerId, Name, State, Income\nFROM dbo.Borrower\nWHERE ' + P.q + ';');
  $('#nulWT').innerHTML = '<thead><tr><th class="num">Id</th><th>Name</th><th>State</th><th class="num">Income</th><th>Test</th><th>Result</th></tr></thead><tbody>' +
    NUL_B.map((b, j) => '<tr data-r="' + res[j][0] + '"><td class="num">' + b.id + '</td><td>' + esc(b.n) + '</td><td>' + nulShow(b.st) + '</td><td class="num">' + nulShow(b.inc) + '</td><td class="nul-test">' + esc(res[j][1]) + '</td><td class="nul-res"></td></tr>').join('') + '</tbody>';
  $('#nulWS').innerHTML = nulCell('Kept (TRUE)', n.T + ' of 8', n.T ? 'good' : 'bad') + nulCell('Dropped: FALSE', n.F) + nulCell('Dropped: UNKNOWN', n.U, n.U ? 'hot' : 'good');
  const bad = [1, 2, 4, 9].includes(i);
  $('#nulWV').className = 'verdict' + (bad ? ' bad' : [3, 5, 6].includes(i) ? ' good' : '');
  $('#nulWV').textContent = NUL_PV[i];
  const rows = $$('#nulWT tbody tr');
  const show = (tr, j) => { tr.classList.add('nul-' + res[j][0].toLowerCase() + 'row'); $('.nul-res', tr).innerHTML = nulChip(res[j][0]); };
  if (!animate){ rows.forEach(show); return; }
  (async () => {
    for (let j = 0; j < rows.length; j++){
      if (gen !== nulWGen) return;
      rows[j].classList.add('nul-now');
      await wait(140);
      if (gen !== nulWGen) return;
      rows[j].classList.remove('nul-now');
      show(rows[j], j);
    }
  })();
}
$('#nulWP').addEventListener('change', () => nulWRender(true));

/* ---------- NULL traps: aggregate calculator ---------- */
const NUL_AFILL = {4:70000, 6:39000};
let nulAInc = NUL_B.map(b => b.inc), nulAMode = 'raw';
function nulAgg(vals, mode){
  const v = mode === 'zero' ? vals.map(x => x == null ? 0 : x) : vals.filter(x => x != null);
  const sum = v.length ? v.reduce((s, x) => s + x, 0) : null;
  return {rows:vals.length, cnt:v.length, sum, avg:v.length ? sum / v.length : null, min:v.length ? Math.min(...v) : null, max:v.length ? Math.max(...v) : null};
}
const nulMoney = v => v == null ? nulNullTag : '$' + fmt(Math.round(v * 100) / 100);
function nulARender(){
  const z = nulAMode === 'zero', A = nulAgg(nulAInc, nulAMode), R = nulAgg(nulAInc, 'raw'), Z = nulAgg(nulAInc, 'zero');
  const blanks = nulAInc.filter(x => x == null).length;
  $('#nulAT').innerHTML = '<thead><tr><th>Name</th><th>State</th><th class="num">Income (click)</th></tr></thead><tbody>' +
    NUL_B.map((b, j) => '<tr><td>' + esc(b.n) + '</td><td>' + nulShow(b.st) + '</td><td class="num"><button type="button" class="nul-ib' + (nulAInc[j] == null ? ' nul-ibn' : '') + '" data-j="' + j + '" aria-label="Toggle income for ' + esc(b.n) + '">' + (nulAInc[j] == null ? 'NULL' : fmt(nulAInc[j])) + (nulAInc[j] == null && z ? ' → 0' : '') + '</button></td></tr>').join('') + '</tbody>';
  const e = z ? 'ISNULL(Income, 0)' : 'Income';
  $('#nulAQ').innerHTML = hl('SELECT COUNT(*), COUNT(' + e + '), SUM(' + e + '),\n       AVG(' + e + '), MIN(' + e + '), MAX(' + e + ')\nFROM dbo.Borrower;');
  $('#nulAS').innerHTML =
    nulCell('COUNT(*)', A.rows) +
    nulCell(z ? 'COUNT(ISNULL(…))' : 'COUNT(Income)', A.cnt, A.cnt < A.rows ? 'hot' : '') +
    nulCell('SUM', nulMoney(A.sum), A.sum == null ? 'bad' : '') +
    nulCell('AVG', nulMoney(A.avg), A.avg == null ? 'bad' : z && blanks ? 'bad' : 'good') +
    nulCell('MIN', nulMoney(A.min), z && blanks ? 'bad' : '') +
    nulCell('MAX', nulMoney(A.max));
  $('#nulAW').textContent = !z && blanks ? 'Messages tab: “Warning: Null value is eliminated by an aggregate or other SET operation.” That’s SQL Server telling you some NULLs were skipped (here ' + blanks + ').' : '';
  let v, c = '';
  if (blanks === 8 && !z){ c = 'bad'; v = 'Every income is NULL: COUNT(Income) is 0, but SUM, AVG, MIN and MAX are all NULL, not 0. A report would print a blank total. Wrap it: ISNULL(SUM(Income), 0).'; }
  else if (blanks === 8){ c = 'bad'; v = 'Every blank is now 0: SUM and AVG are $0, not NULL. No blank total on the report, but it claims all 8 borrowers earn nothing, which nobody actually told you.'; }
  else if (!blanks){ c = 'good'; v = 'No blanks, so both versions agree: average $' + fmt(Math.round(R.avg)) + ' over all 8 borrowers.'; }
  else if (z){ c = 'bad'; v = 'Average drops from $' + fmt(Math.round(R.avg)) + ' to $' + fmt(Math.round(Z.avg)) + ', and MIN becomes $0. The ' + blanks + ' borrower' + (blanks === 1 ? '' : 's') + ' who left income blank now look like they earn nothing.'; }
  else { c = 'good'; v = 'AVG is $' + fmt(Math.round(R.avg)) + ': the average of the ' + R.cnt + ' incomes we know, divided by ' + R.cnt + ', not by 8. COUNT(*) still says 8 rows, so you can report “' + R.cnt + ' of 8 borrowers gave an income”.'; }
  $('#nulAV').className = 'verdict ' + c; $('#nulAV').textContent = v;
}
$('#nulAT').addEventListener('click', e => {
  const b = e.target.closest('button[data-j]'); if (!b) return;
  const j = +b.dataset.j, orig = NUL_B[j].inc != null ? NUL_B[j].inc : NUL_AFILL[NUL_B[j].id];
  nulAInc[j] = nulAInc[j] == null ? orig : null;
  nulARender();
  const nb = $('#nulAT button[data-j="' + j + '"]'); if (nb) nb.focus();
});
$('#nulAReset').addEventListener('click', () => { nulAInc = NUL_B.map(b => b.inc); nulARender(); });
seg($('#nulA .seg'), v => { nulAMode = v; nulARender(); });

/* ---------- NULL traps: building strings ---------- */
const NUL_N = [
  {t:'Ms', f:'Ava', m:null, l:'Nguyen'},
  {t:'Mr', f:'Ben', m:'James', l:'Carter'},
  {t:null, f:'Chloe', m:null, l:'Smith'},
  {t:'Dr', f:'Dev', m:'Raj', l:'Patel'},
  {t:'Mr', f:'Finn', m:'', l:'Lee'}];
const NUL_CM = {
  plus:{q:"Title + ' ' + FirstName + ' ' + MiddleName + ' ' + LastName", f:r => [r.t, r.f, r.m, r.l].some(x => x == null) ? null : [r.t, r.f, r.m, r.l].join(' ')},
  concat:{q:"CONCAT(Title, ' ', FirstName, ' ', MiddleName, ' ', LastName)", f:r => [r.t, r.f, r.m, r.l].map(x => x == null ? '' : x).join(' ')},
  ws:{q:"CONCAT_WS(' ', Title, FirstName, MiddleName, LastName)", f:r => [r.t, r.f, r.m, r.l].filter(x => x != null).join(' ')},
  wsn:{q:"CONCAT_WS(' ', Title, FirstName, NULLIF(MiddleName, ''), LastName)", f:r => [r.t, r.f, r.m === '' ? null : r.m, r.l].filter(x => x != null).join(' ')}};
const NUL_CV = {
  plus:'Two of the five names come back as NULL, so those letters would have no name at all. One missing title or middle name wipes out the whole string. Finn also gets a double space.',
  concat:'No NULLs now, but look at the gaps: double spaces where the middle name was missing, and a leading space for Chloe, who has no title.',
  ws:'Much better: NULL parts and their spaces are skipped. Only Finn still has a double space, because his middle name is an empty string, which isn’t NULL, so CONCAT_WS keeps it.',
  wsn:'All five names are clean. NULLIF(MiddleName, \x27\x27) turns the empty string into NULL, and CONCAT_WS skips it. Better still: fix the data so blanks are stored one way.'};
const nulVis = s => s == null ? nulNullTag : '<span class="nul-str">' + esc(s).replace(/ /g, '<span class="nul-sp">·</span>') + '</span>';
const nulClean = s => s != null && !/^ | $|  /.test(s);
function nulCRender(k){
  const M = NUL_CM[k], out = NUL_N.map(M.f);
  $('#nulCQ').innerHTML = hl('SELECT ' + M.q + '\nFROM dbo.Borrower;');
  const part = v => v == null ? nulNullTag : v === '' ? '<span class="nul-empty">\x27\x27</span>' : esc(v);
  $('#nulCT').innerHTML = '<thead><tr><th>Title</th><th>First</th><th>Middle</th><th>Last</th><th>Result</th></tr></thead><tbody>' +
    NUL_N.map((r, j) => '<tr><td>' + part(r.t) + '</td><td>' + part(r.f) + '</td><td>' + part(r.m) + '</td><td>' + part(r.l) + '</td><td class="' + (nulClean(out[j]) ? 'nul-ok' : 'nul-bad') + '">' + nulVis(out[j]) + '</td></tr>').join('') + '</tbody>';
  const nNull = out.filter(s => s == null).length, nClean = out.filter(nulClean).length;
  $('#nulCS').innerHTML = nulCell('Clean names', nClean + ' of 5', nClean === 5 ? 'good' : '') + nulCell('Messy spaces', 5 - nClean - nNull, 5 - nClean - nNull ? 'hot' : 'good') + nulCell('Whole name NULL', nNull, nNull ? 'bad' : 'good');
  $('#nulCV').className = 'verdict ' + (nClean === 5 ? 'good' : nNull ? 'bad' : '');
  $('#nulCV').textContent = NUL_CV[k];
}
seg($('#nulC .seg'), nulCRender);

nulWRender(false);
nulARender();
nulCRender('plus');

/* ---------- NULL traps: NULLIF divide demo ---------- */
const NUL_F = [{id:201, paid:12000, term:24}, {id:202, paid:9000, term:36}, {id:203, paid:5000, term:0}, {id:204, paid:3000, term:null}];
const NUL_FQ = {div:'PaidAmount / TermMonths', nullif:'PaidAmount / NULLIF(TermMonths, 0)', zero:'COALESCE(PaidAmount / NULLIF(TermMonths, 0), 0)'};
function nulFRows(k){
  let crashed = false;
  return NUL_F.map(r => {
    if (crashed) return {s:'skip'};
    if (r.term === 0 && k === 'div'){ crashed = true; return {s:'err'}; }
    if (r.term == null || r.term === 0) return k === 'zero' ? {s:'zero', v:0} : {s:'null'};
    return {s:'ok', v:r.paid / r.term};
  });
}
const NUL_FV = {
  div:'Error 8134: Divide by zero error encountered. The query stops at loan 203, loan 204 is never reached, and the app gets an error instead of a report. (SSMS may still show the rows it sent before the error.)',
  nullif:'No error. NULLIF turns the 0 into NULL, and anything divided by NULL is NULL, so loan 203 honestly says "can’t work it out". Loan 204 was already NULL because its term is unknown.',
  zero:'Tidy, but careful: loans 203 and 204 now claim $0 a month, and a total or average would treat those zeros as real. Use 0 only when 0 is the true answer.'};
function nulFRender(k){
  const out = nulFRows(k);
  $('#nulFQ').innerHTML = hl('SELECT LoanId, PaidAmount, TermMonths,\n       ' + NUL_FQ[k] + ' AS PerMonth\nFROM dbo.Loan\nORDER BY LoanId;');
  const cell = o => o.s === 'ok' || o.s === 'zero' ? nulMoney(o.v) : o.s === 'null' ? nulNullTag : o.s === 'err' ? '✖ error 8134' : 'never reached';
  $('#nulFT').innerHTML = '<thead><tr><th class="num">LoanId</th><th class="num">PaidAmount</th><th class="num">TermMonths</th><th class="num">PerMonth</th></tr></thead><tbody>' +
    NUL_F.map((r, i) => '<tr><td class="num">' + r.id + '</td><td class="num">' + nulMoney(r.paid) + '</td><td class="num">' + nulShow(r.term) + '</td><td class="num' + (out[i].s === 'ok' ? ' nul-ok' : out[i].s === 'null' ? '' : ' nul-bad') + '">' + cell(out[i]) + '</td></tr>').join('') + '</tbody>';
  const err = out.some(o => o.s === 'err'), nNull = out.filter(o => o.s === 'null').length, nZero = out.filter(o => o.s === 'zero').length;
  $('#nulFS').innerHTML = nulCell('Query', err ? 'Error 8134' : 'Finished', err ? 'bad' : 'good') + nulCell('NULL answers', err ? '–' : nNull, '') + nulCell('Made-up zeros', err ? '–' : nZero, nZero ? 'hot' : 'good');
  $('#nulFV').className = 'verdict ' + (err ? 'bad' : nZero ? '' : 'good');
  $('#nulFV').textContent = NUL_FV[k];
}
seg($('#nulF .seg'), nulFRender);
nulFRender('div');


/* ---------- constraints: shared ---------- */
const cnsCell = (k, v, c) => '<div><div class="k">' + k + '</div><div class="v"' + (c ? ' style="color:var(--' + c + ')"' : '') + '>' + v + '</div></div>';
function cnsSay(id, cls, txt){ const e = $(id); e.className = 'verdict' + (cls ? ' ' + cls : ''); e.textContent = txt; }

/* ---------- constraints: which rule stopped my row ---------- */
const CNS_GATES = [
  {k:'nn', n:'NOT NULL', d:'LoanRef, BorrowerId, Amount, Status, AppliedDate'},
  {k:'pk', n:'PK_Loan', d:'LoanId unique (IDENTITY fills it)'},
  {k:'uq', n:'UQ_Loan_LoanRef', d:'no two loans share a reference'},
  {k:'ux', n:'UX_Loan_OneOpenPerBorrower', d:'unique filtered index: one open application each'},
  {k:'fk', n:'FK_Loan_Borrower', d:'BorrowerId exists in dbo.Borrower'},
  {k:'ca', n:'CK_Loan_Amount', d:'Amount > 0'},
  {k:'cs', n:'CK_Loan_Status', d:'Status is one of 5 allowed values'},
  {k:'cd', n:'CK_Loan_Dates', d:'ApprovedDate >= AppliedDate'}];
const CNS_DB = 'LoanDb';
const CNS_R = [
  {s:'INSERT dbo.Loan (LoanRef, BorrowerId, Amount)\nVALUES (\x27LN-9001\x27, 1077, 450000);', def:'Status = \x27Draft\x27, AppliedDate = today', f:null,
   v:'In. DEFAULTs filled the two columns the INSERT left out, and the row passed all 8 checks.'},
  {s:'INSERT dbo.Loan (LoanRef, BorrowerId, Amount)\nVALUES (\x27LN-9002\x27, NULL, 320000);', def:'Status = \x27Draft\x27, AppliedDate = today', f:'nn', no:515, lv:16, st:2,
   m:'Cannot insert the value NULL into column \x27BorrowerId\x27, table \x27' + CNS_DB + '.dbo.Loan\x27; column does not allow nulls. INSERT fails.',
   v:'Stopped by NOT NULL. A loan with no borrower has nobody to repay it. Error 515 names the column, not a constraint, because NOT NULL is part of the column itself.'},
  {s:'INSERT dbo.Loan (LoanRef, BorrowerId, Amount)\nVALUES (\x27LN-9003\x27, 777, 275000);', def:'Status = \x27Draft\x27, AppliedDate = today', f:'fk', no:547, lv:16, st:0,
   m:'The INSERT statement conflicted with the FOREIGN KEY constraint "FK_Loan_Borrower". The conflict occurred in database "' + CNS_DB + '", table "dbo.Borrower", column \x27BorrowerId\x27.',
   v:'Stopped by the foreign key. Borrower 777 doesn’t exist, so this would be an orphan: a loan owed by nobody. Note the message names the parent table, dbo.Borrower.'},
  {s:'INSERT dbo.Loan (LoanRef, BorrowerId, Amount)\nVALUES (\x27LN-9004\x27, 1077, -500);', def:'Status = \x27Draft\x27, AppliedDate = today', f:'ca', no:547, lv:16, st:0,
   m:'The INSERT statement conflicted with the CHECK constraint "CK_Loan_Amount". The conflict occurred in database "' + CNS_DB + '", table "dbo.Loan", column \x27Amount\x27.',
   v:'Stopped by CK_Loan_Amount. It’s error 547 again, the same number as a foreign key, so the constraint name is what tells you which rule broke.'},
  {s:'INSERT dbo.Loan (LoanRef, BorrowerId, Amount)\nVALUES (\x27LN-5521\x27, 1077, 380000);', def:'Status = \x27Draft\x27, AppliedDate = today', f:'uq', no:2627, lv:14, st:1,
   m:'Violation of UNIQUE KEY constraint \x27UQ_Loan_LoanRef\x27. Cannot insert duplicate key in object \x27dbo.Loan\x27. The duplicate key value is (LN-5521).',
   v:'Stopped by UQ_Loan_LoanRef. Two loans with one reference would send repayments to the wrong loan. The message even shows the duplicate value.'},
  {s:'INSERT dbo.Loan (LoanRef, BorrowerId, Amount, Status)\nVALUES (\x27LN-9005\x27, 1077, 510000, \x27Pending\x27);', def:'AppliedDate = today', f:'cs', no:547, lv:16, st:0,
   m:'The INSERT statement conflicted with the CHECK constraint "CK_Loan_Status". The conflict occurred in database "' + CNS_DB + '", table "dbo.Loan", column \x27Status\x27.',
   v:'Stopped by CK_Loan_Status. ‘Pending’ isn’t on the list, so a report that counts loans by status can’t silently miss it.'},
  {s:'INSERT dbo.Loan (LoanRef, BorrowerId, Amount, Status, AppliedDate, ApprovedDate)\nVALUES (\x27LN-9006\x27, 1077, 600000, \x27Approved\x27, \x272026-11-20\x27, \x272026-11-02\x27);', def:'nothing: every column was given', f:'cd', no:547, lv:16, st:0,
   m:'The INSERT statement conflicted with the CHECK constraint "CK_Loan_Dates". The conflict occurred in database "' + CNS_DB + '", table "dbo.Loan".',
   v:'Stopped by CK_Loan_Dates, a rule across two columns: approved on 2 Nov for an application made on 20 Nov is impossible. No column is named, because the rule belongs to the whole row.'},
  {s:'INSERT dbo.Loan (LoanRef, BorrowerId, Amount)\nVALUES (\x27LN-9007\x27, 1042, 300000);\n-- borrower 1042 already has LN-5521, Status = \x27Submitted\x27', def:'Status = \x27Draft\x27 (an open status), AppliedDate = today', f:'ux', no:2601, lv:14, st:1,
   m:'Cannot insert duplicate key row in object \x27dbo.Loan\x27 with unique index \x27UX_Loan_OneOpenPerBorrower\x27. The duplicate key value is (1042).',
   v:'Stopped by the unique filtered index. Borrower 1042 already has an application in progress. It’s 2601 (unique index), not 2627 (unique constraint), so catch both.'}];
let cnsGGen = 0;
function cnsGPaint(r, upto){
  $('#cnsGL').innerHTML = CNS_GATES.map((g, i) => {
    const done = i < upto, bad = done && g.k === r.f;
    const cls = !done ? 'cns-wait' : bad ? 'cns-fail' : 'cns-pass';
    const pill = !done ? '<span class="pill mute">waiting</span>' : bad ? '<span class="pill bad">broken</span>' : '<span class="pill good">pass</span>';
    return '<div class="cns-gate ' + cls + '"><b>' + esc(g.n) + '</b><span>' + esc(g.d) + '</span>' + pill + '</div>';
  }).join('');
}
function cnsGFinish(r){
  const m = $('#cnsGM');
  if (r.f){
    m.className = 'cns-msg cns-err';
    m.textContent = 'Msg ' + r.no + ', Level ' + r.lv + ', State ' + r.st + ', Line 1\n' + r.m + '\nThe statement has been terminated.';
  } else { m.className = 'cns-msg cns-ok'; m.textContent = '(1 row affected)'; }
  const gate = CNS_GATES.find(g => g.k === r.f);
  $('#cnsGT').innerHTML = cnsCell('Error', r.f ? 'Msg ' + r.no : 'none', r.f ? 'bad' : 'good') +
    cnsCell('Caught by', r.f ? esc(gate.n) : 'nothing', r.f ? 'bad' : 'good') +
    cnsCell('Rows inserted', r.f ? '0' : '1', r.f ? 'bad' : 'good');
  cnsSay('#cnsGV', r.f ? '' : 'good', r.v);
}
function cnsGShow(){
  const r = CNS_R[+$('#cnsGS').value];
  $('#cnsGQ').innerHTML = hl(r.s);
  $('#cnsGD').innerHTML = '<span class="pill">DEFAULT</span><span>fills first: ' + esc(r.def) + '</span>';
  return r;
}
function cnsGStatic(){
  cnsGGen++;
  const r = cnsGShow();
  cnsGPaint(r, CNS_GATES.length);
  cnsGFinish(r);
}
async function cnsGRun(){
  const g = ++cnsGGen, r = cnsGShow();
  $('#cnsGM').className = 'cns-msg'; $('#cnsGM').textContent = 'Running…';
  $('#cnsGT').innerHTML = ''; cnsSay('#cnsGV', '', '');
  for (let i = 0; i <= CNS_GATES.length; i++){
    cnsGPaint(r, i);
    await wait(170);
    if (g !== cnsGGen) return;
  }
  cnsGFinish(r);
}
$('#cnsGS').addEventListener('change', cnsGRun);
$('#cnsGGo').addEventListener('click', cnsGRun);

/* ---------- constraints: join elimination and contradictions ---------- */
const CNS_LP = 12500, CNS_BP = 4000, CNS_LR = 1000000;
const CNS_JQ = {
  view:'SELECT LoanRef, Amount\nFROM dbo.vLoanDetail;          -- the view joins Loan to Borrower',
  name:'SELECT LoanRef, Amount, BorrowerName\nFROM dbo.vLoanDetail;',
  del:'SELECT LoanRef, Amount\nFROM dbo.Loan\nWHERE Status = \x27Deleted\x27;        -- CK_Loan_Status forbids this value'};
let cnsJQv = 'view', cnsJTv = 't', cnsJNv = 'nn';
function cnsJPlan(q, trusted, notNull){
  const scanL = extra => ({t:'Clustered Index Scan', o:'dbo.Loan' + (extra || ''), p:CNS_LP});
  const scanB = {t:'Clustered Index Scan', o:'dbo.Borrower', p:CNS_BP};
  const join = {t:'Hash Match', o:'(Inner Join)', kids:[scanL(), scanB]};
  if (q === 'del'){
    if (trusted) return {tree:{t:'SELECT', kids:[{t:'Constant Scan', o:'(no table touched)', p:0, cheap:true}]}, skip:['dbo.Loan'], pages:0, rows:0, tables:0, c:'good',
      v:'Contradiction detected. The trusted CHECK says Status can never be ‘Deleted’, so the optimiser answers “no rows” without reading a single page.'};
    return {tree:{t:'SELECT', kids:[scanL(' · Status = \x27Deleted\x27')]}, skip:[], pages:CNS_LP, rows:0, tables:1, c:'bad',
      v:'Same answer, 0 rows, but 12,500 pages read to find it. An untrusted CHECK might have old rows that break it, so SQL Server has to look. (BorrowerId’s setting doesn’t matter here.)'};
  }
  if (q === 'name') return {tree:{t:'SELECT', kids:[join]}, skip:[], pages:CNS_LP + CNS_BP, rows:CNS_LR, tables:2, c:'',
    v:'Both tables read whatever the constraints say: the query asks for BorrowerName, which only Borrower has. Join elimination only removes tables whose columns you don’t use.'};
  if (!trusted) return {tree:{t:'SELECT', kids:[join]}, skip:[], pages:CNS_LP + CNS_BP, rows:CNS_LR, tables:2, c:'bad',
    v:'Join kept. The foreign key is untrusted, so some loans might point at missing borrowers, and the inner join would have to drop them. SQL Server reads all 4,000 Borrower pages just to check.'};
  if (notNull) return {tree:{t:'SELECT', kids:[scanL()]}, skip:['dbo.Borrower'], pages:CNS_LP, rows:CNS_LR, tables:1, c:'good',
    v:'Join removed. A trusted foreign key on a NOT NULL column promises every loan has exactly one real borrower, so the join can’t change the result. Borrower is never read: 4,000 pages saved.'};
  return {tree:{t:'SELECT', kids:[scanL(' · BorrowerId IS NOT NULL')]}, skip:['dbo.Borrower'], pages:CNS_LP, rows:CNS_LR, tables:1, c:'good',
    v:'Join still removed, but SQL Server adds a filter, BorrowerId IS NOT NULL, because an inner join drops loans with no borrower. NOT NULL on the column makes even that filter unnecessary.'};
}
function cnsJNode(n){
  const me = '<div class="cns-node' + (n.cheap ? ' cns-cheap' : '') + '"><b>' + esc(n.t) + '</b>' + (n.o ? '<span>' + esc(n.o) + '</span>' : '') +
    (n.p !== undefined ? '<em>' + fmt(n.p) + ' pages</em>' : '') + '</div>';
  return n.kids ? me + '<div class="cns-kids">' + n.kids.map(cnsJNode).join('') + '</div>' : me;
}
function cnsJRender(){
  const P = cnsJPlan(cnsJQv, cnsJTv === 't', cnsJNv === 'nn');
  $('#cnsJQ').innerHTML = hl(CNS_JQ[cnsJQv]);
  $('#cnsJP').innerHTML = cnsJNode(P.tree) + (P.skip.length ? '<div class="cns-skip">Not in the plan: ' + P.skip.map(s => '<s>' + esc(s) + '</s>').join('') + '</div>' : '');
  $('#cnsJS').innerHTML = cnsCell('Tables read', P.tables, P.tables === 2 ? 'hot' : 'good') +
    cnsCell('Pages read', fmt(P.pages), P.pages > CNS_LP ? 'bad' : P.pages === 0 ? 'good' : '') +
    cnsCell('Rows returned', fmt(P.rows));
  cnsSay('#cnsJV', P.c, P.v);
}
seg($('#cnsJQs'), v => { cnsJQv = v; cnsJRender(); });
seg($('#cnsJTs'), v => { cnsJTv = v; cnsJRender(); });
seg($('#cnsJNs'), v => { cnsJNv = v; cnsJRender(); });

/* ---------- constraints: FK index and cascades ---------- */
const CNS_PP = 250000, CNS_PAY = 36;
let cnsFIv = 'no', cnsFWv = 'test', cnsFAv = 'na', cnsFGen = 0;
function cnsFPlan(ix, real, cas){
  const loans = real ? 3 : 0, pays = loans * CNS_PAY, S = [];
  S.push({t:'Find borrower 5001 in dbo.Borrower and delete it', how:'Clustered Index Seek', p:3});
  if (!cas){
    S.push({t:'Check dbo.Loan: does any loan still point at borrower 5001?', how:ix ? 'Index Seek on IX_Loan_BorrowerId' : 'Clustered Index Scan: no index on BorrowerId', p:ix ? 3 : CNS_LP, upTo:!ix && loans > 0});
    if (loans) return {S, err:true, del:0, pages:3 + (ix ? 3 : CNS_LP), upTo:!ix};
    return {S, err:false, del:1, pages:3 + (ix ? 3 : CNS_LP), upTo:false};
  }
  S.push({t:'Cascade: find and delete the loans of borrower 5001 (' + loans + ' found)', how:ix ? 'Index Seek on IX_Loan_BorrowerId' : 'Clustered Index Scan: no index on BorrowerId', p:ix ? 3 : CNS_LP});
  if (loans) S.push({t:'Cascade: find and delete the payments of those ' + loans + ' loans (' + pays + ' found)', how:ix ? 'Index Seek on IX_LoanPayment_LoanId, once per loan' : 'Clustered Index Scan: no index on LoanId', p:ix ? 3 * loans : CNS_PP});
  return {S, err:false, del:1 + loans + pays, pages:S.reduce((a, x) => a + x.p, 0), upTo:false, loans, pays};
}
function cnsFVerdict(P, ix, real, cas){
  if (P.err) return ['good', 'Refused with error 547: borrower 5001 still has 3 loans, so NO ACTION protects them. To remove the borrower, someone must deal with the loans first, on purpose.' + (ix ? ' The index made the check 3 pages.' : ' Without the index even the refusal can read up to 12,500 pages: the scan stops at the first loan it finds.')];
  if (cas && real) return ['bad', 'One DELETE of one borrower silently removed ' + fmt(P.del) + ' rows: 3 loans and ' + P.pays + ' payments. No error, no warning.' + (ix ? ' The indexes made it fast (' + P.pages + ' pages), but fast is not the same as safe.' : ' And with no indexes it read ' + fmt(P.pages) + ' pages to find them.')];
  if (!ix) return ['bad', 'Deleted, but to prove borrower 5001 had no loans, SQL Server read all 12,500 pages of dbo.Loan. Every borrower delete pays that again. Index Loan.BorrowerId.'];
  return ['good', 'Deleted after a 3-page seek proved no loan points at borrower 5001. This is the setup you want.' + (cas ? ' CASCADE had nothing to do this time, but it’s armed for the next borrower.' : '')];
}
function cnsFStep(x, state){
  const pages = (x.upTo ? 'up to ' : '') + fmt(x.p) + ' pages';
  const pill = state === 'wait' ? '<span class="pill mute">pending</span>' : '<span class="pill ' + (x.p > 1000 ? 'bad' : 'good') + '">' + pages + '</span>';
  return '<div class="stmt' + (state === 'run' ? ' run' : state === 'done' ? (x.p > 1000 ? ' err' : ' ok') : '') + '"><span class="src">' + esc(x.t) + '<small>' + esc(x.how) + '</small></span>' + pill + '</div>';
}
function cnsFPaint(P, upto, finished){
  const ix = cnsFIv === 'yes', real = cnsFWv === 'real', cas = cnsFAv === 'cas';
  let h = P.S.map((x, i) => cnsFStep(x, i < upto ? 'done' : i === upto && !finished ? 'run' : 'wait')).join('');
  if (finished && P.err) h += '<div class="cns-msg cns-err">Msg 547, Level 16, State 0, Line 1\nThe DELETE statement conflicted with the REFERENCE constraint "FK_Loan_Borrower". The conflict occurred in database "' + CNS_DB + '", table "dbo.Loan", column \x27BorrowerId\x27.\nThe statement has been terminated.</div>';
  $('#cnsFL').innerHTML = h;
  if (!finished){ $('#cnsFS').innerHTML = ''; cnsSay('#cnsFV', '', ''); return; }
  $('#cnsFS').innerHTML = cnsCell('Pages read', (P.upTo ? 'up to ' : '') + fmt(P.pages), P.pages > 1000 ? 'bad' : 'good') +
    cnsCell('Rows deleted', fmt(P.del), P.del > 1 ? 'bad' : P.del === 1 ? 'good' : '') +
    cnsCell('Result', P.err ? 'Error 547' : 'Deleted', P.err ? 'hot' : P.del > 1 ? 'bad' : 'good');
  const V = cnsFVerdict(P, ix, real, cas);
  cnsSay('#cnsFV', V[0], V[1]);
}
function cnsFNow(){ return cnsFPlan(cnsFIv === 'yes', cnsFWv === 'real', cnsFAv === 'cas'); }
function cnsFStatic(){ cnsFGen++; const P = cnsFNow(); cnsFPaint(P, P.S.length, true); }
async function cnsFRun(){
  const g = ++cnsFGen, P = cnsFNow();
  for (let i = 0; i < P.S.length; i++){
    cnsFPaint(P, i, false);
    await wait(650);
    if (g !== cnsFGen) return;
  }
  cnsFPaint(P, P.S.length, true);
}
seg($('#cnsFIs'), v => { cnsFIv = v; cnsFStatic(); });
seg($('#cnsFWs'), v => { cnsFWv = v; cnsFStatic(); });
seg($('#cnsFAs'), v => { cnsFAv = v; cnsFStatic(); });
$('#cnsFGo').addEventListener('click', cnsFRun);

cnsGStatic();
cnsJRender();
cnsFStatic();


/* ---------- window functions deep dive: ranking ties ---------- */
const wfnCell = (k, v, c) => '<div><div class="k">' + k + '</div><div class="v"' + (c ? ' style="color:var(--' + c + ')"' : '') + '>' + v + '</div></div>';
const wfnBrk = {
  nt: [['Apex',950],['Bluegum',910],['Coastal',870],['Delta',840],['Eastside',820],['Fairway',760],['Granite',700],['Harbour',640]],
  tie: [['Apex',950],['Bluegum',950],['Coastal',870],['Delta',870],['Eastside',820],['Fairway',760],['Granite',760],['Harbour',640]]
};
let wfnRData = 'nt', wfnRFn = 'rn', wfnRFlip = false;
function wfnRank(rows, flip){
  const groups = [];
  rows.forEach(r => { const g = groups[groups.length - 1]; if (g && g[0][1] === r[1]) g.push(r); else groups.push([r]); });
  const out = []; let rn = 0, dr = 0;
  groups.forEach(g => {
    dr++; const rk = rn + 1;
    (flip ? g.slice().reverse() : g).forEach(r => { rn++; out.push({n:r[0], t:r[1], rn, rk, dr, tie:g.length > 1}); });
  });
  return out;
}
function wfnRRender(){
  const out = wfnRank(wfnBrk[wfnRData], wfnRFlip), f = wfnRFn;
  const cols = [['rn','ROW_NUMBER'],['rk','RANK'],['dr','DENSE_RANK']];
  let h = '<thead><tr><th>Broker</th><th class="num">Lent ($k)</th>' + cols.map(c => '<th class="num' + (c[0] === f ? ' wfn-col' : '') + '">' + c[1] + '</th>').join('') + '</tr></thead><tbody>';
  out.forEach(r => {
    h += '<tr' + (r[f] <= 3 ? ' class="wfn-win"' : '') + '><td>' + r.n + '</td><td class="num' + (r.tie ? ' wfn-tie' : '') + '">' + fmt(r.t) + '</td>' +
      cols.map(c => '<td class="num ' + (c[0] === f ? 'wfn-col' : 'wfn-off') + '">' + r[c[0]] + '</td>').join('') + '</tr>';
  });
  $('#wfnRT').innerHTML = h + '</tbody>';
  const paid = out.filter(r => r[f] <= 3), low = Math.min(...paid.map(r => r.t));
  const left = out.filter(r => r[f] > 3 && r.t === low);
  const last = Math.max(...out.map(r => r[f]));
  $('#wfnRS').innerHTML = wfnCell('Brokers paid', paid.length, paid.length === 3 ? '' : 'hot') +
    wfnCell('Left out on a tie', left.length, left.length ? 'bad' : 'good') + wfnCell('Highest number used', last);
  const v = $('#wfnRV');
  if (wfnRData === 'nt'){
    v.className = 'verdict good';
    v.textContent = 'No ties, so all three functions agree: 1 to 8, and the same 3 brokers get the bonus. They only disagree when totals tie. Switch to With ties.';
  } else if (f === 'rn'){
    const won = out.find(r => r.rn === 3).n;
    v.className = 'verdict bad';
    v.textContent = 'ROW_NUMBER never repeats a number, so exactly 3 brokers get paid. Coastal and Delta both lent $870k, but only ' + won + ' gets the bonus, and nothing guarantees which one. Press Run again: a different plan can swap them. Add a tiebreaker to ORDER BY.';
  } else if (f === 'rk'){
    v.className = 'verdict good';
    v.textContent = 'RANK gives ties the same number, then skips: 1, 1, 3, 3, 5. Coastal and Delta share 3rd place, so 4 brokers get paid. Fair to ties, but “top 3” can mean more than 3 brokers.';
  } else {
    v.className = 'verdict';
    v.textContent = 'DENSE_RANK never skips: 1, 1, 2, 2, 3. “Rank 3 or better” now reaches Eastside, only the 5th-biggest total, so 5 brokers get paid. Right for “the top 3 amounts”, surprising for “the top 3 brokers”.';
  }
}
seg($('#wfnRD'), v => { wfnRData = v; wfnRRender(); });
seg($('#wfnRF'), v => { wfnRFn = v; wfnRRender(); });
$('#wfnRAgain').addEventListener('click', () => { wfnRFlip = !wfnRFlip; wfnRRender(); });

/* ---------- window functions deep dive: RANGE vs ROWS ---------- */
const wfnPay = [
  {id:1, d:'2026-02-03', a:500},{id:2, d:'2026-02-10', a:300},{id:3, d:'2026-02-10', a:200},{id:4, d:'2026-02-17', a:400},
  {id:5, d:'2026-02-24', a:250},{id:6, d:'2026-02-24', a:150},{id:7, d:'2026-02-24', a:100},{id:8, d:'2026-03-03', a:600}];
const wfnFrameOf = (mode, i) => wfnPay.map((r, j) => (mode === 'range' ? r.d <= wfnPay[i].d : j <= i) ? j : -1).filter(j => j >= 0);
const wfnTot = (mode, i) => wfnFrameOf(mode, i).reduce((s, j) => s + wfnPay[j].a, 0);
const wfnDay = d => { const p = d.split('-'); return p[2] + ' ' + ['Jan','Feb','Mar'][+p[1] - 1]; };
const wfnFExpr = {
  range: 'SUM(Amount) OVER (ORDER BY PaidDate)   -- = RANGE BETWEEN UNBOUNDED PRECEDING AND CURRENT ROW',
  rows: 'SUM(Amount) OVER (ORDER BY PaidDate, RepaymentId ROWS UNBOUNDED PRECEDING)'
};
let wfnFMode = 'range', wfnFGen = 0;
function wfnFRender(cur, filled){
  const fr = cur >= 0 ? wfnFrameOf(wfnFMode, cur) : [];
  const head = (k, lab) => '<th class="num' + (k === wfnFMode ? ' wfn-col' : '') + '">' + lab + '</th>';
  let h = '<thead><tr><th class="num">Id</th><th>PaidDate</th><th class="num">Amount</th>' + head('range', 'RANGE total') + head('rows', 'ROWS total') + '</tr></thead><tbody>';
  wfnPay.forEach((r, j) => {
    let cls = '';
    if (cur >= 0){ if (j === cur) cls = 'is-cur'; else if (fr.includes(j)) cls = j > cur ? 'wfn-peer' : 'in-frame'; }
    const diff = wfnTot('range', j) !== wfnTot('rows', j);
    const cell = k => {
      const on = k === wfnFMode, show = !on || j < filled;
      return '<td class="num ' + (on ? 'res' : 'wfn-off') + (diff && show ? ' wfn-diff' : '') + '">' + (show ? fmt(wfnTot(k, j)) : '') + '</td>';
    };
    h += '<tr class="' + cls + '"><td class="num">' + r.id + '</td><td>' + wfnDay(r.d) + '</td><td class="num">' + fmt(r.a) + '</td>' + cell('range') + cell('rows') + '</tr>';
  });
  $('#wfnFT').innerHTML = h + '</tbody>';
  $('#wfnFE').textContent = wfnFExpr[wfnFMode];
  const diffIds = wfnPay.filter((r, j) => wfnTot('range', j) !== wfnTot('rows', j)).map(r => r.id);
  const isR = wfnFMode === 'range';
  $('#wfnFS').innerHTML = wfnCell('Rows that differ', diffIds.length + ' of ' + wfnPay.length, 'bad') +
    wfnCell('Worktable (row mode)', isR ? 'On disk' : 'In memory', isR ? 'bad' : 'good') +
    wfnCell('Final total', fmt(wfnTot(wfnFMode, wfnPay.length - 1)));
  const v = $('#wfnFV');
  v.className = 'verdict ' + (isR ? 'bad' : 'good');
  v.textContent = isR
    ? 'The default frame is RANGE. Rows ' + diffIds.join(', ').replace(/, (\d+)$/, ' and $1') + ' show totals that already include later payments from the same day: row 2 says ' + fmt(wfnTot('range', 1)) + ', but only ' + fmt(wfnTot('rows', 1)) + ' had been paid by then. The final total is still right, so the bug hides in the middle rows.'
    : 'ROWS adds exactly one row at a time, so every payment gets its own running total: ' + wfnPay.slice(0, 3).map((r, j) => fmt(wfnTot('rows', j))).join(', ') + ' and so on. RepaymentId in ORDER BY keeps same-day payments in the same order every run.';
}
seg($('#wfnFM'), v => { wfnFMode = v; wfnFGen++; wfnFRender(-1, wfnPay.length); });
$('#wfnFPlay').addEventListener('click', async () => {
  const g = ++wfnFGen;
  for (let i = 0; i < wfnPay.length; i++){ wfnFRender(i, i + 1); await wait(900); if (g !== wfnFGen) return; }
  wfnFRender(-1, wfnPay.length);
});

/* ---------- window functions deep dive: frame picker ---------- */
const wfnMon = [['Jan',120],['Feb',150],['Mar',90],['Apr',180],['May',210],['Jun',160],['Jul',240],['Aug',200]];
const wfnLast = wfnMon.length - 1;
const wfnSpan = (a, b) => { const o = []; for (let j = Math.max(0, a); j <= Math.min(wfnLast, b); j++) o.push(j); return o; };
const wfnSumOf = js => js.reduce((s, j) => s + wfnMon[j][1], 0);
const wfnAvgOf = js => (wfnSumOf(js) / js.length).toFixed(1);
const wfnSign = n => (n > 0 ? '+' : '') + fmt(n);
function wfnNtile(pos, n, k){
  const s = Math.floor(n / k), r = n % k; let start = 0;
  for (let t = 1; t <= k; t++){ const len = s + (t <= r ? 1 : 0); if (pos < start + len) return t; start += len; }
  return k;
}
const wfnByVol = wfnMon.map((m, i) => i).sort((a, b) => wfnMon[b][1] - wfnMon[a][1]);
const wfnAll = () => wfnSpan(0, wfnLast);
const wfnMF = [
  {h:'RunningTotal', e:'SUM(Volume) OVER (ORDER BY LoanMonth ROWS UNBOUNDED PRECEDING)', f:i => wfnSpan(0, i), c:(i, fr) => fmt(wfnSumOf(fr)),
    n:'The frame grows by one row each month. Here the default frame would give the same numbers only because LoanMonth has no ties. Write ROWS anyway.'},
  {h:'MovingAvg3', e:'AVG(Volume * 1.0) OVER (ORDER BY LoanMonth ROWS BETWEEN 2 PRECEDING AND CURRENT ROW)', f:i => wfnSpan(i - 2, i), c:(i, fr) => wfnAvgOf(fr),
    n:'The frame slides: this month and the 2 before. Jan and Feb average fewer than 3 months, because there aren’t 2 earlier rows yet.'},
  {h:'CentredAvg', e:'AVG(Volume * 1.0) OVER (ORDER BY LoanMonth ROWS BETWEEN 1 PRECEDING AND 1 FOLLOWING)', f:i => wfnSpan(i - 1, i + 1), c:(i, fr) => wfnAvgOf(fr),
    n:'FOLLOWING looks ahead too: last month, this month and next month. The first and last months only have 2 rows to average.'},
  {h:'PctOfTotal', e:'100.0 * Volume / SUM(Volume) OVER ()', f:wfnAll, c:i => (100 * wfnMon[i][1] / wfnSumOf(wfnAll())).toFixed(1) + '%',
    n:'OVER () with nothing inside means every row. Each month is divided by the grand total of ' + fmt(wfnSumOf(wfnAll())) + ', and the shares add up to 100%.'},
  {h:'Change', e:'Volume - LAG(Volume) OVER (ORDER BY LoanMonth)', f:i => i > 0 ? [i - 1] : [], c:i => i ? wfnSign(wfnMon[i][1] - wfnMon[i - 1][1]) : 'NULL',
    n:'LAG reads 1 row back. January has no earlier row, so LAG returns NULL and the change is NULL too. No self-join needed.'},
  {h:'NextMonth', e:'LEAD(Volume, 1, 0) OVER (ORDER BY LoanMonth)', f:i => i < wfnLast ? [i + 1] : [], c:i => i < wfnLast ? fmt(wfnMon[i + 1][1]) : '0',
    n:'LEAD reads 1 row ahead. The 3rd argument (0) replaces the NULL on the last row. Careful: a 0 can look like a real month with no loans.'},
  {h:'LastValue', e:'LAST_VALUE(Volume) OVER (ORDER BY LoanMonth)', f:i => wfnSpan(0, i), c:(i, fr) => fmt(wfnMon[fr[fr.length - 1]][1]), bad:true,
    n:'The trap. With ORDER BY and no frame, the frame stops at the current row, so (with no ties) the “last” row it sees is the current row. Every month just gets its own Volume back.'},
  {h:'LastValue', e:'LAST_VALUE(Volume) OVER (ORDER BY LoanMonth ROWS BETWEEN UNBOUNDED PRECEDING AND UNBOUNDED FOLLOWING)', f:wfnAll, c:() => fmt(wfnMon[wfnLast][1]), good:true,
    n:'Fixed: the frame now runs to the end of the partition, so every month sees August (' + wfnMon[wfnLast][1] + '). FIRST_VALUE(Volume) OVER (ORDER BY LoanMonth DESC) gives the same answer.'},
  {h:'Quartile', e:'NTILE(4) OVER (ORDER BY Volume DESC)', f:wfnAll, c:i => wfnNtile(wfnByVol.indexOf(i), wfnMon.length, 4),
    n:'NTILE(4) deals the 8 months into 4 buckets by Volume, 2 per bucket: 1 is the busiest. With 10 rows the buckets would hold 3, 3, 2 and 2: spare rows go to the first buckets.'}
];
let wfnMGen = 0;
function wfnMRender(){
  const F = wfnMF[+$('#wfnMQ').value], cur = +$('#wfnMR').value, fr = F.f(cur);
  $('#wfnMN').textContent = wfnMon[cur][0];
  $('#wfnME').textContent = F.e;
  let h = '<thead><tr><th>LoanMonth</th><th class="num">Volume</th><th class="num">' + F.h + '</th></tr></thead><tbody>';
  wfnMon.forEach((m, j) => {
    const cls = j === cur ? 'is-cur' : fr.includes(j) ? 'in-frame' : '';
    h += '<tr class="wfn-click ' + cls + '" data-i="' + j + '"><td>' + m[0] + ' 2026</td><td class="num">' + fmt(m[1]) + '</td><td class="num res">' + F.c(j, F.f(j)) + '</td></tr>';
  });
  $('#wfnMT').innerHTML = h + '</tbody>';
  $('#wfnMS').innerHTML = wfnCell('Current row', wfnMon[cur][0] + ' (' + wfnMon[cur][1] + ')') +
    wfnCell('Rows it sees', fr.length + ' of ' + wfnMon.length) + wfnCell('Result', F.c(cur, fr), F.bad ? 'bad' : F.good ? 'good' : '');
  $('#wfnMV').className = 'verdict' + (F.bad ? ' bad' : F.good ? ' good' : '');
  $('#wfnMV').textContent = F.n;
}
$('#wfnMQ').addEventListener('change', () => { wfnMGen++; wfnMRender(); });
$('#wfnMR').addEventListener('input', () => { wfnMGen++; wfnMRender(); });
$('#wfnMT').addEventListener('click', e => {
  const tr = e.target.closest('tr[data-i]'); if (!tr) return;
  wfnMGen++; $('#wfnMR').value = tr.dataset.i; wfnMRender();
});
$('#wfnMPlay').addEventListener('click', async () => {
  const g = ++wfnMGen;
  for (let i = 0; i < wfnMon.length; i++){ $('#wfnMR').value = i; wfnMRender(); await wait(800); if (g !== wfnMGen) return; }
});

wfnRRender();
wfnFRender(-1, wfnPay.length);
wfnMRender();


/* ---------- CTEs, views and functions: shared ---------- */
const ctvCell = (k, v, c) => '<div><div class="k">' + k + '</div><div class="v"' + (c ? ' style="color:var(--' + c + ')"' : '') + '>' + v + '</div></div>';
const ctvLane = (lab, pct, val, cls) => '<div class="ctv-lane"><span class="ctv-ll">' + lab + '</span><div class="ctv-lt"><div class="ctv-lf ' + cls + '" style="width:' + pct.toFixed(2) + '%"></div></div><span class="ctv-lv">' + val + '</span></div>';

/* ---------- CTEs: how many times does the work run ---------- */
const CTV_SCAN = 12500, CTV_TMP = 10;
let ctvCRefs = 1, ctvCMode = 'cte', ctvCGen = 0;
function ctvCQuery(k, mode){
  const body = 'SELECT BrokerId, MONTH(CreatedDate) AS Mon, SUM(Amount) AS Total\n    FROM dbo.Loan\n    GROUP BY BrokerId, MONTH(CreatedDate)';
  const src = mode === 'cte' ? 'm' : '#m';
  let q = k === 1
    ? 'SELECT BrokerId, Mon, Total\nFROM ' + src + '\nORDER BY Total DESC;'
    : 'SELECT cur.BrokerId, cur.Mon, cur.Total - prev.Total AS Change' + (k === 3 ? ', a.AvgTotal' : '') + '\nFROM ' + src + ' cur\nJOIN ' + src + ' prev ON prev.BrokerId = cur.BrokerId AND prev.Mon = cur.Mon - 1' +
      (k === 3 ? '\nJOIN (SELECT Mon, AVG(Total) AS AvgTotal FROM ' + src + ' GROUP BY Mon) a ON a.Mon = cur.Mon' : '') + ';';
  const uses = '   -- ' + src + ' used ' + (k === 1 ? 'once' : k === 2 ? 'twice' : '3 times');
  return mode === 'cte'
    ? 'WITH m AS (\n    ' + body + '\n)\n' + q + uses
    : body.replace(/\n {4}/g, '\n').replace('FROM dbo.Loan', 'INTO #m\nFROM dbo.Loan') + ';   -- runs once\n\n' + q + uses;
}
function ctvCPlan(k, mode){
  const lanes = [];
  if (mode === 'cte'){
    for (let i = 1; i <= k; i++) lanes.push({lab:'Use ' + i + ': scan + SUM dbo.Loan', v:CTV_SCAN, cls:'ctv-hot'});
  } else {
    lanes.push({lab:'Load #m: scan + SUM once', v:CTV_SCAN, cls:'ctv-acc'});
    for (let i = 1; i <= k; i++) lanes.push({lab:'Use ' + i + ': read #m', v:CTV_TMP, cls:'ctv-good'});
  }
  return {lanes, reads:lanes.reduce((a, x) => a + x.v, 0), runs:mode === 'cte' ? k : 1,
    other:mode === 'cte' ? CTV_SCAN + CTV_TMP * k : CTV_SCAN * k};
}
function ctvCVerdict(k, mode, P){
  if (mode === 'cte' && k === 1) return ['good', 'One use, one scan: ' + fmt(P.reads) + ' reads. A #temp table would only add a write step here (' + fmt(P.other) + ' reads). Keep the CTE.'];
  if (mode === 'cte') return ['bad', 'The CTE is pasted in ' + (k === 2 ? 'twice' : k + ' times') + ', so dbo.Loan is usually scanned and summed ' + (k === 2 ? 'twice' : k + ' times') + ': ' + fmt(P.reads) + ' reads for a 1,200-row answer. A #temp table loaded once needs ' + fmt(P.other) + '.'];
  if (k === 1) return ['', fmt(P.reads) + ' reads plus writing 10 pages into tempdb, a little more than the plain CTE (' + fmt(P.other) + '). With one use, the #temp table is just an extra step.'];
  return ['good', 'dbo.Loan is scanned once (12,500 reads). Each use after that reads the 10-page saved result: ' + fmt(P.reads) + ' reads in total, against ' + fmt(P.other) + ' for the CTE. Saved ' + fmt(P.other - P.reads) + ' reads.'];
}
function ctvCStats(P, reads, done){
  $('#ctvCS').innerHTML = ctvCell('Times the SUM ran', P.runs, P.runs > 1 ? 'bad' : 'good') +
    ctvCell('Pages read', fmt(reads), done ? (P.reads > P.other ? 'bad' : 'good') : '') +
    ctvCell(ctvCMode === 'cte' ? 'The #temp way' : 'The CTE way', fmt(P.other) + ' reads');
}
function ctvCRender(animate){
  const k = ctvCRefs, P = ctvCPlan(k, ctvCMode), gen = ++ctvCGen;
  $('#ctvCQ').innerHTML = hl(ctvCQuery(k, ctvCMode));
  const pct = v => Math.max(0.6, v / CTV_SCAN * 100);
  $('#ctvCL').innerHTML = P.lanes.map(x => ctvLane(esc(x.lab), animate ? 0 : pct(x.v), animate ? '…' : fmt(x.v), x.cls)).join('');
  const [vc, vt] = ctvCVerdict(k, ctvCMode, P);
  const fin = () => { ctvCStats(P, P.reads, true); $('#ctvCV').className = 'verdict ' + vc; $('#ctvCV').textContent = vt; };
  if (!animate){ fin(); return; }
  ctvCStats(P, 0, false); $('#ctvCV').className = 'verdict'; $('#ctvCV').textContent = '';
  (async () => {
    let sum = 0;
    const els = $$('#ctvCL .ctv-lane');
    for (let i = 0; i < els.length; i++){
      await wait(150);
      if (gen !== ctvCGen) return;
      $('.ctv-lf', els[i]).style.width = pct(P.lanes[i].v) + '%';
      await wait(550);
      if (gen !== ctvCGen) return;
      sum += P.lanes[i].v;
      $('.ctv-lv', els[i]).textContent = fmt(P.lanes[i].v);
      ctvCStats(P, sum, false);
    }
    if (gen === ctvCGen) fin();
  })();
}
seg($$('#ctvC .seg')[0], v => { ctvCRefs = +v; ctvCRender(false); });
seg($$('#ctvC .seg')[1], v => { ctvCMode = v; ctvCRender(false); });
$('#ctvCGo').addEventListener('click', () => ctvCRender(true));

/* ---------- views: SELECT * and table changes ---------- */
const CTV_BASE = ['LoanId', 'Amount', 'Status'];
const CTV_ROWS = [{LoanId:1001, Amount:250000, Status:'Open', Rate:6.24}, {LoanId:1002, Amount:410000, Status:'Settled', Rate:5.89}];
const CTV_VT = {add:['LoanId', 'Amount', 'Status', 'Rate'], drop:['LoanId', 'Status'], swap:['LoanId', 'Status', 'Rate']};
const CTV_E4502 = ['Msg 4502: View or function \x27dbo.vLoan\x27 has more column names specified than columns defined.', 'Msg 4413: Could not use view or function \x27dbo.vLoan\x27 because of binding errors.'];
const CTV_E207 = ['Msg 207: Invalid column name \x27Amount\x27.', 'Msg 4413: Could not use view or function \x27dbo.vLoan\x27 because of binding errors.'];
const CTV_E5074 = ['ALTER TABLE dbo.Loan DROP COLUMN Amount;', 'Msg 5074: The object \x27vLoan\x27 is dependent on column \x27Amount\x27.', 'Msg 4922: ALTER TABLE DROP COLUMN Amount failed because one or more objects access this column.'];
let ctvVChange = 'add', ctvVRef = 0;
function ctvVPlan(style, change, refreshed){
  const breaking = change !== 'add';
  if (style === 'bound'){
    const table = breaking ? CTV_BASE : CTV_VT.add;
    return {table, saved:CTV_BASE, heads:CTV_BASE, src:CTV_BASE, refused:breaking ? CTV_E5074 : null, c:'good',
      v:breaking ? 'Blocked at deploy time. The ALTER TABLE fails, so the table and the view stay as they were. Whoever changes the table has to change the view first, on purpose.'
                 : 'Allowed and harmless. Schemabinding only blocks changes to columns the view uses, so adding Rate is fine.' + (refreshed ? ' sp_refreshview changes nothing here.' : '')};
  }
  const table = CTV_VT[change];
  if (style === 'named'){
    if (!breaking) return {table, saved:CTV_BASE, heads:CTV_BASE, src:CTV_BASE, c:'good',
      v:'Unaffected. Rate isn’t in the view because nobody listed it. Add it to the view on purpose when a caller needs it.'};
    return {table, saved:CTV_BASE, err:CTV_E207, c:refreshed ? 'bad' : '',
      v:refreshed ? 'sp_refreshview can’t help: it fails with the same error, because the view names a column that no longer exists. Fix the view’s definition.'
                  : 'Loud failure when the view is queried. Better than wrong data, but it shows up when a user runs the report, not when the table was changed.'};
  }
  if (refreshed) return {table, saved:table, heads:table, src:table, c:breaking ? '' : 'good',
    v:breaking ? 'Refreshed: the view works again with the table’s current columns. Any report that read Amount from it now gets a clear error instead.'
               : 'Refreshed: the saved list now matches the table, so Rate appears. Fixed until the next table change, and only if someone remembers to refresh.'};
  if (table.length < CTV_BASE.length) return {table, saved:CTV_BASE, err:CTV_E4502, c:'bad',
    v:'Broken. The view saved 3 columns but the table now has 2, so every query on the view fails until someone refreshes or fixes it.'};
  const src = table.slice(0, CTV_BASE.length), wrong = src.some((x, i) => x !== CTV_BASE[i]);
  return {table, saved:CTV_BASE, heads:CTV_BASE, src, c:wrong ? 'bad' : '',
    v:wrong ? 'Silently wrong, the worst case. There are still 3 columns, so no error. Columns are matched by position, so the "Amount" heading now shows Status values and "Status" shows Rate. Reports keep running with nonsense in them.'
            : 'Stale. Rate is in the table but not in the view: it still serves the 3 columns it saved on creation day. Run sp_refreshview (or ALTER VIEW) to pick it up.'};
}
function ctvVVal(r, c){ const v = r[c]; return typeof v === 'number' && c === 'Amount' ? fmt(v) : String(v); }
function ctvVRender(){
  const style = $('#ctvVS').value, P = ctvVPlan(style, ctvVChange, ctvVRef);
  const chip = (t, cls) => '<span class="ctv-chip' + (cls ? ' ' + cls : '') + '">' + esc(t) + '</span>';
  const gone = CTV_BASE.filter(c => !P.table.includes(c));
  $('#ctvVT').innerHTML = P.table.map(c => chip(c, CTV_BASE.includes(c) ? '' : 'ctv-new')).join('') + gone.map(c => chip(c, 'ctv-gone')).join('');
  $('#ctvVC').innerHTML = P.saved.map((c, i) => chip(c, !P.table.includes(c) ? 'ctv-gone' : P.src && P.src[i] !== c ? 'ctv-off' : '')).join('');
  const box = (lines, cls) => '<div class="ctv-err ' + cls + '">' + lines.map(l => '<span>' + esc(l) + '</span>').join('') + '</div>';
  let h = '';
  if (P.refused) h += box(P.refused, 'ctv-refused');
  if (P.err) h += box(P.err, '');
  else {
    h += '<div class="tbl-wrap"><table class="grid ctv-vt"><thead><tr>' + P.heads.map(c => '<th>' + esc(c) + '</th>').join('') + '</tr></thead><tbody>' +
      CTV_ROWS.map(r => '<tr>' + P.src.map((c, i) => '<td' + (c !== P.heads[i] ? ' class="ctv-wrong"' : '') + '>' + esc(ctvVVal(r, c)) + '</td>').join('') + '</tr>').join('') + '</tbody></table></div>';
  }
  $('#ctvVR').innerHTML = h;
  $('#ctvVV').className = 'verdict ' + P.c; $('#ctvVV').textContent = P.v;
}
$('#ctvVS').addEventListener('change', ctvVRender);
seg($$('#ctvV .seg')[0], v => { ctvVChange = v; ctvVRender(); });
seg($$('#ctvV .seg')[1], v => { ctvVRef = +v; ctvVRender(); });

/* ---------- functions: estimate vs actual ---------- */
const CTV_FE = {inline:{10:12, 10000:9400, 1000000:1020000}, m110:1, m130:100};
const CTV_BORROWER = 5000;
let ctvFRows = 10;
function ctvFPlan(t, n){
  const est = t === 'inline' ? CTV_FE.inline[n] : t === 'm140' ? n : CTV_FE[t];
  const nl = est * 3 < CTV_BORROWER, reads = nl ? n * 3 : CTV_BORROWER, best = Math.min(n * 3, CTV_BORROWER);
  return {t, n, est, nl, join:nl ? 'Nested Loops' : 'Hash Match', reads, best, right:reads === best};
}
function ctvFVerdict(P){
  if (P.t === 'inline') return ['good', 'The inline function is expanded like a view, so the optimiser estimates from real statistics (' + fmt(P.est) + ' rows) and picks ' + P.join + ': ' + fmt(P.reads) + ' reads of dbo.Borrower.'];
  if (P.t === 'm140') return ['good', 'Interleaved execution (SQL Server 2017+, compat 140+) runs the function first, then plans the join with the real ' + fmt(P.n) + ' rows: ' + P.join + ', ' + fmt(P.reads) + ' reads. The table variable is still filled first, and this only applies in read-only queries.'];
  if (P.right) return ['', 'The fixed guess of ' + fmt(P.est) + (P.est === 1 ? ' row' : ' rows') + ' is wrong, but harmless at this size: Nested Loops is the right join for ' + fmt(P.n) + ' rows anyway. The function still writes its rows into a table variable first.'];
  return ['bad', 'Guessed ' + fmt(P.est) + ', got ' + fmt(P.n) + '. Planned for a handful of rows, it looks borrowers up one at a time: ' + fmt(P.reads) + ' reads instead of 5,000 with a Hash Match, ' + fmt(P.reads / CTV_BORROWER) + '× the work. Memory for sorts and hashes is sized from the same bad guess.'];
}
function ctvFRender(){
  const P = ctvFPlan($('#ctvFT').value, ctvFRows), inl = P.t === 'inline';
  const lg = v => Math.max(0.6, Math.log10(v + 1) / Math.log10(1e6 + 1) * 100);
  const close = P.est / P.n >= 0.5 && P.est / P.n <= 2;
  $('#ctvFB').innerHTML = ctvLane('Estimated rows', lg(P.est), fmt(P.est), close ? 'ctv-good' : 'ctv-hot') + ctvLane('Actual rows', lg(P.n), fmt(P.n), 'ctv-acc');
  $('#ctvFC').innerHTML = [
    ['Function', inl ? 'Expanded into the query' : 'Fills a table variable', inl ? 'planned with dbo.Loan statistics' : fmt(P.n) + ' rows written first', inl ? 'ok' : ''],
    ['Join chosen', P.join, 'planned for ' + fmt(P.est) + (P.est === 1 ? ' row' : ' rows'), P.right ? 'ok' : 'no'],
    ['dbo.Borrower', fmt(P.reads) + ' page reads', P.nl ? fmt(P.n) + ' lookups × 3 pages' : 'one full read of 5,000 pages', P.right ? 'ok' : 'no']].map(fcard).join('');
  $('#ctvFS').innerHTML = ctvCell('Estimated rows', fmt(P.est), close ? 'good' : 'hot') + ctvCell('Actual rows', fmt(P.n)) + ctvCell('Join', P.join, P.right ? 'good' : 'bad') + ctvCell('Borrower reads', fmt(P.reads), P.right ? 'good' : 'bad');
  const [c, v] = ctvFVerdict(P);
  $('#ctvFV').className = 'verdict ' + c; $('#ctvFV').textContent = v;
}
$('#ctvFT').addEventListener('change', ctvFRender);
seg($('#ctvF .seg'), v => { ctvFRows = +v; ctvFRender(); });

ctvCRender(false); ctvVRender(); ctvFRender();


/* ---------- dates: shared ---------- */
const dtmCell = (k, v, c) => '<div><div class="k">' + k + '</div><div class="v"' + (c ? ' style="color:var(--' + c + ')"' : '') + '>' + v + '</div></div>';
const dtmP2 = n => String(n).padStart(2, '0');
const DTM_MON = ['Jan','Feb','Mar','Apr','May','Jun','Jul','Aug','Sep','Oct','Nov','Dec'];
const DTM_DOW = ['Sun','Mon','Tue','Wed','Thu','Fri','Sat'];
const dtmUtc = (y, m, d, h) => Date.UTC(y, m - 1, d, h || 0);
const dtmDim = (y, m) => new Date(Date.UTC(y, m, 0)).getUTCDate();
const dtmShort = a => a[2] + ' ' + DTM_MON[a[1] - 1] + ' ' + a[0];

/* ---------- dates: literals ---------- */
// a, b = the two small numbers in the order written; m, d = what the writer meant
const DTM_LITS = [
  {s:'20260304', k:'iso', a:3, b:4, m:3, d:4},
  {s:'2026-03-04', k:'ydash', a:3, b:4, m:3, d:4},
  {s:'2026-03-04T09:30:00', k:'iso', a:3, b:4, m:3, d:4, t:'09:30:00'},
  {s:'04/03/2026', k:'num', a:4, b:3, m:3, d:4},
  {s:'2026-03-13', k:'ydash', a:3, b:13, m:3, d:13},
  {s:'13/03/2026', k:'num', a:13, b:3, m:3, d:13}];
const DTM_TYPES = ['DATE', 'DATETIME', 'DATETIME2'];
let dtmLType = 'DATETIME', dtmLLang = 'dmy';
function dtmRead(L, type, lang){
  let m, d, how;
  if (L.k === 'iso'){ m = L.a; d = L.b; how = 'ISO: year, month, day'; }
  else if (L.k === 'ydash'){
    if (type === 'DATETIME' && lang === 'dmy'){ m = L.b; d = L.a; how = 'year, DAY, month'; }
    else { m = L.a; d = L.b; how = type === 'DATETIME' ? 'year, month, day (mdy)' : type + ': always ISO'; }
  }
  else if (lang === 'mdy'){ m = L.a; d = L.b; how = 'month first (mdy)'; }
  else { m = L.b; d = L.a; how = 'day first (dmy)'; }
  const err = m < 1 || m > 12 || d < 1 || d > dtmDim(2026, m);
  return {m, d, how, err, ok:!err && m === L.m && d === L.d};
}
function dtmStore(type, r, t){
  if (r.err) return 'Conversion error';
  const day = '2026-' + dtmP2(r.m) + '-' + dtmP2(r.d), tm = t || '00:00:00';
  return type === 'DATE' ? day : type === 'DATETIME' ? day + ' ' + tm + '.000' : day + ' ' + tm + '.0000000';
}
const dtmSafe = L => DTM_TYPES.every(ty => ['mdy','dmy'].every(lg => dtmRead(L, ty, lg).ok));
function dtmLRender(){
  const i = +$('#dtmLS').value, L = DTM_LITS[i], r = dtmRead(L, dtmLType, dtmLLang), stored = dtmStore(dtmLType, r, L.t);
  const lang = dtmLLang === 'dmy' ? 'British' : 'us_english';
  $('#dtmLQ').innerHTML = hl('SET LANGUAGE ' + lang + ';   -- DATEFORMAT ' + dtmLLang + '\nSELECT CAST(\x27' + L.s + '\x27 AS ' + dtmLType + ');   -- ' + stored);
  const meant = L.d + ' ' + DTM_MON[L.m - 1] + ' 2026' + (L.t ? ' ' + L.t.slice(0, 5) : '');
  $('#dtmLB').innerHTML = dtmCell('Read as', esc(r.how), r.ok ? '' : 'bad') + dtmCell('Stored', esc(stored), r.ok ? 'good' : 'bad') + dtmCell('You meant', meant);
  let h = '<thead><tr><th>Literal (' + lang + ')</th>' + DTM_TYPES.map(t => '<th>' + t + '</th>').join('') + '</tr></thead><tbody>';
  DTM_LITS.forEach((x, j) => {
    h += '<tr' + (j === i ? ' class="dtm-row"' : '') + '><td>' + esc('\x27' + x.s + '\x27') + '</td>' + DTM_TYPES.map(ty => {
      const q = dtmRead(x, ty, dtmLLang), txt = q.err ? 'error' : q.d + ' ' + DTM_MON[q.m - 1];
      return '<td class="' + (q.ok ? 'dtm-ok' : 'dtm-bad') + (j === i && ty === dtmLType ? ' dtm-sel' : '') + '">' + txt + '</td>';
    }).join('') + '</tr>';
  });
  $('#dtmLM').innerHTML = h + '</tbody>';
  let v, c;
  if (r.err){ c = 'bad'; v = 'Conversion error: SQL Server read month ' + r.m + ', and there are only 12. At least this one fails loudly, so you find out today and not at month end.'; }
  else if (!r.ok){ c = 'bad'; v = 'Wrong date, and no error. SQL Server stored ' + r.d + ' ' + DTM_MON[r.m - 1] + ' instead of ' + L.d + ' ' + DTM_MON[L.m - 1] + '. A repayment due in March now shows as due in ' + DTM_MON[r.m - 1] + ', and nothing warns anyone.'; }
  else if (dtmSafe(L)){ c = 'good'; v = 'Safe. ' + (L.t ? 'The T between date and time makes this ISO 8601, which' : 'Eight digits with no separators') + ' means the same date under every language, DATEFORMAT and date type.'; }
  else { c = ''; v = 'Right this time, but only by luck. Change the language' + (L.k === 'ydash' ? ' or the column type' : '') + ' and the same text gives a different date or an error. Look down the table for the red cells.'; }
  $('#dtmLV').className = 'verdict ' + c; $('#dtmLV').textContent = v;
}
$('#dtmLS').addEventListener('change', dtmLRender);
seg($('#dtmLT'), v => { dtmLType = v; dtmLRender(); });
seg($('#dtmLG'), v => { dtmLLang = v; dtmLRender(); });

/* ---------- dates: DATEDIFF boundaries ---------- */
const DTM_PAIRS = [
  {a:[2025,12,31], b:[2026,1,1]},
  {a:[2026,1,31], b:[2026,2,1]},
  {a:[2026,3,7], b:[2026,3,8]},
  {a:[2008,9,15], b:[2026,3,1], age:true},
  {a:[2026,1,1], b:[2026,12,31]}];
const DTM_UN = {YEAR:'year', MONTH:'month', WEEK:'week', DAY:'day'};
let dtmDUnit = 'YEAR', dtmDGen = 0;
const dtmDays = (a, b) => Math.round((dtmUtc(...b) - dtmUtc(...a)) / 864e5);
function dtmBounds(a, b, u){
  const out = [];
  if (u === 'YEAR') for (let y = a[0] + 1; y <= b[0]; y++) out.push([y, 1, 1]);
  else if (u === 'MONTH'){
    let y = a[0], m = a[1];
    for (;;){ m++; if (m > 12){ m = 1; y++; } if (y > b[0] || (y === b[0] && m > b[1])) break; out.push([y, m, 1]); }
  }
  else {
    for (let t = dtmUtc(...a) + 864e5, end = dtmUtc(...b); t <= end; t += 864e5){
      const x = new Date(t);
      if (u === 'DAY' || x.getUTCDay() === 0) out.push([x.getUTCFullYear(), x.getUTCMonth() + 1, x.getUTCDate()]);
    }
  }
  return out;
}
function dtmWhole(a, b, u){
  if (u === 'YEAR') return b[0] - a[0] - (b[1] < a[1] || (b[1] === a[1] && b[2] < a[2]) ? 1 : 0);
  if (u === 'MONTH') return (b[0] - a[0]) * 12 + b[1] - a[1] - (b[2] < a[2] ? 1 : 0);
  if (u === 'WEEK') return Math.floor(dtmDays(a, b) / 7);
  return dtmDays(a, b);
}
const dtmPl = (n, u) => fmt(n) + ' ' + DTM_UN[u] + (n === 1 ? '' : 's');
function dtmDRender(shown){
  const P = DTM_PAIRS[+$('#dtmDP').value], B = dtmBounds(P.a, P.b, dtmDUnit), n = B.length, whole = dtmWhole(P.a, P.b, dtmDUnit);
  const iso = x => '\x27' + x[0] + dtmP2(x[1]) + dtmP2(x[2]) + '\x27';
  $('#dtmDQ').innerHTML = hl('SELECT DATEDIFF(' + dtmDUnit + ', ' + iso(P.a) + ', ' + iso(P.b) + ');   -- ' + n);
  const t0 = dtmUtc(...P.a), span = dtmUtc(...P.b) - t0, pos = x => 4 + (dtmUtc(...x) - t0) / span * 92;
  const vis = shown === undefined ? n : shown;
  let h = '<div class="dtm-line"></div><i class="dtm-end" style="left:4%"></i><i class="dtm-end" style="left:96%"></i>';
  if (n > 300) h += '<div class="dtm-band" style="left:' + pos(B[0]).toFixed(2) + '%;width:' + (96 - pos(B[0])).toFixed(2) + '%;opacity:' + (vis ? 0.75 : 0) + '"></div>';
  else h += B.map((x, j) => { const p = pos(x); return '<i class="dtm-tick' + (j < vis ? '' : ' dtm-hide') + '" style="left:' + p.toFixed(2) + '%">' + (n <= 3 ? '<b class="' + (p > 70 ? 'dtm-r' : p < 30 ? 'dtm-l' : '') + '">' + dtmShort(x) + '</b>' : '') + '</i>'; }).join('');
  h += '<div class="dtm-tl"><span>' + dtmShort(P.a) + '</span><span>' + dtmShort(P.b) + '</span></div>';
  $('#dtmDT').innerHTML = h;
  const same = n === whole;
  $('#dtmDS').innerHTML = dtmCell('DATEDIFF says', fmt(Math.min(vis, n)), same ? 'good' : 'bad') + dtmCell('Whole ' + DTM_UN[dtmDUnit] + 's passed', fmt(whole), 'good') + dtmCell('Days apart', fmt(dtmDays(P.a, P.b)));
  let v;
  const bnd = k => fmt(k) + ' ' + {YEAR:k === 1 ? 'year boundary (a 1 January)' : 'year boundaries (each a 1 January)', MONTH:k === 1 ? 'month boundary (a 1st)' : 'month boundaries (each a 1st)', WEEK:k === 1 ? 'Sunday' : 'Sundays', DAY:k === 1 ? 'midnight' : 'midnights'}[dtmDUnit];
  if (same && dtmDUnit === 'DAY') v = 'They agree: ' + dtmPl(n, dtmDUnit) + '. On plain dates DAY always agrees, because every day is exactly one midnight.';
  else if (same && n === 0) v = 'They agree: 0. No boundary was crossed and no full ' + DTM_UN[dtmDUnit] + ' passed, but that’s luck, not a rule.';
  else if (same) v = 'They agree: ' + dtmPl(n, dtmDUnit) + '. Each boundary crossed happens to be a full ' + DTM_UN[dtmDUnit] + ' here, but that’s luck, not a rule.';
  else v = 'DATEDIFF says ' + fmt(n) + ', but only ' + dtmPl(whole, dtmDUnit) + ' really passed. It counted ' + bnd(n) + ' crossed.' + (P.age && dtmDUnit === 'YEAR' ? ' An "18 or over" check on DATEDIFF(YEAR) would approve this 17-year-old borrower.' : '');
  $('#dtmDV').className = 'verdict ' + (same ? 'good' : 'bad'); $('#dtmDV').textContent = v;
}
async function dtmDCount(){
  const g = ++dtmDGen, n = dtmBounds(DTM_PAIRS[+$('#dtmDP').value].a, DTM_PAIRS[+$('#dtmDP').value].b, dtmDUnit).length;
  const step = Math.max(1, Math.ceil(n / 30));
  dtmDRender(0); await wait(300); if (g !== dtmDGen) return;
  for (let k = step; k < n + step; k += step){ dtmDRender(Math.min(k, n)); await wait(n <= 3 ? 500 : 70); if (g !== dtmDGen) return; }
  dtmDRender();
}
$('#dtmDP').addEventListener('change', () => { dtmDGen++; dtmDRender(); });
seg($('#dtmDU'), v => { dtmDUnit = v; dtmDGen++; dtmDRender(); });
$('#dtmDGo').addEventListener('click', dtmDCount);

/* ---------- dates: time zones ---------- */
const DTM_Z = {apr:dtmUtc(2026, 4, 4, 10), oct:dtmUtc(2026, 10, 3, 10)};
// Sydney 2026: AEDT (+11) until 4 Apr 16:00 UTC, AEST (+10) until 3 Oct 16:00 UTC, then AEDT again
const dtmSydOff = t => t >= dtmUtc(2026, 4, 4, 16) && t < dtmUtc(2026, 10, 3, 16) ? 10 : 11;
let dtmZWin = 'apr', dtmZGen = 0;
function dtmWall(t, off){ const x = new Date(t + off * 36e5); return DTM_DOW[x.getUTCDay()] + ' ' + x.getUTCDate() + ' ' + DTM_MON[x.getUTCMonth()] + ' ' + dtmP2(x.getUTCHours()) + ':' + dtmP2(x.getUTCMinutes()); }
const dtmHour = (t, off) => new Date(t + off * 36e5).getUTCHours();
const dtmOffS = o => '+' + dtmP2(o) + ':00';
function dtmZHours(){
  const base = DTM_Z[dtmZWin], hrs = [];
  for (let i = 0; i < 24; i++){ const t = base + i * 36e5; const o = dtmSydOff(t); hrs.push({t, off:o, h:dtmHour(t, o), key:Math.floor((t + o * 36e5) / 36e5)}); }
  hrs.forEach((x, i) => { x.rep = hrs.some((y, j) => j !== i && y.key === x.key); x.gapBefore = i > 0 && (x.h - hrs[i - 1].h + 24) % 24 === 2; });
  return hrs;
}
function dtmZRender(){
  const i = +$('#dtmZR').value, hrs = dtmZHours(), cur = hrs[i], t = cur.t, off = cur.off;
  $('#dtmZN').textContent = dtmWall(t, 0);
  $('#dtmZC').innerHTML = hrs.map((x, j) => (x.gapBefore ? '<span class="dtm-gap">' + dtmP2(hrs[j - 1].h + 1) + ':00 skipped</span>' : '') + '<span class="' + [x.rep ? 'dtm-rep' : '', j === i ? 'dtm-cur' : ''].join(' ').trim() + '">' + (x.h === 0 ? 'Sun ' : '') + dtmP2(x.h) + ':00</span>').join('');
  const naiveWrong = off !== 10;
  const row = (a, b, c, cls) => '<tr' + (cls ? ' class="' + cls + '"' : '') + '><td>' + a + '</td><td>' + b + '</td><td>' + c + '</td></tr>';
  $('#dtmZT').innerHTML = '<thead><tr><th>Shown as</th><th>Wall clock</th><th>Offset</th></tr></thead><tbody>' +
    row('CreatedUtc (stored)', dtmWall(t, 0), '+00:00') +
    row('Sydney (AUS Eastern)', dtmWall(t, off), dtmOffS(off) + (off === 11 ? ' AEDT' : ' AEST')) +
    row('Brisbane (E. Australia)', dtmWall(t, 10), '+10:00 all year') +
    row('Perth (W. Australia)', dtmWall(t, 8), '+08:00 all year') +
    row('DATEADD(HOUR, 10, CreatedUtc)', dtmWall(t, 10), naiveWrong ? 'wrong for Sydney' : 'right, today', naiveWrong ? 'dtm-wrong' : '') + '</tbody>';
  $('#dtmZS').innerHTML = dtmCell('Sydney offset', dtmOffS(off), off === 11 ? 'hot' : '') + dtmCell('Sydney wall clock', dtmP2(cur.h) + ':00', cur.rep ? 'hot' : '') + dtmCell('Add-10-hours error', naiveWrong ? '1 hour' : 'none', naiveWrong ? 'bad' : 'good');
  let v = naiveWrong ? 'Daylight saving is on in Sydney (UTC+11), so the add-10-hours shortcut shows ' + dtmP2(dtmHour(t, 10)) + ':00 instead of ' + dtmP2(cur.h) + ':00. Brisbane really is +10; Sydney isn’t, for half the year.' : 'Sydney is on standard time (UTC+10), so the add-10-hours shortcut happens to be right tonight. It will be an hour out again ' + (dtmZWin === 'oct' ? 'from tonight’s change.' : 'from October.');
  if (cur.rep) v += ' Careful: Sydney’s ' + dtmP2(cur.h) + ':00 happens twice tonight, once at +11 and once at +10. A local time alone can’t say which loan came first; the UTC value can.';
  else if (hrs.some(x => x.gapBefore)) v += ' Tonight Sydney jumps from 01:59 to 03:00, so a local time of 02:30 never exists. UTC has no gap.';
  $('#dtmZV').className = 'verdict ' + (naiveWrong ? 'bad' : ''); $('#dtmZV').textContent = v;
}
async function dtmZPlay(){
  const g = ++dtmZGen;
  for (let i = 0; i < 24; i++){ $('#dtmZR').value = i; dtmZRender(); await wait(450); if (g !== dtmZGen) return; }
}
seg($('#dtmZW'), v => { dtmZWin = v; dtmZGen++; dtmZRender(); });
$('#dtmZR').addEventListener('input', () => { dtmZGen++; dtmZRender(); });
$('#dtmZGo').addEventListener('click', dtmZPlay);

dtmLRender(); dtmDRender(); dtmZRender();


/* ---------- data fixes: shared ---------- */
const sfxCell = (k, v, c) => '<div><div class="k">' + k + '</div><div class="v"' + (c ? ' style="color:var(--' + c + ')"' : '') + '>' + v + '</div></div>';
const sfxPill = (t, c) => '<span class="pill' + (c ? ' ' + c : '') + '">' + esc(t) + '</span>';

/* ---------- data fixes: what F5 runs ---------- */
const SFX_HL = [
  'SET XACT_ABORT ON;',
  'BEGIN TRAN;',
  'UPDATE dbo.Loan SET BrokerId = 17',
  "WHERE BrokerId = 9 AND Status = 'Open';",
  "IF @@ROWCOUNT <> 212 BEGIN ROLLBACK; THROW 50001, 'Wrong count', 1; END;",
  'COMMIT;'];
const SFX_HSEL = {all:[0, 5], l3:[2, 2], l23:[1, 2], l24:[1, 3]};
const SFX_HTOTAL = 48000, SFX_HWANT = 212;
let sfxHMode = 'all', sfxHGen = 0;
function sfxHPlan(mode){
  const r = SFX_HSEL[mode], st = {}, out = [];
  let tran = 'none', rows = 0;
  for (let i = r[0]; i <= r[1]; i++){
    st[i] = 'ok';
    if (i === 1) tran = 'open';
    else if (i === 2){ rows = r[1] >= 3 ? SFX_HWANT : SFX_HTOTAL; out.push({t:'(' + rows + ' rows affected)'}); }
    else if (i === 4 && rows !== SFX_HWANT){ st[i] = 'err'; out.push({t:'Msg 50001: Wrong count', e:true}); tran = 'rolled'; rows = 0; break; }
    else if (i === 5){ tran = 'committed'; }
  }
  if (tran === 'none' && rows) tran = 'auto';
  return {r, st, out, tran, rows};
}
const SFX_HTRAN = {none:['none', ''], auto:['none (autocommit)', 'bad'], open:['OPEN, @@TRANCOUNT = 1', 'hot'], committed:['committed', 'good'], rolled:['rolled back', 'good']};
function sfxHVerdict(p){
  if (p.tran === 'committed') return {c:'good', t:'Everything ran: the change, the guard (212 = 212) and the COMMIT. Exactly the 212 open loans of broker 9 moved to broker 17.'};
  if (p.tran === 'auto') return {c:'bad', t:'All 48,000 loans now belong to broker 17. With no BEGIN TRAN, SQL Server saved the change the moment it finished. Typing ROLLBACK now only gets error 3903 (no matching BEGIN TRANSACTION). It’s time to restore a copy from backup.'};
  if (p.rows === SFX_HTOTAL) return {c:'', t:'Close call. 48,000 rows changed, but inside an open transaction, so ROLLBACK still undoes it all. Do it now: that many row locks is far past the ~5,000-lock escalation point, so the whole table is probably locked and everyone else is waiting.'};
  return {c:'', t:'Right rows, but the guard and the COMMIT never ran. The 212 changed loans stay locked until you COMMIT or ROLLBACK, and if you close the tab SSMS asks whether to commit.'};
}
function sfxHPaint(mode, st, out, fin){
  const r = SFX_HSEL[mode], shade = mode !== 'all';
  $('#sfxHE').innerHTML = SFX_HL.map((s, i) => {
    const inSel = i >= r[0] && i <= r[1], k = st[i] || (fin && !inSel ? 'off' : '');
    const pill = k === 'ok' ? sfxPill('ran', 'good') : k === 'err' ? sfxPill('THROW', 'bad') : k === 'run' ? sfxPill('running') : k === 'off' ? sfxPill('not run', 'mute') : '';
    return '<div class="sfx-ln' + (shade && inSel ? ' sfx-sel' : '') + (k ? ' sfx-' + k : '') + '"><span class="sfx-no">' + (i + 1) + '</span><code>' + hl(s) + '</code>' + pill + '</div>';
  }).join('');
  $('#sfxHO').innerHTML = '<b>Messages</b>' + (out.length ? out.map(o => '<span' + (o.e ? ' class="sfx-e"' : '') + '>' + esc(o.t) + '</span>').join('') : '<span class="sfx-dim">Press F5 to run.</span>');
}
function sfxHFinal(){
  const p = sfxHPlan(sfxHMode), tr = SFX_HTRAN[p.tran], v = sfxHVerdict(p);
  sfxHPaint(sfxHMode, p.st, p.out, true);
  $('#sfxHS').innerHTML = sfxCell('Lines run', p.r[0] === p.r[1] ? String(p.r[0] + 1) : (p.r[0] + 1) + '–' + (p.r[1] + 1)) +
    sfxCell('Rows changed', fmt(p.rows), p.rows === SFX_HTOTAL ? 'bad' : '') +
    sfxCell('Transaction', tr[0], tr[1]) +
    sfxCell('Saved for good?', p.tran === 'committed' ? 'yes, as planned' : p.tran === 'auto' ? 'yes, instantly' : p.tran === 'open' ? 'not yet' : 'no', p.tran === 'auto' ? 'bad' : p.tran === 'open' ? 'hot' : 'good');
  $('#sfxHV').className = 'verdict ' + v.c; $('#sfxHV').textContent = v.t;
}
seg($('#sfxH .seg'), v => { sfxHMode = v; sfxHGen++; sfxHFinal(); });
$('#sfxHGo').addEventListener('click', async () => {
  const g = ++sfxHGen, p = sfxHPlan(sfxHMode), st = {}, out = [];
  $('#sfxHS').innerHTML = ''; $('#sfxHV').textContent = '';
  for (let i = p.r[0]; i <= p.r[1]; i++){
    if (!p.st[i]) break;
    st[i] = 'run'; sfxHPaint(sfxHMode, st, out, false);
    await wait(500); if (g !== sfxHGen) return;
    st[i] = p.st[i];
    if (i === 2) out.push(p.out[0]);
    if (p.st[i] === 'err') out.push(p.out[p.out.length - 1]);
  }
  sfxHFinal();
});
sfxHFinal();

/* ---------- data fixes: row-count guard ---------- */
const SFX_GWHERE = "WHERE l.BrokerId = 9 AND l.Status = 'Open';";
const SFX_G = {
  ok:{n:212, w:SFX_GWHERE},
  new:{n:213, w:SFX_GWHERE},
  typo:{n:640, w:'WHERE l.BrokerId = 9;'},
  print:{n:212, w:SFX_GWHERE, pr:true}};
const SFX_GEXP = 212;
let sfxGGuard = 'on', sfxGGen = 0;
function sfxGPlan(k, guard){
  const s = SFX_G[k], on = guard === 'on', saw = s.pr ? 0 : s.n, pass = !on || saw === SFX_GEXP;
  const L = [{src:'SELECT ... ' + SFX_GWHERE + '   -- earlier', pill:[SFX_GEXP + ' rows', '']},
    {src:'BEGIN TRAN;', pill:['ok', 'good']},
    {src:'UPDATE l SET l.BrokerId = 17 OUTPUT deleted.LoanId, deleted.BrokerId INTO dbo.Fix_T1234_Backup ... ' + s.w, pill:[fmt(s.n) + ' rows', s.n === SFX_GEXP ? 'good' : 'hot']}];
  if (s.pr) L.push({src:"PRINT 'Broker 9 loans moved';", pill:['ok', 'good']});
  if (on){
    L.push({src:'SET @Actual = @@ROWCOUNT;', pill:['@Actual = ' + saw, saw === SFX_GEXP ? 'good' : 'hot']});
    L.push(pass ? {src:'IF @Actual <> @Expected ...', pill:['passed', 'good']}
      : {src:'IF @Actual <> @Expected BEGIN ROLLBACK; THROW ... END;', pill:['ROLLBACK', 'bad'], err:true, m:'Msg 50001: Row count does not match. Nothing was changed.'});
  }
  L.push(pass ? {src:'COMMIT;', pill:['ok', 'good']} : {src:'COMMIT;', pill:['not run', 'mute'], skip:true});
  return {L, on, saw, pass, n:s.n, k};
}
const SFX_GV = {
  on:{ok:['good', 'Counts match (212 = 212), so it commits. 212 loans moved, and their 212 old broker ids sit in the backup table in case anyone needs them back.'],
    new:['good', 'Stopped. 213 ≠ 212: a loan matched that wasn’t there when you looked. Everything rolled back, backup rows included. Look at the new loan, then rerun with @Expected = 213 if it really belongs.'],
    typo:['good', 'Caught. Without the Status filter the UPDATE hit 640 loans, closed ones too. The guard saw 640 ≠ 212 and rolled back, so nothing changed.'],
    print:['', 'A false alarm, but a safe one. The UPDATE changed the right 212 rows, but PRINT reset @@ROWCOUNT to 0 before it was saved, so the guard saw 0 and rolled back. Capture @@ROWCOUNT on the very next line.']},
  off:{ok:['', 'Committed 212 rows. Right this time, but only because nothing went wrong. Nothing would have stopped it if something had.'],
    new:['bad', 'Committed 213 rows, including a loan you never looked at. Maybe it should have moved, maybe not. Nobody will know until a broker complains.'],
    typo:['bad', 'Committed 640 rows: 428 closed loans moved to broker 17 as well. The backup table holds their old values, so you can put them back, but only because you saved them.'],
    print:['', 'Committed 212 rows. Fine, but nothing was checked: with the Status filter missing it would have committed 640 just as happily.']}};
function sfxGPaint(p, upto){
  $('#sfxGL').innerHTML = p.L.map((s, i) => {
    const done = upto === undefined || i < upto, cur = upto === i;
    const cls = cur ? 'run' : !done ? '' : s.err ? 'err' : s.skip ? 'skip' : 'ok';
    const pill = cur ? sfxPill('running') : done ? sfxPill(s.pill[0], s.pill[1]) : '';
    return '<div class="stmt ' + cls + '"><span class="src">' + hl(s.src) + '</span>' + pill + (done && s.m ? '<div class="sfx-m">' + esc(s.m) + '</div>' : '') + '</div>';
  }).join('');
}
function sfxGFinal(){
  const p = sfxGPlan($('#sfxGS').value, sfxGGuard), v = SFX_GV[sfxGGuard][p.k], kept = p.pass ? p.n : 0;
  sfxGPaint(p);
  $('#sfxGT').innerHTML = sfxCell('Guard saw', p.on ? fmt(p.saw) : 'no guard', !p.on ? 'muted' : p.saw === SFX_GEXP ? 'good' : 'hot') +
    sfxCell('Outcome', p.pass ? 'COMMIT' : 'ROLLBACK', p.pass ? (p.n === SFX_GEXP ? 'good' : 'bad') : 'good') +
    sfxCell('Loans changed', fmt(kept), kept && kept !== SFX_GEXP ? 'bad' : '') +
    sfxCell('Backup rows', fmt(kept));
  $('#sfxGV').className = 'verdict ' + v[0]; $('#sfxGV').textContent = v[1];
}
seg($('#sfxG .seg'), v => { sfxGGuard = v; sfxGGen++; sfxGFinal(); });
$('#sfxGS').addEventListener('change', () => { sfxGGen++; sfxGFinal(); });
$('#sfxGGo').addEventListener('click', async () => {
  const g = ++sfxGGen, p = sfxGPlan($('#sfxGS').value, sfxGGuard);
  $('#sfxGT').innerHTML = ''; $('#sfxGV').textContent = '';
  for (let i = 0; i < p.L.length; i++){ sfxGPaint(p, i); await wait(p.L[i].skip ? 200 : 550); if (g !== sfxGGen) return; }
  sfxGFinal();
});
sfxGFinal();

/* ---------- data fixes: UPDATE ... FROM with duplicate matches ---------- */
const SFX_JL = [{id:5521, r:6.49}, {id:5522, r:6.79}, {id:5523, r:7.05}];
const SFX_JI = [{id:5521, r:5.89, t:'09:02'}, {id:5521, r:6.19, t:'09:15'}, {id:5522, r:6.29, t:'09:04'}, {id:5523, r:6.55, t:'09:05'}];
let sfxJMode = 'raw', sfxJGen = 0, sfxJHist = [];
function sfxJRun(mode, coin){
  if (mode === 'merge') return {win:-1, rows:0, err:true, rate:SFX_JL[0].r};
  const win = mode === 'dedup' ? 1 : (coin < 0.5 ? 0 : 1);
  return {win, rows:SFX_JL.length, err:false, rate:SFX_JI[win].r};
}
function sfxJPaint(res, scan){
  const dd = sfxJMode === 'dedup';
  $('#sfxJI').innerHTML = '<thead><tr><th colspan="' + (dd ? 4 : 3) + '">dbo.RateImport</th></tr><tr><th class="num">LoanId</th><th class="num">NewRate</th><th>ImportedAt</th>' + (dd ? '<th class="num">rn</th>' : '') + '</tr></thead><tbody>' +
    SFX_JI.map((x, i) => {
      const dup = x.id === 5521, c = [];
      if (scan === i) c.push('is-cur');
      else if (res && dup && !res.err) c.push(i === res.win ? 'sfx-win' : 'sfx-lose');
      else if (dup) c.push('sfx-dup');
      const rn = i === 0 ? 2 : 1;
      return '<tr class="' + c.join(' ') + '"><td class="num">' + x.id + '</td><td class="num">' + x.r.toFixed(2) + '</td><td>' + x.t + '</td>' + (dd ? '<td class="num">' + rn + '</td>' : '') + '</tr>';
    }).join('') + '</tbody>';
  $('#sfxJL').innerHTML = '<thead><tr><th colspan="3">dbo.Loan</th></tr><tr><th class="num">LoanId</th><th class="num">Rate before</th><th class="num">Rate after</th></tr></thead><tbody>' +
    SFX_JL.map((l, i) => {
      let after = '–';
      if (res) after = res.err ? l.r.toFixed(2) : (i === 0 ? res.rate : SFX_JI[i + 1].r).toFixed(2);
      return '<tr' + (res && i === 0 && !res.err ? ' class="' + (res.win === 1 ? 'sfx-win' : 'sfx-bad') + '"' : '') + '><td class="num">' + l.id + '</td><td class="num">' + l.r.toFixed(2) + '</td><td class="num res">' + after + '</td></tr>';
    }).join('') + '</tbody>';
}
function sfxJShow(res){
  sfxJPaint(res);
  $('#sfxJH').innerHTML = sfxJMode === 'merge' ? '' : '<span class="sfx-hl">Loan 5521, run by run:</span>' +
    sfxJHist.map((r, i) => '<span class="pill ' + (r === 6.19 ? 'good' : 'bad') + '">' + (i + 1) + ': ' + r.toFixed(2) + '</span>').join('');
  $('#sfxJS').innerHTML = sfxCell('Import rows', '4') +
    sfxCell('@@ROWCOUNT', String(res.rows), res.err ? 'bad' : '') +
    sfxCell('Loan 5521 rate', res.rate.toFixed(2) + (res.err ? ' (unchanged)' : ''), res.err ? '' : res.win === 1 ? 'good' : 'bad') +
    sfxCell('Error', res.err ? 'Msg 8672' : 'none', res.err ? 'bad' : (sfxJMode === 'raw' ? 'hot' : 'good'));
  let c, t;
  if (res.err){ c = ''; t = 'Msg 8672: the MERGE statement attempted to UPDATE or DELETE the same row more than once. The whole statement failed and no loan changed. Loud is better than silently wrong: de-duplicate the source and run again.'; }
  else if (sfxJMode === 'dedup'){ c = 'good'; t = 'ROW_NUMBER numbers the import rows per loan, newest first, and the join keeps only rn = 1. Loan 5521 gets the 09:15 correction, 6.19, on every run and every plan.'; }
  else { c = 'bad'; t = 'Loan 5521 got ' + res.rate.toFixed(2) + '. No error and @@ROWCOUNT = 3, so even the row-count guard is happy. ' + (res.win === 0 ? 'This time SQL Server used the older, wrong rate.' : 'This time it happened to use the correction. Run it again.') + ' Nothing promises which of the two rows wins.'; }
  $('#sfxJV').className = 'verdict ' + c; $('#sfxJV').textContent = t;
}
function sfxJOnce(){ const res = sfxJRun(sfxJMode, Math.random()); if (!res.err) sfxJHist = sfxJHist.concat(res.rate).slice(-8); return res; }
seg($('#sfxJ .seg'), v => { sfxJMode = v; sfxJGen++; sfxJHist = []; sfxJShow(sfxJOnce()); });
$('#sfxJGo').addEventListener('click', async () => {
  const g = ++sfxJGen;
  $('#sfxJS').innerHTML = ''; $('#sfxJV').textContent = '';
  for (let i = 0; i < SFX_JI.length; i++){ sfxJPaint(null, i); await wait(380); if (g !== sfxJGen) return; }
  sfxJShow(sfxJOnce());
});
sfxJShow(sfxJOnce());


/* ---------- EXISTS vs IN vs JOIN: shared ---------- */
const exiCell = (k, v, c) => '<div><div class="k">' + k + '</div><div class="v"' + (c ? ' style="color:var(--' + c + ')"' : '') + '>' + v + '</div></div>';
const EXI_B = [
  {id:1, n:'Ava',   L:[{id:101, a:0}, {id:102, a:1}, {id:103, a:1}]},
  {id:2, n:'Ben',   L:[]},
  {id:3, n:'Chloe', L:[{id:104, a:1}, {id:105, a:1}, {id:106, a:1}]},
  {id:4, n:'Dev',   L:[{id:107, a:0}, {id:108, a:1}]},
  {id:5, n:'Emma',  L:[]},
  {id:6, n:'Finn',  L:[{id:109, a:1}, {id:110, a:0}]}];

/* ---------- EXISTS vs IN vs JOIN: who has a loan in arrears ---------- */
const EXI_MFROM = "FROM dbo.Borrower AS b\nJOIN dbo.Loan AS l ON l.BorrowerId = b.BorrowerId\nWHERE l.Status = 'Arrears';";
const EXI_MQ = {
  join: 'SELECT b.BorrowerId, b.Name\n' + EXI_MFROM,
  distinct: 'SELECT DISTINCT b.BorrowerId, b.Name\n' + EXI_MFROM,
  exists: "SELECT b.BorrowerId, b.Name\nFROM dbo.Borrower AS b\nWHERE EXISTS (SELECT 1 FROM dbo.Loan AS l\n              WHERE l.BorrowerId = b.BorrowerId\n                AND l.Status = 'Arrears');",
  in: "SELECT b.BorrowerId, b.Name\nFROM dbo.Borrower AS b\nWHERE b.BorrowerId IN (SELECT l.BorrowerId FROM dbo.Loan AS l\n                       WHERE l.Status = 'Arrears');"};
const EXI_MPLAN = {join:'Inner Join', distinct:'Inner Join + Sort (Distinct)', exists:'Left Semi Join', in:'Left Semi Join'};
let exiMMode = 'join', exiMGen = 0;
function exiMTrace(mode){
  const semi = mode === 'exists' || mode === 'in', ev = [];
  EXI_B.forEach((b, bi) => {
    if (!b.L.length){ ev.push({bi, li:-1, hit:false}); return; }
    for (let li = 0; li < b.L.length; li++){
      const hit = b.L[li].a === 1;
      ev.push({bi, li, hit, stop:semi && hit});
      if (semi && hit) break;
    }
  });
  return ev;
}
function exiMStats(mode){
  const ev = exiMTrace(mode), out = ev.filter(e => e.hit).map(e => EXI_B[e.bi].n), uniq = [...new Set(out)];
  return {ev, out, uniq, rows:mode === 'join' ? out.length : uniq.length, dupes:out.length - uniq.length, reads:ev.filter(e => e.li >= 0).length};
}
function exiMPaint(mode, n, fin){
  const s = exiMStats(mode), done = s.ev.slice(0, n), cur = !fin && n > 0 ? done[n - 1] : null, st = {};
  done.forEach(e => { if (e.li >= 0) st[e.bi + '-' + e.li] = e.hit ? 'hit' : 'miss'; });
  const passed = bi => fin || (cur && bi < cur.bi) || done.some(e => e.bi === bi && e.stop);
  $('#exiMB').innerHTML = EXI_B.map((b, bi) => {
    const hits = done.filter(e => e.bi === bi && e.hit).length, semi = mode === 'exists' || mode === 'in';
    const chips = b.L.length ? b.L.map((l, li) => {
      const k = st[bi + '-' + li], now = cur && cur.bi === bi && cur.li === li;
      const c = now ? ' exi-cur' : k ? ' exi-' + k : passed(bi) ? ' exi-skip' : '';
      return '<span class="chip exi-l' + (l.a ? ' exi-ar' : '') + c + '">#' + l.id + (l.a ? ' late' : ' ok') + '</span>';
    }).join('') : '<span class="exi-none">no loans</span>';
    let tag = '';
    if (hits) tag = semi ? '<span class="pill good">yes</span>' : '<span class="pill' + (hits > 1 ? ' hot' : '') + '">' + hits + (hits > 1 ? ' rows' : ' row') + '</span>';
    else if (passed(bi)) tag = '<span class="pill mute">' + (semi ? 'no' : '0 rows') + '</span>';
    return '<div class="exi-row' + (cur && cur.bi === bi ? ' on' : '') + '"><span class="exi-nm">' + b.n + '</span><div class="chips">' + chips + '</div>' + tag + '</div>';
  }).join('');
  const seen = {};
  const res = done.filter(e => e.hit).map(e => {
    const nm = EXI_B[e.bi].n, dup = seen[nm]; seen[nm] = 1;
    const c = dup ? (mode === 'distinct' && fin ? ' exi-gone' : ' exi-dup') : ' hit';
    return '<span class="chip' + c + '">' + nm + '</span>';
  });
  $('#exiMR').innerHTML = res.length ? res.join('') : '<span class="note">empty</span>';
}
const EXI_MV = {
  join:['bad', '7 rows for 4 borrowers. Chloe comes out 3 times and Ava twice: one row per arrears loan, not per borrower. Chloe gets three phone calls, and a COUNT(*) over this says 7.'],
  distinct:['', 'Right answer, 4 borrowers, but the long way round. The join still made 7 rows, then an extra Sort (or Hash) step threw 3 away. Worse, DISTINCT would also hide a join on the wrong column.'],
  exists:['good', '4 borrowers, each once. EXISTS only needs a yes, so it stopped at each borrower’s first arrears loan: 6 loan rows read instead of 10, and nothing to clean up.'],
  in:['good', 'The same 4 borrowers and the same 6 reads. The optimiser turns IN (subquery) into the same Left Semi Join as EXISTS, so pick whichever reads better. Just don’t flip it to NOT IN.']};
function exiMFinal(){
  const s = exiMStats(exiMMode), v = EXI_MV[exiMMode], semi = exiMMode === 'exists' || exiMMode === 'in';
  $('#exiMQ').innerHTML = hl(EXI_MQ[exiMMode]);
  exiMPaint(exiMMode, s.ev.length, true);
  $('#exiMS').innerHTML = exiCell('Rows returned', String(s.rows), exiMMode === 'join' ? 'bad' : 'good') +
    exiCell('Duplicates', semi ? 'none' : exiMMode === 'join' ? s.dupes + ' in the result' : s.dupes + ' made, then removed', semi ? 'good' : exiMMode === 'join' ? 'bad' : 'hot') +
    exiCell('Loan rows read', String(s.reads)) +
    exiCell('Plan (typical)', EXI_MPLAN[exiMMode]);
  $('#exiMV').className = 'verdict ' + v[0]; $('#exiMV').textContent = v[1];
}
seg($('#exiM .seg'), v => { exiMMode = v; exiMGen++; exiMFinal(); });
$('#exiMGo').addEventListener('click', async () => {
  const g = ++exiMGen, s = exiMStats(exiMMode);
  $('#exiMS').innerHTML = ''; $('#exiMV').textContent = '';
  for (let n = 1; n <= s.ev.length; n++){ exiMPaint(exiMMode, n, false); await wait(s.ev[n - 1].li < 0 ? 300 : 480); if (g !== exiMGen) return; }
  exiMFinal();
});
exiMFinal();

/* ---------- EXISTS vs IN vs JOIN: borrowers with no loans ---------- */
const EXI_AQ = {
  notexists: 'SELECT b.BorrowerId, b.Name\nFROM dbo.Borrower AS b\nWHERE NOT EXISTS (SELECT 1 FROM dbo.Loan AS l\n                  WHERE l.BorrowerId = b.BorrowerId);',
  notin: 'SELECT b.BorrowerId, b.Name\nFROM dbo.Borrower AS b\nWHERE b.BorrowerId NOT IN (SELECT l.BorrowerId FROM dbo.Loan AS l);',
  leftjoin: 'SELECT b.BorrowerId, b.Name\nFROM dbo.Borrower AS b\nLEFT JOIN dbo.Loan AS l ON l.BorrowerId = b.BorrowerId\nWHERE l.LoanId IS NULL;   -- the key: never NULL in a real loan',
  except: 'SELECT BorrowerId FROM dbo.Borrower\nEXCEPT\nSELECT BorrowerId FROM dbo.Loan;   -- ids only'};
const EXI_APLAN = {notexists:'Left Anti Semi Join', notin:'Anti Semi Join + NULL checks', leftjoin:'Left Outer Join + Filter', except:'Left Anti Semi Join'};
const EXI_AGET = {notexists:'any Borrower column', notin:'any Borrower column', leftjoin:'any column', except:'BorrowerId only'};
let exiAMode = 'notexists', exiANull = false, exiAGen = 0;
function exiATest(mode, b, nul){
  const n = b.L.length;
  if (mode === 'notexists') return n ? {t:n + ' loans found', k:false} : {t:'no loan found', k:true};
  if (mode === 'notin') return n ? {t:b.id + ' is in the list: FALSE', k:false} : nul ? {t:b.id + ' <> NULL: UNKNOWN', k:false} : {t:b.id + ' differs from all: TRUE', k:true};
  if (mode === 'leftjoin') return n ? {t:n + ' joined rows, LoanId not NULL', k:false} : {t:'1 row, LoanId IS NULL', k:true};
  return n ? {t:b.id + ' is in Loan', k:false} : {t:b.id + ' is not in Loan', k:true};
}
function exiAStats(mode, nul){
  const kept = EXI_B.filter(b => exiATest(mode, b, nul).k);
  return {kept, made:mode === 'leftjoin' ? EXI_B.reduce((s, b) => s + Math.max(1, b.L.length), 0) : 0, ok:kept.length === 2};
}
function exiAPaint(cur, fin){
  const m = exiAMode, ids = [];
  EXI_B.forEach(b => b.L.forEach(() => ids.push(b.id)));
  $('#exiAL').innerHTML = ids.map(v => '<span class="chip">' + v + '</span>').join('') + (exiANull ? '<span class="chip null">NULL</span>' : '');
  $('#exiAT').innerHTML = '<thead><tr><th>Borrower</th><th class="num">Loans</th><th>Test</th><th>Kept?</th></tr></thead><tbody>' +
    EXI_B.map((b, i) => {
      const show = fin || i <= cur, r = exiATest(m, b, exiANull), cls = i === cur && !fin ? 'is-cur' : show ? (r.k ? 'exi-keep' : 'exi-drop') : '';
      return '<tr class="' + cls + '"><td>' + b.n + ' (' + b.id + ')</td><td class="num">' + b.L.length + '</td><td>' + (show ? esc(r.t) : '') + '</td><td>' + (show ? (r.k ? '<span class="pill good">kept</span>' : '<span class="pill mute">dropped</span>') : '') + '</td></tr>';
    }).join('') + '</tbody>';
  const kept = EXI_B.filter((b, i) => (fin || i <= cur) && exiATest(m, b, exiANull).k);
  $('#exiAR').innerHTML = kept.length ? kept.map(b => '<span class="chip hit">' + (m === 'except' ? b.id : b.n) + '</span>').join('') : (fin ? '<span class="pill bad">0 rows, no error</span>' : '<span class="note">…</span>');
}
function exiAVerdict(m, nul, s){
  if (m === 'notexists') return ['good', 'Ben and Emma. NOT EXISTS asks each borrower "is there any loan row for you?" ' + (nul ? 'The unlinked loan matches nobody, so it changes nothing.' : 'Add the unlinked loan: the answer won’t move.')];
  if (m === 'notin') return nul ? ['bad', '0 rows, and no error. Ben’s test is now 2 <> 1 AND 2 <> 3 … AND 2 <> NULL, and that last part is UNKNOWN, so nobody passes. One bad import row empties the whole report.']
    : ['', 'Ben and Emma: correct today. But Loan.BorrowerId allows NULL, so the plan already carries extra NULL checks, and one unlinked loan will empty this report. Click “Add a loan with BorrowerId = NULL”.'];
  if (m === 'leftjoin') return ['good', 'Ben and Emma, correct. But the join first built ' + s.made + ' rows (every matching borrower–loan pair, plus one empty row each for Ben and Emma), then the Filter threw ' + (s.made - 2) + ' away. It works; NOT EXISTS just says it more directly.'];
  return ['good', 'Ids 2 and 5: correct' + (nul ? ', and the NULL does no harm: EXCEPT compares whole rows and treats NULL as equal to NULL.' : '. Add the unlinked loan: EXCEPT treats NULL as equal to NULL, so it won’t break.') + ' But you only get the columns both sides list (BorrowerId), with duplicates removed. Join back for names.'];
}
function exiAFinal(){
  const s = exiAStats(exiAMode, exiANull), v = exiAVerdict(exiAMode, exiANull, s);
  $('#exiAQ').innerHTML = hl(EXI_AQ[exiAMode]);
  $('#exiANul').textContent = exiANull ? 'Remove the unlinked loan' : 'Add a loan with BorrowerId = NULL';
  exiAPaint(-1, true);
  $('#exiAS').innerHTML = exiCell('Rows returned', String(s.kept.length), s.ok ? 'good' : 'bad') +
    exiCell('Right answer?', s.ok ? 'yes' : 'no', s.ok ? 'good' : 'bad') +
    exiCell('Plan (typical)', EXI_APLAN[exiAMode]) +
    exiCell('You get', EXI_AGET[exiAMode], exiAMode === 'except' ? 'hot' : '');
  $('#exiAV').className = 'verdict ' + v[0]; $('#exiAV').textContent = v[1];
}
seg($('#exiA .seg'), v => { exiAMode = v; exiAGen++; exiAFinal(); });
$('#exiANul').addEventListener('click', () => { exiANull = !exiANull; exiAGen++; exiAFinal(); });
$('#exiAGo').addEventListener('click', async () => {
  const g = ++exiAGen;
  $('#exiAS').innerHTML = ''; $('#exiAV').textContent = '';
  for (let i = 0; i < EXI_B.length; i++){ exiAPaint(i, false); await wait(520); if (g !== exiAGen) return; }
  exiAFinal();
});
exiAFinal();

/* ---------- EXISTS vs IN vs JOIN: pick the right tool ---------- */
const EXI_QZ = [
  {q:'List every loan with its broker’s name.', a:'join', w:'You need Broker.Name in the output, so you need a JOIN. Each loan has one broker, so nothing multiplies.'},
  {q:'Which brokers have written at least one loan over $1 million?', a:'exists', w:'You only want broker rows, once each. A broker with nine big loans is still one “yes”.'},
  {q:'Which borrowers have never taken out a loan?', a:'notexists', w:'A “no match” question. NOT EXISTS stays right even if Loan.BorrowerId holds a NULL.'},
  {q:'Show each borrower with the total amount they have borrowed.', a:'join', w:'The total comes from Loan.Amount, so join and GROUP BY. A LEFT JOIN keeps borrowers with no loans (their total is NULL).'},
  {q:'Which loans have had no payment in the last 60 days?', a:'notexists', w:'“No LoanPayment row since a date”: put the date test inside the NOT EXISTS subquery.'},
  {q:'Which borrowers have at least one loan with a missed payment?', a:'exists', w:'Two tables deep, but still a yes or no. EXISTS over Loan joined to LoanPayment returns each borrower once.'}];
const EXI_QL = {join:'JOIN', exists:'EXISTS', notexists:'NOT EXISTS'};
let exiQA = [];
function exiQScore(){
  const n = exiQA.filter(x => x).length, r = EXI_QZ.filter((q, i) => exiQA[i] === q.a).length;
  $('#exiQS').innerHTML = exiCell('Answered', n + ' of ' + EXI_QZ.length) + exiCell('Right', String(r), r === n && n ? 'good' : '') + exiCell('Score', n ? Math.round(r / n * 100) + '%' : '–');
  const v = $('#exiQV');
  if (n < EXI_QZ.length){ v.className = 'verdict'; v.textContent = n ? 'Keep going.' : 'Pick an answer for each request.'; return; }
  v.className = 'verdict ' + (r === EXI_QZ.length ? 'good' : '');
  v.textContent = r === EXI_QZ.length ? 'All 6 right. You can tell “columns from B” apart from “is there a match in B?”.' : r + ' of 6. Read the notes on the ones you missed, then change your answer: it’s the question, not the tables, that picks the tool.';
}
function exiQFb(i){
  const q = EXI_QZ[i], a = exiQA[i], el = $('#exiQL').children[i];
  if (!el) return;
  $('.exi-fb', el).innerHTML = !a ? '' : (a === q.a ? '<span class="pill good">Right</span> ' : '<span class="pill bad">Not quite: ' + EXI_QL[q.a] + '</span> ') + esc(q.w);
  el.className = 'exi-qi' + (a ? (a === q.a ? ' exi-right' : ' exi-wrong') : '');
}
function exiQRender(){
  exiQA = EXI_QZ.map(() => null);
  $('#exiQL').innerHTML = EXI_QZ.map((q, i) => '<div class="exi-qi"><p><b>' + (i + 1) + '.</b> ' + esc(q.q) + '</p><div class="seg mono" role="group" aria-label="Answer ' + (i + 1) + '">' +
    Object.keys(EXI_QL).map(k => '<button type="button" data-v="' + k + '" aria-pressed="false">' + EXI_QL[k] + '</button>').join('') + '</div><div class="exi-fb"></div></div>').join('');
  $$('#exiQL .exi-qi').forEach((el, i) => seg($('.seg', el), v => { exiQA[i] = v; exiQFb(i); exiQScore(); }));
  exiQScore();
}
$('#exiQReset').addEventListener('click', exiQRender);
exiQRender();


/* ---------- triggers: shared ---------- */
const trgCell = (k, v, c) => '<div><div class="k">' + k + '</div><div class="v"' + (c ? ' style="color:var(--' + c + ')"' : '') + '>' + v + '</div></div>';
const trgPill = (t, c) => '<span class="pill' + (c ? ' ' + c : '') + '">' + esc(t) + '</span>';
const trgRate = id => 6.2 + ((id * 7) % 9) / 10;

/* ---------- triggers: once per statement ---------- */
let trgRN = 500, trgRStyle = 'var', trgRGen = 0;
function trgRModel(n, style){
  if (style === 'set') return {fires:1, written:n, missed:0, junk:0};
  if (n === 0) return {fires:1, written:1, missed:0, junk:1};
  return {fires:1, written:1, missed:n - 1, junk:0};
}
function trgRCells(n, st){
  if (!n) return '<span class="trg-none">No loan matched the WHERE. Nothing changed.</span>';
  const big = n > 20;
  let h = '';
  for (let i = 0; i < n; i++){
    const id = 5001 + i, s = st[i] || '';
    h += '<i class="trg-c' + (big ? '' : ' trg-cb') + (s ? ' trg-' + s : '') + '" title="Loan ' + id + '">' + (big ? '' : id) + '</i>';
  }
  return h;
}
function trgRAudit(n, style, pick){
  let h = '<thead><tr><th colspan="3">dbo.LoanRateAudit</th></tr><tr><th class="num">LoanId</th><th class="num">OldRate</th><th class="num">NewRate</th></tr></thead><tbody>';
  const row = id => { const r = trgRate(id); return '<tr><td class="num">' + id + '</td><td class="num">' + r.toFixed(2) + '</td><td class="num">' + (r - 0.25).toFixed(2) + '</td></tr>'; };
  if (style === 'var') h += n ? row(5001 + pick) : '<tr class="trg-junk"><td class="num">NULL</td><td class="num">NULL</td><td class="num">NULL</td></tr>';
  else if (!n) h += '<tr><td colspan="3" class="trg-dim">(no rows)</td></tr>';
  else {
    for (let i = 0; i < Math.min(n, 3); i++) h += row(5001 + i);
    if (n > 3) h += '<tr><td colspan="3" class="trg-dim">... and ' + fmt(n - 3) + ' more rows</td></tr>';
  }
  return h + '</tbody>';
}
function trgRVerdict(n, style, pick){
  const m = trgRModel(n, style);
  if (style === 'set') return n ? {c:'good', t:fmt(n) + (n === 1 ? ' loan' : ' loans') + ' changed, ' + fmt(m.written) + ' audit ' + (n === 1 ? 'row' : 'rows') + '. The INSERT ... SELECT joins inserted to deleted, so every row in the statement gets its own before-and-after line, all in one go.'}
    : {c:'good', t:'The UPDATE matched no loans, but the trigger still fired once. The early exit (IF NOT EXISTS ... RETURN) stopped it straight away: 0 audit rows and no wasted work.'};
  if (n === 0) return {c:'bad', t:'No loan changed, yet the trigger fired and wrote one junk audit row full of NULLs: the variables were never filled. If the audit columns were NOT NULL, the INSERT would fail instead, and the error would fail the UPDATE too.'};
  if (n === 1) return {c:'', t:'It works: 1 loan changed, 1 audit row. That’s exactly why this bug ships. Every test in the app changed one loan at a time.'};
  return {c:'bad', t:fmt(n) + ' loans changed, 1 audit row, ' + fmt(m.missed) + ' missing. The trigger ran once for the whole statement and a variable holds one value, so it kept loan ' + (5001 + pick) + ', whichever row it happened to read last. No error, no warning.'};
}
function trgRFinal(st, pick){
  const n = trgRN, s = trgRStyle, m = trgRModel(n, s), v = trgRVerdict(n, s, pick);
  if (!st){ st = []; for (let i = 0; i < n; i++) st[i] = s === 'set' || i === pick ? 'ok' : 'miss'; }
  $('#trgRG').innerHTML = trgRCells(n, st);
  $('#trgRF').innerHTML = 'Trigger fired: ' + trgPill('1 time', '') + (n ? '' : ' ' + trgPill('even for 0 rows', 'hot'));
  $('#trgRA').innerHTML = trgRAudit(n, s, pick);
  $('#trgRT').innerHTML = trgCell('Loans changed', fmt(n)) + trgCell('Trigger fired', String(m.fires)) +
    trgCell('Audit rows', fmt(m.written), m.junk ? 'bad' : m.written === n ? 'good' : 'hot') +
    trgCell('Changes lost', m.junk ? '1 junk row' : fmt(m.missed), m.missed || m.junk ? 'bad' : 'good');
  $('#trgRV').className = 'verdict ' + v.c; $('#trgRV').textContent = v.t;
}
const trgRPick = n => n > 1 ? Math.floor(Math.random() * n) : 0;
function trgRShow(){ trgRGen++; trgRFinal(null, trgRPick(trgRN)); }
seg($('#trgRN'), v => { trgRN = +v; trgRShow(); });
seg($('#trgRS'), v => { trgRStyle = v; trgRShow(); });
$('#trgRGo').addEventListener('click', async () => {
  const g = ++trgRGen, n = trgRN, s = trgRStyle, pick = trgRPick(n), st = [];
  const steps = Math.min(n, 5), chunk = Math.ceil(n / Math.max(steps, 1));
  $('#trgRT').innerHTML = ''; $('#trgRV').textContent = ''; $('#trgRA').innerHTML = '';
  $('#trgRF').innerHTML = 'Trigger fired: ' + trgPill('not yet', 'mute');
  $('#trgRG').innerHTML = trgRCells(n, st);
  for (let i = 0; i < n; i += chunk){
    for (let j = i; j < Math.min(n, i + chunk); j++) st[j] = 'chg';
    $('#trgRG').innerHTML = trgRCells(n, st); await wait(220); if (g !== trgRGen) return;
  }
  $('#trgRF').innerHTML = 'Trigger fired: ' + trgPill('1 time', 'hot') + ' for the whole statement';
  await wait(650); if (g !== trgRGen) return;
  for (let i = 0; i < n; i += chunk){
    for (let j = i; j < Math.min(n, i + chunk); j++) st[j] = s === 'set' || j === pick ? 'ok' : 'miss';
    $('#trgRG').innerHTML = trgRCells(n, st); await wait(220); if (g !== trgRGen) return;
  }
  trgRFinal(st, pick);
});
trgRFinal(null, 137);

/* ---------- triggers: UPDATE(col) vs a real change ---------- */
const TRG_UL = [{id:7101, r:6.49}, {id:7102, r:6.50}, {id:7103, r:6.79}, {id:7104, r:6.50}, {id:7105, r:7.05}];
const TRG_US = {
  cut:{sql:'UPDATE dbo.Loan SET Rate = Rate - 0.25 WHERE BrokerId = 9;', inSet:true, f:r => r - 0.25},
  set:{sql:'UPDATE dbo.Loan SET Rate = 6.50 WHERE BrokerId = 9;', inSet:true, f:() => 6.5},
  status:{sql:"UPDATE dbo.Loan SET Status = 'Review' WHERE BrokerId = 9;", inSet:false, f:r => r},
  resave:{sql:'UPDATE dbo.Loan SET Rate = Rate, Status = Status WHERE BrokerId = 9;', inSet:true, f:r => r}};
let trgUFilter = 'upd';
const trgCents = x => Math.round(x * 100);
function trgUModel(sk, fk){
  const s = TRG_US[sk];
  const rows = TRG_UL.map(l => {
    const nw = s.f(l.r), real = trgCents(nw) !== trgCents(l.r);
    const logged = fk === 'none' ? true : fk === 'upd' ? s.inSet : real;
    return {id:l.id, old:l.r, nw, real, logged};
  });
  const written = rows.filter(r => r.logged).length, fake = rows.filter(r => r.logged && !r.real).length;
  const real = rows.filter(r => r.real).length, missed = rows.filter(r => r.real && !r.logged).length;
  return {rows, written, fake, real, missed, inSet:s.inSet, sql:s.sql};
}
function trgURender(){
  const sk = $('#trgUS').value, m = trgUModel(sk, trgUFilter);
  $('#trgUQ').innerHTML = '<code>' + hl(m.sql) + '</code>';
  $('#trgUL').innerHTML = '<thead><tr><th class="num">LoanId</th><th class="num">deleted.Rate</th><th class="num">inserted.Rate</th><th>Audit row?</th></tr></thead><tbody>' +
    m.rows.map(r => '<tr class="' + (r.logged ? (r.real ? 'trg-rok' : 'trg-rfake') : '') + '"><td class="num">' + r.id + '</td><td class="num">' + r.old.toFixed(2) + '</td><td class="num">' + r.nw.toFixed(2) + '</td><td>' +
      (r.logged ? (r.real ? trgPill('logged', 'good') : trgPill('fake change', 'bad')) : (r.real ? trgPill('missed', 'bad') : trgPill('skipped', 'mute'))) + '</td></tr>').join('') + '</tbody>';
  $('#trgUT').innerHTML = trgCell('Rows in inserted', '5') +
    trgCell('UPDATE(Rate)', m.inSet ? 'TRUE' : 'FALSE', trgUFilter === 'upd' ? 'accent' : '') +
    trgCell('Audit rows', String(m.written), m.fake ? 'bad' : 'good') +
    trgCell('Fake changes', String(m.fake), m.fake ? 'bad' : 'good');
  let c = 'good', t;
  if (trgUFilter === 'cmp') t = m.real ? 'Comparing inserted with deleted keeps exactly the ' + m.real + ' rows whose rate really changed. Right for every statement.' : 'No rate really changed, so comparing inserted with deleted logs nothing. Right for every statement.';
  else if (trgUFilter === 'none') { c = m.fake ? 'bad' : ''; t = 'No filter logs all 5 rows in inserted, every time. ' + (m.fake ? m.fake + ' of them say the rate “changed” to the same value it already had.' : 'This time every rate really changed, so it happens to look right.'); }
  else if (!m.inSet) t = 'UPDATE(Rate) is FALSE because Rate isn’t in the SET list, so the trigger returns early. Cheap and correct here.';
  else if (m.fake) { c = 'bad'; t = 'UPDATE(Rate) is TRUE because Rate is named in the SET list, but ' + (m.fake === 5 ? 'none' : m.fake) + ' of the 5 rates ' + (m.fake === 5 ? 'moved' : 'didn’t move') + '. ' + m.fake + ' fake changes in the audit log. Add the inserted vs deleted comparison.'; }
  else { c = ''; t = 'UPDATE(Rate) is TRUE and every rate really changed, so the log is right this time. Try "App re-saves" to see it fail.'; }
  $('#trgUV').className = 'verdict ' + c; $('#trgUV').textContent = t;
}
seg($('#trgUF'), v => { trgUFilter = v; trgURender(); });
$('#trgUS').addEventListener('change', trgURender);
trgURender();

/* ---------- triggers: the hidden cost ---------- */
const TRG_CROWS = 500, TRG_CUPD = 15, TRG_CRB = 10, TRG_CREADMS = 100;
const TRG_C = {
  none:{lab:'No trigger', trg:0, src:'(no trigger on dbo.Loan)'},
  light:{lab:'Set-based audit', trg:6, src:'INSERT INTO dbo.LoanAudit SELECT ... FROM inserted AS i JOIN deleted AS d ON d.LoanId = i.LoanId;'},
  cursor:{lab:'Cursor, row by row', trg:TRG_CROWS * 0.9, src:'FETCH NEXT ...; INSERT INTO dbo.LoanAudit VALUES (...);   -- x 500'},
  remote:{lab:'Linked server per row', trg:TRG_CROWS * 40, src:'FETCH NEXT ...; SELECT @Score = Score FROM CreditSrv.Credit.dbo.Score WHERE ...;   -- x 500'},
  down:{lab:'Linked server down', trg:10000, err:true, src:'FETCH NEXT ...; SELECT @Score = Score FROM CreditSrv.Credit.dbo.Score WHERE ...;'}};
function trgCModel(k){
  const c = TRG_C[k], lock = TRG_CUPD + c.trg + (c.err ? TRG_CRB : 0);
  return {lock, stuck:Math.floor(lock / TRG_CREADMS), changed:c.err ? 0 : TRG_CROWS, err:!!c.err};
}
const TRG_CV = {
  none:['', 'Baseline: 500 loans changed in about 15 ms, and the locks are released almost at once.'],
  light:['good', 'About 6 ms more for 500 audit rows, written by one INSERT ... SELECT. The caller barely notices. This is what a well-behaved trigger costs.'],
  cursor:['', 'Same audit, one row at a time: the trigger takes about 450 ms, 30 times longer than the UPDATE itself. All 500 loans stay locked the whole time and about 4 portal reads queue up behind them.'],
  remote:['bad', 'About 20 seconds. Each row waits for a network round trip to another server while all 500 loans stay locked, and around 200 portal reads pile up. The developer sees a plain UPDATE taking 20 seconds, with no hint why.'],
  down:['bad', 'The other server didn’t answer. After the 10-second remote login timeout the trigger failed, and because it runs inside the caller’s transaction, the caller’s UPDATE rolled back too: 0 loans changed. A problem on another server broke a local status update.']};
function trgCBars(k){
  const max = Math.max(...Object.keys(TRG_C).map(x => trgCModel(x).lock));
  return Object.keys(TRG_C).map(x => {
    const ms = trgCModel(x).lock, w = Math.max(0.6, ms / max * 100);
    return '<div class="trg-bar' + (x === k ? ' trg-on' : '') + '"><span class="trg-bl">' + esc(TRG_C[x].lab) + '</span><div class="trg-bt"><div class="trg-bf' + (TRG_C[x].err ? ' trg-bbad' : ms > 1000 ? ' trg-bhot' : '') + '" style="width:' + w.toFixed(2) + '%"></div></div><span class="trg-bv">' + fmt(Math.round(ms)) + ' ms</span></div>';
  }).join('');
}
function trgCLines(k){
  const c = TRG_C[k], L = [{src:"UPDATE dbo.Loan SET Status = 'Settled' WHERE BatchId = 42;", pill:['500 rows · locks taken', 'hot']}];
  if (k === 'none') L.push({src:c.src, pill:['nothing to run', 'mute'], skip:true});
  else if (c.err) L.push({src:c.src, pill:['timeout after 10 s', 'bad'], err:true});
  else L.push({src:c.src, pill:['+' + fmt(Math.round(c.trg)) + ' ms', c.trg > 100 ? 'hot' : 'good']});
  L.push(c.err ? {src:'-- error ends the statement: whole transaction rolled back', pill:['ROLLBACK', 'bad'], err:true}
    : {src:'-- statement done (autocommit): COMMIT, locks released', pill:['COMMIT', 'good']});
  return L;
}
function trgCPaint(L, upto){
  $('#trgCL').innerHTML = L.map((s, i) => {
    const done = upto === undefined || i < upto, cur = upto === i;
    const cls = cur ? 'run' : !done ? '' : s.err ? 'err' : s.skip ? 'skip' : 'ok';
    return '<div class="stmt ' + cls + '"><span class="src">' + hl(s.src) + '</span>' + (cur ? trgPill('running') : done ? trgPill(s.pill[0], s.pill[1]) : '') + '</div>';
  }).join('');
}
function trgCStats(k, ms){
  const m = trgCModel(k), fin = ms === undefined, t = fin ? m.lock : ms;
  $('#trgCT').innerHTML = trgCell('Statement time', fmt(Math.round(t)) + ' ms', t > 1000 ? 'bad' : t > 100 ? 'hot' : '') +
    trgCell('Locks held', fmt(Math.round(t)) + ' ms', t > 1000 ? 'bad' : t > 100 ? 'hot' : 'good') +
    trgCell('Portal reads stuck', fmt(Math.floor(t / TRG_CREADMS)), t >= TRG_CREADMS ? 'bad' : 'good') +
    trgCell('Loans changed', fin ? fmt(m.changed) : '...', fin ? (m.err ? 'bad' : 'good') : '');
}
let trgCGen = 0;
function trgCFinal(){
  const k = $('#trgCS').value, v = TRG_CV[k];
  trgCPaint(trgCLines(k)); trgCStats(k);
  $('#trgCB').innerHTML = trgCBars(k);
  $('#trgCV').className = 'verdict ' + v[0]; $('#trgCV').textContent = v[1];
}
$('#trgCS').addEventListener('change', () => { trgCGen++; trgCFinal(); });
$('#trgCGo').addEventListener('click', async () => {
  const g = ++trgCGen, k = $('#trgCS').value, L = trgCLines(k), m = trgCModel(k);
  $('#trgCV').textContent = ''; $('#trgCB').innerHTML = trgCBars(k);
  trgCPaint(L, 0); trgCStats(k, 0); await wait(450); if (g !== trgCGen) return;
  trgCPaint(L, 1); trgCStats(k, TRG_CUPD);
  const d = Math.min(2600, 300 + m.lock / 8), steps = Math.max(1, Math.round(d / 50));
  for (let i = 1; i <= steps; i++){
    await wait(50); if (g !== trgCGen) return;
    trgCStats(k, TRG_CUPD + (m.lock - TRG_CUPD) * i / steps);
  }
  trgCPaint(L, 2); await wait(400); if (g !== trgCGen) return;
  trgCFinal();
});
trgCFinal();


/* ---------- stored procedures: shared ---------- */
const sprCell = (k, v, c) => '<div><div class="k">' + k + '</div><div class="v"' + (c ? ' style="color:var(--' + c + ')"' : '') + '>' + v + '</div></div>';
const sprVerdict = (id, c, t) => { const el = $(id); el.className = 'verdict ' + c; el.textContent = t; };

/* ---------- stored procedures: NOCOUNT message counter ---------- */
const SPR_N = {
  create:{before:[1, 3, 1], label:'INSERT loan, INSERT 3 fees, UPDATE broker, SELECT the new loan'},
  loop:{before:Array(500).fill(1), label:'500 × UPDATE one payment, then SELECT a summary'}};
let sprNProc = 'create', sprNMode = 'off', sprNGen = 0;
function sprNPlan(proc, mode){
  const p = SPR_N[proc], on = mode === 'on', msgs = [];
  if (!on) p.before.forEach(n => msgs.push({t:'(' + n + ' row' + (n === 1 ? '' : 's') + ' affected)', c:'cnt'}));
  msgs.push({t:'Result set: 1 row', c:'rs'});
  if (!on) msgs.push({t:'(1 row affected)', c:'cnt'});
  const counts = msgs.filter(m => m.c === 'cnt').length;
  return {msgs, counts, first:msgs[0], on, proc};
}
function sprNShort(msgs){
  if (msgs.length <= 8) return msgs;
  const hid = msgs.length - 6;
  return msgs.slice(0, 3).concat({t:'… ' + fmt(hid) + ' more “(1 row affected)” …', c:'dim'}, msgs.slice(-3));
}
function sprNPaint(list, done){
  $('#sprNO').innerHTML = '<b>Arrives at the app · ' + esc(SPR_N[sprNProc].label) + '</b>' +
    (list.length ? list.map(m => '<span class="spr-' + m.c + '">' + esc(m.t) + '</span>').join('') : '<span class="spr-dim">' + (done ? '' : 'Press Run proc.') + '</span>');
}
function sprNFinal(){
  const p = sprNPlan(sprNProc, sprNMode);
  sprNPaint(sprNShort(p.msgs), true);
  $('#sprNS').innerHTML = sprCell('Count messages', fmt(p.counts), p.counts ? 'hot' : 'good') +
    sprCell('Result sets', '1') +
    sprCell('App sees first', p.first.c === 'rs' ? 'the result' : 'a row count', p.first.c === 'rs' ? 'good' : 'bad') +
    sprCell('@@ROWCOUNT inside', 'still works', 'good');
  let c, t;
  if (p.on) { c = 'good'; t = 'Just the answer: one result set and no count messages' + (p.proc === 'loop' ? ' instead of 501' : '') + '. @@ROWCOUNT is still set after every statement, so row-count checks inside the proc keep working.'; }
  else if (p.proc === 'create') { c = 'bad'; t = '4 count messages, 3 of them before the result. Modern drivers step past them, but classic ADO sees the INSERT count as the first “result”, a closed recordset with no rows to read, and the app fails with “Operation is not allowed when the object is closed”.'; }
  else { c = 'bad'; t = '501 count messages for one call: one per trip round the loop, plus one for the SELECT. Each is tiny, but the server has to send every one and the app has to read past every one.'; }
  sprVerdict('#sprNV', c, t);
}
seg($$('#sprN .seg')[0], v => { sprNProc = v; sprNGen++; sprNFinal(); });
seg($$('#sprN .seg')[1], v => { sprNMode = v; sprNGen++; sprNFinal(); });
$('#sprNGo').addEventListener('click', async () => {
  const g = ++sprNGen, list = sprNShort(sprNPlan(sprNProc, sprNMode).msgs), shown = [];
  $('#sprNS').innerHTML = ''; $('#sprNV').textContent = '';
  sprNPaint(shown, true);
  for (const m of list) { await wait(260); if (g !== sprNGen) return; shown.push(m); sprNPaint(shown, true); }
  await wait(200); if (g !== sprNGen) return;
  sprNFinal();
});
sprNFinal();

/* ---------- stored procedures: three ways back ---------- */
const SPR_R = {
  one:{flow:[['Caller', 'EXEC … @NewLoanId = @Id OUTPUT', 'hands in an empty box'], ['dbo.Loan_Create', 'SET @NewLoanId = SCOPE_IDENTITY()', 'fills the box'], ['Caller gets', '@Id = 90412', 'one INT']],
    code:['CREATE OR ALTER PROCEDURE dbo.Loan_Create',
      '    @BorrowerId INT, @Amount DECIMAL(12,2),',
      '    @NewLoanId  INT OUTPUT                 -- OUTPUT here ...',
      'AS ... SET @NewLoanId = SCOPE_IDENTITY(); ...',
      '',
      'DECLARE @Id INT;',
      'EXEC dbo.Loan_Create @BorrowerId = 42, @Amount = 350000,',
      '     @NewLoanId = @Id OUTPUT;            -- ... and here too',
      'SELECT @Id;                              -- 90412'],
    s:['OUTPUT parameter', '1 value, any type', '1 per parameter', 'write OUTPUT in the EXEC'],
    v:'An OUTPUT parameter. The caller hands in a variable and the proc fills it. Forget the word OUTPUT in the EXEC and there is no error at all: @Id just keeps whatever value it had (NULL if never set). That silent, unchanged variable is the classic bug here.'},
  few:{flow:[['Caller', '3 variables marked OUTPUT', 'three empty boxes'], ['dbo.Loan_GetStatus', 'reads loan 5521', 'fills all three'], ['Caller gets', '312,480.55 · 2027-01-01 · 0', 'DECIMAL, DATE, INT']],
    code:['-- @Balance DECIMAL(12,2) OUTPUT, @NextDue DATE OUTPUT, @DaysLate INT OUTPUT',
      'DECLARE @Bal DECIMAL(12,2), @Due DATE, @Late INT;',
      'EXEC dbo.Loan_GetStatus @LoanId = 5521,',
      '     @Balance  = @Bal  OUTPUT,',
      '     @NextDue  = @Due  OUTPUT,',
      '     @DaysLate = @Late OUTPUT;',
      'SELECT @Bal AS Balance, @Due AS NextDue, @Late AS DaysLate;'],
    s:['OUTPUT parameters', 'each value with its own type', 'up to 2,100 parameters', 'one variable per value'],
    v:'Several OUTPUT parameters, one per value, each with its proper type. Ideal when another proc is the caller. If an app reads it, a one-row SELECT does the same job; pick one style per proc and stick to it.'},
  rows:{flow:[['Caller', 'EXEC dbo.Loan_ListForBroker @BrokerId = 9', 'asks for a list'], ['dbo.Loan_ListForBroker', 'ends with a SELECT', 'streams the rows out'], ['Caller gets', '212 rows × 4 columns', 'a result set']],
    code:['-- the proc ends with a SELECT: that is the result set',
      'EXEC dbo.Loan_ListForBroker @BrokerId = 9;      -- the app reads 212 rows',
      '',
      '-- need the rows inside T-SQL? catch them in a temp table',
      'CREATE TABLE #BrokerLoans (LoanId INT, BorrowerId INT,',
      '    Amount DECIMAL(12,2), Status VARCHAR(20));',
      'INSERT INTO #BrokerLoans',
      'EXEC dbo.Loan_ListForBroker @BrokerId = 9;'],
    s:['Result set', 'rows and columns', 'any number of rows', 'read the rows'],
    v:'A result set: end the proc with a SELECT. It is the only door that carries rows. In T-SQL, INSERT … EXEC catches them, but it can’t be nested: if the proc already uses INSERT … EXEC inside, the call fails with Msg 8164.'},
  ok:{flow:[['Caller', 'EXEC @rc = dbo.Payment_Apply …', 'wants a yes or no'], ['dbo.Payment_Apply', 'loan already paid off: RETURN 1', 'real failure: THROW'], ['Caller gets', '@rc = 1', 'one INT status']],
    code:['DECLARE @rc INT;',
      'EXEC @rc = dbo.Payment_Apply @LoanId = 5521, @Amount = 2450.00;',
      '',
      "IF @rc = 1 PRINT 'Loan already paid off, nothing applied';",
      '-- 0 = success (the convention), 1 = already paid off (documented)',
      '-- real failures (deadlock, bad data, constraint) arrive as errors via THROW'],
    s:['RETURN code', 'one INT, nothing else', '1 per call', 'EXEC @rc = … and check it'],
    v:'RETURN carries one INT: 0 means success by convention, and other numbers are the expected “no” answers you document (1 = already paid off). Real failures should THROW, so the caller can’t ignore them by forgetting to check @rc.'}};
let sprRNeed = 'one', sprRGen = 0;
function sprRShow(step){
  const r = SPR_R[sprRNeed], fin = step === undefined;
  $('#sprRF').innerHTML = r.flow.map((c, i) => fcard([c[0], c[1], c[2], fin ? (i === 2 ? 'ok' : '') : i < step ? '' : i === step ? 'ok' : 'off'])).join('');
  const code = $('#sprRC'); code.textContent = r.code.join('\n'); code.innerHTML = hl(code.textContent);
  if (!fin) return;
  $('#sprRS').innerHTML = sprCell('Door', esc(r.s[0])) + sprCell('Carries', esc(r.s[1])) + sprCell('How many', esc(r.s[2])) + sprCell('Caller must', esc(r.s[3]));
  sprVerdict('#sprRV', 'good', r.v);
}
seg($('#sprR .seg'), v => { sprRNeed = v; sprRGen++; sprRShow(); });
$('#sprRGo').addEventListener('click', async () => {
  const g = ++sprRGen;
  $('#sprRS').innerHTML = ''; $('#sprRV').textContent = '';
  for (let i = 0; i < 3; i++) { sprRShow(i); await wait(550); if (g !== sprRGen) return; }
  sprRShow();
});
sprRShow();

/* ---------- stored procedures: catch-all search ---------- */
const SPR_SCAN = 1200, SPR_CALLS = 1000;
const SPR_F = {
  broker:{rows:640, seek:6, ix:'IX_Loan_BrokerId', w:['WHERE  l.BrokerId = 9;'], d:['  AND l.BrokerId = @BrokerId']},
  status:{rows:240, seek:4, ix:'IX_Loan_Status', w:["WHERE  l.Status = 'Arrears';"], d:['  AND l.Status = @Status']},
  both:{rows:12, seek:4, ix:'IX_Loan_Status', w:['WHERE  l.BrokerId = 9', "  AND  l.Status = 'Arrears';"], d:['  AND l.BrokerId = @BrokerId', '  AND l.Status = @Status']},
  none:{rows:48000, seek:SPR_SCAN, ix:'', w:['-- no WHERE left: every loan is wanted'], d:[]}};
const SPR_A = {catch:'Catch-all', rec:'RECOMPILE', dyn:'Dynamic SQL'};
let sprCAppr = 'catch', sprCGen = 0;
function sprCModel(f, a){
  const F = SPR_F[f], seekable = a !== 'catch' && F.ix;
  return {pages:a === 'catch' ? SPR_SCAN : F.seek, plan:seekable ? 'Seek' : 'Scan', ix:seekable ? F.ix : 'clustered index', rows:F.rows,
    compiles:a === 'rec' ? SPR_CALLS : 1, kept:a === 'rec' ? '0' : a === 'dyn' ? '1 (of up to 4)' : '1 (shared)'};
}
function sprCCode(f, a){
  const F = SPR_F[f], head = ['SELECT l.LoanId, l.BrokerId, l.Status, l.Amount', 'FROM   dbo.Loan AS l'];
  if (a === 'catch') return ['-- one cached plan: must be right for ANY values, NULLs included'].concat(head, ['WHERE  (@BrokerId IS NULL OR l.BrokerId = @BrokerId)', '  AND  (@Status   IS NULL OR l.Status   = @Status);']);
  if (a === 'rec') return ['-- what RECOMPILE plans: real values in, NULL checks folded away'].concat(head, F.w);
  return ['-- the string dynamic SQL built: only the filters supplied'].concat(head, ['WHERE 1 = 1'], F.d);
}
function sprCBars(f){
  $('#sprCB').innerHTML = Object.keys(SPR_A).map(a => {
    const m = sprCModel($('#sprCF').value, a), pct = Math.max(0.3, m.pages / SPR_SCAN * 100);
    return '<div class="spr-bar' + (a === sprCAppr ? ' spr-on' : '') + '"><span>' + SPR_A[a] + '</span><div class="spr-track"><div class="spr-fill' + (m.pages > SPR_F[f].seek ? ' spr-bad' : '') + '" style="width:' + pct.toFixed(1) + '%"></div></div><span>' + fmt(m.pages) + ' pages</span></div>';
  }).join('');
}
function sprCBox(m, n){
  $('#sprCS').innerHTML = sprCell('Calls run', fmt(n)) +
    sprCell('Pages read', fmt(m.pages * n), m.pages === SPR_SCAN && m.rows < 48000 ? 'bad' : 'good') +
    sprCell('Compiles', fmt(n ? Math.min(m.compiles, n) : 0), m.compiles > 1 ? 'hot' : 'good') +
    sprCell('Plans kept', m.kept);
}
function sprCVerdictText(f, a){
  const m = sprCModel(f, a), F = SPR_F[f];
  if (f === 'none') return ['', 'No filters means you really want all 48,000 loans, so every approach scans the 1,200 pages, and that is the right plan.' + (a === 'rec' ? ' RECOMPILE still pays for 1,000 compiles to find that out.' : '')];
  if (a === 'catch') return ['bad', 'Scan: all 1,200 pages read to return ' + fmt(F.rows) + ' rows, on every call. The cached plan must also work when the parameters are NULL, so it can’t seek. The other two approaches read ' + F.seek + ' pages.'];
  if (a === 'rec') return ['good', m.plan + ' on ' + m.ix + ': ' + m.pages + ' pages a call. RECOMPILE plans with the real values, so the NULL checks fold away and the index can be used. The price: 1,000 compiles for 1,000 calls, and nothing kept for reuse.'];
  return ['good', m.plan + ' on ' + m.ix + ': ' + m.pages + ' pages a call, from 1 compile. Later calls with the same filters reuse the plan; each filter combination gets its own (4 at most here). Values stay sp_executesql parameters, so there is no injection risk.'];
}
function sprCFinal(){
  const f = $('#sprCF').value, m = sprCModel(f, sprCAppr), v = sprCVerdictText(f, sprCAppr);
  sprCBars(f);
  const code = $('#sprCC'); code.textContent = sprCCode(f, sprCAppr).join('\n'); code.innerHTML = hl(code.textContent);
  sprCBox(m, SPR_CALLS);
  sprVerdict('#sprCV', v[0], v[1]);
}
seg($('#sprC .seg'), v => { sprCAppr = v; sprCGen++; sprCFinal(); });
$('#sprCF').addEventListener('change', () => { sprCGen++; sprCFinal(); });
$('#sprCGo').addEventListener('click', async () => {
  const g = ++sprCGen, m = sprCModel($('#sprCF').value, sprCAppr);
  $('#sprCV').textContent = '';
  for (let n = 0; n <= SPR_CALLS; n += 100) { sprCBox(m, n); await wait(140); if (g !== sprCGen) return; }
  sprCFinal();
});
sprCFinal();


/* ---------- strings: shared ---------- */
const stcCell = (k, v, c) => '<div><div class="k">' + k + '</div><div class="v"' + (c ? ' style="color:var(--' + c + ')"' : '') + '>' + v + '</div></div>';
const stcPill = (t, c) => '<span class="pill' + (c ? ' ' + c : '') + '">' + esc(t) + '</span>';
const stcVerdict = (sel, c, t) => { $(sel).className = 'verdict ' + c; $(sel).textContent = t; };

/* ---------- strings: one query, four rulebooks ---------- */
const STC_C = {
  ci_as:{n:'Latin1_General_CI_AS', ci:true, ai:false, bin:false},
  cs_as:{n:'Latin1_General_CS_AS', ci:false, ai:false, bin:false},
  ci_ai:{n:'Latin1_General_CI_AI', ci:true, ai:true, bin:false},
  bin2:{n:'Latin1_General_BIN2', ci:false, ai:false, bin:true}};
const STC_CT = [["'smith' = 'Smith'", 'smith', 'Smith'], ["N'José' = N'Jose'", 'José', 'Jose'], ["N'Zoë' = N'ZOE'", 'Zoë', 'ZOE'], ["'Smith' = 'Smith   '", 'Smith', 'Smith   ']];
const STC_CN = ['adam', 'Zoe', 'Émile', 'zack', 'Bob', 'Adam', 'emma'];
const STC_CV = {
  ci_as:['', 'The usual default. Capitals are ignored, so \x27smith\x27 finds Smith, and adam ties with Adam: their order isn’t guaranteed, so add a tie-breaker column to ORDER BY if it matters. Accents count, so a search for Jose misses José.'],
  cs_as:['', 'Every capital counts: WHERE Surname = \x27smith\x27 finds nothing when the row says Smith. The sort is still alphabetical; case only breaks ties, lowercase first (adam, then Adam).'],
  ci_ai:['good', 'The most forgiving rules: case and accents are both ignored, so Jose finds José and ZOE finds Zoë. Handy for a name search box. For these names the sort is the same as CI_AS.'],
  bin2:['bad', 'Raw character codes, nothing else. Every capital (A = 65 … Z = 90) sorts before every lowercase letter (a = 97), and É (201) lands after z. Cheap and predictable for codes and keys, wrong for names people read. Trailing spaces are still ignored.']};
let stcCMode = 'ci_as', stcCGen = 0;
const stcBase = s => s.normalize('NFD').replace(/[̀-ͯ]/g, '');
function stcFold(s, c){
  s = s.replace(/ +$/, '');
  if (c.bin) return s;
  if (c.ai) s = stcBase(s);
  return c.ci ? s.toLowerCase() : s;
}
const stcEq = (a, b, c) => stcFold(a, c) === stcFold(b, c);
function stcCmp(a, b, c){
  if (c.bin) return a < b ? -1 : a > b ? 1 : 0;
  const pa = stcBase(a).toLowerCase(), pb = stcBase(b).toLowerCase();
  if (pa !== pb) return pa < pb ? -1 : 1;
  if (!c.ai){
    const sa = a.normalize('NFD').toLowerCase(), sb = b.normalize('NFD').toLowerCase();
    if (sa !== sb) return (sa.length - sb.length) || (sa < sb ? -1 : 1);
  }
  if (!c.ci){
    const k = s => Array.from(s).map(ch => ch === ch.toLowerCase() ? 0 : 1).join('');
    if (k(a) !== k(b)) return k(a) < k(b) ? -1 : 1;
  }
  return 0;
}
function stcCGroups(c){
  const g = [];
  STC_CN.slice().sort((a, b) => stcCmp(a, b, c)).forEach(x => {
    const last = g[g.length - 1];
    if (last && stcCmp(last[0], x, c) === 0) last.push(x); else g.push([x]);
  });
  return g;
}
const stcChip = (x, c) => '<span class="chip stc-n">' + esc(x) + (c.bin ? '<small>' + x.charCodeAt(0) + '</small>' : '') + '</span>';
function stcCNames(upto){
  const c = STC_C[stcCMode];
  $('#stcCN').innerHTML = stcCGroups(c).slice(0, upto).map(g => g.length > 1
    ? '<span class="stc-tie">' + g.map(x => stcChip(x, c)).join('<i>=</i>') + '<i>tie</i></span>'
    : stcChip(g[0], c)).join('');
}
function stcCShow(){
  const c = STC_C[stcCMode];
  $('#stcCD').innerHTML = stcCell('Capitals', c.bin ? 'raw code' : c.ci ? 'ignored' : 'count', c.ci ? 'good' : 'hot') +
    stcCell('Accents', c.bin ? 'raw code' : c.ai ? 'ignored' : 'count', c.ai ? 'good' : 'hot') +
    stcCell('Sort', c.bin ? 'by code number' : 'alphabetical');
  $('#stcCT').innerHTML = '<thead><tr><th>Test (' + esc(c.n) + ')</th><th>Result</th></tr></thead><tbody>' +
    STC_CT.map(t => { const ok = stcEq(t[1], t[2], c); return '<tr><td>' + esc(t[0]) + '</td><td>' + stcPill(ok ? 'TRUE' : 'FALSE', ok ? 'good' : 'bad') + '</td></tr>'; }).join('') + '</tbody>';
  stcCNames(99);
  stcVerdict('#stcCV', STC_CV[stcCMode][0], STC_CV[stcCMode][1]);
}
seg($('#stcC .seg'), v => { stcCMode = v; stcCGen++; stcCShow(); });
$('#stcCGo').addEventListener('click', async () => {
  const g = ++stcCGen, c = STC_C[stcCMode], n = stcCGroups(c).length;
  $('#stcCN').innerHTML = STC_CN.map(x => stcChip(x, c)).join('');
  await wait(600); if (g !== stcCGen) return;
  for (let i = 1; i <= n; i++){ stcCNames(i); await wait(320); if (g !== stcCGen) return; }
});

/* ---------- strings: LIKE patterns, seek or scan ---------- */
const STC_LR = ['BR-5521', 'LN-5520', 'LN-5521', 'LN-5521_A', 'LN-5521_B', 'LN-55210', 'LN-55211', 'LN-5521X', 'LN-5522', 'OLD-LN-5521'];
const STC_LTOTAL = 120000, STC_LRANGE = 14;
const STC_LTOPS = ['LN-5521_A', 'LN-5521_B'];
const STC_LP = [
  {p:'LN-5521%', want:['LN-5521'].concat(STC_LTOPS), c:'', v:'A seek on the fixed text LN-5521, so only 14 rows are read. But “starts with LN-5521” also catches LN-55210, LN-55211 and LN-5521X: different loans that happen to share the first characters. For “loan 5521 and its top-ups”, write = \x27LN-5521\x27 OR LIKE \x27LN-5521[_]%\x27.'},
  {p:'LN-5521_%', want:STC_LTOPS, c:'bad', v:'5 matches, but only 2 are top-ups. The _ was meant as a real underscore, but in LIKE it means “any one character”, so the 0 in LN-55210, the 1 in LN-55211 and the X in LN-5521X all fit. No error, no warning: just 3 wrong loans.'},
  {p:'LN-5521[_]%', want:STC_LTOPS, c:'good', v:'Exactly the 2 top-ups. Inside brackets, _ is just an underscore. Still a seek on LN-5521, so still only 14 rows read.'},
  {p:'LN-5521!_%', e:'!', want:STC_LTOPS, c:'good', v:'Same answer as the brackets. ESCAPE \x27!\x27 says “the character after ! is literal”. Pick an escape character that never appears in the data.'},
  {p:'%5521', c:'bad', v:'Right answer, slow route. A leading % means the index order is no help, so SQL Server reads all 120,000 references to find 3. If “ends with” searches are common, keep the loan number in its own indexed column.'},
  {p:'%5521%', c:'bad', v:'“Contains” reads every row too: 120,000 rows read for 8 matches, on every search. On a big table that’s a full scan each time; full-text search is built for this job.'},
  {p:'LN-5521', c:'good', v:'No wildcards, so LIKE acts much like =: one seek, one row. Plain = says what you mean more clearly.'}];
let stcLGen = 0;
const stcReEsc = s => s.replace(/[.*+?^${}()|[\]\\\-\/]/g, '\\$&');
function stcLikeRe(p, e){
  let r = '';
  for (let i = 0; i < p.length; i++){
    const ch = p[i];
    if (e && ch === e){ i++; r += stcReEsc(p[i] || ''); }
    else if (ch === '%') r += '[\\s\\S]*';
    else if (ch === '_') r += '[\\s\\S]';
    else if (ch === '['){
      const j = p.indexOf(']', i + 2), body = p.slice(i + 1, j);
      r += '[' + (body[0] === '^' ? '^' + body.slice(1).replace(/[\\\[\]]/g, '\\$&') : body.replace(/[\\\[\]]/g, '\\$&')) + ']';
      i = j;
    }
    else r += stcReEsc(ch);
  }
  return new RegExp('^' + r + '$', 'i');
}
function stcLPrefix(p, e){
  let i = 0;
  while (i < p.length && '%_['.indexOf(p[i]) < 0 && p[i] !== e) i++;
  return p.slice(0, i);
}
function stcLPlan(k){
  const P = STC_LP[k], re = stcLikeRe(P.p, P.e), pre = stcLPrefix(P.p, P.e);
  const exact = pre === P.p, seek = pre.length > 0;
  const rows = STC_LR.map(ref => {
    const read = !seek || (exact ? ref.toLowerCase() === pre.toLowerCase() : ref.toLowerCase().startsWith(pre.toLowerCase()));
    const hit = read && re.test(ref);
    return {ref, read, hit, odd:hit && !!P.want && P.want.indexOf(ref) < 0};
  });
  return {P, seek, exact, rows, read:seek ? (exact ? 1 : STC_LRANGE) : STC_LTOTAL,
    hits:rows.filter(r => r.hit).length, odd:rows.filter(r => r.odd).length};
}
function stcLPaint(p, cur, done){
  $('#stcLT').innerHTML = '<thead><tr><th>Reference (sample)</th><th>Read?</th><th>Result</th></tr></thead><tbody>' +
    p.rows.map((r, i) => {
      const cls = i === cur ? 'is-cur' : !r.read ? 'stc-off' : done || i < cur ? 'in-frame' : '';
      const res = !done || !r.hit ? '' : r.odd ? stcPill('surprise', 'hot') : stcPill('match', 'good');
      return '<tr class="' + cls + '"><td class="stc-ref">' + esc(r.ref) + '</td><td>' + (r.read ? (done || i <= cur ? 'read' : '') : 'skipped') + '</td><td>' + res + '</td></tr>';
    }).join('') + '</tbody>';
}
function stcLShow(){
  const p = stcLPlan(+$('#stcLS').value);
  $('#stcLQ').innerHTML = hl('SELECT LoanId, Reference\nFROM   dbo.Loan\nWHERE  Reference LIKE \x27' + p.P.p + '\x27' + (p.P.e ? ' ESCAPE \x27' + p.P.e + '\x27' : '') + ';');
  stcLPaint(p, -1, true);
  $('#stcLB').innerHTML = stcCell('Operator', p.seek ? 'Index Seek' : 'Index Scan', p.seek ? 'good' : 'bad') +
    stcCell('Rows read (of 120,000)', fmt(p.read), p.seek ? 'good' : 'bad') +
    stcCell('Matches in sample', p.hits + (p.odd ? ' (' + p.odd + ' unwanted)' : ''), p.odd ? 'hot' : '');
  stcVerdict('#stcLV', p.P.c, p.P.v);
}
$('#stcLS').addEventListener('change', () => { stcLGen++; stcLShow(); });
$('#stcLGo').addEventListener('click', async () => {
  const g = ++stcLGen, p = stcLPlan(+$('#stcLS').value);
  $('#stcLB').innerHTML = ''; $('#stcLV').textContent = '';
  for (let i = 0; i < p.rows.length; i++){
    if (!p.rows[i].read) continue;
    stcLPaint(p, i, false); await wait(260); if (g !== stcLGen) return;
  }
  stcLShow();
});

/* ---------- strings: #temp collation conflict ---------- */
const STC_TDB = 'Latin1_General_CI_AS', STC_TSRV = {dev:'Latin1_General_CI_AS', prod:'SQL_Latin1_General_CP1_CI_AS'};
const STC_TBIG = 200000, STC_TSMALL = 50;
const STC_TV = {
  plain:{dev:['', 'Works on your laptop: tempdb and the database both use Latin1_General_CI_AS, so there’s nothing to argue about. Now switch to Production and run the very same script.'],
    prod:['bad', 'Msg 468. #Names.Surname got tempdb’s SQL_Latin1_General_CP1_CI_AS, and Borrower.Surname has Latin1_General_CI_AS. Neither side wins, so SQL Server refuses to guess which rules to compare by. Nothing comes back.']},
  col:['good', 'Works everywhere. DATABASE_DEFAULT gives the column the current database’s collation, whatever tempdb uses, so the join compares like with like and seeks the Surname index: about 50 rows read.'],
  tmp:['good', 'Works everywhere, and still a seek. COLLATE on the #Names side converts only the 50 small-table values. Borrower.Surname keeps its own rules, so its index stays useful.'],
  bor:['bad', 'Runs, but slowly, on both servers. Converting Borrower.Surname to another collation means every one of its 200,000 values is compared under rules its index isn’t sorted by, so the seek becomes a scan. Same answer, 4,000 times the rows.'],
  into:['good', 'Works everywhere. SELECT ... INTO copies the source column’s collation (the database’s Latin1_General_CI_AS) along with its type, so there’s no conflict and the join seeks.']};
let stcTWhere = 'prod', stcTGen = 0;
function stcTPlan(k, where){
  const colColl = k === 'col' || k === 'into' ? STC_TDB : STC_TSRV[where];
  let cond = 'b.Surname = n.Surname', cmp = STC_TDB, seek = true, err = false;
  if (k === 'tmp') cond = 'b.Surname = n.Surname COLLATE DATABASE_DEFAULT';
  else if (k === 'bor'){ cond = 'b.Surname COLLATE SQL_Latin1_General_CP1_CI_AS = n.Surname'; cmp = STC_TSRV.prod; seek = false; }
  else if (colColl !== STC_TDB) err = true;
  const L = [];
  if (k === 'into') L.push({src:'SELECT Surname INTO #Names FROM dbo.NameImport;', pill:[colColl, 'good']});
  else {
    L.push({src:'CREATE TABLE #Names (Surname VARCHAR(50)' + (k === 'col' ? ' COLLATE DATABASE_DEFAULT' : '') + ');', pill:[colColl, colColl === STC_TDB ? 'good' : 'hot']});
    L.push({src:'INSERT #Names (Surname) SELECT Surname FROM dbo.NameImport;', pill:[STC_TSMALL + ' rows', 'good']});
  }
  L.push(err ? {src:'SELECT b.BorrowerId FROM #Names AS n JOIN dbo.Borrower AS b ON ' + cond + ';', pill:['Msg 468', 'bad'], err:true,
      m:'Msg 468: Cannot resolve the collation conflict between "' + colColl + '" and "' + STC_TDB + '" in the equal to operation.'}
    : {src:'SELECT b.BorrowerId FROM #Names AS n JOIN dbo.Borrower AS b ON ' + cond + ';', pill:[seek ? 'Index Seek' : 'Index Scan', seek ? 'good' : 'hot']});
  return {L, colColl, cmp, seek, err, read:err ? 0 : seek ? STC_TSMALL : STC_TBIG};
}
function stcTPaint(p, upto){
  $('#stcTL').innerHTML = p.L.map((s, i) => {
    const done = upto === undefined || i < upto, cur = upto === i;
    const cls = cur ? 'run' : !done ? '' : s.err ? 'err' : 'ok';
    const pill = cur ? stcPill('running') : done ? stcPill(s.pill[0], s.pill[1]) : '';
    return '<div class="stmt ' + cls + '"><span class="src">' + hl(s.src) + '</span>' + pill + (done && s.m ? '<div class="stc-m">' + esc(s.m) + '</div>' : '') + '</div>';
  }).join('');
}
function stcTFinal(){
  const k = $('#stcTS').value, p = stcTPlan(k, stcTWhere), v = k === 'plain' ? STC_TV.plain[stcTWhere] : STC_TV[k];
  stcTPaint(p);
  $('#stcTB').innerHTML = stcCell('#Names.Surname', p.colColl, p.colColl === STC_TDB ? 'good' : 'hot') +
    stcCell('Compared using', p.err ? 'conflict: no rule' : p.cmp, p.err ? 'bad' : '') +
    stcCell('Borrower rows read', p.err ? '0 (failed)' : fmt(p.read), p.err ? 'bad' : p.seek ? 'good' : 'bad');
  stcVerdict('#stcTV', v[0], v[1]);
}
seg($('#stcT .seg'), v => { stcTWhere = v; stcTGen++; stcTFinal(); });
$('#stcTS').addEventListener('change', () => { stcTGen++; stcTFinal(); });
$('#stcTGo').addEventListener('click', async () => {
  const g = ++stcTGen, p = stcTPlan($('#stcTS').value, stcTWhere);
  $('#stcTB').innerHTML = ''; $('#stcTV').textContent = '';
  for (let i = 0; i < p.L.length; i++){ stcTPaint(p, i); await wait(550); if (g !== stcTGen) return; }
  stcTFinal();
});

stcCShow();
stcLShow();
stcTFinal();


/* ---------- XML: shared ---------- */
const xmxCell = (k, v, c) => '<div><div class="k">' + k + '</div><div class="v"' + (c ? ' style="color:var(--' + c + ')"' : '') + '>' + v + '</div></div>';
function xmxPaintLine(s){
  return esc(s).replace(/(&lt;\/?)([A-Za-z_][\w:.-]*)|([A-Za-z_][\w:.-]*)="([^"]*)"/g, (m, lt, tag, an, av) =>
    lt ? lt + '<span class="xmx-t">' + tag + '</span>' : '<span class="xmx-a">' + an + '</span>=<span class="xmx-s">"' + av + '"</span>');
}
function xmxView(el, lines, marks){
  el.innerHTML = '<div class="xmx-lines">' + lines.map((s, i) => '<span class="xmx-ln' + (marks[i] ? ' xmx-' + marks[i] : '') + '">' + xmxPaintLine(s) + '</span>').join('') + '</div>';
}

/* ---------- XML: reading with value / nodes / exist / query ---------- */
const XMX_DOC = [
  '<Response RequestId="VR-2041">',
  '  <Property>',
  '    <Address>12 Wattle St, Springfield</Address>',
  '  </Property>',
  '  <Valuation>',
  '    <Valuer>Sam Lee</Valuer>',
  '    <Amount currency="AUD">650000</Amount>',
  '    <Date>2026-11-20</Date>',
  '  </Valuation>',
  '  <Comparables>',
  '    <Sale id="C1"><Address>8 Wattle St</Address><Price>640000</Price></Sale>',
  '    <Sale id="C2"><Address>21 Banksia Rd</Address><Price>655000</Price></Sale>',
  '    <Sale id="C3"><Address>4 Gum Ct</Address><Price>672000</Price></Sale>',
  '  </Comparables>',
  '</Response>'];
const XMX_RQ = {
  amount:{sql:"SELECT @x.value('(/Response/Valuation/Amount)[1]', 'DECIMAL(12,2)') AS Amount;",
    walk:[0, 4], hit:[6], cols:['Amount'], rows:[['650000.00']], kind:'one value', c:'good',
    v:'One value, as a real DECIMAL you can add up and compare. The path walked Response → Valuation → Amount, and [1] took the first (and only) match.'},
  attr:{sql:"SELECT @x.value('(/Response/Valuation/Amount/@currency)[1]', 'CHAR(3)') AS Currency;",
    walk:[0, 4], hit:[6], cols:['Currency'], rows:[['AUD']], kind:'one value', c:'good',
    v:'@currency reads the attribute on the Amount tag, not the text inside it. Same tag, different part.'},
  nodes:{sql:"SELECT s.n.value('@id', 'VARCHAR(10)')                   AS SaleId,\n       s.n.value('(Address/text())[1]', 'NVARCHAR(100)') AS Address,\n       s.n.value('(Price/text())[1]', 'DECIMAL(12,2)')   AS Price\nFROM @x.nodes('/Response/Comparables/Sale') AS s(n);",
    walk:[0, 9], hit:[10, 11, 12], step:true, cols:['SaleId', 'Address', 'Price'],
    rows:[['C1', '8 Wattle St', '640000.00'], ['C2', '21 Banksia Rd', '655000.00'], ['C3', '4 Gum Ct', '672000.00']], kind:'3 rows', c:'good',
    v:'nodes() gave one row per Sale tag, then value() read each one, with paths relative to that Sale. Three sales in, three rows out. On a table column you write CROSS APPLY r.Doc.nodes(...) instead.'},
  exist:{sql:"SELECT @x.exist('/Response/Comparables/Sale[Price > 660000]') AS AnyOver660k;",
    walk:[0, 9, 10, 11], hit:[12], cols:['AnyOver660k'], rows:[['1']], kind:'BIT', c:'good',
    v:'The [ ] after Sale is a filter: only sales with a Price over 660,000. C3 sold for 672,000, so exist() returns 1. In a WHERE, write exist(...) = 1.'},
  query:{sql:"SELECT @x.query('/Response/Comparables/Sale[@id=\"C2\"]') AS SaleXml;",
    walk:[0, 9, 10], hit:[11], cols:['SaleXml'], rows:[['<Sale id="C2"><Address>21 Banksia Rd</Address><Price>655000</Price></Sale>']], xml:true, kind:'xml', c:'good',
    v:'query() returns XML, not a SQL value: the whole Sale tag with everything inside. Good for storing or passing on a piece; you can’t add it up.'},
  typo:{sql:"SELECT @x.value('(/Response/Valuation/Ammount)[1]', 'DECIMAL(12,2)') AS Amount;",
    walk:[0, 4], miss:[5, 6, 7], cols:['Amount'], rows:[[null]], kind:'NULL', c:'bad',
    v:'NULL, and no error. There is no Ammount tag, so the path matches nothing, and value() of nothing is NULL. A typo, the wrong case (/response) or a missing namespace all look exactly like this.'},
  noone:{sql:"SELECT @x.value('/Response/Valuation/Amount', 'DECIMAL(12,2)') AS Amount;",
    walk:[], err:"Msg 2389: XQuery [value()]: \x27value()\x27 requires a singleton (or empty sequence), found operand of type \x27xdt:untypedAtomic *\x27", kind:'error', c:'',
    v:'Refused before reading a single tag. SQL Server can’t prove the path gives at most one Amount, so value() won’t run. Wrap it: (/Response/Valuation/Amount)[1].'},
  type:{sql:"SELECT @x.value('(/Response/Valuation/Valuer)[1]', 'INT') AS Valuer;",
    walk:[0, 4], hit:[5], err:"Msg 245: Conversion failed when converting the nvarchar value \x27Sam Lee\x27 to data type int.", kind:'error', c:'',
    v:'The path was fine and found Sam Lee, but Sam Lee can’t become an INT, so the whole query fails. The second argument of value() is the SQL type you want back: match it to the data.'}
};
let xmxRGen = 0;
function xmxRMarks(q, upto){
  const m = {};
  q.walk.forEach(i => m[i] = 'walk');
  (q.hit || []).forEach((i, k) => { if (upto === undefined || k < upto) m[i] = 'hit'; });
  (q.miss || []).forEach(i => m[i] = 'miss');
  return m;
}
function xmxROut(q, out){
  if (out === 'err') return '<b>Messages</b><span class="xmx-err">' + esc(q.err) + '</span>';
  if (out === 'run') return '<b>Results</b><span class="xmx-dim">running…</span>';
  const cell = v => v === null ? '<td class="xmx-null">NULL</td>' : '<td>' + (q.xml ? '<span class="xmx-xml">' + esc(v) + '</span>' : esc(v)) + '</td>';
  return '<b>Results</b><div class="tbl-wrap"><table class="grid"><thead><tr>' + q.cols.map(c => '<th>' + c + '</th>').join('') + '</tr></thead><tbody>' +
    q.rows.slice(0, out).map(r => '<tr>' + r.map(cell).join('') + '</tr>').join('') + '</tbody></table></div>';
}
function xmxRPaint(q, marks, out){
  xmxView($('#xmxRX'), XMX_DOC, marks);
  $('#xmxRC').innerHTML = hl(q.sql);
  $('#xmxRO').innerHTML = xmxROut(q, out);
}
function xmxRFinal(){
  const q = XMX_RQ[$('#xmxRS').value];
  xmxRPaint(q, xmxRMarks(q), q.err ? 'err' : q.rows.length);
  const n = q.err ? 0 : q.rows.length;
  $('#xmxRT').innerHTML = xmxCell('Rows back', String(n), q.err ? 'bad' : '') +
    xmxCell('What you get', q.kind, q.kind === 'NULL' ? 'hot' : q.err ? 'bad' : 'good') +
    xmxCell('Error?', q.err ? q.err.split(':')[0] : 'none', q.err ? 'bad' : q.kind === 'NULL' ? 'hot' : '');
  $('#xmxRV').className = 'verdict ' + q.c; $('#xmxRV').textContent = q.v;
}
$('#xmxRS').addEventListener('change', () => { xmxRGen++; xmxRFinal(); });
$('#xmxRGo').addEventListener('click', async () => {
  const g = ++xmxRGen, q = XMX_RQ[$('#xmxRS').value], m = {};
  $('#xmxRT').innerHTML = ''; $('#xmxRV').textContent = '';
  xmxRPaint(q, m, 'run');
  for (const i of q.walk){ await wait(380); if (g !== xmxRGen) return; m[i] = 'walk'; xmxRPaint(q, m, 'run'); }
  const hits = q.hit || [];
  for (let k = 0; k < hits.length; k++){
    await wait(380); if (g !== xmxRGen) return;
    m[hits[k]] = 'hit'; xmxRPaint(q, m, q.step ? k + 1 : 'run');
  }
  if (q.miss){ await wait(380); if (g !== xmxRGen) return; q.miss.forEach(i => m[i] = 'miss'); xmxRPaint(q, m, 'run'); }
  await wait(450); if (g !== xmxRGen) return;
  xmxRFinal();
});

/* ---------- XML: namespaces ---------- */
const XMX_NS = 'urn:example:valuation:v1';
const xmxNDoc = ns => [
  '<Response' + (ns ? ' xmlns="' + XMX_NS + '"' : '') + '>',
  '  <Valuation>',
  '    <Valuer>Sam Lee</Valuer>',
  '    <Amount currency="AUD">650000</Amount>',
  '  </Valuation>',
  '  <Comparables>',
  '    <Sale id="C1"><Price>640000</Price></Sale>',
  '    <Sale id="C2"><Price>655000</Price></Sale>',
  '    <Sale id="C3"><Price>672000</Price></Sale>',
  '  </Comparables>',
  '</Response>'];
const XMX_NHIT = {0:'walk', 1:'walk', 2:'hit', 3:'hit', 5:'walk', 6:'hit', 7:'hit', 8:'hit'};
let xmxNXml = 'ns', xmxNQ = 'none', xmxNGen = 0;
const xmxNMatch = (xml, q) => q === 'wild' || (xml === 'ns') === (q === 'decl');
function xmxNSql(q){
  const w = q === 'wild', p = s => w ? s.replace(/\/(?=[A-Z])/g, '/*:') : s;
  const pre = q === 'decl' ? "WITH XMLNAMESPACES (DEFAULT '" + XMX_NS + "')\n" : '';
  return pre + "SELECT @x.value('(" + p('/Response/Valuation/Amount') + "/text())[1]', 'DECIMAL(12,2)') AS Amount,\n" +
    "       @x.value('(" + p('/Response/Valuation/Valuer') + "/text())[1]', 'NVARCHAR(100)') AS Valuer;\n\n" +
    pre + "SELECT s.n.value('@id', 'VARCHAR(10)') AS SaleId\nFROM @x.nodes('" + p('/Response/Comparables/Sale') + "') AS s(n);";
}
function xmxNResult(xml, q){
  const ok = xmxNMatch(xml, q);
  return {ok, amount:ok ? '650000.00' : null, valuer:ok ? 'Sam Lee' : null, sales:ok ? 3 : 0};
}
const XMX_NV = {
  ns_none:['bad', 'Every value is NULL and nodes() found 0 sales, with no error and no warning. The tags are really “Response from urn:example:valuation:v1”; the query asked for plain “Response”, which isn’t there. This is the most common XML bug in production.'],
  ns_decl:['good', 'WITH XMLNAMESPACES (DEFAULT ...) puts every tag name in the query into the message’s namespace. Names match, values come back. @id needs no prefix: a default namespace never applies to attributes.'],
  plain_none:['good', 'No namespace in the message, none in the query: the names match exactly. 650000.00, Sam Lee and 3 sales.'],
  plain_decl:['bad', 'NULLs again, the other way round. The query now asks for “Response from urn:example:valuation:v1”, but this message has plain tags. The namespace must match the message exactly, so test with a real sample from the sender.'],
  wild:['', 'Works either way: *: means “any namespace”. Fine for a quick look, but it can’t tell v1 from a future v2 message whose fields mean something else, so production code should name the namespace.']
};
function xmxNPaint(marks){ xmxView($('#xmxNX'), xmxNDoc(xmxNXml === 'ns'), marks); }
function xmxNFinal(){
  const r = xmxNResult(xmxNXml, xmxNQ), v = XMX_NV[xmxNQ === 'wild' ? 'wild' : xmxNXml + '_' + xmxNQ];
  xmxNPaint(r.ok ? XMX_NHIT : {0:'miss'});
  $('#xmxNC').innerHTML = hl(xmxNSql(xmxNQ));
  const nsOf = t => '<code>Response</code><code>' + t + '</code>';
  $('#xmxNM').innerHTML = '<div><div class="k">Top tag in the XML</div>' + nsOf(xmxNXml === 'ns' ? 'namespace: <span class="xmx-ns">' + XMX_NS + '</span>' : 'namespace: none') + '</div>' +
    '<div><div class="k">Query asks for</div>' + nsOf(xmxNQ === 'wild' ? 'namespace: <span class="xmx-any">any</span>' : xmxNQ === 'decl' ? 'namespace: <span class="xmx-ns">' + XMX_NS + '</span>' : 'namespace: none') + '</div>';
  const nul = '<span class="xmx-null">NULL</span>';
  $('#xmxNT').innerHTML = xmxCell('Amount', r.amount === null ? nul : r.amount, r.ok ? 'good' : '') +
    xmxCell('Valuer', r.valuer === null ? nul : r.valuer, r.ok ? 'good' : '') +
    xmxCell('Sales found', String(r.sales), r.ok ? 'good' : 'bad');
  $('#xmxNV').className = 'verdict ' + v[0]; $('#xmxNV').textContent = v[1];
}
const xmxNSegs = $$('#xmxN .seg');
seg(xmxNSegs[0], v => { xmxNXml = v; xmxNGen++; xmxNFinal(); });
seg(xmxNSegs[1], v => { xmxNQ = v; xmxNGen++; xmxNFinal(); });
$('#xmxNGo').addEventListener('click', async () => {
  const g = ++xmxNGen, ok = xmxNMatch(xmxNXml, xmxNQ), m = {};
  $('#xmxNT').innerHTML = ''; $('#xmxNV').textContent = '';
  xmxNPaint(m);
  await wait(300); if (g !== xmxNGen) return;
  m[0] = 'walk'; xmxNPaint(m);
  await wait(550); if (g !== xmxNGen) return;
  if (ok){
    for (const i of [1, 2, 3, 5, 6, 7, 8]){ m[i] = XMX_NHIT[i]; xmxNPaint(m); await wait(260); if (g !== xmxNGen) return; }
  } else { m[0] = 'miss'; xmxNPaint(m); await wait(450); if (g !== xmxNGen) return; }
  xmxNFinal();
});

/* ---------- XML: building with FOR XML PATH ---------- */
const XMX_BL = [
  {id:5521, amt:'450000.00', br:'17', pay:[['2026-10-01', '2950.00'], ['2026-11-01', '2950.00']]},
  {id:5522, amt:'320000.00', br:null, pay:[['2026-11-01', '2100.00']]}];
const XMX_XSI = 'xmlns:xsi="http://www.w3.org/2001/XMLSchema-instance"';
const xmxBOpt = {id:'el', nul:'drop', root:'off', pay:'none'};
function xmxBSql(o){
  const cols = [o.id === 'at' ? "l.LoanId AS '@Id'" : 'l.LoanId', 'l.Amount', 'l.BrokerId'];
  if (o.pay !== 'none') cols.push("(SELECT p.PaidOn, p.Amount\n        FROM dbo.LoanPayment AS p\n        WHERE p.LoanId = l.LoanId\n        ORDER BY p.PaidOn\n        FOR XML PATH('Payment')" + (o.pay === 'type' ? ', TYPE' : '') + ') AS Payments');
  return 'SELECT ' + cols.join(',\n       ') + '\nFROM dbo.Loan AS l\nORDER BY l.LoanId\nFOR XML PATH(\x27Loan\x27)' +
    (o.root === 'on' ? ", ROOT('Loans')" : '') + (o.nul === 'nil' ? ', ELEMENTS XSINIL' : '') + ';';
}
function xmxBGen(o){
  const out = [], root = o.root === 'on', nil = o.nul === 'nil', p0 = root ? '  ' : '', p1 = p0 + '  ';
  if (root) out.push({s:'<Loans' + (nil ? ' ' + XMX_XSI : '') + '>'});
  XMX_BL.forEach(l => {
    out.push({s:p0 + '<Loan' + (o.id === 'at' ? ' Id="' + l.id + '"' : '') + (nil && !root ? ' ' + XMX_XSI : '') + '>'});
    if (o.id === 'el') out.push({s:p1 + '<LoanId>' + l.id + '</LoanId>'});
    out.push({s:p1 + '<Amount>' + l.amt + '</Amount>'});
    if (l.br !== null) out.push({s:p1 + '<BrokerId>' + l.br + '</BrokerId>'});
    else if (nil) out.push({s:p1 + '<BrokerId xsi:nil="true" />', k:'nil'});
    if (o.pay !== 'none'){
      const inner = l.pay.map(p => '<Payment><PaidOn>' + p[0] + '</PaidOn><Amount>' + p[1] + '</Amount></Payment>');
      if (o.pay === 'text') out.push({s:p1 + '<Payments>' + inner.join('').replace(/</g, '&lt;').replace(/>/g, '&gt;') + '</Payments>', k:'esc'});
      else { out.push({s:p1 + '<Payments>'}); inner.forEach(x => out.push({s:p1 + '  ' + x})); out.push({s:p1 + '</Payments>'}); }
    }
    out.push({s:p0 + '</Loan>'});
  });
  if (root) out.push({s:'</Loans>'});
  return out;
}
function xmxBVerdict(o){
  let c, t;
  if (o.pay === 'text'){ c = 'bad'; t = 'The payments arrived as text, not tags. Without TYPE the subquery returns NVARCHAR, so the outer FOR XML escapes every < as &lt; and the receiver gets one long string. Add , TYPE to the inner FOR XML.'; }
  else if (o.root === 'off'){ c = ''; t = 'Two <Loan> tags with nothing around them: a fragment. SQL Server’s xml type accepts that, but a proper document has exactly one top tag, and many receivers reject this. Add ROOT(\x27Loans\x27).'; }
  else { c = 'good'; t = 'One <Loans> root, one <Loan> per row' + (o.pay === 'type' ? ', each loan’s payments nested as real tags' : '') + '. Ready to send.'; }
  t += o.nul === 'nil' ? ' Loan 5522 now says “BrokerId is NULL” out loud with xsi:nil="true", and FOR XML declares the xsi namespace for you.' : ' Loan 5522 has no BrokerId tag at all: FOR XML leaves NULL columns out.';
  if (o.id === 'at') t += ' LoanId is now the Id attribute on each Loan tag.';
  return {c, t};
}
function xmxBRender(){
  const o = xmxBOpt, lines = xmxBGen(o), v = xmxBVerdict(o);
  $('#xmxBC').innerHTML = hl(xmxBSql(o));
  $('#xmxBX').innerHTML = lines.map(x => { const h = xmxPaintLine(x.s); return x.k ? '<span class="xmx-' + x.k + '">' + h + '</span>' : h; }).join('\n');
  $('#xmxBT').innerHTML = xmxCell('Top-level tags', o.root === 'on' ? '1: Loans' : '2: Loan, Loan', o.root === 'on' ? 'good' : 'hot') +
    xmxCell('LoanId is', o.id === 'at' ? 'an attribute' : 'a tag') +
    xmxCell('5522 BrokerId', o.nul === 'nil' ? 'xsi:nil' : 'left out', o.nul === 'nil' ? '' : 'hot') +
    xmxCell('Payments', o.pay === 'none' ? '–' : o.pay === 'text' ? 'escaped text' : 'real tags', o.pay === 'text' ? 'bad' : o.pay === 'type' ? 'good' : '');
  $('#xmxBV').className = 'verdict ' + v.c; $('#xmxBV').textContent = v.t;
}
const xmxBSegs = $$('#xmxB .seg');
['id', 'nul', 'root', 'pay'].forEach((k, i) => seg(xmxBSegs[i], v => { xmxBOpt[k] = v; xmxBRender(); }));

xmxRFinal();
xmxNFinal();
xmxBRender();


/* ---------- JSON: shared ---------- */
const jsnCell = (k, v, c) => '<div><div class="k">' + k + '</div><div class="v"' + (c ? ' style="color:var(--' + c + ')"' : '') + '>' + v + '</div></div>';
// colours JSON text: keys, strings, numbers, true/false/null
const jsnJ = s => esc(s).replace(/("(?:[^"\\]|\\.)*")(\s*:)?|\b(true|false|null)\b|(-?\b\d+(?:\.\d+)?\b)/g,
  (m, str, colon, lit, num) => str ? (colon ? '<span class="tk-var">' + str + '</span>' + colon : '<span class="tk-str">' + str + '</span>')
    : lit ? '<span class="tk-kw">' + lit + '</span>' : '<span class="tk-num">' + num + '</span>');

/* ---------- JSON: JSON_VALUE vs JSON_QUERY, lax vs strict ---------- */
const JSN_DOC = [
  {t:'{', o:'$'},
  {t:'  "loanId": 5521,', o:'$.loanId'},
  {t:'  "status": "Submitted",', o:'$.status'},
  {t:'  "amount": 450000.00,', o:'$.amount'},
  {t:'  "firstHome": true,', o:'$.firstHome'},
  {t:'  "settledDate": null,', o:'$.settledDate'},
  {t:'  "address": {', o:'$.address'},
  {t:'    "street": "12 Smith St",', o:'$.address.street'},
  {t:'    "suburb": "Parramatta",', o:'$.address.suburb'},
  {t:'    "state": "NSW"', o:'$.address.state'},
  {t:'  },', o:'$.address'},
  {t:'  "broker": { "id": 17, "name": "Harbour Loans" },', o:'$.broker', one:true},
  {t:'  "applicants": [', o:'$.applicants'},
  {t:'    { "name": "Mia Chen", "income": 98000 },', o:'$.applicants[0]', one:true},
  {t:'    { "name": "Sam Chen", "income": 74000 }', o:'$.applicants[1]', one:true},
  {t:'  ]', o:'$.applicants'},
  {t:'}', o:'$'}];
const JSN_AT = {
  '$.status':{k:'scalar', d:'a string', v:'Submitted'},
  '$.amount':{k:'scalar', d:'a number', v:'450000.00'},
  '$.firstHome':{k:'scalar', d:'true / false', v:'true'},
  '$.address.suburb':{k:'scalar', d:'a string', v:'Parramatta'},
  '$.applicants[1].name':{k:'scalar', d:'a string', v:'Sam Chen'},
  '$.address':{k:'object', d:'an object', v:'{"street":"12 Smith St","suburb":"Parramatta","state":"NSW"}'},
  '$.applicants':{k:'array', d:'an array', v:'[{"name":"Mia Chen","income":98000},{"name":"Sam Chen","income":74000}]'},
  '$.applicants[0]':{k:'object', d:'an object', v:'{"name":"Mia Chen","income":98000}'},
  '$.settledDate':{k:'null', d:'JSON null'},
  '$.Status':{k:'missing', d:'nothing', near:'$.status'},
  '$.brokerNote':{k:'missing', d:'nothing'}};
const JSN_ERR = {
  miss:'Msg 13608: Property cannot be found on the specified JSON path.',
  scal:'Msg 13623: Scalar value cannot be found in the specified JSON path.',
  obj:'Msg 13624: Object or array cannot be found in the specified JSON path.'};
let jsnRFn = 'v', jsnRMode = 'lax', jsnRGen = 0;
function jsnREval(path, fn, mode){
  const a = JSN_AT[path], strict = mode === 'strict';
  if (a.k === 'missing') return strict ? {err:JSN_ERR.miss} : {nul:true};
  if (fn === 'v'){
    if (a.k === 'scalar') return {val:a.v};
    if (a.k === 'null') return {nul:true};
    return strict ? {err:JSN_ERR.scal} : {nul:true};
  }
  if (a.k === 'object' || a.k === 'array') return {val:a.v, json:true};
  return strict ? {err:JSN_ERR.obj} : {nul:true};
}
const jsnUnder = (o, p) => o === p || o.startsWith(p + '.') || o.startsWith(p + '[');
const jsnHit = (L, p) => p === '$' || (p !== '' && (jsnUnder(L.o, p) || (!!L.one && jsnUnder(p, L.o))));
// '$.applicants[1].name' -> ['$', '$.applicants', '$.applicants[1]', '$.applicants[1].name']
function jsnRSteps(path){
  const out = ['$']; let cur = '$';
  (path.slice(1).match(/\.[A-Za-z]+|\[\d+\]/g) || []).forEach(s => { cur += s; out.push(cur); });
  return out;
}
const jsnRFound = p => JSN_DOC.some(L => L.o !== '$' && jsnHit(L, p));
function jsnRPaint(p, cls, near){
  $('#jsnRD').innerHTML = JSN_DOC.map(L => '<div class="jsn-ln' + (jsnHit(L, p) ? ' ' + cls : '') + (near && L.o === near ? ' jsn-near' : '') + '"><code>' + jsnJ(L.t) + '</code></div>').join('');
}
function jsnRVerdict(path, fn, mode, r){
  const a = JSN_AT[path], F = fn === 'v' ? 'JSON_VALUE' : 'JSON_QUERY', name = path.slice(2);
  if (r.err){
    if (a.k === 'missing') return {c:'good', t:'An error, and that is the point. strict refuses to pretend: there is no property called ' + name + (a.near ? ' (the document has status, with a small s)' : '') + ', so it stops instead of handing back a NULL that looks like an empty value.'};
    if (a.k === 'null') return {c:'', t:'An error. settledDate exists, but its value is null, which is not an object or array, so strict JSON_QUERY complains. Use JSON_VALUE for single values: it returns NULL here without an error, in both modes.'};
    return {c:'good', t:'An error, and a helpful one: strict tells you that you sent the wrong function. ' + (fn === 'v' ? 'This is ' + a.d + ', so ask JSON_QUERY for it.' : 'This is ' + a.d + ', a single value, so ask JSON_VALUE for it.')};
  }
  if (r.nul){
    if (a.k === 'missing') return {c:'bad', t:'NULL, with no warning. ' + (a.near ? 'Paths are case-sensitive: the document says status (highlighted), not Status. ' : 'There is no brokerNote in this document. ') + 'lax mode makes a missing property look exactly like an empty one, which is how typos hide.'};
    if (a.k === 'null') return {c:'', t:'NULL. The property exists, but its value is JSON null, so you get SQL NULL. In lax mode you can’t tell this from a missing property; strict can (missing raises an error, null doesn’t), and so can JSON_PATH_EXISTS on SQL Server 2022+.'};
    return {c:'bad', t:'NULL, but the value is right there! ' + F + (fn === 'v' ? ' only returns single values, so in lax mode it quietly gives NULL for ' + a.d + '. Use JSON_QUERY.' : ' only returns objects and arrays, so in lax mode it quietly gives NULL for ' + a.d + '. Use JSON_VALUE.')};
  }
  if (r.json) return {c:'good', t:'JSON_QUERY returned the whole ' + (a.k === 'array' ? 'array' : 'object') + ' as JSON text, NVARCHAR(MAX). To turn ' + (a.k === 'array' ? 'its items into rows' : 'its properties into columns') + ', use OPENJSON ... WITH (next section).'};
  return {c:'good', t:'JSON_VALUE found a single value and returned it as text: ' + r.val + '. ' + (a.d === 'a number' ? 'Even the number is text now (NVARCHAR), so CAST it before maths or comparisons.' : a.d === 'true / false' ? 'JSON true comes back as the text true, not a BIT, so compare it to N\x27true\x27 or convert it.' : 'Mode doesn’t matter when the value is found.')};
}
function jsnRFinal(){
  const path = $('#jsnRP').value, a = JSN_AT[path], r = jsnREval(path, jsnRFn, jsnRMode), F = jsnRFn === 'v' ? 'JSON_VALUE' : 'JSON_QUERY';
  jsnRPaint(r.nul && a.k === 'missing' ? '' : path, 'jsn-on', a.near);
  $('#jsnRQ').innerHTML = hl('SELECT ' + F + '(@doc, \x27' + (jsnRMode === 'strict' ? 'strict ' : '') + path + '\x27) AS result;' + (jsnRMode === 'lax' ? '\n-- no prefix = lax, the default' : ''));
  $('#jsnRO').innerHTML = '<b>result</b>' + (r.err ? '<span class="jsn-e">' + esc(r.err) + '</span>' : r.nul ? '<span class="jsn-null">NULL</span>' : '<span>' + (r.json ? jsnJ(r.val) : esc(r.val)) + '</span>');
  $('#jsnRS').innerHTML = jsnCell('Found at path', a.d, a.k === 'missing' ? 'bad' : '') +
    jsnCell(F + ' wants', jsnRFn === 'v' ? 'one value' : 'object / array') +
    jsnCell('You get', r.err ? 'an error' : r.nul ? 'NULL' : jsnRFn === 'v' ? 'NVARCHAR(4000)' : 'NVARCHAR(MAX)', r.err ? 'bad' : r.nul ? 'hot' : 'good');
  const v = jsnRVerdict(path, jsnRFn, jsnRMode, r);
  $('#jsnRV').className = 'verdict ' + v.c; $('#jsnRV').textContent = v.t;
}
seg($('#jsnRF'), v => { jsnRFn = v; jsnRGen++; jsnRFinal(); });
seg($('#jsnRM'), v => { jsnRMode = v; jsnRGen++; jsnRFinal(); });
$('#jsnRP').addEventListener('change', () => { jsnRGen++; jsnRFinal(); });
$('#jsnRGo').addEventListener('click', async () => {
  const g = ++jsnRGen, steps = jsnRSteps($('#jsnRP').value);
  $('#jsnRO').innerHTML = '<b>result</b><span class="jsn-null">walking…</span>'; $('#jsnRS').innerHTML = ''; $('#jsnRV').textContent = '';
  for (const p of steps){
    const ok = p === '$' || jsnRFound(p);
    jsnRPaint(ok ? p : '', 'jsn-cur');
    $('#jsnRO').innerHTML = '<b>result</b><span class="' + (ok ? 'jsn-null' : 'jsn-e') + '">' + esc(p) + (ok ? '  found' : '  not found') + '</span>';
    await wait(650); if (g !== jsnRGen) return;
    if (!ok) break;
  }
  jsnRFinal();
});

/* ---------- JSON: FOR JSON builder ---------- */
const JSN_ROWS = [
  {LoanId:5521, Amount:'450000.00', Status:'Approved', Name:'Mia Chen', Email:'mia@example.com', BrokerId:17},
  {LoanId:5522, Amount:'312500.50', Status:'Draft', Name:'Sam Patel', Email:null, BrokerId:null}];
let jsnBNames = 'flat', jsnBRows = 'all', jsnBGen = 0;
const jsnBOpt = {root:false, nulls:false, nowrap:false};
// nodes: {o:[[key,node]]} object, {a:[node]} array, {n:'1'} number, {s:'x'} string, {z:1} null
function jsnBRow(r, dot, nulls){
  const o = [], add = (list, k, v, num) => { if (v === null){ if (nulls) list.push([k, {z:1}]); } else list.push([k, num ? {n:String(v)} : {s:v}]); };
  add(o, 'LoanId', r.LoanId, true); add(o, 'Amount', r.Amount, true); add(o, 'Status', r.Status);
  if (dot){ const b = []; add(b, 'Name', r.Name); add(b, 'Email', r.Email); o.push(['Borrower', {o:b}]); }
  else { add(o, 'BorrowerName', r.Name); add(o, 'BorrowerEmail', r.Email); }
  add(o, 'BrokerId', r.BrokerId, true);
  return {o};
}
function jsnS(n){
  if (n.z) return 'null';
  if (n.n !== undefined) return n.n;
  if (n.s !== undefined) return '"' + n.s + '"';
  if (n.a) return '[' + n.a.map(jsnS).join(',') + ']';
  return '{' + n.o.map(p => '"' + p[0] + '":' + jsnS(p[1])).join(',') + '}';
}
function jsnP(n, ind){
  const i2 = ind + '  ';
  if (n.a) return '[\n' + n.a.map(x => i2 + jsnP(x, i2)).join(',\n') + '\n' + ind + ']';
  if (n.o) return '{\n' + n.o.map(p => i2 + '"' + p[0] + '": ' + jsnP(p[1], i2)).join(',\n') + '\n' + ind + '}';
  return jsnS(n);
}
function jsnBBuild(names, rows, opt, upto){
  if (opt.root && opt.nowrap) return {err:'ROOT and WITHOUT_ARRAY_WRAPPER cannot be used together in FOR JSON. Remove one of them.'};
  const src = rows === 'one' ? JSN_ROWS.slice(0, 1) : JSN_ROWS;
  const objs = src.slice(0, upto === undefined ? src.length : upto).map(r => jsnBRow(r, names === 'dot', opt.nulls));
  const nulls = src.reduce((s, r) => s + (r.Email === null) + (r.BrokerId === null), 0);
  if (opt.nowrap) return {compact:objs.map(jsnS).join(','), pretty:objs.map(o => jsnP(o, '')).join(',\n'), valid:src.length === 1, top:src.length === 1 ? 'object' : 'none', nulls, n:src.length};
  const top = {a:objs}, node = opt.root ? {o:[['loans', top]]} : top;
  return {compact:jsnS(node), pretty:jsnP(node, ''), valid:true, top:opt.root ? 'object' : 'array', nulls, n:src.length};
}
function jsnBSql(){
  const dot = jsnBNames === 'dot', o = ['PATH'];
  if (jsnBOpt.root) o.push('ROOT(\x27loans\x27)');
  if (jsnBOpt.nulls) o.push('INCLUDE_NULL_VALUES');
  if (jsnBOpt.nowrap) o.push('WITHOUT_ARRAY_WRAPPER');
  return 'SELECT l.LoanId, l.Amount, l.Status,\n' +
    '       b.Name  AS ' + (dot ? '[Borrower.Name]' : 'BorrowerName') + ',\n' +
    '       b.Email AS ' + (dot ? '[Borrower.Email]' : 'BorrowerEmail') + ',\n' +
    '       l.BrokerId\nFROM dbo.Loan AS l\nJOIN dbo.Borrower AS b ON b.BorrowerId = l.BorrowerId\n' +
    (jsnBRows === 'one' ? 'WHERE l.LoanId = 5521\n' : 'ORDER BY l.LoanId\n') + 'FOR JSON ' + o.join(', ') + ';';
}
function jsnBVerdict(r){
  if (r.err) return {c:'bad', t:'SQL Server refuses to run it. ROOT puts a named object around the array, and WITHOUT_ARRAY_WRAPPER removes the array, so they contradict each other. Pick one.'};
  const t = [];
  let c = 'good';
  if (jsnBOpt.nowrap && !r.valid){ c = 'bad'; t.push('Not valid JSON! Two objects side by side, {...},{...}, with nothing around them. ISJSON would return 0 and the app reading it will choke. WITHOUT_ARRAY_WRAPPER is only for queries that return exactly one row.'); }
  else if (jsnBOpt.nowrap) t.push('One loan, one object, no [ ] around it: exactly what an API wants when it asks for a single loan.');
  else if (jsnBOpt.root) t.push('The array now sits inside an object under one property, loans. Some apps expect a named top level like this.');
  else t.push('An array with one object per row: FOR JSON PATH’s default shape.');
  if (r.nulls) t.push(jsnBOpt.nulls ? 'Sam’s Email and BrokerId appear as null, so every object has the same properties.' : 'Sam’s object has no Email and no BrokerId at all: by default FOR JSON leaves NULL columns out, so the app must treat a missing property as empty.');
  if (jsnBNames === 'dot') t.push('The dot names built a nested Borrower object.');
  return {c, t:t.join(' ')};
}
function jsnBPaint(r){
  $('#jsnBJ').innerHTML = r.err ? '<span class="jsn-e">' + esc(r.err) + '</span>' : jsnJ(r.pretty);
}
function jsnBFinal(){
  const r = jsnBBuild(jsnBNames, jsnBRows, jsnBOpt);
  $('#jsnBQ').innerHTML = hl(jsnBSql());
  jsnBPaint(r);
  $('#jsnBS').innerHTML = r.err ? jsnCell('Length', '–') + jsnCell('Valid JSON?', 'no output', 'bad') + jsnCell('Top level', '–') + jsnCell('NULL columns', '–')
    : jsnCell('Length', fmt(r.compact.length) + ' chars') +
      jsnCell('Valid JSON?', r.valid ? 'yes' : 'no', r.valid ? 'good' : 'bad') +
      jsnCell('Top level', r.top, r.top === 'none' ? 'bad' : '') +
      jsnCell('NULL columns', r.nulls ? r.nulls + (jsnBOpt.nulls ? ' shown' : ' left out') : 'none', r.nulls && !jsnBOpt.nulls ? 'hot' : '');
  const v = jsnBVerdict(r);
  $('#jsnBV').className = 'verdict ' + v.c; $('#jsnBV').textContent = v.t;
}
seg($('#jsnBN'), v => { jsnBNames = v; jsnBGen++; jsnBFinal(); });
seg($('#jsnBW'), v => { jsnBRows = v; jsnBGen++; jsnBFinal(); });
$('#jsnBO').addEventListener('click', e => {
  const b = e.target.closest('button[data-o]'); if (!b) return;
  jsnBOpt[b.dataset.o] = !jsnBOpt[b.dataset.o];
  b.setAttribute('aria-pressed', jsnBOpt[b.dataset.o] ? 'true' : 'false');
  jsnBGen++; jsnBFinal();
});
$('#jsnBGo').addEventListener('click', async () => {
  const g = ++jsnBGen, full = jsnBBuild(jsnBNames, jsnBRows, jsnBOpt);
  $('#jsnBS').innerHTML = ''; $('#jsnBV').textContent = '';
  if (!full.err){
    for (let i = 0; i <= full.n; i++){
      jsnBPaint(jsnBBuild(jsnBNames, jsnBRows, jsnBOpt, i));
      await wait(600); if (g !== jsnBGen) return;
    }
  }
  jsnBFinal();
});

/* ---------- JSON: indexing a property ---------- */
const JSN_XN = {rows:200000, pages:50000, hits:120, seek:3, lookup:3};
function jsnXPlan(t, q){
  if (q === 'col' && t === 'none') return {err:true, reads:0, parsed:0, ops:[]};
  const N = JSN_XN;
  if (t === 'idx' && q !== 'raw'){
    const look = N.hits * N.lookup;
    return {seek:true, reads:N.seek + look, parsed:0, ops:[
      {src:'Index Seek IX_LoanApplication_BrokerId (BrokerId = 17)', pill:[N.seek + ' reads', 'good']},
      {src:'Key Lookup PK_LoanApplication × ' + N.hits + ' (fetch Doc)', pill:[fmt(look) + ' reads', '']}]};
  }
  const pred = q === 'raw' ? 'JSON_VALUE(Doc, \x27$.broker.id\x27) = \x2717\x27' : 'CAST(JSON_VALUE(Doc, \x27$.broker.id\x27) AS INT) = 17';
  return {seek:false, reads:N.pages, parsed:N.rows, ops:[
    {src:'Clustered Index Scan PK_LoanApplication (every row)', pill:[fmt(N.pages) + ' reads', 'bad']},
    {src:'Compute + Filter: ' + pred, pill:[fmt(N.rows) + ' parsed', 'hot']}]};
}
function jsnXVerdict(t, q, p){
  if (p.err) return {c:'bad', t:'Msg 207: Invalid column name \x27BrokerId\x27. The column doesn’t exist yet: add the computed column first.'};
  if (p.seek) return {c:'good', t:(q === 'same' ? 'Seek, because the WHERE uses exactly the same expression as the computed column, so the optimiser matches it to the index. Querying BrokerId by name is clearer and can’t drift. ' : 'Seek. ') + 'SQL Server jumps to broker 17 in the index (3 reads), then fetches the 120 documents (360 reads): ' + fmt(p.reads) + ' reads instead of 50,000, and no JSON parsed to find them.'};
  if (t === 'idx') return {c:'bad', t:'Scan, even though the index exists. The index holds INT values from CAST(JSON_VALUE(...) AS INT); this query compares the raw text with \x2717\x27, a different expression, so the index can’t answer it. 50,000 pages read and 200,000 documents parsed for 120 rows.'};
  if (t === 'col') return {c:'bad', t:'Scan. A computed column that isn’t indexed (or persisted) is worked out while the query runs, so all 200,000 documents are still parsed. Naming the value doesn’t make it searchable; the index does.'};
  return {c:'bad', t:'Scan. With nothing to seek on, SQL Server reads all 50,000 pages and parses every one of the 200,000 documents to find 120 rows.'};
}
const jsnXBar = (lab, v, max, cls) => '<div class="jsn-bar"><span class="jsn-bl">' + lab + '</span><div class="jsn-bt"><div class="jsn-bf ' + cls + '" style="width:' + (v ? Math.max(0.6, v / max * 100) : 0).toFixed(2) + '%"></div></div><span class="jsn-bv">' + fmt(v) + '</span></div>';
let jsnXGen = 0;
function jsnXPaint(p, upto){
  $('#jsnXL').innerHTML = p.err ? '<div class="stmt err"><span class="src">' + hl('SELECT LoanAppId, Doc FROM dbo.LoanApplication WHERE BrokerId = 17;') + '</span><span class="pill bad">Msg 207</span></div>'
    : p.ops.map((s, i) => {
      const done = upto === undefined || i < upto, cur = upto === i;
      return '<div class="stmt ' + (cur ? 'run' : done ? 'ok' : '') + '"><span class="src">' + hl(s.src) + '</span>' + (cur ? '<span class="pill">running</span>' : done ? '<span class="pill' + (s.pill[1] ? ' ' + s.pill[1] : '') + '">' + esc(s.pill[0]) + '</span>' : '') + '</div>';
    }).join('');
}
function jsnXFinal(){
  const t = $('#jsnXT').value, q = $('#jsnXQ').value, p = jsnXPlan(t, q), v = jsnXVerdict(t, q, p);
  jsnXPaint(p);
  $('#jsnXB').innerHTML = jsnXBar('Pages read', p.reads, JSN_XN.pages, p.seek ? 'jsn-good' : 'jsn-hot') + jsnXBar('JSON documents parsed', p.parsed, JSN_XN.rows, 'jsn-hot');
  $('#jsnXS').innerHTML = jsnCell('Plan', p.err ? 'error' : p.seek ? 'Seek + Lookup' : 'Scan', p.err || !p.seek ? 'bad' : 'good') +
    jsnCell('Pages read', fmt(p.reads), p.seek ? 'good' : p.err ? '' : 'bad') +
    jsnCell('Docs parsed', fmt(p.parsed), p.parsed ? 'hot' : 'good');
  $('#jsnXV').className = 'verdict ' + v.c; $('#jsnXV').textContent = v.t;
}
$('#jsnXT').addEventListener('change', () => { jsnXGen++; jsnXFinal(); });
$('#jsnXQ').addEventListener('change', () => { jsnXGen++; jsnXFinal(); });
$('#jsnXGo').addEventListener('click', async () => {
  const g = ++jsnXGen, p = jsnXPlan($('#jsnXT').value, $('#jsnXQ').value);
  $('#jsnXB').innerHTML = ''; $('#jsnXS').innerHTML = ''; $('#jsnXV').textContent = '';
  for (let i = 0; i < p.ops.length; i++){ jsnXPaint(p, i); await wait(700); if (g !== jsnXGen) return; }
  jsnXFinal();
});

jsnRFinal();
jsnBFinal();
jsnXFinal();


/* ---------- error handling: shared ---------- */
const tcxPill = (t, c) => t ? '<span class="pill' + (c ? ' ' + c : '') + '">' + esc(t) + '</span>' : '';
const tcxCell = (k, v, c) => '<div><div class="k">' + esc(k) + '</div><div class="v"' + (c ? ' style="color:var(--' + c + ')"' : '') + '>' + esc(v) + '</div></div>';
// lines: [{k, src}]; st: {k: {st, pill:[text, cls]}}; cur: key running now (optional pill override)
function tcxPaint(el, lines, st, cur, curPill){
  el.innerHTML = lines.map(l => {
    const s = st[l.k], on = l.k === cur;
    const cls = on ? 'run' : s ? s.st : '';
    const pill = on ? (curPill || ['running', '']) : s ? s.pill : null;
    return '<div class="stmt ' + cls + '"><span class="src">' + hl(l.src) + '</span>' + (pill ? tcxPill(pill[0], pill[1]) : '') + '</div>';
  }).join('');
}

/* ---------- error handling: error path simulator ---------- */
const TCX_SRC = {
  xaOn:'SET XACT_ABORT ON;',
  xaOff:'-- XACT_ABORT is OFF (the default)',
  try:'BEGIN TRY',
  begin:'BEGIN TRAN;',
  loan:'INSERT dbo.Loan (LoanId, BorrowerId, Amount) VALUES (9001, 42, 350000);',
  fee:'INSERT dbo.Fee (LoanId, Amount) VALUES (9001, @FeeAmount);',
  pay:'INSERT dbo.Payment (LoanId, Amount) VALUES (9001, 2500);',
  commit:'COMMIT;',
  endtry:'END TRY',
  catch:'BEGIN CATCH',
  rb:'IF @@TRANCOUNT > 0 ROLLBACK;',
  throw:'THROW;',
  endcatch:'END CATCH;'};
const TCX_TABLES = [['Loan', 'dbo.Loan 9001'], ['Fee', 'dbo.Fee'], ['Payment', 'dbo.Payment']];
const TCX_RS = {wait:'not run yet', tran:'written, not saved yet', saved:'saved', undone:'rolled back',
  held:'NOT saved, still locked', failed:'failed', cancelled:'cancelled mid-run', skip:'never ran'};
// pure model: xa = XACT_ABORT ON?, tc = TRY/CATCH?, ek = constraint | timeout | deadlock
function tcxSim(xa, tc, ek){
  const lines = [], run = [], post = {}, b = tc ? 4 : 0, xk = xa ? 'xaOn' : 'xaOff';
  const add = (k, ind) => lines.push({k, src:' '.repeat(ind) + TCX_SRC[k]});
  const go = (k, st, t, c) => run.push({k, st, pill:[t, c]});
  add(xk, 0); if (tc) add('try', 0);
  add('begin', b); add('loan', b + 4); add('fee', b + 4); add('pay', b + 4); add('commit', b);
  if (tc){ add('endtry', 0); add('catch', 0); add('rb', 4); add('throw', 4); add('endcatch', 0); }
  go(xk, 'ok', xa ? 'on for this run' : 'default', 'mute');
  if (tc) go('try', 'ok', 'watching', 'mute');
  go('begin', 'ok', '@@TRANCOUNT = 1', '');
  go('loan', 'ok', '1 row, not saved yet', '');
  const m = {xa, tc, ek, lines, run, post, rows:{Loan:'undone', Fee:'failed', Payment:'skip'},
    open:false, trancount:0, catchRan:false, xs:null, caller:'', v:null};
  if (ek === 'constraint'){
    go('fee', 'err', 'error 547: CHECK failed', 'bad');
    if (!tc && !xa){
      go('pay', 'ok', '1 row', '');
      go('commit', 'ok', 'saves what worked', 'bad');
      m.rows = {Loan:'saved', Fee:'failed', Payment:'saved'};
      m.caller = 'error 547, after COMMIT ran';
      m.v = {c:'bad', t:'Half a loan. The CHECK failure stopped only that one INSERT, so the next line ran and COMMIT saved the loan and the payment with no fee. The app does get error 547, but the wrong data is already saved.'};
    } else if (!tc){
      m.caller = 'error 547';
      m.v = {c:'good', t:'All or nothing. XACT_ABORT ON turned the failed INSERT into a full stop: the batch ended and SQL Server rolled the transaction back. Nothing saved, and the caller gets the real error, 547.'};
    } else {
      m.catchRan = true; m.xs = xa ? -1 : 1;
      go('catch', 'ok', 'XACT_STATE() = ' + m.xs, xa ? 'bad' : 'good');
      go('rb', 'ok', 'ROLLBACK', 'hot');
      go('throw', 'ok', 're-raises 547', 'bad');
      m.caller = 'error 547';
      m.v = xa ? {c:'good', t:'The full template. XACT_STATE() was -1: XACT_ABORT had doomed the transaction, so rolling back was the only way out. CATCH did that and THROW passed 547 on. Nothing saved.'}
        : {c:'good', t:'CATCH caught it. XACT_STATE() was 1: the transaction was still healthy, so a COMMIT here would have saved the loan without its fee. This CATCH rolls back and THROW passes 547 on. Safe, but only because the CATCH chose to roll back.'};
    }
  } else if (ek === 'timeout'){
    go('fee', 'err', 'app gives up at 30 s', 'bad');
    m.rows.Fee = 'cancelled';
    if (tc) post.catch = {st:'skip', pill:['CATCH never runs', 'bad']};
    m.caller = 'its own timeout error';
    if (xa){
      m.v = {c:'good', t:'XACT_ABORT ON saved you. The app gave up after 30 s and told SQL Server to stop.' + (tc ? ' CATCH never ran, because a timeout isn’t an error inside SQL Server,' : ' The batch stopped right there,') + ' but XACT_ABORT rolled the transaction back as soon as the cancel arrived. No open transaction, no stuck locks.'};
    } else {
      m.rows.Loan = 'held'; m.open = true; m.trancount = 1;
      m.v = {c:'bad', t:'The app gave up after 30 s and told SQL Server to stop, so it stopped right there.' + (tc ? ' Your CATCH never ran: a timeout isn’t an error inside SQL Server.' : '') + ' The transaction is still open, holding its locks on loan 9001, until the connection is closed or reused. Everyone who needs those rows waits.'};
    }
  } else {
    go('fee', 'err', 'deadlock victim: 1205', 'bad');
    m.caller = 'error 1205';
    if (tc){
      m.catchRan = true;
      m.xs = -1; go('catch', 'ok', 'XACT_STATE() = -1', 'bad');
      go('rb', 'ok', 'ROLLBACK', 'hot');
      go('throw', 'ok', 're-raises 1205', 'bad');
      m.v = {c:'good', t:'CATCH ran. XACT_STATE() was -1: the deadlock doomed the transaction, so the ROLLBACK line is really needed. Then THROW passes 1205 on, so the outermost caller can wait a moment and retry.'};
    } else {
      m.v = {c:'', t:'SQL Server picked this session as the deadlock victim and rolled its transaction back' + (xa ? '' : ', even with XACT_ABORT OFF') + '. The batch stopped and the caller got 1205. Nothing half-saved; the usual fix is to retry.'};
    }
  }
  m.saved = Object.values(m.rows).filter(s => s === 'saved').length;
  return m;
}
let tcxXa = false, tcxTc = false, tcxEk = 'constraint', tcxSGen = 0;
function tcxSRows(rows){
  $('#tcxSR').innerHTML = TCX_TABLES.map(t => '<div class="tcx-row tcx-' + rows[t[0]] + '"><span class="tcx-rt">' + esc(t[1]) + '</span><span class="tcx-rs">' + esc(TCX_RS[rows[t[0]]]) + '</span></div>').join('');
}
function tcxSState(m){
  const st = {};
  m.lines.forEach(l => { st[l.k] = l.k === 'endtry' || l.k === 'endcatch' ? null : {st:'skip', pill:['never ran', 'mute']}; });
  m.run.forEach(s => { st[s.k] = s; });
  Object.keys(m.post).forEach(k => { st[k] = m.post[k]; });
  return st;
}
function tcxSFinal(){
  const m = tcxSim(tcxXa, tcxTc, tcxEk);
  tcxPaint($('#tcxSL'), m.lines, tcxSState(m));
  tcxSRows(m.rows);
  $('#tcxSB').innerHTML = tcxCell('Rows saved', m.saved + ' of 3', m.saved && m.saved < 3 ? 'bad' : '') +
    tcxCell('Left open?', m.open ? 'YES, locks held' : 'no', m.open ? 'bad' : 'good') +
    tcxCell('CATCH ran?', !m.tc ? 'no TRY/CATCH' : m.catchRan ? 'yes' : 'no, never', m.tc && !m.catchRan ? 'bad' : '') +
    tcxCell('Caller sees', m.caller);
  $('#tcxSV').className = 'verdict ' + m.v.c; $('#tcxSV').textContent = m.v.t;
}
async function tcxSPlay(){
  const g = ++tcxSGen, m = tcxSim(tcxXa, tcxTc, tcxEk), st = {};
  const rows = {Loan:'wait', Fee:'wait', Payment:'wait'};
  $('#tcxSB').innerHTML = ''; $('#tcxSV').className = 'verdict'; $('#tcxSV').textContent = '';
  tcxPaint($('#tcxSL'), m.lines, st); tcxSRows(rows);
  for (const s of m.run){
    tcxPaint($('#tcxSL'), m.lines, st, s.k);
    await wait(s.k === 'fee' ? 550 : 360); if (g !== tcxSGen) return;
    if (s.k === 'fee' && m.ek === 'timeout'){
      for (const sec of [10, 20, 30]){
        tcxPaint($('#tcxSL'), m.lines, st, 'fee', ['blocked ' + sec + ' s', 'hot']);
        await wait(420); if (g !== tcxSGen) return;
      }
    }
    st[s.k] = s;
    if (s.k === 'loan') rows.Loan = 'tran';
    if (s.k === 'fee') rows.Fee = m.rows.Fee;
    if (s.k === 'pay') rows.Payment = 'tran';
    tcxPaint($('#tcxSL'), m.lines, st); tcxSRows(rows);
  }
  await wait(450); if (g !== tcxSGen) return;
  tcxSFinal();
}
seg($('#tcxSA'), v => { tcxXa = v === 'on'; tcxSGen++; tcxSFinal(); });
seg($('#tcxSC'), v => { tcxTc = v === 'yes'; tcxSGen++; tcxSFinal(); });
seg($('#tcxSE'), v => { tcxEk = v; tcxSGen++; tcxSFinal(); });
$('#tcxSGo').addEventListener('click', tcxSPlay);
tcxSFinal();

/* ---------- error handling: logging that survives the rollback ---------- */
const TCX_LSRC = {
  catch:'BEGIN CATCH',
  log:'    INSERT dbo.ErrorLog (ErrorNumber, Msg) VALUES (ERROR_NUMBER(), ERROR_MESSAGE());',
  rb:'    IF @@TRANCOUNT > 0 ROLLBACK;',
  trail:'    INSERT dbo.ErrorLog (ErrorNumber, Msg) SELECT NULL, Msg FROM @Trail;',
  throw:'    THROW;',
  end:'END CATCH;'};
const TCX_LMSG = 'The INSERT statement conflicted with the CHECK constraint "CK_Fee_Amount". ...';
// pure model: order = logFirst | rbFirst | tvar, xa = XACT_ABORT ON?
function tcxLog(order, xa){
  const keys = order === 'logFirst' ? ['catch', 'log', 'rb', 'throw', 'end'] : order === 'rbFirst' ? ['catch', 'rb', 'log', 'throw', 'end'] : ['catch', 'rb', 'trail', 'log', 'throw', 'end'];
  const lines = keys.map(k => ({k, src:TCX_LSRC[k]})), run = [], xs = xa ? -1 : 1;
  const go = (k, st, t, c) => run.push({k, st, pill:[t, c]});
  const m = {order, xa, xs, lines, run, logRows:[], caller:'error 547', v:null};
  go('catch', 'ok', 'XACT_STATE() = ' + xs, xa ? 'bad' : 'good');
  if (order === 'logFirst' && xa){
    go('log', 'err', 'error 3930: doomed, no writes', 'bad');
    m.caller = 'error 3930, not 547';
    m.v = {c:'bad', t:'XACT_ABORT ON doomed the transaction (XACT_STATE() = -1), so the log INSERT itself failed with error 3930. That new error ended the batch, the transaction was rolled back, and the caller got 3930, a message about the transaction instead of the real CHECK failure. Nothing logged.'};
  } else if (order === 'logFirst'){
    go('log', 'ok', '1 row, inside the transaction', 'hot');
    go('rb', 'ok', 'takes the log row too', 'bad');
    go('throw', 'ok', 're-raises 547', 'bad');
    m.v = {c:'bad', t:'The log row was written inside the still-open transaction, so the ROLLBACK on the next line took it away with everything else. The caller gets 547, but dbo.ErrorLog is empty: no record of what went wrong.'};
  } else {
    go('rb', 'ok', 'work undone, @@TRANCOUNT = 0', 'hot');
    if (order === 'tvar'){ go('trail', 'ok', '1 row from @Trail', 'good'); m.logRows.push([null, 'Loan 9001 added']); }
    go('log', 'ok', '1 row, saved for good', 'good');
    go('throw', 'ok', 're-raises 547', 'bad');
    m.logRows.push([547, TCX_LMSG]);
    m.v = order === 'tvar' ? {c:'good', t:'The table variable kept its row through the ROLLBACK, so the log shows how far the work got as well as the error itself. Works the same with XACT_ABORT ON or OFF.'}
      : {c:'good', t:'ROLLBACK first ends the transaction, so the log INSERT runs on its own and nothing can undo it. Then THROW tells the caller. Works the same with XACT_ABORT ON or OFF.'};
  }
  return m;
}
let tcxLOrder = 'logFirst', tcxLXa = false, tcxLGen = 0;
function tcxLTable(rows){
  $('#tcxLT').innerHTML = '<thead><tr><th colspan="3">dbo.ErrorLog</th></tr><tr><th class="num">Id</th><th class="num">ErrorNumber</th><th>Msg</th></tr></thead><tbody>' +
    (rows.length ? rows.map((r, i) => '<tr><td class="num">' + (i + 1) + '</td><td class="num">' + (r[0] === null ? 'NULL' : r[0]) + '</td><td class="tcx-msg">' + esc(r[1]) + '</td></tr>').join('')
      : '<tr><td colspan="3" class="tcx-dim">(empty)</td></tr>') + '</tbody>';
}
function tcxLState(m){
  const st = {};
  m.lines.forEach(l => { st[l.k] = l.k === 'end' ? null : {st:'skip', pill:['never ran', 'mute']}; });
  m.run.forEach(s => { st[s.k] = s; });
  return st;
}
function tcxLFinal(){
  const m = tcxLog(tcxLOrder, tcxLXa);
  tcxPaint($('#tcxLL'), m.lines, tcxLState(m));
  tcxLTable(m.logRows);
  $('#tcxLB').innerHTML = tcxCell('XACT_STATE() in CATCH', String(m.xs), m.xs < 0 ? 'bad' : 'good') +
    tcxCell('Rows in ErrorLog', String(m.logRows.length), m.logRows.length ? 'good' : 'bad') +
    tcxCell('Caller sees', m.caller, m.caller === 'error 547' ? '' : 'bad');
  $('#tcxLV').className = 'verdict ' + m.v.c; $('#tcxLV').textContent = m.v.t;
}
async function tcxLPlay(){
  const g = ++tcxLGen, m = tcxLog(tcxLOrder, tcxLXa), st = {};
  $('#tcxLB').innerHTML = ''; $('#tcxLV').className = 'verdict'; $('#tcxLV').textContent = '';
  tcxLTable([]);
  for (const s of m.run){
    tcxPaint($('#tcxLL'), m.lines, st, s.k);
    await wait(420); if (g !== tcxLGen) return;
    st[s.k] = s;
    tcxPaint($('#tcxLL'), m.lines, st);
    if (s.k === 'log' && s.st === 'ok') tcxLTable(m.order === 'tvar' ? m.logRows : [[547, TCX_LMSG]]);
    else if (s.k === 'trail') tcxLTable(m.logRows.slice(0, 1));
    else if (s.k === 'rb' && m.order === 'logFirst') tcxLTable([]);
    await wait(260); if (g !== tcxLGen) return;
  }
  await wait(300); if (g !== tcxLGen) return;
  tcxLFinal();
}
seg($('#tcxLO'), v => { tcxLOrder = v; tcxLGen++; tcxLFinal(); });
seg($('#tcxLA'), v => { tcxLXa = v === 'on'; tcxLGen++; tcxLFinal(); });
$('#tcxLGo').addEventListener('click', tcxLPlay);
tcxLFinal();


/* ---------- deadlocks: shared ---------- */
const dlkCell = (k, v, c) => '<div><div class="k">' + k + '</div><div class="v"' + (c ? ' style="color:var(--' + c + ')"' : '') + '>' + v + '</div></div>';
const dlkPill = (t, c) => '<span class="pill' + (c ? ' ' + c : '') + '">' + esc(t) + '</span>';
const DLK_SPID = {A:61, B:74};
const DLK_PRI = {'-5':'LOW', '0':'NORMAL', '5':'HIGH'};
const DLK_RN = {loan:'Loan row', fee:'Fee row'};
const dlkOther = s => s === 'A' ? 'B' : 'A';
const dlkLog = b => b >= 1024 ? fmt(Math.round(b / 1024)) + ' KB' : fmt(b) + ' bytes';
const dlkPriName = p => (DLK_PRI[String(p)] || String(p)) + ' (' + p + ')';
const dlkRank = m => ({S:1, U:2, X:3})[m] || 0;
// can a lock in mode "want" be granted next to someone else's "held"? (S, U, X only)
const dlkCompat = (held, want) => (held === 'S' && (want === 'S' || want === 'U')) || (held === 'U' && want === 'S');

/* ---------- deadlocks: the model (pure) ---------- */
function dlkScript(pat, hint){
  if (pat === 'conv'){
    const h = hint === 'upd' ? 'UPDLOCK' : 'HOLDLOCK', m = hint === 'upd' ? 'U' : 'S';
    const rd = 'SELECT @Bal = Balance FROM dbo.Loan WITH (' + h + ') WHERE LoanId = 5521;';
    return {
      A:[{r:'loan', m, sql:rd, read:true}, {r:'loan', m:'X', sql:'UPDATE dbo.Loan SET Balance = @Bal - 500 WHERE LoanId = 5521;', pay:500}],
      B:[{r:'loan', m, sql:rd, read:true}, {r:'loan', m:'X', sql:'UPDATE dbo.Loan SET Balance = @Bal - 200 WHERE LoanId = 5521;', pay:200}]};
  }
  const aL = {r:'loan', m:'X', sql:"UPDATE dbo.Loan SET Status = 'Settled' WHERE LoanId = 5521;"};
  const aF = {r:'fee', m:'X', sql:'UPDATE dbo.Fee SET Waived = 1 WHERE LoanId = 5521;'};
  const bF = {r:'fee', m:'X', sql:'UPDATE dbo.Fee SET Amount = Amount + 25 WHERE LoanId = 5521;'};
  const bL = {r:'loan', m:'X', sql:'UPDATE dbo.Loan SET Balance = Balance + 25 WHERE LoanId = 5521;'};
  return pat === 'same' ? {A:[aL, aF], B:[bL, bF]} : {A:[aL, aF], B:[bF, bL]};
}
// lowest DEADLOCK_PRIORITY dies; tie: least log used (cheapest rollback); tie again: random (coin)
function dlkVictim(pa, pb, la, lb, coin){
  if (pa !== pb) return {v:pa < pb ? 'A' : 'B', why:'pri'};
  if (la !== lb) return {v:la < lb ? 'A' : 'B', why:'log'};
  return {v:coin === 'B' ? 'B' : 'A', why:'tie'};
}
function dlkSim(c){
  const sc = dlkScript(c.pat, c.hint), conv = c.pat === 'conv';
  const S = {A:{i:0, st:'run', want:null, cur:'', bal:null}, B:{i:0, st:'run', want:null, cur:'', bal:null}};
  const hold = {loan:{}, fee:{}}, F = [];
  let bal = 10000, turn = 'A', dead = false, vic = null, waited = [];
  const blockers = (s, r, m) => Object.keys(hold[r]).filter(o => o !== s && !dlkCompat(hold[r][o], m));
  const edges = () => ['A', 'B'].filter(s => S[s].st === 'wait').flatMap(s => blockers(s, S[s].want.r, S[s].want.m).map(o => ({f:s, t:o, r:S[s].want.r, m:S[s].want.m, h:hold[S[s].want.r][o]})));
  const snap = (who, kind, msg, pill) => {
    const e = edges();
    F.push({who, kind, msg, pill, edges:e, cycle:e.length === 2 && e[0].t === e[1].f && e[1].t === e[0].f,
      hold:{loan:Object.assign({}, hold.loan), fee:Object.assign({}, hold.fee)},
      want:{A:S.A.want && {r:S.A.want.r, m:S.A.want.m}, B:S.B.want && {r:S.B.want.r, m:S.B.want.m}},
      st:{A:S.A.st, B:S.B.st}, cur:{A:S.A.cur, B:S.B.cur}, bal});
  };
  const grant = (s, op, after) => {
    const had = hold[op.r][s];
    if (!had || dlkRank(op.m) > dlkRank(had)) hold[op.r][s] = op.m;
    if (op.read) S[s].bal = bal;
    if (op.pay) bal = S[s].bal - op.pay;
    S[s].i++; S[s].st = 'run'; S[s].want = null;
    const conv1 = had && had !== op.m;
    const what = conv1 ? 'converts its ' + had + ' lock on the ' + DLK_RN[op.r] + ' to ' + op.m :
      'gets ' + (op.m === 'U' ? 'a' : 'an') + ' ' + op.m + ' lock on the ' + DLK_RN[op.r];
    const tail = op.read ? ' and reads Balance ' + fmt(bal) + '.' : op.pay ? ' and saves Balance ' + fmt(bal) + '.' : ' and changes it.';
    snap(s, after ? 'regrant' : 'grant', (after ? 'Its wait is over: ' : '') + s + ' ' + what + tail, [op.m + ' granted', 'good']);
  };
  const tryWake = () => {
    for (const s of ['A', 'B']) if (S[s].st === 'wait' && !blockers(s, S[s].want.r, S[s].want.m).length) grant(s, S[s].want, true);
  };
  snap('', 'start', 'Both sessions open a transaction (BEGIN TRAN). Nothing is locked yet.', ['ready', 'mute']);
  for (let guard = 0; guard < 40; guard++){
    const live = ['A', 'B'].filter(s => S[s].st === 'run' || S[s].st === 'wait');
    if (!live.length) break;
    const s = S[turn].st === 'run' ? turn : S[dlkOther(turn)].st === 'run' ? dlkOther(turn) : null;
    if (!s){
      // nobody can move: with two sessions that means a circle, so the lock monitor steps in
      dead = true;
      snap('LM', 'monitor', 'The lock monitor wakes up (it checks about every 5 seconds) and finds the circle.', ['deadlock found', 'bad']);
      vic = dlkVictim(c.pa, c.pb, c.la, c.lb, c.coin);
      const v = vic.v, o = dlkOther(v);
      const pv = c[v === 'A' ? 'pa' : 'pb'], po = c[o === 'A' ? 'pa' : 'pb'], lv = c[v === 'A' ? 'la' : 'lb'], lo = c[o === 'A' ? 'la' : 'lb'];
      const why = vic.why === 'pri' ? v + ' has the lower DEADLOCK_PRIORITY: ' + dlkPriName(pv) + ' vs ' + dlkPriName(po) + '.' :
        vic.why === 'log' ? 'Same priority, so it picks the cheaper rollback: ' + v + ' has used ' + dlkLog(lv) + ' of log, ' + o + ' has used ' + dlkLog(lo) + '.' :
        'Same priority and same log used, so it picks at random. This time: ' + v + '.';
      delete hold.loan[v]; delete hold.fee[v];
      S[v].st = 'victim'; S[v].want = null; S[v].cur = 'Msg 1205: chosen as the deadlock victim. Rerun the transaction.';
      snap('LM', 'victim', 'Victim: ' + v + '. ' + why + ' ' + v + '’s whole transaction is rolled back and its locks are released.', [v + ' gets error 1205', 'bad']);
      waited.push(o);
      tryWake();
      continue;
    }
    turn = dlkOther(s);
    const op = sc[s][S[s].i];
    if (!op){
      delete hold.loan[s]; delete hold.fee[s];
      S[s].st = 'done'; S[s].cur = 'COMMIT;';
      snap(s, 'commit', s + ' commits and releases all its locks.', ['COMMIT', 'good']);
      tryWake();
      continue;
    }
    S[s].cur = op.sql;
    const bl = blockers(s, op.r, op.m);
    if (bl.length){
      const o = bl[0];
      S[s].st = 'wait'; S[s].want = {r:op.r, m:op.m, read:op.read, pay:op.pay, sql:op.sql};
      if (waited.indexOf(s) < 0) waited.push(s);
      snap(s, 'wait', s + ' needs ' + op.m + ' on the ' + DLK_RN[op.r] + ', but ' + o + ' holds ' + hold[op.r][o] + ' there and they clash. ' + s + ' waits for ' + o + '.', ['waits for ' + o, 'hot']);
      const last = F[F.length - 1];
      if (last.cycle) snap('', 'cycle', 'Circle: A waits for B and B waits for A. Neither can ever finish on its own. This is a deadlock.', ['circle', 'bad']);
      continue;
    }
    grant(s, op, false);
  }
  const committed = ['A', 'B'].filter(s => S[s].st === 'done');
  return {frames:F, deadlock:dead, victim:vic ? vic.v : null, why:vic ? vic.why : null, committed, waited, bal:conv ? bal : null};
}

/* ---------- deadlocks: demo UI ---------- */
let dlkDPat = 'opp', dlkDHint = 'hold', dlkDGen = 0, dlkDCoin = 'A';
const dlkDCfg = () => ({pat:dlkDPat, hint:dlkDHint, pa:+$('#dlkDPA').value, pb:+$('#dlkDPB').value, la:+$('#dlkDLA').value, lb:+$('#dlkDLB').value, coin:dlkDCoin});
const DLK_ST = {run:['running', ''], wait:['waiting', 'hot'], victim:['victim · 1205', 'bad'], done:['committed', 'good'], idle:['ready', 'mute']};
function dlkDSess(s, f, c){
  const st = f.kind === 'start' ? 'idle' : f.st[s], p = DLK_ST[st];
  const pr = s === 'A' ? c.pa : c.pb, lg = s === 'A' ? c.la : c.lb;
  const sql = f.cur[s] || 'BEGIN TRAN;';
  return '<div class="dlk-sh"><b>Session ' + s + '</b><span>spid ' + DLK_SPID[s] + '</span></div>' +
    '<div class="dlk-meta">priority ' + esc(dlkPriName(pr)) + '<br>log used ' + esc(dlkLog(lg)) + '</div>' +
    '<div class="dlk-sql' + (st === 'victim' ? ' dlk-err' : '') + '"><code>' + (st === 'victim' ? esc(sql) : hl(sql)) + '</code></div>' +
    '<div>' + dlkPill(p[0], p[1]) + '</div>';
}
function dlkDRes(r, f, c){
  const used = !(c.pat === 'conv' && r === 'fee');
  const holds = Object.keys(f.hold[r]).map(s => dlkPill(s + ' holds ' + f.hold[r][s], 'good')).join(' ');
  const wants = ['A', 'B'].filter(s => f.want[s] && f.want[s].r === r).map(s => dlkPill(s + ' wants ' + f.want[s].m, 'hot')).join(' ');
  const sub = r === 'loan' ? 'LoanId 5521' + (c.pat === 'conv' ? ' · Balance ' + fmt(f.bal) : '') : 'LoanId 5521';
  return '<div class="dlk-rt">' + (r === 'loan' ? 'dbo.Loan' : 'dbo.Fee') + '</div><div class="dlk-rs">' + sub + '</div>' +
    (used ? '<div class="dlk-rl"><span>holds</span>' + (holds || '<i>nobody</i>') + '</div><div class="dlk-rl"><span>waiting</span>' + (wants || '<i>nobody</i>') + '</div>'
      : '<div class="dlk-rl"><i>not used in this pattern</i></div>');
}
function dlkArrow(x1, y1, cx, cy, x2, y2){
  const dx = x2 - cx, dy = y2 - cy, d = Math.hypot(dx, dy) || 1, ux = dx / d, uy = dy / d;
  const bx = x2 - ux * 10, by = y2 - uy * 10, px = -uy * 5, py = ux * 5;
  return '<path d="M' + x1 + ' ' + y1 + ' Q' + cx + ' ' + cy + ' ' + x2 + ' ' + y2 + '"/><polygon points="' + x2 + ',' + y2 + ' ' + (bx + px).toFixed(1) + ',' + (by + py).toFixed(1) + ' ' + (bx - px).toFixed(1) + ',' + (by - py).toFixed(1) + '"/>';
}
function dlkDGraph(f){
  const node = (s, x) => {
    const st = f.kind === 'start' ? '' : f.st[s];
    return '<g class="dlk-node' + (st === 'wait' ? ' dlk-wait' : st === 'victim' ? ' dlk-vic' : st === 'done' ? ' dlk-done' : '') + '"><circle cx="' + x + '" cy="70" r="24"/><text x="' + x + '" y="76">' + s + '</text></g>';
  };
  const ed = f.edges.map(e => {
    const top = e.f === 'A', lab = e.f + ' waits for ' + e.t + ' · ' + DLK_RN[e.r];
    return '<g class="dlk-edge' + (f.cycle ? ' dlk-cyc' : '') + '">' + (top ? dlkArrow(74, 58, 150, 8, 226, 58) : dlkArrow(226, 82, 150, 132, 74, 82)) +
      '<text x="150" y="' + (top ? 22 : 126) + '">' + esc(lab) + '</text></g>';
  }).join('');
  const mid = f.cycle ? '<text class="dlk-mid dlk-bad" x="150" y="74">deadlock!</text>' :
    f.kind === 'victim' || (f.st.A === 'victim' || f.st.B === 'victim') ? '<text class="dlk-mid dlk-bad" x="150" y="74">circle broken</text>' :
    f.edges.length ? '<text class="dlk-mid" x="150" y="74">a queue, not a circle</text>' : '<text class="dlk-mid" x="150" y="74">nobody waiting</text>';
  return '<svg viewBox="0 0 300 140" role="img" aria-label="Wait-for graph: who is waiting for whom">' + ed + node('A', 48) + node('B', 252) + mid + '</svg>';
}
function dlkDLog(F, upto){
  return F.slice(0, upto + 1).map((f, i) => {
    const cur = i === upto && upto < F.length - 1;
    const cls = cur ? 'run' : f.kind === 'victim' || f.kind === 'cycle' || f.kind === 'monitor' ? 'err' : f.kind === 'wait' ? 'dlk-w' : f.kind === 'start' ? 'skip' : 'ok';
    const who = f.who === 'LM' ? 'monitor' : f.who || '·';
    return '<div class="stmt ' + cls + '"><span class="src"><b class="dlk-who">' + esc(who) + '</b> ' + esc(f.msg) + '</span>' + dlkPill(f.pill[0], f.pill[1]) + '</div>';
  }).join('');
}
function dlkDVerdict(c, r){
  if (c.pat === 'same') return {c:'good', t:'No deadlock, only blocking. B queued behind A on the Loan row, A finished both updates and committed, then B carried on. Same order turns a circle into a line, so the priority and log settings never mattered: there was nobody to choose.'};
  if (c.pat === 'conv' && c.hint === 'upd') return {c:'good', t:'No deadlock. UPDLOCK lets only one session hold the read reservation, so B waited at its SELECT and then read A’s new balance: 10,000 - 500 - 200 = ' + fmt(r.bal) + '. Both payments counted.'};
  const v = r.victim, o = dlkOther(v);
  if (c.pat === 'conv') return {c:'bad', t:'Deadlock on a single row. Both kept a shared lock from their read (HOLDLOCK), then both needed X to update, and X can’t be granted while the other’s S lock is still there. ' + o + '’s payment went through (balance ' + fmt(r.bal) + '); ' + v + '’s must be retried. Switch the read to UPDLOCK.'};
  return {c:'bad', t:'Deadlock. Opposite order made a circle, and the lock monitor rolled back ' + v + ' with error 1205. ' + o + ' finished, but only after waiting until the monitor noticed (up to about 5 seconds). ' + v + ' must retry its whole transaction. Switch to Same order to prevent it.'};
}
function dlkDPaint(F, i, c, r){
  const f = F[i];
  $('#dlkDA').className = 'dlk-sess' + (f.kind !== 'start' && f.st.A !== 'run' ? ' dlk-' + f.st.A : '');
  $('#dlkDB').className = 'dlk-sess' + (f.kind !== 'start' && f.st.B !== 'run' ? ' dlk-' + f.st.B : '');
  $('#dlkDA').innerHTML = dlkDSess('A', f, c);
  $('#dlkDB').innerHTML = dlkDSess('B', f, c);
  $('#dlkDRL').innerHTML = dlkDRes('loan', f, c);
  $('#dlkDRF').innerHTML = dlkDRes('fee', f, c);
  $('#dlkDRF').className = 'dlk-res' + (c.pat === 'conv' ? ' dlk-idle' : '');
  $('#dlkDW').innerHTML = dlkDGraph(f);
  $('#dlkDL').innerHTML = dlkDLog(F, i);
  if (!r){ $('#dlkDS').innerHTML = ''; $('#dlkDV').className = 'verdict'; $('#dlkDV').textContent = ''; return; }
  const why = {pri:'DEADLOCK_PRIORITY', log:'least log used', tie:'random (tie)'};
  $('#dlkDS').innerHTML = dlkCell('Outcome', r.deadlock ? 'deadlock' : 'blocking only', r.deadlock ? 'bad' : 'good') +
    dlkCell('Victim', r.victim ? r.victim + ' · spid ' + DLK_SPID[r.victim] : 'none', r.victim ? 'bad' : 'good') +
    dlkCell('Chosen by', r.why ? why[r.why] : '-') +
    dlkCell('Committed', r.committed.join(' and '), r.committed.length === 2 ? 'good' : 'hot');
  const v = dlkDVerdict(c, r);
  $('#dlkDV').className = 'verdict ' + v.c; $('#dlkDV').textContent = v.t;
}
function dlkDFinal(){
  const c = dlkDCfg(), r = dlkSim(c);
  dlkDPaint(r.frames, r.frames.length - 1, c, r);
}
function dlkDHintState(){
  const on = dlkDPat === 'conv';
  $('#dlkDH').classList[on ? 'remove' : 'add']('dlk-off');
  $$('button', $('#dlkDH')).forEach(b => { b.disabled = !on; });
}
function dlkDChange(){ dlkDGen++; dlkDHintState(); dlkDFinal(); }
seg($('#dlkDP'), v => { dlkDPat = v; dlkDChange(); });
seg($('#dlkDH'), v => { dlkDHint = v; dlkDChange(); });
['#dlkDPA', '#dlkDPB', '#dlkDLA', '#dlkDLB'].forEach(id => $(id).addEventListener('change', dlkDChange));
$('#dlkDGo').addEventListener('click', async () => {
  const g = ++dlkDGen;
  dlkDCoin = Math.random() < 0.5 ? 'A' : 'B';
  const c = dlkDCfg(), r = dlkSim(c), F = r.frames;
  for (let i = 0; i < F.length; i++){
    dlkDPaint(F, i, c, i === F.length - 1 ? r : null);
    const k = F[i].kind;
    await wait(k === 'monitor' ? 1500 : k === 'cycle' || k === 'victim' ? 1300 : 900);
    if (g !== dlkDGen) return;
  }
});
dlkDHintState();
dlkDFinal();

/* ---------- deadlocks: reading the graph ---------- */
const DLK_GX = [
  ['<deadlock>', ''],
  ['  <victim-list>', 'victim'],
  ['    <victimProcess id="process27f4a1c8" />', 'victim'],
  ['  </victim-list>', 'victim'],
  ['  <process-list>', 'proc'],
  ['    <process id="process27f4a1c8" taskpriority="0" logused="312"', 'proc p1'],
  ['             waitresource="KEY: 7:72057594046185472 (a3f1c2d9e8b7)"', 'proc p1'],
  ['             waittime="4127" lockMode="U" spid="61"', 'proc p1'],
  ['             isolationlevel="read committed (2)">', 'proc p1'],
  ['      <executionStack>', 'proc p1'],
  ['        <frame procname="LoanDb.dbo.usp_AddLateFee" line="14">', 'proc p1'],
  ['          UPDATE dbo.Loan SET Balance = Balance + @Fee WHERE LoanId = @LoanId', 'proc p1'],
  ['        </frame>', 'proc p1'],
  ['      </executionStack>', 'proc p1'],
  ['      <inputbuf>EXEC dbo.usp_AddLateFee @LoanId = 5521, @Fee = 25</inputbuf>', 'proc p1'],
  ['    </process>', 'proc p1'],
  ['    <process id="process2b9e0d48" taskpriority="0" logused="4096"', 'proc p2'],
  ['             waitresource="KEY: 7:72057594046251008 (5c0e7a1b2d34)"', 'proc p2'],
  ['             waittime="4119" lockMode="U" spid="74"', 'proc p2'],
  ['             isolationlevel="read committed (2)">', 'proc p2'],
  ['      <executionStack>', 'proc p2'],
  ['        <frame procname="LoanDb.dbo.usp_SettleLoan" line="9">', 'proc p2'],
  ['          UPDATE dbo.Fee SET Waived = 1 WHERE LoanId = @LoanId', 'proc p2'],
  ['        </frame>', 'proc p2'],
  ['      </executionStack>', 'proc p2'],
  ['      <inputbuf>EXEC dbo.usp_SettleLoan @LoanId = 5521</inputbuf>', 'proc p2'],
  ['    </process>', 'proc p2'],
  ['  </process-list>', 'proc'],
  ['  <resource-list>', 'res'],
  ['    <keylock hobtid="72057594046185472" dbid="7" objectname="LoanDb.dbo.Loan"', 'res'],
  ['             indexname="PK_Loan" mode="X">', 'res'],
  ['      <owner-list><owner id="process2b9e0d48" mode="X" /></owner-list>', 'res own'],
  ['      <waiter-list><waiter id="process27f4a1c8" mode="U" requestType="wait" /></waiter-list>', 'res wait'],
  ['    </keylock>', 'res'],
  ['    <keylock hobtid="72057594046251008" dbid="7" objectname="LoanDb.dbo.Fee"', 'res'],
  ['             indexname="PK_Fee" mode="X">', 'res'],
  ['      <owner-list><owner id="process27f4a1c8" mode="X" /></owner-list>', 'res own'],
  ['      <waiter-list><waiter id="process2b9e0d48" mode="U" requestType="wait" /></waiter-list>', 'res wait'],
  ['    </keylock>', 'res'],
  ['  </resource-list>', 'res'],
  ['</deadlock>', '']];
const DLK_GT = {
  victim:['Who lost', 'The <b>victim-list</b> names the process that was killed. Match its id to the process list: process27f4a1c8 is spid 61, running usp_AddLateFee. That session got error 1205 and its transaction was rolled back.'],
  proc:['Who was involved', 'One <b>process</b> per session in the circle. The useful bits: <b>spid</b> (session id), <b>taskpriority</b> and <b>priority</b> (its DEADLOCK_PRIORITY, both 0 = NORMAL), <b>logused</b> (bytes of log written so far: 312 vs 4,096, so 61 was cheaper to undo and lost), <b>waitresource</b> (the lock it was stuck on), <b>waittime</b> in ms (about 4 seconds: the lock monitor checks about every 5) and the <b>frame</b>: which procedure, which line, which statement.'],
  p1:['Session 61', 'spid 61 was inside <b>usp_AddLateFee</b>, line 14, trying to UPDATE dbo.Loan. It wanted a U lock (an UPDATE reads with U first) and had waited 4,127 ms. Read the resource list to see what it was already holding.'],
  p2:['Session 74', 'spid 74 was inside <b>usp_SettleLoan</b>, line 9, trying to UPDATE dbo.Fee. Same priority as 61, but it had written 4,096 bytes of log, more than 61’s 312, so it was more expensive to roll back and survived.'],
  res:['What they fought over', 'One entry per locked thing in the circle. <b>keylock</b> = a row in an index (here the primary keys PK_Loan and PK_Fee). Other types you’ll see: <b>ridlock</b> (a row in a heap), <b>pagelock</b>, <b>objectlock</b> (a whole table) and <b>exchangeEvent</b> (a parallel query fighting itself). Each one lists an owner and a waiter.'],
  own:['Holding', 'The <b>owner-list</b> says who already has the lock. Loan row: owned by 74 (X). Fee row: owned by 61 (X). So each session had already changed one row before asking for the other.'],
  wait:['Wanting', 'The <b>waiter-list</b> says who is stuck waiting. Loan row: 61 waits. Fee row: 74 waits. Now draw it: 61 holds Fee and wants Loan, 74 holds Loan and wants Fee. A circle, caused by opposite order: usp_AddLateFee goes Fee then Loan, usp_SettleLoan goes Loan then Fee.']};
let dlkGPart = 'victim';
function dlkGRender(){
  const k = dlkGPart, t = DLK_GT[k];
  $('#dlkGX').innerHTML = DLK_GX.map(l => '<span class="dlk-ln' + (l[1].split(' ').indexOf(k) >= 0 ? ' dlk-on' : '') + '">' + esc(l[0]) + '</span>').join('\n');
  $('#dlkGT').innerHTML = '<b>' + esc(t[0]) + '</b><p>' + t[1] + '</p>';
}
seg($('#dlkGS'), v => { dlkGPart = v; dlkGRender(); });
dlkGRender();


/* ---------- extended events: shared ---------- */
const xevCell = (k, v, c) => '<div><div class="k">' + k + '</div><div class="v"' + (c ? ' style="color:var(--' + c + ')"' : '') + '>' + v + '</div></div>';
const xevCount = n => n < 1 ? 'under 1' : fmt(Math.round(n));
const xevPct = p => p < 0.01 ? '&lt; 0.01%' : p.toFixed(2) + '%';
const xevPctT = p => p < 0.01 ? 'under 0.01%' : p.toFixed(2) + '%';
const xevMB = mb => mb >= 1024 ? (mb / 1024).toFixed(1) + ' GB' : mb >= 10 ? fmt(Math.round(mb)) + ' MB' : mb >= 0.1 ? mb.toFixed(1) + ' MB' : 'under 0.1 MB';
function xevDur(s){
  if (!isFinite(s)) return 'since the session started';
  if (s < 1) return 'under 1 second';
  if (s < 90) return Math.round(s) + ' seconds';
  if (s < 5400) return Math.round(s / 60) + ' minutes';
  if (s < 172800) return Math.round(s / 3600) + ' hours';
  if (s < 31536000) return Math.round(s / 86400) + ' days';
  return 'over a year';
}

const xevAbout = s => { const d = xevDur(s); return /^(under|over|since)/.test(d) ? d : 'about ' + d; };

/* ---------- extended events: session builder (a model, not a measurement) ---------- */
const XEV_G = {
  slow:{name:'LoanSlow', events:['sqlserver.sql_statement_completed', 'sqlserver.rpc_completed'],
    lv:['No filter', '&gt; 100 ms', '&gt; 1 s'], pv:[0, 100000, 1000000],
    fired:10800000, cap:[10800000, 162000, 10800], kb:1.0, actKb:0.2, actUs:20,
    acts:['sqlserver.client_app_name', 'sqlserver.client_hostname', 'sqlserver.username', 'sqlserver.database_name'],
    firedNote:'every statement and procedure call that finishes', actNote:'app, host, user, database'},
  errors:{name:'LoanErrors', events:['sqlserver.error_reported'],
    lv:['No filter', 'severity &gt;= 16', 'severity &gt;= 20'], pv:[0, 16, 20],
    fired:36000, cap:[36000, 90, 0.05], kb:0.5, actKb:1.5, actUs:60,
    acts:['sqlserver.sql_text', 'sqlserver.client_app_name', 'sqlserver.username', 'sqlserver.database_name'],
    firedNote:'every message, from info notes to fatal errors', actNote:'the SQL that failed, app, user, database'},
  deadlocks:{name:'LoanDeadlocks', events:['sqlserver.xml_deadlock_report'], lv:null, pv:[0],
    fired:4, cap:[4, 4, 4], kb:12, actKb:0, actUs:0, acts:[],
    firedNote:'one report per deadlock the monitor finds', actNote:''}};
const XEV_T = {file:{n:'event_file', us:10}, ring:{n:'ring_buffer', us:4}, hist:{n:'histogram', us:1}};
const XEV_CPU = 8 * 3600 * 1e6, XEV_EVAL = 0.3, XEV_BASE = 40, XEV_HACT = 5;
const XEV_FILE_MB = 200, XEV_RING_KB = 4096, XEV_RING_MAX = 1000, XEV_YEAR = 31536000;

function xevBNorm(goal, lvl, tgt, act){
  if (goal === 'deadlocks') return {goal, lvl:0, tgt:tgt === 'hist' ? 'file' : tgt, act:false};
  return {goal, lvl, tgt, act};
}
function xevBSql(goal, lvl, tgt, act){
  const G = XEV_G[goal], nm = G.name, L = [];
  const line = (c, k) => L.push({c, k:k || ''});
  const histAct = tgt === 'hist' && goal === 'slow';
  const acts = act ? G.acts : histAct ? ['sqlserver.client_app_name'] : [];
  line('-- recreate safely: drop an old copy first');
  line('IF EXISTS (SELECT 1 FROM sys.server_event_sessions WHERE name = N\x27' + nm + '\x27)');
  line('    DROP EVENT SESSION ' + nm + ' ON SERVER;');
  line('');
  line('CREATE EVENT SESSION ' + nm + ' ON SERVER');
  G.events.forEach((e, i) => {
    const last = i === G.events.length - 1, body = [];
    if (acts.length) body.push({c:'    ACTION (' + acts.join(', ') + ')', k:!act && histAct && !i ? 'the histogram groups by this' : ''});
    if (lvl && goal === 'slow'){
      body.push({c:'    WHERE duration > ' + G.pv[lvl], k:i ? '' : 'MICROseconds: ' + G.pv[lvl] + ' = ' + (G.pv[lvl] === 1000000 ? '1 second' : '100 ms')});
      body.push({c:'      AND sqlserver.database_name = N\x27LoanDB\x27', k:''});
    }
    if (lvl && goal === 'errors') body.push({c:'    WHERE severity >= ' + G.pv[lvl], k:lvl === 1 ? 'skip info messages and warnings' : 'fatal errors only'});
    if (!body.length){ line('ADD EVENT ' + e + (last ? '' : ','), i ? '' : goal === 'deadlocks' ? 'the report is complete: no filter, no actions' : 'no WHERE: every single one is captured'); return; }
    line('ADD EVENT ' + e + ' (');
    body.forEach((b, j) => line(b.c + (j === body.length - 1 ? ')' + (last ? '' : ',') : ''), b.k));
  });
  if (tgt === 'file'){
    line('ADD TARGET package0.event_file (');
    line('    SET filename = N\x27' + nm + '.xel\x27,', 'a bare name lands in the SQL Server LOG folder');
    line('        max_file_size = 50,', 'MB per file');
    line('        max_rollover_files = 4)', 'then the oldest file is deleted');
  } else if (tgt === 'ring'){
    line('ADD TARGET package0.ring_buffer (');
    line('    SET max_events_limit = 1000,', 'keep only the newest 1,000 events');
    line('        max_memory = 4096)', 'KB of memory: gone after a restart');
  } else if (goal === 'errors'){
    line('ADD TARGET package0.histogram (');
    line('    SET filtering_event_name = N\x27sqlserver.error_reported\x27,');
    line('        source = N\x27error_number\x27,', 'one counter per error number');
    line('        source_type = 0)', '0 = event field, 1 = action');
  } else {
    line('ADD TARGET package0.histogram (');
    line('    SET source = N\x27sqlserver.client_app_name\x27,', 'one counter per app');
    line('        source_type = 1)', '1 = action, 0 = event field');
  }
  line('WITH (MAX_MEMORY = 4096 KB,', 'memory for event buffers');
  line('      EVENT_RETENTION_MODE = ALLOW_SINGLE_EVENT_LOSS,', 'buffers full? drop an event, never slow users');
  line('      MAX_DISPATCH_LATENCY = 30 SECONDS,', 'events reach the target within 30 s');
  line('      STARTUP_STATE = ' + (goal === 'deadlocks' ? 'ON);' : 'OFF);'), goal === 'deadlocks' ? 'keeps recording after a server restart' : 'a short hunt: don’t restart with the server');
  line('');
  line('ALTER EVENT SESSION ' + nm + ' ON SERVER STATE = START;');
  line('-- finished? ALTER EVENT SESSION ' + nm + ' ON SERVER STATE = STOP;');
  line('--           DROP EVENT SESSION ' + nm + ' ON SERVER;');
  const w = 50;
  return L.map(x => x.k ? x.c + ' '.repeat(Math.max(1, w - x.c.length)) + '-- ' + x.k : x.c).join('\n');
}
function xevBModel(goal, lvl, tgt, act){
  const G = XEV_G[goal], cap = G.cap[lvl], fired = G.fired;
  const histAct = tgt === 'hist' && goal === 'slow';
  const actUs = act ? G.actUs : histAct ? XEV_HACT : 0, kb = G.kb + (act ? G.actKb : 0);
  const us = fired * XEV_EVAL + cap * (XEV_BASE + actUs + XEV_T[tgt].us);
  const cpu = us / XEV_CPU * 100, mbHr = tgt === 'file' ? cap * kb / 1024 : 0;
  const ringN = Math.min(XEV_RING_MAX, Math.floor(XEV_RING_KB / kb));
  const keepS = tgt === 'file' ? XEV_FILE_MB / mbHr * 3600 : tgt === 'ring' ? ringN / cap * 3600 : Infinity;
  return {fired, cap, cpu, mbHr, kb, ringN, keepS, restart:tgt === 'file', histAct};
}
function xevBVerdict(goal, lvl, tgt, act, m){
  if (goal === 'deadlocks') return tgt === 'file'
    ? {c:'good', t:'Deadlocks are rare (about 4 an hour on this busy model server) and each report is complete on its own, so no filter and no actions are needed. system_health already catches them; your own file keeps them for ' + xevAbout(m.keepS) + ' instead of a few days.'}
    : {c:'bad', t:'The ring_buffer holds only about ' + m.ringN + ' reports in memory and loses all of them on a restart or when the session stops. Deadlock evidence belongs in an event_file.'};
  if (!lvl && goal === 'slow'){
    const tail = tgt === 'file' ? ', writes about ' + xevMB(m.mbHr) + ' an hour, and the 200 MB of files hold only the last ' + xevDur(m.keepS) + '. The slow query you wanted is overwritten before you can look.'
      : tgt === 'ring' ? ', and the ring buffer only holds the last ' + xevDur(m.keepS) + ' of them.'
      : '. The histogram only keeps counts, but every statement still pays to be captured first.';
    return {c:'bad', t:'No filter: all ' + xevCount(m.cap) + ' statements an hour are captured. That costs about ' + xevPctT(m.cpu) + ' of the whole server’s CPU' + tail};
  }
  if (!lvl) return {c:'bad', t:'No filter also catches harmless informational messages (severity 10 and below): about ' + xevCount(m.cap) + ' an hour of noise hiding the 90 real errors. Add WHERE severity >= 16.'};
  if (tgt === 'hist' && act) return {c:'', t:'A histogram keeps only counts, so the actions you switched on are collected for every event and then thrown away. Switch them off and the same counts cost less.'};
  if (tgt === 'hist' && goal === 'slow') return {c:'', t:'One counter per app name: you see which app sends the slow statements for almost no cost, but not the statements themselves. Follow up with an event_file session for that app.'};
  if (tgt === 'hist') return {c:'good', t:'One counter per error number: a tiny, cheap "which errors happen most?" table. When one number stands out, run an event_file session filtered to it to see the SQL that raised it.'};
  if (goal === 'errors' && lvl === 2) return {c:'', t:'Severity 20+ is rare and usually ends the connection. system_health already records these, so this session adds little. Severity 16 and up is the usual choice.'};
  if (tgt === 'ring') return {c:m.keepS < 600 ? 'bad' : '', t:'The ring_buffer keeps the newest ' + fmt(m.ringN) + ' events in memory: ' + xevAbout(m.keepS) + ' of history here, and it vanishes on a restart or when the session stops. Fine for a quick look; use event_file for anything you need tomorrow.'};
  if (goal === 'slow' && lvl === 1) return {c:'', t:'100 ms catches about ' + xevCount(m.cap) + ' statements an hour: ' + xevPctT(m.cpu) + ' CPU and ' + xevMB(m.mbHr) + ' an hour, so 200 MB of files reach back only ' + xevAbout(m.keepS) + '. Good for a short hunt; raise the bar to 1 s for an overnight run.'};
  if (goal === 'slow') return {c:'good', t:'A sensible overnight recorder: about ' + xevCount(m.cap) + ' slow statements an hour, a CPU cost too small to notice, and ' + xevAbout(m.keepS) + ' of history in 200 MB.' + (act ? ' The actions add which app, host and user ran each one.' : ' Without actions you see each statement but not which app or user sent it.')};
  return {c:'good', t:'About ' + xevCount(m.cap) + ' real errors an hour, kept for ' + xevAbout(m.keepS) + '.' + (act ? ' The sql_text action shows the statement that failed.' : ' Without the sql_text action you see the error but not the statement that raised it, which is usually the part you need.') + ' The deadlock victim error 1205 is severity 13, so it is not here: catch deadlocks with xml_deadlock_report.'};
}
let xevBGoal = 'slow', xevBLvl = 2, xevBTgt = 'file', xevBAct = true, xevBGen = 0;
const XEV_BLV = {slow:2, errors:1, deadlocks:0};
function xevBState(){ return xevBNorm(xevBGoal, xevBLvl, xevBTgt, xevBAct); }
function xevBSync(){
  const s = xevBState(), G = XEV_G[s.goal], dl = s.goal === 'deadlocks';
  $('#xevBF').hidden = dl; $('#xevBFN').hidden = !dl;
  $$('#xevBF button').forEach((b, i) => { b.innerHTML = G.lv ? G.lv[i] : ''; b.setAttribute('aria-pressed', i === s.lvl ? 'true' : 'false'); });
  $$('#xevBT button').forEach(b => { b.disabled = dl && b.dataset.v === 'hist'; b.setAttribute('aria-pressed', b.dataset.v === s.tgt ? 'true' : 'false'); });
  $$('#xevBA button').forEach(b => { b.disabled = dl; b.setAttribute('aria-pressed', (b.dataset.v === 'on') === s.act ? 'true' : 'false'); });
}
function xevBMeter(lab, w, val, cls){
  return '<div class="xev-bar xev-on"><span class="xev-bl">' + lab + '</span><div class="xev-bt"><div class="xev-bf' + (cls ? ' xev-b' + cls : '') + '" style="width:' + Math.max(0.8, Math.min(100, w)).toFixed(2) + '%"></div></div><span class="xev-bv">' + val + '</span></div>';
}
function xevBPaint(frac){
  const s = xevBState(), G = XEV_G[s.goal], m = xevBModel(s.goal, s.lvl, s.tgt, s.act), fin = frac >= 1;
  const capNow = m.cap * frac, firedNow = m.fired * frac;
  const pred = !s.lvl ? (s.goal === 'deadlocks' ? 'not needed: every report matters' : 'no WHERE: everything passes') : s.goal === 'slow' ? 'WHERE duration > ' + G.pv[s.lvl] + ' (µs)' : 'WHERE severity >= ' + G.pv[s.lvl];
  const acts = s.act ? G.acts.length : m.histAct ? 1 : 0;
  $('#xevBP').innerHTML = [
    ['1 · Fired', xevCount(firedNow), G.firedNote, ''],
    ['2 · Predicate', xevCount(capNow) + ' pass', pred, s.lvl || s.goal === 'deadlocks' ? 'ok' : 'no'],
    ['3 · Actions', acts ? acts + ' extra per event' : 'none', s.act ? G.actNote : m.histAct ? 'just the app name, for the histogram' : 'only the event’s own fields', acts ? '' : 'off'],
    ['4 · Target', XEV_T[s.tgt].n, s.tgt === 'file' ? 'files on disk: ' + xevMB(m.mbHr * frac) + ' so far' : s.tgt === 'ring' ? 'memory: newest ' + fmt(m.ringN) + ' events' : 'memory: counts only', s.tgt === 'file' ? 'ok' : '']].map(fcard).join('');
  const cpuC = m.cpu > 1.5 ? 'bad' : m.cpu > 0.3 ? 'hot' : 'good';
  const keepC = !isFinite(m.keepS) ? 'good' : m.keepS < 600 ? 'bad' : m.keepS < 86400 ? 'hot' : 'good';
  const keepW = isFinite(m.keepS) ? Math.log10(Math.max(1, m.keepS)) / Math.log10(XEV_YEAR) * 100 : 100;
  $('#xevBM').innerHTML =
    xevBMeter('Captured, 1 hour', Math.log10(capNow + 1) / Math.log10(1.1e7) * 100, xevCount(capNow), '') +
    xevBMeter('Extra CPU', m.cpu / 3 * 100, xevPct(m.cpu), cpuC) +
    xevBMeter('History kept', keepW, s.tgt === 'hist' ? 'counts only' : xevDur(m.keepS), keepC);
  $('#xevBS').innerHTML = xevCell('Captured / hour', xevCount(m.cap)) +
    xevCell('Extra CPU', xevPct(m.cpu), cpuC) +
    xevCell('History kept', s.tgt === 'hist' ? 'counts' : xevDur(m.keepS), keepC) +
    xevCell('After restart', m.restart ? 'still there' : 'gone', m.restart ? 'good' : 'bad');
  const v = fin ? xevBVerdict(s.goal, s.lvl, s.tgt, s.act, m) : {c:'', t:''};
  $('#xevBV').className = 'verdict ' + v.c; $('#xevBV').textContent = v.t;
}
function xevBRender(){
  xevBGen++;
  const s = xevBState();
  xevBSync();
  $('#xevBQ').innerHTML = hl(xevBSql(s.goal, s.lvl, s.tgt, s.act));
  xevBPaint(1);
}
seg($('#xevBG'), v => { xevBGoal = v; xevBLvl = XEV_BLV[v]; if (v === 'deadlocks' && xevBTgt === 'hist') xevBTgt = 'file'; xevBRender(); });
seg($('#xevBF'), v => { xevBLvl = +v; xevBRender(); });
seg($('#xevBT'), v => { xevBTgt = v; xevBRender(); });
seg($('#xevBA'), v => { xevBAct = v === 'on'; xevBRender(); });
$('#xevBGo').addEventListener('click', async () => {
  const g = ++xevBGen;
  for (let i = 0; i <= 12; i++){
    xevBPaint(i / 12); await wait(110); if (g !== xevBGen) return;
  }
  xevBPaint(1);
});
xevBRender();

/* ---------- waits: two snapshots and a diff (a model, not a measurement) ---------- */
const XEV_WN = ['SLEEP_TASK', 'LAZYWRITER_SLEEP', 'REQUEST_FOR_DEADLOCK_SEARCH', 'XE_TIMER_EVENT', 'BROKER_TO_FLUSH',
  'PAGEIOLATCH_SH', 'CXPACKET', 'SOS_SCHEDULER_YIELD', 'WRITELOG', 'ASYNC_NETWORK_IO', 'LCK_M_U', 'PAGELATCH_EX', 'RESOURCE_SEMAPHORE'];
const XEV_WBEN = 5, XEV_WGAP = 300;
const XEV_WBASE = [28000000, 3540000, 3540000, 3530000, 1770000, 410000, 300000, 150000, 120000, 90000, 40000, 20000, 8000];
const XEV_WBD = [2400, 300, 300, 300, 150];
const XEV_WS = {
  normal:{d:[35, 25, 12, 10, 8, 3, 2, 0], c:'', t:'Nothing stands out: the last 5 minutes look like the long-term picture, with reads from disk on top. Waiting is normal. You only chase a wait that suddenly grows.'},
  block:{d:[30, 20, 10, 6, 7, 2100, 2, 0], c:'bad', t:'LCK_M_U grew by 2,100 seconds in 5 minutes: on average 7 sessions were stuck waiting for a lock the whole time. The since-restart list still has PAGEIOLATCH_SH on top and would have sent you the wrong way. Go and find the head blocker.'},
  report:{d:[900, 1200, 60, 10, 9, 5, 2, 400], c:'bad', t:'PAGEIOLATCH_SH, CXPACKET and RESOURCE_SEMAPHORE all jumped: a big parallel report is reading lots of data from disk, and other queries queue for memory to start. Find it (top reads in Query Store) and give it a better index or a quieter time slot.'},
  import:{d:[40, 25, 15, 600, 8, 12, 2, 0], c:'bad', t:'WRITELOG grew by 600 seconds: the import commits one row at a time, and every commit waits for the log to reach the disk. Commit in batches of a few thousand rows instead.'}};
function xevWModel(scn, hide){
  const S = XEV_WS[scn];
  const rows = XEV_WN.map((n, i) => { const ben = i < XEV_WBEN, d = ben ? XEV_WBD[i] : S.d[i - XEV_WBEN]; return {n, ben, s1:XEV_WBASE[i], s2:XEV_WBASE[i] + d, d}; });
  const vis = rows.filter(r => !(hide && r.ben));
  const cum = vis.slice().sort((a, b) => b.s2 - a.s2).slice(0, 6);
  const diff = vis.filter(r => r.d > 0).sort((a, b) => b.d - a.d).slice(0, 6);
  const real = rows.filter(r => !r.ben).reduce((s, r) => s + r.d, 0);
  return {cum, diff, real, avg:real / XEV_WGAP, topCum:cum[0].n, topDiff:diff[0].n};
}
function xevWVerdict(scn, hide){
  if (!hide) return {c:'', t:'Unfiltered, both lists are topped by sleep waits such as SLEEP_TASK: background threads resting between jobs, not users waiting. They grow with the clock whatever happens. Switch on "Hide benign waits".'};
  return {c:XEV_WS[scn].c, t:XEV_WS[scn].t};
}
const xevClock = s => { const t = 14 * 3600 + 10 * 60 + Math.round(s); return [Math.floor(t / 3600), Math.floor(t / 60) % 60, t % 60].map(x => String(x).padStart(2, '0')).join(':'); };
function xevWBars(list, val, unit, frac){
  if (!list.length) return '';
  const max = Math.max(...list.map(r => val(r)));
  return list.map((r, i) => {
    const v = val(r) * frac, w = max ? v / max * 100 : 0;
    return '<div class="xev-bar' + (i === 0 && frac >= 1 ? ' xev-on' : '') + '"><span class="xev-bl">' + r.n + '</span><div class="xev-bt"><div class="xev-bf' + (r.ben ? ' xev-bmute' : i === 0 ? ' xev-bhot' : '') + '" style="width:' + Math.max(0.6, w).toFixed(2) + '%"></div></div><span class="xev-bv">' + fmt(Math.round(v)) + ' ' + unit + '</span></div>';
  }).join('');
}
let xevWScn = 'block', xevWHide = true, xevWGen = 0;
function xevWPaint(frac, snap2){
  const m = xevWModel(xevWScn, xevWHide), fin = frac >= 1 && snap2;
  $('#xevWA').innerHTML = xevWBars(m.cum, r => r.s2 / 3600, 'h', 1);
  $('#xevWD').innerHTML = frac > 0 ? xevWBars(m.diff, r => r.d, 's', frac) : '<p class="note">Waiting for snapshot 2…</p>';
  $('#xevWC').innerHTML = [
    ['Snapshot 1', '14:10:00', 'SELECT ... INTO #w1', 'ok'],
    ['Snapshot 2', snap2 ? '14:15:00' : xevClock(XEV_WGAP * frac), snap2 ? 'diff = snapshot 2 minus snapshot 1' : 'the clock is running…', snap2 ? 'ok' : 'off']].map(fcard).join('');
  $('#xevWT').innerHTML = xevCell('Top since restart', m.topCum, xevWHide ? '' : 'muted') +
    xevCell('Top in last 5 min', fin ? m.topDiff : '…', fin ? (xevWHide ? 'bad' : 'muted') : '') +
    xevCell('Real wait added', fmt(Math.round(m.real * frac)) + ' s') +
    xevCell('Avg tasks waiting', (m.avg * frac).toFixed(1));
  const v = fin ? xevWVerdict(xevWScn, xevWHide) : {c:'', t:''};
  $('#xevWV').className = 'verdict ' + v.c; $('#xevWV').textContent = v.t;
}
function xevWFinal(){ xevWGen++; xevWPaint(1, true); }
seg($('#xevWS'), v => { xevWScn = v; xevWFinal(); });
seg($('#xevWB'), v => { xevWHide = v === 'hide'; xevWFinal(); });
$('#xevWGo').addEventListener('click', async () => {
  const g = ++xevWGen;
  xevWPaint(0, false); await wait(500); if (g !== xevWGen) return;
  for (let i = 1; i <= 10; i++){ xevWPaint(i / 10, false); await wait(170); if (g !== xevWGen) return; }
  xevWPaint(1, true);
});
xevWFinal();


/* ---------- testing T-SQL: the model (pure) ---------- */
const TQA_BUGS = {
  none:{name:'No bug', hurt:''},
  over:{name:'Overpayment allowed', hurt:'A borrower can pay 1,200 on a 1,000 balance. The loan ends at -200.00 and nobody notices until an audit.'},
  bal:{name:'Balance not reduced', hurt:'Every payment is recorded, but no balance ever goes down. Borrowers get arrears letters for loans they have paid.'},
  row:{name:'Payment row missing', hurt:'Balances go down, but no payment is ever recorded. Receipts, statements and audits all come up empty.'},
  null:{name:'NULL amount accepted', hurt:'A payment with no amount goes through. The balance turns into NULL and a Payment row with no amount is saved.'},
  edge:{name:'Exact payoff refused', hurt:'A borrower paying off the loan in full gets an error. The one payment they most want to make is refused.'}
};
const TQA_T = [
  {id:'happy', name:'test payment reduces balance', bal:1000, amt:250, kind:'eq', want:750, plan:'loan 1,000 · pay 250 · expect Balance 750.00'},
  {id:'row', name:'test payment writes one Payment row', bal:1000, amt:250, kind:'tbl', plan:'loan 1,000 · pay 250 · expect Payment rows = (1, 250.00)'},
  {id:'over', name:'test overpayment is rejected', bal:1000, amt:1200, kind:'exc', want:50012, plan:'loan 1,000 · pay 1,200 · expect error 50012'},
  {id:'null', name:'test NULL amount is rejected', bal:1000, amt:null, kind:'exc', want:50010, plan:'loan 1,000 · pay NULL · expect error 50010'},
  {id:'payoff', name:'test exact payoff leaves zero', bal:1000, amt:1000, kind:'eq', want:0, plan:'loan 1,000 · pay 1,000 · expect Balance 0.00'}
];
const tqaM = v => v === null ? 'NULL' : v.toFixed(2);
// what dbo.Loan_ApplyPayment does with one loan of balance "bal", for each planted bug
function tqaProc(bug, bal, amt){
  const guard = bug === 'null' ? amt !== null && amt <= 0 : amt === null || amt <= 0;
  if (guard) return {err:{n:50010, m:'Payment amount must be more than zero.'}, bal, pays:[]};
  // a NULL amount makes the comparison UNKNOWN, so the IF never fires
  const over = amt === null || bug === 'over' ? false : bug === 'edge' ? amt >= bal : amt > bal;
  if (over) return {err:{n:50012, m:'Payment is more than the balance.'}, bal, pays:[]};
  return {err:null, bal:bug === 'bal' ? bal : amt === null ? null : bal - amt, pays:bug === 'row' ? [] : [{loan:1, amt}]};
}
function tqaRunTest(t, bug){
  const r = tqaProc(bug, t.bal, t.amt);
  if (t.kind === 'exc'){
    if (!r.err) return {id:t.id, res:'fail', msg:'Expected an error to be raised. None came: Balance is now ' + tqaM(r.bal) + '.'};
    if (r.err.n !== t.want) return {id:t.id, res:'fail', msg:'Expected error ' + t.want + ' but got ' + r.err.n + '.'};
    return {id:t.id, res:'pass', msg:'Error ' + r.err.n + ' raised, as expected.'};
  }
  if (r.err) return {id:t.id, res:'error', msg:'Msg ' + r.err.n + ': ' + r.err.m};
  if (t.kind === 'eq') return r.bal === t.want ? {id:t.id, res:'pass', msg:'Balance is ' + tqaM(r.bal) + '.'} :
    {id:t.id, res:'fail', msg:'Expected: <' + tqaM(t.want) + '> but was: <' + tqaM(r.bal) + '>'};
  const ok = r.pays.length === 1 && r.pays[0].loan === 1 && r.pays[0].amt === t.amt;
  return ok ? {id:t.id, res:'pass', msg:'Payment table matches: (1, ' + tqaM(t.amt) + ').'} :
    {id:t.id, res:'fail', msg:'Unexpected/missing resultset rows! Missing: (1, ' + tqaM(t.amt) + ')' + (r.pays.length ? ', unexpected: ' + r.pays.map(p => '(' + p.loan + ', ' + tqaM(p.amt) + ')').join(' ') : '')};
}
// run the ticked tests (in list order) against one planted bug
function tqaSuite(bug, ids){
  const results = TQA_T.filter(t => ids.indexOf(t.id) >= 0).map(t => tqaRunTest(t, bug));
  const passed = results.filter(r => r.res === 'pass').length, failed = results.filter(r => r.res === 'fail').length;
  const errored = results.filter(r => r.res === 'error').length;
  const catchers = TQA_T.filter(t => tqaRunTest(t, bug).res !== 'pass').map(t => t.id);
  return {results, passed, failed, errored, red:failed + errored, catchers, caught:bug !== 'none' && failed + errored > 0};
}
const tqaName = id => TQA_T.filter(t => t.id === id)[0].name;
function tqaVerdict(bug, ids, s){
  const n = s.results.length, all = n > 2 ? 'All ' + n + ' tests are green' : n === 2 ? 'Both tests are green' : 'Your one test is green';
  if (!n) return {c:'bad', t:'No tests ran, so nothing is proven. Tick at least one test and run again.'};
  if (bug === 'none') return s.red ? {c:'bad', t:'A test went red with no bug planted. That should never happen.'} :
    {c:'good', t:all + ', and this time the proc really is fine. Green only means none of these tests found a problem. Plant a bug and see if they still notice.'};
  const red = s.results.filter(r => r.res !== 'pass').map(r => '"' + tqaName(r.id) + '"');
  if (s.caught) return {c:'good', t:'Caught! ' + red.join(' and ') + ' went red before the bug could ship. What it would have done: ' + TQA_BUGS[bug].hurt};
  const need = s.catchers.map(id => '"' + tqaName(id) + '"');
  return {c:'bad', t:'Slipped through! ' + all + ', but the proc is broken. ' + TQA_BUGS[bug].hurt + ' You need ' + (need.length > 1 ? 'one of ' : '') + need.join(' or ') + '.'};
}

/* ---------- testing T-SQL: demo UI ---------- */
const TQA_SRC = [
  ['', 'CREATE OR ALTER PROCEDURE dbo.Loan_ApplyPayment'],
  ['', '    @LoanId INT, @Amount DECIMAL(12,2)'],
  ['', 'AS'],
  ['', 'BEGIN'],
  ['', '    SET NOCOUNT ON; SET XACT_ABORT ON;'],
  ['guard', '    IF @Amount IS NULL OR @Amount <= 0'],
  ['', "        THROW 50010, 'Payment amount must be more than zero.', 1;"],
  ['', '    DECLARE @Bal DECIMAL(12,2);'],
  ['', '    BEGIN TRAN;'],
  ['', '    SELECT @Bal = Balance FROM dbo.Loan WITH (UPDLOCK)'],
  ['', '    WHERE  LoanId = @LoanId;'],
  ['', "    IF @Bal IS NULL THROW 50011, 'Loan not found.', 1;"],
  ['over', '    IF @Amount > @Bal'],
  ['over2', "        THROW 50012, 'Payment is more than the balance.', 1;"],
  ['upd', '    UPDATE dbo.Loan SET Balance = Balance - @Amount'],
  ['', '    WHERE  LoanId = @LoanId;'],
  ['ins', '    INSERT dbo.Payment (LoanId, Amount, PaidOn)'],
  ['ins2', '    VALUES (@LoanId, @Amount, SYSUTCDATETIME());'],
  ['', '    COMMIT;'],
  ['', 'END;']];
// per bug: changed lines (shown with a "bug" tag) and deleted lines (struck through)
const TQA_EDIT = {
  none:{}, over:{gone:['over', 'over2']}, row:{gone:['ins', 'ins2']},
  bal:{chg:{upd:'    UPDATE dbo.Loan SET Balance = Balance'}},
  null:{chg:{guard:'    IF @Amount <= 0'}},
  edge:{chg:{over:'    IF @Amount >= @Bal'}}};
function tqaRProc(bug){
  const e = TQA_EDIT[bug], chg = e.chg || {}, gone = e.gone || [];
  let tagged = false;
  return TQA_SRC.map(l => {
    if (gone.indexOf(l[0]) >= 0){
      const tag = tagged ? '' : ' <b class="tqa-tag">deleted</b>';
      tagged = true;
      return '<span class="tqa-ln tqa-gone">' + esc(l[1]) + tag + '</span>';
    }
    if (chg[l[0]]) return '<span class="tqa-ln tqa-bug">' + hl(chg[l[0]]) + ' <b class="tqa-tag">bug</b></span>';
    return '<span class="tqa-ln">' + hl(l[1]) + '</span>';
  }).join('');
}
const TQA_RES = {pass:['Success', 'good', 'tqa-pass'], fail:['Failure', 'bad', 'tqa-fail'], error:['Error', 'hot', 'tqa-err']};
function tqaRList(ids, res, cur){
  return TQA_T.map(t => {
    const on = ids.indexOf(t.id) >= 0, r = res[t.id];
    const st = !on ? ['not written', 'mute', 'tqa-off'] : t.id === cur ? ['running', '', 'tqa-run'] : r ? TQA_RES[r.res] : ['not run', 'mute', ''];
    return '<div class="tqa-t ' + st[2] + '"><div class="tqa-th"><b>[' + esc(t.name) + ']</b><span class="pill' + (st[1] ? ' ' + st[1] : '') + '">' + esc(st[0]) + '</span></div>' +
      '<div class="tqa-plan">' + esc(t.plan) + '</div>' + (on && r ? '<div class="tqa-msg">' + esc(r.msg) + '</div>' : '') + '</div>';
  }).join('');
}
const tqaCell = (k, v, c) => '<div><div class="k">' + k + '</div><div class="v"' + (c ? ' style="color:var(--' + c + ')"' : '') + '>' + v + '</div></div>';
function tqaRPaint(bug, ids, res, cur, s){
  $('#tqaRP').innerHTML = tqaRProc(bug);
  $('#tqaRL').innerHTML = tqaRList(ids, res, cur);
  if (!s){
    const done = Object.keys(res).length;
    $('#tqaRS').innerHTML = tqaCell('Tests ticked', ids.length + ' of ' + TQA_T.length) + tqaCell('Finished', done ? done + ' of ' + ids.length : '-') +
      tqaCell('Red', '-') + tqaCell('Bug', 'press Run');
    $('#tqaRV').className = 'verdict'; $('#tqaRV').textContent = '';
    return;
  }
  const bugTxt = bug === 'none' ? 'none planted' : s.caught ? 'caught' : 'shipped';
  $('#tqaRS').innerHTML = tqaCell('Tests run', String(s.results.length)) + tqaCell('Passed', String(s.passed), s.passed ? 'good' : '') +
    tqaCell('Red', s.failed + ' fail · ' + s.errored + ' error', s.red ? 'bad' : '') +
    tqaCell('Bug', bugTxt, bug === 'none' ? 'good' : s.caught ? 'good' : 'bad');
  const v = tqaVerdict(bug, ids, s);
  $('#tqaRV').className = 'verdict ' + v.c; $('#tqaRV').textContent = v.t;
}
let tqaRBug = 'row', tqaRGen = 0;
const tqaRSel = () => $$('input[data-t]', $('#tqaRT')).filter(i => i.checked).map(i => i.dataset.t);
function tqaRIdle(){ tqaRGen++; tqaRPaint(tqaRBug, tqaRSel(), {}, null, null); }
seg($('#tqaRB'), v => { tqaRBug = v; tqaRIdle(); });
$$('input[data-t]', $('#tqaRT')).forEach(i => i.addEventListener('change', tqaRIdle));
$('#tqaRAll').addEventListener('click', () => { $$('input[data-t]', $('#tqaRT')).forEach(i => { i.checked = true; }); tqaRIdle(); });
$('#tqaRGo').addEventListener('click', async () => {
  const g = ++tqaRGen, bug = tqaRBug, ids = tqaRSel(), s = tqaSuite(bug, ids), res = {};
  for (const r of s.results){
    tqaRPaint(bug, ids, res, r.id, null);
    await wait(750);
    if (g !== tqaRGen) return;
    res[r.id] = r;
    tqaRPaint(bug, ids, res, null, null);
    await wait(300);
    if (g !== tqaRGen) return;
  }
  tqaRPaint(bug, ids, res, null, s);
});
tqaRPaint(tqaRBug, tqaRSel(), {}, null, null);


/* ---------- agent jobs: shared ---------- */
const agtCell = (k, v, c) => '<div><div class="k">' + k + '</div><div class="v"' + (c ? ' style="color:var(--' + c + ')"' : '') + '>' + v + '</div></div>';
const agtPill = (t, c) => '<span class="pill' + (c ? ' ' + c : '') + '">' + esc(t) + '</span>';
const AGT_STEPS = [
  {id:1, name:'Import bank payments', dur:40},
  {id:2, name:'Apply late fees', dur:60, failAt:25},
  {id:3, name:'Refresh arrears report', dur:30}];
const AGT_WAIT = 30;          // retry interval in the demo, minutes
const AGT_END = 300;          // the timeline runs 01:00 to 06:00
const AGT_ERR = {
  transient:{n:'a deadlock (Msg 1205)', m:'Transaction was deadlocked on lock resources with another process and has been chosen as the deadlock victim. Rerun the transaction. [SQLSTATE 40001] (Error 1205).'},
  permanent:{n:'bad data (Msg 515)', m:'Cannot insert the value NULL into column Amount, table LoanDB.dbo.Fee; column does not allow nulls. INSERT fails. [SQLSTATE 23000] (Error 515).'}};
const AGT_ST = {0:'0 · Failed', 1:'1 · Succeeded', 2:'2 · Retry'};
const agt2 = n => (n < 10 ? '0' : '') + n;
const agtClock = m => agt2(1 + Math.floor(m / 60)) + ':' + agt2(m % 60);
const agtRunTime = m => (1 + Math.floor(m / 60)) * 10000 + (m % 60) * 100;   // HHMMSS as a number
const agtDur = m => Math.floor(m / 60) * 10000 + (m % 60) * 100;
const agtPct = m => (m / AGT_END * 100).toFixed(2) + '%';

/* ---------- agent jobs: night shift model (pure) ---------- */
// c = {eat:bool (CATCH swallows), fail:'quit'|'next', retries:0|2, notify:bool, err:'transient'|'permanent'}
function agtSim(c){
  const bars = [], hist = [], ev = [], E = AGT_ERR[c.err], S = AGT_STEPS;
  const add = (t, kind, msg, pill) => ev.push({t, kind, msg, pill});
  let t = 0, fees = false, eaten = false, attempts = 0, last = 1;
  add(0, 'start', 'The Daily 01:00 schedule fires and Agent starts the job at step 1.', ['job started', 'mute']);
  bars.push({lane:1, a:0, b:S[0].dur, k:'ok'});
  hist.push({step:1, name:S[0].name, st:1, a:0, b:S[0].dur, msg:'The step succeeded.'});
  t = S[0].dur;
  add(t, 'ok', 'Step 1 succeeded. On success: go to the next step.', ['step 1 OK', 'good']);
  for (let n = 1; ; n++){
    attempts = n; last = 2;
    const fails = c.err === 'permanent' || n === 1;
    if (!fails){
      bars.push({lane:2, a:t, b:t + S[1].dur, k:'ok'});
      hist.push({step:2, name:S[1].name, st:1, a:t, b:t + S[1].dur, msg:'The step succeeded.'});
      t += S[1].dur; fees = true;
      add(t, 'ok', 'Attempt ' + n + ' of step 2 runs all the way through: every loan in arrears gets its late fee. Go to the next step.', ['step 2 OK', 'good']);
      break;
    }
    const e = t + S[1].failAt;
    if (c.eat){
      bars.push({lane:2, a:t, b:e, k:'swal'});
      hist.push({step:2, name:S[1].name, st:1, a:t, b:e, msg:'Late fees failed: ' + E.m + ' The step succeeded.'});
      add(e, 'swal', 'Step 2 hits ' + E.n + '. The CATCH block rolls back, PRINTs the message and ends normally, so Agent records the step as succeeded. On success: go to the next step.', ['step 2 “OK”', 'hot']);
      eaten = true; t = e;
      break;
    }
    if (n <= c.retries){
      bars.push({lane:2, a:t, b:e, k:'fail'}, {lane:2, a:e, b:e + AGT_WAIT, k:'wait'});
      hist.push({step:2, name:S[1].name, st:2, a:t, b:e, msg:E.m + ' The step failed.'});
      add(e, 'retry', 'Step 2 fails with ' + E.n + '. It still has retries left, so Agent waits ' + AGT_WAIT + ' minutes (retry ' + n + ' of ' + c.retries + ').', ['retry ' + n + ' of ' + c.retries, 'hot']);
      t = e + AGT_WAIT;
      add(t, 'again', 'The retry interval is over. Step 2 starts again from the top (attempt ' + (n + 1) + ').', ['attempt ' + (n + 1), 'mute']);
      continue;
    }
    bars.push({lane:2, a:t, b:e, k:'fail'});
    hist.push({step:2, name:S[1].name, st:0, a:t, b:e, msg:E.m + ' The step failed.'});
    add(e, 'fail', 'Step 2 fails with ' + E.n + (c.retries ? ', and all ' + c.retries + ' retries are used up.' : ', and it has no retries.') +
      ' On failure: ' + (c.fail === 'quit' ? 'quit the job reporting failure. Step 3 never runs.' : 'go to the next step.'), ['step 2 failed', 'bad']);
    t = e;
    break;
  }
  const runs3 = fees || eaten || c.fail === 'next';
  if (runs3){
    bars.push({lane:3, a:t, b:t + S[2].dur, k:'ok'});
    hist.push({step:3, name:S[2].name, st:1, a:t, b:t + S[2].dur, msg:'The step succeeded.'});
    t += S[2].dur; last = 3;
    add(t, 'ok', 'Step 3 rebuilds the arrears report' + (fees ? ' with tonight’s fees.' : ', without any new late fees.') + ' On success: quit the job reporting success.', ['step 3 OK', 'good']);
  }
  const outcome = runs3 ? 'Succeeded' : 'Failed';
  const email = c.notify && outcome === 'Failed';
  hist.push({step:0, name:'(Job outcome)', st:runs3 ? 1 : 0, a:0, b:t,
    msg:'The job ' + (runs3 ? 'succeeded' : 'failed') + '. The Job was invoked by Schedule 1 (Daily 01:00). The last step to run was step ' + last + ' (' + S[last - 1].name + ').' + ''});
  add(t, 'end', 'The job ends: ' + outcome + '. ' + (email ? 'Agent emails the DBA Team operator.' : c.notify ? 'The job did not fail, so the “email on failure” setting stays quiet.' : 'No operator is set, so nobody is told.'),
    [email ? 'email sent ' + agtClock(t) : 'no email', email ? 'good' : 'mute']);
  add(AGT_END, 'morning', 'Morning: the collections team will read the arrears report at 8 a.m. ' + (fees ? 'Last night’s late fees are in it.' : 'No late fees were added last night' + (email ? ', but the DBA already knows why.' : ', and nobody knows yet.')),
    [fees ? 'fees applied' : 'no fees', fees ? 'good' : 'bad']);
  const cls = fees ? 'ok' : outcome === 'Succeeded' ? 'silent' : email ? 'loud' : 'quiet';
  return {bars, hist, ev, outcome, fees, email, eaten, attempts, end:t, runs3, cls};
}
// how much of a bar is visible at time "now"
function agtBarView(b, now){
  const e = Math.min(b.b, now), w = e > b.a ? (e - b.a) / AGT_END * 100 : 0;
  return {w:w.toFixed(2) + '%', cls:now >= b.b && w > 0 ? 'agt-' + b.k : now > b.a ? 'agt-run' : 'agt-pend'};
}
function agtVerdict(c, r){
  const wasted = c.err === 'permanent' && c.retries > 0 && !c.eat;
  const tail = wasted ? ' The 2 retries could not fix bad data: they only pushed the failure from 02:05 to ' + agtClock(r.end - (r.runs3 ? AGT_STEPS[2].dur : 0)) + '.' : '';
  if (r.cls === 'ok') return {c:'good', t:'Recovered. The deadlock was a one-off, so the retry ' + AGT_WAIT + ' minutes later went through and the fees were applied. History says Succeeded, with a Retry row (run_status 2) for step 2 that monitoring can still spot.' + (c.notify ? ' No email, because in the end nothing failed.' : '')};
  if (r.cls === 'silent') return {c:'bad', t:'Silent failure. History says Succeeded, nobody got an email, and no late fees were charged. ' + (r.eaten ?
    'The CATCH block ate the error, so Agent never saw a failure: the retries, the on-failure action and the email setting never got a chance to act. Log the error, then THROW.' :
    'Step 2 failed, but “go to next step” let step 3 finish the job with success. Only the step 2 row (run_status 0) shows the problem. Use “quit with failure”.' + tail)};
  if (r.cls === 'quiet') return {c:'bad', t:'Failed, but nobody was told. History has a Failed row, yet with no operator the first person to notice may be a borrower asking why their balance is wrong. Add @notify_level_email = 2 and an operator.' + tail};
  return {c:'good', t:'A loud failure, which is the good kind. The job failed at ' + agtClock(r.end) + ' and the DBA Team got an email, so someone can ' + (c.err === 'permanent' ? 'fix the bad loan and rerun the job' : 'simply rerun the job (or add a retry for next time)') + ' before the office opens.' + tail};
}

/* ---------- agent jobs: night shift UI ---------- */
let agtNEat = true, agtNFail = 'quit', agtNRetries = 0, agtNNotify = true, agtNErr = 'permanent', agtNGen = 0;
const agtNCfg = () => ({eat:agtNEat, fail:agtNFail, retries:agtNRetries, notify:agtNNotify, err:agtNErr});
function agtNBuild(r){
  [1, 2, 3].forEach(l => {
    $('#agtNL' + l).innerHTML = r.bars.map((b, i) => b.lane === l ? '<i class="agt-bar agt-pend" data-i="' + i + '" style="left:' + agtPct(b.a) + '"></i>' : '').join('') +
      (l === 3 ? '<span class="agt-skip">not run</span>' : '');
  });
}
function agtNHist(r, now){
  return r.hist.filter(h => h.step ? h.b <= now : now >= r.end).map(h => '<tr' + (h.step ? '' : ' class="agt-out"') + '><td>' + h.step + '</td><td>' + esc(h.name) + '</td><td>' +
    agtPill(AGT_ST[h.st], h.st === 1 ? 'good' : h.st === 2 ? 'hot' : 'bad') + '</td><td>' + agtRunTime(h.a) + '</td><td>' + agtDur(h.b - h.a) + '</td><td>' + esc(h.msg) + '</td></tr>').join('') ||
    '<tr><td colspan="6">nothing written yet</td></tr>';
}
function agtNLog(r, upto){
  return r.ev.slice(0, upto + 1).map((e, i) => {
    const cur = i === upto && upto < r.ev.length - 1;
    const cls = cur ? 'run' : e.kind === 'fail' ? 'err' : e.kind === 'swal' || e.kind === 'retry' ? 'agt-w' : e.kind === 'start' || e.kind === 'again' ? 'skip' : e.kind === 'morning' ? (r.fees ? 'ok' : 'err') : e.kind === 'end' && r.outcome === 'Failed' ? 'err' : 'ok';
    return '<div class="stmt ' + cls + '"><span class="src"><b class="agt-t">' + agtClock(e.t) + '</b> ' + esc(e.msg) + '</span>' + agtPill(e.pill[0], e.pill[1]) + '</div>';
  }).join('');
}
function agtNPaint(r, upto, c, fin){
  const now = r.ev[upto].t;
  $$('.agt-bar', $('#agtNT')).forEach(el => {
    const v = agtBarView(r.bars[+el.dataset.i], now);
    el.style.width = v.w; el.className = 'agt-bar ' + v.cls;
  });
  $('#agtNL3').className = 'agt-lane' + (!r.runs3 && now >= r.end ? ' agt-skipped' : '');
  $('#agtNN').style.left = agtPct(now);
  $('#agtNC').textContent = agtClock(now);
  $('#agtNLog').innerHTML = agtNLog(r, upto);
  $('#agtNH').innerHTML = agtNHist(r, now);
  if (!fin){ $('#agtNB').innerHTML = ''; $('#agtNV').className = 'verdict'; $('#agtNV').textContent = ''; return; }
  $('#agtNB').innerHTML = agtCell('Job history', r.outcome, r.outcome === 'Succeeded' ? 'good' : 'bad') +
    agtCell('Late fees', r.fees ? 'applied' : 'not applied', r.fees ? 'good' : 'bad') +
    agtCell('Email', r.email ? 'sent ' + agtClock(r.end) : 'none', r.email ? 'good' : r.cls === 'ok' ? '' : 'bad') +
    agtCell('Job ended', agtClock(r.end));
  const v = agtVerdict(c, r);
  $('#agtNV').className = 'verdict ' + v.c; $('#agtNV').textContent = v.t;
}
function agtNFinal(){
  const c = agtNCfg(), r = agtSim(c);
  $('#agtNT').classList.add('agt-inst');
  agtNBuild(r);
  agtNPaint(r, r.ev.length - 1, c, true);
}
function agtNChange(){ agtNGen++; agtNFinal(); }
seg($('#agtNS'), v => { agtNEat = v === 'eat'; agtNChange(); });
seg($('#agtNF'), v => { agtNFail = v; agtNChange(); });
seg($('#agtNR'), v => { agtNRetries = +v; agtNChange(); });
seg($('#agtNO'), v => { agtNNotify = v === 'yes'; agtNChange(); });
seg($('#agtNE'), v => { agtNErr = v; agtNChange(); });
$('#agtNGo').addEventListener('click', async () => {
  const g = ++agtNGen, c = agtNCfg(), r = agtSim(c);
  $('#agtNT').classList.add('agt-inst');
  agtNBuild(r);
  agtNPaint(r, 0, c, false);
  await wait(60);
  if (g !== agtNGen) return;
  $('#agtNT').classList.remove('agt-inst');
  for (let i = 0; i < r.ev.length; i++){
    agtNPaint(r, i, c, i === r.ev.length - 1);
    const k = r.ev[i].kind;
    await wait(k === 'fail' || k === 'swal' || k === 'end' ? 1400 : 1000);
    if (g !== agtNGen) return;
  }
});
agtNFinal();

/* ---------- agent jobs: history retention model (pure) ---------- */
// defaults: 1,000 rows in total, 100 per job; each run = one row per step + the job outcome row
function agtKeep(jobs, perDay, steps){
  const perRun = steps + 1, share = Math.floor(1000 / jobs), cap = Math.min(100, share);
  const runs = Math.floor(cap / perRun), hours = runs * 24 / perDay;
  return {perRun, share, cap, runs, hours, limit:share < 100 ? 'total' : 'job'};
}
const agtSpan = h => h >= 48 ? fmt(Math.round(h / 24 * 10) / 10) + ' days' : fmt(Math.round(h * 10) / 10) + ' hours';
let agtHJobs = 20, agtHPer = 96, agtHSteps = 1;
function agtHRender(){
  const k = agtKeep(agtHJobs, agtHPer, agtHSteps), m = $('#agtHM');
  m.style.width = (Math.min(k.hours / 168, 1) * 100).toFixed(1) + '%';
  m.className = k.hours < 24 ? 'agt-short' : '';
  $('#agtHB').innerHTML = agtCell('Rows per run', fmt(k.perRun)) +
    agtCell('Rows kept', fmt(k.cap) + (k.limit === 'total' ? ' (share)' : ' (per job)')) +
    agtCell('Runs kept', fmt(k.runs)) +
    agtCell('Covers', agtSpan(k.hours), k.hours < 24 ? 'bad' : k.hours < 168 ? 'hot' : 'good');
  const why = k.limit === 'total' ? '1,000 rows shared by ' + agtHJobs + ' jobs is about ' + fmt(k.share) + ' each, below the 100-per-job limit.' : 'The 100-rows-per-job limit is the one that bites.';
  const v = $('#agtHV');
  v.className = 'verdict ' + (k.hours < 24 ? 'bad' : 'good');
  v.textContent = why + ' ' + (k.hours < 24 ? 'Less than a day of history: a failure at 02:00 can be gone before anyone looks at 9 a.m. Raise the limits or purge by age instead.' :
    k.hours < 168 ? 'Enough for “what happened last night?”, not for “has this failed before this month?”.' : 'More than a week of history for this job.');
}
seg($('#agtHJ'), v => { agtHJobs = +v; agtHRender(); });
seg($('#agtHF'), v => { agtHPer = +v; agtHRender(); });
seg($('#agtHS'), v => { agtHSteps = +v; agtHRender(); });
agtHRender();


/* ---------- quizzes + cheat sheet ---------- */
const QZ_DATA = {"start":{"quiz":[{"q":"A query on `dbo.Loan` reads every page of the table from start to finish. Which word describes this?","options":["Seek","Scan","Lock","Transaction"],"answer":1,"why":"A scan reads every page cover to cover. A seek uses an index to jump straight to the right page, like using the tabs on a phone book."},{"q":"Why does a table have at most one clustered index?","options":["The clustered index is the table itself, stored in one sorted order","SQL Server charges per clustered index","Nonclustered indexes must be created first","Only the primary key column can be sorted"],"answer":0,"why":"The clustered index is the book kept in order, and data can only be physically sorted one way. Nonclustered indexes are separate lists pointing back to it."},{"q":"The optimiser picks a poor plan because it thought a table had almost no rows, but it has millions. What is the most likely cause?","options":["A lock is blocking the query","Stale statistics","The table has too many pages","The transaction was committed too early"],"answer":1,"why":"Statistics are the notes the optimiser uses to guess row counts. Stale notes give a bad route, like a sat-nav with an old traffic report."},{"q":"A transfer moves money out of account A and into account B. Why wrap both steps in a transaction?","options":["So other users cannot read either account","So both changes happen or neither does","So the query runs faster","So SQL Server skips the locks"],"answer":1,"why":"A transaction is all-or-nothing. Without it, a failure between the two steps could remove money from A and never add it to B."}],"cheat":[{"rule":"Think seek, not scan: let an index jump to the rows.","why":"Fewer pages read means a faster query, and the gap grows as the table grows."},{"rule":"Remember: one clustered index per table, many nonclustered ones.","why":"The clustered index is the table in sorted order; nonclustered ones are extra lookup lists."},{"rule":"Blame stale statistics when a plan looks wildly wrong.","why":"The optimiser plans from row-count estimates, so old notes lead to a bad route."},{"rule":"Group related changes in a transaction.","why":"Either all the changes succeed or none do, so data is never left half-done."}]},"order":{"quiz":[{"q":"You write `SELECT COUNT(*) AS Loans ... WHERE Loans >= 2`. What happens and why?","options":["It works; SELECT runs first","It returns zero rows","Msg 207, invalid column name, because WHERE runs before the alias exists","It works but is slow"],"answer":2,"why":"WHERE runs at step 2 and the alias is only created at SELECT (step 5). ORDER BY can use the alias because it runs after SELECT."},{"q":"You want only brokers with at least 2 settled loans. Where does the count condition go?","options":["`WHERE COUNT(*) >= 2`","`HAVING COUNT(*) >= 2`","`ORDER BY COUNT(*) >= 2`","The `FROM` clause"],"answer":1,"why":"HAVING filters groups after GROUP BY. WHERE filters individual rows before grouping, so it cannot see group counts."},{"q":"Which is the correct logical order SQL Server follows?","options":["SELECT, FROM, WHERE, GROUP BY","FROM, WHERE, GROUP BY, HAVING, SELECT, ORDER BY","FROM, SELECT, WHERE, ORDER BY","WHERE, FROM, GROUP BY, SELECT"],"answer":1,"why":"SQL Server gets the tables first, filters rows, groups, filters groups, builds the output columns, then sorts. SELECT is written first but runs almost last."},{"q":"To count only loans with `Status = 'Settled'` per broker, which should you use?","options":["`HAVING Status = 'Settled'` only","`WHERE Status = 'Settled'`","`ORDER BY Status`","Neither; grouping decides it"],"answer":1,"why":"WHERE removes rows before grouping, so only settled loans are counted. Filtering later would count everything first, which is slower and may be wrong."}],"cheat":[{"rule":"Remember the order: FROM, WHERE, GROUP BY, HAVING, SELECT, ORDER BY.","why":"It explains most confusing errors, including aliases not working in WHERE."},{"rule":"Filter rows with `WHERE`, filter groups with `HAVING`.","why":"WHERE runs before grouping and cannot see aggregates; HAVING runs after."},{"rule":"Use column aliases in `ORDER BY`, not in `WHERE`.","why":"Aliases are created at the SELECT step, which comes after WHERE but before ORDER BY."},{"rule":"Put row filters in `WHERE` so fewer rows reach the grouping.","why":"Less data to group means less work."}]},"joins":{"quiz":[{"q":"Loan 103 has no broker. You run `Loan LEFT JOIN Broker`. What happens to loan 103?","options":["It is dropped","It stays, with NULLs in the broker columns","The query errors","It is matched to any broker"],"answer":1,"why":"LEFT JOIN keeps every left-hand row. Where there is no partner, the right-hand columns are filled with NULL."},{"q":"A `LEFT JOIN` returns the same rows as an `INNER JOIN` after you add `WHERE b.Active = 1`. Why?","options":["LEFT JOIN is always the same as INNER","WHERE runs after the join and drops the NULL rows the LEFT JOIN kept","Active is a reserved word","The index was ignored"],"answer":1,"why":"Unmatched loans have NULL in `Active`, and `NULL = 1` is not TRUE, so WHERE removes them. Put the condition in ON to keep every loan."},{"q":"Loan 104 points at broker B9, which no longer exists. Which join returns loan 104 with a NULL broker?","options":["`INNER JOIN`","`LEFT JOIN`","`RIGHT JOIN` from Loan to Broker","None of them"],"answer":1,"why":"INNER drops it because there is no match. LEFT keeps every loan. RIGHT keeps every broker, so loan 104 would not appear."},{"q":"You need every broker, including those with no loans, and loan details where they exist. What is the best fit?","options":["`Loan INNER JOIN Broker`","`Broker LEFT JOIN Loan`","`Loan LEFT JOIN Broker`","`Loan CROSS JOIN Broker`"],"answer":1,"why":"The table whose rows must all survive goes on the preserved side. `Broker LEFT JOIN Loan` keeps brokers with no loans, such as Chen."}],"cheat":[{"rule":"Pick the join by what should happen to rows with no partner.","why":"INNER drops them, LEFT/RIGHT keep one side, FULL keeps both."},{"rule":"Filter the right-hand table of a LEFT JOIN in `ON`, not `WHERE`.","why":"A WHERE on the right table deletes the NULL rows the join kept, turning it into an INNER JOIN."},{"rule":"Read unmatched rows as NULL, not as missing rows.","why":"Outer joins return a row either way; the partner columns are just blank."},{"rule":"Put the must-keep table on the preserved side.","why":"Switching LEFT and RIGHT changes which table keeps its unmatched rows."}]},"nulls":{"quiz":[{"q":"`SELECT BorrowerId FROM dbo.Borrower WHERE State = NULL` returns what?","options":["Borrowers with no state","Zero rows, no error","All borrowers","An error"],"answer":1,"why":"`State = NULL` is UNKNOWN for every row, and WHERE keeps only TRUE rows. Use `IS NULL` to find blanks."},{"q":"You want everyone outside NSW, including borrowers with no state. Which is correct?","options":["`WHERE State \u003c> 'NSW'`","`WHERE State \u003c> 'NSW' OR State IS NULL`","`WHERE NOT State = NULL`","`WHERE State NOT IN ('NSW')` only"],"answer":1,"why":"`NULL \u003c> 'NSW'` is UNKNOWN, so those rows vanish. Adding `OR State IS NULL` brings the blanks back."},{"q":"Eight borrowers, six have an Income. How does `AVG(Income)` compare with `AVG(ISNULL(Income, 0))`?","options":["They are equal","The first averages the six known; the second is lower because blanks count as zero","The first errors because of NULLs","The second ignores NULLs"],"answer":1,"why":"Aggregates skip NULLs. Turning NULL into 0 pretends those borrowers earn nothing, which drags the average down and changes the question."},{"q":"`WHERE BrokerId NOT IN (SELECT BrokerId FROM x)` returns no rows, and x has one NULL. Why?","options":["NOT IN is not supported","A comparison with NULL is UNKNOWN, so no row can be TRUE","NULL equals every value","x is empty"],"answer":1,"why":"NOT IN expands to a chain of `\u003c>` joined by AND, and the NULL term is UNKNOWN. Use `NOT EXISTS` instead."},{"q":"`SELECT 100 / NULLIF(@Term, 0)` runs with `@Term = 0`. What comes back?","options":["Error 8134, divide by zero","NULL","0","100"],"answer":1,"why":"NULLIF turns the 0 into NULL, and 100 divided by NULL is NULL. No error, so the rest of the query still runs."}],"cheat":[{"rule":"Test with `IS NULL` or `IS NOT NULL`, never `= NULL`.","why":"Any normal comparison with NULL is UNKNOWN, and WHERE keeps only TRUE rows."},{"rule":"Add `OR col IS NULL` whenever a negative test should include blanks.","why":"`\u003c>` and NOT silently drop NULL rows because UNKNOWN is not TRUE."},{"rule":"Use `NOT EXISTS`, not `NOT IN`, against columns that may hold NULL.","why":"One NULL in a NOT IN list makes every row UNKNOWN and returns nothing."},{"rule":"Use `COUNT(*)` for rows and `COUNT(col)` for filled-in values.","why":"COUNT(col) skips NULLs; they are different facts."},{"rule":"Build text with `CONCAT_WS` (2017+), not `+`.","why":"With `+`, one NULL makes the whole string NULL."},{"rule":"Divide by `NULLIF(col, 0)`, not by the bare column.","why":"Because one zero stops the whole query with error 8134. NULLIF makes just that row NULL."}]},"mindset":{"quiz":[{"q":"You must give 50,000 overdue loans a 2% fee. Which approach fits the design mindset?","options":["A cursor updating one loan per loop","One `UPDATE` with a `WHERE` on the status","An app loop sending 50,000 updates","A trigger per row"],"answer":1,"why":"Describe the result for all rows at once. SQL Server handles many rows in one statement far better than paying per-row overhead 50,000 times."},{"q":"Your query is fast on 1,000 test rows. Why is that not proof it will stay fast?","options":["Test data is always cached","Scans and row-versus-row comparisons grow much faster than seeks as data grows","Small tables skip the optimiser","Indexes stop working at scale"],"answer":1,"why":"A seek barely notices growth, a scan grows in step, and compare-every-row designs grow with the square. Test with production-sized data."},{"q":"An import script bypasses the app and inserts a loan with a negative amount. What would have stopped it?","options":["Validation in the app","A `CHECK (Amount > 0)` constraint","A faster index","A shorter transaction"],"answer":1,"why":"App rules only guard the app. Constraints are checked for every writer, including imports and fix scripts."},{"q":"Why should a transaction avoid waiting on a person or a web call?","options":["Web calls cannot be rolled back","Write locks are held until COMMIT, so others wait","It uses more disk","It stops statistics updating"],"answer":1,"why":"Locks last until commit or rollback. Do slow preparation first, then open the transaction, write and commit quickly."}],"cheat":[{"rule":"Think in sets: one statement for all rows, loops last.","why":"SQL Server is built for many rows at once; a loop pays per-row overhead."},{"rule":"Make rules constraints, not just app checks.","why":"Every importer, script and future app gets checked too."},{"rule":"Measure logical reads before and after a change.","why":"Gut feel about performance is often wrong; plans and reads show what happened."},{"rule":"Keep transactions short; prepare first, then write and commit.","why":"Write locks are held until commit and block other sessions."},{"rule":"Make every deploy safe to rerun and to roll back.","why":"A deploy that fails halfway needs an existence check and a tested rollback script."}]},"integrity":{"quiz":[{"q":"A column is `Status VARCHAR(20) NOT NULL DEFAULT 'Draft'`. An INSERT explicitly supplies `NULL` for Status. What happens?","options":["Status becomes Draft","The insert is rejected by NOT NULL","Status stays NULL silently","The default is ignored and the row is skipped"],"answer":1,"why":"DEFAULT only fills a gap when the column is left out. An explicit NULL stays NULL, then NOT NULL rejects it."},{"q":"`CHECK (ApprovedDate >= AppliedDate)` and a loan with NULL `ApprovedDate`. What happens?","options":["Rejected, because NULL is not valid","Accepted, because CHECK only rejects FALSE","SQL Server fills today’s date","It depends on the index"],"answer":1,"why":"NULL makes the test UNKNOWN, and CHECK lets UNKNOWN through. Add NOT NULL if a value is required."},{"q":"After a bulk load, a foreign key shows `is_not_trusted = 1`. What is the real cost?","options":["New rows are no longer checked","Bad rows may exist and the optimiser ignores the constraint","The table becomes read-only","The key is dropped"],"answer":1,"why":"Enabled means new rows are checked; trusted means all existing rows were verified too. Untrusted loses the safety and the join-elimination speed."},{"q":"You delete borrower 5001 and the delete is very slow. `Loan.BorrowerId` has a foreign key but no index. Why?","options":["Foreign keys are always slow","SQL Server must scan Loan to check no child rows exist","The parent key is not unique","Deletes need a table lock"],"answer":1,"why":"SQL Server indexes the parent key but not the child column. Without an index, checking for children scans the whole child table."}],"cheat":[{"rule":"If it must always be true, make it a constraint.","why":"Imports, fix scripts and future apps skip app code; constraints check every row."},{"rule":"Name every constraint: `PK_`, `UQ_`, `FK_`, `CK_`, `DF_`.","why":"System-generated names differ per server and break deploy scripts."},{"rule":"Index every foreign key column on the child side.","why":"Parent deletes and key updates otherwise scan the whole child table."},{"rule":"Re-trust after `NOCHECK` or bulk loads with `WITH CHECK CHECK CONSTRAINT`.","why":"Untrusted constraints may hide bad rows and are ignored by the optimiser."},{"rule":"Prefer `NO ACTION` over `CASCADE` for money data.","why":"CASCADE can silently wipe years of child rows from one mistaken delete."}]},"speed":{"quiz":[{"q":"A cursor updates 50,000 arrears loans one at a time. Why is a single set-based `UPDATE` faster?","options":["Cursors are banned","One statement avoids 50,000 rounds of per-statement overhead","Set-based code skips the WHERE clause","Cursors lock fewer rows"],"answer":1,"why":"Each cursor iteration pays statement and logging overhead. One set-based statement lets SQL Server process all rows together."},{"q":"Your query calls a scalar function per row on 9,000 rows and cannot run in parallel. What is the usual fix?","options":["Add more CPU cores","Rewrite it as an inline table-valued function with `CROSS APPLY`","Add `SELECT *`","Raise the cost threshold"],"answer":1,"why":"A non-inlined scalar function runs once per row and blocks parallelism. An inline TVF is merged into the plan like a view."},{"q":"`SELECT DISTINCT l.LoanId FROM Loan l JOIN Fee f ...` is used to find loans with at least one fee. What is better?","options":["Add another DISTINCT","`WHERE EXISTS (SELECT 1 FROM Fee ...)`","Use `GROUP BY` on every column","Use a cursor"],"answer":1,"why":"The join multiplies rows and DISTINCT sorts them away again. EXISTS asks the real question and stops at the first match."},{"q":"November loans were loaded yesterday but a query on them gets a terrible plan. What should you suspect?","options":["Too many indexes","Stale statistics","A missing primary key","A page split"],"answer":1,"why":"Statistics say how many rows have each value. If they predate the load, SQL Server plans as if there are almost none."}],"cheat":[{"rule":"Read the actual execution plan before changing anything.","why":"It shows scans, fat arrows and costly steps so you fix the real problem."},{"rule":"Replace cursors and loops with one set-based statement.","why":"Set-based work avoids per-row overhead."},{"rule":"Prefer inline TVFs over scalar functions in big queries.","why":"Scalar functions run per row and can block parallel plans; inline TVFs merge into the plan."},{"rule":"Select only the columns you need, not `SELECT *`.","why":"Fewer columns means less data moved and lets a narrow index cover the query."},{"rule":"Use `EXISTS` instead of `JOIN` plus `DISTINCT` for yes/no questions.","why":"It avoids multiplying rows then sorting duplicates away."}]},"patterns":{"quiz":[{"q":"What is the key difference between `SUM(Amount) OVER (PARTITION BY AppId)` and `GROUP BY AppId`?","options":["OVER is slower but identical","OVER keeps every row and adds the group total beside it","GROUP BY keeps every row","OVER needs a join"],"answer":1,"why":"GROUP BY collapses each group into one row. A window function keeps the individual rows and writes the group answer onto each."},{"q":"`WHERE ApplicantId NOT IN (SELECT ApplicantId FROM Liability)` returns nothing. One liability row has a NULL `ApplicantId`. What is the fix?","options":["Use `NOT EXISTS`","Add `DISTINCT`","Use `ORDER BY`","Convert to `UNION`"],"answer":0,"why":"NOT IN with a NULL in the list becomes UNKNOWN for every row. NOT EXISTS compares row by row and is not fooled by a NULL."},{"q":"You need the top 2 liabilities per application. Which pattern fits?","options":["A plain `GROUP BY`","`DISTINCT`","`CROSS APPLY` with a `SELECT TOP (2) ... ORDER BY` inside","A scalar function"],"answer":2,"why":"APPLY runs the small query once per outer row, using that row’s AppId, so TOP and ORDER BY apply per group."},{"q":"You delete duplicates with `ROW_NUMBER() OVER (PARTITION BY Email ORDER BY CreatedDate DESC)` in a CTE and `DELETE ... WHERE rn > 1`. What remains?","options":["The oldest row per Email","No rows","Every row","The newest row per Email"],"answer":3,"why":"Numbering is newest first, so number 1 is the newest copy. Everything with rn greater than 1 is deleted, leaving one row per Email."}],"cheat":[{"rule":"Use `OVER (PARTITION BY ...)` when you need totals without collapsing rows.","why":"Every row stays and gets the group answer beside it."},{"rule":"Dedupe with `ROW_NUMBER`, then delete where `rn > 1` through the CTE.","why":"Each copy gets its own number, so you keep exactly one."},{"rule":"Use `CROSS APPLY` for top N per group.","why":"The inner query runs per outer row and can reference it."},{"rule":"Write `NOT EXISTS`, not `NOT IN`, for anti-joins.","why":"A single NULL in a NOT IN list silently returns zero rows."},{"rule":"Use `OUTPUT` to capture old and new values from a change.","why":"It gives an audit trail without a second query."}]},"windows":{"quiz":[{"q":"Three brokers tie for 2nd place on money lent. Which function gives them rank 2, 2, 2 and the next broker rank 5?","options":["`ROW_NUMBER`","`RANK`","`DENSE_RANK`","`NTILE`"],"answer":1,"why":"RANK repeats on ties then skips numbers. DENSE_RANK would give 2, 2, 2, 3. ROW_NUMBER never repeats."},{"q":"You add `SUM(Amount) OVER (ORDER BY PaidDate)` with no frame. Two payments share a date. What happens?","options":["Each shows its own running total","An error is raised","Both show the same total, including the later same-day row","The second is skipped"],"answer":2,"why":"The default frame is RANGE, which includes all rows tied on the ORDER BY value. Use `ROWS UNBOUNDED PRECEDING` plus a unique order for a true running total."},{"q":"`LAST_VALUE(Volume) OVER (ORDER BY LoanMonth)` returns the current row’s value, not the last one. Why?","options":["LAST_VALUE is buggy","ORDER BY is ignored","The default frame ends at the current row","It needs PARTITION BY"],"answer":2,"why":"With ORDER BY and no frame, the window stops at the current row. Use `ROWS BETWEEN UNBOUNDED PRECEDING AND UNBOUNDED FOLLOWING`, or FIRST_VALUE with reversed order."},{"q":"You want the top 3 loans per broker. Why does `WHERE ROW_NUMBER() OVER (...) \u003c= 3` fail with Msg 4108?","options":["Window functions only work in SELECT or ORDER BY, because WHERE runs earlier","ROW_NUMBER needs GROUP BY","The limit must be 2","The column is NULL"],"answer":0,"why":"Window values are computed in the SELECT step, after WHERE. Number rows in a CTE, then filter on the number outside."}],"cheat":[{"rule":"Always write the frame: `ROWS UNBOUNDED PRECEDING` for running totals.","why":"The hidden default RANGE frame groups ties and is slower in row mode."},{"rule":"Make window `ORDER BY` unique with a tiebreaker like the key.","why":"Tied rows can be ordered arbitrarily, so results may change between runs."},{"rule":"Filter window results in an outer query, never in `WHERE`.","why":"Windows are computed at SELECT, after WHERE has finished."},{"rule":"Use `100.0` and `col * 1.0` for percentages and averages.","why":"Integer arithmetic truncates the result."},{"rule":"Add a POC index: partition columns, order columns, then `INCLUDE`.","why":"Rows arrive pre-sorted, so the plan skips the Sort and its memory grant."}]},"ctes":{"quiz":[{"q":"A CTE that scans 1,000,000 loans is referenced three times in one statement. What happens?","options":["It runs once and the result is reused","SQL Server pastes it in at each use, so the work may repeat","It is cached in tempdb automatically","It fails"],"answer":1,"why":"A CTE is a named subquery, not saved data. For a result needed several times, load a #temp table once."},{"q":"You create `CREATE VIEW dbo.vLoan AS SELECT * FROM dbo.Loan`, then add a column to Loan. What does the view show?","options":["The new column automatically","Not the new column until refreshed","An error immediately","Only the new column"],"answer":1,"why":"A view saves its column list at creation time. Name the columns and use `WITH SCHEMABINDING`, or run `sp_refreshview`."},{"q":"Why is an inline table-valued function usually better than a multi-statement one?","options":["It can use loops","It stores data permanently","The optimiser sees inside it and uses real statistics","It ignores parameters"],"answer":2,"why":"An inline TVF is expanded into the query like a view with parameters. A multi-statement TVF is a black box with a fixed row-count guess."},{"q":"What does `WITH SCHEMABINDING` on a view do for you?","options":["Speeds up every query","Stores the view’s rows","Disables the optimiser","Refuses table changes that would break the view, at deploy time"],"answer":3,"why":"Dropping a column the view uses is refused with a clear error, instead of breaking a report later. Storing rows needs an indexed view."}],"cheat":[{"rule":"Use a CTE for readability, a `#temp` table for reuse.","why":"A CTE re-runs at every reference; a #temp table does the work once and has statistics."},{"rule":"Never `SELECT *` in a view; name the columns.","why":"A star view freezes the column list at creation and goes stale."},{"rule":"Add `WITH SCHEMABINDING` to important views and functions.","why":"Breaking table changes fail at deploy with a clear error."},{"rule":"Keep view nesting to one or two levels.","why":"Every layer is expanded into one huge query, and the optimiser may give up and pick a poor plan."},{"rule":"Prefer inline TVFs over multi-statement functions.","why":"Multi-statement ones get a fixed row-count guess and hide their work from the optimiser."}]},"sargable":{"quiz":[{"q":"A report filters loans with `WHERE YEAR(CreatedDate) = 2026` and there is an index on `CreatedDate`. Why is it slow?","options":["SQL Server must compute `YEAR()` for every row before comparing, so it scans instead of seeking","YEAR returns text, so it can never match a date","Indexes only work on columns that are also in the SELECT list","YEAR is slow itself, but the index is still used for a seek"],"answer":0,"why":"The index is sorted by the raw date, not by `YEAR(date)`. With the column wrapped in a function, the engine has to compute it row by row, so the seek becomes a scan."},{"q":"Which rewrite lets SQL Server seek on `CreatedDate` for all of 2026?","options":["`WHERE CreatedDate LIKE '%2026%'`","`WHERE CreatedDate >= '20260101' AND CreatedDate \u003c '20270101'`","`WHERE CONVERT(varchar(4), CreatedDate, 120) = '2026'`","`WHERE DATEPART(year, CreatedDate) = 2026`"],"answer":1,"why":"A range on the bare column follows the index signposts straight to the 2026 rows. The other three wrap the column in a function or string pattern, so they scan."},{"q":"A query passes an `NVARCHAR` parameter and compares it to a `VARCHAR` column. What usually happens?","options":["The parameter is converted down to `VARCHAR` and the seek still works","SQL Server throws a type-mismatch error","The column side is converted up to `NVARCHAR` for every row, so you usually get a scan","Nothing: the types are treated as identical"],"answer":2,"why":"`NVARCHAR` ranks higher than `VARCHAR`, so the column values get converted. That is a function on the column in disguise. Match parameter types to column types."},{"q":"You compare the logical reads of the two versions of the date query. What does a large drop in reads show?","options":["The server was less busy the second time","The query returned fewer rows","The data was cached in memory","Fewer pages were touched because the engine navigated the B-tree instead of reading everything"],"answer":3,"why":"A seek reads only the pages holding matching rows. A scan reads the whole index. Logical reads are stable, so the drop reflects real work saved."}],"cheat":[{"rule":"Never wrap an indexed column in a function inside `WHERE`.","why":"The engine must compute the function per row before comparing, which turns a seek into a scan."},{"rule":"Rewrite date filters as `>= start AND \u003c next_start` ranges.","why":"A range on the raw column uses the index order and follows the signposts directly."},{"rule":"Match parameter data types to column data types exactly.","why":"A higher-ranked type on the parameter makes SQL Server convert the column, which usually scans."},{"rule":"Move the calculation to the other side of the comparison.","why":"Compute on the constant or parameter once, and leave the column untouched so the index stays usable."}]},"triage":{"quiz":[{"q":"You want to compare two versions of a slow query. Which measure is the most reliable?","options":["Logical reads from `SET STATISTICS IO ON`","Wall-clock duration of one run","How fast it feels in the app","Whichever ran first after a restart"],"answer":0,"why":"Duration shifts with cache state and server load. Logical reads track the actual work and stay the same run to run."},{"q":"Session 74 is blocked by 61, and 61 is blocked by 52. Session 52 is not blocked and shows as sleeping with an open transaction. What is the right move?","options":["Kill session 74, since it is at the back of the queue","Fix or end the transaction held by 52, the head blocker","Add an index to the table 74 is querying","Restart the instance"],"answer":1,"why":"The head blocker is the cause. Killing the waiters just creates new ones. A forgotten open transaction on 52 holds the locks everyone else is waiting for."},{"q":"Why might you not find a sleeping head blocker by looking only in `sys.dm_exec_requests`?","options":["That DMV only lists blocked sessions","Sleeping sessions are hidden from all DMVs","A sleeping session has no active request, so it only appears as someone else’s `blocking_session_id`","The DMV is cleared every minute"],"answer":2,"why":"`sys.dm_exec_requests` lists running requests. An idle session holding an open transaction has none, so you spot it as the id other rows point at."},{"q":"The top wait type on the server is 38% of total wait time. What should you do with that fact?","options":["Ignore it, waits are always normal","Add memory straight away","Clear the wait stats and move on","Use it to decide where to look first, then find the queries causing it"],"answer":3,"why":"Aggregate waits tell you what the server spends its time waiting on, so they point the investigation. They do not prove the fix on their own."}],"cheat":[{"rule":"Measure logical reads with `SET STATISTICS IO, TIME ON`, not by feel.","why":"Reads are stable across runs. Duration depends on cache and load."},{"rule":"Find the head blocker, not the longest waiter.","why":"The head blocker is not blocked itself. Fixing it clears the whole queue."},{"rule":"Check for sleeping sessions with open transactions.","why":"A forgotten uncommitted transaction holds locks while looking idle."},{"rule":"Start from wait stats to see where the server spends its time.","why":"They show whether the pain is CPU, I/O, locks or memory before you dig into queries."},{"rule":"Turn on Query Store so plan history survives restarts.","why":"The plan cache is lost on restart and memory pressure; Query Store keeps it."}]},"plans":{"quiz":[{"q":"An operator shows an estimate of 1 row but 100,000 actual rows. Why does that matter?","options":["Every plan choice (seek vs scan, join type, memory grant) was made to fit the estimate, so the plan may be badly wrong","It only changes how the plan looks, not how it runs","SQL Server automatically re-plans mid-query to fix it","It means the query returned wrong results"],"answer":0,"why":"The optimizer picks the plan before running. A recipe built for 1 row, repeated for 100,000 rows, is slow and can spill. This is the root of most bad plans."},{"q":"You need to see where a long-running `DELETE` would spend its effort, without actually running it. Which do you use?","options":["An actual plan","An estimated plan","Live Query Statistics","`SET STATISTICS XML ON`"],"answer":1,"why":"An estimated plan is built without running the query, so it is safe for dangerous statements. The other options run the query."},{"q":"The plan says Query 1 costs 5% of the batch and Query 2 costs 95%. Which is the correct response?","options":["Tune Query 2 only, since the plan has spoken","Cost % is exact, so trust it","Treat cost % as a hint and confirm with `SET STATISTICS IO, TIME ON`","Rewrite both without measuring"],"answer":2,"why":"Cost % is an estimate made before anything ran. A scalar UDF can look nearly free to the optimizer yet run per row. Real reads and time tell the truth."},{"q":"A seek shows Number of Rows Read = 50,000 but Actual Number of Rows = 10. What is happening?","options":["Nothing, a seek always reads few rows","The table has no index","The query returned duplicates","The seek predicate only narrowed to a wide range, and a residual predicate filtered most rows out, so it does nearly a scan’s work"],"answer":3,"why":"A Seek Predicate jumps to a range, then the Predicate checks every row in it. Reading 50,000 to keep 10 means the index key does not match the filter well."}],"cheat":[{"rule":"Compare estimated and actual rows on every operator.","why":"A big gap marks where the plan went wrong. Everything to its left inherited the bad guess."},{"rule":"Tune with actual plans; use estimated plans only when you cannot run it.","why":"Estimated plans show guesses only. Actual plans add real row counts."},{"rule":"Open the SELECT operator’s properties first.","why":"It holds the memory grant, parallelism and warnings for the whole query."},{"rule":"Check Number of Executions on the inner side of Nested Loops.","why":"A cheap step repeated 500,000 times is expensive."},{"rule":"Treat cost % as a hint and confirm with `STATISTICS IO, TIME`.","why":"Cost % is an estimate computed before the query runs and can be badly wrong."}]},"statistics":{"quiz":[{"q":"A histogram step covers ages 26 to 29, and you query `WHERE Age = 27`, which is not the step’s `RANGE_HI_KEY`. How does SQL Server estimate the rows?","options":["It uses `AVG_RANGE_ROWS` for that step, an average guess for any in-between value","It reads the table to count them exactly","It always guesses 1 row","It uses `EQ_ROWS` of the next step"],"answer":0,"why":"Only the step’s top value is known exactly. Values between steps get `RANGE_ROWS / DISTINCT_RANGE_ROWS`, an average that can miss for unusual values."},{"q":"A table has 5 million orders, about 2,000 added per day, and stats were last updated 11 days ago. Users query today’s orders and get a poor plan. What is the likely cause?","options":["The table is too small for statistics","The histogram does not cover the newest values (the ascending key problem)","The index is fragmented","`AUTO_CREATE_STATISTICS` is off"],"answer":1,"why":"New dates sit past the last histogram step until the next update. The legacy estimator guesses about 1 row for them, which leads to lookups and small memory grants."},{"q":"Why is the 20% change rule a problem on a billion-row table, and what replaced it?","options":["It updates too often; a fixed 500 rows replaced it","It never updates; trace flags are required forever","It waits for 200 million changes; the threshold now scales down with table size (`SQRT(1000 * rows)`, level 130+)","It updates only at midnight"],"answer":2,"why":"With the old rule, new data could be invisible to the histogram for weeks. From compatibility level 130 the threshold shrinks relative to table size, so big tables refresh sooner."},{"q":"Broker B777’s 5,000 loans were loaded together and sit in a few pages. Default sampling gives wildly wrong estimates. What helps?","options":["Turn off `AUTO_UPDATE_STATISTICS`","Lower the compatibility level","Reorganize the index","`UPDATE STATISTICS ... WITH FULLSCAN` (or a bigger persisted sample)"],"answer":3,"why":"Sampling reads some pages and scales up, so clumped values can be missed or over-counted. A bigger sample or `FULLSCAN` reads enough to see them."}],"cheat":[{"rule":"Keep `AUTO_CREATE_STATISTICS` and `AUTO_UPDATE_STATISTICS` on.","why":"They are the safety net. Anything your job forgets would otherwise stay stale."},{"rule":"Run `UPDATE STATISTICS` after big loads.","why":"A large import may not trip the automatic threshold yet, so plans ignore the new rows."},{"rule":"Refresh date and IDENTITY column stats more often on big tables.","why":"New rows land past the last histogram step, so the newest data gets only a guess."},{"rule":"Use `FULLSCAN` or `PERSIST_SAMPLE_PERCENT` for skewed or clumped data.","why":"A small sample can miss or over-count values packed into few pages."},{"rule":"Turn on Query Store before raising the compatibility level.","why":"A new CE helps most queries but regresses a few. Query Store lets you fix just those."}]},"sniffing":{"quiz":[{"q":"`usp_LoansByState` is fast for TAS but crawls for NSW, and the code never changes. What is the most likely cause?","options":["The cached plan was built for the first parameter value and is reused for all","NSW is a reserved word","The proc is recompiled on every call","The server clock is wrong"],"answer":0,"why":"The first call compiles a plan for its value and later calls reuse it. A lookup-by-lookup plan suits 1,200 rows but is terrible for 1.2 million."},{"q":"Which fix gives the right plan for the specific value passed each call, at the cost of some CPU per call?","options":["`OPTION (OPTIMIZE FOR UNKNOWN)`","`OPTION (RECOMPILE)`","Clearing the plan cache nightly","Adding more RAM"],"answer":1,"why":"`RECOMPILE` builds a fresh plan every call using the actual value. `OPTIMIZE FOR UNKNOWN` gives one average plan that fits neither extreme well."},{"q":"You run `DBCC FREEPROCCACHE` and the proc is fast again for a while. Is the problem fixed?","options":["Yes, permanently","Yes, because skewed data was removed","No, the next call that compiles just sniffs a new value and the problem can return","Only for NSW"],"answer":2,"why":"Clearing the cache only picks a new first caller. If a rare value compiles the plan, the same skew problem comes back."},{"q":"What does Parameter Sensitive Plan optimization (SQL Server 2022, compatibility level 160) do?","options":["Removes all statistics","Forces one plan forever","Disables parameter sniffing entirely","Caches several plans per query for different parameter value ranges"],"answer":3,"why":"PSP lets one query keep a few plan variants and picks one by the value passed. It solves the simple skew cases without code changes."}],"cheat":[{"rule":"Suspect sniffing when a proc is sometimes fast, sometimes slow, same code.","why":"The cached plan was built for one value and suits others badly."},{"rule":"Use `OPTION (RECOMPILE)` for infrequent or reporting procs.","why":"It builds the right plan per value, at small CPU cost that rarely matters when calls are few."},{"rule":"Split known-skewed values into separate sub-procs.","why":"Each branch caches its own plan suited to its data size."},{"rule":"Do not rely on clearing the plan cache as a fix.","why":"Whichever value runs first compiles the next plan, so the issue can return."},{"rule":"On SQL Server 2022, try compatibility level 160 for simple skew.","why":"PSP caches multiple plans per query automatically."}]},"querystore":{"quiz":[{"q":"A query was 50 ms for months and is 8 seconds today. No code changed. What does Query Store help you do?","options":["See both plans for the query side by side and force the good one","Delete the statistics","Roll back the SQL Server version","Rewrite the query automatically"],"answer":0,"why":"Query Store keeps each plan the query used plus runtime stats. You can compare them and use `sp_query_store_force_plan` to pin the good plan."},{"q":"Query Store silently stops recording new data. Which is a common cause?","options":["Someone enabled `CAPTURE_MODE = AUTO`","It ran out of storage and switched to `READ_ONLY`","It only records on weekends","The database was restored"],"answer":1,"why":"When storage is full and cleanup can’t keep up, it flips to `READ_ONLY` without an error. Alert on `actual_state_desc` not being `READ_WRITE`."},{"q":"You forced plan A, then someone dropped the index plan A needs. What happens?","options":["The query errors out","The index is recreated automatically","Forcing fails quietly, SQL Server picks its own plan, and the failure is only noted in the plan’s columns","The forced plan keeps working from a cache"],"answer":2,"why":"The forced plan cannot be followed without its index, so SQL Server compiles a normal plan and records `last_force_failure_reason_desc`. Review forced plans regularly."},{"q":"You cannot change the app’s SQL but need `OPTION (RECOMPILE)` on one query. What fits?","options":["Plan forcing","Dropping Query Store","Editing the plan cache","Query Store hints with `sp_query_store_set_hints` (SQL Server 2022+ and Azure SQL)"],"answer":3,"why":"Query Store hints attach a hint to a query id without touching code. Forcing pins a plan, which is a different tool for a different problem."}],"cheat":[{"rule":"Use `QUERY_CAPTURE_MODE = AUTO` for production.","why":"`ALL` stores thousands of one-off queries and can fill the store."},{"rule":"Alert when `actual_state_desc` is not `READ_WRITE`.","why":"A full store silently stops recording with no error."},{"rule":"Review forced plans monthly via `last_force_failure_reason_desc`.","why":"Forcing can quietly stop working, for example if its index was dropped."},{"rule":"Fix the root cause, then unforce the plan.","why":"A forced plan is frozen, so the optimizer cannot adapt as data grows."},{"rule":"Keep Query Store on in production, and on before upgrades.","why":"Overhead is small, and it is your baseline for finding regressions after a compat level change."}]},"spills":{"quiz":[{"q":"A Sort has a yellow warning triangle: it used tempdb. What most likely caused it?","options":["The memory grant was sized from an estimate that was too low","The disk is full","The index is unique","The query uses `ORDER BY`"],"answer":0,"why":"The grant is booked before running, based on expected rows. If real rows are far higher, the sort runs out of memory and spills to disk."},{"q":"What is the downside of a memory grant that is far too big?","options":["The query fails","Unused memory sits idle while other queries queue for it","It forces a spill","Nothing, extra is free"],"answer":1,"why":"Granted memory is reserved even if unused, so other queries may wait on `RESOURCE_SEMAPHORE`. Over-granting hurts concurrency just as under-granting hurts speed."},{"q":"Where should you look first to fix repeated spills in one plan?","options":["Server hardware only","The network","The row estimate: statistics, sargability, `#temp` instead of `@table`","Collation settings"],"answer":2,"why":"The grant comes from the estimate, so a better estimate gives a better grant. Fresh statistics and sargable filters improve it."},{"q":"Which DMV shows queries holding or waiting for memory grants right now?","options":["`sys.dm_os_wait_stats`","`sys.indexes`","`sys.dm_db_missing_index_details`","`sys.dm_exec_query_memory_grants`"],"answer":3,"why":"It lists requested, granted and used memory per session, so you can see who waits for a grant and who got far more than they used."}],"cheat":[{"rule":"Spot spills via the yellow warning on Sort or Hash Match.","why":"It says the operator used tempdb for lack of memory."},{"rule":"Fix spills by fixing the row estimate.","why":"Grants are sized from estimated rows, so better estimates give properly sized grants."},{"rule":"Prefer `#temp` tables over `@table` for large sets.","why":"`#temp` gets statistics, so estimates and grants are more accurate."},{"rule":"Watch for `RESOURCE_SEMAPHORE` waits.","why":"They mean queries are queueing for memory grants."}]},"indexing":{"quiz":[{"q":"A query selects `Amount, BorrowerId` with `WHERE Status = 'Open'` and uses an index on `(Status)` only. Matching rows cost a lot. Why?","options":["Each row needs a Key Lookup into the clustered index to get the missing columns","Indexes cannot filter on text","The clustered index is disabled","`Status` is too short to index"],"answer":0,"why":"A nonclustered index holds only its key plus the clustered key. Other columns require a trip back to the table per row. `INCLUDE (Amount, BorrowerId)` removes those trips."},{"q":"For `WHERE Status = 'Open' AND CreatedDate > @d`, which key order gives the tightest seek?","options":["`(CreatedDate, Status)`","`(Status, CreatedDate)`","Two separate single-column indexes always beat both","Order does not matter"],"answer":1,"why":"Equality column first, range column last. With `(CreatedDate, Status)` the seek only narrows on the date, then checks `Status` row by row."},{"q":"An index has thousands of updates and near-zero seeks or scans in `sys.dm_db_index_usage_stats`. What is it?","options":["Essential, as updates prove it is used","A columnstore index","A strong candidate to drop (after checking a full business cycle)","A filtered index"],"answer":2,"why":"Every write must maintain the index, so lots of writes with no reads is pure cost. Still confirm over a full cycle, because a rare report may use it."},{"q":"The missing-index DMV suggests a new index with a high impact number. Should you create it as-is?","options":["Yes, it is calculated for the whole workload","Yes, but only on Mondays","No, missing-index data is always wrong","No, it is a hint for one query, ignores existing indexes and write cost, and often suggests near-duplicates"],"answer":3,"why":"Suggestions are designed per query in isolation. Review them against current indexes and consider widening an existing one instead."}],"cheat":[{"rule":"Put equality columns first in the key, range columns last.","why":"The seek narrows through equalities, then runs one tight range."},{"rule":"Use `INCLUDE` for columns you only select to remove key lookups.","why":"They live in the leaf level so no trip to the clustered index is needed."},{"rule":"Use filtered indexes when queries target a small slice like open loans.","why":"The index is smaller, faster and cheaper to maintain."},{"rule":"Drop indexes that are written to but never read.","why":"Every insert and update pays for them with nothing gained."},{"rule":"Treat missing-index suggestions as hints, not orders.","why":"They ignore existing indexes and write cost, and often produce duplicates."}]},"ixstrategy":{"quiz":[{"q":"Index key `(Broker, Status, Month)`. Query: `Broker = 'B1' AND Status > 'A'` plus `Month = 3`. How far can the seek narrow?","options":["All three columns","Through Broker and the Status range, then `Month` is checked row by row","Only Broker","None, it must scan"],"answer":1,"why":"A seek uses columns left to right while each is an equality. The first range column (Status) is the last one the seek can use. Later columns only filter rows inside it."},{"q":"Why is a Key Lookup plan fine for 20 matching rows but not for 40,000 of 100,000 loans?","options":["Lookups are free until 50,000 rows","SQL Server cannot do lookups on large tables","Lookups cost about 3 reads each, so past a tipping point scanning the table is cheaper","Scans are always slower"],"answer":2,"why":"Each lookup repeats random page reads. Once the matching rows reach roughly a quarter to a third of the table’s page count, reading everything once is cheaper, often sooner than people expect."},{"q":"An index shows zero reads in `sys.dm_db_index_usage_stats`, but the server was restarted 2 days ago. What is the safe conclusion?","options":["Drop it now","It is definitely a duplicate","Rebuild it","Not enough history: the counters reset on restart and rare jobs like quarter-end reports may use it"],"answer":3,"why":"Usage stats reset on restart, and 2 days cannot see a monthly or quarterly job. Check uptime and review over a full business cycle. Also unique indexes enforce rules without reads."},{"q":"Fill factor 70 is set server-wide. Why is that usually a mistake?","options":["It leaves empty space in every index, even ever-increasing and read-only ones that never split","It makes indexes unique","It disables page splits globally for good","It only affects heaps"],"answer":0,"why":"Empty space costs more pages to read and cache. Set fill factor per index only where random inserts cause splits, and measure density before and after."}],"cheat":[{"rule":"Order keys as equality columns, then the range column, then INCLUDE.","why":"Equalities and one range narrow the seek, and INCLUDE covers the select list so there is no key lookup."},{"rule":"Widen an existing index before adding a new one.","why":"One index serving three queries costs less to maintain than three indexes."},{"rule":"Check uptime and a full business cycle before dropping an index.","why":"Usage stats reset on restart and rare reports look unused."},{"rule":"Pick a narrow, unique, static, ever-increasing clustered key.","why":"The key is copied into every nonclustered index, and changing it rewrites them all."},{"rule":"Set fill factor per index, not server-wide.","why":"Only random-insert indexes need free space. Elsewhere it just wastes pages."}]},"columnstore":{"quiz":[{"q":"Why does a columnstore segment compress so well?","options":["It deletes duplicate rows","It holds one column, so values are similar and dictionary, bit-packing and run-length tricks work","It stores only the first 100 rows","It uses the same format as a heap"],"answer":1,"why":"Each segment holds a single column, so values look alike. Alike values squash down far smaller than whole rows mixing every type."},{"q":"Fact data is loaded in random date order. A report asks for March only. What happens?","options":["Rowgroups for other months are skipped for free","The query uses a seek","Segment elimination barely helps, since every rowgroup’s min/max spans the whole year","The data is auto-sorted"],"answer":2,"why":"Elimination relies on each segment’s min and max. If each rowgroup holds all months, none can be skipped. Loading in date order gives tight ranges."},{"q":"You delete 300,000 rows from compressed rowgroups. What actually happens to them?","options":["They are physically removed immediately","They move to the delta store","The index is rebuilt automatically","They are marked in a delete bitmap but still stored and scanned"],"answer":3,"why":"Compressed rowgroups are read-only, so deletes are ticks in a bitmap. The space is not freed until `REORGANIZE` or a rebuild, so watch `deleted_rows`."},{"q":"A job inserts rows one at a time all day into a clustered columnstore table. What is the effect?","options":["Rows pile up in open delta rowgroups, uncompressed with no min/max labels until the tuple mover compresses them","They compress instantly","Inserts are blocked","They go straight to compressed rowgroups"],"answer":0,"why":"Small inserts go to the delta store, an ordinary rowstore b-tree. Only batches of 102,400 rows or more skip it and go straight to compressed rowgroups."}],"cheat":[{"rule":"Use columnstore for big read-heavy analytics, not single-row OLTP.","why":"It reads whole compressed columns fast but has no sorted order for single-row lookups."},{"rule":"Load in batches of 102,400+ rows.","why":"Large batches skip the delta store and go straight to compressed rowgroups."},{"rule":"Load data in date order, or use an ordered clustered columnstore index.","why":"Tight min/max ranges let segment elimination skip most rowgroups."},{"rule":"Watch `deleted_rows`; reorganize or rebuild above about 10%.","why":"Deleted rows still take space and still get scanned."},{"rule":"Confirm the plan shows Batch execution mode.","why":"Row mode on a columnstore scan loses much of the speedup."}]},"joinalgo":{"quiz":[{"q":"A query joins 5 loans to a 40-million-row table that has an index on the join column. Which operator is usually the best fit?","options":["Hash Match, because it handles big tables","Nested Loops, because one side is small and the other has an index to look up in","Merge Join, because indexes always make both sides sorted","All three cost the same, so the choice never matters"],"answer":1,"why":"Nested Loops does one quick index lookup per row on the small side. Hash Match would build and probe a big structure for no reason."},{"q":"An execution plan shows a Hash Match that was given too little memory. What is the likely side effect?","options":["It silently drops rows that don’t fit","It switches itself to a Nested Loops join","It spills to tempdb and gets slower","It sorts the data first for free"],"answer":2,"why":"Hash Match needs a memory grant for its trays. If the grant is too small it spills to tempdb, which is much slower than memory."},{"q":"Why can a Merge Join suddenly become expensive?","options":["Because it needs a memory grant for the build side","Because SQL Server has to add a Sort when the inputs don’t arrive already sorted","Because it only works on tables with fewer than 100 rows","Because it reads every row twice by design"],"answer":1,"why":"Merge Join is cheap when both inputs come sorted from indexes. If SQL Server must add a Sort first, that sort can cost more than the join."},{"q":"The optimiser estimated 10 rows but 1,000,000 arrive and it picked Nested Loops. What went wrong?","options":["Nested Loops can’t run on more than 1,000 rows","A bad row estimate made it choose a strategy meant for small inputs","The join column had no data type","SQL Server ignored your join condition"],"answer":1,"why":"The optimiser plans from its estimate. A wrong estimate picks an operator built for small inputs, then it does a million lookups."}],"cheat":[{"rule":"You write what to join; the optimiser picks the operator.","why":"Nested Loops, Hash Match and Merge Join each win in different situations, so you rarely force one."},{"rule":"Nested Loops: small outer side plus an index on the inner side.","why":"Each outer row costs one index lookup, which is cheap when there are few rows."},{"rule":"Hash Match suits big, unsorted inputs but needs a memory grant.","why":"Too little memory means a spill to tempdb and a slow query."},{"rule":"Merge Join wants both inputs already sorted on the join column.","why":"An extra Sort in the plan can cost more than the join itself."},{"rule":"Wrong join choice? Check row estimates first.","why":"Bad estimates, not the operators themselves, are the usual cause."}]},"splits":{"quiz":[{"q":"Why do inserts into a clustered index keyed on `NEWID()` cause more page splits than an `IDENTITY` key?","options":["GUIDs are larger than INT, so they never fit","Random keys land in the middle of already-full pages, which then have to split","IDENTITY keys are cached, so SQL Server skips the write","GUIDs can’t be sorted, so every page is rebuilt"],"answer":1,"why":"IDENTITY always appends to the last page. Random GUIDs hit pages anywhere in the index, and full pages must split."},{"q":"What does a page split actually do?","options":["Moves half the rows of a full page to a new page, costing extra writes and log","Deletes the oldest rows to make space","Compresses the page so more rows fit","Locks the whole table until it finishes"],"answer":0,"why":"Half the rows move to a brand-new page. That means extra I/O and log, and leaves half-empty pages for later reads to wade through."},{"q":"You must keep a GUID key. What is a sensible way to reduce page splits?","options":["Use `NEWID()` but add `NOLOCK`","Use `NEWSEQUENTIALID()` as the default, or leave free space with a lower `FILLFACTOR`","Store the GUID as text instead","Drop the primary key"],"answer":1,"why":"A sequential GUID is ever-increasing so inserts go at the end. A lower fill factor leaves room on each page so fewer splits happen."},{"q":"After many random inserts, pages are on average about 60% full. What is the main cost?","options":["Data is lost","More pages to read for the same rows, so scans are slower","Queries return rows in random order","Statistics stop updating"],"answer":1,"why":"Partly empty pages hold fewer rows, so every later read touches more pages for the same data."}],"cheat":[{"rule":"Prefer ever-increasing clustered keys like `IDENTITY` or an insert date.","why":"New rows always go on the last page, so pages fill fully and rarely split."},{"rule":"Avoid `NEWID()` as a clustered key.","why":"Random values land mid-index, forcing splits, extra log writes and half-empty pages."},{"rule":"Need a GUID? Use `NEWSEQUENTIALID()`.","why":"It is increasing, so inserts append instead of splitting pages."},{"rule":"Leave room with `FILLFACTOR` when you can’t avoid random inserts.","why":"Free space on each page means an insert doesn’t have to split it straight away."}]},"tempdata":{"quiz":[{"q":"What is the key difference between a #temp table and a table variable (before SQL Server 2019)?","options":["#temp tables can’t be indexed","#temp tables have statistics; table variables don’t, so the optimiser guesses 1 row","Table variables are stored only in memory","#temp tables disappear after each statement"],"answer":1,"why":"Statistics let the optimiser see real row counts. Without them, a big table variable is planned as if it had one row."},{"q":"You join 50,000 rows in a table variable (SQL Server 2016) to dbo.Loan. What is the likely problem?","options":["The query errors with an out-of-rows message","The optimiser expects 1 row and may pick Nested Loops, which is slow for 50,000","The join returns only 1 row","SQL Server converts it to a #temp table automatically"],"answer":1,"why":"With a guess of 1 row, a plan built for tiny input gets a huge one. Use a #temp table, or rely on 2019+ deferred compilation."},{"q":"A transaction inserts a log row into a @table variable, then rolls back. What happens to the row?","options":["It is rolled back with everything else","It survives, which makes table variables handy for logging inside a failed transaction","The ROLLBACK fails","It moves to tempdb permanently"],"answer":1,"why":"Table variables are not affected by ROLLBACK, unlike #temp tables. That quirk is useful for keeping error logs."},{"q":"A CTE is referenced twice in one query. How many times does its query run?","options":["Once, because the CTE is stored","Possibly twice, because a CTE is not materialised","Never; CTEs can only be used once","Once per column selected"],"answer":1,"why":"A CTE is just a named query that is expanded where used. If you need the result twice, put it in a #temp table."}],"cheat":[{"rule":"Use a #temp table when the row count is large or unknown.","why":"It gets statistics, so the optimiser can pick a sensible join."},{"rule":"Use a @table variable for small sets only, or for logging that must survive ROLLBACK.","why":"Contents survive a ROLLBACK, but column statistics are missing."},{"rule":"Start temp-table scripts with `DROP TABLE IF EXISTS #Ids;`.","why":"This makes re-runs safe (SQL Server 2016+)."},{"rule":"Don’t expect a CTE to cache its result.","why":"It is not materialised, so a CTE used twice runs twice."},{"rule":"On SQL Server 2019+ (compatibility level 150), table variables get a better row estimate.","why":"Deferred compilation uses the real row count at first compile, but there are still no column statistics."}]},"types":{"quiz":[{"q":"You add 0.1 to a FLOAT ten times and compare the total to 1. What happens?","options":["Equal, because 10 x 0.1 is 1","Not equal, because 0.1 can’t be stored exactly in binary","An overflow error","Equal only on 64-bit servers"],"answer":1,"why":"FLOAT is binary, and 0.1 has no exact binary form. Tiny errors pile up, so money belongs in `DECIMAL`."},{"q":"A DATETIME column stores '2026-03-31 23:59:59.999'. What actually ends up stored?","options":["The exact value","1 April 2026 00:00:00.000, because DATETIME rounds to about 3 ms steps","30 March 2026","NULL"],"answer":1,"why":"DATETIME rounds milliseconds to end in 0, 3 or 7, so .999 rounds up to midnight and lands on the next day."},{"q":"What is the safest way to filter for everything in March 2026?","options":["`\u003c= '2026-03-31 23:59:59.999'`","`>= '20260301' AND \u003c '20260401'`","`BETWEEN '20260301' AND '20260331'`","`MONTH(CreatedDate) = 3`"],"answer":1,"why":"A half-open range works for every date type and catches the whole last day. BETWEEN can miss it, and wrapping the column in a function blocks index use."},{"q":"An NVARCHAR parameter is compared with an indexed VARCHAR column. Why can this be slow?","options":["NVARCHAR strings are always longer","The column can be converted row by row to the higher type, which often prevents an index seek","SQL Server rejects the comparison","The index is rebuilt each time"],"answer":1,"why":"NVARCHAR outranks VARCHAR, so the column side may be converted. With SQL collations that usually turns a seek into a scan. Match the parameter type to the column."}],"cheat":[{"rule":"Store money in `DECIMAL`, never `FLOAT`.","why":"FLOAT is binary and can’t hold most decimal fractions exactly, so errors build up."},{"rule":"Use `DATETIME2` for new columns, not `DATETIME`.","why":"DATETIME rounds milliseconds and '23:59:59.999' can jump to the next day."},{"rule":"Filter dates with `>= start AND \u003c next start`.","why":"This is safe for every date type and covers the whole last day."},{"rule":"Match parameter types to column types.","why":"A mismatch can convert the column and turn an index seek into a full scan."}]},"dates":{"quiz":[{"q":"A birth date column has no time of day in the business rules. Which type fits best?","options":["`DATETIME`","`DATE`","`DATETIME2(7)`","`VARCHAR(10)`"],"answer":1,"why":"`DATE` is 3 bytes and has no hidden midnight, so `= '20260304'` matches. Text dates sort wrongly and accept nonsense."},{"q":"A British-language login runs `WHERE OldCreated >= '2026-03-01'` on a DATETIME column. What can go wrong?","options":["Nothing; ISO format is always safe","It may be read as year-day-month, giving 3 January","SQL Server refuses to run it","It is read as 1 March, always"],"answer":1,"why":"For DATETIME, 'YYYY-MM-DD' follows the session’s DATEFORMAT. `'20260301'` or a typed DATE parameter is safe everywhere."},{"q":"`DATEDIFF(YEAR, '20251231', '20260101')` returns 1. Why?","options":["It rounds up","It counts calendar year boundaries crossed, not full years","It is a bug fixed in 2022","It counts leap years only"],"answer":1,"why":"DATEDIFF counts boundaries, so one day apart can still be one year. For ages, subtract 1 if the birthday hasn’t occurred yet."},{"q":"Due dates are built with `@due = DATEADD(MONTH, 1, @due)` from a loan settled on 31 January. What happens?","options":["Every due date stays on the 31st","After February it drifts to the 28th forever","It errors in February","It skips February"],"answer":1,"why":"Adding a month to 31 Jan clips to 28 Feb, and chaining keeps the 28th. Use `DATEADD(MONTH, n, @settled)` from the start date instead."}],"cheat":[{"rule":"Use `DATE` when time of day doesn’t matter.","why":"No hidden midnight to break equality checks, and only 3 bytes."},{"rule":"Write literals as 'YYYYMMDD' or 'YYYY-MM-DDThh:mm:ss'.","why":"These read the same under every language and DATEFORMAT."},{"rule":"Remember `DATEDIFF` counts boundaries, not whole units.","why":"Ages and full months need a correction, or an under-18 slips through."},{"rule":"Build schedules from the start date, not the previous due date.","why":"Chaining `DATEADD(MONTH, 1, ...)` loses the 31st once clipped."},{"rule":"Store UTC; convert with `AT TIME ZONE` only for display.","why":"UTC has no daylight-saving jumps so sorting and subtraction stay right."}]},"transactions":{"quiz":[{"q":"With `XACT_ABORT OFF`, a foreign key violation hits the second of three statements in a transaction. What happens by default?","options":["Everything is rolled back automatically","Only the failing statement fails; later statements run and COMMIT saves a partial change","The connection closes","SQL Server retries the statement"],"answer":1,"why":"Many errors abort just the statement. `SET XACT_ABORT ON` makes them roll back the whole transaction."},{"q":"In the standard CATCH block, why is `THROW;` placed after the rollback?","options":["To undo the rollback","To re-raise the original error so the caller knows the work failed","To stop the transaction counting","To clear `@@TRANCOUNT`"],"answer":1,"why":"Without it the error is swallowed and the caller thinks everything worked. Bare `THROW;` keeps the original number, message and line."},{"q":"What does turning on RCSI (`READ_COMMITTED_SNAPSHOT`) change?","options":["Writers no longer lock rows","Readers get the last committed version from the version store and don’t wait for writers","Dirty reads become allowed","Transactions commit faster"],"answer":1,"why":"Readers see a consistent committed copy kept in tempdb. Writers still lock each other, but readers and writers stop blocking."},{"q":"Why use `UPDLOCK, HOLDLOCK` in an upsert's existence check?","options":["To make the SELECT faster","To lock the key range so no other session can insert between the check and the write","To avoid using a transaction","To skip locked rows"],"answer":1,"why":"Without it two sessions can both see 'missing' and both insert. HOLDLOCK locks the range even for rows that don’t exist yet."}],"cheat":[{"rule":"Start every writing proc with `SET XACT_ABORT ON` and `SET NOCOUNT ON`.","why":"Runtime errors then roll back the whole transaction, and extra row-count messages are suppressed."},{"rule":"Use TRY/CATCH: `IF @@TRANCOUNT > 0 ROLLBACK; THROW;`.","why":"Rolls back safely, then passes the real error to the caller."},{"rule":"Turn on RCSI for busy OLTP databases, after checking tempdb.","why":"Readers stop waiting for writers, but old row versions live in tempdb."},{"rule":"Keep `NOLOCK` away from money.","why":"It can read uncommitted rows and skip or repeat rows without any warning."},{"rule":"Upsert with `UPDLOCK, HOLDLOCK` inside a transaction.","why":"Locks the key range so another session can’t slip in between the check and the write."}]},"datafix":{"quiz":[{"q":"You expected 212 rows but the UPDATE inside your transaction changed 640. What should you do?","options":["COMMIT anyway; the fix probably still worked","ROLLBACK and investigate","Run the UPDATE again to be sure","Wait for the locks to expire"],"answer":1,"why":"A count mismatch is the cheapest warning you get. Roll back first, then find out why, before anything is saved."},{"q":"You highlight only the `UPDATE ... SET` lines of a fix script and press F5, missing the next line with `WHERE`. What runs?","options":["Nothing; SSMS needs the full script","Just the highlighted text, so the UPDATE runs on every row and the guard is skipped","The whole script anyway","Only the WHERE line"],"answer":1,"why":"With a selection, F5 runs only that text. Run fix scripts whole, with nothing highlighted, so the WHERE and the guard both run."},{"q":"Why must `SET @Actual = @@ROWCOUNT` come on the very next line after the UPDATE?","options":["`@@ROWCOUNT` is lost when the batch ends","Almost any other statement, like PRINT or BEGIN TRAN, resets it","Variables can’t be set later","It makes the UPDATE faster"],"answer":1,"why":"`@@ROWCOUNT` only describes the most recent statement. Copy it into a variable immediately, then test the variable."},{"q":"An `UPDATE ... FROM ... JOIN` matches two import rows to one loan. What happens?","options":["Error 8672 stops it","It updates the loan once using one of the matches, with no guarantee which","Both values are averaged","The loan is updated twice, in order"],"answer":1,"why":"UPDATE silently picks one match. De-duplicate the source first (for example `ROW_NUMBER()`); MERGE would stop with error 8672 instead."}],"cheat":[{"rule":"Look, change, count, decide: SELECT first, then change in a transaction.","why":"A SELECT is harmless, and until COMMIT the change can still be undone."},{"rule":"Write the SELECT row count down; use it as `@Expected`.","why":"Code can’t check 'about two hundred', but it can stop on a mismatch."},{"rule":"Capture `@@ROWCOUNT` on the next line, then COMMIT or ROLLBACK straight away.","why":"Other statements reset it, and open transactions hold locks."},{"rule":"Save old values with `OUTPUT deleted...` into a ticket-named table.","why":"After COMMIT, ROLLBACK can’t help, so you need your own undo."},{"rule":"Make the source one row per target before `UPDATE ... FROM`.","why":"Duplicate matches update with an arbitrary value and no error."}]},"locking":{"quiz":[{"q":"Why does the U (update) lock exist?","options":["To let many sessions update the same row at once","To stop two readers both upgrading to X and deadlocking, since only one session can hold U","To skip locking entirely","To make reads faster than S"],"answer":1,"why":"Readers can still share, but only one session can hold U on a row. That stops the classic read-then-update deadlock."},{"q":"A single UPDATE touches 8,000 rows in dbo.Loan. What may SQL Server do?","options":["Fail with a lock error","Escalate to one table lock, blocking other sessions on the table","Convert the rows to read-only","Release locks as it goes"],"answer":1,"why":"After about 5,000 locks on one table it tries to swap them for a table lock. Batch big writes in chunks under that limit."},{"q":"Two sessions read a balance of $500, each add $100 in the app and save $600. What is this bug called and what avoids it?","options":["A dirty read; use NOLOCK","A lost update; do the maths in one `UPDATE`, use `UPDLOCK`, or a rowversion check","A phantom; use SERIALIZABLE only","A deadlock; retry"],"answer":1,"why":"Both reads saw the same value, so the second write overwrote the first. `Balance = Balance + @Amount` is the simplest cure."},{"q":"Several workers pull jobs from one table with `UPDLOCK`. They queue up behind each other. What helps?","options":["Add `NOLOCK`","Add `READPAST` so each worker skips locked rows and takes the next free job","Use `TABLOCK`","Use `HOLDLOCK`"],"answer":1,"why":"Without READPAST everyone waits for the first ready row. READPAST skips locked rows, but results may omit them."}],"cheat":[{"rule":"Keep transactions short; never wait for a user or API inside one.","why":"Write locks last until COMMIT, so everyone needing those rows waits too."},{"rule":"Touch tables in the same order in every proc.","why":"Opposite orders create deadlocks."},{"rule":"Index the WHERE clause of your writes.","why":"A scan locks far more rows than a seek, causing more blocking."},{"rule":"Batch big changes to stay under about 5,000 locks per statement.","why":"Past that, SQL Server may lock the whole table and freeze everyone."},{"rule":"Use hints as scalpels; don’t sprinkle `NOLOCK`.","why":"A hint hides blocking by returning wrong answers instead of fixing it."}]},"deploy":{"quiz":[{"q":"Why must a CI/CD deploy script be idempotent?","options":["So it runs faster","Because pipelines may run it more than once, and the second run must do nothing harmful","So it avoids using transactions","So it only works on empty databases"],"answer":1,"why":"Retries, re-deploys and half-patched environments all rerun scripts. Existence checks make a second run harmless."},{"q":"A script runs `ALTER TABLE dbo.Loan ADD NewCol INT NULL;` with no guard. What happens on the second run?","options":["It quietly does nothing","It fails because the column already exists","It adds a second column","It drops the first one"],"answer":1,"why":"Adding an existing column is an error. Guard with `IF COL_LENGTH('dbo.Loan','NewCol') IS NULL`."},{"q":"Which statement is already safe to re-run (SQL Server 2016 SP1+)?","options":["`CREATE PROCEDURE dbo.usp_X AS ...`","`CREATE OR ALTER PROCEDURE dbo.usp_X AS ...`","`INSERT dbo.LoanStatus VALUES ('WD','Withdrawn')`","`CREATE INDEX IX_Loan_Status ON dbo.Loan (Status)`"],"answer":1,"why":"`CREATE OR ALTER` creates or replaces. The others fail or duplicate on a second run unless guarded by an existence check."}],"cheat":[{"rule":"Guard every change with an existence check.","why":"The second run then does nothing instead of failing."},{"rule":"Use `COL_LENGTH` for columns, `sys.indexes` for indexes, `NOT EXISTS` for seed rows.","why":"Each checks whether the change is already there."},{"rule":"Use `CREATE OR ALTER` for procs (2016 SP1+) and `DROP TABLE IF EXISTS` (2016+).","why":"Both are built-in safe-to-rerun forms."},{"rule":"Test by running the script twice.","why":"A script that survives two runs will survive retries."}]},"dynamic":{"quiz":[{"q":"Why is `sp_executesql` with parameters safer than building SQL with `+ @State +`?","options":["It encrypts the query","Values stay as data and can’t become code, and one cached plan is reused","It runs faster only on small tables","It ignores quotes"],"answer":1,"why":"A parameter is never parsed as SQL, so `' OR 1=1 --` is just text. Concatenation lets the value rewrite the query."},{"q":"A search proc takes a table name from the user. Why can’t a parameter do this?","options":["Table names are too long","Object names can’t be parameters, so use `QUOTENAME()` on the name","Parameters only work with numbers","It can, with `@t`"],"answer":1,"why":"Parameters carry values, not identifiers. `QUOTENAME()` wraps the name in brackets so it can’t break out of the identifier."},{"q":"A user enters `'; DROP TABLE Loan; --` as State. What happens with concatenation, and with `sp_executesql`?","options":["Both run the DROP","Concatenation may run the DROP; the parameterised version just searches for that text","Neither runs it","Only the parameterised version runs the DROP"],"answer":1,"why":"Concatenation closes the string and starts a new command. The parameter stays sealed, so it’s only a value that matches nothing."}],"cheat":[{"rule":"Pass values with `sp_executesql` parameters, never by concatenation.","why":"Parameters stay data, so injected text can’t run as code."},{"rule":"Wrap object names in `QUOTENAME()`.","why":"Names can’t be parameters, and brackets stop identifier breakouts."},{"rule":"Declare dynamic SQL as `NVARCHAR(MAX)`.","why":"`sp_executesql` needs Unicode text and long queries must not be truncated."},{"rule":"Parameters also let SQL Server reuse one cached plan.","why":"Concatenating compiles a new plan for every distinct string."}]},"security":{"quiz":[{"q":"Ben is in the `reporting` role, which has `GRANT SELECT ON SCHEMA::dbo`. Someone also ran `DENY SELECT ON dbo.Salary TO interns`, and Ben is also in `interns`. Can Ben read `dbo.Salary`?","options":["Yes, the schema GRANT is broader than a single-table DENY","Yes, because he has two roles and the GRANT came first","No, any DENY beats every GRANT","It depends on which role he joined last"],"answer":2,"why":"Permissions add up from all roles, then one rule decides: any DENY wins over any GRANT. The wider schema GRANT does not override the narrower DENY."},{"q":"An app login only has `EXECUTE` on `dbo.GetLoan`, and it has no `SELECT` on `dbo.Loan`. Why does the proc still work?","options":["Proc and table have the same owner, so the ownership chain skips the table check","`EXECUTE` quietly includes `SELECT` on every table","Procs always run as sysadmin","SQL Server caches the data so no table permission is needed"],"answer":0,"why":"When the proc and table share an owner, SQL Server trusts the owner and skips the table check. Dynamic SQL or a different owner breaks the chain, and the check returns."},{"q":"The app’s password leaks. Which login setup limits the damage most?","options":["`db_owner` in the loans database","`db_datareader` plus `db_datawriter`","`sysadmin`, but with a long password","`EXECUTE` on the `api` schema only"],"answer":3,"why":"With only `EXECUTE` on procs, a thief can do only what those procs allow. Reader/writer lets them dump or change any table, and db_owner or sysadmin hands over far more."},{"q":"Support staff see masked incomes (dynamic data masking) but can run their own queries. Is the income protected?","options":["Yes, masking encrypts the stored value","No, they can still narrow down the value with `WHERE Income > 100000` style guesses","Yes, they cannot filter on a masked column","Only if they also lack `SELECT` on the schema"],"answer":1,"why":"Masking only changes what results display. The real data is still there, so yes/no questions in a `WHERE` clause can reveal it. It is a sticker, not a safe."},{"q":"Brokers should see only their own loans. What does a row-level security filter predicate do when broker B1 runs `SELECT * FROM dbo.Loan`?","options":["Returns an error for rows that belong to others","Returns all rows but masks the values","Silently removes other brokers’ rows from the result","Only works if every query includes `WHERE BrokerId = ...`"],"answer":2,"why":"SQL Server adds the filter automatically to every query, so other rows are simply not there and no error appears. That is the point: callers cannot forget the filter."}],"cheat":[{"rule":"Grant permissions to roles on schemas, not to people on single tables.","why":"People come and go. You edit one role’s members, and new tables in the schema are covered automatically."},{"rule":"Give apps `EXECUTE` on procs only, never `db_owner` or `sysadmin`.","why":"Assume the password will leak. Proc-only access caps what a thief can do."},{"rule":"Use one login per app per environment, and never reuse the prod password in test.","why":"Test servers are guarded less, and one login per app shows in the audit exactly who did what."},{"rule":"Remember any `DENY` beats any `GRANT`; `REVOKE` just removes an earlier grant or deny.","why":"REVOKE is not the same as saying no. It only takes back what was handed out before."},{"rule":"Treat masking as cosmetic; use row-level security or permissions for real protection.","why":"Masked data can still be inferred with `WHERE` guesses. Pick the encryption or audit feature that matches the threat."}]},"backup":{"quiz":[{"q":"Server dies Thursday 14:37. You have a Sunday full, nightly differentials and 15-minute log backups. Which restore chain is right?","options":["Sunday full, every differential, then all logs","Sunday full, then the newest differential, then log backups after it in order","Only the newest differential, then logs","Sunday full, then the log backups from Sunday onward, skipping differentials"],"answer":1,"why":"Each differential replaces the one before it, so only the latest is needed. Then every log backup after it is replayed in order. Using all differentials is unnecessary."},{"q":"A developer takes an ad-hoc full backup on Tuesday without `COPY_ONLY`, then deletes the file. What goes wrong?","options":["Later differentials are based on that deleted full, so they can’t be restored without it","Nothing, full backups are independent","The log chain is reset and point-in-time restore is impossible","The next scheduled full backup fails"],"answer":0,"why":"A differential holds changes since the latest full. If that full was the one-off and it is gone, the differentials depend on a file you no longer have. `COPY_ONLY` avoids this."},{"q":"A FULL-recovery database has no log backups and the log disk fills up. What is the correct fix?","options":["Shrink the log file","Switch to SIMPLE and forget about it","Restart SQL Server","Start taking log backups (or find the open transaction) so the log can be reused"],"answer":3,"why":"In FULL, log space is only freed after a log backup. Shrinking only treats the symptom and the log will grow again. Moving to SIMPLE drops point-in-time restore."},{"q":"Someone ran `DELETE` without a `WHERE` at 14:02. What is the safest way to recover the rows?","options":["Restore over the live database with `STOPAT` just before 14:02","Run `DBCC CHECKDB` with `REPAIR_ALLOW_DATA_LOSS`","Restore to a new copy with `STOPAT`, then insert the missing rows into the live table","Restore the last full backup over the live database"],"answer":2,"why":"Overwriting live data loses all good work after the stop time. Restoring to a copy and merging back keeps everything that happened since."},{"q":"The backup job reports success every night. What proves the backup is usable?","options":["Restoring it on a test server and running `DBCC CHECKDB`","The job status is green","The `.bak` file is large","`RESTORE VERIFYONLY` passes"],"answer":0,"why":"Success only means the file was written. VERIFYONLY checks readability and checksums but is not proof it restores. A real restore plus CHECKDB is."}],"cheat":[{"rule":"Get RPO and RTO numbers from the business before designing backups.","why":"They decide backup frequency, storage and whether a standby is needed. Without them you guess."},{"rule":"Use `WITH CHECKSUM` on every backup.","why":"Damaged pages are caught at backup time, not on the day you need to restore."},{"rule":"Use `COPY_ONLY` for one-off backups.","why":"Ad-hoc fulls can silently become the base for later differentials."},{"rule":"Never skip `NORECOVERY` on restores until the final file.","why":"NORECOVERY means wait, more is coming. Only the last restore uses `RECOVERY` to open the database."},{"rule":"Follow 3-2-1 and keep one copy immutable or offline.","why":"Ransomware deletes backups first. One copy on separate storage and off-site survives."},{"rule":"Test restores on a schedule and time them.","why":"Only a drill shows your real RTO and finds missing certificates or broken chains."}]},"ha":{"quiz":[{"q":"A DBA runs `DELETE FROM dbo.Loan` with no `WHERE` on the primary of an Availability Group. What happens on the replicas?","options":["Replicas keep the rows as a safety net","Only the asynchronous replica gets the delete","The AG blocks the delete","The delete is copied to them within moments, so you still need backups"],"answer":3,"why":"HA faithfully replicates every change, including bad ones. It protects against a server dying, not against mistakes or ransomware. You need both HA and backups."},{"q":"Why combine a synchronous replica in the same data centre with an asynchronous one in another region?","options":["Async is safer, sync is only for testing","Sync gives zero-loss automatic failover nearby; async avoids slowing every commit with a long-distance wait","Both must be sync or failover fails","Async replicas can be written to by apps"],"answer":1,"why":"Synchronous waits for the secondary to save the data, which is cheap on a fast local network. Over long distances that wait would slow every commit, so DR uses async."},{"q":"Why should an app connect to the AG listener rather than to `SQL-A` by name?","options":["The listener makes queries faster","The listener encrypts traffic","After failover, `SQL-A` may be a secondary, while the listener always points at the current primary","Server names are not allowed in connection strings"],"answer":2,"why":"The listener is a virtual name that follows whichever replica is primary. A hard-coded server name breaks the moment a failover happens."},{"q":"On a replica, the log send queue is growing. What does it tell you?","options":["Failover will take longer to finish replaying","Data the primary has not yet sent is at risk if it crashes, so your real RPO is worsening","The replica is offline for good","Backups are failing"],"answer":1,"why":"The send queue is unsent changes that would be lost in a crash (RPO). The redo queue, received but not replayed, affects how long failover takes (RTO)."},{"q":"A 4-hour planned patching downtime per year is counted against a 99.99% availability target. What is the issue?","options":["99.99% allows only about 53 minutes a year, so you need a standby to patch with failover","None, 99.99% allows several hours","Planned maintenance never matters for availability targets","99.99% only counts unplanned crashes"],"answer":0,"why":"With planned downtime counted, 99.99% allows roughly 53 minutes a year, so patching needs a second server you can fail over to."}],"cheat":[{"rule":"Treat HA as server-death protection, never as a backup.","why":"Replicas copy mistakes within milliseconds. Only a backup can undo a bad delete."},{"rule":"Connect apps to the listener with `MultiSubnetFailover=True`.","why":"The listener follows the primary, and the setting tries all subnets so reconnect after failover is fast."},{"rule":"Keep synchronous replicas close, and make remote ones asynchronous.","why":"Every sync commit waits for a network round trip."},{"rule":"Make apps retry on connection errors after failover.","why":"Failover drops connections and rolls back open transactions. A short back-off turns an outage into a slow page."},{"rule":"Copy logins and Agent jobs to every replica (or use a contained AG, 2022+).","why":"AGs move databases only. A missing login makes the app fail even though the database is up."},{"rule":"Alert on send and redo queue growth, not just up or down.","why":"They are your real RPO and RTO slipping quietly."}]},"batching":{"quiz":[{"q":"Why can one giant `DELETE` of 30 million rows hurt a server?","options":["It uses too much CPU only","SQL Server refuses deletes over a million rows","It deletes rows twice for safety","It is one huge transaction, so the log cannot be truncated until it ends and locks may escalate to a table lock"],"answer":3,"why":"Everything is logged and held until the statement finishes, and past roughly 5,000 locks SQL Server may swap to a table lock that blocks others. Batches commit and release both."},{"q":"In the loop `DELETE TOP (4000) ... IF @@ROWCOUNT = 0 BREAK;`, what is the `@@ROWCOUNT` check for?","options":["Counting total rows for a report","Rolling back the last batch","Stopping the loop once a batch deletes nothing","Making the delete faster"],"answer":2,"why":"When a batch deletes zero rows, there is nothing left to purge, so the loop exits. Without it the `WHILE 1 = 1` would run forever."},{"q":"What is the `WAITFOR DELAY` between batches for?","options":["It lets other sessions and log backups get a turn","It is required syntax for `TOP`","It avoids deadlocks entirely","It keeps the log from being written"],"answer":0,"why":"A short pause gives other queries and log backups room to run between batches. Batching only frees log space if recovery is SIMPLE or log backups happen regularly."}],"cheat":[{"rule":"Delete or update big tables in small batches (a few thousand rows).","why":"Each batch commits quickly, so locks are released and log space can be reused."},{"rule":"Break the loop when `@@ROWCOUNT = 0`.","why":"That is the signal that no matching rows remain."},{"rule":"Add a short `WAITFOR DELAY` between batches.","why":"Gives other sessions and log backups a chance to run."},{"rule":"Ensure SIMPLE recovery or frequent log backups while batching.","why":"Otherwise committed batches still cannot free their log space."}]},"partitioning":{"quiz":[{"q":"Is partitioning mainly a way to make every query faster?","options":["Yes, it always speeds up reads","Yes, but only on small tables","No, it only saves disk space","No, it is mainly for data management: fast loads and removals and per-slice maintenance"],"answer":3,"why":"A well-indexed table is often just as fast. The big wins are loading and removing millions of rows instantly and maintaining one slice at a time."},{"q":"A query uses `WHERE YEAR(OrderDate) = 2026` on a table partitioned by `OrderDate`. What happens?","options":["Partition elimination still works","SQL Server opens every partition because it cannot tell which hold matches","The query fails","Only the newest partition is read"],"answer":1,"why":"Wrapping the partition column in a function breaks elimination, like it breaks an index seek. Use a plain range such as `OrderDate >= '20260101' AND OrderDate \u003c '20270101'`."},{"q":"Why is `ALTER TABLE ... SWITCH PARTITION` so fast at archiving a month?","options":["It compresses the rows first","It runs in the background after returning","It changes metadata only, so no rows are copied or logged individually","It skips the lock"],"answer":2,"why":"SWITCH just re-points the partition to another table. Rows are not moved. It still needs a schema lock, which can queue behind a long query."},{"q":"You use `SPLIT RANGE` to add next month’s boundary, but that partition already holds data. What is the risk?","options":["No risk, it is metadata only","SQL Server physically moves and logs every affected row, possibly slower than the DELETE","The split silently fails","It deletes the existing rows"],"answer":1,"why":"SPLIT and MERGE are cheap only on empty partitions. Keep an empty partition at each end and add the next boundary early."},{"q":"Why must a unique index on a partitioned table include the partition column?","options":["Each partition can only check duplicates within itself, so the column keeps equal keys in the same partition","For speed only","SQL Server requires it for clustered indexes only","It does not need to"],"answer":0,"why":"Without the partition column, the index cannot be aligned, which blocks SWITCH. With it, equal keys can never sit in different partitions."}],"cheat":[{"rule":"Partition by the column most queries filter on, usually a date.","why":"If queries ignore it, every query opens every partition."},{"rule":"Do not partition small tables; good indexes beat partitions there.","why":"Below tens of millions of rows it adds complexity, not speed."},{"rule":"Filter on the bare partition column with a range, no functions.","why":"Functions or conversions on the column stop partition elimination."},{"rule":"Use `SWITCH` to archive or load; keep empty partitions at both ends.","why":"SWITCH is metadata only. SPLIT and MERGE on partitions with data move and log every row."},{"rule":"Rebuild one partition at a time with `REBUILD PARTITION = n`.","why":"Old months rarely change. Rebuilding only the busy one is faster and logs less."}]},"totals":{"quiz":[{"q":"You want per-state subtotals and a grand total over `State, Status`. Which `GROUP BY` fits?","options":["`GROUP BY CUBE (State, Status)`","`GROUP BY State, Status`","`GROUP BY GROUPING(State)`","`GROUP BY ROLLUP (State, Status)`"],"answer":3,"why":"ROLLUP adds a subtotal for each State plus a grand total. CUBE would also add subtotals per Status across all states, which you did not ask for."},{"q":"In a ROLLUP result, a row shows `NULL` in `State`. How do you tell a subtotal row from real NULL data?","options":["You can not tell","Check `State IS NULL`","Check `GROUPING(State) = 1`","Count the rows"],"answer":2,"why":"`GROUPING(col)` returns 1 only where that column was rolled up. A real NULL in the data gives 0."},{"q":"Why prefer one `GROUP BY ROLLUP` over three queries glued with `UNION ALL`?","options":["It usually reads the table once and builds every level from the same rows","UNION ALL is not allowed with aggregates","ROLLUP uses less memory always","UNION ALL removes duplicates"],"answer":0,"why":"Three glued queries read the table three times. One GROUP BY can compute detail, subtotals and total in a single pass."}],"cheat":[{"rule":"Use `ROLLUP` for hierarchical subtotals plus a grand total.","why":"Replaces several `UNION ALL` queries with one pass over the table."},{"rule":"Use `CUBE` when you need subtotals for every combination of columns.","why":"CUBE adds each column’s subtotal across the others, which ROLLUP does not."},{"rule":"Use `GROUPING SETS` to pick exactly the levels you want.","why":"Avoids computing levels you will not display."},{"rule":"Test `GROUPING(col) = 1` to label subtotal rows.","why":"Separates a rolled-up NULL from a genuine NULL in the data."}]},"more":{"quiz":[{"q":"Why does `OFFSET 980 ROWS FETCH NEXT 20 ROWS ONLY` get slower on later pages?","options":["The index gets fragmented","The result set grows","FETCH is slower than TOP","It still reads the skipped rows, then discards them"],"answer":3,"why":"OFFSET reads and throws away every earlier row, so page 50 costs about 50 times page 1. Keyset paging seeks past the last seen Id so every page costs the same."},{"q":"Two procs deadlock: one updates `Loan` then `Fee`, the other `Fee` then `Loan`. What is the best fix?","options":["Add `WAITFOR DELAY` to one","Make both touch tables in the same order, keep transactions short, and retry on error 1205","Run them at the same time more often","Switch to `NOLOCK`"],"answer":1,"why":"Opposite order is the classic cause. A consistent order means one session just waits in line. Retrying handles the rare victim, whose work was rolled back cleanly."},{"q":"`WHERE CreatedDate BETWEEN '20260301' AND '20260331'` on a datetime column misses most of 31 March. Why?","options":["`BETWEEN` excludes the end value","Dates are compared as text","`'20260331'` means midnight at the start of the day, so later times that day fall outside","BETWEEN only works on integers"],"answer":2,"why":"With a time component, the end value is the first instant of 31 March. Use `>= '20260301' AND \u003c '20260401'` instead."},{"q":"`DECLARE @Short VARCHAR(5) = NULL; SELECT ISNULL(@Short, 'Not provided');` returns what?","options":["`Not provided`","`Not p`","NULL","An error"],"answer":1,"why":"`ISNULL` takes the type and length of its first argument, so the text is cut to 5 characters. `COALESCE` does not truncate."},{"q":"In gaps and islands, why does subtracting `ROW_NUMBER()` from the month number group a streak?","options":["Inside a streak both go up by 1, so the difference stays constant; a missing month changes it","It sorts the months","It counts the missing rows","It removes duplicates"],"answer":0,"why":"Consecutive months and row numbers rise together, so their difference is the same. A gap makes the month jump ahead and the difference changes, starting a new group."}],"cheat":[{"rule":"Page with keyset (`WHERE Id > @Last`), not `OFFSET`, for deep paging.","why":"OFFSET re-reads skipped rows. Keyset seeks, so every page costs the same."},{"rule":"Touch tables in the same order, keep transactions short, and retry on 1205.","why":"Opposite lock order causes deadlocks. The victim is rolled back cleanly, so retrying usually works."},{"rule":"Use half-open date ranges (`>= start AND \u003c next start`), not `BETWEEN`.","why":"Midnight end values miss most of the last day when times are present."},{"rule":"Prefer `COALESCE` over `ISNULL` when text length matters.","why":"`ISNULL` can silently truncate to the first argument’s length."},{"rule":"Add a `ROWVERSION` column to stop lost updates.","why":"A save only succeeds if nobody changed the row since you read it."},{"rule":"Avoid `FORMAT()` on large result sets; use `CONVERT` or format in the app.","why":"FORMAT hands every value to .NET and can be 10 to 50 times slower."}]},"features":{"quiz":[{"q":"What does a temporal table (`SYSTEM_VERSIONING = ON`, SQL Server 2016+) give you?","options":["Automatic backups","Faster inserts","Row-level security","Automatic old row versions, so you can query the table as it was at any moment"],"answer":3,"why":"SQL Server copies each old version into a history table. You can then query with a point in time, like a time machine for rows."},{"q":"Why use `TRY_CAST(Amount AS DECIMAL(18,2)) IS NULL` on an import table?","options":["It fixes the bad values","It converts all values to NULL","It returns NULL for bad values instead of failing the whole query, so you can find them","It is faster than `CAST` always"],"answer":2,"why":"`CAST` errors on the first bad value. `TRY_CAST` returns NULL, so you can list the rows that would not convert."},{"q":"How does an indexed persisted computed column help a filter on `YEAR(CreatedDate)`?","options":["It stores the result so the index has something to seek on","It makes YEAR faster to calculate","It hides the function from the optimizer","It removes the need for any index"],"answer":0,"why":"A function wrapped on a column blocks index seeks. Persisting and indexing the expression gives SQL Server a real column to seek on."},{"q":"Why put `SET NOCOUNT ON` at the top of a procedure?","options":["It makes the proc run in a transaction","It disables error handling","It speeds up joins","It stops extra rows-affected messages that some clients mistake for result sets"],"answer":3,"why":"Those messages can confuse ADO-style clients into thinking extra result sets arrived, which breaks the app."}],"cheat":[{"rule":"Use `TRY_CAST` / `TRY_CONVERT` to clean imports without failing.","why":"Bad values become NULL instead of aborting the query."},{"rule":"Use `STRING_AGG` (2017+) instead of `FOR XML PATH` tricks.","why":"Easier to read and does not mangle characters like &."},{"rule":"Index a persisted computed column to make a function filter sargable.","why":"SQL Server can seek on the stored result."},{"rule":"Use `sys.partitions` for quick row counts instead of scanning with `COUNT(*)`.","why":"Row counts are already kept per partition, though they can be slightly off mid-change."},{"rule":"Put `SET NOCOUNT ON` at the top of every procedure.","why":"Stops extra messages that some clients read as result sets."}]},"habits":{"quiz":[{"q":"A query is slow. What is the best first step?","options":["Add an index on every column in the `WHERE`","Read the actual execution plan for scans, key lookups and big estimate gaps","Restart the server","Add `NOLOCK`"],"answer":1,"why":"The actual plan shows what really happened. Guessing at indexes often fixes the wrong thing."},{"q":"A proc has `BEGIN TRAN`, two updates and a `TRY/CATCH`, but no `SET XACT_ABORT ON`. The client times out mid-proc. What can go wrong?","options":["Nothing, TRY/CATCH covers every case","The proc will not compile","The CATCH block never runs, so the transaction can stay open holding locks, or partly applied","The transaction commits twice"],"answer":2,"why":"A client timeout (attention) skips CATCH. With XACT_ABORT ON the transaction is rolled back instead. TRY/CATCH then lets you log and report errors."},{"q":"Why write deploy scripts that check whether something already exists?","options":["It makes the script shorter","Deploys get re-run after timeouts, and an idempotent script skips finished steps instead of crashing halfway","SQL Server requires it","It speeds up the deploy"],"answer":1,"why":"Re-runs are common. A script safe to run twice leaves the database in a known state instead of half changed."},{"q":"Why is `WHERE CAST(IndexedCol AS varchar(20)) = @x` a problem?","options":["Wrapping the indexed column stops SQL Server seeking straight to rows, so it may check every row","`CAST` is deprecated","It returns wrong results","It locks the table"],"answer":0,"why":"Predicates should be sargable: leave the indexed column bare and match parameter types to column types."}],"cheat":[{"rule":"Read the actual execution plan before guessing at a fix.","why":"It shows scans, key lookups and estimate gaps that reveal the real cause."},{"rule":"Keep predicates sargable and match parameter types to column types.","why":"Functions or type mismatches on the column can force checking every row."},{"rule":"Use `SET XACT_ABORT ON` plus `TRY/CATCH` in every writing proc.","why":"XACT_ABORT rolls back even when CATCH never runs (timeouts, aborts); CATCH lets you log the error."},{"rule":"Triage with Query Store and `sp_WhoIsActive`, not guesswork.","why":"Query Store shows past slow queries and plans; `sp_WhoIsActive` shows what runs and waits now."},{"rule":"Write every deploy script so it can safely run twice.","why":"Existence checks skip finished steps after a timeout or half-failure."}]},"agentjobs":{"quiz":[{"q":"A job step runs `EXEC dbo.usp_ApplyLateFees` inside `BEGIN TRY ... END TRY BEGIN CATCH PRINT ERROR_MESSAGE(); END CATCH`. Last night the procedure hit an error. What does job history show?","options":["Failed, and the operator gets an email","Succeeded, and nobody is emailed","Retry, because Agent always retries errors","Nothing, because the step was skipped"],"answer":1,"why":"The CATCH block handled the error and the batch ended normally, so Agent saw a successful step. Retries, the on-failure action and the email only react to errors that reach Agent: log, then `THROW;`."},{"q":"Step 2 of 3 fails. Its on-failure action is 3 (go to the next step), and step 3 succeeds and quits reporting success. What is the job outcome?","options":["Failed, because one step failed","Canceled","Succeeded; only the step 2 row in history shows the failure","Retry"],"answer":2,"why":"The job outcome comes from the last step that ran and the action it took. Monitoring should look at step rows with `run_status = 0`, not just the job outcome row."},{"q":"A job has `@notify_level_email = 2` and an operator with a working mailbox. It failed last night but no email arrived, and the history message says \"NOTE: Failed to notify\". What is the most likely cause?","options":["`@notify_level_email = 2` means on success only","Operators can only be paged, not emailed","Emails are only sent for severity 25 errors","Agent has no mail profile: enable it under Agent Properties, Alert System, then restart Agent"],"answer":3,"why":"Agent sends mail through Database Mail, but it needs its own mail profile switched on in the Alert System settings, followed by an Agent restart. Database Mail can work for you while Agent still can't send."},{"q":"The nightly fee job usually takes 20 minutes. Tonight it is still running when its next scheduled start arrives. What does Agent do?","options":["Skips that scheduled run, because the job is already running","Starts a second copy alongside the first","Kills the running copy and starts again","Queues the run to start the moment the first finishes"],"answer":0,"why":"Agent never runs two copies of the same job at once, so that run simply doesn't happen and nothing is written as a failure. Watch for long-running jobs, and use `sp_getapplock` to stop other callers overlapping."}],"cheat":[{"rule":"A step only fails if the error reaches Agent: log it, then `THROW;`.","why":"An error caught and not re-thrown looks like success, so retries, failure actions and emails never fire."},{"rule":"Steps should quit reporting failure; check step rows with `run_status = 0` too.","why":"A \"go to next step\" failure is hidden by a last step that succeeds, and only the step row shows it."},{"rule":"Every job: `@notify_level_email = 2`, a team operator, and Agent's mail profile enabled.","why":"Every link must be in place. Miss one and a failed job tells nobody."},{"rule":"Own jobs with `sa` or a dedicated login, never a person.","why":"When that person leaves and their account is disabled, the job starts failing."},{"rule":"Azure SQL Database and Express have no Agent; Managed Instance does.","why":"Use Elastic Jobs in Azure SQL Database and Task Scheduler with `sqlcmd` on Express."}]},"cases":{"quiz":[{"q":"A repayment schedule built with a recursive CTE works for a 12-month loan, but a 360-month loan fails with error 530. What is the fix?","options":["Switch the money columns from DECIMAL to FLOAT","Add `OPTION (MAXRECURSION 360)` to the statement, because the default limit is 100 levels","Split the loan into three 120-month schedules","Wrap the CTE in a TRY/CATCH block"],"answer":1,"why":"A recursive CTE stops after 100 levels of recursion by default. A 360-month schedule needs 359 levels, so the query has to raise the limit with `OPTION (MAXRECURSION ...)` (0 means no limit). Test the longest term you allow, not just the typical one."},{"q":"The nightly accrual job failed halfway and a teammate simply runs it again for the same business date. What stops loans being charged interest twice?","options":["SQL Agent refuses to run a job twice on the same day","The job's TRY/CATCH block","A key on `(LoanId, AccrualDate)`, plus inserting only the loans that don't have a row for that date yet","Rounding each day's interest to cents"],"answer":2,"why":"Idempotency comes from the data, not from people being careful. `NOT EXISTS` makes the re-run quietly insert 0 rows for loans already done, and the primary key guarantees a second row for the same loan and date can never be saved."},{"q":"Upfront commission rates are stored with only a start date: 0.65% from 2025-01-01 and 0.60% from 2026-04-01. Which rate does a loan that settled on 2026-04-01 get?","options":["0.60%: the latest rate whose start date is on or before the settlement date","0.65%: a new rate only applies from the day after it starts","Both rows match, so the broker is paid twice","Neither: the query needs an end date to decide"],"answer":0,"why":"The rate in force on a date is the latest one with `EffectiveFrom \u003c= SettledOn`, found with `TOP (1) ... ORDER BY EffectiveFrom DESC`. Because each row ends where the next begins, two rates can never overlap, and a key on `(Kind, EffectiveFrom)` stops two starting the same day."},{"q":"A broker's statement for March was sent, then you find one commission line on it was 50.00 too high. What is the right fix?","options":["Update the line to the right amount and resend March","Delete the line and rebuild March's statement","Change the rate in the rate table and rerun March","Leave March alone and add a -50.00 Adjustment line that goes on April's statement"],"answer":3,"why":"A sent statement is history: the broker, their accountant and the tax office all hold March as it was sent. A visible correction on the next statement keeps every copy in agreement, which is why a trigger refuses edits to lines on a sent statement."}],"cheat":[{"rule":"Before any SQL, rewrite the ask as inputs, outputs, rules and one worked example with real numbers.","why":"The worked example becomes the first test, and a misunderstanding is found in a meeting instead of in production."},{"rule":"Every business number (365, 24 months, who gets the odd cent) is a decision with an owner. Write it down and keep it in one named place.","why":"A number buried in code turns into policy nobody agreed to, and nobody can find it when it changes."},{"rule":"Decide where rounding happens and who absorbs the leftover cents; make the last payment clear the balance to exactly 0.00.","why":"Two correct-looking methods differ by cents, and borrowers, brokers and auditors compare to the cent."},{"rule":"Make every repeatable step idempotent with a key: one accrual per loan per day, one upfront line per loan.","why":"Jobs re-run and people double-click. A key turns a double charge into a harmless 0 rows."},{"rule":"Copy the inputs (rate, balance, base) into each money row, and never edit money someone has been told about: add an adjustment.","why":"Live tables change, but a statement or schedule already sent must stay explainable and match everyone's copy."}]},"history":{"quiz":[{"q":"In a temporal table, loan 1042's rate changed from 6.49 to 6.19 at exactly 2026-03-01 14:00:00 UTC. What does `FOR SYSTEM_TIME AS OF '2026-03-01T14:00:00'` return for that loan?","options":["The 6.49 version only","The 6.19 version only","Both versions","No rows, because the time falls between versions"],"answer":1,"why":"AS OF returns a version when `ValidFrom \u003c= t AND ValidTo > t`. The old version's ValidTo is 14:00, so `ValidTo > t` is false; the new version's ValidFrom is 14:00, so `ValidFrom \u003c= t` is true. Each moment belongs to exactly one version."},{"q":"A loan table is system-versioned, with no extra columns. An auditor asks who changed the rate last week. What can the temporal table tell you?","options":["The login, from the hidden period columns","The login, from the history table's extra columns","When it changed and what it changed from and to, but not who","Nothing, because history is only kept for a day"],"answer":2,"why":"The period columns only hold UTC times. To know who, add an `UpdatedBy` column that every update fills in (it is then kept in history too), or use a trigger audit table."},{"q":"A mobile app keeps a local copy of the loans and needs to know which rows to download again since its last sync, including deleted ones. Which tool fits best?","options":["Change Tracking","Change Data Capture","SQL Server Audit","A `WHERE UpdatedAt > @LastSync` filter"],"answer":0,"why":"Change Tracking returns the keys that changed (I, U or D) since the version the app sends, each once. It is light and made for syncing. An `UpdatedAt` filter never sees deleted rows, and CDC is heavier than a sync needs."},{"q":"CDC is enabled on `dbo.Loan`. The nightly warehouse load has found no changes for two days, and the transaction log keeps growing. What is the most likely cause?","options":["CDC only captures inserts","The SQL Server Agent capture job isn't running","The cleanup job deleted the changes too early","Temporal tables and CDC can't be used together"],"answer":1,"why":"On SQL Server, CDC needs SQL Server Agent: the capture job reads the log into the change tables. If it stops, nothing new is captured, and the log can't be truncated until CDC has read it."}],"cheat":[{"rule":"Pick the tool by the question: last change (audit columns), as it was on a date (temporal), who and old/new (trigger audit), changed rows for ETL (CDC), what to re-sync (Change Tracking), who read it (SQL Server Audit), prove it (ledger, 2022+).","why":"Each tool is cheap for its own question and poor at the others."},{"rule":"Temporal `AS OF t` returns the version where `ValidFrom \u003c= t AND ValidTo > t`, in UTC.","why":"At the exact moment of a change you get the new version, never both, and a local time gives the wrong version silently."},{"rule":"Temporal tables don't record who: add an `UpdatedBy` column, and for web apps fill it from `SESSION_CONTEXT(N'AppUser')`.","why":"The period columns only hold times, and a shared app login can't tell one person from another."},{"rule":"Set `HISTORY_RETENTION_PERIOD` (2017+ / Azure SQL) and use HIDDEN period columns.","why":"History grows with every update, and HIDDEN keeps `SELECT *` and old INSERTs working unchanged."},{"rule":"CDC needs the Agent capture and cleanup jobs on SQL Server; Change Tracking needs a primary key and a minimum-valid-version check.","why":"A stopped capture job grows the log, and an app whose version is too old must reload everything."}]},"review":{"quiz":[{"q":"You are reviewing a new procedure. In which order should you read it?","options":["Style first, because it is quickest to spot","Speed first, because slow code annoys users","Correctness, then safety, then speed, then style","Any order, as long as you read it once"],"answer":2,"why":"A fast, tidy query that returns the wrong rows is still wrong, and safety bugs lose data. Style is cheapest to fix, so it comes last."},{"q":"A proc runs `SELECT @LoanId = LoanId FROM dbo.Loan WHERE StatusId = 3;` and then charges a fee to `@LoanId`. 400 loans have `StatusId = 3`. What happens?","options":["Error: the subquery returned more than one value","All 400 loans get a fee","One loan gets a fee, with no error","No loan gets a fee, because the variable is NULL"],"answer":2,"why":"A variable holds one value. `SELECT @x = ...` over many rows quietly keeps one of them, and which one isn't guaranteed. Only `SET @x = (SELECT ...)` raises the more-than-one-value error."},{"q":"`dbo.Fee` has a trigger that inserts into an audit table with its own IDENTITY column. After `INSERT dbo.Fee ...`, which gives the new FeeId?","options":["`@@IDENTITY`","`SCOPE_IDENTITY()`, or `OUTPUT inserted.FeeId INTO` a table variable","`SELECT MAX(FeeId) FROM dbo.Fee`","`@@ROWCOUNT`"],"answer":1,"why":"`@@IDENTITY` is the last identity made anywhere in the session, so it returns the trigger's audit id. `MAX(FeeId)` can pick up another session's row."},{"q":"A search proc filters `WHERE p.PaidAt BETWEEN @From AND @To`, where `PaidAt` is DATETIME2 and `@To` is a DATE. What is the problem?","options":["Payments made after midnight on the last day are missed","BETWEEN can't compare DATE with DATETIME2","It returns payments from the day after @To","Nothing, BETWEEN is the best choice for dates"],"answer":0,"why":"`@To` becomes midnight at the start of that day, so later payments that day fall outside. Use `PaidAt >= @From AND PaidAt \u003c DATEADD(DAY, 1, @To)`."}],"cheat":[{"rule":"Review in four passes: correctness, safety, speed, style.","why":"Wrong answers and lost data matter most; layout is cheapest to fix, so it shouldn't eat the attention the big bugs need."},{"rule":"Ask of every change: NULL? Zero rows? Many rows? Runs twice? Two at once?","why":"These five cases are where tested-on-one-row code breaks quietly in production."},{"rule":"Flag `NOT IN` on NULLable columns, WHERE on a LEFT JOIN's right table, and BETWEEN on date-times.","why":"All three give wrong rows with no error, so only a reviewer or a test will catch them."},{"rule":"Flag writes without `SET XACT_ABORT ON` and TRY/CATCH, and UPDATE/DELETE without a WHERE or row-count guard.","why":"Without them an error can save half a change, or one missing line can change every row."},{"rule":"For anything touching a big table, read the actual plan before approving.","why":"The code says what it asks for; the plan shows scans, lookups and bad estimates that only appear at real size."}]},"debugging":{"quiz":[{"q":"You add one JOIN to a report query. COUNT(*) goes from 4 to 6, but COUNT(DISTINCT LoanId) stays at 4. What happened?","options":["Two loans were added to the table while you ran it","The JOIN fanned out: some loans matched more than one row, so they now appear more than once","The JOIN dropped two loans that had no match","COUNT(*) counts NULLs twice"],"answer":1,"why":"A JOIN returns one row per matching pair. Same number of distinct loans but more rows means some loans are repeated, and any SUM after this point counts every copy."},{"q":"A report of total payments is too big, because each payment is repeated once per borrower on joint loans. Which fix is right?","options":["Change `SUM(p.Amount)` to `SUM(DISTINCT p.Amount)`","Add `DISTINCT` to the SELECT","Sum the payments per loan first (a CTE with `GROUP BY LoanId`), then join that one row per loan","Wrap the amount in `ISNULL(p.Amount, 0)`"],"answer":2,"why":"Aggregating the many side down to one row per loan means nothing can multiply. SUM(DISTINCT) would also merge two real payments of the same amount, so the total would end up too small."},{"q":"The app says 41 payments in November. You run the query in SSMS with `'20261101'` to `'20261201'` and get 44. What should you check first?","options":["The exact parameter values and types the app sent, captured from the real call","Whether the server needs more memory","Whether the query needs an index","Whether SSMS rounds numbers differently"],"answer":0,"why":"A different result for the same question usually means different inputs. Capture the real call (Extended Events or app logs) and replay it with the same values and types before suspecting the SQL."},{"q":"Query A (the report) and query B (a simpler version written another way) should return the same rows. How do you list exactly where they differ?","options":["Compare their row counts","`A EXCEPT B` and `B EXCEPT A`, both directions","`A UNION B` and look for duplicates","`A INTERSECT B` only"],"answer":1,"why":"A EXCEPT B shows rows only A has (extra or wrong rows), B EXCEPT A shows rows only B has (missing rows). Equal counts can still hide different rows."}],"cheat":[{"rule":"Pin it down first: expected vs actual number, one example row, and the exact parameters (with types) the app sent.","why":"You need a target to aim at, and the bug often only shows with the inputs the app really used."},{"rule":"Start FROM the driving table and add one JOIN at a time, checking `COUNT(*)`, `COUNT(DISTINCT key)` and the total after each.","why":"A count that jumps is fan-out (duplicates); a key count that drops is an inner JOIN or WHERE removing rows."},{"rule":"Fan-out fix: aggregate the many side to one row per key before joining, or use `EXISTS`. Never DISTINCT.","why":"DISTINCT hides the copies but the join still multiplies, and it can merge real rows that happen to be equal."},{"rule":"Check with a second query written differently, then `EXCEPT` both ways and reconcile totals by group.","why":"Two queries built differently rarely share a bug, and the differing rows or group point straight at it."},{"rule":"Fix the SQL cause, not the C#, then keep the check as a test and write the root cause down.","why":"Every other report using the same SQL stays wrong otherwise, and a saved check catches the bug if it comes back."}]},"deadlocks":{"quiz":[{"q":"Session B has been waiting 40 seconds for a row that session A locked during a long `UPDATE`. What is going on?","options":["Blocking: B is in a queue and carries on when A commits","A deadlock: any wait over 5 seconds is one","A deadlock that the lock monitor will end by killing B","A deadlock, because two sessions want the same row"],"answer":0,"why":"Blocking is a line: B waits for A, and A is not waiting for B. It ends when A finishes. A deadlock is a circle, and the lock monitor breaks it within a few seconds."},{"q":"Two sessions deadlock. A has `DEADLOCK_PRIORITY LOW` and has used 60 KB of log. B is `NORMAL` and has used 300 bytes. Who is the victim?","options":["B, because it is cheaper to roll back","A, because priority is checked before rollback cost","Whichever started second","Both are rolled back"],"answer":1,"why":"The lowest `DEADLOCK_PRIORITY` loses first. Rollback cost (log used) only decides between sessions with the same priority, and a full tie is settled at random."},{"q":"Two sessions run `SELECT ... WITH (HOLDLOCK)` on the same loan row, then `UPDATE` that row, and they deadlock. What is the best fix?","options":["Add `NOLOCK` to the SELECT","Raise one session to `DEADLOCK_PRIORITY HIGH`","Read with `UPDLOCK` so only one session can reserve the row","Run the UPDATE before BEGIN TRAN"],"answer":2,"why":"Both hold S locks and both need X, which can't be granted while the other's S is there. Only one session can hold U, so the second waits at its read instead of forming a circle."},{"q":"A database has `READ_COMMITTED_SNAPSHOT` on. Which deadlock can still happen?","options":["A plain SELECT doing a key lookup against an UPDATE","None, RCSI stops all deadlocks","A plain SELECT against any writer","Two UPDATE transactions changing Loan and Fee in opposite order"],"answer":3,"why":"RCSI stops plain reads from taking shared locks, so reader-vs-writer deadlocks go away. Writers still lock the rows they change, so two writers in opposite order can still form a circle."}],"cheat":[{"rule":"Blocking is a queue; a deadlock is a circle.","why":"A queue clears when the holder commits. A circle never clears by itself, so SQL Server kills one session with error 1205."},{"rule":"Victim = lowest `DEADLOCK_PRIORITY`, then least log used, then random.","why":"SQL Server sacrifices the session you marked as least important, otherwise the one cheapest to undo."},{"rule":"Touch tables in the same order; read-then-write with `UPDLOCK`.","why":"These two habits prevent the two most common deadlock shapes: opposite order and both-read-then-both-write."},{"rule":"Find deadlocks in `system_health` as `xml_deadlock_report` events.","why":"It runs by default, and the graph names the victim, the statements and the locks each session held and wanted."},{"rule":"On 1205, roll back, retry the whole transaction a few times with a short pause, then `THROW`.","why":"The victim's whole transaction was undone, so only a full rerun is correct, and giving up loudly exposes a real design problem."}]},"modelling":{"quiz":[{"q":"The Loan table stores `BrokerName` and `BrokerPhone` on every loan. Harbour Home Loans changes its number, and only some loans get updated. Which step of normalisation was skipped?","options":["Step 1 (1NF): a cell holds a list","Step 2 (2NF): a fact depends on only part of a two-column key","Step 3 (3NF): BrokerPhone is a fact about BrokerName, not about the loan","None: storing it on each loan is normal"],"answer":2,"why":"The phone depends on another non-key column (the broker), not on the loan's key. It belongs in a Broker table, stored once, with Loan pointing at the broker."},{"q":"A loan can have several borrowers, and the same person can be the primary borrower on one loan and a guarantor on another. Where does the `Role` column belong?","options":["In a LoanBorrower junction table, one row per loan-and-borrower pair","In the Borrower table","In the Loan table, as Role1, Role2, Role3","In a comma list on the Loan, like 'Primary,Guarantor'"],"answer":0,"why":"The role is a fact about the pairing, not about the person or the loan alone. Many-to-many links need a junction table, and facts about the pair live there."},{"q":"At settlement, the current rate from `dbo.RateCard` is copied onto the loan as `RateAtSettlement`. A reviewer says this breaks normalisation. What is the best answer?","options":["They are right: join to RateCard instead","Store it as FLOAT so it can't drift","Copy it, and also update it whenever RateCard changes","It is a deliberate snapshot: the rate on settlement day is its own fact and must not change when the rate card does"],"answer":3,"why":"Copy on purpose, never by accident. The rate card will change; the loan's contract rate won't. Updating the copy later would rewrite history."},{"q":"An INT IDENTITY column goes 1041, 1042, then jumps to about 2001 after the server restarts. What should you do?","options":["Run DBCC CHECKDB: the table is corrupt","Nothing: identity values are cached and can be lost on restart, and gaps are normal","Reseed the identity back to 1043","Switch the key to NEWID() so it can't happen again"],"answer":1,"why":"IDENTITY and SEQUENCE never promise gap-free numbers. Rollbacks and restarts both leave gaps. Code must not depend on the numbers being consecutive."}],"cheat":[{"rule":"One fact, one place: no lists in a cell (1NF), facts about the whole key (2NF), nothing but the key (3NF).","why":"A fact stored twice is eventually changed in one place only, and then nobody knows which copy is right."},{"rule":"Many-to-many needs a junction table (LoanBorrower); facts about the pair, like `Role`, live there.","why":"Neither side can hold a list of the other, and the role belongs to the pairing, not to either side."},{"rule":"Surrogate primary key, plus a UNIQUE constraint on the natural key.","why":"The surrogate never changes and stays narrow; the UNIQUE constraint still stops the same broker being entered twice."},{"rule":"IDENTITY by default; SEQUENCE to get the id first or share a series; NEWSEQUENTIALID() for rows made on many servers; NEWID() only off the clustered key.","why":"Narrow, ever-increasing keys append at the end of the index, while random GUIDs split pages."},{"rule":"Copy on purpose, never by accident: snapshots and stored totals get a clear name, a same-transaction sync and a drift check.","why":"A copy without an owner quietly drifts from the truth, and reports go wrong without any error."}]},"semijoins":{"quiz":[{"q":"A report uses `WHERE b.BorrowerId IN (SELECT BorrowerId FROM dbo.Broker)`. `dbo.Broker` has no `BorrowerId` column, yet the query runs without error and returns every borrower. Why?","options":["The optimiser rewrites the IN into a JOIN, which returns every borrower","The unknown column binds to the outer table, so the test becomes `b.BorrowerId = b.BorrowerId`","SQL Server skips invalid column names inside subqueries and treats the filter as empty","The Broker table must be empty, and an empty subquery makes IN true"],"answer":1,"why":"A column not found in the inner table is looked up in the outer query, as correlated subqueries allow. The comparison is always true. Writing `br.BorrowerId` with an alias would raise Msg 207."},{"q":"A nightly import loads one loan with `BorrowerId = NULL`. Your report `WHERE b.BorrowerId NOT IN (SELECT l.BorrowerId FROM dbo.Loan AS l)` now returns zero rows, with no error. What happened?","options":["NOT IN raises a hidden error when the subquery contains a NULL, so it returns nothing","The NULL loan joins to every borrower, so every borrower now counts as having a loan","SQL Server converts the NULL to 0, which matches no borrower, so the filter fails","For each borrower, `\u003c> NULL` is UNKNOWN, so the NOT IN condition is never TRUE"],"answer":3,"why":"NOT IN means `\u003c> a AND \u003c> b AND \u003c> NULL`. Comparing to NULL is UNKNOWN, so no row passes. `NOT EXISTS` only looks for matching rows and ignores the NULL."},{"q":"A colleague's `SELECT DISTINCT b.BorrowerId, b.Name ... JOIN dbo.Loan ... WHERE l.Status = 'Arrears'` returns the right borrowers. Why might you still prefer `EXISTS`?","options":["The JOIN still builds a row per arrears loan, then an extra Sort or Hash step removes the repeats","DISTINCT returns wrong rows whenever a borrower has several loans","EXISTS always runs ten times faster than any JOIN","DISTINCT stops the optimiser from using an index on Loan"],"answer":0,"why":"The join multiplies rows, then DISTINCT pays for a Sort or Hash to throw the copies away. EXISTS never creates them. DISTINCT can also hide a join on the wrong column."},{"q":"You find borrowers with no loans using `LEFT JOIN dbo.Loan AS l ... WHERE l.SettledDate IS NULL`. Borrowers with open, unsettled loans show up wrongly. What is the fix?","options":["Switch to an INNER JOIN so only matched rows are tested","Add DISTINCT so each borrower appears once","Test `l.LoanId IS NULL`, because the key is NULL only when no loan matched","Move the filter into the ON clause as `l.SettledDate IS NULL`"],"answer":2,"why":"A nullable column like `SettledDate` is NULL in many real matches too, so matched borrowers look unmatched. The primary key is NULL only when the LEFT JOIN found no row."}],"cheat":[{"rule":"Use EXISTS for has-a-match questions; JOIN only when you need the other table's columns.","why":"EXISTS returns each row once and can stop at the first match. A JOIN repeats rows for every match."},{"rule":"Write NOT EXISTS instead of NOT IN over a subquery.","why":"One NULL in the subquery makes NOT IN return no rows, with no error. NOT EXISTS is unaffected."},{"rule":"Qualify every subquery column with its table alias.","why":"An unknown name silently binds to the outer query. A qualified one fails loudly with Msg 207."},{"rule":"Treat DISTINCT after a JOIN as a smell; find why duplicates appear.","why":"DISTINCT adds a Sort or Hash step and can hide a join on the wrong column."},{"rule":"In LEFT JOIN ... IS NULL, test the other table's key column.","why":"A nullable column is NULL in real matches too. The key is NULL only when nothing matched."}]},"json":{"quiz":[{"q":"A report runs `JSON_VALUE(Doc, '$.applicants')` on a document that clearly contains an applicants array, and gets NULL with no error. What is going on?","options":["`JSON_VALUE` only returns single values, so in lax mode an array gives NULL; use `JSON_QUERY` or `OPENJSON`","The document is invalid JSON, so every path returns NULL","The path needs a lowercase `$.Applicants` to match the collation","`JSON_VALUE` can't read arrays longer than 4,000 characters"],"answer":0,"why":"`JSON_VALUE` returns scalars only. Asked for an object or array, lax mode hands back NULL and strict mode raises an error. `JSON_QUERY` returns the fragment; `OPENJSON` turns it into rows."},{"q":"An import must reject any document with no broker id, rather than load a NULL broker. Which read does that?","options":["`JSON_VALUE(Doc, '$.broker.id')`","`JSON_QUERY(Doc, '$.broker.id')`","`JSON_VALUE(Doc, 'strict $.broker.id')`","`ISJSON(Doc)`"],"answer":2,"why":"Lax mode turns a missing property into NULL, which slips through quietly. Strict mode raises an error for a missing path, stopping the bad document. `ISJSON` only checks syntax."},{"q":"You add `BrokerId AS CAST(JSON_VALUE(Doc, '$.broker.id') AS INT)` and index it. The dashboard still scans with `WHERE JSON_VALUE(Doc, '$.broker.id') = '17'`. Why?","options":["Computed columns can only be indexed if `PERSISTED`","The query compares raw text, not the indexed INT expression, so the index can't answer it","`JSON_VALUE` is non-deterministic, so the index is ignored","Indexes can't seek on a value of 17"],"answer":1,"why":"The index holds INT values of the CAST expression. A text comparison is a different expression, so it isn't matched. Query `BrokerId = 17` or the identical CAST expression to get a seek."},{"q":"An API endpoint uses `FOR JSON PATH, WITHOUT_ARRAY_WRAPPER` and works in testing with one loan. In production a query returns two loans. What does the app receive?","options":["A valid array with two objects","An error from SQL Server about the extra row","Only the first loan, the second is dropped","`{...},{...}` with no brackets, which is not valid JSON"],"answer":3,"why":"WITHOUT_ARRAY_WRAPPER just removes the surrounding brackets. With more than one row the objects are comma-separated with nothing around them, so the app's parser fails."}],"cheat":[{"rule":"Store JSON as NVARCHAR, NOT NULL, with CHECK (ISJSON(Doc) = 1).","why":"ISJSON(NULL) is NULL, which a CHECK lets through; NOT NULL closes that gap."},{"rule":"Use JSON_VALUE for scalars, JSON_QUERY for objects and arrays.","why":"The wrong reader returns NULL in lax mode or an error in strict, easily mistaken for missing data."},{"rule":"Use strict paths for must-have fields.","why":"Lax turns a missing or mistyped property into a quiet NULL; strict stops the document."},{"rule":"Index a JSON value via a computed column, and query that exact expression.","why":"The optimiser matches the indexed expression; a text comparison against its source is a different question."},{"rule":"Build JSON with FOR JSON or JSON_OBJECT, never string concatenation.","why":"They escape quotes, backslashes and line breaks; hand-built strings break on odd data."}]},"lostupdates":{"quiz":[{"q":"Ana and Ben open loan 1042 (rate 6.19, status Active). Ana saves rate 5.89. Then Ben saves status Hardship with `UPDATE dbo.Loan SET Rate = @Rate, Status = @Status WHERE LoanId = 1042`, sending his whole form. What is in the row?","options":["Rate 5.89, status Hardship: SQL Server merges the two saves","Ben gets a blocking error because Ana saved first","Rate 6.19, status Hardship: Ana's rate is silently lost","Rate 5.89, status Active: Ben's save is ignored"],"answer":2,"why":"Ben's form still held the 6.19 he loaded, and his UPDATE writes every field. Both saves report 1 row affected, so nobody sees an error. That is a lost update."},{"q":"What is stored in a `rowversion` column?","options":["An 8-byte binary number from a database-wide counter, set on every insert and update of the row","The date and time the row was last changed","A per-row counter that starts at 1 and goes up by 1 on each update","The login of the last person who changed the row"],"answer":0,"why":"rowversion (old name: timestamp, deprecated) is binary(8) taken from one counter shared by the whole database. It only means \"different from before\": it is not a date, and the numbers jump rather than going up by 1 per row."},{"q":"A save proc runs `UPDATE dbo.Loan SET ... WHERE LoanId = @Id AND RowVer = @RowVer;` and `@@ROWCOUNT` is 0. What should it do?","options":["Nothing: 0 rows is not an error","Run the UPDATE again without the RowVer check so the save goes through","Wait a second and retry the same UPDATE in a loop","Check whether the loan still exists, then THROW a \"not found\" or a \"changed by someone else\" error the API turns into 404 or 409"],"answer":3,"why":"0 rows means the row was either deleted or changed since the user read it. Each needs its own error so the app can show the right screen. Saving without the check, or retrying, just makes the last saver win again."},{"q":"Two sessions run `SELECT @Bal = RedrawBalance ...` then `UPDATE ... SET RedrawBalance = @Bal - @Amount` at the same moment, taking 30 and 50 from 100. The balance ends at 50. What is the simplest reliable fix?","options":["Add `WITH (NOLOCK)` to the SELECT","One statement: `UPDATE dbo.Loan SET RedrawBalance = RedrawBalance - @Amount WHERE LoanId = @Id AND RedrawBalance >= @Amount`, then check `@@ROWCOUNT`","Wrap both statements in BEGIN TRAN / COMMIT under the default READ COMMITTED","Add a rowversion column to dbo.Loan"],"answer":1,"why":"A single UPDATE reads and changes the row while holding its lock, so the second session starts from the first one's result (20 left). A plain transaction doesn't help: under READ COMMITTED the read's shared lock is released straight away."}],"cheat":[{"rule":"Edit forms: read `RowVer` with the data, send it back, save with `WHERE Id = @Id AND RowVer = @RowVer`.","why":"The save only succeeds if nobody changed the row since the user loaded it, so nobody's change is silently overwritten."},{"rule":"Check `@@ROWCOUNT` on the line right after the UPDATE: 0 means deleted (404) or changed (409, or 412 with If-Match).","why":"A WHERE that matches nothing is not an error. Without the check, the user is told \"saved\" and their change is gone."},{"rule":"Never hold a transaction open while a user thinks.","why":"Each web request borrows a connection and hands it back. A transaction held for minutes blocks everyone and may never end if the tab is closed."},{"rule":"EF Core: `[Timestamp]` / `IsRowVersion()`, set the property's `OriginalValue` to the version the client sent, catch `DbUpdateConcurrencyException`.","why":"Without the OriginalValue line EF compares against the version it just loaded, which always matches, so the check never fires."},{"rule":"Do the maths in one UPDATE (`SET Balance = Balance - @x WHERE ... AND Balance >= @x`); upsert with a unique constraint plus `UPDLOCK, HOLDLOCK`.","why":"Read-then-write and check-then-insert both have a gap two sessions can slip through at once."}]},"perfcases":{"quiz":[{"q":"A proc declares `@Ref NVARCHAR(50)` and filters `WHERE LoanRef = @Ref`. `LoanRef` is `VARCHAR(20)` with the collation `SQL_Latin1_General_CP1_CI_AS` and has a unique index. What does the actual plan most likely show?","options":["An Index Seek, because the index is unique","An Index Scan with `CONVERT_IMPLICIT` applied to the LoanRef column on every row","A Key Lookup for every row in the table","An error, because the types don't match"],"answer":1,"why":"NVARCHAR has higher data type precedence, so the VARCHAR column is converted, and with a SQL collation that stops the seek. Declaring `@Ref VARCHAR(20)` puts the conversion on the parameter instead, once, and the seek comes back."},{"q":"Query Store shows two plans for a broker loan list: a seek + Key Lookup plan (avg 32 ms, max 1,620 ms) and a scan plan (avg 480 ms). One huge broker is slow on the first plan; small brokers are slow on the second. Which fix removes the cause?","options":["Force the scan plan in Query Store","Clear the plan cache whenever the big broker complains","A covering index, so a seek with no lookups is the best plan for every broker","OPTIMIZE FOR the big broker's BrokerId"],"answer":2,"why":"The best plan depends on the value only because of the Key Lookups. Without them, one seek plan is right for 38 rows and for 200,000, so it no longer matters which value was sniffed. Forcing or OPTIMIZE FOR just choose who suffers."},{"q":"On SQL Server 2017 (compatibility level 140), a report's Sort reads from a table variable. The plan says Estimated rows 1, Actual rows 1,800,000, and the Sort has a spill warning. What is the most direct fix?","options":["Stage the rows in a #temp table, which has statistics","Add more tempdb data files","UPDATE STATISTICS on the table variable","Add an index hint to the Sort"],"answer":0,"why":"Before SQL Server 2019 (level 150) a table variable is estimated at 1 row, so the Sort books memory for 1 row and spills. A #temp table has statistics, so the grant fits. Table variables have no statistics to update."},{"q":"STATISTICS TIME for a slow report says `CPU time = 4210 ms, elapsed time = 21700 ms`. What does the gap tell you?","options":["The CPU is too slow and needs upgrading","The query spent most of its time waiting (for example on tempdb, disk or locks), not working","STATISTICS TIME is unreliable and should be ignored","The query read too many pages"],"answer":1,"why":"Elapsed time minus CPU time is time spent waiting. Here it pointed to a Sort spilling to tempdb. Logical reads were modest, so reading less would not have helped."}],"cheat":[{"rule":"Work every slow query in seven steps: symptom, measure, read the plan, root cause, fix, prove, takeaway.","why":"Measuring and reading the plan before fixing stops you tuning the wrong query or hiding the real cause."},{"rule":"Reproduce with the real proc, the real parameter types and production-sized data.","why":"A copied query with your own DECLARE, or a small test table, can be a different, faster query and hide the bug."},{"rule":"In the plan, find the first estimated-vs-actual gap from the right, and read every warning (CONVERT_IMPLICIT, spills, compiled vs runtime parameter values).","why":"Every operator to the left inherits the first wrong guess, and SQL Server often names the problem in a warning."},{"rule":"Prefer fixes that remove the cause (matching types, covering index, #temp table) over hints, forced plans or more hardware.","why":"Hiding a symptom leaves the cause to come back, and hints and forced plans need looking after as data grows."},{"rule":"Prove it: same test before and after, comparing logical reads, CPU time and elapsed time, then watch Query Store.","why":"Numbers show the fix worked and by how much, and re-testing the fast case shows you didn't just move the pain."}]},"explore":{"quiz":[{"q":"On day one you want row counts for all 400 tables in a busy production database. What is the best way?","options":["Run `SELECT COUNT(*)` against each table in a loop","Sum `row_count` from `sys.dm_db_partition_stats` (or `rows` from `sys.partitions`) for index_id 0 or 1","Run `sp_help` on every table","Read the row count column of `INFORMATION_SCHEMA.TABLES`"],"answer":1,"why":"The partition metadata already holds the row counts, so the query returns in a second without reading any table. COUNT(*) on every table reads every row on a busy server. INFORMATION_SCHEMA.TABLES has no row count, and sp_help is one table at a time."},{"q":"`Loan.Status` keeps changing overnight. Which writer would a LIKE search over `sys.sql_modules.definition` never find?","options":["A trigger on Payment that updates Loan.Status","A proc that runs `UPDATE dbo.Loan SET Status = ...` through sp_executesql with the SQL written out in a string","A T-SQL step of a SQL Agent job","A view that reads Loan.Status"],"answer":2,"why":"Job steps are stored in msdb (msdb.dbo.sysjobsteps), not in the database's modules, so you must search them separately. Triggers and procs are modules, and a text search can even read SQL written out inside a string."},{"q":"There is no foreign key between Fee and Loan, but Fee has a `LoanId` column. How do you check the guess that it points to `Loan.LoanId`?","options":["Trust the name: LoanId always means Loan","Add the foreign key on production and see if it fails","Check the types match and count Fee rows whose LoanId has no matching Loan row","Look it up in INFORMATION_SCHEMA.REFERENTIAL_CONSTRAINTS"],"answer":2,"why":"A name is only a guess. Matching types and zero orphans are strong evidence the link is real; many orphans mean ask before you join. Adding a constraint on production is a change, not exploring, and REFERENTIAL_CONSTRAINTS only lists FKs that exist."},{"q":"`sys.dm_db_index_usage_stats` shows an index with 0 seeks, 0 scans and 0 lookups. The server was restarted yesterday. What should you conclude?","options":["The index is unused: drop it","Nothing yet: the counters reset on restart, so a monthly report may still need it","The stats are broken: rebuild the index","The table has no data"],"answer":1,"why":"Index usage stats only count since the last restart (or since the database came online). One day of numbers can't show the month-end job. Check sqlserver_start_time and look over a full business cycle, or in Query Store."}],"cheat":[{"rule":"Map, links, code, writes, shape, live: in that order, starting from your ticket's table.","why":"Each step narrows where to look next, so you never read code for tables you don't need."},{"rule":"Row counts from `sys.dm_db_partition_stats` / `sys.partitions` (index_id 0 or 1), never COUNT(*) on every table.","why":"Metadata answers in a second; COUNT(*) reads every row of every table."},{"rule":"No FK? Guess from names, then prove with matching types and an orphan count.","why":"A wrong join guess drops or doubles rows without any error."},{"rule":"Find writers in four places: dependencies, `sys.sql_modules`, `msdb.dbo.sysjobsteps` and the app repo. Check `sys.triggers` too.","why":"Each sees writers the others miss, and dynamic SQL that builds names at run time hides from all of them."},{"rule":"Explore read-only, on a copy if you can. Read unknown procs with `sp_helptext`, never run them. No NOLOCK.","why":"Running code to learn it can send emails or move money, and NOLOCK can give wrong counts."}]},"retention":{"quiz":[{"q":"Borrowers are soft-deleted with `DeletedAt`, and `dbo.Borrower` has `UNIQUE (Email)`. A deleted borrower signs up again with the same email. What happens, and what is the fix?","options":["It works: UNIQUE ignores soft-deleted rows","Error 2627, because the deleted row still holds the email. Fix: a unique filtered index `WHERE DeletedAt IS NULL`","Error 547, because of a foreign key. Fix: ON DELETE CASCADE","It works, but the old row is overwritten"],"answer":1,"why":"SQL Server doesn't know what `DeletedAt` means, so the UNIQUE constraint still sees the old email. A UNIQUE constraint can't have a filter, but a unique filtered index can, and it only checks live rows."},{"q":"After soft delete was added, the monthly loan-book report shows more money than finance expects. There is no error. What is the most likely cause?","options":["The report query forgot `WHERE DeletedAt IS NULL`, so it adds up deleted loans too","SUM ignores NULLs","The filtered index is out of date","Soft-deleted rows are counted twice"],"answer":0,"why":"A soft-deleted row is still a normal row to SQL Server. Any query that forgets the filter counts it. Put the filter in one place: a view everyone reads, or a row-level security filter predicate (2016+)."},{"q":"A borrower asks you to delete their personal data, but the loan and payment records must be kept. What is the usual approach?","options":["DELETE the Borrower row and its loans","Soft-delete the Borrower row, which hides it","Anonymise the personal columns, keep the loan and payment rows, then clean the copies in history, archive and log tables","Do nothing until the backups expire"],"answer":2,"why":"Anonymising removes the person but keeps the money trail. Soft delete hides the row but keeps every personal column. And history tables, archives, logs, copies and backups hold the same data, so they need handling too."},{"q":"You are writing a nightly purge job for old web session logs. Where should the number of months to keep come from?","options":["Whatever keeps the database under its size limit","A decision by the business or legal team, stored in a policy table the job reads","Seven years: the standard for all data","The developer's best guess, hard-coded in the job"],"answer":1,"why":"How long to keep data is a legal and business decision, and it differs by kind of data and country. Storing it as data makes it reviewable, and the job should stop with an error if the policy row is missing."}],"cheat":[{"rule":"Soft delete with `DeletedAt datetime2 NULL` plus `DeletedBy`, not just an `IsDeleted` bit.","why":"NULL still means live, and the date also answers \"when?\" for undo, retention jobs and complaints."},{"rule":"Read live rows through a view or a row-level security filter; make Email unique with `CREATE UNIQUE INDEX ... WHERE DeletedAt IS NULL`.","why":"Every forgotten filter gives a wrong answer with no error, and a plain UNIQUE rule blocks re-using a deleted row's email."},{"rule":"Archive with `DELETE ... OUTPUT deleted.* INTO` in batches; purge on a schedule, children before parents, skipping legal holds.","why":"One statement moves each row completely or not at all, and small nightly batches keep locks and log growth small."},{"rule":"Privacy request on a record you must keep: anonymise the personal columns, then clean history, archive, logs and copies.","why":"Soft delete hides the person but keeps their data, and every copy is another place the request applies to."},{"rule":"Soft delete undo is one UPDATE; hard delete undo is a backup restore.","why":"A purged row only exists in backups, so purge only what the retention policy says, and test your restores."}]},"setops":{"quiz":[{"q":"You total payments with `SELECT SUM(Amount) FROM (SELECT LoanId, Amount, PaidOn FROM dbo.Payment UNION SELECT LoanId, Amount, PaidOn FROM archive.Payment) AS p`. Loan 7 had two genuine payments of 250 on the same day. What happens?","options":["Both payments are counted, because they are real rows","The query fails because of the duplicate","One payment is lost: UNION treats the two identical rows as one, so the total is 250 short","Both are counted only if the table has a primary key"],"answer":2,"why":"UNION removes duplicate rows across the whole result, and it can't tell a copy from two real events with the same values. `UNION ALL` keeps every row and also skips the de-duplicate sort or hash."},{"q":"Both broker lists contain a row `('Priya Shah', NULL)` for Name and Email. What does `SELECT Name, Email FROM #BrokerA INTERSECT SELECT Name, Email FROM #BrokerB` do with her?","options":["Returns her once: set operators treat two NULLs as equal","Leaves her out, because `NULL = NULL` is UNKNOWN","Returns her twice, once from each list","Raises an error because INTERSECT can't compare NULLs"],"answer":0,"why":"When set operators compare rows, two NULLs count as the same value. That is different from `=` in a WHERE or JOIN, where `NULL = NULL` is UNKNOWN and never matches."},{"q":"How does SQL Server read `SELECT Id FROM A UNION SELECT Id FROM B INTERSECT SELECT Id FROM C`?","options":["(A UNION B) INTERSECT C, left to right","A UNION (B INTERSECT C), because INTERSECT is evaluated first","It's a syntax error to mix the two","It picks whichever order is faster"],"answer":1,"why":"Parentheses come first, then INTERSECT, then UNION and EXCEPT from left to right. Write the brackets yourself when you mix them, so the meaning is obvious."},{"q":"To prove a refactored proc returns the same rows, you run `SELECT * FROM #Old EXCEPT SELECT * FROM #New` and get 0 rows. Is that enough?","options":["Yes: 0 rows means the results are identical","Yes, as long as both tables have the same columns","No: EXCEPT can't compare NULLs, so rows with NULL are skipped","No: also run `#New EXCEPT #Old` (rows only the new version returns) and compare `COUNT(*)` (EXCEPT ignores duplicate copies)"],"answer":3,"why":"One direction only finds rows that went missing from the new result. Extra rows show up only the other way round, and because EXCEPT returns distinct rows, an extra duplicate copy is only caught by comparing the counts."}],"cheat":[{"rule":"Default to `UNION ALL`; use `UNION` only when you want duplicates removed.","why":"UNION adds a sort or hash to de-duplicate, and it silently merges genuine identical rows such as two equal payments."},{"rule":"`INTERSECT` = rows in both, `EXCEPT` = rows in the first but not the second. Both return distinct rows, and `A EXCEPT B` is not `B EXCEPT A`.","why":"EXCEPT is one-directional: swapping the queries asks the opposite question."},{"rule":"Same number of columns, matched by position, compatible types; names come from the first query; one `ORDER BY` at the very end.","why":"SQL Server never matches columns by name, so swapped columns of the same type mix up data without an error."},{"rule":"Set operators treat `NULL` as equal to `NULL`; `=`, `NOT EXISTS` and `NOT IN` don't.","why":"That makes EXCEPT a NULL-safe whole-row comparison, while NOT IN with a NULL in the list returns no rows at all."},{"rule":"INTERSECT runs before UNION and EXCEPT: use parentheses when you mix them.","why":"`A UNION B INTERSECT C` means `A UNION (B INTERSECT C)`, which is rarely what was meant."}]},"procs":{"quiz":[{"q":"A classic ADO app calls a proc that runs three INSERTs and then a SELECT. The SELECT returns rows, yet the app fails with \"Operation is not allowed when the object is closed\". What is the likely cause?","options":["The proc name is not schema-qualified","The proc lacks `SET NOCOUNT ON`, so a row-count message arrives before the result set","The proc has too many parameters","The proc used `RETURN 0` instead of `THROW`"],"answer":1,"why":"Without `NOCOUNT ON`, each INSERT sends an \"(n rows affected)\" message. Classic ADO treats the first one as the first result, a closed recordset, and never reaches the real rows."},{"q":"`dbo.Loan_Search` uses `WHERE (@BrokerId IS NULL OR l.BrokerId = @BrokerId)`. With only `@BrokerId = 9` supplied, it scans the whole table despite a good index. Why?","options":["`SET NOCOUNT ON` disables index seeks","The proc is recompiled on every call, so no index is ever picked","One cached plan must also be right when the parameter is NULL, so it cannot seek on broker 9","`@@ROWCOUNT` is not set inside procs"],"answer":2,"why":"The plan is compiled once and reused for every filter combination, including \"all brokers\". `OPTION (RECOMPILE)` or dynamic SQL lets the plan fit the actual values."},{"q":"A deploy script changes a proc by running `DROP PROCEDURE` then `CREATE PROCEDURE`. Afterwards the app gets \"EXECUTE permission was denied\". What is the best fix for future deploys?","options":["Use `CREATE OR ALTER PROCEDURE`, which keeps the existing GRANTs","Add `SET NOCOUNT ON` to the proc","Rename the proc with an `sp_` prefix","Give the app SELECT rights on the tables"],"answer":0,"why":"Dropping a proc discards its permissions, so the new one has no `GRANT EXECUTE`. `CREATE OR ALTER` (2016 SP1+) keeps them and can be re-run safely."},{"q":"A payment proc's `CATCH` block runs `ROLLBACK` and `RETURN 0`. The app shows a green tick for failed payments. What should the block do instead?","options":["`RETURN NULL`, so the caller sees the failure","Skip the `ROLLBACK` so the caller can inspect the data","Use `SET NOCOUNT ON` to hide the error","Roll back, log the error, then `THROW` so the caller gets the real error"],"answer":3,"why":"`RETURN NULL` still becomes 0. `THROW` re-raises the original error so the app cannot miss it. Log after `ROLLBACK`, or the rollback undoes the log row too."}],"cheat":[{"rule":"Start every proc with `SET NOCOUNT ON`.","why":"Stops row-count messages that old drivers mistake for results and that pile up in loops. `@@ROWCOUNT` still works."},{"rule":"Name procs `Thing_Action`, never `sp_`.","why":"`sp_` names are looked up in the system databases first, so a same-named system proc would run instead of yours."},{"rule":"Rows as a result set, values as `OUTPUT`, status as `RETURN`.","why":"`RETURN` carries one INT and turns NULL into 0, so data sent through it can silently vanish."},{"rule":"For optional filters use `OPTION (RECOMPILE)` or dynamic SQL, not `IS NULL OR`.","why":"One cached plan must serve every filter combination, so the `(@p IS NULL OR col = @p)` form usually scans the table."},{"rule":"Roll back, log, then `THROW`; never swallow errors.","why":"A caught-and-ignored error tells the app a failed payment worked. Log after `ROLLBACK`, or it undoes the log row."}]},"strings":{"quiz":[{"q":"A script that builds a `#Names` table and joins it to `dbo.Borrower` runs fine on a developer laptop, but fails on production with Msg 468. The code is identical. What is the most likely cause?","options":["Production has more rows, so the join runs out of memory and reports a collation error.","`#Names` text columns take tempdb's collation, and on production that differs from the database's collation.","Msg 468 appears whenever a `#temp` table is joined to a table with an index.","Production needs `N'...'` literals in the `INSERT` into `#Names`."],"answer":1,"why":"A `#temp` table lives in tempdb and uses its collation, which is the server's. On the laptop everything matches; on production the two collations differ, so SQL Server refuses to guess."},{"q":"`Surname` has a case-insensitive index and you need exact-case matches for `Smith` on a 200,000-row table, still using the index. Which query does that best?","options":["`WHERE Surname COLLATE Latin1_General_CS_AS = 'Smith'`","`WHERE UPPER(Surname) = 'SMITH'`","`ALTER DATABASE` to a case-sensitive collation, then `WHERE Surname = 'Smith'`","`WHERE Surname = 'Smith' AND Surname = 'Smith' COLLATE Latin1_General_CS_AS`"],"answer":3,"why":"The plain predicate lets the case-insensitive index seek to the few candidates; the COLLATE predicate then filters them. Collating the column alone re-compares every row, and ALTER DATABASE leaves existing columns unchanged."},{"q":"Top-ups of loan 5521 are `LN-5521_A` and `LN-5521_B`. A search with `LIKE 'LN-5521_%'` also returns `LN-55210` and `LN-5521X`. Why, and what fixes it?","options":["`_` matches any single character; write `LIKE 'LN-5521[_]%'` or use `ESCAPE`.","`%` matches too much; replace it with `_`.","The collation is case-insensitive; switch to a BIN2 collation.","LIKE ignores the underscore entirely; use `=` with `OR`."],"answer":0,"why":"In LIKE, `_` is a wildcard for exactly one character, so 0 and X fit. Wrapping it as `[_]` or using `ESCAPE` makes it a literal underscore. No error is raised, which is why it goes unnoticed."},{"q":"In a Latin1 database, `SET @Name = '王芳'` into an `NVARCHAR(50)` variable returns `??`. Why does the `NVARCHAR` type not save it?","options":["`NVARCHAR` cannot store Chinese unless the database uses a `_UTF8` collation.","The case-insensitive collation strips characters it cannot compare.","A literal without `N` is `VARCHAR`, so it is squeezed through the code page before it reaches the variable.","The variable needs more than 50 bytes for two characters."],"answer":2,"why":"The literal is converted to the database's code page first, and characters not in it become `?` permanently. `N'王芳'` is Unicode from the start, so it arrives intact in `NVARCHAR`."}],"cheat":[{"rule":"Check server, database and column collation before trusting a text comparison.","why":"The same `=` can be TRUE on one server and FALSE on another; the query text won't tell you."},{"rule":"Declare `#temp` text columns with `COLLATE DATABASE_DEFAULT`.","why":"Otherwise they take tempdb's collation and can fail with Msg 468 on servers where it differs."},{"rule":"Put `COLLATE` on the side without the index.","why":"Changing the indexed column's collation forces every row to be re-compared, turning a seek into a scan."},{"rule":"Escape `_`, `%` and `[` in LIKE patterns when you mean them literally.","why":"`_` matches any one character, so unescaped patterns return extra rows with no error."},{"rule":"Use `N'...'` for Unicode literals and size `VARCHAR(n)` in bytes.","why":"A literal without N is VARCHAR and loses characters outside the code page; UTF-8 characters can take 2 to 4 bytes."}]},"styleguide":{"quiz":[{"q":"Inside a CATCH block you write `IF @@TRANCOUNT > 0 ROLLBACK` and then `THROW;` on the next line. Why does the guide insist on a semicolon after `ROLLBACK`?","options":["It makes the rollback faster","THROW requires the statement before it to end with a semicolon","Without it the rollback is skipped","Semicolons are required after every statement in all versions"],"answer":1,"why":"Most statements still run without a semicolon, but a few don't: the statement before THROW, the statement before a CTE's WITH, and MERGE itself. Ending every statement with one means you never have to remember which."},{"q":"A view is defined as `SELECT * FROM dbo.Loan`. Later a column `RatePct` is added to Loan. What does the view return?","options":["The old columns only, until the view is refreshed or altered","All columns including RatePct, automatically","An error until the view is dropped","RatePct only"],"answer":0,"why":"A view's column list is fixed when it is created, so `*` doesn't pick up new columns until `sp_refreshview` or ALTER VIEW. List the columns instead: the view then says exactly what it returns."},{"q":"`FROM dbo.Loan AS l, dbo.Borrower AS b WHERE l.Status = 'Arrears'` has lost its join condition. What happens?","options":["A syntax error","SQL Server guesses the join from the foreign key","Every arrears loan is paired with every borrower","Only loans with no borrower come back"],"answer":2,"why":"With the comma style, a forgotten WHERE line silently becomes a cross join. With `INNER JOIN ... ON`, leaving out the ON is a syntax error, so the mistake can't slip through."},{"q":"Which comment belongs in a stored procedure?","options":["`-- select the overdue loans` above a SELECT","`-- 12/03/2021 JS changed the sort` in the header","A commented-out old version of the query, just in case","`-- 3-day grace period before a payment counts as late (policy LP-7)`"],"answer":3,"why":"Good comments say why, which the code can't. Narrating the code adds nothing, change history belongs in source control, and old code is already kept there too."}],"cheat":[{"rule":"One clause per line, one column per line in long lists; pick trailing or leading commas and never mix them.","why":"Readers find the FROM or WHERE at a glance, and each change shows up as a one-line diff in review."},{"rule":"End every statement with `;`. It is required before `THROW`, before a CTE's `WITH`, and at the end of `MERGE`.","why":"Putting it everywhere means you never have to remember which statements need it, and Microsoft lists leaving it out as deprecated."},{"rule":"Short meaningful aliases (`l`, `b`, `br`), every column qualified, `AS` for column aliases.","why":"`l.Balance` explains itself; `a.Balance` makes the reader scroll back to decode letters."},{"rule":"Schema-qualify (`dbo.Loan`), list columns in SELECT and INSERT, and join with `INNER JOIN` / `LEFT JOIN ... ON`, never commas.","why":"Each removes a guess: which object, which columns, and how the tables connect."},{"rule":"Comments say why; a proc header says what it is for; history lives in source control. Format with a tool before review.","why":"The code already says what it does, and a formatter ends style arguments so reviewers can focus on logic."}]},"errors":{"quiz":[{"q":"`XACT_ABORT` is OFF and there is no TRY/CATCH. A batch runs `BEGIN TRAN`, inserts a loan, inserts a fee that breaks a CHECK constraint, inserts a payment, then `COMMIT`. What is saved?","options":["Nothing, because any error rolls back the transaction","The loan and the payment, but not the fee","Only the loan, because the batch stops at the error","All three rows, because CHECK errors are only warnings"],"answer":1,"why":"A CHECK violation (error 547) stops only that one statement. The next INSERT runs and the COMMIT saves what worked, so half the work is committed. `SET XACT_ABORT ON` would have rolled it all back."},{"q":"A proc has TRY/CATCH with `IF @@TRANCOUNT > 0 ROLLBACK; THROW;` but `XACT_ABORT` is OFF. The app gives up after its 30-second timeout while the proc is inside a transaction. What happens?","options":["CATCH runs and rolls the transaction back","SQL Server finishes the proc and then commits","CATCH never runs, and the transaction stays open with its locks until the connection is closed or reused","The transaction is committed up to the last finished statement"],"answer":2,"why":"A timeout is the client cancelling the request, not an error inside SQL Server, so CATCH never runs. Only `XACT_ABORT ON` makes the server roll back when the cancel arrives."},{"q":"Inside a CATCH block, `XACT_STATE()` returns -1. What can the code still do with the transaction?","options":["Only roll it back; any write or COMMIT fails with error 3930","COMMIT it, because `@@TRANCOUNT` is still 1","Roll back to a savepoint and carry on","Nothing at all; SQL Server has already ended it"],"answer":0,"why":"-1 means the transaction is doomed: it is still open, so `@@TRANCOUNT` is 1, but it can only be rolled back. Reads work; writes, COMMIT and savepoint rollbacks don't."},{"q":"A CATCH block runs `INSERT dbo.ErrorLog ...` and then `IF @@TRANCOUNT > 0 ROLLBACK; THROW;`, with `XACT_ABORT` OFF. After a CHECK failure, what is in `dbo.ErrorLog`?","options":["One row with the error","Two rows: the error and the rollback","Nothing, and the caller also gets no error","Nothing, because the ROLLBACK also removed the log row"],"answer":3,"why":"The log row was written inside the still-open transaction, so the ROLLBACK undid it too. Roll back first, then log; or keep notes in a table variable, which ignores ROLLBACK."}],"cheat":[{"rule":"Put `SET XACT_ABORT ON` in every proc that writes.","why":"Without it, a failed statement lets the rest run and commit, and a client timeout leaves the transaction open holding locks."},{"rule":"In CATCH: roll back, then log, then `THROW;`.","why":"A log row written before the rollback is undone with it, and skipping THROW hides the failure from the caller."},{"rule":"Check `XACT_STATE()`, not just `@@TRANCOUNT`; -1 means roll back only.","why":"A doomed transaction still has `@@TRANCOUNT` = 1, but any write or COMMIT fails with error 3930."},{"rule":"Only the proc that started the transaction commits or rolls it back.","why":"A ROLLBACK in an inner proc undoes the caller's work too and adds error 266 for the count mismatch."},{"rule":"End the line before `THROW` with a semicolon, and prefer THROW to RAISERROR.","why":"Without the `;` THROW can become a column alias and the error vanishes; RAISERROR ignores XACT_ABORT and doesn't stop the batch."}]},"testing":{"quiz":[{"q":"A tSQLt test fakes `dbo.Loan`, inserts two loans, runs the proc and passes. What is in the real `dbo.Loan` table afterwards?","options":["Exactly what was there before: the test's transaction is rolled back","The two test loans, until someone deletes them","Nothing: FakeTable emptied the real table for good","The two test loans, but only if the test failed"],"answer":0,"why":"tSQLt runs every test inside a transaction and rolls it back at the end, pass or fail. The fake table, the inserted rows and every change the proc made are all undone."},{"q":"After `EXEC tSQLt.FakeTable 'dbo.Loan';` a test inserts only `LoanId` and `Balance`, although the real table has many NOT NULL columns. Why does that work?","options":["tSQLt fills the other columns with defaults","The faked table is an empty copy without the constraints, so the other columns can stay empty","FakeTable switches off constraint checking for the whole database","It doesn't: the insert fails with error 515"],"answer":1,"why":"FakeTable swaps the table for an empty copy with no constraints (and no identity, defaults or computed columns unless you ask). The test only fills the columns it is about, which also means it is not testing the table's constraints."},{"q":"A plain T-SQL test checks `IF @Bal \u003c> 750 THROW 50900, 'FAIL', 1;`. A bug makes the proc set Balance to NULL. What happens?","options":["The test fails with 50900","SQL Server raises a conversion error","The test passes, because `NULL \u003c> 750` is UNKNOWN and the THROW is skipped","The transaction is rolled back automatically"],"answer":2,"why":"Any comparison with NULL gives UNKNOWN, and IF only runs its statement when the condition is TRUE. Write `IF @Bal IS NULL OR @Bal \u003c> 750` so a NULL fails the test."},{"q":"All five tests for `dbo.Loan_ApplyPayment` are green, but in production no Payment rows are being saved. What is the most likely explanation?","options":["tSQLt was installed on the wrong server","The tests ran too fast to notice","Green tests prove the bug must be somewhere else","No test checks the Payment table, so the bug was never looked for"],"answer":3,"why":"Green only means none of the tests you wrote found a problem. If nothing asserts on the Payment table (for example with `tSQLt.AssertEqualsTable`), a missing INSERT passes every test."}],"cheat":[{"rule":"Every unit test: arrange, act, assert. One behaviour per test, named like a sentence.","why":"When a small, well-named test goes red, its name tells you what broke before you read any code."},{"rule":"tSQLt: `FakeTable` to isolate, `SpyProcedure` for other procs, `AssertEquals` / `AssertEqualsTable` to check.","why":"The test then depends only on the code under test, and every change it makes is rolled back afterwards."},{"rule":"Call `tSQLt.ExpectException @ExpectedErrorNumber = ...` before the line that should fail.","why":"It marks where the error must happen, and naming the error stops a typo or missing table passing the test by accident."},{"rule":"Test the edges: NULL, 0 rows, many rows, 0, exact payoff, one cent over, duplicates.","why":"The middle case is the one the developer already tried. Real bugs sit on the edges."},{"rule":"Run tests on a build database made from source control; never install tSQLt on production.","why":"Automatic runs catch every change, and tSQLt's fakes and CLR assembly don't belong next to real money."}]},"triggers":{"quiz":[{"q":"A trigger copies `inserted` into variables and writes one audit row. A bulk `UPDATE` changes 200 loans. How many audit rows result?","options":["200, because the trigger fires once per row","1, for an arbitrary one of the 200 loans","0, because the trigger errors on multiple rows","200, but only if `RECURSIVE_TRIGGERS` is ON"],"answer":1,"why":"A trigger fires once per statement and `inserted` holds all 200 rows. Variable assignment keeps one value, from an undefined row, with no error. The other 199 changes go unaudited."},{"q":"A trigger logs rate changes using only `IF UPDATE(Rate)`. An app runs `UPDATE dbo.Loan SET Rate = Rate, Status = 'Review'` on 5 loans. What is logged?","options":["Nothing, because every rate value is identical","Only the loans whose rate differs from before","All 5 loans, as fake changes","An error, because two columns are in the SET list"],"answer":2,"why":"`UPDATE(Rate)` is true whenever `Rate` appears in the SET list, whatever the values. Only comparing `inserted` with `deleted` shows whether the rate really changed."},{"q":"A trigger on 500 loans looks up a credit score on a linked server for each row, and that server is down. What happens to the caller's `UPDATE`?","options":["It rolls back entirely, because an error in a trigger ends the caller's transaction","The 500 loans change and the trigger error is ignored","Only the row being processed is undone","It commits and the trigger retries later"],"answer":0,"why":"The trigger runs inside the caller's transaction and `XACT_ABORT` is on in triggers. A failure there rolls back the caller's change, so a remote outage breaks a local update."},{"q":"Total payments on a loan must never exceed its payoff amount, and payments arrive from the app, a bank file and fix scripts. Which fits best?","options":["A `CHECK` constraint on `LoanPayment.Amount`","A check inside the app's payment stored procedure","A `DEFAULT` constraint on `LoanPayment`","A set-based AFTER trigger joining `inserted` to `Loan`"],"answer":3,"why":"The rule spans rows and tables, and every writer must obey it. A `CHECK` can't see other rows and a procedure is bypassed by other writers. A set-based trigger covers all of them."}],"cheat":[{"rule":"Join to `inserted`; never copy it into variables.","why":"A trigger fires once per statement, so a variable keeps one row of many and the rest are silently missed."},{"rule":"Compare `inserted` with `deleted`; don't trust `UPDATE(col)` alone.","why":"`UPDATE(col)` is true whenever the column is in the SET list, even if the value is identical."},{"rule":"Keep triggers short; queue slow work instead of calling other systems.","why":"The caller waits with locks held, and a trigger error rolls back the caller's whole transaction."},{"rule":"Reject with `THROW`, not a bare `ROLLBACK`.","why":"A bare rollback gives the caller error 3609, which doesn't say which rule failed."},{"rule":"Use constraints first; keep triggers for cross-table rules every writer must obey.","why":"Constraints are declarative and trusted; triggers can be disabled or skipped by `TRUNCATE` and bulk loads."}]},"values":{"quiz":[{"q":"What happens when you run `SELECT * FROM (VALUES (1, 'A'), (2, 'C'));` with no alias and no column list after the brackets?","options":["It works, and the columns are called Column1 and Column2","It fails: a VALUES table in FROM needs a name and names for its columns","It works, but only on SQL Server 2022+","It inserts the two rows into a temp table"],"answer":1,"why":"A derived table must have an alias, and VALUES rows have no column names of their own. Write `(VALUES (1, 'A'), (2, 'C')) AS s (Id, Code)`."},{"q":"Borrower Ben has NULL in HomePhone, WorkPhone and MobilePhone. You turn the three columns into rows, once with `UNPIVOT` and once with `CROSS APPLY (VALUES ...)`. How many rows does Ben get?","options":["3 with UNPIVOT, 0 with VALUES","3 with both","0 with both","0 with UNPIVOT, 3 with VALUES (each Phone is NULL)"],"answer":3,"why":"UNPIVOT drops every NULL value, so a borrower with only NULLs disappears from the result. CROSS APPLY (VALUES ...) writes one row per column whatever it holds, so you decide what to filter out."},{"q":"What does `SELECT x FROM (VALUES (1), ('abc')) AS t (x);` do?","options":["Fails with a conversion error: INT has higher precedence, so 'abc' is converted to INT","Returns two rows, 1 and 'abc', as text","Returns 1 and NULL","Returns only the row 1"],"answer":0,"why":"Like UNION, each VALUES column gets one type, the one with the highest data type precedence across all rows. INT beats VARCHAR, and 'abc' can't become an INT (Msg 245)."},{"q":"A `JSON_QUERY((SELECT ... FROM (VALUES ...) AS h (...) WHERE h.Include = 1 FOR JSON PATH)) AS CreditHistory` column sits in an outer `FOR JSON PATH` query. No row has Include = 1. What does the outer JSON contain?","options":["\"CreditHistory\":[]","\"CreditHistory\":null","No CreditHistory property at all","\"CreditHistory\":\"\""],"answer":2,"why":"With no rows the subquery returns NULL, JSON_QUERY(NULL) is NULL, and FOR JSON leaves NULL properties out unless you add INCLUDE_NULL_VALUES."}],"cheat":[{"rule":"`FROM (VALUES (...), (...)) AS x (col1, col2)`: a throwaway table inside one query (SQL Server 2008+). Alias and column names are required.","why":"A derived table needs a name, and VALUES rows have no column names of their own."},{"rule":"Turn columns into rows with `CROSS APPLY (VALUES ('Home', b.HomePhone), ('Work', b.WorkPhone)) AS p (Kind, Phone)`.","why":"Unlike UNPIVOT it keeps NULLs, can move several columns per row, and follows normal type rules."},{"rule":"Max across columns: `(SELECT MAX(v) FROM (VALUES (a), (b), (c)) AS t (v))`; on SQL Server 2022+ use `GREATEST` / `LEAST`.","why":"MAX works down a column, not across a row. Both ways ignore NULLs and return NULL only when every value is NULL."},{"rule":"Each VALUES column gets one type by data type precedence, like UNION. A column that is NULL in every row is INT: `CAST(NULL AS date)` in one row.","why":"Mixed text and numbers fail with a conversion error, and an untyped all-NULL column becomes INT in `SELECT ... INTO`."},{"rule":"Shared or changing lists go in a real lookup table; lists from the app come in as a table-valued parameter, `STRING_SPLIT` or `OPENJSON`. `INSERT ... VALUES` takes at most 1,000 rows.","why":"Copies of a hard-coded list drift apart, user values glued into SQL invite injection, and huge constructors are slow to compile."}]},"xevents":{"quiz":[{"q":"An XE session on `sqlserver.sql_statement_completed` uses `WHERE duration > 1000000`. Which statements does it capture?","options":["Statements longer than 1,000,000 milliseconds (about 17 minutes)","Statements longer than 1 second, because duration is in microseconds","Statements that read more than 1,000,000 pages","Statements longer than 1,000 seconds"],"answer":1,"why":"For statement and RPC completed events, `duration` is in microseconds, so 1,000,000 is one second. Typing 1000 would mean 1 millisecond and capture almost everything."},{"q":"Users say the loan app is slow right now. `sys.dm_os_wait_stats` shows `PAGEIOLATCH_SH` as the top wait since the restart 40 days ago. What is the best next step?","options":["Order faster disks, because disk reads are the top wait","Clear the wait stats with `DBCC SQLPERF` and look again tomorrow","Take two snapshots a few minutes apart and look at what grew","Restart SQL Server so the totals start fresh"],"answer":2,"why":"The view is a running total since restart, so 40 days of history hide the current problem. The difference between two snapshots shows what is growing now, without wiping anyone's totals."},{"q":"A deadlock happened last night and nobody had set up a trace. Where do you look first?","options":["The `system_health` session's event files, event `xml_deadlock_report`","The SQL Server error log, which always contains the deadlock graph","`sys.dm_os_waiting_tasks`, which keeps the last deadlock","Nowhere: deadlocks are only recorded if a Profiler trace was running"],"answer":0,"why":"`system_health` runs by default and records every deadlock report. `sys.dm_os_waiting_tasks` only shows waits happening right now, and the error log only has deadlock details if trace flags were on."},{"q":"Why is it cheaper to filter with a predicate (`WHERE` in the session) than to capture everything and filter when you read the file?","options":["Predicates make the event file compress better","Predicates are checked as the event fires, before actions run or anything is written","Predicates run on a separate server","It isn't cheaper: both cost the same"],"answer":1,"why":"A rejected event is thrown away almost for free. An event filtered later has already been captured, given its actions and written to disk, and it pushes older events out of the files."}],"cheat":[{"rule":"Use Extended Events, not Profiler or SQL Trace.","why":"Trace is deprecated, and XE filters events as they fire, so a tight session costs very little."},{"rule":"`duration` on `sql_statement_completed` and `rpc_completed` is in microseconds: 1 second = `1000000`.","why":"Using 1000 for one second catches everything over 1 millisecond and floods the session."},{"rule":"Check `system_health` before building a session.","why":"It runs by default and already holds deadlock reports, severe errors and long waits from before you started looking."},{"rule":"Use `event_file` for anything you need to keep; `ring_buffer` and `histogram` live in memory.","why":"Memory targets are lost on a restart or when the session stops."},{"rule":"Diff two `sys.dm_os_wait_stats` snapshots and ignore benign sleep waits.","why":"The view is a running total since restart, and idle background threads top an unfiltered list."}]},"xml":{"quiz":[{"q":"A supplier's valuation feed worked for months. Overnight every `.value()` returns NULL, with no error. The sender changed the top tag to `xmlns=\"urn:example:valuation:v2\"`. Why NULL?","options":["The xml column was corrupted and silently emptied","SQL Server caches the old XML and needs a restart","The namespace is part of every tag name, so the old-name paths now match nothing","`.value()` returns NULL whenever the XML changes shape"],"answer":2,"why":"A default namespace is part of every tag's full name. The path still asks for the v1 names, which no longer exist, so it matches nothing. A wrong path never raises an error."},{"q":"`SELECT @x.value('/Response/Valuation/Amount', 'DECIMAL(12,2)')` fails with Msg 2389. What is the right fix?","options":["Change the type to `VARCHAR(50)`","Wrap the path and take the first match: `(/Response/Valuation/Amount)[1]`","Add `TOP 1` to the SELECT","Switch to `.query()` so it can return many values"],"answer":1,"why":"`.value()` must return one value, and SQL Server checks that from the path before reading data. It cannot prove one Amount exists, so `(path)[1]` forces a single match."},{"q":"You nest a `FOR XML PATH('Payment')` subquery inside a `FOR XML PATH('Loan')` query without `TYPE`. The receiver sees `&lt;Payment&gt;` instead of tags. Why?","options":["`ROOT` was missing, so the tags were damaged","The receiver cannot read nested XML","Attribute columns came after the tag columns","The inner result is plain text, so the outer query escapes its angle brackets"],"answer":3,"why":"Without `TYPE` the inner FOR XML returns NVARCHAR text. The outer query treats it as ordinary text and escapes `\u003c` and `>`. Adding `, TYPE` keeps it as real XML."},{"q":"A report filters 200,000 stored responses with `WHERE Doc.value('(/Response/Valuation/Amount/text())[1]', 'DECIMAL(12,2)') > 600000` and is slow. What is the best fix?","options":["Shred the amount into a real column when each response arrives, and index that","Add a normal nonclustered index on the xml column","Change the column to NVARCHAR(MAX) so it is faster to read","Remove `/text()` from the path"],"answer":0,"why":"The query parses every document on every run, and a normal index cannot help. Copying fields into real columns once on arrival lets reports and indexes work on plain data."}],"cheat":[{"rule":"Always write `(path)[1]` inside `.value()`.","why":"`.value()` must return one value; without `[1]` SQL Server refuses with Msg 2389."},{"rule":"Treat a NULL from `.value()` as a question: check spelling, case, namespace.","why":"A wrong path never errors; it matches nothing, so a typo looks like a missing field."},{"rule":"Declare the exact namespace with `WITH XMLNAMESPACES`.","why":"The namespace is part of every tag name; the `*:` wildcard would also accept a v2 message."},{"rule":"Add `, TYPE` to every nested `FOR XML` subquery.","why":"Without it the inner XML is text and gets escaped by the outer query."},{"rule":"Shred needed fields into real columns once, on arrival.","why":"Querying stored XML re-parses every document each run; XML indexes are heavy."}]}};
const QZ_KEY = 'sqlguide-quiz';
let qzState = {};
try { qzState = JSON.parse(localStorage.getItem(QZ_KEY) || '{}') || {}; } catch(e){ qzState = {}; }
function qzSave(){ try { localStorage.setItem(QZ_KEY, JSON.stringify(qzState)); } catch(e){} }
const qzTxt = s => esc(s).replace(/`([^`]+)`/g, '<code>$1</code>');
const qzIds = $$('section.topic').map(s => s.id).filter(id => QZ_DATA[id] && QZ_DATA[id].quiz && QZ_DATA[id].quiz.length);
const qzCheatIds = $$('section.topic').map(s => s.id).filter(id => QZ_DATA[id] && QZ_DATA[id].cheat && QZ_DATA[id].cheat.length);
function qzTitle(id){ const h = document.querySelector('#' + id + ' > header h2'); return h ? h.textContent.trim() : id; }
function qzStatus(id){
  const qs = QZ_DATA[id].quiz, st = qzState[id] || {};
  let ans = 0, right = 0;
  qs.forEach((q, i) => { if (st[i] !== undefined){ ans++; if (st[i] === q.answer) right++; } });
  return { n: qs.length, ans, right, done: ans === qs.length && right === qs.length, started: ans > 0 };
}
function qzRenderOne(id){
  const box = document.getElementById('qz-' + id); if (!box) return;
  const qs = QZ_DATA[id].quiz, st = qzState[id] || {}, s = qzStatus(id);
  box.innerHTML = '<div class="qz-head"><h3>Test yourself</h3><span class="qz-tally"></span></div>' + qs.map((q, i) => {
    const pick = st[i], done = pick !== undefined;
    const opts = q.options.map((o, j) => {
      let c = 'qz-opt';
      if (done) c += j === q.answer ? ' qz-right' : j === pick ? ' qz-wrong' : ' qz-dim';
      return '<button type="button" class="' + c + '" data-j="' + j + '"' + (done ? ' disabled' : '') + '>' + qzTxt(o) + '</button>';
    }).join('');
    const res = done ? '<div class="qz-res ' + (pick === q.answer ? 'qz-ok">Right.' : 'qz-no">Not quite. The green answer is the right one.') + '</div><span class="whyline"><b>Why?</b> ' + qzTxt(q.why) + '</span>' : '';
    return '<div class="qz-q" data-i="' + i + '"><p><span>Q' + (i + 1) + '</span>' + qzTxt(q.q) + '</p><div class="qz-opts">' + opts + '</div>' + res + '</div>';
  }).join('') + (s.ans ? '<div class="qz-foot"><button type="button" class="btn ghost qz-retry">Try this quiz again</button></div>' : '');
  box.querySelector('.qz-tally').textContent = s.ans === s.n ? 'Score: ' + s.right + ' / ' + s.n + (s.done ? ' · all right!' : '') : s.ans + ' of ' + s.n + ' answered';
}
function qzSummary(){
  let n = 0, ans = 0, right = 0, done = 0;
  qzIds.forEach(id => { const s = qzStatus(id); n += s.n; ans += s.ans; right += s.right; if (s.done) done++; });
  if ($('#qzAns')){
    $('#qzAns').textContent = fmt(ans) + ' / ' + fmt(n);
    $('#qzRight').textContent = fmt(right);
    $('#qzDone').textContent = done + ' / ' + qzIds.length;
    $('#qzBarFill').style.width = (n ? Math.round(right / n * 100) : 0) + '%';
    $('#qzSecs').innerHTML = qzIds.map(id => { const s = qzStatus(id); return '<a href="#qz-' + id + '" class="' + (s.done ? 'qz-s-done' : s.started ? 'qz-s-part' : '') + '">' + esc(qzTitle(id)) + '</a>'; }).join('');
  }
  qzIds.forEach(id => { const ok = qzStatus(id).done; $$('.toc a[href="#' + id + '"]').forEach(a => a.classList.toggle('qz-toc-done', ok)); });
}
qzIds.forEach(id => {
  const sec = document.getElementById(id);
  const box = document.createElement('div'); box.className = 'qz'; box.id = 'qz-' + id;
  const foot = sec.querySelector(':scope > footer');
  sec.insertBefore(box, foot);
  box.addEventListener('click', e => {
    const b = e.target.closest('.qz-opt');
    if (b && !b.disabled){
      const i = +b.closest('.qz-q').dataset.i;
      if (!qzState[id]) qzState[id] = {};
      qzState[id][i] = +b.dataset.j;
      qzSave(); qzRenderOne(id); qzSummary();
      const q = box.querySelector('.qz-q[data-i="' + i + '"] .whyline'); if (q && q.scrollIntoView && !RM) q.scrollIntoView({ block: 'nearest', behavior: 'smooth' });
      return;
    }
    if (e.target.closest('.qz-retry')){ delete qzState[id]; qzSave(); qzRenderOne(id); qzSummary(); }
  });
  qzRenderOne(id);
});
function qzCheatRender(){
  const box = $('#qzCheat'); if (!box) return;
  const f = ($('#qzFind').value || '').trim().toLowerCase();
  let rules = 0, groups = 0;
  box.innerHTML = qzCheatIds.map(id => {
    const t = qzTitle(id);
    const items = QZ_DATA[id].cheat.filter(c => !f || (c.rule + ' ' + c.why + ' ' + t).toLowerCase().includes(f));
    if (!items.length) return '';
    rules += items.length; groups++;
    return '<div class="qz-grp"><h4><a href="#' + id + '">' + esc(t) + '</a></h4><ul>' + items.map(c => '<li><b>' + qzTxt(c.rule) + '</b><span>' + qzTxt(c.why) + '</span></li>').join('') + '</ul></div>';
  }).join('') || '<p class="note">No rules match that search.</p>';
  $('#qzCount').textContent = rules + ' rules of thumb across ' + groups + ' topics' + (f ? ' matching “' + f + '”' : '') + '.';
}
if ($('#qzCheat')){
  $('#qzFind').addEventListener('input', qzCheatRender);
  $('#qzPrint').addEventListener('click', () => {
    document.body.classList.add('qz-printing');
    const off = () => document.body.classList.remove('qz-printing');
    window.addEventListener('afterprint', off, { once: true });
    try { window.print(); } catch(e){}
    setTimeout(off, 1500);
  });
  $('#qzNext').addEventListener('click', () => {
    const id = qzIds.find(x => !qzStatus(x).done);
    const el = id ? document.getElementById('qz-' + id) : null;
    if (el) el.scrollIntoView({ behavior: RM ? 'auto' : 'smooth', block: 'start' });
  });
  let qzArm = 0;
  $('#qzReset').addEventListener('click', () => {
    const b = $('#qzReset');
    if (Date.now() - qzArm > 4000){ qzArm = Date.now(); b.textContent = 'Click again to clear'; setTimeout(() => { b.textContent = 'Clear all answers'; }, 4000); return; }
    qzArm = 0; qzState = {}; qzSave(); qzIds.forEach(qzRenderOne); qzSummary(); b.textContent = 'Clear all answers';
  });
  qzCheatRender();
}
qzSummary();


/* ---------- code review: shared ---------- */
// plain text with `code` in backticks -> safe HTML (esc first, then add the code tags)
const crvTxt = s => esc(s).replace(/`([^`]+)`/g, '<code>$1</code>');
const crvPill = (t, c) => '<span class="pill' + (c ? ' ' + c : '') + '">' + esc(t) + '</span>';
const crvCell = (k, v, c) => '<div><div class="k">' + k + '</div><div class="v"' + (c ? ' style="color:var(--' + c + ')"' : '') + '>' + v + '</div></div>';
const CRV_GRP = {cor:'Correctness', saf:'Safety', spd:'Speed', mnt:'Maintainability'};

/* ---------- code review: the game data (pure) ---------- */
// lines: [code, note-if-clean]; '' code = blank line. flags: lines that count as a hit for that flag.
const CRV_SNIPS = {
  fees:{
    name:'dbo.Loan_ApplyLateFees',
    ctx:['dbo.Loan has 2 million rows. NextDueDate is a DATE column with an index.',
      'StatusId is a number that points at dbo.LoanStatus (3 happens to be Arrears).',
      'dbo.Fee has an AFTER INSERT trigger that writes to dbo.FeeAudit, which has its own IDENTITY column.',
      'The job: charge a late fee to every loan more than 30 days overdue.'],
    lines:[
      ['CREATE OR ALTER PROCEDURE dbo.Loan_ApplyLateFees', 'Schema-qualified name and CREATE OR ALTER (2016 SP1+). Nothing wrong here.'],
      ['    @AsOf      DATE,', '`DATE` is right: the proc works in whole days and it matches the `NextDueDate` column.'],
      ['    @FeeAmount DECIMAL(9,2) = 25.00', 'Money as `DECIMAL`, not `FLOAT`, with a sensible default. Fine.'],
      ['AS', 'Just structure, nothing to fix.'],
      ['BEGIN', 'Just structure, nothing to fix.'],
      ['    SET NOCOUNT ON;', 'A good habit for the first line of a proc.'],
      ['    DECLARE @LoanId INT, @FeeId INT;', 'Declaring variables is fine. The trouble is how line 9 fills one of them.'],
      ['', ''],
      ['    SELECT @LoanId = LoanId               -- every loan 30+ days overdue', ''],
      ['    FROM   Loan', ''],
      ['    WHERE  StatusId = 3', ''],
      ['      AND  DATEDIFF(DAY, NextDueDate, @AsOf) > 30;', ''],
      ['', ''],
      ['    BEGIN TRAN;', ''],
      ['    INSERT INTO dbo.Fee (LoanId, Amount, FeeType)', 'Schema used and columns listed. The INSERT itself is fine.'],
      ['    VALUES (@LoanId, @FeeAmount, \x27LATE\x27);', 'A readable code like `LATE` explains itself, unlike a bare 3.'],
      ['    SET @FeeId = @@IDENTITY;', ''],
      ['', ''],
      ['    UPDATE dbo.Loan', 'A normal UPDATE by primary key. Fine on its own.'],
      ['    SET    Balance = Balance + @FeeAmount', 'Doing the maths inside the UPDATE avoids a read-then-write race. Fine.'],
      ['    WHERE  LoanId = @LoanId;', 'Filtering by the key: exactly one row. Fine.'],
      ['    COMMIT;', 'COMMIT is fine. What is missing belongs at the start of the transaction.'],
      ['', ''],
      ['    SELECT @FeeId AS FeeId, Balance', 'Handing the new fee id and balance back to the caller is fine.'],
      ['    FROM   dbo.Loan WITH (NOLOCK)', ''],
      ['    WHERE  LoanId = @LoanId;', 'Filtering by the key: fine.'],
      ['END;', 'Just structure, nothing to fix.']],
    flags:[
      {lines:[9], g:'cor', t:'Variable filled from many rows',
        why:'The WHERE matches every overdue loan, but `@LoanId` holds one value. SQL Server keeps one of the rows with no error, so only one loan gets a fee.',
        fix:'Work on the whole set: `INSERT dbo.Fee (...) SELECT ... FROM dbo.Loan WHERE ...` and `OUTPUT ... INTO` a table variable to collect the new ids (plain `OUTPUT` fails on a table with a trigger).', href:'#triggers', lt:'Triggers: once per statement'},
      {lines:[10], g:'mnt', t:'No schema on the table',
        why:'Without `dbo.` SQL Server checks the caller’s default schema first, so a same-named table in another schema can win.',
        fix:'Write `dbo.Loan`.', href:'#procs', lt:'Stored procedures'},
      {lines:[11], g:'mnt', t:'Magic number',
        why:'Nobody reading `StatusId = 3` knows it means Arrears, and if the codes ever change the bug is silent.',
        fix:'Look the id up by its code in `dbo.LoanStatus`, or at least name it in a comment.', href:'#mindset', lt:'Design mindset'},
      {lines:[12], g:'spd', t:'Function wrapped around a column',
        why:'`DATEDIFF` must run on every row’s `NextDueDate` before comparing, so the index can’t seek: a scan of 2 million rows.',
        fix:'Keep the column bare: `NextDueDate < DATEADD(DAY, -30, @AsOf)`.', href:'#sargable', lt:'Sargability'},
      {lines:[14], g:'saf', t:'Transaction with no safety net',
        why:'With no `SET XACT_ABORT ON` or TRY/CATCH, a failed INSERT stops only that statement. The UPDATE still runs and COMMIT saves half a change.',
        fix:'Add `SET XACT_ABORT ON;` at the top and wrap the work in `BEGIN TRY ... BEGIN CATCH`.', href:'#errors', lt:'Error handling'},
      {lines:[17], g:'cor', t:'@@IDENTITY instead of SCOPE_IDENTITY()',
        why:'`@@IDENTITY` is the last identity made in this session in any scope. The trigger inserts into dbo.FeeAudit, so you get the audit row’s id.',
        fix:'Use `SCOPE_IDENTITY()`. (`OUTPUT` needs `INTO @table` here, because dbo.Fee has a trigger.)', href:'#procs', lt:'Stored procedures'},
      {lines:[25], g:'saf', t:'NOLOCK on money',
        why:'`NOLOCK` reads changes other sessions haven’t committed, and can skip or double-read rows. The balance shown may never have existed.',
        fix:'Drop the hint. If readers wait on writers, turn on RCSI instead.', href:'#locking', lt:'Locking and isolation'}]
  },
  search:{
    name:'dbo.Payment_Search',
    ctx:['dbo.Borrower.Email is VARCHAR(200) with an index.',
      'dbo.Payment.PaidAt is DATETIME2: a date and a time. Every payment has a BorrowerId.',
      'Payment.LoanId is NULL until a payment is matched to a loan. Loan.BrokerId is NULL for direct loans.',
      'The screen must list every payment for the borrower in the date range, matched or not.'],
    lines:[
      ['CREATE OR ALTER PROCEDURE dbo.Payment_Search', 'Schema-qualified, CREATE OR ALTER. Fine.'],
      ['    @Email           NVARCHAR(200),', ''],
      ['    @From            DATE,', '`DATE` parameters are fine on their own. The trouble is how line 16 compares them.'],
      ['    @To              DATE,', '`DATE` parameters are fine on their own. The trouble is how line 16 compares them.'],
      ['    @BrokerId        INT = NULL,', 'An optional parameter with a NULL default is fine. How line 17 uses it is the question.'],
      ['    @IncludeReversed BIT = 0', ''],
      ['AS', 'Just structure, nothing to fix.'],
      ['BEGIN', 'Just structure, nothing to fix.'],
      ['    SET NOCOUNT ON;', 'A good habit for the first line of a proc.'],
      ['    SELECT p.*, br.BrokerName', ''],
      ['    FROM      dbo.Payment  AS p', 'Schema and a short alias. Fine.'],
      ['    JOIN      dbo.Borrower AS b  ON b.BorrowerId = p.BorrowerId', 'Every payment has a borrower, so an inner JOIN is right here.'],
      ['    LEFT JOIN dbo.Loan     AS l  ON l.LoanId = p.LoanId', 'LEFT JOIN is right: unmatched payments have no loan yet.'],
      ['    LEFT JOIN dbo.Broker   AS br ON br.BrokerId = l.BrokerId', 'LEFT JOIN is right: direct loans have no broker.'],
      ['    WHERE  b.Email = @Email', ''],
      ['      AND  p.PaidAt BETWEEN @From AND @To', ''],
      ['      AND  (@BrokerId IS NULL OR l.BrokerId = @BrokerId)', ''],
      ['      AND  br.Active = 1', ''],
      ['    ORDER BY p.PaidAt DESC;', 'Sorting the final result with ORDER BY is exactly right.'],
      ['END;', 'Just structure, nothing to fix.']],
    flags:[
      {lines:[2, 15], g:'spd', t:'Parameter type doesn’t match the column',
        why:'`Email` is VARCHAR but `@Email` is NVARCHAR. NVARCHAR wins, so the column side is converted and the index seek can turn into a scan.',
        fix:'Declare `@Email VARCHAR(200)`, the same type as the column.', href:'#types', lt:'Data types that bite'},
      {lines:[6], g:'mnt', t:'Parameter that nothing uses',
        why:'`@IncludeReversed` is never read, so reversed payments always come back. A caller passing 0 believes they are hidden.',
        fix:'Wire it into the WHERE, or delete it.', href:'#procs', lt:'Stored procedures'},
      {lines:[10], g:'spd', t:'SELECT p.*',
        why:'Every column comes back, wide ones too, so no slim index can cover the query, and a column added later silently changes what the app gets.',
        fix:'List only the columns the screen shows.', href:'#w-sel', lt:'Speed playbook: only the columns you need'},
      {lines:[16], g:'cor', t:'BETWEEN on a date-and-time column',
        why:'`@To` is a DATE, so it means midnight at the very start of that day. Every payment made later on the last day is missed.',
        fix:'Use a half-open range: `p.PaidAt >= @From AND p.PaidAt < DATEADD(DAY, 1, @To)`.', href:'#more', lt:'The BETWEEN date trap'},
      {lines:[17], g:'spd', t:'Catch-all filter',
        why:'One cached plan must also work when `@BrokerId` is NULL (every broker), so it usually can’t jump straight to one broker.',
        fix:'`OPTION (RECOMPILE)` on the query, or build only the filters you need with `sp_executesql`.', href:'#procs', lt:'Stored procedures: the catch-all trap'},
      {lines:[18], g:'cor', t:'WHERE undoes the LEFT JOIN',
        why:'Unmatched payments and direct loans have no broker, so `br.Active` is NULL for them and the WHERE throws those rows away.',
        fix:'Move the test into the join: `ON br.BrokerId = l.BrokerId AND br.Active = 1`.', href:'#joins', lt:'JOINs: the WHERE trap'}]
  }
};

// which flag (index) owns line n, or -1
function crvFlagOf(S, n){
  for (let i = 0; i < S.flags.length; i++) if (S.flags[i].lines.indexOf(n) >= 0) return i;
  return -1;
}
// score a set of selected line numbers: +1 per flag found, -0.5 per false alarm, floor 0
function crvScore(key, sel){
  const S = CRV_SNIPS[key], picked = Array.from(sel).map(Number).filter(n => n >= 1 && n <= S.lines.length && S.lines[n - 1][0] !== '');
  const hits = [], misses = [];
  S.flags.forEach((f, i) => (f.lines.some(n => picked.indexOf(n) >= 0) ? hits : misses).push(i));
  const falses = picked.filter(n => crvFlagOf(S, n) < 0).sort((a, b) => a - b);
  const total = S.flags.length, points = Math.max(0, hits.length - falses.length * 0.5);
  return {total, hits, misses, falses, picked:picked.length, points, pct:Math.round(100 * points / total)};
}
// result state of one line after Check: hit | miss | false | ok | blank
function crvLineState(key, sel, n){
  const S = CRV_SNIPS[key];
  if (S.lines[n - 1][0] === '') return 'blank';
  const fi = crvFlagOf(S, n), on = Array.from(sel).map(Number).indexOf(n) >= 0;
  if (fi < 0) return on ? 'false' : 'ok';
  const found = S.flags[fi].lines.some(x => Array.from(sel).map(Number).indexOf(x) >= 0);
  return found ? (on ? 'hit' : 'ok') : 'miss';
}
function crvGrade(r){
  const f = r.falses.length;
  if (!r.picked) return {c:'bad', t:'You didn’t mark any lines, so this is just the answer key. Press Reset and have a go yourself.'};
  if (r.hits.length === r.total && !f) return {c:'good', t:'Perfect review: all ' + r.total + ' red flags and no false alarms. This proc would not have shipped past you.'};
  if (r.pct >= 70) return {c:'good', t:'Strong review. You caught ' + r.hits.length + ' of ' + r.total + (f ? ' with ' + f + ' false alarm' + (f > 1 ? 's' : '') : '') + '. ' + (r.misses.length ? 'Read the reasons for anything you missed.' : 'Below each false alarm is why that line is fine.')};
  if (r.pct >= 40) return {c:'crv-mid', t:'Good start: ' + r.hits.length + ' of ' + r.total + ' found. The misses below are the lessons worth re-reading.'};
  return {c:'bad', t:'Tricky one: ' + r.hits.length + ' of ' + r.total + ' found' + (f ? ', ' + f + ' false alarm' + (f > 1 ? 's' : '') : '') + '. Each miss links to the lesson that explains it.'};
}

/* ---------- code review: game UI ---------- */
let crvGSnip = 'fees', crvGSel = new Set(), crvGDone = false, crvGGen = 0;
const CRV_TAG = {hit:['found', 'good'], miss:['missed', 'bad'], false:['false alarm', 'hot']};
function crvGCount(){
  const S = CRV_SNIPS[crvGSnip];
  $('#crvGN').textContent = crvGSel.size + ' line' + (crvGSel.size === 1 ? '' : 's') + ' marked · ' + S.flags.length + ' red flags hidden';
}
function crvGRender(){
  const S = CRV_SNIPS[crvGSnip];
  $('#crvGC').innerHTML = '<b>What you know about the tables</b><ul>' + S.ctx.map(c => '<li>' + esc(c) + '</li>').join('') + '</ul>';
  $('#crvGL').innerHTML = '<div class="crv-lines">' + S.lines.map((l, i) => {
    const n = i + 1;
    if (l[0] === '') return '<div class="crv-ln crv-blank" aria-hidden="true"><span class="crv-no">' + n + '</span><code> </code></div>';
    const on = crvGSel.has(n);
    return '<button type="button" class="crv-ln' + (on ? ' crv-on' : '') + '" data-n="' + n + '" aria-pressed="' + on + '"><span class="crv-no">' + n + '</span><code>' + hl(l[0]) + '</code><span class="crv-tag"></span></button>';
  }).join('') + '</div>';
  $('#crvGL').classList.remove('crv-locked');
  $('#crvGT').innerHTML = '';
  $('#crvGV').className = 'verdict'; $('#crvGV').textContent = '';
  $('#crvGO').innerHTML = '';
  crvGCount();
}
function crvGPaintLine(n, st){
  const b = $('#crvGL .crv-ln[data-n="' + n + '"]');
  if (!b || !CRV_TAG[st]) return;
  b.classList.add('crv-' + st);
  $('.crv-tag', b).innerHTML = crvPill(CRV_TAG[st][0], CRV_TAG[st][1]);
}
function crvGResults(r){
  const S = CRV_SNIPS[crvGSnip];
  const items = S.flags.map((f, i) => {
    const found = r.hits.indexOf(i) >= 0;
    return '<div class="crv-r ' + (found ? 'crv-r-hit' : 'crv-r-miss') + '"><div class="crv-rh">' + crvPill(found ? 'found' : 'missed', found ? 'good' : 'bad') +
      '<b>Line ' + f.lines.join(' / ') + ' · ' + esc(f.t) + '</b><span class="crv-g">' + CRV_GRP[f.g] + '</span></div>' +
      '<p>' + crvTxt(f.why) + '</p><p><b>Fix:</b> ' + crvTxt(f.fix) + '</p><a class="rel" href="' + f.href + '">→ ' + esc(f.lt) + '</a></div>';
  });
  r.falses.forEach(n => items.push('<div class="crv-r crv-r-false"><div class="crv-rh">' + crvPill('false alarm', 'hot') + '<b>Line ' + n + ' is fine</b></div><p>' + crvTxt(S.lines[n - 1][1]) + '</p></div>'));
  return items;
}
async function crvGCheck(){
  if (crvGDone) return;
  const g = ++crvGGen, key = crvGSnip, S = CRV_SNIPS[key];
  crvGDone = true;
  $('#crvGL').classList.add('crv-locked');
  $$('#crvGL button.crv-ln').forEach(b => b.setAttribute('aria-disabled', 'true'));
  const r = crvScore(key, crvGSel);
  for (let n = 1; n <= S.lines.length; n++){
    const st = crvLineState(key, crvGSel, n);
    if (!CRV_TAG[st]) continue;
    crvGPaintLine(n, st);
    await wait(160);
    if (g !== crvGGen) return;
  }
  $('#crvGT').innerHTML = crvCell('Found', r.hits.length + ' of ' + r.total, r.hits.length === r.total ? 'good' : 'ink') +
    crvCell('Missed', String(r.misses.length), r.misses.length ? 'bad' : 'good') +
    crvCell('False alarms', String(r.falses.length), r.falses.length ? 'hot' : 'good') +
    crvCell('Score', r.pct + '%', r.pct >= 70 ? 'good' : r.pct >= 40 ? 'hot' : 'bad');
  const v = crvGrade(r);
  $('#crvGV').className = 'verdict ' + v.c; $('#crvGV').textContent = v.t;
  const items = crvGResults(r);
  for (let i = 0; i < items.length; i++){
    $('#crvGO').insertAdjacentHTML('beforeend', items[i]);
    await wait(90);
    if (g !== crvGGen) return;
  }
}
function crvGReset(){ crvGGen++; crvGDone = false; crvGSel = new Set(); crvGRender(); }
$('#crvGL').addEventListener('click', e => {
  const b = e.target.closest('button.crv-ln');
  if (!b || crvGDone) return;
  const n = +b.dataset.n;
  if (crvGSel.has(n)) crvGSel.delete(n); else crvGSel.add(n);
  const on = crvGSel.has(n);
  b.classList.toggle('crv-on', on);
  b.setAttribute('aria-pressed', on ? 'true' : 'false');
  crvGCount();
});
seg($('#crvGS'), v => { crvGSnip = v; crvGReset(); });
$('#crvGGo').addEventListener('click', crvGCheck);
$('#crvGR').addEventListener('click', crvGReset);
crvGRender();

/* ---------- code review: checklist filter, highlight, copy, print ---------- */
$$('#review code.crv-look').forEach(c => { c.innerHTML = hl(c.textContent); });
seg($('#crvF'), v => {
  $$('#review .crv-grp').forEach(gp => { gp.hidden = v !== 'all' && gp.dataset.g !== v; });
});
function crvShortText(){
  const out = ['T-SQL code review checklist', ''];
  $$('#crvShort .crv-sg').forEach(gp => {
    out.push($('h4', gp).textContent);
    $$('li', gp).forEach(li => out.push('[ ] ' + li.textContent.replace(/\s+/g, ' ').trim()));
    out.push('');
  });
  return out.join('\n').trim() + '\n';
}
$('#crvCopy').addEventListener('click', () => {
  const b = $('#crvCopy');
  const done = t => { b.textContent = t; setTimeout(() => { b.textContent = 'Copy as text'; }, 1400); };
  const fallback = () => { const rg = document.createRange(); rg.selectNodeContents($('#crvShort')); const s = getSelection(); s.removeAllRanges(); s.addRange(rg); done('Selected'); };
  try { navigator.clipboard.writeText(crvShortText()).then(() => done('Copied'), fallback); } catch(e){ fallback(); }
});
$('#crvPrint').addEventListener('click', () => {
  document.body.classList.add('crv-printing');
  const off = () => document.body.classList.remove('crv-printing');
  window.addEventListener('afterprint', off, { once: true });
  try { window.print(); } catch(e){}
  setTimeout(off, 1500);
});


/* ---------- set operators: shared model ---------- */
// set operators compare whole rows, and two NULLs count as equal
const sopKey = (r, cols) => cols.map(c => r[c] === null ? '\u0000' : 'v' + r[c]).join('\u0001');
const sopNull = '<span class="sop-null">NULL</span>';
const sopCell = (k, v, c) => '<div><div class="k">' + k + '</div><div class="v"' + (c ? ' style="color:var(--' + c + ')"' : '') + '>' + v + '</div></div>';
// slide a freshly added result row in from where its source row sits
function sopFly(from, to){
  if (RM || !from || !to || typeof to.animate !== 'function' || typeof from.getBoundingClientRect !== 'function') return;
  const a = from.getBoundingClientRect(), b = to.getBoundingClientRect();
  to.animate([{transform:'translate(' + (a.left - b.left) + 'px,' + (a.top - b.top) + 'px)', opacity:.4}, {transform:'none', opacity:1}],
    {duration:430, easing:'cubic-bezier(.2,.7,.3,1)'});
}

/* ---------- set operators: Venn bench ---------- */
const SOP_A = [{n:'Ava Chen', e:'ava@mail.com'}, {n:'Ben Lee', e:'ben@mail.com'}, {n:'Ben Lee', e:'ben@mail.com'}, {n:'Priya Shah', e:null}, {n:'Tom Ng', e:'tom@mail.com'}];
const SOP_B = [{n:'Ben Lee', e:'ben@mail.com'}, {n:'Priya Shah', e:null}, {n:'Zoe Park', e:'zoe@mail.com'}, {n:'Tom Ng', e:'tom.ng@work.com'}];
const SOP_VC = ['n', 'e'];
// venn = [A only, B only, both] shaded
const SOP_VOPS = {
  uall:{kw:'UNION ALL', first:'A', venn:[1, 1, 1]},
  union:{kw:'UNION', first:'A', venn:[1, 1, 1]},
  inter:{kw:'INTERSECT', first:'A', venn:[0, 0, 1]},
  aexb:{kw:'EXCEPT', first:'A', venn:[1, 0, 0]},
  bexa:{kw:'EXCEPT', first:'B', venn:[0, 1, 0]}
};
const SOP_VV = {
  uall:['', '9 rows: the two lists are simply stapled together. Ben Lee comes out 3 times and Priya twice, because nothing is checked. That is also why UNION ALL is the cheapest.'],
  union:['good', '6 rows: every distinct row once. Ben Lee’s copies are gone, Priya’s two NULL-email rows count as one row, and both Tom Ng rows stay because their emails differ.'],
  inter:['good', '2 rows: the people on both lists. Priya matches even though her Email is NULL on both sides: set operators treat two NULLs as equal. A JOIN ON a.Email = b.Email would miss her.'],
  aexb:['good', '2 rows: on A’s list but not on B’s. Ben and Priya are removed (Priya’s NULL matches B’s NULL). Tom Ng stays, because B has him with a different email and every column must match.'],
  bexa:['good', '2 rows: on B’s list but not on A’s. Same two lists, the question turned around, a different answer: Zoe Park and the Tom Ng with the work email.']
};
function sopVRun(op){
  const L = {A:SOP_A, B:SOP_B}, k = r => sopKey(r, SOP_VC), steps = [], result = [], seen = {};
  const add = (side, i, hit) => { seen[k(L[side][i])] = 1; result.push({side, i}); steps.push({side, i, act:'add', hit, tag:'added'}); };
  if (op === 'uall' || op === 'union'){
    ['A', 'B'].forEach(s => L[s].forEach((r, i) => {
      if (op === 'union' && seen[k(r)]) steps.push({side:s, i, act:'dup', hit:-1, tag:'copy'});
      else add(s, i, -1);
    }));
  } else {
    const s = SOP_VOPS[op].first, o = s === 'A' ? 'B' : 'A';
    L[s].forEach((r, i) => {
      const hit = L[o].findIndex(x => k(x) === k(r));
      const inOther = hit >= 0, keep = op === 'inter' ? inOther : !inOther;
      if (!keep) steps.push({side:s, i, act:'drop', hit, tag:(inOther ? 'in ' : 'not in ') + o});
      else if (seen[k(r)]) steps.push({side:s, i, act:'dup', hit, tag:'copy'});
      else add(s, i, hit);
    });
  }
  return {steps, result, dups:steps.filter(x => x.act === 'dup').length, drops:steps.filter(x => x.act === 'drop').length};
}
function sopVQuery(op){
  const o = SOP_VOPS[op], t = o.first === 'A' ? ['#BrokerA', '#BrokerB'] : ['#BrokerB', '#BrokerA'];
  return 'SELECT Name, Email FROM ' + t[0] + '\n' + o.kw + '\nSELECT Name, Email FROM ' + t[1] + ';';
}
const sopVRow = (r, i, cls, tag) => '<div class="sop-row' + (cls ? ' ' + cls : '') + '" data-i="' + i + '"><b>' + esc(r.n) + '</b><span class="sop-em">' +
  (r.e === null ? sopNull : esc(r.e)) + '</span>' + (tag ? '<i class="sop-tag">' + esc(tag) + '</i>' : '') + '</div>';
// paint after "done" steps; "cur" is the step being read now (or -1)
function sopVPaint(op, run, done, cur, fin){
  const st = {A:{}, B:{}}, steps = run.steps;
  for (let n = 0; n < done; n++){
    const s = steps[n];
    st[s.side][s.i] = [{add:'sop-in', dup:'sop-dup', drop:'sop-out'}[s.act], s.tag];
  }
  if (cur >= 0){
    const s = steps[cur], o = s.side === 'A' ? 'B' : 'A';
    st[s.side][s.i] = ['sop-cur', 'reading'];
    if (s.hit >= 0) st[o][s.hit] = ['sop-hit', 'twin'];
  }
  const list = side => (side === 'A' ? SOP_A : SOP_B).map((r, i) => sopVRow(r, i, (st[side][i] || [])[0], (st[side][i] || [])[1])).join('');
  $('#sopVA').innerHTML = list('A');
  $('#sopVBL').innerHTML = list('B');
  const res = steps.slice(0, done).filter(s => s.act === 'add');
  $('#sopVR').innerHTML = res.length ? res.map(s => sopVRow((s.side === 'A' ? SOP_A : SOP_B)[s.i], s.i, 'sop-in', 'from ' + s.side)).join('') :
    '<div class="sop-empty">' + (done ? 'no rows yet' : 'waiting') + '</div>';
  $('#sopVRC').textContent = 'Result · ' + res.length + (res.length === 1 ? ' row' : ' rows');
  const dups = steps.slice(0, done).filter(s => s.act === 'dup').length, drops = steps.slice(0, done).filter(s => s.act === 'drop').length;
  $('#sopVS').innerHTML = sopCell('Rows read', done + ' of ' + steps.length) + sopCell('Result rows', String(res.length), fin ? 'good' : '') +
    sopCell('Copies removed', String(dups), dups ? 'hot' : '') + sopCell('Filtered out', String(drops));
  const v = fin ? SOP_VV[op] : ['', ''];
  $('#sopVV').className = 'verdict' + (v[0] ? ' ' + v[0] : '');
  $('#sopVV').textContent = v[1];
}
function sopVSetup(op){
  $('#sopVQ').innerHTML = hl(sopVQuery(op));
  const on = SOP_VOPS[op].venn;
  [['#sopVCA', '#sopVTA', on[0]], ['#sopVCB', '#sopVTB', on[1]], ['#sopVCL', '#sopVTL', on[2]]].forEach(x => {
    $(x[0]).setAttribute('class', 'sop-vc' + (x[2] ? ' on' : ''));
    $(x[1]).setAttribute('class', 'sop-vt' + (x[2] ? ' on' : ''));
  });
}
let sopVOp = 'uall', sopVGen = 0;
async function sopVGo(op){
  const g = ++sopVGen, run = sopVRun(op);
  sopVSetup(op);
  sopVPaint(op, run, 0, -1, false);
  for (let n = 0; n < run.steps.length; n++){
    sopVPaint(op, run, n, n, false);
    await wait(560);
    if (g !== sopVGen) return;
    sopVPaint(op, run, n + 1, -1, false);
    const s = run.steps[n];
    if (s.act === 'add') sopFly($('#' + (s.side === 'A' ? 'sopVA' : 'sopVBL') + ' [data-i="' + s.i + '"]'), $('#sopVR').lastElementChild);
    await wait(300);
    if (g !== sopVGen) return;
  }
  sopVPaint(op, run, run.steps.length, -1, true);
}
seg($('#sopVB'), v => { sopVOp = v; sopVGo(v); });
$('#sopVGo').addEventListener('click', () => sopVGo(sopVOp));
sopVSetup(sopVOp);
sopVPaint(sopVOp, sopVRun(sopVOp), sopVRun(sopVOp).steps.length, -1, true);

/* ---------- set operators: spot-the-difference comparer ---------- */
const SOP_OLD = [{id:101, rate:5.49, st:'Current'}, {id:102, rate:6.10, st:'Arrears'}, {id:103, rate:4.95, st:null}, {id:104, rate:5.80, st:'Current'}, {id:105, rate:7.25, st:'Current'}, {id:106, rate:5.15, st:'Paid'}];
const SOP_NEW = [{id:101, rate:5.49, st:'Current'}, {id:102, rate:6.10, st:'Arrears'}, {id:103, rate:4.95, st:null}, {id:104, rate:5.85, st:'Current'}, {id:106, rate:5.15, st:'Paid'}];
const SOP_DC = ['id', 'rate', 'st'];
const sopEqSet = (a, b) => sopKey(a, SOP_DC) === sopKey(b, SOP_DC);
// NOT EXISTS with plain = : NULL = NULL is UNKNOWN, so a row holding a NULL never finds its twin
const sopEqPlain = (a, b) => SOP_DC.every(c => a[c] !== null && b[c] !== null && a[c] === b[c]);
const SOP_DL = {O:SOP_OLD, N:SOP_NEW};
function sopDRun(mode){
  const passes = mode === 'no' ? [['N', 'O']] : mode === 'both' ? [['O', 'N'], ['N', 'O']] : [['O', 'N']];
  const eq = mode === 'ne' ? sopEqPlain : sopEqSet, steps = [], result = [];
  passes.forEach(p => SOP_DL[p[0]].forEach((r, i) => {
    const hit = SOP_DL[p[1]].findIndex(x => eq(r, x));
    steps.push({side:p[0], i, hit, act:hit < 0 ? 'diff' : 'same'});
    if (hit < 0) result.push({side:p[0], i, fa:SOP_DL[p[1]].some(x => sopEqSet(r, x))});
  }));
  return {steps, result, fa:result.filter(x => x.fa).length};
}
const SOP_DQ = {
  on:'SELECT LoanId, Rate, Status FROM #OldResult\nEXCEPT\nSELECT LoanId, Rate, Status FROM #NewResult;',
  no:'SELECT LoanId, Rate, Status FROM #NewResult\nEXCEPT\nSELECT LoanId, Rate, Status FROM #OldResult;',
  both:'SELECT \x27old\x27 AS OnlyIn, d.* FROM (\n    SELECT LoanId, Rate, Status FROM #OldResult\n    EXCEPT\n    SELECT LoanId, Rate, Status FROM #NewResult) AS d\nUNION ALL\nSELECT \x27new\x27, d.* FROM (\n    SELECT LoanId, Rate, Status FROM #NewResult\n    EXCEPT\n    SELECT LoanId, Rate, Status FROM #OldResult) AS d;',
  ne:'SELECT o.LoanId, o.Rate, o.Status\nFROM #OldResult AS o\nWHERE NOT EXISTS (SELECT 1 FROM #NewResult AS n\n                  WHERE n.LoanId = o.LoanId\n                    AND n.Rate   = o.Rate\n                    AND n.Status = o.Status);   -- NULL = NULL is UNKNOWN'
};
const SOP_DV = {
  on:['', '2 rows are in old but not in new: loan 104 with its old rate of 5.80, and loan 105, which the new version lost. Loan 103 found its twin even though its Status is NULL on both sides.'],
  no:['', '1 row is in new but not in old: loan 104 with its new rate of 5.85. A changed row shows up in both directions: its old values one way, its new values the other.'],
  both:['bad', '3 rows differ, so the new version does NOT return the same result. Identical results need both directions to return 0 rows, and equal row counts, because EXCEPT ignores duplicate copies.'],
  ne:['bad', '3 rows, but loan 103 is a false alarm. Its Status is NULL in both versions, and NULL = NULL is UNKNOWN, so NOT EXISTS never finds its twin. EXCEPT treats the two NULLs as equal.']
};
const sopDVal = (r, c) => r[c] === null ? sopNull : c === 'rate' ? r.rate.toFixed(2) : esc(String(r[c]));
const SOP_DH = '<thead><tr><th class="num">LoanId</th><th class="num">Rate</th><th>Status</th></tr></thead>';
function sopDPaint(mode, run, done, cur, fin){
  const st = {O:{}, N:{}};
  for (let n = 0; n < done; n++){ const s = run.steps[n]; st[s.side][s.i] = s.act === 'diff' ? 'sop-diff' : 'sop-same'; }
  if (cur >= 0){
    const s = run.steps[cur];
    st[s.side][s.i] = 'sop-cur';
    if (s.hit >= 0) st[s.side === 'O' ? 'N' : 'O'][s.hit] = 'sop-hit';
  }
  const tbl = side => SOP_DH + '<tbody>' + SOP_DL[side].map((r, i) => '<tr data-i="' + i + '"' + (st[side][i] ? ' class="' + st[side][i] + '"' : '') + '>' +
    '<td class="num">' + r.id + '</td><td class="num">' + sopDVal(r, 'rate') + '</td><td>' + sopDVal(r, 'st') + '</td></tr>').join('') + '</tbody>';
  $('#sopDO').innerHTML = tbl('O');
  $('#sopDN').innerHTML = tbl('N');
  const res = run.steps.slice(0, done).filter(s => s.act === 'diff');
  const fa = s => SOP_DL[s.side === 'O' ? 'N' : 'O'].some(x => sopEqSet(SOP_DL[s.side][s.i], x));
  $('#sopDR').innerHTML = '<thead><tr><th>Only in</th><th class="num">LoanId</th><th class="num">Rate</th><th>Status</th><th>Note</th></tr></thead><tbody>' +
    (res.length ? res.map(s => { const r = SOP_DL[s.side][s.i], f = fa(s);
      return '<tr class="' + (f ? 'sop-fa' : 'sop-diff') + '"><td>' + (s.side === 'O' ? 'old' : 'new') + '</td><td class="num">' + r.id + '</td><td class="num">' + sopDVal(r, 'rate') +
        '</td><td>' + sopDVal(r, 'st') + '</td><td>' + (f ? 'false alarm: NULL = NULL' : SOP_DL[s.side === 'O' ? 'N' : 'O'].some(x => x.id === r.id) ? 'values changed' : 'row missing from ' + (s.side === 'O' ? 'new' : 'old')) + '</td></tr>'; }).join('') :
      '<tr><td colspan="5" class="sop-none">' + (done ? 'no differences yet' : 'waiting') + '</td></tr>') + '</tbody>';
  $('#sopDRC').textContent = 'Rows returned · ' + res.length;
  const nFa = res.filter(fa).length;
  $('#sopDS').innerHTML = sopCell('Old rows', String(SOP_OLD.length)) + sopCell('New rows', String(SOP_NEW.length)) +
    sopCell('Rows returned', String(res.length), fin && res.length ? 'bad' : '') + sopCell('False alarms', String(nFa), nFa ? 'hot' : '');
  const v = fin ? SOP_DV[mode] : ['', ''];
  $('#sopDV').className = 'verdict' + (v[0] ? ' ' + v[0] : '');
  $('#sopDV').textContent = v[1];
}
let sopDMode = 'on', sopDGen = 0;
async function sopDGo(mode){
  const g = ++sopDGen, run = sopDRun(mode);
  $('#sopDQ').innerHTML = hl(SOP_DQ[mode]);
  sopDPaint(mode, run, 0, -1, false);
  for (let n = 0; n < run.steps.length; n++){
    sopDPaint(mode, run, n, n, false);
    await wait(480);
    if (g !== sopDGen) return;
    sopDPaint(mode, run, n + 1, -1, false);
    const s = run.steps[n], rows = $('#sopDR tbody');
    if (s.act === 'diff' && rows) sopFly($('#' + (s.side === 'O' ? 'sopDO' : 'sopDN') + ' tr[data-i="' + s.i + '"]'), rows.lastElementChild);
    await wait(220);
    if (g !== sopDGen) return;
  }
  sopDPaint(mode, run, run.steps.length, -1, true);
}
seg($('#sopDB'), v => { sopDMode = v; sopDGo(v); });
$('#sopDGo').addEventListener('click', () => sopDGo(sopDMode));
$('#sopDQ').innerHTML = hl(SOP_DQ[sopDMode]);
sopDPaint(sopDMode, sopDRun(sopDMode), sopDRun(sopDMode).steps.length, -1, true);


/* ---------- data modelling: normaliser (pure) ---------- */
const DMD_PH = '02 5550 0101', DMD_EM = 'ana@example.com';
// LoanRef, Amount, BrokerName, BrokerPhone, [borrower, role, email]
const DMD_SHEET = [
  ['LN-1001', '250,000', 'Harbour Home Loans', DMD_PH, [['Ana Cruz', 'Primary', DMD_EM], ['Ben Cruz', 'Co-borrower', 'ben@example.com']]],
  ['LN-1002', '180,000', 'Harbour Home Loans', DMD_PH, [['Chloe Ng', 'Primary', 'chloe@example.com']]],
  ['LN-1003', '420,000', 'Summit Brokers', '03 5550 0202', [['Dev Patel', 'Primary', 'dev@example.com'], ['Ana Cruz', 'Co-borrower', DMD_EM]]],
  ['LN-1004', '310,000', 'Harbour Home Loans', DMD_PH, [['Eli Shaw', 'Primary', 'eli@example.com'], ['Fay Shaw', 'Co-borrower', 'fay@example.com'], ['Gus Shaw', 'Guarantor', 'gus@example.com']]],
  ['LN-1005', '95,000', 'Harbour Home Loans', DMD_PH, [['Chloe Ng', 'Primary', 'chloe@example.com']]],
  ['LN-1006', '500,000', 'Harbour Home Loans', DMD_PH, [['Hiro Kim', 'Primary', 'hiro@example.com'], ['Ivan Kim', 'Co-borrower', 'ivan@example.com']]]
];
function dmdUniq(rows){
  const seen = {};
  return rows.filter(r => { const k = r.join('|'); if (seen[k]) return false; seen[k] = true; return true; });
}
function dmdBuild(){
  const tb = (name, cols, keys, rows) => ({name, cols, keys, rows});
  const flat = [];
  DMD_SHEET.forEach(l => l[4].forEach(b => flat.push([l[0], l[1], l[2], l[3], b[0], b[2], b[1]])));
  const s0 = [tb('LoanSheet', ['LoanRef', 'Amount', 'BrokerName', 'BrokerPhone', 'Borrowers', 'Emails'], [],
    DMD_SHEET.map(l => [l[0], l[1], l[2], l[3], l[4].map(b => b[0] + ' (' + b[1] + ')').join(', '), l[4].map(b => b[2]).join(', ')]))];
  const s1 = [tb('LoanSheet', ['LoanRef', 'Amount', 'BrokerName', 'BrokerPhone', 'Borrower', 'Email', 'Role'], ['LoanRef', 'Borrower'], flat)];
  const loan = dmdUniq(flat.map(r => [r[0], r[1], r[2], r[3]]));
  const bor = tb('Borrower', ['Borrower', 'Email'], ['Borrower'], dmdUniq(flat.map(r => [r[4], r[5]])));
  const lb = tb('LoanBorrower', ['LoanRef', 'Borrower', 'Role'], ['LoanRef', 'Borrower'], flat.map(r => [r[0], r[4], r[6]]));
  const s2 = [tb('Loan', ['LoanRef', 'Amount', 'BrokerName', 'BrokerPhone'], ['LoanRef'], loan), bor, lb];
  const s3 = [tb('Broker', ['BrokerName', 'BrokerPhone'], ['BrokerName'], dmdUniq(loan.map(r => [r[2], r[3]]))),
    tb('Loan', ['LoanRef', 'Amount', 'BrokerName'], ['LoanRef'], loan.map(r => [r[0], r[1], r[2]])), bor, lb];
  return [s0, s1, s2, s3];
}
const DMD_S = dmdBuild();
function dmdStats(step){
  const ts = DMD_S[step];
  const cnt = v => ts.reduce((n, t) => n + t.rows.reduce((m, r) => m + r.filter(c => String(c).indexOf(v) >= 0).length, 0), 0);
  return {tables:ts.length, rows:ts.reduce((n, t) => n + t.rows.length, 0), phone:cnt(DMD_PH), email:cnt(DMD_EM)};
}
// columns that move out at each step, marked on the previous step's tables
const DMD_GO = {1:{LoanSheet:['Borrowers', 'Emails']}, 2:{LoanSheet:['Amount', 'BrokerName', 'BrokerPhone', 'Email']}, 3:{Loan:['BrokerPhone']}};
const DMD_FIND = {
  1:'Looking for cells that hold more than one value… Borrowers and Emails are lists.',
  2:'The key is now LoanRef + Borrower. Looking for facts that need only half of it… Amount, BrokerName and BrokerPhone need only LoanRef; Email needs only Borrower.',
  3:'Looking for facts about another non-key column… BrokerPhone is a fact about BrokerName, not about the loan.'};
function dmdMsg(step){
  const c = dmdStats(step), p = step ? dmdStats(step - 1) : null;
  const ph = p ? 'Harbour’s phone: ' + p.phone + ' → ' + c.phone + (c.phone === 1 ? ' place. ' : ' places. ') : '';
  if (step === 0) return {t:'The spreadsheet', m:'One wide sheet with ' + c.rows + ' rows. Borrowers and emails are crammed into lists, and Harbour’s phone number is typed on all ' + c.phone + ' of its loans. Change the number and you must find all ' + c.phone + '.'};
  if (step === 1) return {t:'Step 1 · 1NF · one value per cell', m:'The lists are split, so each loan-and-borrower pair gets its own row (' + c.rows + ' rows) and the role gets its own column. ' + ph + 'Worse! Each loan row was copied once per borrower. 1NF fixes lists, not repeats.'};
  if (step === 2) return {t:'Step 2 · 2NF · facts about the whole key', m:'Loan facts moved to Loan (one row per loan) and the email moved to Borrower (one row per person). LoanBorrower keeps just the pair and its Role. ' + ph + 'Ana’s email: ' + p.email + ' → ' + c.email + '.'};
  return {t:'Step 3 · 3NF · nothing but the key', m:'The phone is a fact about the broker, so it moved to Broker, and Loan keeps only BrokerName to point at it. ' + ph + 'One fact, one place: a new number is one UPDATE of one row.'};
}

/* ---------- data modelling: normaliser UI ---------- */
function dmdTable(t, go, fresh){
  const mv = go[t.name] || [];
  const head = t.cols.map(c => {
    const cls = (t.keys.indexOf(c) >= 0 ? 'dmd-k' : '') + (mv.indexOf(c) >= 0 ? ' dmd-go' : '');
    return '<th' + (cls.trim() ? ' class="' + cls.trim() + '"' : '') + '>' + esc(c) + (t.keys.indexOf(c) >= 0 ? ' <b class="dmd-kx">key</b>' : '') + '</th>';
  }).join('');
  const body = t.rows.map(r => '<tr>' + r.map((v, i) => {
    const s = String(v), cls = [mv.indexOf(t.cols[i]) >= 0 ? 'dmd-go' : '', s.indexOf(DMD_PH) >= 0 ? 'dmd-ph' : '', s.indexOf(DMD_EM) >= 0 ? 'dmd-em' : ''].filter(Boolean).join(' ');
    return '<td' + (cls ? ' class="' + cls + '"' : '') + '>' + esc(s) + '</td>';
  }).join('') + '</tr>').join('');
  return '<div class="dmd-tb' + (fresh ? ' dmd-new' : '') + '"><div class="dmd-tbh"><b>' + esc(t.name) + '</b><span>' + t.rows.length + ' rows</span></div>' +
    '<div class="tbl-wrap"><table class="grid dmd-g"><thead><tr>' + head + '</tr></thead><tbody>' + body + '</tbody></table></div></div>';
}
const dmdCell = (k, v, c) => '<div><div class="k">' + k + '</div><div class="v"' + (c ? ' style="color:var(--' + c + ')"' : '') + '>' + v + '</div></div>';
function dmdNStats(st, phone){
  const ph = phone === undefined ? st.phone : phone;
  $('#dmdNS').innerHTML = dmdCell('Tables', String(st.tables)) + dmdCell('Rows in total', String(st.rows)) +
    dmdCell('Harbour phone stored', ph + (ph === 1 ? ' place' : ' places'), ph === 1 ? 'good' : 'hot') +
    dmdCell('Ana’s email stored', st.email + (st.email === 1 ? ' place' : ' places'), st.email === 1 ? 'good' : 'hot');
}
function dmdNPaint(step, go, fresh){
  $('#dmdNT').innerHTML = DMD_S[step].map(t => dmdTable(t, go || {}, fresh)).join('');
  dmdNStats(dmdStats(step));
  const m = dmdMsg(step);
  $('#dmdNM').innerHTML = '<b>' + esc(m.t) + '</b>' + esc(m.m);
}
function dmdNPress(step){ $$('button[data-s]', $('#dmdNB')).forEach(b => b.setAttribute('aria-pressed', Number(b.dataset.s) === step ? 'true' : 'false')); }
let dmdNCur = 0, dmdNGen = 0;
async function dmdNGo(target){
  const g = ++dmdNGen;
  const from = target > dmdNCur ? dmdNCur : target - 1;
  dmdNPress(target);
  for (let s = from + 1; s <= target; s++){
    // 1: mark the columns that are about to move
    dmdNPaint(s - 1, DMD_GO[s], false);
    $('#dmdNM').innerHTML = '<b>Step ' + s + ' · working…</b>' + esc(DMD_FIND[s]);
    await wait(1300);
    if (g !== dmdNGen) return;
    // 2: the new tables appear one by one
    $('#dmdNT').innerHTML = '';
    for (const t of DMD_S[s]){
      $('#dmdNT').insertAdjacentHTML('beforeend', dmdTable(t, {}, true));
      await wait(380);
      if (g !== dmdNGen) return;
    }
    // 3: count the phone copies down (or up) to the new number
    const a = dmdStats(s - 1).phone, b = dmdStats(s), d = b.phone > a ? 1 : -1;
    for (let v = a; v !== b.phone; v += d){
      dmdNStats(b, v);
      await wait(110);
      if (g !== dmdNGen) return;
    }
    dmdNCur = s;
    dmdNPaint(s, null, false);
    if (s < target){ await wait(700); if (g !== dmdNGen) return; }
  }
}
$$('button[data-s]', $('#dmdNB')).forEach(b => b.addEventListener('click', () => dmdNGo(Number(b.dataset.s))));
$('#dmdNR').addEventListener('click', () => { dmdNGen++; dmdNCur = 0; dmdNPress(0); dmdNPaint(0, null, false); });
dmdNPaint(0, null, false);

/* ---------- data modelling: key picker (pure) ---------- */
const DMD_G = ['IDENTITY', 'SEQUENCE', 'NEWSEQUENTIALID()', 'NEWID()'];
// per scenario: best = index into DMD_G; r = [rating, reason] per generator (best / ok / no)
const DMD_K = [
  {q:'Ordinary table on one server', best:0,
    r:[['best', 'Narrow, ever-increasing and zero extra code. The default choice for most tables.'],
       ['ok', 'Works, but needs a separate object and a DEFAULT for no gain here.'],
       ['ok', 'Mostly increasing, but 16 bytes copied into every index instead of 4.'],
       ['no', 'Random: inserts land mid-table and split full pages.']],
    v:'A plain INT (or BIGINT) IDENTITY: small, always appends at the end, and needs nothing else.',
    code:["CREATE TABLE dbo.Broker (", "    BrokerId   INT IDENTITY(1,1) CONSTRAINT PK_Broker PRIMARY KEY,", "    LicenceNo  VARCHAR(20)   NOT NULL CONSTRAINT UQ_Broker_LicenceNo UNIQUE,  -- natural key", "    BrokerName NVARCHAR(100) NOT NULL", ");"]},
  {q:'Numbers shown to customers', best:1,
    r:[['ok', 'Fine as the hidden primary key, but printing it ties customers to an internal number you can never renumber.'],
       ['best', 'A separate LoanNo column filled from a sequence, starting at a nice number, with a UNIQUE constraint. IDENTITY stays the PK.'],
       ['no', '36 characters nobody can read out over the phone, and guessable.'],
       ['no', '36 random characters nobody can read out over the phone.']],
    v:'A SEQUENCE for a separate customer number, starting at 100000, with a UNIQUE constraint. Gaps can still happen; if the law needs gap-free numbers, use a counter updated in the same transaction.',
    code:["CREATE SEQUENCE dbo.LoanNoSeq AS INT START WITH 100000 INCREMENT BY 1;", "", "CREATE TABLE dbo.Loan (", "    LoanId INT IDENTITY(1,1) CONSTRAINT PK_Loan PRIMARY KEY,          -- internal", "    LoanNo INT NOT NULL CONSTRAINT DF_Loan_LoanNo DEFAULT (NEXT VALUE FOR dbo.LoanNoSeq)", "                        CONSTRAINT UQ_Loan_LoanNo UNIQUE,              -- printed on letters", "    Amount DECIMAL(19,4) NOT NULL", ");"]},
  {q:'Rows created on many servers, then merged', best:2,
    r:[['no', 'Every server starts at 1, so two servers both make a loan 7 and they collide when merged.'],
       ['no', 'A sequence lives in one database, so separate servers hand out the same numbers too.'],
       ['best', 'Unique across computers, and increasing on each server, so far fewer page splits than NEWID. Only usable as a column DEFAULT.'],
       ['ok', 'Unique everywhere, and the app can make it before the row exists. Random, so avoid it as the clustered key.']],
    v:'A UNIQUEIDENTIFIER key with DEFAULT NEWSEQUENTIALID() on each server: no collisions when merged, and mostly in order. (An IDENTITY plus a ServerId column in the key also works.)',
    code:["CREATE TABLE dbo.Application (", "    ApplicationId UNIQUEIDENTIFIER NOT NULL", "        CONSTRAINT DF_Application_Id DEFAULT (NEWSEQUENTIALID())", "        CONSTRAINT PK_Application PRIMARY KEY,", "    LoanRef VARCHAR(20) NOT NULL", ");"]},
  {q:'Need the id before inserting into two tables', best:1,
    r:[['ok', 'You only get the number after the INSERT (OUTPUT or SCOPE_IDENTITY()). Fine for parent-then-child, awkward when you need it first.'],
       ['best', 'NEXT VALUE FOR gives you the number up front, in a variable, to use in as many INSERTs as you like.'],
       ['no', 'Can only be used as a column DEFAULT, so you can’t fetch one before the insert.'],
       ['ok', 'Can be made up front, even in the app, but random keys split pages if clustered.']],
    v:'A SEQUENCE: get the number with NEXT VALUE FOR, then use it in both INSERTs inside one transaction.',
    code:["DECLARE @LoanId INT;", "SET @LoanId = NEXT VALUE FOR dbo.LoanIdSeq;", "", "BEGIN TRAN;", "    INSERT dbo.Loan (LoanId, Amount) VALUES (@LoanId, @Amount);", "    INSERT dbo.LoanBorrower (LoanId, BorrowerId, Role)", "    VALUES (@LoanId, @BorrowerId, 'Primary');", "COMMIT;"]},
  {q:'High insert rate, clustered key', best:0,
    r:[['best', 'Ever-increasing and narrow: every insert appends to the last page. BIGINT if it may pass 2.1 billion.'],
       ['ok', 'Also ever-increasing and fast with CACHE. Use it when you need its extra features.'],
       ['ok', 'Increasing per server, but 16 bytes in every index, and can restart lower after a Windows restart.'],
       ['no', 'Random inserts split pages all over the index: more writes, more log, half-empty pages.']],
    v:'A BIGINT IDENTITY. If many sessions queue for the last page, SQL Server 2019+ offers OPTIMIZE_FOR_SEQUENTIAL_KEY on the index.',
    code:["CREATE TABLE dbo.Payment (", "    PaymentId BIGINT IDENTITY(1,1) NOT NULL,", "    LoanId    INT           NOT NULL,", "    Amount    DECIMAL(19,4) NOT NULL,", "    CONSTRAINT PK_Payment PRIMARY KEY CLUSTERED (PaymentId)", "        WITH (OPTIMIZE_FOR_SEQUENTIAL_KEY = ON)   -- 2019+, only if last-page waits show up", ");"]},
  {q:'Id in a web link that must not be guessable', best:3,
    r:[['no', 'Change /loan/1041 to /loan/1042 and you are asking for the next customer’s loan.'],
       ['no', 'Same problem: the next number is obvious.'],
       ['no', 'Microsoft warns the next value can be guessed. Not for anything privacy-related.'],
       ['best', 'Random, so the next one can’t be worked out. Keep it in its own UNIQUE column, not as the clustered key.']],
    v:'A NEWID() column just for links, with a UNIQUE nonclustered index; the IDENTITY stays the clustered PK. Still check permissions on every request: hard to guess is not the same as allowed.',
    code:["CREATE TABLE dbo.Loan (", "    LoanId   INT IDENTITY(1,1) CONSTRAINT PK_Loan PRIMARY KEY CLUSTERED,", "    PublicId UNIQUEIDENTIFIER NOT NULL CONSTRAINT DF_Loan_PublicId DEFAULT (NEWID())", "             CONSTRAINT UQ_Loan_PublicId UNIQUE NONCLUSTERED,   -- used in URLs", "    Amount   DECIMAL(19,4) NOT NULL", ");"]},
  {q:'One number series shared by several tables', best:1,
    r:[['no', 'Each table has its own counter, so Payment 5 and Fee 5 both exist.'],
       ['best', 'One sequence, used as the DEFAULT in both tables: each number is handed out once across all of them.'],
       ['ok', 'Unique across tables too, but not a readable, ordered transaction number.'],
       ['ok', 'Unique across tables too, but random and unreadable.']],
    v:'One SEQUENCE, used as the DEFAULT in every table that shares the series. Numbers repeat only if someone types one in by hand or restarts the sequence.',
    code:["CREATE SEQUENCE dbo.TxnNoSeq AS BIGINT START WITH 1 INCREMENT BY 1;", "", "CREATE TABLE dbo.Payment (", "    TxnNo BIGINT NOT NULL CONSTRAINT DF_Payment_TxnNo DEFAULT (NEXT VALUE FOR dbo.TxnNoSeq)", "          CONSTRAINT PK_Payment PRIMARY KEY,", "    Amount DECIMAL(19,4) NOT NULL", ");", "CREATE TABLE dbo.Fee (", "    TxnNo BIGINT NOT NULL CONSTRAINT DF_Fee_TxnNo DEFAULT (NEXT VALUE FOR dbo.TxnNoSeq)", "          CONSTRAINT PK_Fee PRIMARY KEY,", "    Amount DECIMAL(19,4) NOT NULL", ");"]}
];
const DMD_RT = {best:['Best fit', 'good', 'dmd-best'], ok:['Works', '', 'dmd-ok'], no:['Avoid', 'bad', 'dmd-no']};

/* ---------- data modelling: key picker UI ---------- */
function dmdKCards(k, shown, done){
  const sc = DMD_K[k];
  return DMD_G.map((g, i) => {
    const on = i < shown, r = sc.r[i], rt = DMD_RT[r[0]];
    const cls = !on ? 'dmd-wait' : rt[2] + (done && i === sc.best ? ' dmd-win' : '');
    return '<div class="dmd-kc ' + cls + '"><div class="dmd-kh"><b>' + esc(g) + '</b><span class="pill' + (on ? (rt[1] ? ' ' + rt[1] : '') : ' mute') + '">' + esc(on ? rt[0] : 'checking…') + '</span></div>' +
      '<p>' + (on ? esc(r[1]) : '') + '</p></div>';
  }).join('');
}
function dmdKPaint(k, shown, done){
  const sc = DMD_K[k];
  $('#dmdKL').innerHTML = dmdKCards(k, shown, done);
  $('#dmdKV').className = 'verdict' + (done ? ' good' : '');
  $('#dmdKV').textContent = done ? 'Use ' + DMD_G[sc.best] + '. ' + sc.v : '';
  $('#dmdKQ').innerHTML = done ? hl(sc.code.join('\n')) : hl('-- pick a scenario and press Recommend');
}
let dmdKGen = 0;
async function dmdKRun(){
  const g = ++dmdKGen, k = Number($('#dmdKS').value);
  for (let i = 0; i <= DMD_G.length; i++){
    dmdKPaint(k, i, false);
    await wait(i ? 420 : 250);
    if (g !== dmdKGen) return;
  }
  dmdKPaint(k, DMD_G.length, true);
}
$('#dmdKS').addEventListener('change', () => { dmdKGen++; dmdKRun(); });
$('#dmdKGo').addEventListener('click', dmdKRun);
dmdKPaint(0, DMD_G.length, true);


/* ---------- change history: temporal time machine (pure model) ---------- */
// time unit = minutes since 2026-01-01 00:00 UTC; the slider runs to 2026-05-01 00:00
const CHG_MAX = 172800, CHG_END = Infinity, CHG_ENDTXT = '9999-12-31 23:59:59.9999999';
const chgMin = s => (Date.UTC(+s.slice(0, 4), +s.slice(5, 7) - 1, +s.slice(8, 10), +s.slice(11, 13), +s.slice(14, 16)) - Date.UTC(2026, 0, 1)) / 60000;
const chgP2 = n => String(n).padStart(2, '0');
function chgTxt(m){
  if (m === CHG_END) return CHG_ENDTXT;
  const d = new Date(Date.UTC(2026, 0, 1) + m * 60000);
  return d.getUTCFullYear() + '-' + chgP2(d.getUTCMonth() + 1) + '-' + chgP2(d.getUTCDate()) + ' ' + chgP2(d.getUTCHours()) + ':' + chgP2(d.getUTCMinutes()) + ':00';
}
const CHG_V = [
  {at:'2026-01-05 09:00', rate:6.49, bal:250000, by:'maria', what:'loan created'},
  {at:'2026-02-01 02:00', rate:6.49, bal:248650, by:'svc_payments', what:'February payment'},
  {at:'2026-03-01 14:00', rate:6.19, bal:248650, by:'tom', what:'rate cut'},
  {at:'2026-03-03 02:00', rate:6.19, bal:247290, by:'svc_payments', what:'March payment'},
  {at:'2026-04-15 10:00', rate:5.99, bal:247290, by:'ana', what:'rate cut'}
].map((v, i) => Object.assign(v, {n:i + 1, from:chgMin(v.at)}));
const CHG_PRESET = {pre:chgMin('2026-01-02 00:00'), b1:chgMin('2026-03-01 13:59'), b0:chgMin('2026-03-01 14:00'), late:chgMin('2026-04-20 00:00')};
// the versions that exist after the first n statements (1 = only the INSERT)
function chgVers(n){
  return CHG_V.slice(0, n).map((v, i) => ({n:v.n, rate:v.rate, bal:v.bal, by:v.by, from:v.from, to:i < n - 1 ? CHG_V[i + 1].from : CHG_END, cur:i === n - 1}));
}
// the documented FOR SYSTEM_TIME rules
function chgHit(mode, v, a, b){
  if (mode === 'asof') return v.from <= a && v.to > a;
  if (mode === 'fromto') return v.from < b && v.to > a;
  if (mode === 'between') return v.from <= b && v.to > a;
  if (mode === 'contained') return v.from >= a && v.to <= b;
  return true;
}
const chgQuery = (n, mode, a, b) => chgVers(n).filter(v => chgHit(mode, v, a, b));
const CHG_RULE = {asof:['ValidFrom <= t', 'ValidTo > t'], fromto:['ValidFrom < b', 'ValidTo > a'], between:['ValidFrom <= b', 'ValidTo > a'], contained:['ValidFrom >= a', 'ValidTo <= b']};
function chgCheck(mode, v, a, b){
  if (mode === 'all') return 'ALL: always';
  const r = CHG_RULE[mode];
  const t1 = mode === 'asof' ? v.from <= a : mode === 'fromto' ? v.from < b : mode === 'between' ? v.from <= b : v.from >= a;
  const t2 = mode === 'contained' ? v.to <= b : v.to > a;
  return r[0] + (t1 ? ' ✓' : ' ✗') + ' · ' + r[1] + (t2 ? ' ✓' : ' ✗');
}
function chgSql(mode, a, b){
  const q = "'" + chgTxt(a).replace(' ', 'T') + "'", r = "'" + chgTxt(b).replace(' ', 'T') + "'";
  const fs = {asof:'AS OF ' + q, fromto:'FROM ' + q + ' TO ' + r, between:'BETWEEN ' + q + ' AND ' + r, contained:'CONTAINED IN (' + q + ', ' + r + ')', all:'ALL'}[mode];
  return 'SELECT LoanId, InterestRate, Balance, UpdatedBy, ValidFrom, ValidTo\nFROM   dbo.Loan FOR SYSTEM_TIME ' + fs + '\nWHERE  LoanId = 1042\nORDER BY ValidFrom;';
}
const chgRate = v => v.rate.toFixed(2);
const chgBal = v => v.bal.toFixed(2);
function chgVerdict(n, mode, a, b){
  const hits = chgQuery(n, mode, a, b), vs = chgVers(n), cur = vs[vs.length - 1];
  const names = hits.map(h => 'v' + h.n).join(', ');
  if (mode === 'asof'){
    if (!hits.length) return {c:'', t:'0 rows. At ' + chgTxt(a) + ' loan 1042 didn’t exist yet: its first version starts at ' + chgTxt(CHG_V[0].from) + '.'};
    const h = hits[0];
    let t = 'Returns version ' + h.n + ' (rate ' + chgRate(h) + ', balance ' + chgBal(h) + ', by ' + h.by + '), found in ' + (h.cur ? 'dbo.Loan, the current table.' : 'dbo.LoanHistory.');
    if (h.n > 1 && h.from === a) t += ' t is exactly the moment version ' + h.n + ' started. The old version’s ValidTo equals t, so ValidTo > t is false; the new one’s ValidFrom <= t is true. One moment, one version.';
    else if (h.to !== CHG_END && h.to - a === 1) t += ' One minute later the answer is version ' + (h.n + 1) + ': ValidTo is the first moment a version is no longer valid.';
    if (h.cur && n < CHG_V.length && a >= CHG_V[n].from) t += ' The later UPDATEs haven’t been run yet, so this is still the current row. Run them and the answer changes.';
    return {c:'good', t};
  }
  if (mode === 'all') return {c:'good', t:'ALL returns every version: ' + vs.length + ' row' + (vs.length > 1 ? 's' : '') + ' (1 from dbo.Loan, ' + (vs.length - 1) + ' from dbo.LoanHistory). The times you picked are ignored.'};
  const atB = vs.filter(v => v.from === b && v.from > a)[0];
  if (mode === 'contained'){
    let t = (hits.length ? hits.length + ' version' + (hits.length > 1 ? 's' : '') + ' (' + names + ') started and ended inside the window.' : '0 rows: no version both started and ended inside the window.');
    t += ' The current version (v' + cur.n + ') never qualifies: its ValidTo is 9999-12-31, which is never <= b.';
    return {c:hits.length ? 'good' : '', t};
  }
  let t = hits.length ? hits.length + ' version' + (hits.length > 1 ? 's were' : ' was') + ' alive at some point in the window (' + names + ').' : '0 rows: no version was alive in that window.';
  if (b < a) t = '0 rows: the end of the window is before its start.';
  if (atB && mode === 'fromto') t += ' Version ' + atB.n + ' starts exactly at b, so FROM … TO leaves it out (ValidFrom < b is false). BETWEEN would include it.';
  if (atB && mode === 'between') t += ' Version ' + atB.n + ' starts exactly at b, and BETWEEN includes it (ValidFrom <= b). FROM … TO would leave it out.';
  return {c:hits.length ? 'good' : '', t};
}
function chgUpdSql(n){
  const v = CHG_V[n - 1], at = '   -- at ' + chgTxt(v.from) + ' UTC';
  if (n === 1) return 'INSERT dbo.Loan (LoanId, InterestRate, Balance, UpdatedBy)\nVALUES (1042, 6.49, 250000.00, N\x27maria\x27);' + at;
  const p = CHG_V[n - 2], set = [];
  if (v.rate !== p.rate) set.push('InterestRate = ' + chgRate(v));
  if (v.bal !== p.bal) set.push('Balance = ' + chgBal(v));
  set.push('UpdatedBy = N\x27' + v.by + '\x27');
  return 'UPDATE dbo.Loan                                -- ' + v.what + '\nSET    ' + set.join(', ') + '\nWHERE  LoanId = 1042;' + at;
}

/* ---------- change history: time machine UI ---------- */
let chgN = 1, chgA = chgMin('2026-03-01 09:00'), chgB = chgMin('2026-03-03 02:00'), chgMode = 'asof', chgTGen = 0;
const chgCell = (k, v, c) => '<div><div class="k">' + k + '</div><div class="v"' + (c ? ' style="color:var(--' + c + ')"' : '') + '>' + v + '</div></div>';
const CHG_HEAD = '<thead><tr><th>Ver</th><th class="num">LoanId</th><th class="num">InterestRate</th><th class="num">Balance</th><th>UpdatedBy</th><th>ValidFrom</th><th>ValidTo</th>';
function chgRow(v, cls, chk, flash){
  const f = k => flash && flash.indexOf(k) >= 0 ? ' chg-flash' : '';
  return '<tr class="' + cls + '"><td>v' + v.n + '</td><td class="num">1042</td><td class="num' + f('rate') + '">' + chgRate(v) + '</td><td class="num' + f('bal') + '">' + chgBal(v) + '</td><td class="' + f('by').trim() + '">' + esc(v.by) + '</td><td>' + chgTxt(v.from) + '</td><td class="' + f('to').trim() + '">' + chgTxt(v.to) + '</td>' + (chk !== null ? '<td class="chg-chk">' + esc(chk) + '</td>' : '') + '</tr>';
}
// fx: {leave:true} marks the current row as leaving; {arrive:true} marks the newest history row and changed cells
function chgTPaint(n, fx){
  fx = fx || {};
  const vs = chgVers(n), hits = chgQuery(n, chgMode, chgA, chgB).map(h => h.n);
  const cls = v => (hits.indexOf(v.n) >= 0 ? 'chg-hit' : '') + (fx.leave && v.cur ? ' chg-leave' : '') + (fx.arrive && !v.cur && v.n === n - 1 ? ' chg-arrive' : '');
  const cur = vs[vs.length - 1], his = vs.slice(0, -1);
  let flash = null;
  if (fx.arrive && n > 1){
    const p = vs[n - 2];
    flash = ['by'].concat(cur.rate !== p.rate ? ['rate'] : [], cur.bal !== p.bal ? ['bal'] : []);
  }
  const head = CHG_HEAD + '<th>Rule check</th></tr></thead>';
  $('#chgTCur').innerHTML = head + '<tbody>' + chgRow(cur, cls(cur), chgCheck(chgMode, cur, chgA, chgB), flash) + '</tbody>';
  $('#chgTHis').innerHTML = head + '<tbody>' + (his.length ? his.map(v => chgRow(v, cls(v), chgCheck(chgMode, v, chgA, chgB), fx.arrive && v.n === n - 1 ? ['to'] : null)).join('') :
    '<tr><td colspan="8" class="chg-empty">empty: nothing has changed yet</td></tr>') + '</tbody>';
  const res = vs.filter(v => hits.indexOf(v.n) >= 0);
  $('#chgTR').innerHTML = CHG_HEAD + '</tr></thead><tbody>' + (res.length ? res.map(v => chgRow(v, '', null, null)).join('') : '<tr><td colspan="7" class="chg-empty">(0 rows)</td></tr>') + '</tbody>';
  $('#chgTQ').innerHTML = hl(chgSql(chgMode, chgA, chgB));
  const range = chgMode !== 'asof' && chgMode !== 'all';
  $('#chgTAL').textContent = (range ? 'a = ' : 't = ') + chgTxt(chgA);
  $('#chgTBL').textContent = 'b = ' + chgTxt(chgB);
  $('#chgTBW').hidden = !range;
  // timeline: one bar per version, plus the t marker (or the a..b window)
  const pct = m => (Math.min(m, CHG_MAX) / CHG_MAX * 100).toFixed(3) + '%';
  let tl = vs.map(v => '<div class="chg-seg-v' + (hits.indexOf(v.n) >= 0 ? ' chg-on' : '') + (v.cur ? ' chg-now' : '') + '" style="left:' + pct(v.from) + ';width:calc(' + pct(Math.min(v.to, CHG_MAX)) + ' - ' + pct(v.from) + ')"><span>v' + v.n + ' ' + chgRate(v) + '%</span></div>').join('');
  if (range) tl += '<div class="chg-win" style="left:' + pct(Math.min(chgA, chgB)) + ';width:calc(' + pct(Math.max(chgA, chgB)) + ' - ' + pct(Math.min(chgA, chgB)) + ')"></div><div class="chg-mk chg-mkb" style="left:' + pct(chgB) + '"><b>b</b></div>';
  if (chgMode !== 'all') tl += '<div class="chg-mk" style="left:' + pct(chgA) + '"><b>' + (range ? 'a' : 't') + '</b></div>';
  tl += '<div class="chg-ax">' + [['Jan', 0], ['Feb', 31], ['Mar', 59], ['Apr', 90], ['May', 120]].map(m => '<i style="left:' + pct(m[1] * 1440) + '">' + m[0] + '</i>').join('') + '</div>';
  $('#chgTL').innerHTML = tl;
  $('#chgTStep').textContent = n + ' of ' + CHG_V.length + ' versions';
  const go = $('#chgTGo');
  go.disabled = n >= CHG_V.length && !fx.leave;
  go.textContent = n >= CHG_V.length && !fx.leave ? 'All changes done' : 'Run next UPDATE';
  $('#chgTS').innerHTML = chgCell('Versions kept', String(n)) + chgCell('In history', String(n - 1)) + chgCell('Rows returned', String(res.length), res.length ? 'good' : '') +
    chgCell('Returned', res.length ? res.map(v => 'v' + v.n).join(', ') : '-');
  const vd = chgVerdict(n, chgMode, chgA, chgB);
  $('#chgTV').className = 'verdict ' + vd.c;
  $('#chgTV').textContent = vd.t;
}
function chgTIdle(){ chgTGen++; $('#chgTU').innerHTML = hl(chgUpdSql(chgN)); chgTPaint(chgN); }
$('#chgTGo').addEventListener('click', async () => {
  if (chgN >= CHG_V.length) return;
  const g = ++chgTGen, n = chgN;
  chgN = n + 1;
  $('#chgTU').innerHTML = hl(chgUpdSql(n + 1));
  chgTPaint(n, {leave:true});
  await wait(700);
  if (g !== chgTGen) return;
  chgTPaint(n + 1, {arrive:true});
  await wait(1200);
  if (g !== chgTGen) return;
  chgTPaint(n + 1);
});
$('#chgTReset').addEventListener('click', () => { chgN = 1; chgTIdle(); });
seg($('#chgTM'), v => { chgMode = v; chgTIdle(); });
seg($('#chgTP'), v => {
  chgA = CHG_PRESET[v];
  if (chgB < chgA) chgB = chgA;
  $('#chgTA').value = String(chgA); $('#chgTB').value = String(chgB);
  chgTIdle();
});
const chgTUnpress = () => $$('button[data-v]', $('#chgTP')).forEach(x => x.setAttribute('aria-pressed', 'false'));
$('#chgTA').addEventListener('input', e => {
  chgA = +e.target.value;
  if (chgB < chgA){ chgB = chgA; $('#chgTB').value = String(chgB); }
  chgTUnpress(); chgTIdle();
});
$('#chgTB').addEventListener('input', e => {
  chgB = +e.target.value;
  if (chgB < chgA){ chgB = chgA; e.target.value = String(chgB); }
  chgTIdle();
});
$('#chgTA').value = String(chgA); $('#chgTB').value = String(chgB);
chgTIdle();

/* ---------- change history: which tool? (pure data) ---------- */
const CHG_TOOLS = [
  {id:'cols', name:'Audit columns', ver:'any version'},
  {id:'trg', name:'Trigger + audit table', ver:'any version'},
  {id:'tmp', name:'Temporal table', ver:'2016+'},
  {id:'cdc', name:'Change Data Capture', ver:'Standard: 2016 SP1+'},
  {id:'ct', name:'Change Tracking', ver:'every edition'},
  {id:'aud', name:'SQL Server Audit', ver:'see Security'},
  {id:'led', name:'Ledger table', ver:'2022+'}
];
// b = best fit, c = can, but..., n = can't
const CHG_Q = {
  rate:{best:'tmp', r:{
    cols:['n', 'Only the latest value is on the row. The 1 March rate was overwritten long ago.'],
    trg:['c', 'Yes, if the trigger logged the rate. You rebuild the answer from old/new pairs.'],
    tmp:['b', 'FOR SYSTEM_TIME AS OF returns the whole row exactly as it was. No code needed.'],
    cdc:['c', 'Only if 1 March is still inside the retention window (3 days by default).'],
    ct:['n', 'Keeps keys and version numbers, never old values.'],
    aud:['n', 'Records statements, not the row values before and after.'],
    led:['c', 'An updatable ledger keeps old versions, but it is built for proof, not date queries.']},
    v:'Temporal table. One query, FOR SYSTEM_TIME AS OF the moment you need (in UTC), gives the loan exactly as it was.'},
  who:{best:'trg', r:{
    cols:['c', 'UpdatedBy shows only the last person. If anyone changed the loan since, that name is gone.'],
    trg:['b', 'Logs old rate, new rate, the login and the app user (SESSION_CONTEXT), in the same transaction.'],
    tmp:['c', 'Only if you add an UpdatedBy column that every update fills in.'],
    cdc:['n', 'Change tables hold values, never who made the change.'],
    ct:['n', 'Knows a key changed, not what or who.'],
    aud:['c', 'Shows the login and the UPDATE statement, but not the old value, and the app login is shared.'],
    led:['c', 'Records the database user per transaction, usually the shared app login.']},
    v:'Trigger + audit table. It writes the person together with the old and new values, inside the same transaction, and the app does not have to put the name in every UPDATE. A temporal table with an UpdatedBy column is a close second.'},
  last:{best:'cols', r:{
    cols:['b', 'UpdatedAt and UpdatedBy sit on the row itself: one cheap read.'],
    trg:['c', 'Works: take the newest audit row for the loan. More machinery than you need.'],
    tmp:['c', 'ValidFrom of the current row is the time; the person needs an UpdatedBy column.'],
    cdc:['n', 'Has no “who”, and forgets changes after the retention period.'],
    ct:['n', 'Keeps a version number, not a time or a person.'],
    aud:['c', 'Has time and login for audited statements, but you search log files, and the app login is shared.'],
    led:['c', 'Has the transaction time and database user, but only through joins to the ledger views.']},
    v:'Audit columns. When you only ever need the latest change, four columns on the row answer it for almost no cost.'},
  undo:{best:'tmp', r:{
    cols:['n', 'Only the new values are on the row. The old ones are gone.'],
    trg:['c', 'Yes, if the trigger saved every column you need to put back.'],
    tmp:['b', 'Read the rows AS OF just before the bad UPDATE and write those values back.'],
    cdc:['c', 'The before values are in the change table, if it is still inside the retention window.'],
    ct:['n', 'Knows which keys changed, not what they were before.'],
    aud:['n', 'Shows the bad statement and who ran it, not the old values.'],
    led:['c', 'Keeps old versions, but the undo is a new change, and it is recorded as one.']},
    v:'Temporal table. Join the table to itself FOR SYSTEM_TIME AS OF one minute before the mistake and update the current rows from it. With no history tool, restore a backup to a separate database at that time and copy the values back.'},
  dw:{best:'cdc', r:{
    cols:['c', 'WHERE UpdatedAt > last run finds updates, but never sees deleted rows.'],
    trg:['c', 'Works, but every write pays for it inside its transaction, and you build the queue yourself.'],
    tmp:['c', 'Possible by comparing versions between two loads, but awkward, and deletes are harder to spot.'],
    cdc:['b', 'Reads the log after commit, so writes don’t wait. Gives inserts, deletes and before/after updates by LSN range.'],
    ct:['c', 'Gives changed keys and I/U/D; you then read today’s values. No in-between versions.'],
    aud:['n', 'Records statements, not rows to load.'],
    led:['n', 'Built to prove integrity, not to feed other systems.']},
    v:'Change Data Capture. It is built for ETL: the Agent capture job reads the log in the background, and each night you ask for everything between two LSNs.'},
  sync:{best:'ct', r:{
    cols:['c', 'UpdatedAt > last sync misses deletes and rows committed late with an earlier time.'],
    trg:['c', 'Possible, but you build your own version numbers and cleanup.'],
    tmp:['c', 'Possible, but heavy: it keeps every old row the app never needs.'],
    cdc:['c', 'Works, but Agent jobs and full before/after rows are more than a sync needs.'],
    ct:['b', 'Made for this: keys and I/U/D since the version the app sends, plus a minimum valid version check.'],
    aud:['n', 'Records statements, not which rows changed.'],
    led:['n', 'Not built for syncing.']},
    v:'Change Tracking. The app sends its last version number, gets back the keys that changed (each once, however many times it changed) and re-downloads just those rows.'},
  proof:{best:'led', r:{
    cols:['n', 'Anyone who can update the row can also set UpdatedBy to anything.'],
    trg:['n', 'A sysadmin can disable the trigger or edit the audit table, and nothing shows it.'],
    tmp:['n', 'Switch SYSTEM_VERSIONING off and the history table can be edited.'],
    cdc:['n', 'Change tables can be edited and are cleaned up after a few days.'],
    ct:['n', 'Keeps no values at all.'],
    aud:['c', 'Shows who ran which audited statement, but doesn’t prove the data itself is intact.'],
    led:['b', 'Every change is hashed into a chain; checking against a digest kept outside the server proves nothing was altered.']},
    v:'Ledger table (SQL Server 2022+). It can’t stop a sysadmin editing data, but the hashes no longer match, so tampering is detectable and provable.'},
  read:{best:'aud', r:{
    cols:['n', 'A read changes nothing, so nothing is written.'],
    trg:['n', 'There is no such thing as a SELECT trigger.'],
    tmp:['n', 'Keeps versions on writes only.'],
    cdc:['n', 'Reads are not in the transaction log.'],
    ct:['n', 'Tracks writes only.'],
    aud:['b', 'A database audit specification for SELECT on dbo.Borrower records each read, with login and statement.'],
    led:['n', 'Only writes are hashed.']},
    v:'SQL Server Audit. It is the only tool here that sees reads. Pair it with SESSION_CONTEXT or app logs if you need the person behind a shared app login.'}
};
const CHG_RATE = {b:['Best fit', 'good', 'chg-b'], c:['Can, but…', 'hot', 'chg-c'], n:['Can’t', 'mute', 'chg-n']};

/* ---------- change history: which tool? UI ---------- */
let chgPGen = 0;
function chgPPaint(q, shown, look){
  const d = CHG_Q[q];
  $('#chgPC').innerHTML = CHG_TOOLS.map((t, i) => {
    const on = i < shown, r = d.r[t.id], st = CHG_RATE[r[0]];
    return '<div class="chg-card' + (on ? ' ' + st[2] : '') + (i === look ? ' chg-look' : '') + '"><div class="chg-ch"><b>' + esc(t.name) + '</b>' +
      (on ? '<span class="pill ' + st[1] + '">' + esc(st[0]) + '</span>' : '<span class="pill mute">' + (i === look ? 'checking' : '?') + '</span>') + '</div>' +
      '<div class="chg-ver">' + esc(t.ver) + '</div>' + (on ? '<p>' + esc(r[1]) + '</p>' : '') + '</div>';
  }).join('');
  const done = shown >= CHG_TOOLS.length;
  $('#chgPV').className = 'verdict' + (done ? ' good' : '');
  $('#chgPV').textContent = done ? d.v : '';
}
seg($('#chgPQ'), async q => {
  const g = ++chgPGen;
  for (let i = 0; i < CHG_TOOLS.length; i++){
    chgPPaint(q, i, i);
    await wait(160);
    if (g !== chgPGen) return;
  }
  chgPPaint(q, CHG_TOOLS.length, -1);
});
chgPPaint('rate', CHG_TOOLS.length, -1);


/* ---------- soft delete and retention: delete bench (model, pure) ---------- */
const SDL_BOR = [
  {id:1, name:'Ava Chen', email:'ava@example.com'},
  {id:2, name:'Ben Okafor', email:'ben@example.com'},
  {id:3, name:'Mia Ross', email:'mia@example.com'},
  {id:4, name:'Noah Kim', email:'noah@example.com'},
  {id:5, name:'Zoe Park', email:'zoe@example.com'},
  {id:6, name:'Liam Shaw', email:'liam@example.com'}];
const SDL_NOW = '2026-06-01 09:30';
const SDL_EM = 'mia@example.com';
const sdlStart = () => ({live:SDL_BOR.map(r => ({id:r.id, name:r.name, email:r.email, del:null, fresh:false})), arch:[], count:null, truth:null, signup:null});
// archive and purge always use the plain UNIQUE constraint; the filtered index only makes sense with DeletedAt
const sdlUq = (mode, uq) => mode === 'soft' ? uq : 'uq';
// step 1 = delete, 2 = report count, 3 = Mia signs up again; changes st, returns {ok, msg}
function sdlStep(st, mode, uq, k){
  if (k === 1){
    const i = st.live.findIndex(r => r.id === 3);
    if (mode === 'soft'){ st.live[i].del = SDL_NOW; return {ok:true, msg:'(1 row affected) · row 3 is still in the table, now marked deleted'}; }
    const row = st.live.splice(i, 1)[0];
    if (mode === 'arch'){
      st.arch.push({id:row.id, name:row.name, email:row.email, at:SDL_NOW});
      return {ok:true, msg:'(1 row affected) · 1 row out of dbo.Borrower, 1 row into dbo.Borrower_Archive'};
    }
    return {ok:true, msg:'(1 row affected) · row 3 is gone for good'};
  }
  if (k === 2){
    st.count = st.live.length; st.truth = st.live.filter(r => !r.del).length;
    return {ok:st.count === st.truth, msg:'Borrowers = ' + st.count + (st.count === st.truth ? ' (correct)' : ' · but only ' + st.truth + ' are live')};
  }
  const rule = sdlUq(mode, uq);
  const clash = st.live.some(r => r.email === SDL_EM && (rule === 'uq' || !r.del));
  if (clash){
    st.signup = 2627;
    return {ok:false, msg:'Msg 2627: Violation of UNIQUE KEY constraint \x27UQ_Borrower_Email\x27. Cannot insert duplicate key in object \x27dbo.Borrower\x27. The duplicate key value is (mia@example.com).'};
  }
  st.live.push({id:7, name:'Mia Ross', email:SDL_EM, del:null, fresh:true});
  st.signup = 7;
  return {ok:true, msg:'(1 row affected) · new BorrowerId 7 (identity does not go back and reuse 3)'};
}
function sdlRun(mode, uq){ const st = sdlStart(); const res = [1, 2, 3].map(k => sdlStep(st, mode, uq, k)); return {st, res}; }
function sdlVerdict(mode, uq, st){
  if (mode === 'soft' && sdlUq(mode, uq) === 'uq') return {c:'bad', t:'Soft delete kept row 3, so undo would be one UPDATE. But two things broke. The report counted ' + st.count + ' borrowers when only ' + st.truth + ' are live, and Mia could not sign up again: the plain UNIQUE constraint still sees her deleted row. Try the filtered unique index.'};
  if (mode === 'soft') return {c:'', t:'Better. The filtered unique index only checks live rows, so Mia signed up again as borrower 7, and her old row 3 is still there for undo. But the report still says ' + st.count + ' instead of ' + st.truth + ': every query has to skip deleted rows. The next demo shows the fix.'};
  if (mode === 'arch') return {c:'good', t:'Row 3 moved to dbo.Borrower_Archive in one statement. The live table holds only real borrowers, so the report is right (' + st.count + ') and Mia signed up again as borrower 7. Undo means copying the row back from the archive. The archive table has no unique rule on Email, so the same email could be archived twice.'};
  return {c:'', t:'Row 3 is gone for good. The report is right (' + st.count + ') and Mia signed up again as borrower 7. But there is no undo button: getting row 3 back now means restoring a backup to a separate database and copying it across.'};
}

/* ---------- soft delete and retention: delete bench (UI) ---------- */
const SDL_SQL = {
  soft:'UPDATE dbo.Borrower SET DeletedAt = SYSUTCDATETIME(), DeletedBy = @UserId WHERE BorrowerId = 3;',
  arch:'DELETE dbo.Borrower OUTPUT deleted.BorrowerId, deleted.FullName, deleted.Email, SYSUTCDATETIME() INTO dbo.Borrower_Archive (BorrowerId, FullName, Email, ArchivedAt) WHERE BorrowerId = 3;',
  purge:'DELETE dbo.Borrower WHERE BorrowerId = 3;',
  count:'SELECT COUNT(*) AS Borrowers FROM dbo.Borrower;',
  ins:"INSERT dbo.Borrower (FullName, Email) VALUES (N'Mia Ross', 'mia@example.com');",
  uq:'-- rule: ALTER TABLE dbo.Borrower ADD CONSTRAINT UQ_Borrower_Email UNIQUE (Email);',
  ix:'-- rule: CREATE UNIQUE INDEX UX_Borrower_Email ON dbo.Borrower (Email) WHERE DeletedAt IS NULL;'};
const sdlCell = (k, v, c) => '<div><div class="k">' + k + '</div><div class="v"' + (c ? ' style="color:var(--' + c + ')"' : '') + '>' + v + '</div></div>';
// v = {st, done:{1:res,...}, cur:k|0, hit:bool, out:bool, fin:bool}
function sdlBPaint(mode, uq, v){
  const st = v.st, soft = mode === 'soft';
  const steps = [[1, SDL_SQL[mode]], [2, SDL_SQL.count], [3, SDL_SQL.ins]];
  $('#sdlBL').innerHTML = '<div class="stmt skip sdl-rule"><span class="src">' + hl(SDL_SQL[sdlUq(mode, uq)]) + '</span><span class="pill mute">setup</span></div>' +
    steps.map(s => {
      const r = v.done[s[0]], run = v.cur === s[0];
      const cls = run ? 'run' : r ? (r.ok ? 'ok' : 'err') : '';
      const pill = run ? '<span class="pill">running</span>' : r ? (r.ok ? '<span class="pill good">done</span>' : (s[0] === 3 ? '<span class="pill bad">error</span>' : '<span class="pill bad">wrong</span>')) : '<span class="pill mute">step ' + s[0] + '</span>';
      return '<div class="stmt ' + cls + '"><span class="src">' + hl(s[1]) + '</span>' + pill + (r ? '<div class="sdl-res">' + esc(r.msg) + '</div>' : '') + '</div>';
    }).join('');
  let h = '<thead><tr><th class="num">BorrowerId</th><th>FullName</th><th>Email</th>' + (soft ? '<th>DeletedAt</th>' : '') + '</tr></thead><tbody>';
  st.live.forEach(r => {
    const cls = r.id === 3 && v.out ? 'sdl-out' : r.id === 3 && v.hit ? 'sdl-hit' : r.fresh ? 'sdl-new' : r.del ? 'sdl-del' : '';
    h += '<tr' + (cls ? ' class="' + cls + '"' : '') + '><td class="num">' + r.id + '</td><td>' + esc(r.name) + '</td><td>' + esc(r.email) + '</td>' +
      (soft ? '<td class="sdl-dt">' + (r.del ? esc(r.del) : 'NULL') + '</td>' : '') + '</tr>';
  });
  $('#sdlBT').innerHTML = h + '</tbody>';
  if (mode !== 'arch'){
    $('#sdlBA').innerHTML = '<p class="sdl-empty">' + (soft ? 'Not used by this option: the row stays in dbo.Borrower.' : 'Not used by this option: the row is destroyed, not moved.') + '</p>';
  } else {
    $('#sdlBA').innerHTML = '<div class="tbl-wrap"><table class="grid sdl-bt"><thead><tr><th class="num">BorrowerId</th><th>FullName</th><th>Email</th><th>ArchivedAt</th></tr></thead><tbody>' +
      (st.arch.length ? st.arch.map(r => '<tr class="sdl-new"><td class="num">' + r.id + '</td><td>' + esc(r.name) + '</td><td>' + esc(r.email) + '</td><td>' + esc(r.at) + '</td></tr>').join('')
        : '<tr><td colspan="4" class="sdl-none">(0 rows)</td></tr>') + '</tbody></table></div>';
  }
  const marked = st.live.filter(r => r.del).length;
  const cnt = st.count === null ? '–' : st.count === st.truth ? String(st.count) : st.count + ' (truth ' + st.truth + ')';
  const sign = st.signup === null ? '–' : st.signup === 7 ? '✔ BorrowerId 7' : '✖ error ' + st.signup;
  $('#sdlBS').innerHTML = sdlCell('dbo.Borrower rows', st.live.length + (marked ? ' (' + marked + ' marked)' : '')) +
    sdlCell('Archive rows', mode === 'arch' ? String(st.arch.length) : '–') +
    sdlCell('Report COUNT(*)', cnt, st.count === null ? '' : st.count === st.truth ? 'good' : 'bad') +
    sdlCell('Mia signs up again', sign, st.signup === null ? '' : st.signup === 7 ? 'good' : 'bad');
  const vd = $('#sdlBV');
  if (v.fin){ const x = sdlVerdict(mode, uq, st); vd.className = 'verdict' + (x.c ? ' ' + x.c : ''); vd.textContent = x.t; }
  else { vd.className = 'verdict'; vd.textContent = ''; }
}
let sdlBMode = 'soft', sdlBUq = 'uq', sdlBGen = 0;
function sdlBIdle(){
  sdlBGen++;
  $('#sdlBU').hidden = sdlBMode !== 'soft';
  sdlBPaint(sdlBMode, sdlBUq, {st:sdlStart(), done:{}, cur:0, hit:false, out:false, fin:false});
}
seg($('#sdlBM'), x => { sdlBMode = x; sdlBIdle(); });
seg($('#sdlBU'), x => { sdlBUq = x; sdlBIdle(); });
$('#sdlBReset').addEventListener('click', sdlBIdle);
$('#sdlBGo').addEventListener('click', async () => {
  const g = ++sdlBGen, mode = sdlBMode, uq = sdlBUq, st = sdlStart(), done = {};
  const v = {st, done, cur:1, hit:true, out:false, fin:false};
  const P = () => sdlBPaint(mode, uq, v);
  const W = async ms => { await wait(ms); return g === sdlBGen; };
  P(); if (!await W(800)) return;
  if (mode !== 'soft'){ v.out = true; P(); if (!await W(500)) return; }
  done[1] = sdlStep(st, mode, uq, 1); v.hit = false; v.out = false; v.cur = 0; P();
  if (!await W(700)) return;
  v.cur = 2; P(); if (!await W(700)) return;
  done[2] = sdlStep(st, mode, uq, 2); v.cur = 0; P();
  if (!await W(700)) return;
  v.cur = 3; P(); if (!await W(800)) return;
  done[3] = sdlStep(st, mode, uq, 3); v.cur = 0; v.fin = true; P();
});
sdlBIdle();

/* ---------- soft delete and retention: forgotten filter (model, pure) ---------- */
const SDL_LN = [
  {id:101, who:'Ava Chen', amt:250000, del:null},
  {id:102, who:'Ben Okafor', amt:180000, del:null},
  {id:103, who:'Mia Ross', amt:320000, del:'2026-05-02'},
  {id:104, who:'Mia Ross', amt:320000, del:null},
  {id:105, who:'Noah Kim', amt:150000, del:null},
  {id:106, who:'Zoe Park', amt:410000, del:'2026-05-20'},
  {id:107, who:'Liam Shaw', amt:95000, del:null},
  {id:108, who:'Ava Chen', amt:60000, del:null}];
// src: 'table' | 'view' | 'rls'. The view and the policy hide deleted rows from both reports.
const sdlSees = (src, r) => src === 'table' || !r.del;
// rep 'a' has no WHERE; rep 'b' says WHERE DeletedAt IS NULL
const sdlCounts = (src, rep, r) => sdlSees(src, r) && (rep === 'a' || !r.del);
function sdlRep(src, rep, upTo){
  const rows = SDL_LN.filter((r, i) => (upTo === undefined || i <= upTo) && sdlCounts(src, rep, r));
  return {n:rows.length, sum:rows.reduce((s, r) => s + r.amt, 0)};
}
const sdlMoney = n => '$' + fmt(n);
function sdlFVerdict(src){
  const a = sdlRep(src, 'a'), b = sdlRep(src, 'b'), gap = a.sum - b.sum;
  if (src === 'table') return {c:'bad', t:'Same table, same moment, two answers. Report A counted ' + a.n + ' loans worth ' + sdlMoney(a.sum) + '; Report B counted ' + b.n + ' worth ' + sdlMoney(b.sum) + '. The ' + sdlMoney(gap) + ' gap is loan 103 (keyed in twice) and loan 106 (wrong borrower), which were soft-deleted. No error, no warning: Report A is simply wrong.'};
  if (src === 'view') return {c:'good', t:'Both reports read dbo.LoanActive, which has WHERE DeletedAt IS NULL built in. Report A still has no filter of its own and is right anyway: ' + a.n + ' loans, ' + sdlMoney(a.sum) + '. The rule is written once, in the view, not in every query.'};
  return {c:'good', t:'The queries did not change at all: both still say FROM dbo.Loan. The security policy adds the filter for every user, so Report A is right too: ' + a.n + ' loans, ' + sdlMoney(a.sum) + '. Only members of the exempt role (the undo and purge jobs) still see the 2 deleted rows.'};
}

/* ---------- soft delete and retention: forgotten filter (UI) ---------- */
const SDL_FQ = {
  table:['SELECT COUNT(*) AS Loans, SUM(Amount) AS Book\nFROM   dbo.Loan;', 'SELECT COUNT(*) AS Loans, SUM(Amount) AS Book\nFROM   dbo.Loan\nWHERE  DeletedAt IS NULL;'],
  view:['SELECT COUNT(*) AS Loans, SUM(Amount) AS Book\nFROM   dbo.LoanActive;', 'SELECT COUNT(*) AS Loans, SUM(Amount) AS Book\nFROM   dbo.LoanActive;   -- filter lives in the view'],
  rls:['SELECT COUNT(*) AS Loans, SUM(Amount) AS Book\nFROM   dbo.Loan;   -- policy adds the filter', 'SELECT COUNT(*) AS Loans, SUM(Amount) AS Book\nFROM   dbo.Loan\nWHERE  DeletedAt IS NULL;']};
// cur = row index being read (-1 none), last = last row index already read (-1 none), fin = finished
function sdlFPaint(src, cur, last, fin){
  const mark = (rep, r, i) => i > last ? '' : sdlCounts(src, rep, r) ? '<span class="sdl-yes">✔ counted</span>' : sdlSees(src, r) ? '<span class="sdl-no">skipped by WHERE</span>' : '<span class="sdl-no">hidden</span>';
  $('#sdlFT').innerHTML = '<thead><tr><th class="num">LoanId</th><th>Borrower</th><th class="num">Amount</th><th>DeletedAt</th><th>Report A</th><th>Report B</th></tr></thead><tbody>' +
    SDL_LN.map((r, i) => {
      const cls = [i === cur ? 'is-cur' : '', r.del ? 'sdl-del' : '', !sdlSees(src, r) ? 'dim' : ''].filter(Boolean).join(' ');
      return '<tr' + (cls ? ' class="' + cls + '"' : '') + '><td class="num">' + r.id + '</td><td>' + esc(r.who) + '</td><td class="num">' + sdlMoney(r.amt) + '</td><td class="sdl-dt">' + (r.del || 'NULL') + '</td><td>' + mark('a', r, i) + '</td><td>' + mark('b', r, i) + '</td></tr>';
    }).join('') + '</tbody>';
  const right = sdlRep(src, 'b');
  [['a', '#sdlFA', 'Report A · no filter'], ['b', '#sdlFB', 'Report B · with the filter']].forEach(p => {
    const x = last < 0 ? null : sdlRep(src, p[0], last), ok = x && x.sum === right.sum && x.n === right.n;
    const box = $(p[1]);
    box.className = 'sdl-rep' + (fin ? (ok ? ' sdl-right' : ' sdl-wrong') : '');
    box.innerHTML = '<div class="sdl-cap">' + p[2] + '</div><pre class="sdl-q">' + hl(SDL_FQ[src][p[0] === 'a' ? 0 : 1]) + '</pre>' +
      '<div class="sdl-big">' + (x ? x.n + ' loans · ' + sdlMoney(x.sum) : 'not run') + (fin ? ' <span class="pill ' + (ok ? 'good">right' : 'bad">wrong') + '</span>' : '') + '</div>';
  });
  const a = sdlRep(src, 'a'), b = sdlRep(src, 'b');
  $('#sdlFS').innerHTML = fin ? sdlCell('Report A', sdlMoney(a.sum), a.sum === b.sum ? 'good' : 'bad') + sdlCell('Report B', sdlMoney(b.sum), 'good') + sdlCell('Gap', sdlMoney(a.sum - b.sum), a.sum === b.sum ? 'good' : 'bad')
    : sdlCell('Report A', '–') + sdlCell('Report B', '–') + sdlCell('Gap', '–');
  const vd = $('#sdlFV');
  if (fin){ const x = sdlFVerdict(src); vd.className = 'verdict' + (x.c ? ' ' + x.c : ''); vd.textContent = x.t; }
  else { vd.className = 'verdict'; vd.textContent = ''; }
}
let sdlFSrc = 'table', sdlFGen = 0;
function sdlFIdle(){ sdlFGen++; sdlFPaint(sdlFSrc, -1, -1, false); }
seg($('#sdlFM'), x => { sdlFSrc = x; sdlFIdle(); });
$('#sdlFGo').addEventListener('click', async () => {
  const g = ++sdlFGen, src = sdlFSrc;
  for (let i = 0; i < SDL_LN.length; i++){
    sdlFPaint(src, i, i - 1, false);
    await wait(sdlSees(src, SDL_LN[i]) ? 420 : 160);
    if (g !== sdlFGen) return;
  }
  sdlFPaint(src, -1, SDL_LN.length - 1, true);
});
sdlFIdle();


/* ---------- case studies: stage stepper ---------- */
const CAS_STAGES = ['req', 'ask', 'tbl', 'sql', 'edge', 'test', 'take'];
const CAS_STAGE_NAMES = ['Requirements', 'Questions to ask', 'Tables', 'The query / proc', 'Edge cases', 'Tests', 'Takeaway'];
function casStepState(v){
  const i = CAS_STAGES.indexOf(v), all = v === 'all';
  return {i, all, prev:!all && i > 0 ? CAS_STAGES[i - 1] : null, next:!all && i >= 0 && i < CAS_STAGES.length - 1 ? CAS_STAGES[i + 1] : null,
    label:all ? 'All 7 stages' : 'Stage ' + (i + 1) + ' of 7 · ' + CAS_STAGE_NAMES[i]};
}
function casStep(box, v){
  const s = casStepState(v);
  if (!s.all) box.dataset.last = v;
  box.dataset.stage = v;
  $$('.cas-panel', box).forEach(p => { p.hidden = !s.all && p.dataset.p !== v; });
  $$('.cas-steps button[data-v]', box).forEach((b, j) => {
    b.setAttribute('aria-pressed', !s.all && b.dataset.v === v ? 'true' : 'false');
    b.classList.toggle('cas-done', !s.all && j < s.i);
  });
  $('.cas-prev', box).disabled = !s.prev;
  $('.cas-next', box).disabled = !s.next;
  $('.cas-all', box).textContent = s.all ? 'One stage at a time' : 'Show all stages';
  $('.cas-pos', box).textContent = s.label;
}
function casMove(box, dir){
  const s = casStepState(box.dataset.stage), to = dir < 0 ? s.prev : s.next;
  if (!to) return;
  casStep(box, to);
  if (box.getBoundingClientRect().top < 0) box.scrollIntoView({block:'start'});
}
$$('.cas-case').forEach(box => {
  seg($('.cas-steps', box), v => casStep(box, v));
  $('.cas-prev', box).addEventListener('click', () => casMove(box, -1));
  $('.cas-next', box).addEventListener('click', () => casMove(box, 1));
  $('.cas-all', box).addEventListener('click', () => casStep(box, box.dataset.stage === 'all' ? (box.dataset.last || 'req') : 'all'));
  casStep(box, 'req');
});

/* ---------- case 1: repayment schedule (pure, all money in whole cents) ---------- */
// round to a whole number of cents, half away from zero (values here are never negative), like ROUND(x, 2) on a DECIMAL
const casRC = x => Math.round(+x.toFixed(6));
function casSchedule(P, ratePct, n){
  const pc = Math.round(P * 100), r = ratePct / 1200;
  // 0%: the formula is 0 / 0, so fall back to principal / months (the NULLIF + COALESCE in the proc)
  const exact = r === 0 ? P / n : P * r / (1 - Math.pow(1 + r, -n)), payC = casRC(exact * 100);
  const rows = [];
  let bal = pc, totInt = 0;
  for (let k = 1; k <= n && bal > 0; k++){
    // last month, or rounding has already paid it off (the CROSS APPLY IsLast in the proc)
    const int = casRC(bal * ratePct / 1200), last = k === n || payC - int >= bal;
    const prin = last ? bal : payC - int, pay = last ? bal + int : payC;
    rows.push({k, open:bal, int, prin, pay, close:bal - prin});
    totInt += int; bal -= prin;
  }
  return {payC, rows, totInt, totPaid:pc + totInt, lastPay:rows[rows.length - 1].pay, finalBal:bal, zero:r === 0, months:rows.length, early:rows.length < n, up:payC > exact * 100, exact};
}
function casKCheck(p, r, n){
  if (!isFinite(p) || p < 1000 || p > 5000000) return 'Principal must be between 1,000 and 5,000,000.';
  if (!isFinite(r) || r < 0 || r > 30) return 'Rate must be between 0 and 30%.';
  if (!isFinite(n) || n < 1 || n > 360 || n !== Math.floor(n)) return 'Term must be a whole number of months from 1 to 360.';
  return '';
}
function casMoney(c){
  const a = Math.abs(c);
  return (c < 0 ? '-' : '') + String(Math.floor(a / 100)).replace(/\B(?=(\d{3})+(?!\d))/g, ',') + '.' + String(a % 100).padStart(2, '0');
}
function casKVerdict(s, n){
  if (s.early) return 'Paid off early, in month ' + s.months + ' of ' + n + '. The formula gives ' + s.exact.toFixed(4) + ' a month and ' + (s.up ? 'rounding it up to ' + casMoney(s.payC) + ' adds a fraction of a cent. At this rate that tiny extra' : 'rounding to cents leaves a tiny difference that') + ' compounds month after month, until the balance runs out before the term does. The last payment of ' +
    casMoney(s.lastPay) + ' clears it. Final balance 0.00.';
  if (n === 1) return 'One payment of ' + casMoney(s.lastPay) + ' clears the loan: the principal plus one month of interest. Final balance 0.00.';
  const d = s.lastPay - s.payC;
  const diff = d === 0 ? 'happens to be exactly the same' : 'is ' + casMoney(Math.abs(d)) + ' ' + (d > 0 ? 'more' : 'less');
  const head = s.zero ? 'Interest-free: NULLIF turned the 0 ÷ 0 into NULL, so COALESCE fell back to principal ÷ months. '
    : 'Each month’s interest was rounded to cents on the rounded balance. ';
  return head + 'The first ' + (n - 1) + ' payments are ' + casMoney(s.payC) + ', and the last one ' + diff +
    ' because it pays off whatever is left.' + (Math.abs(d) >= 1000 ? ' That gap is big because interest grows the under-half-a-cent rounding of the payment every month, so it compounds with rate and term.' : '') + ' Final balance 0.00.';
}
const casKCell = (k, v, c) => '<div><div class="k">' + k + '</div><div class="v"' + (c ? ' style="color:var(--' + c + ')"' : '') + '>' + v + '</div></div>';
function casKRender(){
  const p = parseFloat($('#casKP').value), r = parseFloat($('#casKR').value), n = Number($('#casKN').value);
  const err = casKCheck(p, r, n);
  if (err){
    $('#casKS').innerHTML = casKCell('Monthly payment', '-') + casKCell('Last payment', '-') + casKCell('Total interest', '-') + casKCell('Total repaid', '-');
    $('#casKT').innerHTML = '';
    $('#casKV').className = 'verdict bad';
    $('#casKV').textContent = 'THROW 50100: ' + err;
    return null;
  }
  const s = casSchedule(p, r, n);
  $('#casKS').innerHTML = casKCell('Monthly payment', casMoney(s.payC)) + casKCell(s.early ? 'Last payment (month ' + s.months + ')' : 'Last payment', casMoney(s.lastPay), s.lastPay !== s.payC ? 'hot' : '') +
    casKCell('Total interest', casMoney(s.totInt)) + casKCell('Total repaid', casMoney(s.totPaid));
  $('#casKT').innerHTML = '<thead><tr><th class="num">Month</th><th class="num">Opening</th><th class="num">Interest</th><th class="num">Principal</th><th class="num">Payment</th><th class="num">Closing</th></tr></thead><tbody>' +
    s.rows.map(x => '<tr' + (x.k === s.months ? ' class="cas-lastrow"' : '') + '><td class="num">' + x.k + '</td><td class="num">' + casMoney(x.open) + '</td><td class="num">' + casMoney(x.int) +
      '</td><td class="num">' + casMoney(x.prin) + '</td><td class="num">' + casMoney(x.pay) + '</td><td class="num">' + casMoney(x.close) + '</td></tr>').join('') +
    '</tbody><tfoot><tr><td>Total</td><td></td><td class="num">' + casMoney(s.totInt) + '</td><td class="num">' + casMoney(Math.round(p * 100)) + '</td><td class="num">' + casMoney(s.totPaid) + '</td><td class="num">' + casMoney(s.finalBal) + '</td></tr></tfoot>';
  $('#casKV').className = 'verdict good';
  $('#casKV').textContent = casKVerdict(s, n);
  return s;
}
const CAS_KX = {std:[10000, 6, 12], zero:[1000, 0, 3], car:[25000, 9.5, 60], home:[450000, 6.19, 360], hi:[100000, 30, 360], early:[1000, 30, 240]};
function casKPick(v){
  const e = CAS_KX[v];
  $('#casKP').value = e[0]; $('#casKR').value = e[1]; $('#casKN').value = e[2];
  casKRender();
}
function casKTyped(){
  $$('#casKX button[data-v]').forEach(b => b.setAttribute('aria-pressed', 'false'));
  casKRender();
}
seg($('#casKX'), casKPick);
['#casKP', '#casKR', '#casKN'].forEach(id => $(id).addEventListener('input', casKTyped));
casKRender();

/* ---------- case 2: accrual night-shift simulator (pure model) ---------- */
const CAS_A_LOANS = [{id:101, bal:250000, rate:6}, {id:102, bal:80000, rate:7.5}, {id:103, bal:12000, rate:9.99}];
const CAS_A_DOW = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];
const casADaily = l => Math.round(l.bal * l.rate / 100 / 365 * 1e6);   // micro-dollars: DECIMAL(19,6)
function casAAdd(d, n){
  const p = d.split('-').map(Number), t = new Date(Date.UTC(p[0], p[1] - 1, p[2] + n));
  return t.toISOString().slice(0, 10);
}
const casADow = d => CAS_A_DOW[new Date(d + 'T00:00:00Z').getUTCDay()];
const casAMicro = m => { const s = String(m).padStart(7, '0'); return s.slice(0, -6).replace(/\B(?=(\d{3})+(?!\d))/g, ',') + '.' + s.slice(-6); };
function casANew(guard){ return {today:'2028-02-27', last:'2028-02-26', rows:[], runs:[], batch:[], seq:0, guard}; }
// one call of dbo.Interest_AccrueDay for date d: returns rows inserted
function casARunDay(st, d, kind){
  let n = 0;
  const run = ++st.seq;
  CAS_A_LOANS.forEach(l => {
    if (st.guard && st.rows.some(r => r.loan === l.id && r.date === d)) return;   // NOT EXISTS: skip, no error
    st.rows.push({loan:l.id, date:d, amt:casADaily(l), run});
    n++;
  });
  const o = {run, date:d, n, kind};
  st.runs.push(o); st.batch.push(o);
  if (kind !== 'manual') st.last = d;
  return n;
}
// what a button does before the per-day runs: returns the dates to run and their kind
function casAPlan(st, act){
  st.batch = [];
  if (act === 'miss'){
    st.today = casAAdd(st.today, 1);
    const o = {run:0, date:casAAdd(st.today, -1), n:0, kind:'miss'};
    st.runs.push(o); st.batch.push(o);
    return {kind:'job', days:[]};
  }
  if (act === 'job'){
    st.today = casAAdd(st.today, 1);
    const days = [], upTo = casAAdd(st.today, -1);
    for (let d = casAAdd(st.last, 1); d <= upTo; d = casAAdd(d, 1)) days.push(d);
    return {kind:'job', days};
  }
  if (act === 're') return {kind:'manual', days:st.last >= '2028-02-27' ? [st.last] : []};
  return {kind:'job', days:[]};
}
function casAAct(st, act){
  const p = casAPlan(st, act);
  return p.days.map(d => casARunDay(st, d, p.kind));
}
function casAStats(st){
  const seen = {}, dup = [];
  st.rows.forEach(r => { const k = r.loan + '|' + r.date; if (seen[k]) dup.push(r); else seen[k] = 1; });
  return {rows:st.rows.length, total:st.rows.reduce((a, r) => a + r.amt, 0), dups:dup.length, over:dup.reduce((a, r) => a + r.amt, 0),
    days:Object.keys(seen).map(k => k.split('|')[1]).filter((d, i, a) => a.indexOf(d) === i).length};
}
function casAVerdict(st, s){
  const lastRun = st.runs[st.runs.length - 1];
  if (!lastRun) return {c:'', t:'Nothing has run yet. Press “Night passes: job runs” to accrue Sunday 27 February.'};
  if (s.dups) return {c:'bad', t:'Double-charged! ' + s.dups + ' accrual rows are copies of rows that already existed, ' + casAMicro(s.over) + ' of interest that no borrower owes. Without a key per loan per day, “just run it again” is a refund project.'};
  if (lastRun.kind === 'manual') return {c:'good', t:'Re-run of ' + lastRun.date + ': 0 rows inserted. NOT EXISTS skipped every loan that already had that date, and the primary key would have stopped anything that slipped past it. Safe to press as often as you like.'};
  if (lastRun.kind === 'miss') return {c:'bad', t:'The job did not run for ' + lastRun.date + '. Nothing was accrued, and the control table still says ' + st.last + '. The next run will catch up.'};
  const tail = st.batch.filter(r => r.kind === 'job');
  if (!tail.length) return {c:'', t:'Nothing new to accrue.'};
  const leap = tail.some(r => r.date === '2028-02-29') ? ' 29 February accrued one normal day at ÷ 365, as actual/365 says.' : '';
  if (tail.length > 1) return {c:'good', t:'Catch-up: ' + tail.length + ' missed dates accrued one by one, oldest first (' + tail.map(r => r.date).join(', ') + '), each with ' + CAS_A_LOANS.length + ' rows.' + leap};
  return {c:'good', t:'Run ' + lastRun.run + ' accrued ' + lastRun.date + ': ' + lastRun.n + ' rows, one per active loan.' + leap};
}

/* ---------- case 2: simulator UI ---------- */
let casASt = casANew(true), casAGen = 0;
function casAPaint(curDay){
  const st = casASt, s = casAStats(st);
  $('#casAS').innerHTML = casKCell('Today', casADow(st.today) + ' ' + st.today) + casKCell('Last accrued', st.last < '2028-02-27' ? 'none yet' : st.last) +
    casKCell('Accrual rows', String(s.rows) + (s.dups ? ' (' + s.dups + ' copies)' : ''), s.dups ? 'bad' : '') + casKCell('Interest accrued', casAMicro(s.total), s.dups ? 'bad' : '');
  $('#casAL').innerHTML = st.runs.length ? st.runs.slice().reverse().map(r => {
    const txt = r.kind === 'miss' ? 'job did not run · ' + r.date + ' missed' : (r.kind === 'manual' ? 'run ' + r.run + ' by hand · ' : 'run ' + r.run + ' · ') + r.date + ' · ' + r.n + ' rows inserted';
    const cls = r.kind === 'miss' ? 'bad' : r.n === 0 ? 'good' : r.kind === 'manual' ? (st.guard ? 'good' : 'bad') : '';
    return '<div class="cas-run' + (r.date === curDay ? ' cas-now' : '') + '"><span class="pill' + (cls ? ' ' + cls : '') + '">' + esc(r.kind === 'miss' ? 'missed' : r.kind === 'manual' ? 'by hand' : 'job') + '</span> ' + esc(txt) + '</div>';
  }).join('') : '<div class="cas-run note">AccrualRun is empty. Control table: LastAccruedDate = 2028-02-26 (go-live).</div>';
  const seen = {};
  $('#casAT').innerHTML = '<thead><tr><th class="num">Run</th><th class="num">LoanId</th><th>AccrualDate</th><th class="num">Amount</th></tr></thead><tbody>' +
    (st.rows.length ? st.rows.map(r => { const k = r.loan + '|' + r.date, d = seen[k]; seen[k] = 1; return {r, d}; }).reverse().map(o =>
      '<tr' + (o.d ? ' class="cas-dup"' : o.r.date === curDay ? ' class="cas-new"' : '') + '><td class="num">' + o.r.run + '</td><td class="num">' + o.r.loan + '</td><td>' + o.r.date +
      (o.d ? ' <b class="cas-tag">copy</b>' : '') + '</td><td class="num">' + casAMicro(o.r.amt) + '</td></tr>').join('') :
      '<tr><td colspan="4" class="note">dbo.InterestAccrual is empty</td></tr>') + '</tbody>';
  const v = casAVerdict(st, s);
  $('#casAV').className = 'verdict' + (v.c ? ' ' + v.c : ''); $('#casAV').textContent = v.t;
}
async function casAGo(act){
  const g = ++casAGen, p = casAPlan(casASt, act);
  casAPaint(null);
  for (const d of p.days){
    await wait(450);
    if (g !== casAGen) return;
    casARunDay(casASt, d, p.kind);
    casAPaint(d);
  }
  if (!p.days.length && act === 're'){
    $('#casAV').className = 'verdict'; $('#casAV').textContent = 'Nothing has been accrued yet, so there is no last night to re-run.';
  }
}
seg($('#casAG'), v => { casAGen++; casASt = casANew(v === 'key'); casAPaint(null); });
$('#casAJob').addEventListener('click', () => casAGo('job'));
$('#casAMiss').addEventListener('click', () => casAGo('miss'));
$('#casARe').addEventListener('click', () => casAGo('re'));
$('#casAReset').addEventListener('click', () => { casAGen++; casASt = casANew(casASt.guard); casAPaint(null); });
casAPaint(null);


/* ---------- fix this query: the 12 challenges ---------- */
// each challenge: symptom, broken query, 3 hints, candidate fixes (exactly one ok), lessons to read
const FXQ_C = [
  {id:'notin', t:'The empty "never paid" list',
    sym:'Collections wants every loan that has never received a payment. The query runs without an error but returns 0 rows, yet the team can name several new loans with no payment at all.',
    bug:`-- Payment.LoanId allows NULL: payments not yet matched to a loan
SELECT l.LoanId, l.Amount
FROM dbo.Loan AS l
WHERE l.LoanId NOT IN (SELECT p.LoanId
                       FROM dbo.Payment AS p);`,
    hints:['An empty result is a clue in itself. Is there one value in the subquery that could make every row fail the test?',
      'Read the comment: `Payment.LoanId` can be NULL. What does `7 <> NULL` give: TRUE, FALSE or UNKNOWN?',
      '`NOT IN (list)` means "not equal to every value in the list". One NULL in the list makes that UNKNOWN for every loan, and WHERE drops UNKNOWN. Pick a form that only looks at matching rows.'],
    opts:[
      {sql:`SELECT l.LoanId, l.Amount
FROM dbo.Loan AS l
WHERE l.LoanId NOT IN (SELECT p.LoanId FROM dbo.Payment AS p)
   OR l.LoanId IS NULL;`, why:'LoanId is the key of Loan, so it is never NULL and the extra OR adds nothing. The NULL that breaks the query is inside the subquery, not in Loan.'},
      {ok:true, sql:`SELECT l.LoanId, l.Amount
FROM dbo.Loan AS l
WHERE NOT EXISTS (SELECT 1
                  FROM dbo.Payment AS p
                  WHERE p.LoanId = l.LoanId);`, why:'NOT EXISTS asks "is there a matching payment?" for each loan. A payment with a NULL LoanId never matches anything, so it cannot spoil the answer. (Adding `WHERE p.LoanId IS NOT NULL` inside the NOT IN also works, but NOT EXISTS is safe even when nobody remembers.)'},
      {sql:`SELECT l.LoanId, l.Amount
FROM dbo.Loan AS l
WHERE l.LoanId <> ALL (SELECT p.LoanId FROM dbo.Payment AS p);`, why:'`<> ALL` is exactly what NOT IN means: the same comparisons with the same NULL, so it is still UNKNOWN and still 0 rows.'},
      {sql:`SELECT l.LoanId, l.Amount
FROM dbo.Loan AS l
LEFT JOIN dbo.Payment AS p ON p.LoanId = l.LoanId
WHERE p.LoanId IS NOT NULL;`, why:'This keeps the loans that DO have a payment, the opposite of the question, and repeats each one once per payment. The anti-join version would test `p.PaymentId IS NULL`.'}],
    learn:[['#nulls', 'NULL traps'], ['#semijoins', 'EXISTS vs IN vs JOIN']]},

  {id:'leftwhere', t:'Missing loans in the payments report',
    sym:'The 2026 payments report should list all 500 loans, with 0 for loans that paid nothing this year. It lists only 412, and every missing loan is one with no 2026 payment.',
    bug:`SELECT l.LoanId, COALESCE(SUM(p.Amount), 0) AS Paid2026
FROM dbo.Loan AS l
LEFT JOIN dbo.Payment AS p ON p.LoanId = l.LoanId
WHERE p.PaidOn >= '20260101' AND p.PaidOn < '20270101'
GROUP BY l.LoanId;`,
    hints:['The query asks for every loan by using LEFT JOIN. Which line could be throwing some of them away again?',
      'For a loan with no matching payment, the LEFT JOIN fills every `p.` column with NULL. Is `NULL >= \x2720260101\x27` TRUE?',
      'WHERE runs after the join and keeps only rows where the test is TRUE, so the NULL rows the LEFT JOIN kept are thrown away. Move the date test to where it only decides which payments get attached.'],
    opts:[
      {sql:`SELECT l.LoanId, COALESCE(SUM(p.Amount), 0) AS Paid2026
FROM dbo.Loan AS l
LEFT JOIN dbo.Payment AS p ON p.LoanId = l.LoanId
WHERE (p.PaidOn >= '20260101' AND p.PaidOn < '20270101')
   OR p.PaidOn IS NULL
GROUP BY l.LoanId;`, why:'Close, but a loan that only paid in 2025 still vanishes: its joined rows have a 2025 PaidOn, which is neither NULL nor in 2026. Only loans that never paid at all come back.'},
      {sql:`SELECT l.LoanId, COALESCE(SUM(p.Amount), 0) AS Paid2026
FROM dbo.Loan AS l
LEFT JOIN dbo.Payment AS p ON p.LoanId = l.LoanId
WHERE YEAR(p.PaidOn) = 2026
GROUP BY l.LoanId;`, why:'The filter is still in WHERE, so the same loans are dropped. The function round PaidOn also stops an index seek.'},
      {ok:true, sql:`SELECT l.LoanId, COALESCE(SUM(p.Amount), 0) AS Paid2026
FROM dbo.Loan AS l
LEFT JOIN dbo.Payment AS p
       ON p.LoanId = l.LoanId
      AND p.PaidOn >= '20260101' AND p.PaidOn < '20270101'
GROUP BY l.LoanId;`, why:'In ON, the date test only decides which payments get attached. A loan with no 2026 payment still comes out once, with NULLs, and COALESCE turns its empty SUM into 0.'},
      {sql:`SELECT l.LoanId, COALESCE(SUM(p.Amount), 0) AS Paid2026
FROM dbo.Loan AS l
RIGHT JOIN dbo.Payment AS p ON p.LoanId = l.LoanId
WHERE p.PaidOn >= '20260101' AND p.PaidOn < '20270101'
GROUP BY l.LoanId;`, why:'A RIGHT JOIN keeps every payment, not every loan, so loans with no payments are still missing. Unmatched payments now add a row with a NULL LoanId too.'}],
    learn:[['#joins', 'JOINs, visually']]},

  {id:'sarg', t:'A slow yearly report',
    sym:'Loans settled in 2025: the numbers are right, but the query takes 40 seconds and reads the whole index, even though SettledDate has an index.',
    bug:`-- SettledDate is DATETIME2(0) and has an index
SELECT LoanId, Amount
FROM dbo.Loan
WHERE YEAR(SettledDate) = 2025;`,
    hints:['The answer is right, so the logic is fine. The problem is how SQL Server has to find the rows.',
      'The index is sorted by SettledDate. Is it sorted by `YEAR(SettledDate)`?',
      'With a function round the column, SQL Server has to work it out for every row before it can compare. Leave the column bare and put the maths on the other side: a range from the start of 2025 up to the start of 2026.'],
    opts:[
      {ok:true, sql:`SELECT LoanId, Amount
FROM dbo.Loan
WHERE SettledDate >= '20250101'
  AND SettledDate <  '20260101';`, why:'The column is bare, so SQL Server can seek straight to 1 January 2025 in the index and stop when it reaches 2026. The half-open range also catches every time of day on 31 December.'},
      {sql:`SELECT LoanId, Amount
FROM dbo.Loan
WHERE SettledDate BETWEEN '20250101' AND '20251231';`, why:'Fast, but now wrong: SettledDate has a time, and `\x2720251231\x27` means midnight at the start of 31 December. Loans settled later that day are missed.'},
      {sql:`SELECT LoanId, Amount
FROM dbo.Loan
WHERE CONVERT(CHAR(4), SettledDate, 112) = '2025';`, why:'Still a function wrapped round the column, just a different one. Every row must be converted before the compare, so it still scans.'},
      {sql:`SELECT LoanId, Amount
FROM dbo.Loan WITH (INDEX(IX_Loan_SettledDate))
WHERE YEAR(SettledDate) = 2025;`, why:'Forcing the index does not make the test searchable. SQL Server still reads the whole index, and now adds a lookup for Amount on each matching row.'}],
    learn:[['#sargable', 'Sargability'], ['#dates', 'Dates and times done right']]},

  {id:'between', t:'January is short',
    sym:'The January 2026 payments total is lower than the bank statement. Every missing payment was made on 31 January, some time after midnight.',
    bug:`-- PaidOn is DATETIME2(3): a date AND a time
SELECT SUM(Amount) AS JanTotal
FROM dbo.Payment
WHERE PaidOn BETWEEN '20260101' AND '20260131';`,
    hints:['Only one day is affected, and it is the last one. What exactly does the end of the range mean?',
      'PaidOn has a time. When a date written without a time is turned into DATETIME2, what time of day does it get?',
      '`\x2720260131\x27` means 31 January at 00:00:00, the very first moment of the day, so BETWEEN stops there. Use a half-open range: on or after the first day, and before the first day of the next month.'],
    opts:[
      {sql:`SELECT SUM(Amount) AS JanTotal
FROM dbo.Payment
WHERE PaidOn BETWEEN '20260101' AND '20260131 23:59:59';`, why:'Closer, but PaidOn keeps milliseconds. A payment at 23:59:59.500 is after the end of the range and is still missed.'},
      {sql:`SELECT SUM(Amount) AS JanTotal
FROM dbo.Payment
WHERE PaidOn BETWEEN '20260101' AND '20260201';`, why:'Now 31 January is in, but so is any payment made at exactly midnight on 1 February. It would be counted in both the January and the February totals.'},
      {sql:`SELECT SUM(Amount) AS JanTotal
FROM dbo.Payment
WHERE MONTH(PaidOn) = 1;`, why:'This adds up January of every year, not just 2026. The function round PaidOn also stops an index seek.'},
      {ok:true, sql:`SELECT SUM(Amount) AS JanTotal
FROM dbo.Payment
WHERE PaidOn >= '20260101'
  AND PaidOn <  '20260201';`, why:'Everything from the first moment of January up to, but not including, the first moment of February. It works for any time precision and any date type.'}],
    learn:[['#more', 'The BETWEEN date trap'], ['#dates', 'Dates and times done right']]},

  {id:'intdiv', t:'Every broker at 0%',
    sym:'The arrears-rate report shows 0 for every broker, even a broker with 3 loans in arrears out of 40, which should be 7.5.',
    bug:`SELECT BrokerId,
       SUM(CASE WHEN Status = 'Arrears' THEN 1 ELSE 0 END)
         / COUNT(*) * 100 AS ArrearsPct
FROM dbo.Loan
GROUP BY BrokerId;`,
    hints:['Work it out by hand for that broker: 3 / 40 * 100. Now think about what type each number is.',
      'A SUM of 1s and 0s is an INT, and `COUNT(*)` is an INT. What is 3 / 40 when both sides are whole numbers?',
      'INT divided by INT gives an INT, with the fraction cut off: 3 / 40 = 0, and 0 * 100 = 0. Make one side a decimal before the division happens.'],
    opts:[
      {sql:`SELECT BrokerId,
       CAST(SUM(CASE WHEN Status = 'Arrears' THEN 1 ELSE 0 END)
            / COUNT(*) AS DECIMAL(5,2)) * 100 AS ArrearsPct
FROM dbo.Loan
GROUP BY BrokerId;`, why:'The CAST comes too late: 3 / 40 has already been worked out as an INT (0) before it is turned into a decimal, so you get 0.00.'},
      {ok:true, sql:`SELECT BrokerId,
       100.0 * SUM(CASE WHEN Status = 'Arrears' THEN 1 ELSE 0 END)
         / COUNT(*) AS ArrearsPct
FROM dbo.Loan
GROUP BY BrokerId;`, why:'100.0 is a decimal, and * and / run left to right: 100.0 * 3 = 300.0, then 300.0 / 40 = 7.5. The decimal is in place before the division.'},
      {sql:`SELECT BrokerId,
       SUM(CASE WHEN Status = 'Arrears' THEN 1 ELSE 0 END) * 100
         / COUNT(*) AS ArrearsPct
FROM dbo.Loan
GROUP BY BrokerId;`, why:'Better, but still whole numbers: 300 / 40 = 7, not 7.5, and any broker under 1% still shows 0.'},
      {sql:`SELECT BrokerId,
       AVG(CASE WHEN Status = 'Arrears' THEN 1 ELSE 0 END) * 100 AS ArrearsPct
FROM dbo.Loan
GROUP BY BrokerId;`, why:'AVG of INT values returns an INT too, so the average of 3 ones and 37 zeros is 0, and 0 * 100 = 0.'}],
    learn:[['#windows', 'Window functions (the 100.0 and * 1.0 notes)']]},

  {id:'divzero', t:'The report that crashes',
    sym:'The monthly repayment report stops with Msg 8134, "Divide by zero error encountered", and no rows come back at all. Loan 203 is new and its TermMonths is still 0.',
    bug:`SELECT LoanId, Amount,
       Amount / TermMonths AS MonthlyPrincipal
FROM dbo.Loan;`,
    hints:['One bad row stops the whole query. Which row, and which part of the SELECT?',
      'Loan 203 has TermMonths = 0. You cannot share $5,000 over 0 months. What should that one row show instead of crashing?',
      'Turn the 0 into NULL before dividing. Anything divided by NULL is NULL, so that row shows NULL and every other row still works. There is a function made for exactly this.'],
    opts:[
      {sql:`SELECT LoanId, Amount,
       Amount / ISNULL(TermMonths, 1) AS MonthlyPrincipal
FROM dbo.Loan;`, why:'ISNULL only replaces NULL, and 0 is not NULL, so it still divides by 0. Even for a real NULL, dividing by 1 would print a made-up repayment.'},
      {sql:`SELECT LoanId, Amount,
       COALESCE(Amount / TermMonths, 0) AS MonthlyPrincipal
FROM dbo.Loan;`, why:'The division runs first, inside COALESCE, so the error happens before COALESCE gets a chance. And 0 would claim nothing is owed.'},
      {ok:true, sql:`SELECT LoanId, Amount,
       Amount / NULLIF(TermMonths, 0) AS MonthlyPrincipal
FROM dbo.Loan;`, why:'`NULLIF(TermMonths, 0)` gives NULL when the term is 0, so loan 203 shows NULL ("can’t work it out yet") and every other loan still comes back.'},
      {sql:`SELECT LoanId, Amount,
       Amount / (TermMonths + 0.0) AS MonthlyPrincipal
FROM dbo.Loan;`, why:'Adding 0.0 changes the type, not the value: 0 + 0.0 is still zero, and dividing by it is the same error 8134.'}],
    learn:[['#nulls', 'NULL traps (NULLIF)']]},

  {id:'fanout', t:'Brokers who lent three times too much',
    sym:'Total lent per broker comes out far bigger than the loan book. Broker 7 shows $1.2 million lent, but that broker’s loans add up to $400,000.',
    bug:`SELECT l.BrokerId,
       SUM(l.Amount) AS TotalLent,
       SUM(p.Amount) AS TotalRepaid
FROM dbo.Loan AS l
LEFT JOIN dbo.Payment AS p ON p.LoanId = l.LoanId
GROUP BY l.BrokerId;`,
    hints:['TotalLent only needs the Loan table. What did joining Payment do to the number of Loan rows?',
      'A loan with 12 payments matches 12 times, so after the join its Amount appears 12 times.',
      'A JOIN gives one row per matching pair, and SUM then adds the loan amount once per payment. Add up the payments per loan first, so each loan joins to at most one row.'],
    opts:[
      {sql:`SELECT l.BrokerId,
       SUM(DISTINCT l.Amount) AS TotalLent,
       SUM(p.Amount) AS TotalRepaid
FROM dbo.Loan AS l
LEFT JOIN dbo.Payment AS p ON p.LoanId = l.LoanId
GROUP BY l.BrokerId;`, why:'DISTINCT removes duplicate values, not duplicate loans. Two different $10,000 loans count as one, so the total is now too small.'},
      {sql:`SELECT DISTINCT l.BrokerId,
       SUM(l.Amount) AS TotalLent,
       SUM(p.Amount) AS TotalRepaid
FROM dbo.Loan AS l
LEFT JOIN dbo.Payment AS p ON p.LoanId = l.LoanId
GROUP BY l.BrokerId;`, why:'There is already one row per broker. DISTINCT runs after the SUMs, so the inflated totals stay exactly the same.'},
      {sql:`SELECT l.BrokerId,
       SUM(l.Amount) AS TotalLent,
       SUM(p.Amount) AS TotalRepaid
FROM dbo.Loan AS l
INNER JOIN dbo.Payment AS p ON p.LoanId = l.LoanId
GROUP BY l.BrokerId;`, why:'Still one row per payment, so the totals are still multiplied, and loans with no payments now drop out of TotalLent as well.'},
      {ok:true, sql:`SELECT l.BrokerId,
       SUM(l.Amount)              AS TotalLent,
       SUM(COALESCE(p.Repaid, 0)) AS TotalRepaid
FROM dbo.Loan AS l
LEFT JOIN (SELECT LoanId, SUM(Amount) AS Repaid
           FROM dbo.Payment
           GROUP BY LoanId) AS p ON p.LoanId = l.LoanId
GROUP BY l.BrokerId;`, why:'The derived table turns all of a loan’s payments into one row, so each loan joins at most once. Loan amounts are counted once and repayments still add up.'}],
    learn:[['#semijoins', 'A JOIN multiplies rows']]},

  {id:'having', t:'Brokers with too many arrears',
    sym:'Find brokers with more than 10 loans in arrears. The query will not even run: Msg 147, "An aggregate may not appear in the WHERE clause unless…".',
    bug:`SELECT BrokerId, COUNT(*) AS ArrearsLoans
FROM dbo.Loan
WHERE Status = 'Arrears'
  AND COUNT(*) > 10
GROUP BY BrokerId;`,
    hints:['Two different filters are mixed together. One is about single loans, the other is about a whole group of loans.',
      'SQL Server runs FROM, WHERE, GROUP BY, HAVING, then SELECT. When WHERE runs, have any groups been made yet?',
      'WHERE filters rows before grouping, so it cannot count a group. Keep the Status test in WHERE and move the COUNT test into HAVING, after GROUP BY.'],
    opts:[
      {ok:true, sql:`SELECT BrokerId, COUNT(*) AS ArrearsLoans
FROM dbo.Loan
WHERE Status = 'Arrears'
GROUP BY BrokerId
HAVING COUNT(*) > 10;`, why:'WHERE keeps only arrears loans, GROUP BY makes one group per broker, and HAVING drops groups of 10 or fewer. Each filter runs at the step where its data exists.'},
      {sql:`SELECT BrokerId, COUNT(*) AS ArrearsLoans
FROM dbo.Loan
GROUP BY BrokerId
HAVING Status = 'Arrears' AND COUNT(*) > 10;`, why:'HAVING works on groups, and Status is neither in GROUP BY nor inside an aggregate, so this fails with Msg 8121. Row filters belong in WHERE.'},
      {sql:`SELECT BrokerId, COUNT(*) AS ArrearsLoans
FROM dbo.Loan
WHERE Status = 'Arrears'
  AND ArrearsLoans > 10
GROUP BY BrokerId;`, why:'Msg 207, invalid column name: the alias ArrearsLoans is made in SELECT, which runs after WHERE. And WHERE still cannot count a group.'},
      {sql:`SELECT BrokerId,
       SUM(CASE WHEN Status = 'Arrears' THEN 1 ELSE 0 END) AS ArrearsLoans
FROM dbo.Loan
GROUP BY BrokerId
HAVING COUNT(*) > 10;`, why:'It runs, but `HAVING COUNT(*)` counts all of a broker’s loans, not the arrears ones. A broker with 11 loans and 1 in arrears would be listed.'}],
    learn:[['#order', 'How a query actually runs']]},

  {id:'top', t:'The wrong "oldest unpaid" date',
    sym:'Arrears letters quote the due date of the oldest unpaid instalment. Most are right, but some quote next month’s date, and more went wrong after a new index was added.',
    bug:`DECLARE @Due DATE;

SELECT TOP (1) @Due = DueDate
FROM dbo.Instalment
WHERE LoanId = @LoanId AND Paid = 0;`,
    hints:['The query asks for one row. Which one does it actually ask for?',
      'A table has no built-in order. Unless told, SQL Server returns whichever row it reaches first, and that depends on the plan and the indexes.',
      'TOP only means "oldest" if you say what oldest is. Add an ORDER BY on the due date, earliest first.'],
    opts:[
      {sql:`SELECT TOP (1) @Due = DueDate
FROM dbo.Instalment
WHERE LoanId = @LoanId AND Paid = 0
ORDER BY DueDate DESC;`, why:'The order is fixed now, but the wrong way round: DESC gives the latest unpaid due date, not the oldest.'},
      {sql:`SELECT @Due = DueDate
FROM dbo.Instalment
WHERE LoanId = @LoanId AND Paid = 0;`, why:'With many matching rows, the variable just keeps one of them, and which one is not guaranteed. Same bug, harder to see.'},
      {ok:true, sql:`SELECT TOP (1) @Due = DueDate
FROM dbo.Instalment
WHERE LoanId = @LoanId AND Paid = 0
ORDER BY DueDate;`, why:'ORDER BY DueDate decides which row is first, so TOP (1) is always the earliest unpaid instalment, whatever plan or index SQL Server picks. `SELECT @Due = MIN(DueDate)` works too.'},
      {sql:`CREATE INDEX IX_Instalment_LoanId_DueDate
    ON dbo.Instalment (LoanId, DueDate);

SELECT TOP (1) @Due = DueDate
FROM dbo.Instalment
WHERE LoanId = @LoanId AND Paid = 0;`, why:'The index makes the right row come first most of the time, but nothing promises it. A different plan or a later index change can bring the wrong row back.'}],
    learn:[['#review', 'Code review checklist (TOP without ORDER BY)'], ['#order', 'How a query actually runs']]},

  {id:'concat', t:'Letters to nobody',
    sym:'Welcome letters print a blank name for about a third of borrowers: the ones whose MiddleName is NULL. The name should read "Ann Lee", with single spaces.',
    bug:`SELECT BorrowerId,
       FirstName + ' ' + MiddleName + ' ' + LastName AS FullName
FROM dbo.Borrower;`,
    hints:['Only borrowers without a middle name are affected. What is stored in MiddleName for them?',
      'With `+`, what is `\x27Ann \x27 + NULL`?',
      'One NULL anywhere makes a `+` string NULL. Use a function that skips NULL parts, and the space that goes with them.'],
    opts:[
      {sql:`SELECT BorrowerId,
       CONCAT(FirstName, ' ', MiddleName, ' ', LastName) AS FullName
FROM dbo.Borrower;`, why:'No more blank names, but CONCAT treats NULL as an empty string and keeps both spaces, so the letter says "Ann  Lee" with a double space.'},
      {ok:true, sql:`SELECT BorrowerId,
       CONCAT_WS(' ', FirstName, MiddleName, LastName) AS FullName
FROM dbo.Borrower;`, why:'CONCAT_WS (SQL Server 2017+) puts the separator only between parts that are not NULL, so a missing middle name leaves no gap. If blanks are stored as empty strings, wrap it: `NULLIF(MiddleName, \x27\x27)`.'},
      {sql:`SELECT BorrowerId,
       ISNULL(FirstName + ' ' + MiddleName + ' ' + LastName, '') AS FullName
FROM dbo.Borrower;`, why:'The whole name is still NULL, and ISNULL just swaps that NULL for an empty string. The letter is still addressed to nobody.'},
      {sql:`SELECT BorrowerId,
       FirstName + ' ' + MiddleName + ' ' + LastName AS FullName
FROM dbo.Borrower
WHERE MiddleName IS NOT NULL;`, why:'The blank names are gone because those borrowers are gone. A third of borrowers now get no letter at all.'}],
    learn:[['#nulls', 'NULL traps (gluing text together)']]},

  {id:'identity', t:'The fee that got the wrong id',
    sym:'The add-fee procedure returns FeeId 90412, but the new Fee row is 5531. It started the day someone added an audit trigger on dbo.Fee that writes to dbo.FeeAudit.',
    bug:`INSERT dbo.Fee (LoanId, Amount)
VALUES (@LoanId, 25.00);

SET @FeeId = @@IDENTITY;`,
    hints:['The procedure did not change, but something new now happens during the INSERT. What else inserts a row?',
      'The trigger inserts into dbo.FeeAudit, which has its own IDENTITY column. Which of the two inserts does @@IDENTITY remember?',
      '@@IDENTITY is the last identity value made anywhere in your session, triggers included. You need the last one made in your own scope.'],
    opts:[
      {sql:`INSERT dbo.Fee (LoanId, Amount)
VALUES (@LoanId, 25.00);

SET @FeeId = IDENT_CURRENT('dbo.Fee');`, why:'IDENT_CURRENT gives the last id made in that table by any session. If another user adds a fee at the same moment, you get their id.'},
      {sql:`INSERT dbo.Fee (LoanId, Amount)
VALUES (@LoanId, 25.00);

SELECT @FeeId = MAX(FeeId) FROM dbo.Fee;`, why:'Another session can insert a fee between your INSERT and this SELECT, and then MAX is their fee, not yours.'},
      {sql:`INSERT dbo.Fee (LoanId, Amount)
OUTPUT inserted.FeeId
VALUES (@LoanId, 25.00);`, why:'OUTPUT without INTO is not allowed on a table with an enabled trigger (Msg 334), and it would send back a result set, not fill @FeeId. `OUTPUT inserted.FeeId INTO @t` works.'},
      {ok:true, sql:`INSERT dbo.Fee (LoanId, Amount)
VALUES (@LoanId, 25.00);

SET @FeeId = SCOPE_IDENTITY();`, why:'SCOPE_IDENTITY() returns the last identity made in the current scope, your procedure, so the trigger’s insert into FeeAudit cannot change it.'}],
    learn:[['#review', 'Code review checklist (@@IDENTITY)'], ['#triggers', 'Triggers done right']]},

  {id:'convert', t:'The account lookup that broke overnight',
    sym:'Looking up a loan by account number now fails with Msg 245: "Conversion failed when converting the varchar value \x27A-17\x27 to data type int." Even when it worked, it read every row, though AccountNo is indexed.',
    bug:`-- AccountNo is VARCHAR(20) and has an index
SELECT LoanId, Balance
FROM dbo.Loan
WHERE AccountNo = 1234;`,
    hints:['The error names a value from the table, A-17, not from your query. Why is SQL Server turning table values into numbers?',
      'The two sides have different types: AccountNo is VARCHAR, 1234 is an INT. SQL Server converts whichever side has the lower-ranked type.',
      'INT ranks higher than VARCHAR, so every AccountNo is converted to INT: a scan, and an error at the first value that is not a number. Make the literal the same type as the column.'],
    opts:[
      {ok:true, sql:`SELECT LoanId, Balance
FROM dbo.Loan
WHERE AccountNo = '1234';`, why:'Text compared with text: nothing is converted, the index can seek straight to 1234, and A-17 is never turned into a number.'},
      {sql:`SELECT LoanId, Balance
FROM dbo.Loan
WHERE CAST(AccountNo AS INT) = 1234;`, why:'This writes out the very conversion that was failing. A-17 still cannot become an INT, and the function on the column still forces a scan.'},
      {sql:`SELECT LoanId, Balance
FROM dbo.Loan
WHERE AccountNo = N'1234';`, why:'Now the literal is NVARCHAR, which also ranks higher than VARCHAR, so the column side is converted again. No error, but often a scan or a slower seek.'},
      {sql:`SELECT LoanId, Balance
FROM dbo.Loan
WHERE TRY_CAST(AccountNo AS INT) = 1234;`, why:'No error now, because A-17 just becomes NULL, but every row is still converted and scanned, and an account stored as 01234 would match too.'}],
    learn:[['#types', 'Data types that bite'], ['#sargable', 'Sargability']]}
];
const FXQ_KEY = 'sqlguide-fix', FXQ_LET = 'ABCD';
const fxqTx = s => esc(s).replace(/`([^`]+)`/g, '<code>$1</code>');
const fxqStarStr = n => '★★★'.slice(0, n) + '☆☆☆'.slice(0, 3 - n);
// 3 stars, minus one per hint or wrong pick, never below 1
const fxqStars = (h, w) => Math.max(1, 3 - h - w);
const fxqBlank = () => ({cur:0, c:{}});
// rebuild a safe state from whatever was stored (old, edited or broken data)
function fxqClean(raw){
  const st = fxqBlank();
  if (!raw || typeof raw !== 'object') return st;
  const cur = Number(raw.cur);
  if (Number.isInteger(cur) && cur >= 0 && cur < FXQ_C.length) st.cur = cur;
  const c = raw.c && typeof raw.c === 'object' ? raw.c : {};
  FXQ_C.forEach(q => {
    const r = c[q.id];
    if (!r || typeof r !== 'object') return;
    const h = Math.min(3, Math.max(0, Math.floor(Number(r.h)) || 0));
    const w = Array.isArray(r.w) ? r.w.filter((x, i, a) => Number.isInteger(x) && x >= 0 && x < q.opts.length && !q.opts[x].ok && a.indexOf(x) === i) : [];
    const done = r.done === true;
    if (!h && !w.length && !done) return;
    st.c[q.id] = {h, w, done, stars:done ? fxqStars(h, w.length) : 0};
  });
  return st;
}
function fxqLoad(ls){ try { return fxqClean(JSON.parse(ls.getItem(FXQ_KEY) || 'null')); } catch(e){ return fxqBlank(); } }
function fxqSave(ls, st){ try { ls.setItem(FXQ_KEY, JSON.stringify(st)); return true; } catch(e){ return false; } }
const fxqRec = (st, i) => st.c[FXQ_C[i].id] || (st.c[FXQ_C[i].id] = {h:0, w:[], done:false, stars:0});
const fxqPeek = (st, i) => st.c[FXQ_C[i].id] || {h:0, w:[], done:false, stars:0};
function fxqHint(st, i){
  const r = fxqRec(st, i);
  if (r.done || r.h >= 3) return false;
  r.h++;
  return true;
}
function fxqPick(st, i, o){
  const q = FXQ_C[i], r = fxqRec(st, i);
  if (r.done || !q.opts[o]) return {res:'done'};
  if (q.opts[o].ok){ r.done = true; r.stars = fxqStars(r.h, r.w.length); return {res:'right', stars:r.stars}; }
  if (r.w.indexOf(o) < 0) r.w.push(o);
  return {res:'wrong'};
}
function fxqSum(st){
  let solved = 0, stars = 0;
  FXQ_C.forEach((q, i) => { const r = fxqPeek(st, i); if (r.done){ solved++; stars += r.stars; } });
  return {solved, stars, max:FXQ_C.length * 3};
}
function fxqNextOpen(st, from){
  for (let k = 1; k <= FXQ_C.length; k++){
    const i = (from + k) % FXQ_C.length;
    if (!fxqPeek(st, i).done) return i;
  }
  return -1;
}

/* ---------- fix this query: UI ---------- */
let fxqLS = null;
try { fxqLS = window.localStorage; } catch(e){ fxqLS = null; }
let fxqSt = fxqLoad(fxqLS), fxqLast = null, fxqArm = 0;
function fxqChipHtml(i){
  const q = FXQ_C[i], r = fxqPeek(fxqSt, i), on = i === fxqSt.cur;
  const cls = 'fxq-chip' + (r.done ? ' fxq-done' : r.h || r.w.length ? ' fxq-tried' : '') + (on ? ' fxq-on' : '');
  const lab = 'Challenge ' + (i + 1) + ': ' + q.t + (r.done ? ', solved, ' + r.stars + ' of 3 stars' : ', not solved');
  return '<button type="button" class="' + cls + '" data-i="' + i + '" aria-pressed="' + on + '" aria-label="' + esc(lab).replace(/"/g, '&quot;') + '">' +
    '<span class="fxq-cn">' + (i + 1) + '</span><span class="fxq-cs">' + (r.done ? fxqStarStr(r.stars) : '·') + '</span></button>';
}
function fxqOptHtml(q, r, o){
  const op = q.opts[o], tried = r.w.indexOf(o) >= 0, L = FXQ_LET[o];
  const cls = 'fxq-opt' + (r.done && op.ok ? ' fxq-right' : tried ? ' fxq-wrong' : r.done ? ' fxq-dim' : '');
  const tag = r.done && op.ok ? '<span class="pill good">the fix</span>' : tried ? '<span class="pill bad">still broken</span>' : r.done ? '<span class="pill mute">not this one</span>' : '';
  const btn = r.done || tried ? '' : '<button type="button" class="btn ghost fxq-pick" data-o="' + o + '">Pick fix ' + L + '</button>';
  const note = tried || (r.done && !op.ok) ? '<span class="whyline fxq-ow"><b>Why not?</b> ' + fxqTx(op.why) + '</span>' : '';
  return '<div class="' + cls + '"><div class="fxq-oh"><b class="fxq-ol">Fix ' + L + '</b>' + tag + btn + '</div>' +
    '<div class="codewrap"><pre class="code fxq-pre"><code>' + hl(op.sql) + '</code></pre></div>' + note + '</div>';
}
function fxqRender(){
  const i = fxqSt.cur, q = FXQ_C[i], r = fxqPeek(fxqSt, i), s = fxqSum(fxqSt);
  $('#fxqProg').textContent = s.solved + ' / ' + FXQ_C.length + ' solved';
  $('#fxqStarTot').textContent = '★ ' + s.stars + ' / ' + s.max;
  $('#fxqChips').innerHTML = FXQ_C.map((x, k) => fxqChipHtml(k)).join('');
  $('#fxqNum').textContent = 'Challenge ' + (i + 1) + ' of ' + FXQ_C.length;
  $('#fxqTitle').textContent = q.t;
  const st = $('#fxqState');
  st.className = 'pill ' + (r.done ? 'good' : 'hot');
  st.textContent = r.done ? 'Solved ' + fxqStarStr(r.stars) : 'Worth ' + fxqStarStr(fxqStars(r.h, r.w.length));
  $('#fxqSym').innerHTML = fxqTx(q.sym);
  $('#fxqBug').innerHTML = hl(q.bug);
  const shown = r.done ? 3 : r.h;
  $('#fxqHints').innerHTML = q.hints.slice(0, shown).map((h, k) => '<li><b>Hint ' + (k + 1) + '</b> ' + fxqTx(h) + '</li>').join('');
  const hb = $('#fxqHintBtn');
  hb.hidden = r.done;
  hb.disabled = r.h >= 3;
  hb.textContent = r.h >= 3 ? 'No more hints' : 'Show hint ' + (r.h + 1) + ' of 3 (costs a star)';
  $('#fxqOpts').innerHTML = q.opts.map((x, o) => fxqOptHtml(q, r, o)).join('');
  const fb = $('#fxqFb'), good = q.opts.filter(x => x.ok)[0], gl = FXQ_LET[q.opts.indexOf(good)];
  if (r.done){
    const how = (r.h ? r.h + ' hint' + (r.h > 1 ? 's' : '') : 'no hints') + ' and ' + (r.w.length ? r.w.length + ' wrong pick' + (r.w.length > 1 ? 's' : '') : 'no wrong picks');
    fb.className = 'verdict good';
    fb.innerHTML = (fxqLast && fxqLast.i === i && fxqLast.res === 'right' ? 'Fixed! ' : 'Solved. ') + 'Fix ' + gl + ' is right, with ' + how + ': ' + fxqStarStr(r.stars) +
      '<span class="whyline"><b>Why?</b> ' + fxqTx(good.why) + '</span>';
  } else if (fxqLast && fxqLast.i === i && fxqLast.res === 'wrong'){
    fb.className = 'verdict bad';
    fb.textContent = 'Not quite: fix ' + FXQ_LET[fxqLast.o] + ' still has a bug. Read why on its card, then try another.';
  } else { fb.className = 'verdict'; fb.textContent = ''; }
  $('#fxqLearn').innerHTML = r.done ? 'Learn more: ' + q.learn.map(l => '<a href="' + l[0] + '">' + esc(l[1]) + '</a>').join(' · ') : '';
  const nx = fxqNextOpen(fxqSt, i);
  $('#fxqOpen').disabled = nx < 0;
  $('#fxqOpen').textContent = nx < 0 ? 'All solved' : 'Next unsolved';
}
function fxqGo(i){
  if (i < 0 || i >= FXQ_C.length) return;
  fxqSt.cur = i; fxqLast = null;
  fxqSave(fxqLS, fxqSt); fxqRender();
}
$('#fxqChips').addEventListener('click', e => { const b = e.target.closest('button[data-i]'); if (b) fxqGo(Number(b.dataset.i)); });
$('#fxqPrev').addEventListener('click', () => fxqGo((fxqSt.cur + FXQ_C.length - 1) % FXQ_C.length));
$('#fxqNext').addEventListener('click', () => fxqGo((fxqSt.cur + 1) % FXQ_C.length));
$('#fxqOpen').addEventListener('click', () => { const n = fxqNextOpen(fxqSt, fxqSt.cur); if (n >= 0) fxqGo(n); });
$('#fxqHintBtn').addEventListener('click', () => {
  if (fxqHint(fxqSt, fxqSt.cur)){ fxqLast = null; fxqSave(fxqLS, fxqSt); fxqRender(); }
});
$('#fxqOpts').addEventListener('click', e => {
  const b = e.target.closest('button[data-o]'); if (!b) return;
  const i = fxqSt.cur, o = Number(b.dataset.o), res = fxqPick(fxqSt, i, o);
  if (res.res === 'done') return;
  fxqLast = {i, o, res:res.res};
  fxqSave(fxqLS, fxqSt); fxqRender();
});
$('#fxqReset').addEventListener('click', () => {
  const b = $('#fxqReset');
  if (!fxqArm){
    b.textContent = 'Click again to reset';
    fxqArm = setTimeout(() => { fxqArm = 0; b.textContent = 'Reset progress'; }, 3000);
    return;
  }
  clearTimeout(fxqArm); fxqArm = 0; b.textContent = 'Reset progress';
  fxqSt = fxqBlank(); fxqLast = null;
  fxqSave(fxqLS, fxqSt); fxqRender();
});
fxqRender();


/* ---------- glossary: data (pure) ---------- */
const GLS_LBL = {start:'Start here', order:'How a query runs', joins:'JOINs', nulls:'NULL traps', semijoins:'EXISTS vs IN', mindset:'Design mindset', integrity:'Constraints', triggers:'Triggers', speed:'Speed playbook', patterns:'Query patterns', windows:'Window functions', ctes:'CTEs and views', sargable:'Sargability', triage:'Finding slow queries', xevents:'Extended Events', plans:'Execution plans', statistics:'Statistics', sniffing:'Parameter sniffing', querystore:'Query Store', spills:'Memory grants', indexing:'Indexing', ixstrategy:'Index strategy', columnstore:'Columnstore', joinalgo:'Join strategies', splits:'Page splits', tempdata:'Temp tables', types:'Data types', dates:'Dates and times', strings:'Strings and collations', xml:'XML', json:'JSON', transactions:'Transactions', datafix:'Safe data fixes', procs:'Stored procedures', errors:'Error handling', locking:'Locking', deadlocks:'Deadlocks', deploy:'Idempotent deploys', testing:'Testing T-SQL', dynamic:'Dynamic SQL', security:'Security', backup:'Backup and recovery', agentjobs:'SQL Agent jobs', ha:'High availability', batching:'Batching', partitioning:'Partitioning', totals:'Subtotals', more:'More tricks', features:'Power features', setops:'Set operators', modelling:'Data modelling', history:'Change history', retention:'Soft delete and retention', cases:'Case studies', challenges:'Fix this query', explore:'Reading a new database', debugging:'Debugging wrong results', perfcases:'Performance case studies', lostupdates:'Lost updates', styleguide:'T-SQL style guide', values:'VALUES as a table'};

const GLS_TERMS = [
['Accrual','Interest that has built up over time but has not been paid or charged yet. A loan system adds it up day by day.',['cases','dates']],
['ACID','Four promises a transaction makes: all-or-nothing (atomic), keeps rules true (consistent), doesn’t trip over others (isolated), and survives a crash (durable).',['transactions','locking']],
['Aggregate','A function that squashes many rows into one value, such as SUM, COUNT, AVG, MIN or MAX.',['order','totals']],
['Alias','A temporary nickname for a table or column in one query, such as FROM Loan AS l.',['order','joins']],
['Always On availability group','A High Availability feature where a primary server keeps copies of databases on secondary servers, ready to take over if the primary fails.',['ha']],
['Amortisation','Paying off a loan in regular instalments, where each payment covers interest first and the rest reduces the balance.',['cases','types']],
['Anonymise','Remove or scramble personal details so a row can no longer be tied back to a real person.',['retention','security']],
['Archive table','A separate table that holds old rows moved out of the busy table, so the main one stays small and fast.',['retention','partitioning']],
['Audit columns','Standard columns such as CreatedAt, CreatedBy, ModifiedAt and ModifiedBy that record who touched a row and when.',['history','retention']],
['B-tree','The upside-down tree structure SQL Server uses for rowstore indexes, so it can find a value in a few steps instead of reading everything.',['indexing','ixstrategy']],
['Backup chain','The full backup plus the differential and log backups after it. A restore needs the right pieces in the right order.',['backup']],
['Batch mode','A way of processing rows in groups of about 900 instead of one at a time, which makes big analytic queries much faster.',['columnstore','plans']],
['Batching','Doing a big change in small chunks, such as 5,000 rows at a time, so locks and the log stay manageable.',['batching']],
['Blocking','One session waits because another holds a lock it needs. It is slow but not an error; it clears when the first session finishes.',['locking','deadlocks']],
['Cardinality estimate','SQL Server’s guess of how many rows an operation will return. Bad guesses lead to bad plans.',['statistics','plans']],
['CASE expression','T-SQL’s if/else inside a query. It returns the first result whose condition is true.',['more','totals']],
['Change Data Capture','A feature that reads the transaction log and saves every insert, update and delete of chosen tables into change tables, with old and new values.',['history']],
['Change Tracking','A lightweight feature that only records which rows changed (and how), not the old values. Handy for syncing data.',['history']],
['Check constraint','A rule on a table that every row must pass, such as Amount > 0. The database rejects rows that break it.',['integrity']],
['Clawback','Taking back money already paid out, such as a broker commission on a loan that was repaid early.',['cases']],
['Clustered index','The table itself kept in the order of its key. A table can have only one, because rows can only be sorted one way.',['indexing','ixstrategy']],
['Collation','The rulebook for sorting and comparing text, including whether A equals a and whether é equals e.',['strings']],
['Columnstore index','An index that stores each column separately and compresses it. Excellent for reports over millions of rows, weaker for single-row lookups.',['columnstore']],
['Constraint','A rule the database enforces on its own, such as a key, a unique value, a check or a default.',['integrity']],
['Covering index','A nonclustered index that holds every column a query needs, so SQL Server never visits the main table.',['indexing','ixstrategy']],
['CROSS APPLY','Runs a small query or function once for every row of the table on its left, and joins the results. Great for top-N per group.',['patterns']],
['CTE','Common table expression: a named subquery written with WITH at the top of a query, so the rest of the query can use it like a table.',['ctes','more']],
['Cursor','Code that walks through rows one at a time. Usually far slower than one set-based statement that handles all rows together.',['mindset','speed']],
['Database Mail','The SQL Server feature that sends emails, used by Agent jobs and alerts to tell you when something fails.',['agentjobs']],
['Deadlock','Two sessions each hold a lock the other needs, so neither can continue. SQL Server kills one (the victim) to break the tie.',['deadlocks','locking']],
['Default constraint','A rule that fills in a value, such as today’s date, when an insert leaves that column out.',['integrity']],
['Delta store','A small holding area inside a columnstore index where new rows wait until enough arrive to be compressed.',['columnstore']],
['Denormalise','Deliberately store a fact in more than one place to make reads faster, accepting extra work to keep the copies in step.',['modelling','mindset']],
['Derived table','A subquery in FROM, given an alias and column names, that acts as a table for that one query only. A VALUES list in FROM is one.',['values','ctes']],
['Differential backup','A backup of everything changed since the last full backup. Smaller than a full one, and it speeds up a restore.',['backup']],
['Dynamic data masking','Hides parts of a column, such as showing only the last four digits, from users without permission. It is not real security or encryption.',['security']],
['Dynamic SQL','A query built as text while the code runs, then executed. Powerful, but unsafe unless values go in as parameters.',['dynamic']],
['EAV','Entity-attribute-value: storing each fact as a row of (thing, property name, value). Flexible, but slow to query and hard to protect with rules.',['modelling']],
['Effective-dated','A row that carries start and end dates for when it is true, such as an interest rate valid from 1 July.',['history','modelling']],
['Entity','Something you keep facts about, such as a loan, a borrower or a broker. Normally one entity becomes one table.',['modelling']],
['EXCEPT','Returns the rows from the first query that do not appear in the second, with duplicates removed. Handy to compare two results.',['setops','more']],
['Execution plan','SQL Server’s step-by-step recipe for running a query, showing which indexes it uses and how it joins tables.',['plans','order']],
['EXISTS','Asks "is there at least one matching row?" and stops at the first one it finds, so it never needs to count.',['semijoins']],
['Extended Events','SQL Server’s built-in flight recorder. It captures chosen events, such as slow queries or deadlocks, with little overhead.',['xevents']],
['Failover','Switching the work from a failed server to a standby one so users can carry on.',['ha']],
['Fill factor','How full SQL Server packs each index page when it builds the index. Leaving room can mean fewer page splits.',['ixstrategy','splits']],
['Filtered index','An index covering only the rows that match a WHERE condition, so it is smaller and cheaper to keep up to date.',['indexing','ixstrategy']],
['Filtered unique index','A unique index with a WHERE filter, so uniqueness applies only to some rows, such as one active row per loan.',['retention','modelling']],
['Foreign key','A column that must match a key in another table, so a payment cannot point at a loan that does not exist.',['integrity','modelling']],
['Fragmentation','Index pages that are out of order or half empty. Often less harmful than people think, especially on modern storage.',['ixstrategy','splits']],
['Full backup','A copy of the whole database at one moment. Differential and log backups build on it.',['backup']],
['Gaps and islands','A pattern for finding runs of consecutive values (islands) and the breaks between them, such as streaks of on-time payments.',['more','windows']],
['GROUPING SETS','Lets one query return totals at several levels at once, such as per broker, per month and the grand total.',['totals']],
['Hash join','Builds a lookup table in memory from one input, then probes it with the other. Good for large, unsorted inputs.',['joinalgo']],
['Heap','A table with no clustered index, so its rows sit in no particular order.',['indexing','ixstrategy']],
['High availability','Keeping the database running, or quickly restoring it, when hardware or software fails.',['ha']],
['Hint','An instruction in your query that overrides SQL Server’s own choice, such as a join type or an index. Use sparingly.',['joinalgo','locking']],
['Idempotent','Safe to run more than once: the second run changes nothing. Deploy scripts should be written this way.',['deploy','datafix']],
['Identity','A column that numbers new rows automatically, such as 1, 2, 3. The numbers can have gaps.',['features','modelling']],
['INCLUDE column','A column stored in an index only to be read, not searched or sorted on. It lets the index cover more queries cheaply.',['indexing','ixstrategy']],
['Index','A sorted lookup structure on one or more columns, like the index of a book, so SQL Server can find rows without reading the whole table.',['indexing']],
['Index scan','Reading all (or a big range of) an index. Fine for large results, wasteful when you wanted one row.',['plans','sargable']],
['Index seek','Jumping straight to the matching rows through an index, like opening a book at the right page.',['plans','sargable']],
['INNER JOIN','Combines two tables and keeps only the rows that have a match on both sides.',['joins']],
['INTERSECT','Returns only the rows that appear in both queries, with duplicates removed.',['setops']],
['Isolation level','A setting for how much one transaction can see of another’s unfinished changes. Higher levels are safer but block more.',['locking','transactions']],
['JSON','A text format for structured data. SQL Server can read it into rows with OPENJSON and build it with FOR JSON.',['json','features']],
['Junction table','A table that links two others in a many-to-many relationship, such as LoanBorrower joining loans and borrowers.',['modelling','joins']],
['Key lookup','An extra trip to the main table to fetch columns the index did not hold. Many of them slow a query down.',['indexing','plans']],
['Keyset paging','Paging by remembering the last key seen and asking for rows after it, instead of skipping with OFFSET. Stays fast on deep pages.',['more']],
['Ledger table','A table with tamper-evident history: changes are cryptographically chained so edits to past data can be detected. SQL Server 2022 and later.',['history']],
['LEFT JOIN','Keeps every row from the left table, and fills the right side with NULL when nothing matches.',['joins','nulls']],
['Listener','A single network name for an availability group that always points at the current primary server.',['ha']],
['Lock','A marker SQL Server puts on data while a query uses it, so two sessions don’t clash.',['locking']],
['Lock escalation','When a statement holds too many small locks, SQL Server swaps them for one lock on the whole table.',['locking']],
['Lost update','Two people read the same row, both change it, and the second save silently overwrites the first.',['lostupdates','more']],
['Memory grant','The slice of memory SQL Server reserves for a query to sort or hash. Too small and it spills to disk.',['spills']],
['MERGE','One statement that inserts, updates or deletes depending on whether rows match. Powerful, but has known pitfalls.',['transactions','patterns']],
['Merge join','Walks two inputs that are already sorted on the join column in step. Very fast when the sort is free.',['joinalgo']],
['Missing index suggestion','A hint from SQL Server about an index that might help. Treat it as a clue to investigate, not an order.',['ixstrategy']],
['Natural key','A key made from real-world data, such as an email address or licence number, instead of an invented number.',['modelling','mindset']],
['Nested loops join','For each row from one input, looks up matches in the other. Best when one side is small and the other is indexed.',['joinalgo']],
['Nonclustered index','A separate sorted copy of some columns that points back to the table rows. A table can have many.',['indexing','ixstrategy']],
['Normal forms (1NF, 2NF, 3NF)','Levels of tidy design: 1NF has one value per cell, 2NF has no part-of-key facts, 3NF has no facts about non-key columns.',['modelling']],
['Normalisation','Splitting data into separate tables so each fact is stored once and can be changed in one place.',['modelling','mindset']],
['NULL','A marker meaning "no value" or "unknown", not zero and not an empty string. NULL = NULL is not true.',['nulls']],
['OFFSET / FETCH','Skips some rows and then takes a set number, used for paging. Gets slower the deeper you page.',['more','order']],
['OUTPUT clause','Returns the rows an INSERT, UPDATE or DELETE just changed, including old and new values, without a second query.',['patterns','datafix']],
['Ownership chaining','If a procedure and the table it touches have the same owner, SQL Server skips the table permission check for the caller.',['security']],
['Parameter sniffing','SQL Server builds a plan using the first parameter values it sees, then reuses it. Great for some values, terrible for others.',['sniffing']],
['Partitioning','Splitting one big table into chunks (partitions), usually by date, so old data can be switched out quickly.',['partitioning']],
['Period columns','Two datetime2 columns holding when a row version became valid and when it stopped, used by temporal tables.',['history']],
['Plan cache','Memory where SQL Server keeps compiled plans so it can reuse them instead of working out a new one each time.',['sniffing','plans']],
['Point-in-time restore','Restoring a database to an exact moment, such as just before a mistaken DELETE. Needs the full recovery model and log backups.',['backup']],
['Primary key','The column (or columns) that uniquely identifies each row. It cannot be NULL or repeat.',['integrity','modelling']],
['Purge','Permanently delete rows once they are no longer needed or allowed to be kept.',['retention','batching']],
['Query Store','A built-in recorder that saves query plans and their run statistics over time, so you can spot regressions and force a good plan.',['querystore']],
['Quorum','The majority vote that tells a cluster which nodes are allowed to run things, which prevents two servers both acting as primary.',['ha']],
['RCSI','Read Committed Snapshot Isolation: readers see the last committed version of a row instead of waiting for writers to finish.',['transactions','locking']],
['Recovery model','Database setting (Simple, Full or Bulk-logged) deciding how much the log keeps and so what restores are possible.',['backup']],
['Recursive CTE','A CTE that refers to itself, repeating until no new rows appear. Used to walk hierarchies such as manager chains.',['more','ctes']],
['Retention policy','A written rule for how long each kind of data is kept before it is archived, anonymised or deleted.',['retention']],
['Rollback','Cancelling a transaction and undoing all its changes.',['transactions','errors']],
['ROLLUP','A GROUP BY option that adds subtotals and a grand total, working from the right-most column up.',['totals']],
['Row-level security','A feature that quietly filters rows so each user only sees the ones they are allowed to.',['security']],
['ROW_NUMBER','A window function that numbers rows 1, 2, 3 in a chosen order, even when values tie.',['windows','patterns']],
['Rowgroup','A block of up to about one million rows that a columnstore index compresses together.',['columnstore']],
['ROWVERSION','A column SQL Server updates automatically on every change, used to detect that someone else edited the row first.',['lostupdates','more']],
['RPO and RTO','Recovery point objective is how much data you can afford to lose; recovery time objective is how long you can afford to be down.',['backup','ha']],
['Sargable','Written so SQL Server can use an index seek. A function wrapped around the column usually ruins it.',['sargable']],
['Scalar function','A function that returns a single value. Called per row, it can slow big queries a lot.',['ctes','speed']],
['Schema','A named folder inside a database that groups objects such as tables and procedures, like dbo or Sales.',['security']],
['SEQUENCE','A number generator that is its own object, so several tables can share it and you can fetch a number before you insert.',['features','modelling']],
['Snapshot isolation','A mode where a transaction reads a consistent view of the data as of when it began, without taking read locks.',['locking','transactions']],
['Soft delete','Marking a row as deleted, with a flag or date, instead of physically removing it, so it can be restored or audited.',['retention']],
['Spill','When a sort or hash needs more memory than it was granted, so it writes temporary data to tempdb on disk. Much slower.',['spills']],
['Statistics','Small summaries of how values are spread in a column. SQL Server reads them to guess row counts when planning a query.',['statistics']],
['Stored procedure','A saved, named batch of T-SQL that takes parameters. Apps call it instead of sending raw queries.',['procs']],
['Subquery','A query nested inside another query, in the WHERE, SELECT or FROM part.',['semijoins','ctes']],
['Surrogate key','An invented key with no real-world meaning, such as an IDENTITY number, used just to identify a row.',['modelling','mindset']],
['SWITCH','A metadata-only command that moves a whole partition in or out of a table almost instantly.',['partitioning']],
['Synchronous commit','The primary waits until a secondary has hardened the log before saying "committed". No data loss, but slightly slower.',['ha']],
['System-versioned','A temporal table SQL Server manages itself: it copies each old row version into a history table automatically. SQL Server 2016 and later.',['history','features']],
['Table value constructor','The VALUES (…), (…) list that builds rows on the spot: after INSERT, or in FROM as a throwaway table for one query. SQL Server 2008 and later.',['values']],
['Table variable','A variable of type table, written @name. Lives for one batch, and has no statistics, so row guesses are poor on big data.',['tempdata']],
['Table-valued function','A function that returns a table. The inline kind is fast because SQL Server expands it into the calling query.',['ctes']],
['Temp table','A table whose name starts with #. It lives in tempdb, has statistics, and disappears when its procedure or session ends.',['tempdata']],
['tempdb','A shared system database for temporary work: temp tables, sorts, spills and row versions. It is rebuilt every restart.',['tempdata','spills']],
['Temporal table','A table that keeps the history of every change, so you can query it as it looked at any past time. SQL Server 2016 and later.',['history','features']],
['Transaction','A group of statements treated as one unit: COMMIT keeps all the changes, ROLLBACK undoes all of them. A failed statement does not always roll back by itself.',['transactions']],
['Transaction log','The file that records every change before it is made permanent. It powers rollback, crash recovery and log backups.',['backup','transactions']],
['Trigger','Code that runs automatically when rows are inserted, updated or deleted in a table.',['triggers']],
['Trusted constraint','A constraint SQL Server has checked against all rows, so the optimiser can rely on it to make queries faster.',['integrity']],
['TRY / CATCH','A block that runs code and jumps to the CATCH part if an error occurs, so you can handle it instead of crashing.',['errors','transactions']],
['TRY_CAST','Converts a value to a type, but returns NULL instead of an error when it cannot.',['features','types']],
['tSQLt','A free unit-testing framework for SQL Server where tests are written as stored procedures in T-SQL.',['testing']],
['Tuple mover','A background task that compresses full delta store rowgroups into columnstore.',['columnstore']],
['UNION','Stacks the results of two queries and removes duplicate rows. The duplicate check costs a sort or hash.',['setops','speed']],
['UNION ALL','Stacks the results of two queries and keeps every row, duplicates included. Faster than UNION.',['setops','speed']],
['Unique constraint','A rule that no two rows may hold the same value in a column (or group of columns). NULL is allowed once.',['integrity']],
['Unit test','A small automatic check that one piece of code gives the right answer for known input.',['testing']],
['Upsert','Update the row if it exists, otherwise insert it. Needs care to be safe when two sessions run at once.',['transactions','patterns']],
['UTC','The standard world time with no daylight saving. Store times as UTC and convert to local time only when showing them.',['dates']],
['View','A saved query that you can use like a table. It stores the query, not the data.',['ctes']],
['Wait statistics','Counters showing what SQL Server spent time waiting for, such as disk, locks or CPU. A good first clue to a slow server.',['xevents']],
['Window function','A function using OVER that calculates across related rows while keeping every row, such as running totals and rankings.',['windows']],
['WITH TIES','Used with TOP to also return any extra rows tied with the last row, so nobody is unfairly cut off.',['more']],
['XACT_ABORT','A setting that rolls back the whole transaction and stops the batch at the first runtime error. Safer to leave ON.',['transactions','errors']],
['XML','A text format of nested tags. T-SQL has an xml type with methods such as .value() and .nodes() to read it.',['xml']]
];

const GLS_ALL = 'abcdefghijklmnopqrstuvwxyz'.toUpperCase().split('');
let glsQ = '', glsLetter = '';

function glsMatches(q, letter){
  const words = String(q || '').toLowerCase().split(/\s+/).filter(Boolean);
  return GLS_TERMS.filter(t => {
    if (letter && t[0].charAt(0).toUpperCase() !== letter) return false;
    const hay = (t[0] + ' ' + t[1]).toLowerCase();
    return words.every(w => hay.indexOf(w) >= 0);
  });
}
function glsLink(id){ return '<a href="#' + esc(id) + '">' + esc(GLS_LBL[id] || id) + '</a>'; }
function glsEntry(t){
  return '<div class="gls-e"><dt>' + esc(t[0]) + '</dt><dd>' + esc(t[1]) +
    '<span class="gls-see">See: ' + t[2].map(glsLink).join(', ') + '</span></dd></div>';
}
function glsRenderList(rows){
  if (!rows.length) return '<p class="note gls-empty">No terms match. Try a shorter word, or clear the letter filter.</p>';
  let out = '', cur = '';
  rows.forEach(t => {
    const L = t[0].charAt(0).toUpperCase();
    if (L !== cur){ if (cur) out += '</dl>'; cur = L; out += '<h4 class="gls-h" id="gls-' + esc(L) + '">' + esc(L) + '</h4><dl class="gls-dl">'; }
    out += glsEntry(t);
  });
  return out + '</dl>';
}
function glsRenderBar(q){
  const have = new Set(glsMatches(q, '').map(t => t[0].charAt(0).toUpperCase()));
  return GLS_ALL.map(L => {
    const on = have.has(L);
    return '<button type="button" class="gls-l" data-l="' + L + '"' + (on ? '' : ' disabled') + ' aria-pressed="' + (glsLetter === L ? 'true' : 'false') + '">' + L + '</button>';
  }).join('');
}
function glsPaint(){
  const bar = $('#glsBar'), list = $('#glsList'), cnt = $('#glsCount');
  if (!bar || !list || !cnt) return;
  if (glsLetter && !glsMatches(glsQ, glsLetter).length) glsLetter = '';
  const rows = glsMatches(glsQ, glsLetter);
  bar.innerHTML = glsRenderBar(glsQ);
  list.innerHTML = glsRenderList(rows);
  cnt.textContent = rows.length + (rows.length === 1 ? ' term' : ' terms');
}
(function glsInit(){
  const inp = $('#glsSearch'), bar = $('#glsBar'), clr = $('#glsClear');
  if (!inp || !bar) return;
  inp.addEventListener('input', () => { glsQ = inp.value; glsPaint(); });
  bar.addEventListener('click', e => {
    const b = e.target.closest ? e.target.closest('button[data-l]') : null;
    if (!b || b.disabled) return;
    glsLetter = glsLetter === b.dataset.l ? '' : b.dataset.l;
    glsPaint();
  });
  if (clr) clr.addEventListener('click', () => { inp.value = ''; glsQ = ''; glsLetter = ''; glsPaint(); inp.focus(); });
  glsPaint();
})();


/* ---------- reading a new database: map builder model (pure) ---------- */
const RDB_T = [
  {id:'broker', name:'Broker', rows:1240, x:72, y:64, code:3},
  {id:'stage', name:'etl.LoanImport', rows:0, x:210, y:64, code:0, job:true},
  {id:'borrower', name:'Borrower', rows:61500, x:348, y:64, code:5},
  {id:'payment', name:'Payment', rows:1920400, x:72, y:236, code:6, trig:'trg_Payment_AutoSettle'},
  {id:'loan', name:'Loan', rows:48200, x:210, y:236, code:14, trig:'trg_Loan_StatusAudit'},
  {id:'lb', name:'LoanBorrower', rows:73900, x:348, y:236, code:4},
  {id:'fee', name:'Fee', rows:156300, x:72, y:408, code:2},
  {id:'hist', name:'LoanStatusHistory', rows:212800, x:210, y:408, code:1, trigOnly:true},
  {id:'doc', name:'DocumentLink', rows:390700, x:348, y:408, code:1}
];
const RDB_L = [
  {from:'loan', to:'broker', col:'BrokerId', kind:'fk'},
  {from:'lb', to:'loan', col:'LoanId', kind:'fk'},
  {from:'lb', to:'borrower', col:'BorrowerId', kind:'fk'},
  {from:'payment', to:'loan', col:'LoanId', kind:'fk'},
  {from:'hist', to:'loan', col:'LoanId', kind:'fk'},
  {from:'fee', to:'loan', col:'LoanId', kind:'guess', orphans:0},
  {from:'doc', to:'loan', col:'LoanRef', kind:'guess', orphans:3412}
];
const RDB_W = [
  {obj:'dbo.Loan_Create', kind:'procedure', how:'INSERT with a Status value', src:'found by: sys.dm_sql_referenced_entities (is_updated)'},
  {obj:'dbo.Loan_SetStatus', kind:'procedure', how:'UPDATE … SET Status = @Status', src:'found by: sys.dm_sql_referenced_entities (is_updated)'},
  {obj:'DF_Loan_Status', kind:'default', how:'puts “Draft” in when an INSERT leaves Status out', src:'found by: sys.default_constraints'},
  {obj:'dbo.trg_Payment_AutoSettle', kind:'trigger on Payment', how:'sets “Settled” when a payment clears the balance', src:'found by: sys.triggers + dependencies', from:'payment'},
  {obj:'Job “Nightly loan import”, step 2', kind:'Agent job step', how:'MERGE into Loan from etl.LoanImport, sets Status', src:'found by: msdb.dbo.sysjobsteps', from:'stage'}
];
const RDB_TIER = {empty:{w:100, h:58}, tiny:{w:96, h:58}, small:{w:108, h:62}, medium:{w:120, h:68}, large:{w:132, h:78}};
const rdbTier = r => r === 0 ? 'empty' : r < 10000 ? 'tiny' : r < 100000 ? 'small' : r < 1000000 ? 'medium' : 'large';
const rdbById = id => RDB_T.filter(t => t.id === id)[0];
// the order each step reveals its items
const RDB_ORD = {
  1: RDB_T.slice().sort((a, b) => b.rows - a.rows).map(t => t.id),
  2: RDB_L.map((l, i) => i),
  3: RDB_T.slice().sort((a, b) => b.code - a.code).map(t => t.id),
  4: RDB_W.map((w, i) => i)
};
const rdbN = s => RDB_ORD[s].length;
// what is visible at step s with k items of that step revealed
function rdbMState(s, k){
  const upto = (st, n) => st < s ? RDB_ORD[st] : st === s ? RDB_ORD[st].slice(0, n) : [];
  return {s, k, cards:upto(1, k), links:upto(2, k), badges:upto(3, k), writers:upto(4, k)};
}
function rdbMStats(st){
  const s = st.s;
  if (s === 1){
    const ts = st.cards.map(rdbById);
    const big = ts.slice().sort((a, b) => b.rows - a.rows)[0];
    return [['Tables', String(ts.length)], ['Rows', fmt(ts.reduce((a, t) => a + t.rows, 0))],
      ['Biggest', big ? big.name : '-'], ['Empty', String(ts.filter(t => t.rows === 0).length)]];
  }
  if (s === 2){
    const ls = st.links.map(i => RDB_L[i]), g = ls.filter(l => l.kind === 'guess');
    const touched = {}; ls.forEach(l => { touched[l.from] = 1; touched[l.to] = 1; });
    return [['Foreign keys', String(ls.length - g.length)], ['Guessed', String(g.length)],
      ['Guesses proven', String(g.filter(l => l.orphans === 0).length)], ['Islands', String(RDB_T.filter(t => !touched[t.id]).length)]];
  }
  if (s === 3){
    const ts = st.badges.map(rdbById), top = ts[0];
    return [['Triggers', String(ts.filter(t => t.trig).length)], ['Most code', top ? top.name + ' · ' + top.code : '-'],
      ['No code', String(ts.filter(t => t.code === 0).length)], ['Trigger-only', String(ts.filter(t => t.trigOnly).length)]];
  }
  const ws = st.writers.map(i => RDB_W[i]);
  return [['Writers', String(ws.length)], ['Procedures', String(ws.filter(w => w.kind === 'procedure').length)],
    ['Hidden', String(ws.filter(w => w.from).length)], ['Defaults', String(ws.filter(w => w.kind === 'default').length)]];
}
const RDB_MV = {
  1:{c:'', t:'9 tables, 2,865,040 rows. The biggest is Payment, but Loan has only 48,200 rows: the most important table is rarely the biggest. etl.LoanImport is empty, which does not mean it is dead. Next: who points to whom.'},
  2:{c:'', t:'5 foreign keys from sys.foreign_keys, and 4 of them touch Loan: Loan is the centre. Fee and DocumentLink have no FK, so their links are guesses. Fee.LoanId has 0 orphans, so that link is almost certainly real. DocumentLink.LoanRef has 3,412 orphans out of 390,700 rows: ask before you join on it. etl.LoanImport links to nothing: an island.'},
  3:{c:'bad', t:'Loan is touched by 14 procs, views and functions, and it has a trigger. Payment has one too, so inserting a payment can change other tables. LoanStatusHistory is written only by trg_Loan_StatusAudit, so no proc explains its rows. etl.LoanImport has no code at all: it is used by an Agent job, which lives in msdb.'},
  4:{c:'good', t:'5 things write Loan.Status, and only 2 are procedures you would find first. A trigger on another table and a nightly job step change it too, and a default fills it when an INSERT leaves it out. Every one of those writes also fires trg_Loan_StatusAudit, which adds a LoanStatusHistory row.'}
};
// where a line from card a toward card b leaves a's rectangle
function rdbEdge(a, b, gap){
  const sa = RDB_TIER[rdbTier(a.rows)], dx = b.x - a.x, dy = b.y - a.y;
  const t = Math.min(dx ? (sa.w / 2 + gap) / Math.abs(dx) : Infinity, dy ? (sa.h / 2 + gap) / Math.abs(dy) : Infinity);
  return [Math.round((a.x + dx * t) * 10) / 10, Math.round((a.y + dy * t) * 10) / 10];
}

/* ---------- reading a new database: map builder UI ---------- */
function rdbMSvg(st){
  const fresh = st.k > 0 ? {kind:st.s, item:RDB_ORD[st.s][st.k - 1]} : null;
  const isNew = (kind, item) => fresh && fresh.kind === kind && fresh.item === item ? ' rdb-new' : '';
  const w4 = st.s === 4, wr = st.writers.map(i => RDB_W[i]);
  const hot = {}; wr.forEach(w => { if (w.from) hot[w.from] = 1; });
  let h = '<defs>' + ['fk', 'guess', 'wr'].map(k => '<marker id="rdbA' + k + '" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse"><path class="rdb-ah-' + k + '" d="M0 0L10 5L0 10z"/></marker>').join('') + '</defs>';
  st.links.forEach(i => {
    const l = RDB_L[i], a = rdbById(l.from), b = rdbById(l.to), p = rdbEdge(a, b, 2), q = rdbEdge(b, a, 4);
    h += '<line class="rdb-ln rdb-' + l.kind + (w4 ? ' rdb-dim' : '') + isNew(2, i) + '" x1="' + p[0] + '" y1="' + p[1] + '" x2="' + q[0] + '" y2="' + q[1] + '" marker-end="url(#rdbA' + l.kind + ')"/>';
    if (l.kind === 'guess'){
      const mx = (p[0] + q[0]) / 2, my = (p[1] + q[1]) / 2;
      h += '<text class="rdb-lb' + (w4 ? ' rdb-dim' : '') + isNew(2, i) + '" x="' + mx + '" y="' + (my + 14) + '" text-anchor="middle">' + esc(l.col + ' · ' + fmt(l.orphans) + ' orphans') + '</text>';
    }
  });
  wr.forEach((w, i) => {
    if (!w.from) return;
    const a = rdbById(w.from), b = rdbById('loan'), p = rdbEdge(a, b, 2), q = rdbEdge(b, a, 4);
    const ox = w.from === 'payment' ? 0 : 14, oy = w.from === 'payment' ? -12 : 0;
    h += '<line class="rdb-ln rdb-wr' + isNew(4, i) + '" x1="' + (p[0] + ox) + '" y1="' + (p[1] + oy) + '" x2="' + (q[0] + ox) + '" y2="' + (q[1] + oy) + '" marker-end="url(#rdbAwr)"/>';
    h += '<text class="rdb-lb rdb-lbw' + isNew(4, i) + '" x="' + ((p[0] + q[0]) / 2 + ox + (w.from === 'stage' ? 30 : 0)) + '" y="' + ((p[1] + q[1]) / 2 + oy - 6) + '" text-anchor="middle">' + (w.from === 'payment' ? 'trigger' : 'job step') + '</text>';
  });
  st.cards.forEach(id => {
    const t = rdbById(id), tier = rdbTier(t.rows), sz = RDB_TIER[tier], x = t.x - sz.w / 2, y = t.y - sz.h / 2;
    const badge = st.badges.indexOf(id) >= 0;
    const cls = 'rdb-card rdb-' + tier + (badge && t.trig ? ' rdb-trg' : '') + (w4 && id === 'loan' ? ' rdb-focus' : '') + (w4 && hot[id] ? ' rdb-hot' : '') + (w4 && id !== 'loan' && !hot[id] ? ' rdb-dim' : '') + isNew(1, id);
    h += '<g class="' + cls + '"><rect x="' + x + '" y="' + y + '" width="' + sz.w + '" height="' + sz.h + '" rx="8"/>' +
      '<text class="rdb-nm" x="' + t.x + '" y="' + (y + 18) + '" text-anchor="middle">' + esc(t.name) + '</text>' +
      '<text class="rdb-rw" x="' + t.x + '" y="' + (y + 33) + '" text-anchor="middle">' + esc(fmt(t.rows) + ' rows') + '</text>';
    if (badge){
      const txt = t.job ? '0 code · job' : t.trigOnly ? t.code + ' code (trigger)' : t.code + ' code' + (t.trig ? ' + trigger' : '');
      h += '<text class="rdb-bd' + isNew(3, id) + '" x="' + t.x + '" y="' + (y + 49) + '" text-anchor="middle">' + esc(txt) + '</text>';
    }
    h += '</g>';
  });
  return h;
}
const rdbCell = (k, v) => '<div><div class="k">' + esc(k) + '</div><div class="v">' + esc(v) + '</div></div>';
function rdbMPaint(st){
  $('#rdbMS').innerHTML = rdbMSvg(st);
  $('#rdbMW').innerHTML = st.writers.map((i, n) => {
    const w = RDB_W[i];
    return '<li class="' + (n === st.writers.length - 1 && st.s === 4 ? 'rdb-new' : '') + (w.from ? ' rdb-wh' : '') + '"><b>' + esc(w.obj) + '</b> <span class="pill' + (w.from ? ' bad' : w.kind === 'default' ? ' hot' : '') + '">' + esc(w.kind) + '</span><span>' + esc(w.how) + '</span><span class="rdb-src">' + esc(w.src) + '</span></li>';
  }).join('');
  $('#rdbMT').innerHTML = rdbMStats(st).map(c => rdbCell(c[0], c[1])).join('');
  const done = st.k === rdbN(st.s), v = RDB_MV[st.s];
  $('#rdbMV').className = 'verdict' + (done && v.c ? ' ' + v.c : '');
  $('#rdbMV').textContent = done ? v.t : 'Running step ' + st.s + '…';
}
const RDB_PACE = {1:220, 2:420, 3:220, 4:650};
let rdbMGen = 0;
async function rdbMRun(s){
  const g = ++rdbMGen;
  for (let k = 1; k <= rdbN(s); k++){
    rdbMPaint(rdbMState(s, k));
    await wait(RDB_PACE[s]);
    if (g !== rdbMGen) return;
  }
}
seg($('#rdbMB'), v => { rdbMRun(+v); });
rdbMPaint(rdbMState(1, rdbN(1)));

/* ---------- reading a new database: where is this column written? (pure) ---------- */
// d = found by dependencies, t = found by text search, j = Agent job step (msdb), r = app repo, fp = false hit of text search
const RDB_C = {
  'Loan.Status':[
    {o:'dbo.Loan_Create', k:'procedure', a:'W', d:1, t:1},
    {o:'dbo.Loan_SetStatus', k:'procedure', a:'W', d:1, t:1},
    {o:'dbo.trg_Payment_AutoSettle', k:'trigger', a:'W', d:1, t:1},
    {o:'dbo.vw_LoanPipeline', k:'view', a:'R', d:1, t:1},
    {o:'dbo.Report_Arrears', k:'procedure', a:'R', d:1, t:1},
    {o:'Job “Nightly loan import”, step 2', k:'Agent job step', a:'W', j:1},
    {o:'dbo.Admin_SetField', k:'procedure', a:'W', dyn:'param'},
    {o:'LoanService.cs', k:'app code', a:'W', r:1},
    {o:'dbo.Broker_List', k:'procedure', a:'R', fp:'reads Broker.Status, a different column with the same name'}],
  'Loan.Balance':[
    {o:'dbo.Loan_ApplyPayment', k:'procedure', a:'W', d:1, t:1},
    {o:'dbo.Loan_Recalc', k:'procedure', a:'W', t:1, dyn:'literal'},
    {o:'dbo.fn_LoanArrears', k:'function', a:'R', d:1, t:1},
    {o:'dbo.vw_LoanPipeline', k:'view', a:'R', d:1, t:1},
    {o:'dbo.trg_Payment_AutoSettle', k:'trigger', a:'R', d:1, t:1},
    {o:'Job “Month-end interest”, step 1', k:'Agent job step', a:'W', j:1},
    {o:'dbo.Broker_Commission', k:'procedure', a:'R', fp:'only says “Balance” in a comment'}],
  'Borrower.Email':[
    {o:'dbo.Borrower_Save', k:'procedure', a:'W', d:1, t:1},
    {o:'dbo.Borrower_Get', k:'procedure', a:'R', d:1, t:1},
    {o:'dbo.vw_BorrowerContact', k:'view', a:'R', d:1, t:1},
    {o:'Job “CRM sync”, step 1', k:'Agent job step', a:'W', j:1},
    {o:'BorrowerController.cs (ORM)', k:'app code', a:'W', r:1},
    {o:'dbo.Broker_Save', k:'procedure', a:'W', fp:'writes Broker.Email, not Borrower.Email'}],
  'Payment.Amount':[
    {o:'dbo.Loan_ApplyPayment', k:'procedure', a:'W', d:1, t:1},
    {o:'dbo.Payment_Reverse', k:'procedure', a:'W', d:1, t:1},
    {o:'dbo.trg_Payment_AutoSettle', k:'trigger', a:'R', d:1, t:1},
    {o:'dbo.Report_Collections', k:'procedure', a:'R', d:1, t:1},
    {o:'dbo.Import_BankFile', k:'procedure', a:'W', dyn:'param'},
    {o:'BankFeed.dtsx (SSIS package)', k:'ETL package', a:'W', r:1}]
};
const rdbFound = (ref, m) => m === 'dep' ? !!ref.d : m === 'text' ? !!ref.t : !!(ref.d || ref.t || ref.j || ref.r);
// rows a method shows: every real reference (found or missed), plus text-search false hits
function rdbWRows(col, m){
  return RDB_C[col].filter(ref => !ref.fp || m !== 'dep').map(ref => {
    const res = ref.fp ? 'fp' : rdbFound(ref, m) ? 'found' : 'missed';
    let note = '';
    if (ref.fp) note = 'Text match only: ' + ref.fp + '.';
    else if (ref.dyn === 'param') note = 'Dynamic SQL: the table and column names arrive as parameters at run time, so no search sees them. Search for callers of this proc, or trace it live.';
    else if (ref.dyn === 'literal') note = res === 'found' ? 'Dynamic SQL in a string: found only because the string spells the column out.' : 'Dynamic SQL in a string: dependency tracking can’t look inside strings.';
    else if (res === 'missed' && ref.j) note = 'Lives in msdb.dbo.sysjobsteps, not in this database’s code.';
    else if (res === 'missed' && ref.r) note = 'Lives in the app repo, outside the database.';
    else if (res === 'found' && m === 'all' && ref.j) note = 'Found in msdb.dbo.sysjobsteps.';
    else if (res === 'found' && m === 'all' && ref.r) note = 'Found by searching the app repo.';
    return {o:ref.o, k:ref.k, a:ref.a, res, note};
  });
}
function rdbWStats(col, m){
  const refs = RDB_C[col].filter(r => !r.fp), w = refs.filter(r => r.a === 'W');
  const found = refs.filter(r => rdbFound(r, m));
  return {real:refs.length, found:found.length, missed:refs.length - found.length,
    fp:m === 'dep' ? 0 : RDB_C[col].filter(r => r.fp).length,
    writers:w.length, wFound:w.filter(r => rdbFound(r, m)).length,
    missedNames:refs.filter(r => !rdbFound(r, m)).map(r => r.o), hidden:refs.filter(r => r.dyn === 'param').map(r => r.o)};
}
function rdbWVerdict(col, m){
  const s = rdbWStats(col, m), wTxt = s.wFound + ' of ' + s.writers + ' writers';
  if (m === 'dep') return {c:'bad', t:'Dependencies found ' + s.found + ' of ' + s.real + ' references and ' + wTxt + '. Clean results with no false hits, but every miss is outside the database’s code or hidden in dynamic SQL: ' + s.missedNames.join(', ') + '.'};
  if (m === 'text') return {c:'bad', t:'Text search found ' + s.found + ' of ' + s.real + ' references and ' + wTxt + (s.fp ? ', plus ' + s.fp + ' false hit you must check by hand' : '') + '. It can read dynamic SQL that spells the column out, but job steps and app code are not in sys.sql_modules. Missed: ' + s.missedNames.join(', ') + '.'};
  if (s.missed) return {c:'', t:'Searching everywhere found ' + s.found + ' of ' + s.real + ' references and ' + wTxt + '. Still missed: ' + s.missedNames.join(', ') + '. It builds its SQL from parameters at run time, so only reading its callers or tracing it live (Extended Events) will show it.'};
  return {c:'good', t:'Searching everywhere found all ' + s.real + ' references and ' + wTxt + '. Nothing was missed, but only because you also looked in msdb and the app repo' + (s.fp ? ', and you still had to dismiss ' + s.fp + ' false hit' : '') + '.'};
}
function rdbWQuery(col, m){
  const p = col.split('.'), tb = p[0], c = p[1];
  if (m === 'dep') return "SELECT OBJECT_NAME(o.object_id) AS ObjectName, r.is_selected, r.is_updated\nFROM   sys.objects o\nCROSS APPLY sys.dm_sql_referenced_entities(\n       QUOTENAME(OBJECT_SCHEMA_NAME(o.object_id)) + '.' + QUOTENAME(o.name), 'OBJECT') r\nWHERE  o.type IN ('P', 'TR', 'FN', 'IF', 'TF', 'V')\n  AND  r.referenced_entity_name = '" + tb + "'\n  AND  r.referenced_minor_name  = '" + c + "';";
  const txt = "SELECT OBJECT_NAME(m.object_id) AS ObjectName\nFROM   sys.sql_modules m\nWHERE  m.definition LIKE '%" + c + "%'\n  AND  m.definition LIKE '%" + tb + "%';";
  if (m === 'text') return txt;
  return '-- 1 + 2: dependencies and the text search, then\n' + txt.split('\n')[0] + ' ...\n\n-- 3: Agent job steps\nSELECT j.name, s.step_id, s.step_name\nFROM   msdb.dbo.sysjobs j\nJOIN   msdb.dbo.sysjobsteps s ON s.job_id = j.job_id\nWHERE  s.command LIKE \x27%' + c + "%';\n\n-- 4: search the app repo and ETL packages for \x22" + c + '\x22';
}

/* ---------- reading a new database: where is this column written? UI ---------- */
const RDB_RES = {found:['found', 'good'], missed:['missed', 'bad'], fp:['false hit', 'hot']};
let rdbWGen = 0, rdbWM = 'dep';
function rdbWTable(rows, n){
  return '<thead><tr><th>Object</th><th>Kind</th><th>Reads / writes</th><th>Result</th></tr></thead><tbody>' +
    rows.slice(0, n).map((r, i) => '<tr class="rdb-r-' + r.res + (i === n - 1 ? ' rdb-new' : '') + '"><td><b>' + esc(r.o) + '</b>' + (r.note ? '<span class="rdb-note">' + esc(r.note) + '</span>' : '') + '</td><td>' + esc(r.k) + '</td><td>' + (r.a === 'W' ? '<b class="rdb-w">writes</b>' : 'reads') + '</td><td><span class="pill ' + RDB_RES[r.res][1] + '">' + RDB_RES[r.res][0] + '</span></td></tr>').join('') + '</tbody>';
}
async function rdbWRun(){
  const g = ++rdbWGen, col = $('#rdbWC').value, m = rdbWM, rows = rdbWRows(col, m);
  $('#rdbWQ').innerHTML = hl(rdbWQuery(col, m));
  $('#rdbWS').innerHTML = '';
  $('#rdbWV').className = 'verdict'; $('#rdbWV').textContent = 'Searching…';
  for (let n = 1; n <= rows.length; n++){
    $('#rdbWT').innerHTML = rdbWTable(rows, n);
    await wait(140);
    if (g !== rdbWGen) return;
  }
  const s = rdbWStats(col, m), v = rdbWVerdict(col, m);
  $('#rdbWS').innerHTML = rdbCell('References', String(s.real)) + rdbCell('Found', String(s.found)) + rdbCell('Missed', String(s.missed)) + rdbCell('False hits', String(s.fp));
  $('#rdbWV').className = 'verdict' + (v.c ? ' ' + v.c : ''); $('#rdbWV').textContent = v.t;
}
seg($('#rdbWM'), v => { rdbWM = v; rdbWRun(); });
$('#rdbWC').addEventListener('change', rdbWRun);
rdbWRun();


/* ---------- debugging wrong results: join-by-join row counter (model) ---------- */
const DBG_LOANS = [101, 102, 103, 104];
const DBG_LB = [[101, 1], [101, 2], [102, 3], [103, 4], [103, 5], [104, 6]];
const DBG_BOR = {1:'Ana', 2:'Ben', 3:'Chloe', 4:'Dev', 5:'Eli', 6:'Fay'};
const DBG_PAY = [{id:1, loan:101, amt:500}, {id:2, loan:101, amt:500}, {id:3, loan:103, amt:400},
  {id:4, loan:103, amt:400}, {id:5, loan:103, amt:200}, {id:6, loan:104, amt:300}];
const DBG_TRUE = {loans:DBG_LOANS.length, sum:DBG_PAY.reduce((s, p) => s + p.amt, 0)};
// rows flowing out of each step, built with real nested-loop inner joins
function dbgRows(step){
  if (step === 4) return DBG_LOANS.map(l => {
    const names = DBG_LB.filter(x => x[0] === l).map(x => DBG_BOR[x[1]]).sort();
    return {loan:l, names:names.join(', '), paid:DBG_PAY.filter(p => p.loan === l).reduce((s, p) => s + p.amt, 0)};
  });
  let rows = DBG_LOANS.map(l => ({loan:l}));
  if (step >= 1) rows = [].concat(...rows.map(r => DBG_LB.filter(x => x[0] === r.loan).map(x => Object.assign({}, r, {bid:x[1]}))));
  if (step >= 2) rows = [].concat(...rows.map(r => DBG_BOR[r.bid] ? [Object.assign({}, r, {name:DBG_BOR[r.bid]})] : []));
  if (step >= 3) rows = [].concat(...rows.map(r => DBG_PAY.filter(p => p.loan === r.loan).map(p => Object.assign({}, r, {pid:p.id, amt:p.amt}))));
  return rows;
}
function dbgCount(step){
  const rows = dbgRows(step), loans = new Set(rows.map(r => r.loan)).size;
  const sum = step === 4 ? rows.reduce((s, r) => s + r.paid, 0) : step === 3 ? rows.reduce((s, r) => s + r.amt, 0) : null;
  return {rows:rows.length, loans, sum};
}
// red flags for a step: rows jumped / loans dropped vs the step before, sum off vs the trusted total
function dbgFlags(step){
  const c = dbgCount(step), p = step > 0 && step < 4 ? dbgCount(step - 1) : null;
  return {jump:!!p && c.rows > p.rows, drop:c.loans < DBG_TRUE.loans, off:c.sum !== null && c.sum !== DBG_TRUE.sum};
}
const DBG_STEP = ['FROM Loan', '+ LoanBorrower', '+ Borrower', '+ Payment', 'Fixed'];
const DBG_V = [
  'Driving table: 4 rows, 4 loans. One row per loan, which is what the report is about. Write these numbers down: every later step is compared with them.',
  'Rows jumped from 4 to 6, but loans stayed at 4. Loans 101 and 103 each have two borrowers, so each loan now appears twice. That is fan-out: fine for a list of borrowers, dangerous for anything you SUM later.',
  'No change: 6 rows, 4 loans. Each LoanBorrower row finds exactly one Borrower. Joining towards the “one” side never multiplies rows.',
  'Two leaks at once. Rows jumped from 6 to 11: every payment is repeated once per borrower, so loans 101 and 103 count 2,000 instead of 1,000 and the total is 4,300, not 2,300. And loans dropped from 4 to 3: loan 102 has no payments, so the inner JOIN threw it away.',
  'Fixed: 4 rows, 4 loans, 2,300 paid, matching the trusted totals. Payments and borrower names are each squashed to one row per loan before the join, so nothing multiplies, and the LEFT JOIN keeps loan 102 with 0 paid.'];
const DBG_Q = ['SELECT l.LoanId', '     , lb.BorrowerId', '     , b.FullName', '     , p.PaymentId, p.Amount'];
const DBG_F = ['FROM   dbo.Loan AS l', 'JOIN   dbo.LoanBorrower AS lb ON lb.LoanId = l.LoanId', 'JOIN   dbo.Borrower AS b      ON b.BorrowerId = lb.BorrowerId', 'JOIN   dbo.Payment AS p       ON p.LoanId = l.LoanId'];
const DBG_FIX = ['WITH Paid AS (                       -- one row per loan', '    SELECT LoanId, SUM(Amount) AS PaidAmount', '    FROM dbo.Payment GROUP BY LoanId),',
  'Names AS (                           -- one row per loan (STRING_AGG: 2017+)', '    SELECT lb.LoanId, STRING_AGG(b.FullName, \x27, \x27) WITHIN GROUP (ORDER BY b.FullName) AS Borrowers',
  '    FROM dbo.LoanBorrower AS lb', '    JOIN dbo.Borrower AS b ON b.BorrowerId = lb.BorrowerId', '    GROUP BY lb.LoanId)',
  'SELECT l.LoanId, n.Borrowers, ISNULL(p.PaidAmount, 0) AS Paid   -- no payments really is 0 paid', 'FROM      dbo.Loan AS l', 'LEFT JOIN Names AS n ON n.LoanId = l.LoanId', 'LEFT JOIN Paid  AS p ON p.LoanId = l.LoanId;'];
function dbgQuery(step){
  if (step === 4) return DBG_FIX.map(l => hl(l)).join('\n');
  const lines = DBG_Q.slice(0, step + 1).map(l => hl(l)).concat(DBG_F.slice(0, step + 1).map((l, i) => i < step ? hl(l) : step ? '<span class="dbg-new">' + hl(l + ';   -- new') + '</span>' : hl(l + ';')));
  return lines.join('\n');
}
const DBG_COLS = [['LoanId'], ['LoanId', 'BorrowerId'], ['LoanId', 'BorrowerId', 'FullName'], ['LoanId', 'BorrowerId', 'FullName', 'PaymentId', 'Amount'], ['LoanId', 'Borrowers', 'Paid']];
function dbgTable(step, n){
  const rows = dbgRows(step), seenL = {}, seenP = {};
  const head = '<thead><tr>' + DBG_COLS[step].map(c => '<th' + (/Id|Amount|Paid/.test(c) ? ' class="num"' : '') + '>' + c + '</th>').join('') + '</tr></thead>';
  const body = rows.slice(0, n).map(r => {
    const copy = step === 3 ? !!seenP[r.pid] : step >= 1 && step < 4 && !!seenL[r.loan];
    seenL[r.loan] = 1; if (r.pid) seenP[r.pid] = 1;
    const cells = step === 4 ? [r.loan, esc(r.names), fmt(r.paid)] : [r.loan, r.bid, r.name ? esc(r.name) : '', r.pid, r.amt !== undefined ? fmt(r.amt) : ''].slice(0, DBG_COLS[step].length);
    return '<tr class="dbg-r' + (copy ? ' dbg-dup' : '') + '">' + cells.map((v, i) => '<td' + (DBG_COLS[step][i] === 'FullName' || DBG_COLS[step][i] === 'Borrowers' ? '' : ' class="num"') + '>' + v + (copy && i === cells.length - 1 ? ' <span class="dbg-tag">copy</span>' : '') + '</td>').join('') + '</tr>';
  }).join('');
  const kept = new Set(rows.map(r => r.loan));
  const lost = n >= rows.length && step > 0 && step < 4 ? DBG_LOANS.filter(l => !kept.has(l)) : [];
  const drop = lost.map(l => '<tr class="dbg-drop"><td class="num">' + l + '</td><td colspan="' + (DBG_COLS[step].length - 1) + '">no matching Payment row, dropped by the inner JOIN</td></tr>').join('');
  return head + '<tbody>' + body + drop + '</tbody>';
}
const dbgCell = (k, v, c) => '<div><div class="k">' + k + '</div><div class="v"' + (c ? ' style="color:var(--' + c + ')"' : '') + '>' + v + '</div></div>';
function dbgLedger(upto){
  return DBG_STEP.slice(0, upto + 1).map((name, s) => {
    const c = dbgCount(s), f = dbgFlags(s);
    return '<div class="dbg-lr' + (s === upto ? ' dbg-cur' : '') + (s === 4 ? ' dbg-fix' : '') + '"><b>' + esc(name) + '</b>' +
      '<span class="' + (f.jump ? 'dbg-red' : '') + '">' + c.rows + ' rows</span>' +
      '<span class="' + (f.drop ? 'dbg-red' : '') + '">' + c.loans + ' loans</span>' +
      '<span class="' + (f.off ? 'dbg-red' : c.sum !== null ? 'dbg-ok' : '') + '">' + (c.sum === null ? 'SUM –' : 'SUM ' + fmt(c.sum)) + '</span></div>';
  }).join('');
}
function dbgPaint(step, n){
  const c = dbgCount(step), f = dbgFlags(step), done = n >= c.rows;
  const rowsNow = Math.min(n, c.rows);
  $('#dbgJQ').innerHTML = dbgQuery(step);
  $('#dbgJT').innerHTML = dbgTable(step, n);
  $('#dbgJL').innerHTML = dbgLedger(step);
  const sum = c.sum === null ? 'not joined yet' : done ? fmt(c.sum) : '…';
  $('#dbgJS').innerHTML = dbgCell('COUNT(*)', done ? String(c.rows) : String(rowsNow), done && f.jump ? 'bad' : '') +
    dbgCell('COUNT(DISTINCT LoanId)', done ? String(c.loans) : '…', done && f.drop ? 'bad' : done && step === 4 ? 'good' : '') +
    dbgCell('SUM(Amount) · want ' + fmt(DBG_TRUE.sum), sum, done && f.off ? 'bad' : done && c.sum !== null ? 'good' : '');
  $('#dbgJV').className = 'verdict' + (done ? (f.jump || f.drop || f.off ? ' bad' : step === 4 ? ' good' : '') : '');
  $('#dbgJV').textContent = done ? DBG_V[step] : '';
}
let dbgJStep = 0, dbgJGen = 0;
async function dbgShow(step){
  const g = ++dbgJGen, total = dbgRows(step).length;
  dbgJStep = step;
  $$('#dbgJB button').forEach(b => b.setAttribute('aria-pressed', b.dataset.v === String(step) ? 'true' : 'false'));
  for (let n = 0; n <= total; n++){
    dbgPaint(step, n);
    await wait(110);
    if (g !== dbgJGen) return false;
  }
  return true;
}
seg($('#dbgJB'), v => { dbgShow(+v); });
$('#dbgJPlay').addEventListener('click', async () => {
  for (let s = 0; s < DBG_STEP.length; s++){
    if (!await dbgShow(s)) return;
    const g = dbgJGen;
    await wait(1700);
    if (g !== dbgJGen) return;
  }
});
dbgPaint(0, DBG_LOANS.length);

/* ---------- debugging wrong results: suspects triage ---------- */
const DBG_SUS = {
  more:[
    {c:"A one-to-many JOIN is fanning out", w:"A parent row is repeated once per child row (every payment, every borrower).", q:"SELECT LoanId, COUNT(*) AS Copies FROM #Result GROUP BY LoanId HAVING COUNT(*) > 1;", h:"semijoins", l:"EXISTS vs IN vs JOIN"},
    {c:"The join key is not unique", w:"Two brokers share a BrokerCode, so every loan matches both.", q:"SELECT COUNT(*) AS AllRows, COUNT(DISTINCT BrokerCode) AS Codes FROM dbo.Broker;", h:"modelling", l:"Data modelling and keys"},
    {c:"A filter is missing", w:"Closed, cancelled or soft-deleted rows are being counted.", q:"SELECT Status, COUNT(*) AS N FROM #Result GROUP BY Status;", h:"retention", l:"Soft delete and retention"},
    {c:"The table really holds duplicates", w:"An import loaded twice, or a double-click saved the same payment twice.", q:"SELECT LoanId, Amount, PaidOn, COUNT(*) AS N FROM dbo.Payment GROUP BY LoanId, Amount, PaidOn HAVING COUNT(*) > 1;", h:"integrity", l:"Constraints and integrity"},
    {c:"A join condition is missing or OR’d", w:"Every row meets every row: an accidental cross join.", q:"SELECT (SELECT COUNT(*) FROM dbo.Loan) * (SELECT COUNT(*) FROM dbo.Broker) AS IfCrossJoined;", h:"joins", l:"JOINs, visually"}],
  fewer:[
    {c:"An INNER JOIN where the match is optional", w:"Loans with no payment (or no broker) vanish.", q:"SELECT COUNT(*) AS NoPayments FROM dbo.Loan AS l WHERE NOT EXISTS (SELECT 1 FROM dbo.Payment AS p WHERE p.LoanId = l.LoanId);", h:"joins", l:"JOINs, visually"},
    {c:"WHERE undoes a LEFT JOIN", w:"A filter on the right-hand table removes the unmatched rows. Move it into ON and count again.", q:"SELECT COUNT(*) FROM dbo.Loan AS l LEFT JOIN dbo.Broker AS b ON b.BrokerId = l.BrokerId AND b.IsActive = 1;", h:"joins", l:"JOINs, visually"},
    {c:"The date range stops too early", w:"BETWEEN ... '20261130' misses everything after midnight on the 30th.", q:"SELECT COUNT(*) AS LastDayRows FROM dbo.Payment WHERE PaidOn >= '20261130' AND PaidOn < '20261201';", h:"dates", l:"Dates and times"},
    {c:"A NULL in NOT IN, or <> skipping NULLs", w:"One NULL in a NOT IN list returns no rows at all. Status <> 'Closed' also drops rows where Status is NULL.", q:"SELECT COUNT(*) AS NullKeys FROM dbo.Payment WHERE LoanId IS NULL;", h:"nulls", l:"NULL traps"},
    {c:"Text that only looks equal", w:"A leading space, a line break or a case-sensitive collation stops = from matching.", q:"SELECT LoanRef, LEN(LoanRef) AS Chars, DATALENGTH(LoanRef) AS Bytes FROM dbo.Loan WHERE LoanRef LIKE '%1234%';", h:"strings", l:"Strings and collations"}],
  big:[
    {c:"Fan-out before the SUM", w:"Each payment is counted once per borrower (or per any other child row).", q:"SELECT COUNT(*) AS JoinedRows, COUNT(DISTINCT p.PaymentId) AS RealPayments FROM dbo.Loan AS l JOIN dbo.LoanBorrower AS lb ON lb.LoanId = l.LoanId JOIN dbo.Payment AS p ON p.LoanId = l.LoanId;", h:"semijoins", l:"EXISTS vs IN vs JOIN"},
    {c:"Rows that should not count", w:"Reversed, refunded or cancelled payments are still in the sum.", q:"SELECT Status, COUNT(*) AS N, SUM(Amount) AS Total FROM dbo.Payment GROUP BY Status;", h:"explore", l:"Reading a new database"},
    {c:"Duplicate rows in the source", w:"The same payment was saved or imported twice.", q:"SELECT LoanId, Amount, PaidOn, COUNT(*) AS N FROM dbo.Payment GROUP BY LoanId, Amount, PaidOn HAVING COUNT(*) > 1;", h:"integrity", l:"Constraints and integrity"},
    {c:"The date range is too wide", w:"<= '20261201' takes in midnight of the next month, or a UTC shift pulls in extra hours.", q:"SELECT MIN(PaidOn) AS FirstRow, MAX(PaidOn) AS LastRow FROM #Result;", h:"dates", l:"Dates and times"},
    {c:"Signs or units are mixed up", w:"Refunds stored as positive amounts, or some rows in cents.", q:"SELECT TransType, MIN(Amount) AS Lowest, MAX(Amount) AS Highest FROM dbo.Payment GROUP BY TransType;", h:"types", l:"Data types that bite"}],
  small:[
    {c:"Rows dropped by an INNER JOIN or WHERE", w:"Payments whose loan your join or filter throws away never reach the SUM.", q:"SELECT SUM(p.Amount) AS LeftOut FROM dbo.Payment AS p WHERE NOT EXISTS (SELECT 1 FROM dbo.Loan AS l WHERE l.LoanId = p.LoanId AND l.Status = 'Active');", h:"joins", l:"JOINs, visually"},
    {c:"A NULL inside an expression", w:"In SUM(Principal + Fees), one NULL Fees makes that whole row NULL, and SUM skips it.", q:"SELECT COUNT(*) AS NullFees FROM dbo.Payment WHERE Fees IS NULL;", h:"nulls", l:"NULL traps"},
    {c:"Integer maths or an INT variable", w:"5 / 2 is 2, and storing 1234.56 in an INT keeps 1234.", q:"SELECT 5 / 2 AS IntMaths, 5 / 2.0 AS DecimalMaths, CAST(1234.56 AS INT) AS IntDropsCents;", h:"types", l:"Data types that bite"},
    {c:"The date range stops too early", w:"BETWEEN on a column with a time part loses most of the last day.", q:"SELECT MAX(PaidOn) AS LastRowIncluded FROM #Result;", h:"dates", l:"Dates and times"},
    {c:"DISTINCT merged real rows", w:"SUM(DISTINCT Amount), or a DISTINCT before the SUM, turns two real payments of 500 into one.", q:"SELECT COUNT(*) AS AllRows, COUNT(DISTINCT Amount) AS DistinctAmounts FROM dbo.Payment WHERE LoanId = 101;", h:"semijoins", l:"EXISTS vs IN vs JOIN"}],
  nulls:[
    {c:"A LEFT JOIN found no match", w:"Every column from the right-hand table is NULL for that row.", q:"SELECT COUNT(*) AS NoBroker FROM dbo.Loan AS l WHERE NOT EXISTS (SELECT 1 FROM dbo.Broker AS b WHERE b.BrokerId = l.BrokerId);", h:"joins", l:"JOINs, visually"},
    {c:"The value really is NULL in the table", w:"Never filled in. COUNT(col) skips NULLs, so the gap is the NULL count.", q:"SELECT COUNT(*) AS AllRows, COUNT(BrokerId) AS WithBroker FROM dbo.Loan;", h:"explore", l:"Reading a new database"},
    {c:"A NULL glued into text", w:"FirstName + ' ' + MiddleName is NULL when MiddleName is. CONCAT (2012+) treats NULL as empty, and CONCAT_WS (2017+) skips NULLs.", q:"SELECT COUNT(*) AS NoMiddleName FROM dbo.Borrower WHERE MiddleName IS NULL;", h:"nulls", l:"NULL traps"},
    {c:"An aggregate over zero rows", w:"SUM, MIN, MAX or a scalar subquery over no rows gives NULL, not 0.", q:"SELECT COUNT(*) AS PaymentsFound FROM dbo.Payment WHERE LoanId = 102;", h:"nulls", l:"NULL traps"},
    {c:"TRY_CAST gave up", w:"TRY_CAST and TRY_CONVERT (2012+) return NULL for text that will not convert.", q:"SELECT TOP (20) RawAmount FROM dbo.PaymentImport WHERE RawAmount IS NOT NULL AND TRY_CAST(RawAmount AS DECIMAL(12,2)) IS NULL;", h:"types", l:"Data types that bite"}],
  flaky:[
    {c:"TOP or OFFSET without a unique ORDER BY", w:"Tied rows can come back in any order, so a different one makes the cut each run. Add a unique tie-breaker.", q:"SELECT PaidOn, COUNT(*) AS Ties FROM dbo.Payment GROUP BY PaidOn HAVING COUNT(*) > 1;", h:"order", l:"How a query actually runs"},
    {c:"The data really is changing", w:"Users, imports or a job are writing while you compare. Run this twice a minute apart.", q:"SELECT COUNT(*) AS N, MAX(PaidOn) AS Newest FROM dbo.Payment;", h:"locking", l:"Locking and isolation"},
    {c:"NOLOCK or READ UNCOMMITTED", w:"Dirty reads can see rows that are later rolled back, and can miss or double-count rows that move during the scan.", q:"SELECT OBJECT_NAME(object_id) AS ObjectName FROM sys.sql_modules WHERE definition LIKE '%NOLOCK%' OR definition LIKE '%UNCOMMITTED%';", h:"locking", l:"Locking and isolation"},
    {c:"Reading from a replica that is behind", w:"Read-only connections may go to a readable secondary, which can lag the primary.", q:"SELECT @@SERVERNAME AS ServerName, DATABASEPROPERTYEX(DB_NAME(), 'Updateability') AS Mode;", h:"ha", l:"High availability"},
    {c:"“Today” depends on whose clock", w:"GETDATE() is the server’s local time; the app may use UTC, so “today” flips at a different midnight.", q:"SELECT SYSDATETIME() AS ServerLocal, SYSUTCDATETIME() AS Utc, SYSDATETIMEOFFSET() AS WithOffset;", h:"dates", l:"Dates and times"}]
};
const DBG_SYM = {more:'too many rows', fewer:'too few rows', big:'a total that is too big', small:'a total that is too small', nulls:'some values NULL', flaky:'a result that changes between runs'};
function dbgSusItem(s, i){
  return '<li class="dbg-s"><div class="dbg-sh"><span class="dbg-rank">' + (i + 1) + '</span><b>' + esc(s.c) + '</b></div>' +
    '<p>' + esc(s.w) + '</p><pre class="dbg-q"><code>' + hl(s.q) + '</code></pre>' +
    '<a class="dbg-sl" href="#' + s.h + '">' + esc(s.l) + ' →</a></li>';
}
const dbgSusVerdict = k => 'For ' + DBG_SYM[k] + ', start at #1: “' + DBG_SUS[k][0].c + '”. Each check takes seconds. If it finds nothing, cross it off and move to #2.';
let dbgSGen = 0;
async function dbgSusShow(k){
  const g = ++dbgSGen, list = DBG_SUS[k];
  $('#dbgSL').innerHTML = '';
  $('#dbgSV').className = 'verdict'; $('#dbgSV').textContent = '';
  for (let i = 0; i < list.length; i++){
    await wait(i ? 140 : 0);
    if (g !== dbgSGen) return;
    $('#dbgSL').insertAdjacentHTML('beforeend', dbgSusItem(list[i], i));
  }
  $('#dbgSV').textContent = dbgSusVerdict(k);
}
$('#dbgSA').innerHTML = '<b>First, always:</b> is it the same query with the same inputs? Replay the exact call captured in Step 0, and if the app caches results, compare with a direct run. Below, <code>#Result</code> means your query’s output saved with <code>SELECT … INTO #Result</code>.' +
  '<pre class="dbg-q"><code>' + hl("EXEC dbo.Report_Paid @From = '20261101', @To = '20261201';   -- the exact captured call") + '</code></pre>';
seg($('#dbgSB'), dbgSusShow);
dbgSusShow('more');


/* ---------- performance case studies: step stepper ---------- */
const PCS_STAGES = ['sym', 'meas', 'plan', 'root', 'fix', 'prove', 'take'];
const PCS_STAGE_NAMES = ['Symptom', 'Measure', 'Read the plan', 'Root cause', 'Fix', 'Prove', 'Takeaway'];
function pcsStepState(v){
  const i = PCS_STAGES.indexOf(v), all = v === 'all';
  return {i, all, prev:!all && i > 0 ? PCS_STAGES[i - 1] : null, next:!all && i >= 0 && i < PCS_STAGES.length - 1 ? PCS_STAGES[i + 1] : null,
    label:all ? 'All 7 steps' : 'Step ' + (i + 1) + ' of 7 · ' + PCS_STAGE_NAMES[i]};
}
function pcsStep(box, v){
  const s = pcsStepState(v);
  if (!s.all) box.dataset.last = v;
  box.dataset.stage = v;
  $$('.pcs-panel', box).forEach(p => { p.hidden = !s.all && p.dataset.p !== v; });
  $$('.pcs-steps button[data-v]', box).forEach((b, j) => {
    b.setAttribute('aria-pressed', !s.all && b.dataset.v === v ? 'true' : 'false');
    b.classList.toggle('pcs-done', !s.all && j < s.i);
  });
  $('.pcs-prev', box).disabled = !s.prev;
  $('.pcs-next', box).disabled = !s.next;
  $('.pcs-all', box).textContent = s.all ? 'One step at a time' : 'Show all steps';
  $('.pcs-pos', box).textContent = s.label;
}
function pcsMove(box, dir){
  const s = pcsStepState(box.dataset.stage), to = dir < 0 ? s.prev : s.next;
  if (!to) return;
  pcsStep(box, to);
  if (box.getBoundingClientRect().top < 0) box.scrollIntoView({block:'start'});
}
$$('.pcs-case').forEach(box => {
  seg($('.pcs-steps', box), v => pcsStep(box, v));
  $('.pcs-prev', box).addEventListener('click', () => pcsMove(box, -1));
  $('.pcs-next', box).addEventListener('click', () => pcsMove(box, 1));
  $('.pcs-all', box).addEventListener('click', () => pcsStep(box, box.dataset.stage === 'all' ? (box.dataset.last || 'sym') : 'all'));
  pcsStep(box, 'sym');
});

/* ---------- what would you try first? (one per case) ---------- */
// per option: [class, feedback]; class good = removes the cause, mid = works with a catch, bad = misses
const PCS_Q = {
  1:{a:['bad', 'Not this one. There already is a perfect index on LoanRef. The plan scans it because the column is converted on every row, and a second index would be scanned the same way.'],
     b:['good', 'Yes. With matching types nothing wraps the column, so SQL Server can seek straight to the one row. The incoming value is converted once, at the parameter, if at all.'],
     c:['bad', 'Not this one. The statistics are fine. The scan happens because CONVERT_IMPLICIT is applied to the column, and no statistics update can make that predicate seekable.'],
     d:['bad', 'Not this one. A fresh plan every call is still the same scan: the types still don\x27t match, so every compile reaches the same answer and pays for a compile too.']},
  2:{a:['mid', 'It works: every call gets a plan for its own broker. The catch is a compile on each of about 50,000 calls a day. A good fallback, but it treats the symptom: the plan still depends on the value.'],
     b:['bad', 'Not this one. Broker 17 gets fast, and every other broker now reads about 51,000 pages instead of a few hundred. Forcing helps when one plan is best for everyone.'],
     c:['good', 'Yes. With the returned columns in the index there are no Key Lookups, so a seek is the best plan for 38 loans and for 200,000. Nothing is left to sniff wrong.'],
     d:['bad', 'Not this one. It is a coin toss: whoever calls next decides the plan again. And clearing the whole cache makes every query on the server compile again.']},
  3:{a:['bad', 'Not this one. Faster tempdb makes the spill hurt less, but it still spills every month. You would be buying hardware to hide a 1-row guess.'],
     b:['mid', 'It stops the spill, with a catch. A fixed grant ignores how many payments next month has, and booking too much makes other queries queue for memory.'],
     c:['good', 'Yes. A #temp table has statistics, so the SELECT is planned for 1.8 million rows and books enough memory. Give it a clustered key in LoanId order and the Sort disappears too.'],
     d:['bad', 'Not this one. Payment\x27s statistics are fine: the INSERT estimated 1,790,000 rows and got 1,800,000. The 1-row guess is on the table variable, which has no statistics at all.']}
};
const pcsQAnswer = (k, v) => PCS_Q[k][v];
[1, 2, 3].forEach(k => {
  const el = $('#pcsQ' + k), out = $('#pcsQ' + k + 'F');
  seg(el, v => {
    const r = pcsQAnswer(k, v);
    $$('button[data-v]', el).forEach(b => {
      b.classList.remove('pcs-right', 'pcs-wrong', 'pcs-meh');
      if (b.dataset.v === v) b.classList.add(r[0] === 'good' ? 'pcs-right' : r[0] === 'mid' ? 'pcs-meh' : 'pcs-wrong');
    });
    out.className = 'verdict ' + (r[0] === 'mid' ? 'pcs-mid' : r[0]);
    out.textContent = r[1];
  });
});

/* ---------- before/after meter: log scale, 1 to 1,000,000 ---------- */
// [label, unit, before, after], numbers match the STATISTICS IO / TIME output in each case
const PCS_M = {
  1:{m:[['Logical reads', '', 15384, 3], ['CPU time', 'ms', 438, 0], ['Elapsed time', 'ms', 452, 1]],
     pre:'Before: every search scans 2,000,000 index rows because the column is converted on each one. Press Apply the fix.',
     done:'After: an Index Seek reads 3 pages and returns the 1 row. Across 41,200 searches a day that is about 633 million fewer page reads.'},
  2:{m:[['Logical reads', '', 600343, 1540], ['CPU time', 'ms', 1450, 62], ['Elapsed time', 'ms', 1620, 95]],
     pre:'Before: broker 17 runs a plan built for 38 rows, with 200,000 Key Lookups. Press Apply the fix.',
     done:'After: one covering-index seek reads broker 17\x27s 200,000 rows in order, no lookups. Small brokers dropped from 124 reads to 3 as well.'},
  3:{m:[['Logical reads', '', 6102, 6180], ['CPU time', 'ms', 4210, 1180], ['Elapsed time', 'ms', 21700, 1460]],
     pre:'Before: a Sort planned for 1 row gets 1.8 million and spills to tempdb at level 2. Press Apply the fix.',
     done:'After: rows come out of #MonthPay already in LoanId order, so there is no Sort and no spill. Reads barely moved; the waiting on tempdb is what disappeared.'}
};
const PCS_MDEC = 6;
const pcsLg = v => v <= 1 ? 0 : Math.log10(v);
const pcsPct = v => Math.min(100, pcsLg(v) / PCS_MDEC * 100);
function pcsChange(b, a){
  if (a === 0) return 'down to 0: under 1 ms';
  if (a > b) return 'up ' + Math.round((a / b - 1) * 100) + '%: about the same';
  const r = b / a;
  return (r >= 10 ? fmt(Math.round(r)) : r.toFixed(1)) + '× less';
}
const pcsVal = (v, u) => fmt(v) + (u ? ' ' + u : '');
// value at step t (0..1), moving in log space so every decade takes the same time
function pcsAt(b, a, t){
  if (t >= 1) return a;
  if (t <= 0) return b;
  return Math.round(Math.pow(10, pcsLg(b) + (pcsLg(a) - pcsLg(b)) * t));
}
function pcsMRows(k, t){
  return PCS_M[k].m.map(r => {
    const v = pcsAt(r[2], r[3], t), moved = t > 0;
    const ch = t >= 1 ? '<small' + (r[3] > r[2] ? ' class="pcs-up"' : '') + '>' + esc(pcsChange(r[2], r[3])) + '</small>' : '';
    return '<div class="pcs-mrow"><span class="pcs-mk">' + esc(r[0]) + '</span>' +
      '<div class="pcs-mtrack">' + (moved ? '<i class="pcs-mghost" style="left:' + pcsPct(r[2]).toFixed(2) + '%"></i>' : '') +
      '<i class="pcs-mbar' + (t >= 1 ? ' pcs-after' : '') + '" style="width:' + pcsPct(v).toFixed(2) + '%"></i></div>' +
      '<span class="pcs-mv">' + esc(pcsVal(v, r[1])) + ch + '</span></div>';
  }).join('');
}
function pcsMPaint(k, t){
  $('#pcsM' + k + 'B').innerHTML = pcsMRows(k, t);
  const v = $('#pcsM' + k + 'V');
  v.className = 'verdict' + (t >= 1 ? ' good' : t <= 0 ? ' bad' : '');
  v.textContent = t >= 1 ? PCS_M[k].done : t <= 0 ? PCS_M[k].pre : 'Applying the fix...';
}
const pcsMGen = {1:0, 2:0, 3:0};
async function pcsMGo(k){
  const g = ++pcsMGen[k], n = 24;
  for (let i = 1; i <= n; i++){
    const x = i / n, t = i === n ? 1 : 1 - Math.pow(1 - x, 3);   // ease out
    pcsMPaint(k, t);
    if (i === n) break;
    await wait(35);
    if (g !== pcsMGen[k]) return;
  }
}
[1, 2, 3].forEach(k => {
  $('#pcsM' + k + 'Go').addEventListener('click', () => pcsMGo(k));
  $('#pcsM' + k + 'Re').addEventListener('click', () => { pcsMGen[k]++; pcsMPaint(k, 0); });
  pcsMPaint(k, 0);
});


/* ---------- lost updates: two browser tabs (model) ---------- */
const LUP_RV = ['0x00000000000007D1', '0x00000000000007E4', '0x00000000000007F2'];
const lupRvS = i => '0x…' + LUP_RV[i].slice(-4);
const lupSave = (mode, rate, status, rv) => "UPDATE dbo.Loan\nSET    Rate = " + rate + ", Status = '" + status + "'\n" +
  (mode === 'rv' ? 'OUTPUT inserted.RowVer\nWHERE  LoanId = 1042\n  AND  RowVer = ' + LUP_RV[rv] + ';' : 'WHERE  LoanId = 1042;');
const lupTN = mode => mode === 'rv' ? 5 : 4;
// state after n steps; each step mutates s and adds log lines
const LUP_TSTEP = [
  (s) => {
    s.ana.rate = '5.89'; s.ana.chg = ['rate']; s.ana.msg = 'typing…';
    s.log.push({who:'Ana', sql:'-- Ana types 5.89 in the Rate box.\n-- Nothing is sent yet: the row still says 6.19.', out:'editing', c:'info', rc:null});
  },
  (s) => {
    s.ben.status = 'Hardship'; s.ben.chg = ['status']; s.ben.msg = 'typing…';
    s.log.push({who:'Ben', sql:'-- Ben picks Hardship in the Status box.\n-- His Rate box still shows the 6.19 he loaded.', out:'editing', c:'info', rc:null});
  },
  (s, mode) => {
    const rv = mode === 'rv';
    s.log.push({who:'Ana', sql:lupSave(mode, '5.89', 'Active', s.ana.rv), rc:1, out:rv ? '1 row · new RowVer ' + lupRvS(1) : '1 row', c:'ok'});
    s.db = {rate:'5.89', status:'Active', rv:1}; s.hot = ['rate', 'rv'];
    s.ana.chg = []; s.ana.msg = 'saved'; if (rv) s.ana.rv = 1;
  },
  (s, mode) => {
    if (mode !== 'rv'){
      s.log.push({who:'Ben', sql:lupSave(mode, '6.19', 'Hardship', s.ben.rv), rc:1, out:'1 row · overwrote Ana’s rate', c:'bad'});
      s.db = {rate:'6.19', status:'Hardship', rv:2}; s.hot = ['status', 'rv'];
      s.lost = {f:'rate', was:'5.89', by:'Ana'};
      s.ben.chg = []; s.ben.msg = 'saved';
      return;
    }
    s.log.push({who:'Ben', sql:lupSave(mode, '6.19', 'Hardship', s.ben.rv), rc:0, out:'0 rows: RowVer is now ' + lupRvS(1), c:'warn'});
    s.log.push({who:'Ben', sql:"IF @@ROWCOUNT = 0  -- loan 1042 still exists, so it was changed\n    THROW 50409, 'Someone else changed this loan. Reload and try again.', 1;", rc:null, out:'API → 409 Conflict', c:'bad'});
    s.hot = []; s.ben.msg = '409 Conflict';
    s.banner = {c:'bad', t:'409 Conflict: someone changed this loan since you opened it. Your change is not saved yet.'};
  },
  (s, mode) => {
    s.log.push({who:'Ben', sql:'SELECT Rate, Status, RowVer\nFROM   dbo.Loan\nWHERE  LoanId = 1042;', rc:null, out:'5.89 · Active · ' + lupRvS(1), c:'info'});
    s.merge = [
      {f:'Rate', opened:'6.19', mine:'6.19', now:'5.89', take:'5.89', why:'only Ana changed it'},
      {f:'Status', opened:'Active', mine:'Hardship', now:'Active', take:'Hardship', why:'only Ben changed it'}];
    s.log.push({who:'Ben', sql:lupSave(mode, '5.89', 'Hardship', 1), rc:1, out:'1 row · new RowVer ' + lupRvS(2), c:'ok'});
    s.db = {rate:'5.89', status:'Hardship', rv:2}; s.hot = ['status', 'rv'];
    s.ben = {rate:'5.89', status:'Hardship', rv:2, chg:[], msg:'saved after merge'};
    s.banner = {c:'good', t:'Merged and saved: Ana’s rate and Ben’s status are both in the row.'};
  }];
function lupTModel(mode, n){
  const tab = () => ({rate:'6.19', status:'Active', rv:0, chg:[], msg:'opened loan 1042'});
  const s = {db:{rate:'6.19', status:'Active', rv:0}, ana:tab(), ben:tab(), log:[], hot:[], lost:null, banner:null, merge:null};
  for (let i = 0; i < Math.min(n, lupTN(mode)); i++){ s.hot = []; LUP_TSTEP[i](s, mode); }
  const last = s.log.filter(l => l.rc !== null).pop();
  s.rc = last ? last.rc : null;
  s.anaRes = n < 3 ? 'not saved yet' : n < 4 ? 'saved' : s.lost ? 'LOST' : 'kept';
  s.benRes = n < 4 ? 'not saved yet' : mode !== 'rv' ? 'saved' : n < 5 ? 'refused (409)' : 'saved after merge';
  return s;
}
const LUP_TV = {
  none:'Lost update. Both saves said “1 row affected” and nobody saw an error, but the row now has Ben’s status and the old 6.19 rate. Ana’s 5.89 is gone, because Ben’s form sent back the rate he loaded before she saved.',
  rv4:'Nothing was overwritten. Ben sent RowVer ' + lupRvS(0) + ', but Ana’s save had already moved the row to ' + lupRvS(1) + ', so his UPDATE matched 0 rows and the proc threw 50409. Press 5 to reload and merge.',
  rv5:'Both changes kept: rate 5.89 from Ana, status Hardship from Ben. It cost Ben one reload, and no locks were held while either of them was typing.'};
const LUP_THINT = ['Press 1: Ana changes the rate in her tab.', 'Press 2: Ben changes the status in his tab.', 'Press 3: Ana saves first.', 'Press 4: Ben saves, with a form he loaded before Ana’s save.'];
function lupTVerdict(mode, n){
  if (n < 4) return {c:'', t:LUP_THINT[n]};
  if (mode !== 'rv') return {c:'bad', t:LUP_TV.none};
  return n < 5 ? {c:'', t:LUP_TV.rv4} : {c:'good', t:LUP_TV.rv5};
}

/* ---------- lost updates: two browser tabs (UI) ---------- */
const LUP_PILL = {info:'', ok:'good', warn:'hot', bad:'bad', run:'mute'};
const lupWho = w => '<span class="lup-who lup-' + (/B/.test(w) ? 'b' : 'a') + '">' + esc(w) + '</span>';
function lupLogRow(l, fresh){
  return '<div class="lup-row' + (l.c === 'run' ? ' lup-run' : '') + (fresh ? ' lup-fresh' : '') + '">' + lupWho(l.who) + '<pre class="lup-sql">' + hl(l.sql) + '</pre>' +
    '<span class="lup-out">' + (l.rc !== null && l.rc !== undefined ? '<span class="lup-rc">@@ROWCOUNT = ' + l.rc + '</span>' : '') +
    '<span class="pill ' + LUP_PILL[l.c] + '">' + esc(l.out) + '</span></span></div>';
}
function lupField(k, v, cls){ return '<div class="lup-f' + (cls ? ' ' + cls : '') + '"><span>' + k + '</span><b>' + v + '</b></div>'; }
function lupTab(name, t, mode, cls){
  const rv = mode === 'rv' ? esc(lupRvS(t.rv)) : '<i>not sent</i>';
  return '<div class="lup-ch"><span class="lup-dot ' + cls + '"></span>' + esc(name) + '’s tab</div>' +
    lupField('Rate', esc(t.rate), t.chg.indexOf('rate') >= 0 ? 'lup-dirty' : '') +
    lupField('Status', esc(t.status), t.chg.indexOf('status') >= 0 ? 'lup-dirty' : '') +
    lupField('RowVer', rv, mode === 'rv' ? '' : 'lup-off') +
    '<div class="lup-msg' + (t.msg === '409 Conflict' ? ' lup-bad' : '') + '">' + esc(t.msg) + '</div>';
}
function lupDb(s){
  const h = f => s.hot.indexOf(f) >= 0 ? 'lup-new' : '';
  const rate = s.lost ? esc(s.db.rate) + ' <s>' + esc(s.lost.was) + '</s>' : esc(s.db.rate);
  return '<div class="lup-ch"><span class="lup-dot lup-dbd"></span>dbo.Loan · LoanId 1042</div>' +
    lupField('Rate', rate, s.lost ? 'lup-lost' : h('rate')) + lupField('Status', esc(s.db.status), h('status')) + lupField('RowVer', esc(LUP_RV[s.db.rv]), h('rv')) +
    '<div class="lup-msg' + (s.lost ? ' lup-bad' : '') + '">' + (s.lost ? 'Ana’s 5.89 was wiped out' : 'the real row on the server') + '</div>';
}
function lupMerge(m){
  if (!m) return '';
  return '<div class="tbl-wrap"><table class="grid lup-mt"><thead><tr><th>Field</th><th>Ben opened</th><th>Ben typed</th><th>Now in DB</th><th>Merged</th></tr></thead><tbody>' +
    m.map(r => '<tr><td>' + r.f + '</td><td>' + esc(r.opened) + '</td><td>' + esc(r.mine) + '</td><td>' + esc(r.now) + '</td><td class="res">' + esc(r.take) + ' <span class="lup-why">' + esc(r.why) + '</span></td></tr>').join('') + '</tbody></table></div>';
}
const lupCell = (k, v, c) => '<div><div class="k">' + k + '</div><div class="v"' + (c ? ' style="color:var(--' + c + ')"' : '') + '>' + v + '</div></div>';
let lupTMode = 'none', lupTStep = 0, lupTGen = 0, lupTBusy = false;
function lupTPaint(n, pending){
  const s = lupTModel(lupTMode, n);
  $('#lupTA').innerHTML = lupTab('Ana', s.ana, lupTMode, 'lup-a');
  $('#lupTB').innerHTML = lupTab('Ben', s.ben, lupTMode, 'lup-b');
  $('#lupTD').innerHTML = lupDb(s);
  $('#lupTX').className = 'lup-banner' + (s.banner ? ' lup-' + s.banner.c : '');
  $('#lupTX').textContent = s.banner ? s.banner.t : '';
  $('#lupTG').innerHTML = lupMerge(s.merge);
  const from = n && !pending ? lupTModel(lupTMode, n - 1).log.length : 99;
  $('#lupTL').innerHTML = s.log.map((l, i) => lupLogRow(l, i >= from)).join('') + (pending ? lupLogRow({who:pending, sql:'-- sending…', rc:null, out:'running', c:'run'}) : '');
  $('#lupTT').innerHTML = lupCell('Ana’s rate 5.89', s.anaRes, s.anaRes === 'LOST' ? 'bad' : s.anaRes === 'not saved yet' ? '' : 'good') +
    lupCell('Ben’s status Hardship', s.benRes, s.benRes === 'refused (409)' ? 'hot' : s.benRes.indexOf('saved') === 0 ? 'good' : '') +
    lupCell('Last @@ROWCOUNT', s.rc === null ? '–' : String(s.rc), s.rc === 0 ? 'hot' : '');
  const v = lupTVerdict(lupTMode, n);
  $('#lupTV').className = 'verdict' + (v.c ? ' ' + v.c : '');
  $('#lupTV').textContent = v.t;
  for (let i = 1; i <= 5; i++){
    const b = $('#lupTS' + i), next = i === n + 1 && i <= lupTN(lupTMode);
    b.disabled = lupTBusy || !next;
    b.className = next ? 'btn' : 'btn ghost';
    b.hidden = i === 5 && lupTMode !== 'rv';
  }
  $('#lupTP').disabled = lupTBusy || n >= lupTN(lupTMode);
  return s;
}
const LUP_TWHO = ['Ana', 'Ben', 'Ana', 'Ben', 'Ben'];
async function lupTRun(upTo){
  if (lupTStep >= upTo) return;
  const g = ++lupTGen;
  lupTBusy = true;
  while (lupTStep < upTo){
    const k = lupTStep;
    lupTPaint(k, LUP_TWHO[k]);
    await wait(k < 2 ? 500 : 800);
    if (g !== lupTGen) return;
    lupTStep = k + 1;
    if (lupTStep >= upTo) lupTBusy = false;
    lupTPaint(lupTStep);
    if (lupTStep < upTo){ await wait(700); if (g !== lupTGen) return; }
  }
}
function lupTReset(){ lupTGen++; lupTBusy = false; lupTStep = 0; lupTPaint(0); }
seg($('#lupTM'), v => { lupTMode = v; lupTReset(); });
for (let i = 1; i <= 5; i++) $('#lupTS' + i).addEventListener('click', () => { if (!lupTBusy && lupTStep === i - 1) lupTRun(i); });
$('#lupTP').addEventListener('click', () => { if (!lupTBusy) lupTRun(lupTN(lupTMode)); });
$('#lupTR').addEventListener('click', lupTReset);
lupTPaint(0);

/* ---------- lost updates: balance race ---------- */
const LUP_B0 = 100, LUP_BA = 30, LUP_BB = 50;
function lupBModel(mode){
  let bal = LUP_B0;
  const st = [];
  const T = 'dbo.Loan', W = 'WHERE  LoanId = 1042';
  if (mode === 'naive'){
    const a = bal; st.push({who:'A', sql:'SELECT @Bal = RedrawBalance FROM ' + T + '\n' + W + ';', rc:null, out:'@Bal = ' + a, c:'info', bal});
    const b = bal; st.push({who:'B', sql:'SELECT @Bal = RedrawBalance FROM ' + T + '\n' + W + ';', rc:null, out:'@Bal = ' + b, c:'info', bal});
    bal = a - LUP_BA; st.push({who:'A', sql:'UPDATE ' + T + ' SET RedrawBalance = @Bal - ' + LUP_BA + '   -- ' + a + ' - ' + LUP_BA + '\n' + W + ';', rc:1, out:'RedrawBalance = ' + bal, c:'ok', bal});
    bal = b - LUP_BB; st.push({who:'B', sql:'UPDATE ' + T + ' SET RedrawBalance = @Bal - ' + LUP_BB + '   -- ' + b + ' - ' + LUP_BB + '\n' + W + ';', rc:1, out:'RedrawBalance = ' + bal + ': A’s ' + LUP_BA + ' lost', c:'bad', bal});
  } else {
    const up = (who, x, waitFirst) => {
      const ok = bal >= x; if (ok) bal -= x;
      st.push({who, sql:'UPDATE ' + T + '\nSET    RedrawBalance = RedrawBalance - ' + x + '\n' + W + ' AND RedrawBalance >= ' + x + ';', rc:ok ? 1 : 0,
        out:(waitFirst ? 'waited for A’s lock · ' : '') + 'RedrawBalance = ' + bal, c:ok ? 'ok' : 'warn', bal});
    };
    up('A', LUP_BA, false);
    up('B', LUP_BB, true);
  }
  const want = LUP_B0 - LUP_BA - LUP_BB;
  return {steps:st, fin:bal, want, lost:bal - want};
}
const LUP_BV = {
  naive:'Wrong. Both sessions read 100 before either wrote, so B worked out 100 - 50 = 50 and wrote it over A’s 70. The borrower got 80 but the balance only dropped by 50: 30 vanished, with no error anywhere.',
  atomic:'Right. Each UPDATE reads and changes the row in one step while holding its lock, so B waited a moment and then subtracted 50 from A’s 70. 100 - 30 - 50 = 20.'};
let lupBMode = 'naive', lupBGen = 0;
function lupBPaint(n){
  const m = lupBModel(lupBMode), done = n >= m.steps.length, bal = n ? m.steps[Math.min(n, m.steps.length) - 1].bal : LUP_B0;
  $('#lupBL').innerHTML = m.steps.map((s, i) => i < n ? lupLogRow({who:s.who, sql:s.sql, rc:s.rc, out:s.out, c:s.c}, i === n - 1) :
    '<div class="lup-row lup-wait">' + lupWho(s.who) + '<pre class="lup-sql">' + hl(s.sql) + '</pre><span class="lup-out"><span class="pill mute">…</span></span></div>').join('');
  $('#lupBF').style.width = bal + '%';
  $('#lupBF').className = 'lup-mfill' + (done ? (m.lost ? ' lup-mbad' : ' lup-mgood') : '');
  $('#lupBN').textContent = 'RedrawBalance ' + bal;
  $('#lupBS').innerHTML = lupCell('Paid out', String(LUP_BA + LUP_BB)) + lupCell('Should be', String(m.want)) +
    lupCell('Actually is', done ? String(m.fin) : '…', done ? (m.lost ? 'bad' : 'good') : '') + lupCell('Lost', done ? String(m.lost) : '…', done ? (m.lost ? 'bad' : 'good') : '');
  $('#lupBV').className = 'verdict' + (done ? (m.lost ? ' bad' : ' good') : '');
  $('#lupBV').textContent = done ? LUP_BV[lupBMode] : '';
  return m.steps.length;
}
seg($('#lupBM'), v => { lupBMode = v; lupBGen++; lupBPaint(99); });
$('#lupBP').addEventListener('click', async () => {
  const g = ++lupBGen, n = lupBPaint(0);
  for (let i = 1; i <= n; i++){ await wait(900); if (g !== lupBGen) return; lupBPaint(i); }
});
lupBPaint(99);


/* ---------- style guide: before/after formatter (pre-written stages) ---------- */
// « » mark the parts a rule changed; they never split a token
const STY_BEFORE = 'select * from broker a, loan b, Borrower c where b.BrokerId=a.BrokerId\nand b.borrowerid = c.BorrowerId and b.Status=\x27Arrears\x27 AND c.StateCode = \x27NSW\x27\norder by b.Balance DESC';
const STY_STAGES = {
  layout:{name:'Layout', res:'same rows',
    q:'select *\n«from» broker a, loan b, Borrower c\n«where» b.BrokerId = a.BrokerId\n    «and» b.borrowerid = c.BorrowerId\n    «and» b.Status = \x27Arrears\x27\n    «AND» c.StateCode = \x27NSW\x27\n«order by» b.Balance DESC',
    why:'One clause per line, one condition per line, spaces around every =. The eye can now jump straight to the FROM or the WHERE, and changing one filter changes one line.'},
  keywords:{name:'Keywords', res:'same rows',
    q:'«SELECT» * «FROM» «Broker» a, «Loan» b, Borrower c «WHERE» b.BrokerId=a.BrokerId\n«AND» b.«BorrowerId» = c.BorrowerId «AND» b.Status=\x27Arrears\x27 AND c.StateCode = \x27NSW\x27\n«ORDER BY» b.Balance DESC«;»',
    why:'Keywords all in one case, names spelled exactly as declared, and a semicolon at the end. SQL Server never cared about case, but now keywords stand out and the query also works on a case-sensitive database.'},
  aliases:{name:'Aliases', res:'same rows',
    q:'select * from broker «br», loan «l», Borrower «b» where «l».BrokerId=«br».BrokerId\nand «l».borrowerid = «b».BorrowerId and «l».Status=\x27Arrears\x27 AND «b».StateCode = \x27NSW\x27\norder by «l».Balance DESC',
    why:'In the original, b looked like Borrower but was the loan. Now l, b and br say which table every column comes from, without scrolling back to decode letters.'},
  schema:{name:'Schema', res:'same rows',
    q:'select * from «dbo.»broker a, «dbo.»loan b, «dbo.»Borrower c where b.BrokerId=a.BrokerId\nand b.borrowerid = c.BorrowerId and b.Status=\x27Arrears\x27 AND c.StateCode = \x27NSW\x27\norder by b.Balance DESC',
    why:'dbo.Loan names exactly one object. SQL Server skips the default-schema lookup, users with different default schemas can share one cached plan, and readers never wonder which Loan it is.'},
  columns:{name:'Explicit columns', res:'same rows, 4 columns',
    q:'select «b.LoanId, c.FullName as BorrowerName, a.BrokerName, b.Balance» from broker a, loan b, Borrower c where b.BrokerId=a.BrokerId\nand b.borrowerid = c.BorrowerId and b.Status=\x27Arrears\x27 AND c.StateCode = \x27NSW\x27\norder by b.Balance DESC',
    why:'SELECT * returned every column of all three tables. Now readers (and the app) see exactly the four columns that come back, and a column added next year can’t change the result.'},
  joins:{name:'ANSI joins', res:'same rows',
    q:'select * from broker a «inner join» loan b «on» b.BrokerId=a.BrokerId\n«inner join» Borrower c «on» b.borrowerid = c.BorrowerId «where» b.Status=\x27Arrears\x27 AND c.StateCode = \x27NSW\x27\norder by b.Balance DESC',
    why:'Each join now sits next to its own ON, and WHERE holds only the filters. INNER JOIN keeps the same meaning as the comma, and a join that forgets its ON is a syntax error, not a silent cross join.'},
  all:{name:'All six rules', res:'same rows, 4 columns',
    q:'SELECT  l.LoanId,\n        b.FullName AS BorrowerName,\n        br.BrokerName,\n        l.Balance\nFROM dbo.Loan AS l\n    INNER JOIN dbo.Borrower AS b\n        ON b.BorrowerId = l.BorrowerId\n    INNER JOIN dbo.Broker AS br\n        ON br.BrokerId = l.BrokerId\nWHERE l.Status = \x27Arrears\x27\n    AND b.StateCode = \x27NSW\x27\nORDER BY l.Balance DESC;',
    why:'All six together turn a puzzle into a query you can check line by line: what comes back, from where, joined how, filtered by what. It still finds exactly the same loans.'}
};
const styPlain = q => q.replace(/[«»]/g, '');
const styLines = q => styPlain(q).split('\n').length;
const styMarks = q => (q.match(/«/g) || []).length;
// highlight each piece; marked pieces get a <mark>
function styHtml(q){
  return q.split(/(«[^»]*»)/).map(p => p.charAt(0) === '«' ? '<mark class="sty-chg">' + hl(p.slice(1, -1)) + '</mark>' : hl(p)).join('');
}
const styCell = (k, v, c) => '<div><div class="k">' + k + '</div><div class="v"' + (c ? ' style="color:var(--' + c + ')"' : '') + '>' + esc(v) + '</div></div>';
function styFRender(k){
  const s = STY_STAGES[k], n = styMarks(s.q);
  $('#styFC').textContent = 'After: ' + s.name;
  $('#styFQ').innerHTML = styHtml(s.q);
  $('#styFS').innerHTML = styCell('Lines', styLines(STY_BEFORE) + ' → ' + styLines(s.q)) +
    styCell('Changed bits', k === 'all' ? 'whole query' : String(n), 'accent') + styCell('Result', s.res, 'good');
  $('#styFV').className = 'verdict';
  $('#styFV').innerHTML = '<span class="whyline"><b>Why?</b> ' + esc(s.why) + '</span>';
}
seg($('#styFB'), styFRender);
styFRender('layout');

/* ---------- style guide: spot the style issues (pure) ---------- */
// lines: [code, note-if-clean]
const STY_G = {
  lines:[
    ['CREATE OR ALTER PROCEDURE dbo.sp_ArrearsList', ''],
    ['    @b INT', ''],
    ['AS', 'Just structure, nothing to fix.'],
    ['-- 12/03/2021 JS  added broker filter', ''],
    ['-- 02/08/2023 MK  fixed the sorting', ''],
    ['BEGIN', 'Just structure, nothing to fix.'],
    ['    SET NOCOUNT ON;', 'A good first line for any proc, with its semicolon.'],
    ['    SELECT a.LoanId, c.FullName, a.Balance', 'Columns listed and every one qualified: good. The letters a and c are the problem, and they are chosen on line 9.'],
    ['    FROM   dbo.Loan a, dbo.Borrower c', ''],
    ['    WHERE  a.BorrowerId = c.BorrowerId', ''],
    ['      AND  a.BrokerId = @b', ''],
    ['      AND  a.Status = \x27Arrears\x27   -- status is arrears', ''],
    ['    ORDER BY 3 DESC;', ''],
    ['END;', 'Just structure, nothing to fix.']],
  flags:[
    {lines:[1], t:'sp_ prefix on a procedure',
      why:'SQL Server treats sp_ as system procedure and looks in the system databases first, so a Microsoft proc with the same name could run instead of yours.',
      fix:'`dbo.Loan_ListArrears`: entity first, then the action.'},
    {lines:[2, 11], t:'A parameter name that says nothing',
      why:'`@b` could be a borrower, a broker or a balance. Named after the column it filters, `@BrokerId` explains itself in every call.',
      fix:'`@BrokerId INT`: the same name and type as `Loan.BrokerId`.'},
    {lines:[4, 5], t:'Change history in the header',
      why:'source control already records who changed what and when, with the exact diff. This log will go stale, and it never says what the proc is for.',
      fix:'One line of purpose: `-- Arrears loans for one broker, biggest balance first.`'},
    {lines:[9, 10], t:'Comma join with a / c aliases',
      why:'the join condition hides among the filters in WHERE, and a and c mean nothing. Forget line 10 and every loan pairs with every borrower.',
      fix:'`FROM dbo.Loan AS l INNER JOIN dbo.Borrower AS b ON b.BorrowerId = l.BorrowerId`'},
    {lines:[12], t:'A comment that repeats the code',
      why:'`-- status is arrears` says exactly what the code says. It is one more thing to keep true, and it explains nothing.',
      fix:'Delete it, or say something the code can’t: why these rows, which policy.'},
    {lines:[13], t:'ORDER BY a column number',
      why:'`3` means the third column in the SELECT list. Add or move a column and the sort silently changes, and no reader can tell 3 is Balance.',
      fix:'`ORDER BY l.Balance DESC`'}]
};
const styTxt = s => esc(s).replace(/`([^`]+)`/g, '<code>$1</code>');
function styFlagOf(n){
  for (let i = 0; i < STY_G.flags.length; i++) if (STY_G.flags[i].lines.indexOf(n) >= 0) return i;
  return -1;
}
// +1 per issue found, -0.5 per false alarm, never below 0
function styScore(sel){
  const picked = Array.from(sel).map(Number).filter(n => n >= 1 && n <= STY_G.lines.length);
  const hits = [], misses = [];
  STY_G.flags.forEach((f, i) => (f.lines.some(n => picked.indexOf(n) >= 0) ? hits : misses).push(i));
  const falses = picked.filter(n => styFlagOf(n) < 0).sort((a, b) => a - b);
  const total = STY_G.flags.length, points = Math.max(0, hits.length - falses.length * 0.5);
  return {total, hits, misses, falses, picked:picked.length, points, pct:Math.round(100 * points / total)};
}
// state of one line after reveal: hit | miss | false | ok
function styLineState(sel, n){
  const fi = styFlagOf(n), on = Array.from(sel).map(Number).indexOf(n) >= 0;
  if (fi < 0) return on ? 'false' : 'ok';
  return STY_G.flags[fi].lines.some(x => Array.from(sel).map(Number).indexOf(x) >= 0) ? (on ? 'hit' : 'ok') : 'miss';
}
function styGrade(r){
  const f = r.falses.length, fa = f ? ', ' + f + ' false alarm' + (f > 1 ? 's' : '') : '';
  if (!r.picked) return {c:'bad', t:'You didn’t mark any lines, so this is just the answer key. Press Reset and try it yourself.'};
  if (r.hits.length === r.total && !f) return {c:'good', t:'Spotless: all ' + r.total + ' style issues and no false alarms. Your team’s style doc is safe with you.'};
  if (r.pct >= 70) return {c:'good', t:'Sharp eye: ' + r.hits.length + ' of ' + r.total + ' found' + fa + '. ' + (r.misses.length ? 'The cards below cover the rest.' : 'The false-alarm card says why that line is fine.')};
  if (r.pct >= 40) return {c:'sty-mid', t:'Good start: ' + r.hits.length + ' of ' + r.total + ' found' + fa + '. The missed cards below say what to look for.'};
  return {c:'bad', t:'Tricky one: ' + r.hits.length + ' of ' + r.total + ' found' + fa + '. Read the cards, then Reset and try again.'};
}
const styPts = p => String(p).replace('.5', '½').replace(/^0½/, '½');

/* ---------- style guide: spot the style issues (UI) ---------- */
let styGSel = new Set(), styGDone = false, styGGen = 0;
const STY_TAG = {hit:['found', 'good'], miss:['missed', 'bad'], false:['false alarm', 'hot']};
const styPill = (t, c) => '<span class="pill' + (c ? ' ' + c : '') + '">' + esc(t) + '</span>';
function styGCount(){
  $('#styGN').textContent = styGSel.size + ' line' + (styGSel.size === 1 ? '' : 's') + ' marked · ' + STY_G.flags.length + ' issues hidden';
}
function styGRender(){
  $('#styGL').innerHTML = '<div class="sty-lines">' + STY_G.lines.map((l, i) => {
    const n = i + 1, on = styGSel.has(n);
    return '<button type="button" class="sty-ln' + (on ? ' sty-on' : '') + '" data-n="' + n + '" aria-pressed="' + on + '"><span class="sty-no">' + n + '</span><code>' + hl(l[0]) + '</code><span class="sty-tag"></span></button>';
  }).join('') + '</div>';
  $('#styGL').classList.remove('sty-locked');
  $('#styGT').innerHTML = '';
  $('#styGV').className = 'verdict'; $('#styGV').textContent = '';
  $('#styGO').innerHTML = '';
  $('#styGF').hidden = true;
  styGCount();
}
function styGCards(r){
  const items = STY_G.flags.map((f, i) => {
    const found = r.hits.indexOf(i) >= 0;
    return '<div class="sty-r ' + (found ? 'sty-r-hit' : 'sty-r-miss') + '"><div class="sty-rh"><span class="sty-num">' + (i + 1) + '</span>' + styPill(found ? 'found' : 'missed', found ? 'good' : 'bad') +
      '<b>Line ' + f.lines.join(' / ') + ' · ' + esc(f.t) + '</b></div><p><b>Fix:</b> ' + styTxt(f.fix) + '</p>' +
      '<span class="whyline"><b>Why?</b> Because ' + styTxt(f.why) + '</span></div>';
  });
  r.falses.forEach(n => items.push('<div class="sty-r sty-r-false"><div class="sty-rh">' + styPill('false alarm', 'hot') + '<b>Line ' + n + ' is fine</b></div><p>' + styTxt(STY_G.lines[n - 1][1]) + '</p></div>'));
  return items;
}
async function styGReveal(){
  if (styGDone) return;
  const g = ++styGGen, r = styScore(styGSel);
  styGDone = true;
  $('#styGL').classList.add('sty-locked');
  $$('#styGL button.sty-ln').forEach(b => b.setAttribute('aria-disabled', 'true'));
  for (let n = 1; n <= STY_G.lines.length; n++){
    const st = styLineState(styGSel, n), b = $('#styGL .sty-ln[data-n="' + n + '"]');
    if (!STY_TAG[st] || !b) continue;
    b.classList.add('sty-' + st);
    const fi = styFlagOf(n);
    $('.sty-tag', b).innerHTML = (fi >= 0 ? '<span class="sty-num">' + (fi + 1) + '</span>' : '') + styPill(STY_TAG[st][0], STY_TAG[st][1]);
    await wait(140);
    if (g !== styGGen) return;
  }
  // number the found-but-unmarked partner lines too
  STY_G.flags.forEach((f, i) => f.lines.forEach(n => {
    const b = $('#styGL .sty-ln[data-n="' + n + '"]'), t = b && $('.sty-tag', b);
    if (t && !t.innerHTML) t.innerHTML = '<span class="sty-num">' + (i + 1) + '</span>';
  }));
  $('#styGT').innerHTML = styCell('Found', r.hits.length + ' of ' + r.total, r.hits.length ? 'good' : '') + styCell('Missed', String(r.misses.length), r.misses.length ? 'bad' : '') +
    styCell('False alarms', String(r.falses.length), r.falses.length ? 'hot' : '') + styCell('Score', styPts(r.points) + ' / ' + r.total);
  const v = styGrade(r);
  $('#styGV').className = 'verdict ' + v.c; $('#styGV').textContent = v.t;
  $('#styGO').innerHTML = styGCards(r).join('');
  $('#styGF').hidden = false;
}
$('#styGL').addEventListener('click', e => {
  const b = e.target.closest('button.sty-ln');
  if (!b || styGDone) return;
  const n = Number(b.dataset.n);
  if (styGSel.has(n)) styGSel.delete(n); else styGSel.add(n);
  b.classList.toggle('sty-on', styGSel.has(n));
  b.setAttribute('aria-pressed', String(styGSel.has(n)));
  styGCount();
});
$('#styGGo').addEventListener('click', styGReveal);
$('#styGR').addEventListener('click', () => { styGGen++; styGSel = new Set(); styGDone = false; styGRender(); });
styGRender();


/* ---------- VALUES: workbench model (pure) ---------- */
const TVC_LOANS = [{id:101, code:'A'}, {id:102, code:'C'}, {id:103, code:'D'}, {id:104, code:'A'}, {id:105, code:'W'}];
const TVC_STATUS = [['A', 'Active'], ['C', 'Closed'], ['D', 'In default']];
const TVC_PH = [{id:1, name:'Ava', home:'02 9000 1111', homeOk:1, mob:'0400 111 222', mobOk:0},
  {id:2, name:'Ben', home:'03 9555 0000', homeOk:0, mob:'0411 333 444', mobOk:1}];
const TVC_VAL = [{id:201, bank:640000, broker:655000, buy:630000}, {id:202, bank:480000, broker:null, buy:495000},
  {id:203, bank:720000, broker:700000, buy:710000}];
const TVC_D = v => v === null ? null : v.toFixed(2);
const TVC_Q = {
  lookup:'SELECT l.LoanId, l.StatusCode,\n       COALESCE(s.Label, \x27Unknown code\x27) AS StatusLabel\nFROM dbo.Loan AS l\nLEFT JOIN (VALUES (\x27A\x27, \x27Active\x27),\n                  (\x27C\x27, \x27Closed\x27),\n                  (\x27D\x27, \x27In default\x27)) AS s (Code, Label)\n       ON s.Code = l.StatusCode\nORDER BY l.LoanId;',
  unpivot:'SELECT b.BorrowerId, p.Kind, p.Phone, p.Verified\nFROM dbo.Borrower AS b\nCROSS APPLY (VALUES (\x27Home\x27,   b.HomePhone,   b.HomeVerified),\n                    (\x27Mobile\x27, b.MobilePhone, b.MobileVerified))\n            AS p (Kind, Phone, Verified)\nORDER BY b.BorrowerId, p.Kind;',
  max:'SELECT l.LoanId,\n       (SELECT MAX(v.Amount)\n        FROM (VALUES (l.BankValuation),\n                     (l.BrokerEstimate),\n                     (l.PurchasePrice)) AS v (Amount)) AS Highest\nFROM dbo.Loan AS l\nORDER BY l.LoanId;\n-- SQL Server 2022+: GREATEST(l.BankValuation, l.BrokerEstimate, l.PurchasePrice)',
  json:'SELECT a.ApplicantId,\n       JSON_QUERY((\n           SELECT h.Issue, h.IsCurrent\n           FROM (VALUES (1, \x27Arrears\x27,              a.InArrears,       a.ArrearsCurrent),\n                        (2, \x27Hardship application\x27, a.HardshipApplied, a.HardshipCurrent))\n                AS h (SortOrder, Issue, Include, IsCurrent)\n           WHERE h.Include = 1\n           ORDER BY h.SortOrder\n           FOR JSON PATH)) AS CreditHistory\nFROM dbo.Applicant AS a\nWHERE a.ApplicantId = 7\nFOR JSON PATH, WITHOUT_ARRAY_WRAPPER;'
};
const TVC_P = {
  lookup:'The note holds three codes and their words. Each loan looks its code up on the note. Loan 105 has code <code>W</code>, which nobody wrote on the note, so the <code>LEFT JOIN</code> keeps the loan and <code>COALESCE</code> fills in a fallback.',
  unpivot:'For each borrower, SQL Server writes a fresh two-line note: one line for the home phone, one for the mobile, each with its own verified flag (1 = yes). Every line becomes a result row, then the note is thrown away and the next borrower gets a new one.',
  max:'For each loan, the three amounts are copied onto a note as three rows, and <code>MAX</code> picks the biggest. Loan 202 has no broker estimate: that row on the note is NULL, and MAX skips it, just as <code>GREATEST</code> would.',
  json:'Both possible issues are always written on the note, each with an include flag taken from the applicant. Rows whose flag is 0 are crossed out. Whatever is left is packed by <code>FOR JSON PATH</code>. Untick both boxes and nothing is left: the subquery returns NULL and the property disappears.'
};
// a model run: notes are written in order; each note "emits" result rows (hit = note row used)
function tvcModel(mode, o){
  o = o || {};
  if (mode === 'lookup'){
    const hitOf = c => TVC_STATUS.findIndex(s => s[0] === c);
    const res = TVC_LOANS.map(l => { const h = hitOf(l.code); return [String(l.id), l.code, h >= 0 ? TVC_STATUS[h][1] : 'Unknown code']; });
    const miss = TVC_LOANS.filter(l => hitOf(l.code) < 0).length;
    return {q:TVC_Q.lookup, resCols:['LoanId', 'StatusCode', 'StatusLabel'],
      notes:[{cap:'s (Code, Label): written once, read by every loan', cols:['Code', 'Label'], rows:TVC_STATUS.map(r => r.slice()), drop:[false, false, false],
        emit:TVC_LOANS.map((l, i) => ({res:i, hit:hitOf(l.code)}))}],
      res, stats:[['Note rows', String(TVC_STATUS.length), ''], ['Loans out', String(res.length), 'good'], ['Not on the note', String(miss), miss ? 'hot' : 'good']],
      verdict:{c:'', t:'5 loans in, 5 out. Loan 105’s code W isn’t on the note, so LEFT JOIN kept it as "Unknown code". An inner JOIN would have dropped it without a word, and if W is a real status, the note is out of date: time for a real lookup table.'}};
  }
  if (mode === 'unpivot'){
    const notes = [], res = [];
    TVC_PH.forEach(b => {
      const rows = [['Home', b.home, String(b.homeOk)], ['Mobile', b.mob, String(b.mobOk)]];
      const emit = rows.map((r, j) => { res.push([String(b.id)].concat(r)); return {res:res.length - 1, hit:j}; });
      notes.push({cap:'p (Kind, Phone, Verified) for borrower ' + b.id + ' (' + b.name + ')', cols:['Kind', 'Phone', 'Verified'], rows, drop:[false, false], emit});
    });
    return {q:TVC_Q.unpivot, resCols:['BorrowerId', 'Kind', 'Phone', 'Verified'], notes, res,
      stats:[['Borrowers', String(TVC_PH.length), ''], ['Notes written', String(notes.length) + ' × 2 rows', ''], ['Rows out', String(res.length), 'good']],
      verdict:{c:'good', t:'2 borrowers × 2 note rows = 4 rows. Each note row carries two columns at once, the phone and its own verified flag, so they can never be paired up wrongly. UNPIVOT would need one pass per value column.'}};
  }
  if (mode === 'max'){
    const notes = [], res = [];
    let skipped = 0;
    TVC_VAL.forEach(l => {
      const vals = [l.bank, l.broker, l.buy], nn = vals.filter(v => v !== null), mx = nn.length ? Math.max.apply(null, nn) : null;
      skipped += vals.length - nn.length;
      res.push([String(l.id), TVC_D(mx)]);
      notes.push({cap:'v (Amount) for loan ' + l.id + ': BankValuation, BrokerEstimate, PurchasePrice', cols:['Amount'], rows:vals.map(v => [TVC_D(v)]),
        drop:vals.map(v => v === null), emit:[{res:res.length - 1, hit:vals.indexOf(mx)}]});
    });
    return {q:TVC_Q.max, resCols:['LoanId', 'Highest'], notes, res,
      stats:[['Loans', String(TVC_VAL.length), ''], ['Values per note', '3', ''], ['NULLs skipped', String(skipped), skipped ? 'hot' : 'good']],
      verdict:{c:'good', t:'One note per loan, three rows each, and MAX picks the top one. Loan 202’s broker estimate is NULL, so MAX ignores it and the purchase price (495000.00) wins. GREATEST on SQL Server 2022+ gives the same three answers.'}};
  }
  // json: o.arrears / o.hardship are the applicant’s flags
  const cand = [{sort:1, issue:'Arrears', inc:o.arrears ? 1 : 0, cur:'Yes'}, {sort:2, issue:'Hardship application', inc:o.hardship ? 1 : 0, cur:'No'}];
  const kept = cand.filter(c => c.inc === 1).sort((a, b) => a.sort - b.sort);
  const inner = kept.length ? '[' + kept.map(c => '{"Issue":' + JSON.stringify(c.issue) + ',"IsCurrent":' + JSON.stringify(c.cur) + '}').join(',') + ']' : null;
  const doc = '{"ApplicantId":7' + (inner === null ? '' : ',"CreditHistory":' + inner) + '}';
  return {q:TVC_Q.json, resCols:null,
    notes:[{cap:'h (SortOrder, Issue, Include, IsCurrent) for applicant 7', cols:['SortOrder', 'Issue', 'Include', 'IsCurrent'],
      rows:cand.map(c => [String(c.sort), c.issue, String(c.inc), c.cur]), drop:cand.map(c => c.inc !== 1), emit:[]}],
    res:[], inner, doc,
    stats:[['Candidate rows', '2', ''], ['Included', String(kept.length), kept.length ? 'good' : 'hot'], ['CreditHistory', inner === null ? 'omitted' : 'array of ' + kept.length, inner === null ? 'hot' : 'good']],
    verdict:inner === null ? {c:'', t:'No row passed WHERE h.Include = 1, so the FOR JSON subquery returned NULL. JSON_QUERY(NULL) is NULL, and FOR JSON leaves NULL properties out, so the document has no CreditHistory at all. Add INCLUDE_NULL_VALUES if the API wants "CreditHistory":null instead.'} :
      {c:'good', t:kept.length + ' of 2 candidate rows passed the filter and came out as a real JSON array, in SortOrder order, with no hand-built strings.'}};
}

/* ---------- VALUES: workbench UI ---------- */
const tvcCell = v => v === null ? '<span class="nullc">NULL</span>' : esc(v);
const tvcStat = (k, v, c) => '<div><div class="k">' + esc(k) + '</div><div class="v"' + (c ? ' style="color:var(--' + c + ')"' : '') + '>' + esc(v) + '</div></div>';
// st: {note, nRows, dropOn, hit, toss, res, newRes, inner, doc, done}
function tvcWPaint(m, st){
  const n = st.note;
  $('#tvcWC').textContent = n ? n.cap : 'Sticky note';
  $('#tvcWN').className = 'tvc-note' + (st.toss ? ' tvc-toss' : '');
  $('#tvcWN').innerHTML = !n ? '<div class="tvc-empty">(blank)</div>' :
    '<table class="tvc-nt"><thead><tr>' + n.cols.map(c => '<th>' + esc(c) + '</th>').join('') + '</tr></thead><tbody>' +
    n.rows.slice(0, st.nRows).map((r, i) => {
      const cls = (st.dropOn && n.drop[i] ? ' tvc-x' : '') + (i === st.hit ? ' tvc-hit' : '') + (i === st.nRows - 1 && st.fresh ? ' tvc-new' : '');
      return '<tr class="' + cls.trim() + '">' + r.map(c => '<td>' + tvcCell(c) + '</td>').join('') + '</tr>';
    }).join('') + '</tbody></table>';
  const json = !m.resCols;
  $('#tvcWR').hidden = json; $('#tvcWO').hidden = !json;
  $('#tvcWRC').textContent = json ? 'FOR JSON PATH output' : 'Result';
  if (json){
    $('#tvcWO').innerHTML = !st.done ? '<span class="tvc-dim">-- waiting for the note…</span>' :
      '<span class="tvc-dim">-- inner subquery returns:</span>\n' + (m.inner === null ? '<span class="nullc">NULL</span>' : esc(m.inner)) +
      '\n\n<span class="tvc-dim">-- the whole document:</span>\n' + esc(m.doc);
  } else {
    $('#tvcWR').innerHTML = '<table class="grid tvc-res"><thead><tr>' + m.resCols.map(c => '<th>' + esc(c) + '</th>').join('') + '</tr></thead><tbody>' +
      (st.res.length ? st.res.map((r, i) => '<tr' + (i === st.newRes ? ' class="tvc-new"' : '') + '>' + r.map(c => '<td>' + tvcCell(c) + '</td>').join('') + '</tr>').join('') :
        '<tr><td colspan="' + m.resCols.length + '" class="tvc-dim">no rows yet</td></tr>') + '</tbody></table>';
  }
  $('#tvcWS').innerHTML = st.done ? m.stats.map(s => tvcStat(s[0], s[1], s[2])).join('') :
    tvcStat('Note rows', st.nRows ? String(st.nRows) : '-', '') + tvcStat('Rows out', String(st.res.length), '') + tvcStat('Status', 'running', '');
  $('#tvcWV').className = 'verdict' + (st.done && m.verdict.c ? ' ' + m.verdict.c : '');
  $('#tvcWV').textContent = st.done ? m.verdict.t : '';
}
let tvcWMode = 'lookup', tvcWGen = 0;
const tvcWOpts = () => ({arrears:$('#tvcWA').checked, hardship:$('#tvcWH').checked});
function tvcWHead(m){
  $('#tvcWQ').innerHTML = hl(m.q);
  $('#tvcWP').innerHTML = TVC_P[tvcWMode];
  $('#tvcWJ').hidden = tvcWMode !== 'json';
}
// final picture without animation: last note, every result row
function tvcWStill(){
  tvcWGen++;
  const m = tvcModel(tvcWMode, tvcWOpts()), n = m.notes[m.notes.length - 1];
  tvcWHead(m);
  tvcWPaint(m, {note:n, nRows:n.rows.length, dropOn:true, hit:-1, res:m.res.slice(), newRes:-1, done:true});
}
async function tvcWPlay(){
  const g = ++tvcWGen, m = tvcModel(tvcWMode, tvcWOpts()), res = [];
  tvcWHead(m);
  const st = {note:null, nRows:0, res, newRes:-1, hit:-1};
  tvcWPaint(m, st);
  for (let k = 0; k < m.notes.length; k++){
    const n = m.notes[k];
    Object.assign(st, {note:n, nRows:0, dropOn:false, hit:-1, toss:false});
    for (let i = 1; i <= n.rows.length; i++){
      st.nRows = i; st.fresh = true; tvcWPaint(m, st);
      await wait(380); if (g !== tvcWGen) return;
    }
    st.fresh = false;
    if (n.drop.some(Boolean)){
      st.dropOn = true; tvcWPaint(m, st);
      await wait(500); if (g !== tvcWGen) return;
    }
    for (const e of n.emit){
      st.hit = e.hit; res.push(m.res[e.res]); st.newRes = res.length - 1; tvcWPaint(m, st);
      await wait(450); if (g !== tvcWGen) return;
    }
    st.hit = -1; st.newRes = -1;
    if (k < m.notes.length - 1){
      st.toss = true; tvcWPaint(m, st);
      await wait(450); if (g !== tvcWGen) return;
    }
  }
  st.done = true; tvcWPaint(m, st);
}
seg($('#tvcWM'), v => { tvcWMode = v; tvcWPlay(); });
$('#tvcWGo').addEventListener('click', () => tvcWPlay());
[$('#tvcWA'), $('#tvcWH')].forEach(c => c.addEventListener('change', () => tvcWPlay()));
tvcWStill();

/* ---------- VALUES: NULL showdown ---------- */
const TVC_NB = [{id:1, name:'Ava', Home:'02 9000 1111', Work:null, Mobile:'0400 111 222'},
  {id:2, name:'Ben', Home:null, Work:null, Mobile:null},
  {id:3, name:'Chloe', Home:'03 9555 0000', Work:'03 9555 1234', Mobile:'0412 555 678'}];
const TVC_NK = ['Home', 'Work', 'Mobile'];
const TVC_NQ = {
  unpivot:'SELECT u.BorrowerId, u.Kind, u.Phone\nFROM (SELECT BorrowerId, HomePhone AS Home,\n             WorkPhone AS Work, MobilePhone AS Mobile\n      FROM dbo.Borrower) AS b\nUNPIVOT (Phone FOR Kind IN (Home, Work, Mobile)) AS u\nORDER BY u.BorrowerId;',
  values:'SELECT b.BorrowerId, p.Kind, p.Phone\nFROM dbo.Borrower AS b\nCROSS APPLY (VALUES (\x27Home\x27,   b.HomePhone),\n                    (\x27Work\x27,   b.WorkPhone),\n                    (\x27Mobile\x27, b.MobilePhone)) AS p (Kind, Phone)\nORDER BY b.BorrowerId;'
};
// every cell in reading order, and whether this method keeps it
function tvcNRun(how){
  const steps = [], rows = [];
  TVC_NB.forEach((b, bi) => TVC_NK.forEach((k, ki) => {
    const v = b[k], keep = how === 'values' || v !== null;
    if (keep) rows.push([String(b.id), k, v]);
    steps.push({bi, ki, keep, row:keep ? rows.length - 1 : -1});
  }));
  const nulls = steps.filter(s => TVC_NB[s.bi][TVC_NK[s.ki]] === null).length;
  const who = new Set(rows.map(r => r[0])).size;
  return {steps, rows, cells:steps.length, nulls, dropped:steps.filter(s => !s.keep).length, borrowers:who};
}
function tvcNPaint(how, r, upto, cur){
  const done = upto >= r.steps.length, seen = r.steps.slice(0, upto);
  const mark = (bi, ki) => {
    if (cur && cur.bi === bi && cur.ki === ki) return ' class="tvc-cur"';
    const s = seen.filter(x => x.bi === bi && x.ki === ki)[0];
    return !s ? '' : s.keep ? ' class="tvc-kept"' : ' class="tvc-drop"';
  };
  $('#tvcNT').innerHTML = '<thead><tr><th>BorrowerId</th><th>Name</th><th>HomePhone</th><th>WorkPhone</th><th>MobilePhone</th></tr></thead><tbody>' +
    TVC_NB.map((b, bi) => '<tr><td>' + b.id + '</td><td>' + esc(b.name) + '</td>' + TVC_NK.map((k, ki) => '<td' + mark(bi, ki) + '>' + tvcCell(b[k]) + '</td>').join('') + '</tr>').join('') + '</tbody>';
  const n = seen.filter(s => s.keep).length, newest = cur && cur.keep ? cur.row : -1;
  const out = r.rows.slice(0, n + (newest >= 0 ? 1 : 0));
  $('#tvcNR').innerHTML = '<thead><tr><th>BorrowerId</th><th>Kind</th><th>Phone</th></tr></thead><tbody>' +
    (out.length ? out.map((x, i) => '<tr' + (i === newest ? ' class="tvc-new"' : '') + '>' + x.map(c => '<td>' + tvcCell(c) + '</td>').join('') + '</tr>').join('') :
      '<tr><td colspan="3" class="tvc-dim">no rows yet</td></tr>') + '</tbody>';
  const nullsSeen = seen.filter(s => TVC_NB[s.bi][TVC_NK[s.ki]] === null).length;
  $('#tvcNS').innerHTML = tvcStat('Phone cells', String(r.cells), '') +
    tvcStat('Rows out', done ? String(r.rows.length) + ' of ' + r.cells : String(out.length), done ? (r.rows.length < r.cells ? 'bad' : 'good') : '') +
    tvcStat('NULL phones', done ? r.nulls + (how === 'unpivot' ? ' dropped' : ' kept') : String(nullsSeen), done ? (how === 'unpivot' ? 'bad' : 'good') : '') +
    tvcStat('Borrowers listed', done ? r.borrowers + ' of ' + TVC_NB.length : '-', done ? (r.borrowers < TVC_NB.length ? 'bad' : 'good') : '');
  $('#tvcNV').className = 'verdict' + (done ? (how === 'unpivot' ? ' bad' : ' good') : '');
  $('#tvcNV').textContent = !done ? '' : how === 'unpivot' ?
    'UNPIVOT returned ' + r.rows.length + ' rows. It silently dropped the ' + r.dropped + ' NULL phones, and Ben, who has no phone at all, is not in the list. A "call every borrower" job built on this would never call him.' :
    'CROSS APPLY (VALUES …) returned all ' + r.rows.length + ' rows, NULLs included, so Ben is still there. Now you choose: keep the NULLs, or add WHERE p.Phone IS NOT NULL on purpose.';
}
let tvcNHow = 'unpivot', tvcNGen = 0;
async function tvcNPlay(){
  const g = ++tvcNGen, how = tvcNHow, r = tvcNRun(how);
  $('#tvcNQ').innerHTML = hl(TVC_NQ[how]);
  for (let i = 0; i < r.steps.length; i++){
    tvcNPaint(how, r, i, r.steps[i]);
    await wait(380); if (g !== tvcNGen) return;
  }
  tvcNPaint(how, r, r.steps.length, null);
}
seg($('#tvcNM'), v => { tvcNHow = v; tvcNPlay(); });
$('#tvcNGo').addEventListener('click', () => tvcNPlay());
$('#tvcNQ').innerHTML = hl(TVC_NQ.unpivot);
tvcNPaint('unpivot', tvcNRun('unpivot'), TVC_NB.length * TVC_NK.length, null);

// Miniatures use the same order as the introductory glossary.
const sketches = [
 'M3 5H29V25H3ZM3 12H29M3 18H29M12 5V25',
 'M7 3H20L26 9V27H7ZM20 3V9H26M11 14H22M11 19H19',
 'M16 8Q9 4 3 6V24Q10 22 16 26Q22 22 29 24V6Q22 4 16 8V26M7 12L12 13M20 13L25 12',
 'M2 5H11V25H2ZM5 10H8M5 15H8M5 20H8M21 5H30V25H21ZM12 15H24M17 11L21 15L17 19',
 'M3 12H8V26H3ZM13 12H18V26H13ZM23 12H28V26H23ZM4 7Q14 -1 25 7M20 7H25V2',
 'M3 4H11V10H3ZM21 4H29V10H21ZM7 10V15H25V10M16 15V21M12 21H20V27H12Z',
 'M3 27H29M6 23V17H10V23M14 23V6H18V23M22 23V12H26V23',
 'M6 13H26V27H6ZM10 13V9A6 6 0 0 1 22 9V13M16 19V22',
 'M3 10H28L22 4M28 10L22 16M29 22H4L10 16M4 22L10 28'
];
$$('#start .gloss .t').forEach((title,i) => {
  if (sketches[i]) title.insertAdjacentHTML('afterbegin','<svg viewBox="0 0 32 32" aria-hidden="true"><path d="'+sketches[i]+'"/></svg>');
});

// Keep the actual SVG in place so live highlights and event handlers survive zoom.
$$('.svgwrap, .rdb-map, .sop-venn, .venn').forEach(frame => {
  const diagram = $('svg', frame);
  if (!diagram) return;
  const button = document.createElement('button');
  button.type = 'button';
  button.className = 'diagram-scale';
  button.textContent = 'Enlarge diagram';
  button.onclick = () => {
    const large = frame.classList.toggle('expanded-diagram');
    button.textContent = large ? 'Restore size' : 'Enlarge diagram';
    diagram.style.minWidth = large ? Math.max(frame.clientWidth * 1.4, diagram.viewBox.baseVal.width * 1.6) + 'px' : '';
  };
  frame.prepend(button);
});
if (!RM) {
  const control = document.createElement('label');
  control.className = 'pace';
  control.innerHTML = 'Demo steps <select><option value="1">Normal</option><option value="2">Slow</option><option value="0">Instant</option></select>';
  control.onchange = e => {
    pace = Number(e.target.value);
    document.body.classList.toggle('still', !pace);
  };
  $('.hero .lede').after(control);
}
})();
