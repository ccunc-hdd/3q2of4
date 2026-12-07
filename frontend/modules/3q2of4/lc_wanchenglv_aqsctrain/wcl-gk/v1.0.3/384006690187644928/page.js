const { computed, reactive, ref, onMounted, onBeforeUnmount, resolveComponent, openBlock, createElementBlock, createElementVNode, toDisplayString, createVNode, withCtx, Fragment, renderList, createBlock, createTextVNode, unref, normalizeClass, normalizeStyle, withModifiers, createCommentVNode  } = window.__HC_VUE__ || {};
const { useRoute, useRouter  } = window.__HC_VUE_ROUTER__ || {};

const _export_sfc = (sfc, props) => {
  const target = sfc.__vccOpts || sfc;
  for (const [key, val] of props) {
    target[key] = val;
  }
  return target;
};

const _hoisted_1 = {
  class: "wcl-gk",
  "data-page-archetype": "A6"
};
const _hoisted_2 = { class: "gk-head" };
const _hoisted_3 = { class: "gk-head__intro" };
const _hoisted_4 = { class: "gk-head__meta" };
const _hoisted_5 = { class: "gk-stamp" };
const _hoisted_6 = {
  key: 0,
  class: "gk-tag gk-tag--me"
};
const _hoisted_7 = {
  key: 1,
  class: "gk-tag gk-tag--warn",
  title: "M11 员工账号列 30 行全 NULL，本人档案未绑定，暂按所选班组代入"
};
const _hoisted_8 = { class: "gk-tag" };
const _hoisted_9 = { class: "gk-tag gk-tag--plant" };
const _hoisted_10 = { class: "gk-head__ops" };
const _hoisted_11 = { class: "gk-field" };
const _hoisted_12 = { class: "gk-field" };
const _hoisted_13 = { class: "gk-field" };
const _hoisted_14 = {
  class: "gk-bench",
  "aria-label": "本人与基准对照"
};
const _hoisted_15 = {
  key: 0,
  class: "gk-skeleton gk-skeleton--rows"
};
const _hoisted_16 = {
  key: 1,
  class: "gk-error"
};
const _hoisted_17 = { class: "gk-error__text" };
const _hoisted_18 = {
  key: 2,
  class: "gk-empty gk-empty--inline"
};
const _hoisted_19 = {
  key: 3,
  class: "gk-bench__rows"
};
const _hoisted_20 = { class: "gk-bench__name" };
const _hoisted_21 = { class: "gk-bench__rate" };
const _hoisted_22 = { class: "gk-bench__pair" };
const _hoisted_23 = { class: "gk-bench__over" };
const _hoisted_24 = {
  class: "gk-pair",
  "aria-label": "两期班组对照"
};
const _hoisted_25 = { class: "gk-pane__head" };
const _hoisted_26 = { class: "gk-pane__period" };
const _hoisted_27 = { class: "gk-pane__rate" };
const _hoisted_28 = { class: "gk-pane__meta" };
const _hoisted_29 = { class: "gk-pane__body" };
const _hoisted_30 = {
  key: 0,
  class: "gk-skeleton gk-skeleton--cards"
};
const _hoisted_31 = {
  key: 1,
  class: "gk-error"
};
const _hoisted_32 = { class: "gk-error__text" };
const _hoisted_33 = {
  key: 2,
  class: "gk-empty"
};
const _hoisted_34 = ["aria-selected", "title", "onClick"];
const _hoisted_35 = { class: "gk-card__top" };
const _hoisted_36 = { class: "gk-card__team" };
const _hoisted_37 = { class: "gk-card__bar" };
const _hoisted_38 = { class: "gk-card__foot" };
const _hoisted_39 = { class: "gk-card__over" };
const _hoisted_40 = {
  class: "gk-diff",
  "aria-label": "班组差异表"
};
const _hoisted_41 = { class: "gk-diff__bar" };
const _hoisted_42 = { class: "gk-diff__val" };
const _hoisted_43 = {
  key: 0,
  class: "gk-diff__pinned"
};
const _hoisted_44 = {
  key: 1,
  class: "gk-diff__sum"
};
const _hoisted_45 = { class: "gk-diff__wrap" };
const _hoisted_46 = { class: "gk-table" };
const _hoisted_47 = { key: 0 };
const _hoisted_48 = { key: 1 };
const _hoisted_49 = ["onClick"];
const _hoisted_50 = { class: "gk-table__team" };
const _hoisted_51 = { class: "gk-table__op" };
const _hoisted_52 = ["disabled", "onClick"];
const _hoisted_53 = { key: 2 };
const _hoisted_54 = {
  colspan: "10",
  class: "gk-table__empty"
};
const _hoisted_55 = { class: "gk-empty__main" };
const _hoisted_56 = { class: "gk-empty__sub" };
const _hoisted_57 = { class: "gk-diff__pager" };
const _hoisted_58 = {
  class: "gk-hours",
  "aria-label": "学时缺口与补学建议"
};
const _hoisted_59 = { class: "gk-hours__left" };
const _hoisted_60 = { class: "gk-hours__head" };
const _hoisted_61 = { class: "gk-hours__title" };
const _hoisted_62 = {
  key: 0,
  class: "gk-skeleton gk-skeleton--rows"
};
const _hoisted_63 = {
  key: 1,
  class: "gk-error"
};
const _hoisted_64 = { class: "gk-error__text" };
const _hoisted_65 = {
  key: 2,
  class: "gk-empty"
};
const _hoisted_66 = {
  key: 3,
  class: "gk-table gk-table--hours"
};
const _hoisted_67 = { class: "gk-table__team" };
const _hoisted_68 = {
  key: 0,
  class: "gk-status__note"
};
const _hoisted_69 = { class: "gk-table__op" };
const _hoisted_70 = ["onClick"];
const _hoisted_71 = { class: "gk-hours__right" };
const _hoisted_72 = {
  key: 0,
  class: "gk-skeleton gk-skeleton--rows"
};
const _hoisted_73 = {
  key: 1,
  class: "gk-error"
};
const _hoisted_74 = { class: "gk-error__text" };
const _hoisted_75 = {
  key: 2,
  class: "gk-empty gk-empty--inline"
};
const _hoisted_76 = {
  key: 3,
  class: "gk-courses"
};
const _hoisted_77 = { class: "gk-course__idx" };
const _hoisted_78 = ["title"];
const _hoisted_79 = { class: "gk-course__hours" };
const _hoisted_80 = { class: "gk-course__status" };
const _hoisted_81 = {
  key: 0,
  class: "gk-dialog__tip"
};
const _hoisted_82 = { class: "gk-dialog__meta" };
const _hoisted_83 = { class: "gk-dialog__body" };
const _hoisted_84 = {
  key: 0,
  class: "gk-dialog__tip"
};
const _hoisted_85 = { class: "gk-dialog__meta" };
const _hoisted_86 = { class: "gk-dialog__body" };
const TABLE = 'lc_wanchenglv_aqsctrain';
const HOURS_TABLE = 'lc_xueshitongji_aqsctrain';
const PER_PAGE = 10;


const _sfc_main = {
  __name: 'Page',
  setup(__props) {

const ElMessage = new Proxy(function(){}, { apply(_t,_this,args){ const fn=(window.ElementPlus||{})["ElMessage"]; if(typeof fn==='function') return fn(...args); console.error('[lowcode] window.ElementPlus.ElMessage 未注入'); }, get(_t,prop){ const api=(window.ElementPlus||{})["ElMessage"]; const v=api&&api[prop]; return typeof v==='function'?v.bind(api):v; } });
const request = (window.__HC_REQUEST__ || function(){ return Promise.reject(new Error("request not injected")); });
// --- Browser Console & Prototype Safeguards ---
(function() {
  // Safeguard v-charts Vue 2 properties in Vue 3
  if (typeof Object !== 'undefined' && !Object.prototype.hasOwnProperty('_watchers')) {
    try {
      Object.defineProperty(Object.prototype, '_watchers', {
        get() { return []; },
        configurable: true
      });
    } catch (e) {}
  }

  const patchConsole = (method) => {
    const original = console[method];
    if (!original) return;
    console[method] = function(...args) {
      const safeArgs = args.map(arg => {
        if (arg && typeof arg === 'object') {
          try {
            String(arg);
            return arg;
          } catch (e) {
            return '[Unconvertible Object]';
          }
        }
        return arg;
      });
      try {
        original.apply(console, safeArgs);
      } catch (err) {}
    };
  };
  patchConsole('warn');
  patchConsole('error');
})();


const SVC = {
  anchor: '/api/lc/data-service/dagl_finish_overview_anchor',
  periods: '/api/lc/data-service/dagl_finish_overview_periods',
  compare: '/api/lc/data-service/dagl_finish_overview_compare',
  bench: '/api/lc/data-service/dagl_finish_overview_bench',
  hours: '/api/lc/data-service/dagl_finish_overview_hours',
  courses: '/api/lc/data-service/dagl_finish_overview_courses'
};
const route = useRoute();
const router = useRouter();
const appKey = computed(() => {
  const hit = (route.path || '').match(/\/app\/([^/]+)\//);
  if (hit) return hit[1]
  return window.__HC_APP_ID__ || ''
});

const identity = reactive({ userId: '', nickName: '', ready: false });
const anchor = reactive({ matched: false, employeeName: '', teamName: '', archiveYear: '' });
const periods = ref([]);
const rows = ref([]);
const benchRows = ref([]);
const hoursRows = ref([]);
const courses = ref([]);
const stamp = ref('');
const plantLabel = ref('');

const curPeriod = ref('');
const prevPeriod = ref('');
const teamName = ref('');
const threshold = ref(0);
const rowId = ref('');
const page = ref(1);

const load = reactive({ anchor: false, periods: false, compare: false, bench: false, hours: false, courses: false });
const err = reactive({ anchor: '', periods: '', compare: '', bench: '', hours: '', courses: '' });
const loadingAll = computed(() => load.anchor || load.compare || load.bench || load.hours || load.courses);
let seq = 0;
let booted = false;

const dlg = reactive({ visible: false, title: '', tip: '', path: '', id: '', mode: 'view', key: 0 });
const hourDlg = reactive({ visible: false, title: '', tip: '', path: '', id: '', mode: 'view', key: 0 });

function num(v) {
  const n = Number(v);
  return Number.isFinite(n) ? n : 0
}
function pct(v) {
  if (v === null || v === undefined || v === '') return '—'
  return `${num(v).toFixed(2)}%`
}
function signed(v) {
  if (v === null || v === undefined || v === '') return '—'
  const n = num(v);
  if (n > 0) return `+${n.toFixed(2)}`
  if (n < 0) return n.toFixed(2)
  return '0.00'
}
function undone(row) {
  const n = num(row.curShould) - num(row.curFinish);
  return n > 0 ? n : 0
}
function diffClass(v) {
  if (v === null || v === undefined || v === '') return 'is-flat'
  const n = num(v);
  if (n > 0) return 'is-success'
  if (n < 0) return 'is-danger'
  return 'is-flat'
}
function rateClass(v) {
  if (v === null || v === undefined || v === '') return 'is-flat'
  const n = num(v);
  if (n < 60) return 'is-danger'
  if (n >= 90) return 'is-success'
  return 'is-info'
}
function barWidth(v) {
  if (v === null || v === undefined || v === '') return '0%'
  return `${Math.max(0, Math.min(100, num(v)))}%`
}

function callService(url, body) {
  return request({ url, method: 'post', data: body || {} }).then((res) => {
    if (res && res.code !== undefined && Number(res.code) !== 200) {
      throw new Error(res.msg || '服务返回异常')
    }
    return res && res.data !== undefined ? res.data : res
  })
}
function pickRows(data) {
  if (!data) return []
  if (Array.isArray(data)) return data
  if (Array.isArray(data.rows)) return data.rows
  return []
}

const periodOptions = computed(() =>
  periods.value.map((p) => ({ periodName: p.periodName, rowCnt: num(p.rowCnt), plantName: p.plantName || '', finishRate: p.finishRate }))
);

const teamOptions = computed(() => {
  const seen = [];
  rows.value.forEach((r) => {
    if (num(r.hasCur) && r.team && !seen.includes(r.team)) seen.push(r.team);
  });
  if (!seen.length) rows.value.forEach((r) => { if (r.team && !seen.includes(r.team)) seen.push(r.team); });
  return seen.map((t) => ({ team: t }))
});

const cardRows = computed(() => {
  const list = rows.value.slice();
  list.sort((a, b) => num(b.curShould) - num(a.curShould) || String(a.team).localeCompare(String(b.team)));
  return list
});

const columns = computed(() => {
  const cur = periodSummary('cur');
  const prev = periodSummary('prev');
  return [
    {
      key: 'cur',
      period: curPeriod.value,
      rate: cur.rate,
      finish: cur.finish,
      should: cur.should,
      rowCount: cur.count,
      flag: 'hasCur',
      rateKey: 'curRate',
      finishKey: 'curFinish',
      shouldKey: 'curShould',
      overKey: 'curOverdue'
    },
    {
      key: 'prev',
      period: prevPeriod.value,
      rate: prev.rate,
      finish: prev.finish,
      should: prev.should,
      rowCount: prev.count,
      flag: 'hasPrev',
      rateKey: 'prevRate',
      finishKey: 'prevFinish',
      shouldKey: 'prevShould',
      overKey: 'prevOverdue'
    }
  ]
});

function periodSummary(side) {
  let should = 0;
  let finish = 0;
  let count = 0;
  rows.value.forEach((r) => {
    if (!num(r[side === 'cur' ? 'hasCur' : 'hasPrev'])) return
    should += num(r[side === 'cur' ? 'curShould' : 'prevShould']);
    finish += num(r[side === 'cur' ? 'curFinish' : 'prevFinish']);
    count += 1;
  });
  return { should, finish, count, rate: should > 0 ? (finish * 100) / should : null }
}

const diffRows = computed(() => {
  const list = rows.value.filter((r) => {
    if (threshold.value <= 0) return true
    if (r.diffPt === null || r.diffPt === undefined) return true
    return Math.abs(num(r.diffPt)) >= threshold.value
  });
  list.sort((a, b) => {
    const da = a.diffPt === null ? -1 : Math.abs(num(a.diffPt));
    const db = b.diffPt === null ? -1 : Math.abs(num(b.diffPt));
    if (db !== da) return db - da
    const g = num(a.gapNum) - num(b.gapNum);
    if (g !== 0) return g
    return String(a.team).localeCompare(String(b.team))
  });
  return list
});

const pageRows = computed(() => {
  const start = (page.value - 1) * PER_PAGE;
  return diffRows.value.slice(start, start + PER_PAGE)
});
const pinnedRow = computed(() => rows.value.find((r) => r.team === rowId.value) || null);
const curGapTotal = computed(() => rows.value.reduce((s, r) => s + (num(r.hasCur) ? num(r.gapNum) : 0), 0));
const curOverdueTotal = computed(() => rows.value.reduce((s, r) => s + (num(r.hasCur) ? num(r.curOverdue) : 0), 0));

function benchDisplay() {
  const me = benchRows.value.find((b) => b.scope === 'me');
  const meRate = me && num(me.hasData) && me.rate !== null ? num(me.rate) : null;
  return benchRows.value.map((b) => {
    const rate = b.rate === null || b.rate === undefined ? null : num(b.rate);
    let diff = null;
    if (b.scope !== 'me' && meRate !== null && rate !== null) diff = Number((meRate - rate).toFixed(2));
    if (b.scope === 'me') diff = null;
    return { ...b, diff }
  })
}
const benchView = computed(() => benchDisplay());

function loadIdentity() {
  return request({ url: '/getInfo', method: 'get' })
    .then((res) => {
      const body = res && res.data && res.data.user ? res.data : res;
      const user = (body && body.user) || {};
      identity.userId = user.id || user.userId || '';
      identity.nickName = user.nickName || user.userName || '';
      identity.ready = !!identity.userId;
      return identity.ready
    })
    .catch(() => {
      identity.ready = false;
      return false
    })
}

function loadAnchor(mySeq) {
  load.anchor = true;
  err.anchor = '';
  const params = identity.userId ? { userId: identity.userId } : {};
  return callService(SVC.anchor, params)
    .then((data) => {
      if (mySeq !== seq) return
      const row = pickRows(data)[0] || {};
      anchor.matched = num(row.matched) === 1;
      anchor.employeeName = row.employeeName || '';
      anchor.teamName = row.teamName || '';
      anchor.archiveYear = row.archiveYear || '2026';
    })
    .catch((e) => {
      if (mySeq !== seq) return
      err.anchor = e.message || '本人信息读取失败';
    })
    .finally(() => {
      if (mySeq !== seq) return
      load.anchor = false;
    })
}

function loadPeriods(mySeq) {
  load.periods = true;
  err.periods = '';
  return callService(SVC.periods, {})
    .then((data) => {
      if (mySeq !== seq) return
      periods.value = pickRows(data);
      stamp.value = new Date().toLocaleString('zh-CN', { hour12: false });
      if (periods.value.length) {
        if (!curPeriod.value) curPeriod.value = periods.value[0].periodName;
        if (!prevPeriod.value && periods.value.length > 1) prevPeriod.value = periods.value[1].periodName;
        plantLabel.value = periods.value[0].plantName ? `本期厂区 ${periods.value[0].plantName}` : '';
      }
    })
    .catch((e) => {
      if (mySeq !== seq) return
      err.periods = e.message || '期次服务失败';
    })
    .finally(() => {
      if (mySeq !== seq) return
      load.periods = false;
    })
}

function loadCompare(mySeq, silent) {
  if (!curPeriod.value || !prevPeriod.value) return Promise.resolve()
  load.compare = true;
  err.compare = '';
  return callService(SVC.compare, { cur_period: curPeriod.value, prev_period: prevPeriod.value })
    .then((data) => {
      if (mySeq !== seq) return
      rows.value = pickRows(data);
      const plant = periods.value.find((p) => p.periodName === curPeriod.value);
      if (plant && plant.plantName) plantLabel.value = `本期厂区 ${plant.plantName}`;
      if (rowId.value && !rows.value.some((r) => r.team === rowId.value)) rowId.value = '';
      if (page.value > 1 && pageRows.value.length === 0) page.value = 1;
    })
    .catch((e) => {
      if (mySeq !== seq) return
      err.compare = e.message || '两期对照服务失败';
      rows.value = [];
    })
    .finally(() => {
      if (mySeq !== seq) return
      load.compare = false;
    })
}

function loadBench(mySeq) {
  if (!curPeriod.value) return Promise.resolve()
  load.bench = true;
  err.bench = '';
  return callService(SVC.bench, { period_name: curPeriod.value, team_name: teamName.value || '' })
    .then((data) => {
      if (mySeq !== seq) return
      benchRows.value = pickRows(data);
    })
    .catch((e) => {
      if (mySeq !== seq) return
      err.bench = e.message || '基准服务失败';
      benchRows.value = [];
    })
    .finally(() => {
      if (mySeq !== seq) return
      load.bench = false;
    })
}

function loadHours(mySeq) {
  if (!curPeriod.value) return Promise.resolve()
  const employee = anchor.matched ? anchor.employeeName : '';
  if (!employee) {
    hoursRows.value = [];
    err.hours = '';
    load.hours = false;
    return Promise.resolve()
  }
  load.hours = true;
  err.hours = '';
  return callService(SVC.hours, { period_name: curPeriod.value, employee_name: employee })
    .then((data) => {
      if (mySeq !== seq) return
      hoursRows.value = pickRows(data);
    })
    .catch((e) => {
      if (mySeq !== seq) return
      err.hours = e.message || '学时服务失败';
      hoursRows.value = [];
    })
    .finally(() => {
      if (mySeq !== seq) return
      load.hours = false;
    })
}

function loadCourses(mySeq) {
  load.courses = true;
  err.courses = '';
  return callService(SVC.courses, {})
    .then((data) => {
      if (mySeq !== seq) return
      courses.value = pickRows(data);
    })
    .catch((e) => {
      if (mySeq !== seq) return
      err.courses = e.message || '课程服务失败';
      courses.value = [];
    })
    .finally(() => {
      if (mySeq !== seq) return
      load.courses = false;
    })
}

function hasOverlap() {
  return rows.value.some((r) => num(r.hasCur) && num(r.hasPrev))
}

function chooseTeam() {
  if (anchor.matched && anchor.teamName && rows.value.some((r) => r.team === anchor.teamName && num(r.hasCur))) {
    return anchor.teamName
  }
  let best = '';
  let bestShould = -1;
  rows.value.forEach((r) => {
    if (!num(r.hasCur)) return
    if (num(r.curShould) > bestShould) {
      bestShould = num(r.curShould);
      best = r.team;
    }
  });
  if (!best) {
    const any = rows.value[0];
    best = any ? any.team : '';
  }
  return best
}

function identityFail() {
  const msg = '无法识别登录用户（userId 为空），本页不展示任何培训数据，请重新登录或联系管理员';
  err.anchor = msg;
  err.compare = msg;
  err.bench = msg;
  err.hours = msg;
  return msg
}

function boot() {
  if (booted) return Promise.resolve()
  booted = true;
  const mySeq = ++seq;
  return loadIdentity().then(() => {
    if (!identity.ready) {
      identityFail();
      return
    }
    return Promise.all([loadAnchor(mySeq), loadPeriods(mySeq)]).then(() => {
      if (mySeq !== seq) return
      if (!curPeriod.value) return
      return loadCompare(mySeq).then(() => {
        if (mySeq !== seq) return
        if (!hasOverlap() && periods.value.length > 2) {
          const fallback = periods.value.find((p) => p.periodName !== curPeriod.value && p.periodName !== prevPeriod.value);
          if (fallback) prevPeriod.value = fallback.periodName;
          return loadCompare(mySeq).then(() => afterCompare(mySeq))
        }
        return afterCompare(mySeq)
      })
    })
  })
}

function afterCompare(mySeq) {
  if (mySeq !== seq) return Promise.resolve()
  if (!teamName.value || !rows.value.some((r) => r.team === teamName.value)) {
    teamName.value = chooseTeam();
  }
  return Promise.all([loadBench(mySeq), loadHours(mySeq), loadCourses(mySeq)])
}

function onPeriodChange() {
  const mySeq = ++seq;
  page.value = 1;
  rowId.value = '';
  loadCompare(mySeq).then(() => afterCompare(mySeq));
}

function onTeamChange() {
  const mySeq = seq;
  loadBench(mySeq);
}

function onThreshold() {
  page.value = 1;
  if (pinnedRow.value && !diffRows.value.some((r) => r.team === rowId.value)) rowId.value = '';
}

function resetThreshold() {
  threshold.value = 0;
  page.value = 1;
}

function onPageChange(p) {
  page.value = p;
}

function pickRow(row) {
  if (!row || !row.team) return
  rowId.value = rowId.value === row.team ? '' : row.team;
  if (rowId.value) {
    const box = document.querySelector('.gk-table__row.is-active');
    if (box && box.scrollIntoView) box.scrollIntoView({ block: 'nearest' });
  }
}

function clearRow() {
  rowId.value = '';
}

function cardTitle(row, col) {
  if (!num(row[col.flag])) return `${row.team} 在 ${col.period} 无统计数据`
  return `${row.team} · ${col.period} 完成率 ${pct(row[col.rateKey])}，点此定位差异行`
}

function refreshAll() {
  const mySeq = ++seq;
  page.value = 1;
  threshold.value = 0;
  rowId.value = '';
  return loadIdentity().then(() => {
    if (!identity.ready) {
      identityFail();
      return
    }
    return Promise.all([loadAnchor(mySeq), loadPeriods(mySeq)]).then(() => loadCompare(mySeq).then(() => afterCompare(mySeq)))
  })
}

function openStat(row) {
  const id = row.curRowId || row.prevRowId;
  if (!id) {
    ElMessage.warning('该班组行没有可打开的统计记录');
    return
  }
  dlg.title = `查看统计行 · ${row.team}`;
  dlg.tip = `只读打开 ${TABLE} 生成表单，本页不在此处改任何字段`;
  dlg.path = `/app/${appKey.value}/dynamic/${TABLE}/form`;
  dlg.id = String(id);
  dlg.mode = 'view';
  dlg.key += 1;
  dlg.visible = true;
}

function openHours(row) {
  hourDlg.title = `查看学时统计 · ${row.employeeName}`;
  hourDlg.tip = `只读打开 ${HOURS_TABLE} 生成表单，缺口口径以本页现算为准`;
  hourDlg.path = `/app/${appKey.value}/dynamic/${HOURS_TABLE}/form`;
  hourDlg.id = String(row.id);
  hourDlg.mode = 'view';
  hourDlg.key += 1;
  hourDlg.visible = true;
}

function goArchive() {
  const year = anchor.archiveYear || '2026';
  const query = { archive_year: year };
  if (anchor.matched && anchor.employeeName) query.employee = anchor.employeeName;
  router.push({ path: `/app/${appKey.value}/dynamic/lc_yuangongdangan_aqsctrain/wddangan-list`, query });
}

function onKeydown(e) {
  if (e.key === 'Escape' && rowId.value) clearRow();
}

onMounted(() => {
  window.addEventListener('keydown', onKeydown);
  boot();
});
onBeforeUnmount(() => {
  window.removeEventListener('keydown', onKeydown);
});

return (_ctx, _cache) => {
  const _component_el_option = resolveComponent("el-option");
  const _component_el_select = resolveComponent("el-select");
  const _component_el_button = resolveComponent("el-button");
  const _component_el_slider = resolveComponent("el-slider");
  const _component_el_pagination = resolveComponent("el-pagination");
  const _component_dynamic_renderer = resolveComponent("dynamic-renderer");
  const _component_el_dialog = resolveComponent("el-dialog");

  return (openBlock(), createElementBlock("div", _hoisted_1, [
    createElementVNode("header", _hoisted_2, [
      createElementVNode("div", _hoisted_3, [
        _cache[18] || (_cache[18] = createElementVNode("h1", { class: "gk-head__title" }, "培训计划完成概况", -1)),
        _cache[19] || (_cache[19] = createElementVNode("p", { class: "gk-head__sub" }, " 本人本期与上期两列勾对：同名班组逐项对齐，差额按百分点、缺额按人数现算； 点差异行把未完成与超期人数钉在表头，学时缺口同屏给出补学建议，本页只读不进档案 ", -1)),
        createElementVNode("div", _hoisted_4, [
          createElementVNode("span", _hoisted_5, "数据截至 " + toDisplayString(stamp.value || '—'), 1),
          (anchor.matched)
            ? (openBlock(), createElementBlock("span", _hoisted_6, "本人：" + toDisplayString(anchor.employeeName) + " · " + toDisplayString(anchor.teamName), 1))
            : (openBlock(), createElementBlock("span", _hoisted_7, "本人档案未绑定 · 按 " + toDisplayString(teamName.value || '—') + " 代入", 1)),
          createElementVNode("span", _hoisted_8, "本期 " + toDisplayString(curPeriod.value || '—') + " ／ 上期 " + toDisplayString(prevPeriod.value || '—'), 1),
          createElementVNode("span", _hoisted_9, toDisplayString(plantLabel.value || '厂区待取'), 1)
        ])
      ]),
      createElementVNode("div", _hoisted_10, [
        createElementVNode("label", _hoisted_11, [
          _cache[20] || (_cache[20] = createElementVNode("span", { class: "gk-field__label" }, "对照班组", -1)),
          createVNode(_component_el_select, {
            modelValue: teamName.value,
            "onUpdate:modelValue": _cache[0] || (_cache[0] = $event => ((teamName).value = $event)),
            size: "small",
            class: "gk-field__sel",
            placeholder: "选班组",
            disabled: !teamOptions.value.length,
            onChange: onTeamChange
          }, {
            default: withCtx(() => [
              (openBlock(true), createElementBlock(Fragment, null, renderList(teamOptions.value, (opt) => {
                return (openBlock(), createBlock(_component_el_option, {
                  key: opt.team,
                  label: opt.team,
                  value: opt.team
                }, null, 8, ["label", "value"]))
              }), 128))
            ]),
            _: 1
          }, 8, ["modelValue", "disabled"])
        ]),
        createElementVNode("label", _hoisted_12, [
          _cache[21] || (_cache[21] = createElementVNode("span", { class: "gk-field__label" }, "本期", -1)),
          createVNode(_component_el_select, {
            modelValue: curPeriod.value,
            "onUpdate:modelValue": _cache[1] || (_cache[1] = $event => ((curPeriod).value = $event)),
            size: "small",
            class: "gk-field__sel",
            onChange: _cache[2] || (_cache[2] = $event => (onPeriodChange()))
          }, {
            default: withCtx(() => [
              (openBlock(true), createElementBlock(Fragment, null, renderList(periodOptions.value, (p) => {
                return (openBlock(), createBlock(_component_el_option, {
                  key: p.periodName,
                  label: `${p.periodName}（${p.rowCnt} 行）`,
                  value: p.periodName
                }, null, 8, ["label", "value"]))
              }), 128))
            ]),
            _: 1
          }, 8, ["modelValue"])
        ]),
        createElementVNode("label", _hoisted_13, [
          _cache[22] || (_cache[22] = createElementVNode("span", { class: "gk-field__label" }, "上期", -1)),
          createVNode(_component_el_select, {
            modelValue: prevPeriod.value,
            "onUpdate:modelValue": _cache[3] || (_cache[3] = $event => ((prevPeriod).value = $event)),
            size: "small",
            class: "gk-field__sel",
            onChange: _cache[4] || (_cache[4] = $event => (onPeriodChange()))
          }, {
            default: withCtx(() => [
              (openBlock(true), createElementBlock(Fragment, null, renderList(periodOptions.value, (p) => {
                return (openBlock(), createBlock(_component_el_option, {
                  key: p.periodName,
                  label: `${p.periodName}（${p.rowCnt} 行）`,
                  value: p.periodName
                }, null, 8, ["label", "value"]))
              }), 128))
            ]),
            _: 1
          }, 8, ["modelValue"])
        ]),
        createVNode(_component_el_button, {
          class: "gk-btn gk-btn--ghost",
          size: "small",
          onClick: goArchive
        }, {
          default: withCtx(() => [...(_cache[23] || (_cache[23] = [
            createTextVNode("我的培训档案", -1)
          ]))]),
          _: 1
        }),
        createVNode(_component_el_button, {
          class: "gk-btn gk-btn--main",
          type: "primary",
          size: "small",
          loading: loadingAll.value,
          onClick: refreshAll
        }, {
          default: withCtx(() => [...(_cache[24] || (_cache[24] = [
            createTextVNode("刷新", -1)
          ]))]),
          _: 1
        }, 8, ["loading"])
      ])
    ]),
    createElementVNode("section", _hoisted_14, [
      _cache[30] || (_cache[30] = createElementVNode("div", { class: "gk-bench__head" }, [
        createElementVNode("span", { class: "gk-bench__label" }, "本人 / 班组 / 厂区 三档对照"),
        createElementVNode("span", { class: "gk-bench__hint" }, "差异＝本人班组完成率 − 基准完成率（百分点），正绿负红")
      ], -1)),
      (load.bench)
        ? (openBlock(), createElementBlock("div", _hoisted_15, [
            (openBlock(), createElementBlock(Fragment, null, renderList(3, (i) => {
              return createElementVNode("span", {
                key: 'bs' + i,
                class: "gk-skeleton__row"
              })
            }), 64))
          ]))
        : (err.bench)
          ? (openBlock(), createElementBlock("div", _hoisted_16, [
              _cache[26] || (_cache[26] = createElementVNode("span", { class: "gk-error__icon" }, "!", -1)),
              createElementVNode("span", _hoisted_17, toDisplayString(err.bench), 1),
              createVNode(_component_el_button, {
                link: "",
                type: "primary",
                class: "gk-error__btn",
                onClick: _cache[5] || (_cache[5] = $event => (loadBench(unref(seq))))
              }, {
                default: withCtx(() => [...(_cache[25] || (_cache[25] = [
                  createTextVNode("重试", -1)
                ]))]),
                _: 1
              })
            ]))
          : (!benchRows.value.length)
            ? (openBlock(), createElementBlock("div", _hoisted_18, [
                _cache[28] || (_cache[28] = createElementVNode("span", { class: "gk-empty__main" }, "该期次还没有基准行", -1)),
                _cache[29] || (_cache[29] = createElementVNode("span", { class: "gk-empty__sub" }, "换一个期次或点刷新再试", -1)),
                createVNode(_component_el_button, {
                  link: "",
                  type: "primary",
                  class: "gk-empty__btn",
                  onClick: _cache[6] || (_cache[6] = $event => (onPeriodChange()))
                }, {
                  default: withCtx(() => [...(_cache[27] || (_cache[27] = [
                    createTextVNode("重取本期", -1)
                  ]))]),
                  _: 1
                })
              ]))
            : (openBlock(), createElementBlock("div", _hoisted_19, [
                (openBlock(true), createElementBlock(Fragment, null, renderList(benchView.value, (b) => {
                  return (openBlock(), createElementBlock("div", {
                    key: b.scope,
                    class: normalizeClass(["gk-bench__row", [`is-${b.scope}`, { 'is-off': !num(b.hasData) }]])
                  }, [
                    createElementVNode("span", _hoisted_20, toDisplayString(b.label), 1),
                    createElementVNode("span", _hoisted_21, toDisplayString(b.rate === null || b.rate === undefined ? '—' : pct(b.rate)), 1),
                    createElementVNode("span", _hoisted_22, "已完成 " + toDisplayString(num(b.finishNum)) + " / 应参 " + toDisplayString(num(b.shouldNum)), 1),
                    createElementVNode("span", _hoisted_23, "超期 " + toDisplayString(num(b.overdueNum)) + " 人", 1),
                    createElementVNode("span", {
                      class: normalizeClass(["gk-bench__diff", diffClass(b.diff)])
                    }, toDisplayString(b.diff === null ? '基准' : signed(b.diff)), 3)
                  ], 2))
                }), 128))
              ]))
    ]),
    createElementVNode("section", _hoisted_24, [
      (openBlock(true), createElementBlock(Fragment, null, renderList(columns.value, (col) => {
        return (openBlock(), createElementBlock("div", {
          key: col.key,
          class: normalizeClass(["gk-pane", `gk-pane--${col.key}`])
        }, [
          createElementVNode("div", _hoisted_25, [
            createElementVNode("span", _hoisted_26, toDisplayString(col.period || '未选期次'), 1),
            createElementVNode("span", _hoisted_27, toDisplayString(col.rate === null ? '—' : pct(col.rate)), 1),
            createElementVNode("span", _hoisted_28, toDisplayString(num(col.finish)) + " / " + toDisplayString(num(col.should)) + " 人 · " + toDisplayString(col.rowCount) + " 班组", 1)
          ]),
          createElementVNode("div", _hoisted_29, [
            (load.compare)
              ? (openBlock(), createElementBlock("div", _hoisted_30, [
                  (openBlock(), createElementBlock(Fragment, null, renderList(3, (i) => {
                    return createElementVNode("span", {
                      key: col.key + 'sk' + i,
                      class: "gk-skeleton__card"
                    })
                  }), 64))
                ]))
              : (err.compare)
                ? (openBlock(), createElementBlock("div", _hoisted_31, [
                    _cache[32] || (_cache[32] = createElementVNode("span", { class: "gk-error__icon" }, "!", -1)),
                    createElementVNode("span", _hoisted_32, toDisplayString(err.compare), 1),
                    createVNode(_component_el_button, {
                      link: "",
                      type: "primary",
                      class: "gk-error__btn",
                      onClick: _cache[7] || (_cache[7] = $event => (loadCompare(unref(seq))))
                    }, {
                      default: withCtx(() => [...(_cache[31] || (_cache[31] = [
                        createTextVNode("重试", -1)
                      ]))]),
                      _: 1
                    })
                  ]))
                : (!diffRows.value.length)
                  ? (openBlock(), createElementBlock("div", _hoisted_33, [
                      _cache[34] || (_cache[34] = createElementVNode("span", { class: "gk-empty__main" }, "该期次没有班组统计行", -1)),
                      _cache[35] || (_cache[35] = createElementVNode("span", { class: "gk-empty__sub" }, "换一期或点刷新，本栏不会显示他人数据", -1)),
                      createVNode(_component_el_button, {
                        link: "",
                        type: "primary",
                        class: "gk-empty__btn",
                        onClick: _cache[8] || (_cache[8] = $event => (loadCompare(unref(seq))))
                      }, {
                        default: withCtx(() => [...(_cache[33] || (_cache[33] = [
                          createTextVNode("重取对照", -1)
                        ]))]),
                        _: 1
                      })
                    ]))
                  : (openBlock(true), createElementBlock(Fragment, { key: 3 }, renderList(cardRows.value, (row) => {
                      return (openBlock(), createElementBlock("button", {
                        key: col.key + row.team,
                        type: "button",
                        class: normalizeClass(["gk-card", { 'is-active': rowId.value === row.team, 'is-missing': !num(row[col.flag]) }]),
                        "aria-selected": rowId.value === row.team,
                        title: cardTitle(row, col),
                        onClick: $event => (pickRow(row))
                      }, [
                        createElementVNode("div", _hoisted_35, [
                          createElementVNode("span", _hoisted_36, toDisplayString(row.team), 1),
                          createElementVNode("span", {
                            class: normalizeClass(["gk-card__rate", rateClass(row[col.rateKey])])
                          }, toDisplayString(row[col.rateKey] === null ? '无数据' : pct(row[col.rateKey])), 3)
                        ]),
                        createElementVNode("div", _hoisted_37, [
                          createElementVNode("span", {
                            class: "gk-card__fill",
                            style: normalizeStyle({ width: barWidth(row[col.rateKey]) })
                          }, null, 4)
                        ]),
                        createElementVNode("div", _hoisted_38, [
                          createElementVNode("span", null, toDisplayString(num(row[col.finishKey])) + " / " + toDisplayString(num(row[col.shouldKey])) + " 人", 1),
                          createElementVNode("span", _hoisted_39, "超期 " + toDisplayString(num(row[col.overKey])), 1),
                          createElementVNode("span", {
                            class: normalizeClass(["gk-card__delta", diffClass(row.diffPt)])
                          }, toDisplayString(row.diffPt === null ? '—' : signed(row.diffPt)), 3)
                        ])
                      ], 10, _hoisted_34))
                    }), 128))
          ])
        ], 2))
      }), 128))
    ]),
    createElementVNode("section", _hoisted_40, [
      createElementVNode("div", _hoisted_41, [
        _cache[36] || (_cache[36] = createElementVNode("span", { class: "gk-diff__label" }, "差额阈值", -1)),
        createVNode(_component_el_slider, {
          modelValue: threshold.value,
          "onUpdate:modelValue": _cache[9] || (_cache[9] = $event => ((threshold).value = $event)),
          class: "gk-diff__slider",
          min: 0,
          max: 20,
          step: 0.5,
          "show-tooltip": false,
          disabled: load.compare || !diffRows.value.length,
          onInput: onThreshold
        }, null, 8, ["modelValue", "disabled"]),
        createElementVNode("span", _hoisted_42, "|差额| ≥ " + toDisplayString(threshold.value.toFixed(1)) + " 百分点", 1),
        (pinnedRow.value)
          ? (openBlock(), createElementBlock("span", _hoisted_43, [
              createTextVNode(" 定位：" + toDisplayString(pinnedRow.value.team) + " · 未完成 " + toDisplayString(undone(pinnedRow.value)) + " 人 · 超期 " + toDisplayString(num(pinnedRow.value.curOverdue)) + " 人 · 缺额 " + toDisplayString(num(pinnedRow.value.gapNum)) + " ", 1),
              createElementVNode("button", {
                type: "button",
                class: "gk-diff__clear",
                title: "取消定位（Esc）",
                onClick: clearRow
              }, "×")
            ]))
          : (openBlock(), createElementBlock("span", _hoisted_44, " 全表 " + toDisplayString(diffRows.value.length) + " 个班组 · 本期缺额合计 " + toDisplayString(num(curGapTotal.value)) + " 人 · 超期合计 " + toDisplayString(num(curOverdueTotal.value)) + " 人 ", 1))
      ]),
      createElementVNode("div", _hoisted_45, [
        createElementVNode("table", _hoisted_46, [
          _cache[39] || (_cache[39] = createElementVNode("thead", null, [
            createElementVNode("tr", null, [
              createElementVNode("th", { class: "gk-table__th gk-table__th--team" }, "班组"),
              createElementVNode("th", null, "本期应参"),
              createElementVNode("th", null, "本期已完成"),
              createElementVNode("th", null, "本期完成率"),
              createElementVNode("th", null, "上期应参"),
              createElementVNode("th", null, "上期已完成"),
              createElementVNode("th", null, "上期完成率"),
              createElementVNode("th", null, "缺额（人）"),
              createElementVNode("th", null, "差额（百分点）"),
              createElementVNode("th", { class: "gk-table__th--op" }, "操作")
            ])
          ], -1)),
          (load.compare)
            ? (openBlock(), createElementBlock("tbody", _hoisted_47, [
                (openBlock(), createElementBlock(Fragment, null, renderList(3, (i) => {
                  return createElementVNode("tr", {
                    key: 'ts' + i,
                    class: "gk-table__row gk-table__row--skeleton"
                  }, [
                    (openBlock(), createElementBlock(Fragment, null, renderList(10, (c) => {
                      return createElementVNode("td", {
                        key: 'tc' + i + c
                      }, [...(_cache[37] || (_cache[37] = [
                        createElementVNode("span", { class: "gk-skeleton__line" }, null, -1)
                      ]))])
                    }), 64))
                  ])
                }), 64))
              ]))
            : (pageRows.value.length)
              ? (openBlock(), createElementBlock("tbody", _hoisted_48, [
                  (openBlock(true), createElementBlock(Fragment, null, renderList(pageRows.value, (row) => {
                    return (openBlock(), createElementBlock("tr", {
                      key: row.team,
                      class: normalizeClass(["gk-table__row", { 'is-active': rowId.value === row.team, 'is-gap': num(row.gapNum) < 0 }]),
                      onClick: $event => (pickRow(row))
                    }, [
                      createElementVNode("td", _hoisted_50, toDisplayString(row.team), 1),
                      createElementVNode("td", {
                        class: normalizeClass({ 'is-muted': !num(row.hasCur) })
                      }, toDisplayString(num(row.curShould)), 3),
                      createElementVNode("td", {
                        class: normalizeClass({ 'is-muted': !num(row.hasCur) })
                      }, toDisplayString(num(row.curFinish)), 3),
                      createElementVNode("td", {
                        class: normalizeClass(rateClass(row.curRate))
                      }, toDisplayString(row.curRate === null ? '无数据' : pct(row.curRate)), 3),
                      createElementVNode("td", {
                        class: normalizeClass({ 'is-muted': !num(row.hasPrev) })
                      }, toDisplayString(num(row.prevShould)), 3),
                      createElementVNode("td", {
                        class: normalizeClass({ 'is-muted': !num(row.hasPrev) })
                      }, toDisplayString(num(row.prevFinish)), 3),
                      createElementVNode("td", {
                        class: normalizeClass(rateClass(row.prevRate))
                      }, toDisplayString(row.prevRate === null ? '无数据' : pct(row.prevRate)), 3),
                      createElementVNode("td", {
                        class: normalizeClass(num(row.gapNum) < 0 ? 'is-danger' : 'is-muted')
                      }, toDisplayString(num(row.gapNum)), 3),
                      createElementVNode("td", {
                        class: normalizeClass(diffClass(row.diffPt))
                      }, toDisplayString(row.diffPt === null ? '—' : signed(row.diffPt)), 3),
                      createElementVNode("td", _hoisted_51, [
                        createElementVNode("button", {
                          type: "button",
                          class: "gk-link",
                          disabled: !row.curRowId && !row.prevRowId,
                          onClick: withModifiers($event => (openStat(row)), ["stop"])
                        }, "查看统计行", 8, _hoisted_52)
                      ])
                    ], 10, _hoisted_49))
                  }), 128))
                ]))
              : (openBlock(), createElementBlock("tbody", _hoisted_53, [
                  createElementVNode("tr", null, [
                    createElementVNode("td", _hoisted_54, [
                      createElementVNode("span", _hoisted_55, toDisplayString(diffRows.value.length ? `阈值 ${threshold.value.toFixed(1)} 以上没有班组差异行` : '两期没有可对齐的班组'), 1),
                      createElementVNode("span", _hoisted_56, toDisplayString(diffRows.value.length ? '把滑块拉回 0 或取消定位再试' : '换一期再对照，当前口径不虚构数据'), 1),
                      createVNode(_component_el_button, {
                        link: "",
                        type: "primary",
                        class: "gk-empty__btn",
                        onClick: resetThreshold
                      }, {
                        default: withCtx(() => [...(_cache[38] || (_cache[38] = [
                          createTextVNode("阈值归 0", -1)
                        ]))]),
                        _: 1
                      })
                    ])
                  ])
                ]))
        ])
      ]),
      createElementVNode("div", _hoisted_57, [
        createVNode(_component_el_pagination, {
          "current-page": page.value,
          "onUpdate:currentPage": _cache[10] || (_cache[10] = $event => ((page).value = $event)),
          "page-size": PER_PAGE,
          total: diffRows.value.length,
          layout: "total, prev, pager, next, jumper",
          background: "",
          small: "",
          onCurrentChange: onPageChange
        }, null, 8, ["current-page", "total"])
      ])
    ]),
    createElementVNode("section", _hoisted_58, [
      createElementVNode("div", _hoisted_59, [
        createElementVNode("div", _hoisted_60, [
          createElementVNode("span", _hoisted_61, "学时缺口（" + toDisplayString(curPeriod.value || '本期') + "）", 1),
          _cache[40] || (_cache[40] = createElementVNode("span", { class: "gk-hours__hint" }, "缺口＝要求学时 − 累计学时，现算不取 gap_hours", -1))
        ]),
        (load.hours)
          ? (openBlock(), createElementBlock("div", _hoisted_62, [
              (openBlock(), createElementBlock(Fragment, null, renderList(3, (i) => {
                return createElementVNode("span", {
                  key: 'hs' + i,
                  class: "gk-skeleton__row"
                })
              }), 64))
            ]))
          : (err.hours)
            ? (openBlock(), createElementBlock("div", _hoisted_63, [
                _cache[42] || (_cache[42] = createElementVNode("span", { class: "gk-error__icon" }, "!", -1)),
                createElementVNode("span", _hoisted_64, toDisplayString(err.hours), 1),
                createVNode(_component_el_button, {
                  link: "",
                  type: "primary",
                  class: "gk-error__btn",
                  onClick: _cache[11] || (_cache[11] = $event => (loadHours(unref(seq))))
                }, {
                  default: withCtx(() => [...(_cache[41] || (_cache[41] = [
                    createTextVNode("重试", -1)
                  ]))]),
                  _: 1
                })
              ]))
            : (!hoursRows.value.length)
              ? (openBlock(), createElementBlock("div", _hoisted_65, [
                  _cache[44] || (_cache[44] = createElementVNode("span", { class: "gk-empty__main" }, "本人学时未统计", -1)),
                  _cache[45] || (_cache[45] = createElementVNode("span", { class: "gk-empty__sub" }, "员工账号未绑定档案，本页不展示他人工时", -1)),
                  createVNode(_component_el_button, {
                    link: "",
                    type: "primary",
                    class: "gk-empty__btn",
                    onClick: goArchive
                  }, {
                    default: withCtx(() => [...(_cache[43] || (_cache[43] = [
                      createTextVNode("去我的培训档案", -1)
                    ]))]),
                    _: 1
                  })
                ]))
              : (openBlock(), createElementBlock("table", _hoisted_66, [
                  _cache[46] || (_cache[46] = createElementVNode("thead", null, [
                    createElementVNode("tr", null, [
                      createElementVNode("th", null, "对象"),
                      createElementVNode("th", null, "累计学时"),
                      createElementVNode("th", null, "要求学时"),
                      createElementVNode("th", null, "缺口"),
                      createElementVNode("th", null, "结论"),
                      createElementVNode("th", { class: "gk-table__th--op" }, "操作")
                    ])
                  ], -1)),
                  createElementVNode("tbody", null, [
                    (openBlock(true), createElementBlock(Fragment, null, renderList(hoursRows.value, (h, hi) => {
                      return (openBlock(), createElementBlock("tr", {
                        key: 'h' + hi,
                        class: "gk-table__row"
                      }, [
                        createElementVNode("td", _hoisted_67, toDisplayString(h.employeeName), 1),
                        createElementVNode("td", null, toDisplayString(num(h.totalHours)), 1),
                        createElementVNode("td", null, toDisplayString(num(h.requireHours)), 1),
                        createElementVNode("td", {
                          class: normalizeClass(num(h.gapHours) > 0 ? 'is-warning' : 'is-success')
                        }, toDisplayString(signed(h.gapHours)), 3),
                        createElementVNode("td", null, [
                          createElementVNode("span", {
                            class: normalizeClass(["gk-status", num(h.okFlag) ? 'is-success' : 'is-warning'])
                          }, toDisplayString(num(h.okFlag) ? '已达标' : '待补齐'), 3),
                          (h.standardFlag === '0' || h.standardFlag === 0)
                            ? (openBlock(), createElementBlock("span", _hoisted_68, "口径待核"))
                            : createCommentVNode("", true)
                        ]),
                        createElementVNode("td", _hoisted_69, [
                          createElementVNode("button", {
                            type: "button",
                            class: "gk-link",
                            onClick: $event => (openHours(h))
                          }, "查看学时统计", 8, _hoisted_70)
                        ])
                      ]))
                    }), 128))
                  ])
                ]))
      ]),
      createElementVNode("div", _hoisted_71, [
        _cache[52] || (_cache[52] = createElementVNode("div", { class: "gk-hours__head" }, [
          createElementVNode("span", { class: "gk-hours__title" }, "补学建议 · 学时最少 3 门"),
          createElementVNode("span", { class: "gk-hours__hint" }, "按课程目录学时升序，缺口 >0 时优先补")
        ], -1)),
        (load.courses)
          ? (openBlock(), createElementBlock("div", _hoisted_72, [
              (openBlock(), createElementBlock(Fragment, null, renderList(3, (i) => {
                return createElementVNode("span", {
                  key: 'cs' + i,
                  class: "gk-skeleton__row"
                })
              }), 64))
            ]))
          : (err.courses)
            ? (openBlock(), createElementBlock("div", _hoisted_73, [
                _cache[48] || (_cache[48] = createElementVNode("span", { class: "gk-error__icon" }, "!", -1)),
                createElementVNode("span", _hoisted_74, toDisplayString(err.courses), 1),
                createVNode(_component_el_button, {
                  link: "",
                  type: "primary",
                  class: "gk-error__btn",
                  onClick: _cache[12] || (_cache[12] = $event => (loadCourses(unref(seq))))
                }, {
                  default: withCtx(() => [...(_cache[47] || (_cache[47] = [
                    createTextVNode("重试", -1)
                  ]))]),
                  _: 1
                })
              ]))
            : (!courses.value.length)
              ? (openBlock(), createElementBlock("div", _hoisted_75, [
                  _cache[50] || (_cache[50] = createElementVNode("span", { class: "gk-empty__main" }, "课程目录暂无可用课程", -1)),
                  _cache[51] || (_cache[51] = createElementVNode("span", { class: "gk-empty__sub" }, "先到课程资源管理上架课程", -1)),
                  createVNode(_component_el_button, {
                    link: "",
                    type: "primary",
                    class: "gk-empty__btn",
                    onClick: _cache[13] || (_cache[13] = $event => (loadCourses(unref(seq))))
                  }, {
                    default: withCtx(() => [...(_cache[49] || (_cache[49] = [
                      createTextVNode("重试", -1)
                    ]))]),
                    _: 1
                  })
                ]))
              : (openBlock(), createElementBlock("ul", _hoisted_76, [
                  (openBlock(true), createElementBlock(Fragment, null, renderList(courses.value, (c, ci) => {
                    return (openBlock(), createElementBlock("li", {
                      key: 'c' + ci,
                      class: "gk-course"
                    }, [
                      createElementVNode("span", _hoisted_77, toDisplayString(ci + 1), 1),
                      createElementVNode("span", {
                        class: "gk-course__name",
                        title: c.courseName
                      }, toDisplayString(c.courseName), 9, _hoisted_78),
                      createElementVNode("span", _hoisted_79, toDisplayString(num(c.totalHours)) + " 学时", 1),
                      createElementVNode("span", _hoisted_80, toDisplayString(c.courseStatus || '—'), 1)
                    ]))
                  }), 128))
                ]))
      ])
    ]),
    createVNode(_component_el_dialog, {
      modelValue: dlg.visible,
      "onUpdate:modelValue": _cache[15] || (_cache[15] = $event => ((dlg.visible) = $event)),
      title: dlg.title,
      width: "80%",
      top: "5vh",
      "destroy-on-close": "",
      "append-to-body": "",
      class: "gk-dialog"
    }, {
      footer: withCtx(() => [
        createVNode(_component_el_button, {
          size: "small",
          onClick: _cache[14] || (_cache[14] = $event => (dlg.visible = false))
        }, {
          default: withCtx(() => [...(_cache[53] || (_cache[53] = [
            createTextVNode("关闭", -1)
          ]))]),
          _: 1
        })
      ]),
      default: withCtx(() => [
        (dlg.tip)
          ? (openBlock(), createElementBlock("div", _hoisted_81, toDisplayString(dlg.tip), 1))
          : createCommentVNode("", true),
        createElementVNode("div", _hoisted_82, toDisplayString(dlg.title) + " · 记录 " + toDisplayString(dlg.id || '—') + " · 只读打开生成页，关闭不写库", 1),
        createElementVNode("div", _hoisted_83, [
          (openBlock(), createBlock(_component_dynamic_renderer, {
            key: dlg.key,
            path: dlg.path,
            id: dlg.id,
            mode: dlg.mode
          }, null, 8, ["path", "id", "mode"]))
        ])
      ]),
      _: 1
    }, 8, ["modelValue", "title"]),
    createVNode(_component_el_dialog, {
      modelValue: hourDlg.visible,
      "onUpdate:modelValue": _cache[17] || (_cache[17] = $event => ((hourDlg.visible) = $event)),
      title: hourDlg.title,
      width: "80%",
      top: "5vh",
      "destroy-on-close": "",
      "append-to-body": "",
      class: "gk-dialog"
    }, {
      footer: withCtx(() => [
        createVNode(_component_el_button, {
          size: "small",
          onClick: _cache[16] || (_cache[16] = $event => (hourDlg.visible = false))
        }, {
          default: withCtx(() => [...(_cache[54] || (_cache[54] = [
            createTextVNode("关闭", -1)
          ]))]),
          _: 1
        })
      ]),
      default: withCtx(() => [
        (hourDlg.tip)
          ? (openBlock(), createElementBlock("div", _hoisted_84, toDisplayString(hourDlg.tip), 1))
          : createCommentVNode("", true),
        createElementVNode("div", _hoisted_85, toDisplayString(hourDlg.title) + " · 记录 " + toDisplayString(hourDlg.id || '—') + " · 只读打开生成页，关闭不写库", 1),
        createElementVNode("div", _hoisted_86, [
          (openBlock(), createBlock(_component_dynamic_renderer, {
            key: hourDlg.key,
            path: hourDlg.path,
            id: hourDlg.id,
            mode: hourDlg.mode
          }, null, 8, ["path", "id", "mode"]))
        ])
      ]),
      _: 1
    }, 8, ["modelValue", "title"])
  ]))
}
}

};
const Page = /*#__PURE__*/_export_sfc(_sfc_main, [['__scopeId',"data-v-23a18fcf"]]);

export { Page, Page as default };
