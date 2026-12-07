const { computed, ref, reactive, onMounted, onActivated, resolveComponent, openBlock, createElementBlock, createElementVNode, toDisplayString, createTextVNode, createCommentVNode, normalizeClass, createVNode, withCtx, unref, Fragment, renderList, createBlock, createStaticVNode, withKeys, withModifiers, normalizeStyle, nextTick  } = window.__HC_VUE__ || {};
const { useRoute, useRouter  } = window.__HC_VUE_ROUTER__ || {};

const _export_sfc = (sfc, props) => {
  const target = sfc.__vccOpts || sfc;
  for (const [key, val] of props) {
    target[key] = val;
  }
  return target;
};

const _hoisted_1 = {
  class: "cq-aqjsc",
  "data-page-archetype": "A2"
};
const _hoisted_2 = { class: "cq-head" };
const _hoisted_3 = { class: "cq-head__intro" };
const _hoisted_4 = { class: "cq-head__meta" };
const _hoisted_5 = { class: "cq-head__at" };
const _hoisted_6 = {
  key: 0,
  class: "cq-chip"
};
const _hoisted_7 = {
  key: 1,
  class: "cq-chip"
};
const _hoisted_8 = {
  key: 2,
  class: "cq-head__hint"
};
const _hoisted_9 = { class: "cq-head__actions" };
const _hoisted_10 = {
  class: "cq-filterbar",
  "aria-label": "厂区与期次切换"
};
const _hoisted_11 = {
  class: "cq-plants",
  role: "group",
  "aria-label": "厂区切换条"
};
const _hoisted_12 = {
  key: 0,
  class: "cq-skeleton cq-skeleton--strip"
};
const _hoisted_13 = {
  key: 1,
  class: "cq-error cq-error--inline"
};
const _hoisted_14 = { class: "cq-error__text" };
const _hoisted_15 = ["disabled", "onClick"];
const _hoisted_16 = { class: "cq-plant__rank" };
const _hoisted_17 = { class: "cq-plant__name" };
const _hoisted_18 = { class: "cq-plant__rate" };
const _hoisted_19 = { class: "cq-plant__over" };
const _hoisted_20 = {
  key: 0,
  class: "cq-empty__sub"
};
const _hoisted_21 = {
  class: "cq-periods",
  role: "group",
  "aria-label": "期次切换"
};
const _hoisted_22 = ["title", "onClick"];
const _hoisted_23 = { class: "cq-alert__text" };
const _hoisted_24 = {
  class: "cq-kpis",
  "aria-label": "四项关键指标"
};
const _hoisted_25 = { class: "cq-kpi cq-kpi--should" };
const _hoisted_26 = { class: "cq-kpi__value" };
const _hoisted_27 = { class: "cq-kpi__foot" };
const _hoisted_28 = { class: "cq-kpi cq-kpi--finish" };
const _hoisted_29 = { class: "cq-kpi__value" };
const _hoisted_30 = { class: "cq-kpi__foot" };
const _hoisted_31 = { class: "cq-kpi__value" };
const _hoisted_32 = { class: "cq-kpi__foot" };
const _hoisted_33 = { class: "cq-kpi__value" };
const _hoisted_34 = { class: "cq-kpi__foot" };
const _hoisted_35 = {
  class: "cq-card cq-trend",
  "aria-label": "近期完成率走势"
};
const _hoisted_36 = { class: "cq-card__head" };
const _hoisted_37 = { class: "cq-trend__facts" };
const _hoisted_38 = { class: "cq-fact" };
const _hoisted_39 = { class: "cq-fact" };
const _hoisted_40 = { class: "cq-fact" };
const _hoisted_41 = { class: "cq-trend__body" };
const _hoisted_42 = {
  key: 0,
  class: "cq-skeleton cq-skeleton--chart"
};
const _hoisted_43 = {
  key: 1,
  class: "cq-error"
};
const _hoisted_44 = { class: "cq-error__text" };
const _hoisted_45 = {
  key: 2,
  class: "cq-empty cq-empty--inline"
};
const _hoisted_46 = {
  key: 3,
  class: "cq-chart"
};
const _hoisted_47 = {
  key: 0,
  class: "cq-chart__none"
};
const _hoisted_48 = { class: "cq-chart__canvas" };
const _hoisted_49 = {
  class: "cq-chart__svg",
  viewBox: "0 0 760 180",
  preserveAspectRatio: "none",
  role: "img",
  "aria-label": "期次完成率折线与超期人数柱"
};
const _hoisted_50 = ["y1", "y2"];
const _hoisted_51 = ["x", "y", "width", "height"];
const _hoisted_52 = ["d"];
const _hoisted_53 = ["points"];
const _hoisted_54 = ["aria-label", "onClick", "onKeydown", "onMouseenter"];
const _hoisted_55 = ["cx", "cy"];
const _hoisted_56 = ["cx", "cy"];
const _hoisted_57 = ["x", "y"];
const _hoisted_58 = { class: "cq-axis-group" };
const _hoisted_59 = ["x"];
const _hoisted_60 = {
  key: 0,
  class: "cq-tip"
};
const _hoisted_61 = ["x", "y"];
const _hoisted_62 = ["x", "y"];
const _hoisted_63 = ["x", "y"];
const _hoisted_64 = {
  class: "cq-card cq-analysis",
  "aria-label": "排名与学时分析"
};
const _hoisted_65 = { class: "cq-pane" };
const _hoisted_66 = {
  key: 0,
  class: "cq-skeleton cq-skeleton--table"
};
const _hoisted_67 = {
  key: 1,
  class: "cq-error"
};
const _hoisted_68 = { class: "cq-error__text" };
const _hoisted_69 = {
  key: 2,
  class: "cq-empty"
};
const _hoisted_70 = { class: "cq-cell__main" };
const _hoisted_71 = { class: "cq-cell__sub" };
const _hoisted_72 = { class: "cq-rate" };
const _hoisted_73 = { class: "cq-rate__track" };
const _hoisted_74 = {
  key: 0,
  class: "cq-tag cq-tag--danger"
};
const _hoisted_75 = {
  key: 1,
  class: "cq-tag cq-tag--danger"
};
const _hoisted_76 = ["onClick"];
const _hoisted_77 = { class: "cq-pane" };
const _hoisted_78 = {
  key: 0,
  class: "cq-skeleton cq-skeleton--table"
};
const _hoisted_79 = {
  key: 1,
  class: "cq-error"
};
const _hoisted_80 = { class: "cq-error__text" };
const _hoisted_81 = {
  key: 2,
  class: "cq-empty"
};
const _hoisted_82 = { class: "cq-cell__main" };
const _hoisted_83 = { class: "cq-cell__sub" };
const _hoisted_84 = ["onClick"];
const _hoisted_85 = { class: "cq-card__head" };
const _hoisted_86 = { class: "cq-card__title" };
const _hoisted_87 = { class: "cq-list__count" };
const _hoisted_88 = { class: "cq-list__facts" };
const _hoisted_89 = { class: "cq-fact" };
const _hoisted_90 = { class: "cq-fact" };
const _hoisted_91 = {
  key: 0,
  class: "cq-chip cq-chip--dark"
};
const _hoisted_92 = { class: "cq-list__body" };
const _hoisted_93 = {
  key: 0,
  class: "cq-skeleton cq-skeleton--table"
};
const _hoisted_94 = {
  key: 1,
  class: "cq-error"
};
const _hoisted_95 = { class: "cq-error__text" };
const _hoisted_96 = {
  key: 2,
  class: "cq-empty"
};
const _hoisted_97 = { class: "cq-empty__title" };
const _hoisted_98 = { class: "cq-cell__main" };
const _hoisted_99 = { class: "cq-cell__sub" };
const _hoisted_100 = { class: "cq-rate__text cq-rate__text--danger" };
const _hoisted_101 = ["onClick"];
const _hoisted_102 = {
  key: 0,
  class: "cq-pager"
};
const _hoisted_103 = { class: "cq-modal__tip" };
const _hoisted_104 = { class: "cq-modal__meta" };
const _hoisted_105 = { class: "cq-modal__tip" };
const _hoisted_106 = { class: "cq-modal__meta" };
const TABLE = 'lc_wanchenglv_aqsctrain';
const HOURS_TABLE = 'lc_xueshitongji_aqsctrain';
const ARCHIVE_YEAR = '2026';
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
  metrics: '/api/lc/data-service/dagl_cockpit_metrics',
  rank: '/api/lc/data-service/dagl_cockpit_plant_rank',
  finish: '/api/lc/data-service/dagl_cockpit_finish_rate',
  hours: '/api/lc/data-service/dagl_cockpit_hours'
};
const GRID = [10, 46, 82, 118, 154];

const route = useRoute();
const router = useRouter();
const appKey = computed(() => {
  const hit = (route.path || '').match(/\/app\/([^/]+)\//);
  if (hit) return hit[1]
  return window.__HC_APP_ID__ || ''
});

const plantName = ref('');
const periodName = ref('');
const tab = ref('rank');
const rowId = ref('');
const page = ref(1);
const hoverIdx = ref(-1);
const flashList = ref(false);
const listBox = ref(null);

const metrics = reactive({
  rowCnt: 0,
  shouldNum: 0,
  finishNum: 0,
  joinedNum: 0,
  overdueNum: 0,
  finishRate: null,
  hourTotal: 0,
  hourOk: 0,
  pendingArchive: 0,
  loadedAt: ''
});
const ranks = ref([]);
const rows = ref([]);
const allPeriods = ref([]);
const hours = ref([]);

const load = reactive({ metrics: false, rank: false, rows: false, hours: false });
const err = reactive({ metrics: '', rank: '', rows: '', hours: '' });
let seq = 0;
let entered = false;

const form = reactive({ visible: false, title: '', tip: '', path: '', mode: 'view', id: '' });
const hourForm = reactive({ visible: false, title: '', tip: '', path: '', mode: 'view', id: '' });

const anyLoading = computed(() => load.metrics || load.rank || load.rows || load.hours);
const anyError = computed(() => err.metrics || err.rank || err.rows || err.hours);

function num(value) {
  const n = Number(value);
  return Number.isFinite(n) ? n : 0
}

function pct(value) {
  if (value === null || value === undefined || value === '') return '—'
  const n = Number(value);
  if (!Number.isFinite(n)) return '—'
  return n.toFixed(2) + '%'
}

function barWidth(value) {
  const n = Math.max(0, Math.min(100, num(value)));
  return n + '%'
}

function rateTone(value) {
  const n = num(value);
  if (n < 60) return 'cq-rate__text--danger'
  if (n < 80) return 'cq-rate__text--warn'
  return 'cq-rate__text--ok'
}

function gapTone(value) {
  return num(value) > 0 ? 'cq-num--warn' : 'cq-num--ok'
}

const hourRateText = computed(() => {
  const total = num(metrics.hourTotal);
  if (!total) return '—'
  return ((num(metrics.hourOk) * 100) / total).toFixed(2) + '%'
});

const periodOptions = computed(() => {
  const map = new Map();
  rows.value.forEach((row) => {
    const key = row.periodName || '未填期次';
    if (!map.has(key)) map.set(key, { periodName: key, should: 0, finish: 0, overdue: 0 });
    const item = map.get(key);
    item.should += num(row.shouldNum);
    item.finish += num(row.finishNum);
    item.overdue += num(row.overdueNum);
  });
  return Array.from(map.values())
    .map((item) => ({ ...item, finishRate: item.should ? (item.finish * 100) / item.should : null }))
    .sort((a, b) => String(a.periodName).localeCompare(String(b.periodName)))
});

const periodTicks = computed(() => {
  if (allPeriods.value.length) return allPeriods.value
  return periodOptions.value.map((item) => item.periodName)
});

const periodPills = computed(() => {
  const map = new Map(periodOptions.value.map((item) => [item.periodName, item]));
  return periodTicks.value.map((key) => {
    const item = map.get(key);
    return {
      periodName: key,
      hasData: Boolean(item),
      finishRate: item ? item.finishRate : null,
      overdue: item ? num(item.overdue) : 0
    }
  })
});

const trendRows = computed(() => {
  const map = new Map(periodOptions.value.map((item) => [item.periodName, item]));
  return periodTicks.value.map((key) => map.get(key)).filter(Boolean)
});

const latestRate = computed(() => {
  const list = trendRows.value;
  if (!list.length) return '—'
  return pct(list[list.length - 1].finishRate)
});

const rateDelta = computed(() => {
  const list = trendRows.value;
  if (list.length < 2) return '—'
  const last = num(list[list.length - 1].finishRate);
  const prev = num(list[list.length - 2].finishRate);
  const diff = last - prev;
  return (diff >= 0 ? '+' : '') + diff.toFixed(2) + ' 个百分点'
});

const rateDeltaTone = computed(() => {
  const list = trendRows.value;
  if (list.length < 2) return ''
  return num(list[list.length - 1].finishRate) >= num(list[list.length - 2].finishRate)
    ? 'cq-num--ok'
    : 'cq-num--danger'
});

const trendDots = computed(() => {
  const ticks = periodTicks.value;
  if (!ticks.length) return []
  const step = ticks.length > 1 ? 712 / (ticks.length - 1) : 0;
  const map = new Map(periodOptions.value.map((item) => [item.periodName, item]));
  return ticks
    .map((key, index) => {
      const item = map.get(key);
      if (!item) return null
      return {
        period: key,
        rate: item.finishRate,
        overdue: item.overdue,
        x: 24 + step * index,
        y: 154 - (Math.max(0, Math.min(100, num(item.finishRate))) * 144) / 100
      }
    })
    .filter(Boolean)
});

const trendAxes = computed(() => {
  const ticks = periodTicks.value;
  const step = ticks.length > 1 ? 712 / (ticks.length - 1) : 0;
  return ticks.map((key, index) => ({ period: key, x: 24 + step * index }))
});

const trendPoints = computed(() => trendDots.value.map((dot) => `${dot.x},${dot.y}`).join(' '));

const areaPath = computed(() => {
  const dots = trendDots.value;
  if (dots.length < 2) return ''
  const base = 154;
  const head = `M ${dots[0].x} ${base} L ${dots[0].x} ${dots[0].y}`;
  const body = dots.slice(1).map((dot) => `L ${dot.x} ${dot.y}`).join(' ');
  return `${head} ${body} L ${dots[dots.length - 1].x} ${base} Z`
});

const overdueBars = computed(() => {
  const dots = trendDots.value;
  if (!dots.length) return []
  const maxOverdue = Math.max(...dots.map((dot) => num(dot.overdue)), 1);
  return dots.map((dot) => {
    const h = Math.max(2, (num(dot.overdue) * 54) / maxOverdue);
    return {
      period: dot.period,
      x: dot.x - 12,
      y: 154 - h,
      w: 24,
      h
    }
  })
});

const hoverTip = computed(() => {
  const index = hoverIdx.value;
  const dots = trendDots.value;
  if (index < 0 || !dots[index]) return null
  const dot = dots[index];
  return {
    period: dot.period,
    rate: pct(dot.rate),
    overdue: num(dot.overdue),
    x: Math.min(590, Math.max(12, dot.x - 75)),
    y: Math.max(4, dot.y - 68)
  }
});

const checklist = computed(() => {
  return rows.value.filter((row) => {
    if (rowId.value && String(row.id) !== String(rowId.value)) return false
    return num(row.finishRate) < 60
  })
});

const checklistOverdue = computed(() => checklist.value.reduce((sum, row) => sum + num(row.overdueNum), 0));

const checklistPage = computed(() => {
  const start = (page.value - 1) * PER_PAGE;
  return checklist.value.slice(start, start + PER_PAGE)
});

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

function baseParams() {
  return { plant_name: plantName.value || '', period_name: periodName.value || '' }
}

function loadMetrics(mySeq) {
  load.metrics = true;
  err.metrics = '';
  return callService(SVC.metrics, { ...baseParams(), archive_year: ARCHIVE_YEAR })
    .then((data) => {
      if (mySeq !== seq) return
      const row = pickRows(data)[0] || {};
      metrics.rowCnt = num(row.rowCnt);
      metrics.shouldNum = num(row.shouldNum);
      metrics.finishNum = num(row.finishNum);
      metrics.joinedNum = num(row.joinedNum);
      metrics.overdueNum = num(row.overdueNum);
      metrics.finishRate = row.finishRate === null || row.finishRate === undefined ? null : num(row.finishRate);
      metrics.hourTotal = num(row.hourTotal);
      metrics.hourOk = num(row.hourOk);
      metrics.pendingArchive = num(row.pendingArchive);
      metrics.loadedAt = row.loadedAt || '';
    })
    .catch((e) => {
      if (mySeq !== seq) return
      err.metrics = e.message || '指标服务失败';
    })
    .finally(() => {
      if (mySeq !== seq) return
      load.metrics = false;
    })
}

function loadRank(mySeq) {
  load.rank = true;
  err.rank = '';
  return callService(SVC.rank, {})
    .then((data) => {
      if (mySeq !== seq) return
      ranks.value = pickRows(data);
    })
    .catch((e) => {
      if (mySeq !== seq) return
      err.rank = e.message || '厂区排名服务失败';
    })
    .finally(() => {
      if (mySeq !== seq) return
      load.rank = false;
    })
}

function loadFinish(mySeq) {
  load.rows = true;
  err.rows = '';
  return callService(SVC.finish, baseParams())
    .then((data) => {
      if (mySeq !== seq) return
      rows.value = pickRows(data);
      if (!plantName.value && !periodName.value) {
        const keys = Array.from(new Set(rows.value.map((row) => row.periodName || '未填期次')));
        allPeriods.value = keys.sort((a, b) => String(a).localeCompare(String(b)));
      }
      if (rowId.value && !rows.value.some((row) => String(row.id) === String(rowId.value))) {
        rowId.value = '';
      }
      if (page.value > 1 && checklistPage.value.length === 0) page.value = 1;
    })
    .catch((e) => {
      if (mySeq !== seq) return
      err.rows = e.message || '完成率服务失败';
    })
    .finally(() => {
      if (mySeq !== seq) return
      load.rows = false;
    })
}

function loadHours(mySeq) {
  load.hours = true;
  err.hours = '';
  return callService(SVC.hours, { plant_name: plantName.value || '' })
    .then((data) => {
      if (mySeq !== seq) return
      hours.value = pickRows(data);
    })
    .catch((e) => {
      if (mySeq !== seq) return
      err.hours = e.message || '学时服务失败';
    })
    .finally(() => {
      if (mySeq !== seq) return
      load.hours = false;
    })
}

function reloadAll() {
  const mySeq = ++seq;
  return Promise.all([loadMetrics(mySeq), loadRank(mySeq), loadFinish(mySeq), loadHours(mySeq)])
}

function pickPlant(name) {
  if (plantName.value === name) return
  plantName.value = name || '';
  rowId.value = '';
  page.value = 1;
  reloadAll();
}

function pickPeriod(value) {
  const next = periodName.value === value ? '' : value;
  periodName.value = next;
  rowId.value = '';
  page.value = 1;
  reloadAll();
}

function clearAll() {
  plantName.value = '';
  periodName.value = '';
  rowId.value = '';
  page.value = 1;
  reloadAll();
}

function refreshAll() {
  rowId.value = '';
  page.value = 1;
  reloadAll();
}

function retryFailed() {
  reloadAll();
}

function onRankRowClick(row) {
  rowId.value = String(rowId.value) === String(row.id) ? '' : row.id;
  page.value = 1;
}

function rankRowClass({ row }) {
  const classes = [];
  if (String(rowId.value) === String(row.id)) classes.push('cq-row-active');
  if (num(row.finishRate) < 60) classes.push('cq-row-hot');
  return classes.join(' ')
}

function onTabChange(name) {
  if (name === 'hours' && !hours.value.length && !load.hours) loadHours(seq);
}

async function locateChecklist() {
  tab.value = 'rank';
  await nextTick();
  if (listBox.value && listBox.value.scrollIntoView) {
    listBox.value.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
  }
  flashList.value = true;
  window.setTimeout(() => {
    flashList.value = false;
  }, 900);
}

async function focusHours() {
  tab.value = 'hours';
  await nextTick();
  if (!hours.value.length) loadHours(seq);
}

function openStat(row) {
  form.mode = 'view';
  form.id = row && row.id;
  form.title = '查看统计行';
  form.tip = '完成率统计行由月度统计生成，本页只读查看；如需重算请回统计生成环节，不在本页改数。';
  form.path = `/app/${appKey.value}/dynamic/${TABLE}/form`;
  form.visible = true;
}

function openHour(row) {
  hourForm.mode = 'view';
  hourForm.id = row && row.id;
  hourForm.title = '查看学时统计';
  hourForm.tip = '学时统计对象行只读查看；差额本页按人均口径现算，统计表内 gap_hours 不作为展示口径。';
  hourForm.path = `/app/${appKey.value}/dynamic/${HOURS_TABLE}/form`;
  hourForm.visible = true;
}

function onFormSaved() {
  form.visible = false;
  reloadAll();
}

function goArchive() {
  router.push({
    path: `/dynamic/lc_yuangongdangan_aqsctrain/dagd-gzt`,
    query: { plant: plantName.value || '', archive_year: ARCHIVE_YEAR }
  });
  ElMessage.info(`进入归档工作台：${plantName.value || '全部厂区'} · ${ARCHIVE_YEAR} 年度`);
}

function csvCell(value) {
  const text = value === null || value === undefined ? '' : String(value);
  return '"' + text.replace(/"/g, '""') + '"'
}

function stamp() {
  const now = new Date();
  const mm = String(now.getMonth() + 1).padStart(2, '0');
  const dd = String(now.getDate()).padStart(2, '0');
  return `${now.getFullYear()}${mm}${dd}`
}

function exportChecklist() {
  const list = checklist.value;
  if (!list.length) {
    ElMessage.warning('当前厂区与期次下没有可导出的清单');
    return
  }
  const head = ['期次', '厂区', '部门', '班组', '岗位', '应参训', '已完成', '完成率(%)', '超期未完成人数'];
  const lines = [head.map(csvCell).join(',')];
  list.forEach((row) => {
    lines.push(
      [
        row.periodName,
        row.plantName,
        row.deptName,
        row.teamName,
        row.postName,
        num(row.shouldNum),
        num(row.finishNum),
        num(row.finishRate).toFixed(2),
        num(row.overdueNum)
      ]
        .map(csvCell)
        .join(',')
    );
  });
  const blob = new Blob(['\ufeff' + lines.join('\r\n')], { type: 'text/csv;charset=utf-8' });
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.href = url;
  link.download = `厂区安全培训驾驶舱-核查清单-${stamp()}.csv`;
  link.click();
  URL.revokeObjectURL(url);
  ElMessage.success(`已导出 ${list.length} 行，列与屏上一致`);
}

onMounted(() => {
  entered = true;
  reloadAll();
});

onActivated(() => {
  if (entered) reloadAll();
});

return (_ctx, _cache) => {
  const _component_el_button = resolveComponent("el-button");
  const _component_el_alert = resolveComponent("el-alert");
  const _component_el_table_column = resolveComponent("el-table-column");
  const _component_el_table = resolveComponent("el-table");
  const _component_el_tab_pane = resolveComponent("el-tab-pane");
  const _component_el_tabs = resolveComponent("el-tabs");
  const _component_el_pagination = resolveComponent("el-pagination");
  const _component_dynamic_renderer = resolveComponent("dynamic-renderer");
  const _component_el_dialog = resolveComponent("el-dialog");

  return (openBlock(), createElementBlock("div", _hoisted_1, [
    createElementVNode("header", _hoisted_2, [
      createElementVNode("div", _hoisted_3, [
        _cache[19] || (_cache[19] = createElementVNode("h1", { class: "cq-head__title" }, "厂区安全培训驾驶舱", -1)),
        _cache[20] || (_cache[20] = createElementVNode("p", { class: "cq-head__sub" }, " 厂区与期次双维切换：应参训 / 已完成 / 完成率 / 学时达标率四项同源收窄，配三期完成率走势与统计行排名； 未完成清单只读下钻，档案归档写库在归档工作台，本页不改任何状态 ", -1)),
        createElementVNode("div", _hoisted_4, [
          createElementVNode("span", _hoisted_5, "数据截至 " + toDisplayString(metrics.loadedAt || '—'), 1),
          (plantName.value)
            ? (openBlock(), createElementBlock("span", _hoisted_6, [
                createTextVNode(" 已筛厂区：" + toDisplayString(plantName.value) + " ", 1),
                createElementVNode("button", {
                  class: "cq-chip__x",
                  type: "button",
                  title: "复原全部厂区",
                  onClick: _cache[0] || (_cache[0] = $event => (pickPlant('')))
                }, "×")
              ]))
            : createCommentVNode("", true),
          (periodName.value)
            ? (openBlock(), createElementBlock("span", _hoisted_7, [
                createTextVNode(" 已筛期次：" + toDisplayString(periodName.value) + " ", 1),
                createElementVNode("button", {
                  class: "cq-chip__x",
                  type: "button",
                  title: "复原全部期次",
                  onClick: _cache[1] || (_cache[1] = $event => (pickPeriod('')))
                }, "×")
              ]))
            : createCommentVNode("", true),
          (!plantName.value && !periodName.value)
            ? (openBlock(), createElementBlock("span", _hoisted_8, "当前口径：全部厂区 · 全部期次"))
            : createCommentVNode("", true),
          createElementVNode("span", {
            class: normalizeClass(["cq-head__pending", { 'is-clear': num(metrics.pendingArchive) === 0 }])
          }, " 2026 年度待归档 " + toDisplayString(num(metrics.pendingArchive)) + " 份 ", 3)
        ])
      ]),
      createElementVNode("div", _hoisted_9, [
        createVNode(_component_el_button, {
          class: "cq-btn-ghost",
          size: "small",
          onClick: goArchive
        }, {
          default: withCtx(() => [...(_cache[21] || (_cache[21] = [
            createTextVNode("年度归档", -1)
          ]))]),
          _: 1
        }),
        createVNode(_component_el_button, {
          class: "cq-btn-ghost",
          size: "small",
          onClick: exportChecklist
        }, {
          default: withCtx(() => [...(_cache[22] || (_cache[22] = [
            createTextVNode("导出核查清单", -1)
          ]))]),
          _: 1
        }),
        createVNode(_component_el_button, {
          class: "cq-btn-main",
          size: "small",
          type: "primary",
          loading: anyLoading.value,
          onClick: refreshAll
        }, {
          default: withCtx(() => [...(_cache[23] || (_cache[23] = [
            createTextVNode(" 刷新 ", -1)
          ]))]),
          _: 1
        }, 8, ["loading"])
      ])
    ]),
    createElementVNode("section", _hoisted_10, [
      createElementVNode("div", _hoisted_11, [
        _cache[27] || (_cache[27] = createElementVNode("span", { class: "cq-filterbar__label" }, "厂区排名", -1)),
        (load.rank)
          ? (openBlock(), createElementBlock("div", _hoisted_12, [...(_cache[24] || (_cache[24] = [
              createElementVNode("span", { class: "cq-skeleton__bar" }, null, -1),
              createElementVNode("span", { class: "cq-skeleton__bar cq-skeleton__bar--short" }, null, -1),
              createElementVNode("span", { class: "cq-skeleton__bar" }, null, -1)
            ]))]))
          : (err.rank)
            ? (openBlock(), createElementBlock("div", _hoisted_13, [
                _cache[26] || (_cache[26] = createElementVNode("span", { class: "cq-error__icon" }, "!", -1)),
                createElementVNode("span", _hoisted_14, toDisplayString(err.rank), 1),
                createVNode(_component_el_button, {
                  size: "small",
                  class: "cq-error__btn",
                  onClick: _cache[2] || (_cache[2] = $event => (loadRank(unref(seq))))
                }, {
                  default: withCtx(() => [...(_cache[25] || (_cache[25] = [
                    createTextVNode("重试", -1)
                  ]))]),
                  _: 1
                })
              ]))
            : (openBlock(), createElementBlock(Fragment, { key: 2 }, [
                createElementVNode("button", {
                  class: normalizeClass(["cq-plant", { 'is-active': !plantName.value }]),
                  type: "button",
                  title: "复原全部厂区口径",
                  onClick: _cache[3] || (_cache[3] = $event => (pickPlant('')))
                }, " 全部厂区 ", 2),
                (openBlock(true), createElementBlock(Fragment, null, renderList(ranks.value, (p, pi) => {
                  return (openBlock(), createElementBlock("button", {
                    key: p.plantName,
                    class: normalizeClass(["cq-plant", { 'is-active': plantName.value === p.plantName, 'is-hot': num(p.minRate) < 60 }]),
                    type: "button",
                    disabled: num(p.rowCnt) === 0,
                    onClick: $event => (pickPlant(p.plantName))
                  }, [
                    createElementVNode("span", _hoisted_16, "#" + toDisplayString(pi + 1), 1),
                    createElementVNode("span", _hoisted_17, toDisplayString(p.plantName), 1),
                    createElementVNode("span", _hoisted_18, toDisplayString(pct(p.finishRate)), 1),
                    createElementVNode("span", _hoisted_19, "超期 " + toDisplayString(num(p.overdueNum)), 1)
                  ], 10, _hoisted_15))
                }), 128)),
                (!ranks.value.length)
                  ? (openBlock(), createElementBlock("span", _hoisted_20, "当期还没有厂区统计行"))
                  : createCommentVNode("", true)
              ], 64))
      ]),
      createElementVNode("div", _hoisted_21, [
        _cache[28] || (_cache[28] = createElementVNode("span", { class: "cq-filterbar__label" }, "期次", -1)),
        createElementVNode("button", {
          class: normalizeClass(["cq-period", { 'is-active': !periodName.value }]),
          type: "button",
          onClick: _cache[4] || (_cache[4] = $event => (pickPeriod('')))
        }, " 全部 ", 2),
        (openBlock(true), createElementBlock(Fragment, null, renderList(periodPills.value, (p) => {
          return (openBlock(), createElementBlock("button", {
            key: p.periodName,
            class: normalizeClass(["cq-period", { 'is-active': periodName.value === p.periodName, 'is-empty': !p.hasData }]),
            type: "button",
            title: p.hasData ? `${p.periodName} 完成率 ${pct(p.finishRate)}，超期 ${p.overdue} 人` : `${p.periodName} 该口径无统计行`,
            onClick: $event => (pickPeriod(p.periodName))
          }, toDisplayString(p.periodName), 11, _hoisted_22))
        }), 128))
      ])
    ]),
    (anyError.value)
      ? (openBlock(), createBlock(_component_el_alert, {
          key: 0,
          class: "cq-alert",
          type: "error",
          closable: false,
          "show-icon": ""
        }, {
          title: withCtx(() => [
            createElementVNode("span", _hoisted_23, "部分区块加载失败：" + toDisplayString(anyError.value), 1),
            createVNode(_component_el_button, {
              link: "",
              type: "primary",
              class: "cq-alert__retry",
              onClick: retryFailed
            }, {
              default: withCtx(() => [...(_cache[29] || (_cache[29] = [
                createTextVNode("重试", -1)
              ]))]),
              _: 1
            })
          ]),
          _: 1
        }))
      : createCommentVNode("", true),
    createElementVNode("section", _hoisted_24, [
      createElementVNode("div", _hoisted_25, [
        _cache[30] || (_cache[30] = createElementVNode("span", { class: "cq-kpi__label" }, "应参训", -1)),
        createElementVNode("b", _hoisted_26, toDisplayString(num(metrics.shouldNum)), 1),
        createElementVNode("span", _hoisted_27, "覆盖统计行 " + toDisplayString(num(metrics.rowCnt)) + " 条", 1),
        _cache[31] || (_cache[31] = createElementVNode("i", { class: "cq-kpi__icon" }, "人", -1))
      ]),
      createElementVNode("div", _hoisted_28, [
        _cache[32] || (_cache[32] = createElementVNode("span", { class: "cq-kpi__label" }, "已完成", -1)),
        createElementVNode("b", _hoisted_29, toDisplayString(num(metrics.finishNum)), 1),
        createElementVNode("span", _hoisted_30, "已参训 " + toDisplayString(num(metrics.joinedNum)) + " 人", 1),
        _cache[33] || (_cache[33] = createElementVNode("i", { class: "cq-kpi__icon" }, "✓", -1))
      ]),
      createElementVNode("button", {
        class: "cq-kpi cq-kpi--rate",
        type: "button",
        title: "点此定位未完成清单",
        onClick: locateChecklist
      }, [
        _cache[34] || (_cache[34] = createElementVNode("span", { class: "cq-kpi__label" }, "完成率", -1)),
        createElementVNode("b", _hoisted_31, toDisplayString(pct(metrics.finishRate)), 1),
        createElementVNode("span", _hoisted_32, "超期未完成 " + toDisplayString(num(metrics.overdueNum)) + " 人 · 点此定位清单", 1),
        _cache[35] || (_cache[35] = createElementVNode("i", { class: "cq-kpi__icon" }, "%", -1))
      ]),
      createElementVNode("button", {
        class: "cq-kpi cq-kpi--hours",
        type: "button",
        title: "点此切到学时达标页签",
        onClick: focusHours
      }, [
        _cache[36] || (_cache[36] = createElementVNode("span", { class: "cq-kpi__label" }, "学时达标率", -1)),
        createElementVNode("b", _hoisted_33, toDisplayString(hourRateText.value), 1),
        createElementVNode("span", _hoisted_34, "达标 " + toDisplayString(num(metrics.hourOk)) + " / " + toDisplayString(num(metrics.hourTotal)) + " 个对象", 1),
        _cache[37] || (_cache[37] = createElementVNode("i", { class: "cq-kpi__icon" }, "学", -1))
      ])
    ]),
    createElementVNode("section", _hoisted_35, [
      createElementVNode("header", _hoisted_36, [
        _cache[41] || (_cache[41] = createElementVNode("div", null, [
          createElementVNode("h2", { class: "cq-card__title" }, "期次完成率与超期走势"),
          createElementVNode("p", { class: "cq-card__sub" }, " 按统计期次升序；完成率＝当期满分人数 ÷ 应参训人数（加权），超期条＝该期超期未完成人数；点期次点收窄整屏 ")
        ], -1)),
        createElementVNode("div", _hoisted_37, [
          createElementVNode("span", _hoisted_38, [
            _cache[38] || (_cache[38] = createTextVNode("期次数 ", -1)),
            createElementVNode("b", null, toDisplayString(trendRows.value.length), 1)
          ]),
          createElementVNode("span", _hoisted_39, [
            _cache[39] || (_cache[39] = createTextVNode("最近一期 ", -1)),
            createElementVNode("b", null, toDisplayString(latestRate.value), 1)
          ]),
          createElementVNode("span", _hoisted_40, [
            _cache[40] || (_cache[40] = createTextVNode("环比 ", -1)),
            createElementVNode("b", {
              class: normalizeClass(rateDeltaTone.value)
            }, toDisplayString(rateDelta.value), 3)
          ])
        ])
      ]),
      createElementVNode("div", _hoisted_41, [
        (load.rows)
          ? (openBlock(), createElementBlock("div", _hoisted_42, [...(_cache[42] || (_cache[42] = [
              createElementVNode("span", { class: "cq-skeleton__bar" }, null, -1),
              createElementVNode("span", { class: "cq-skeleton__bar cq-skeleton__bar--short" }, null, -1)
            ]))]))
          : (err.rows)
            ? (openBlock(), createElementBlock("div", _hoisted_43, [
                _cache[44] || (_cache[44] = createElementVNode("span", { class: "cq-error__icon" }, "!", -1)),
                createElementVNode("span", _hoisted_44, toDisplayString(err.rows), 1),
                createVNode(_component_el_button, {
                  size: "small",
                  class: "cq-error__btn",
                  onClick: _cache[5] || (_cache[5] = $event => (loadFinish(unref(seq))))
                }, {
                  default: withCtx(() => [...(_cache[43] || (_cache[43] = [
                    createTextVNode("重试", -1)
                  ]))]),
                  _: 1
                })
              ]))
            : (!periodTicks.value.length)
              ? (openBlock(), createElementBlock("div", _hoisted_45, [
                  _cache[46] || (_cache[46] = createElementVNode("span", { class: "cq-empty__title" }, "该口径内没有统计期次", -1)),
                  _cache[47] || (_cache[47] = createElementVNode("span", { class: "cq-empty__sub" }, "换一个厂区或复原期次再看看", -1)),
                  createVNode(_component_el_button, {
                    size: "small",
                    onClick: _cache[6] || (_cache[6] = $event => {pickPlant(''); pickPeriod('');})
                  }, {
                    default: withCtx(() => [...(_cache[45] || (_cache[45] = [
                      createTextVNode("复原全部", -1)
                    ]))]),
                    _: 1
                  })
                ]))
              : (openBlock(), createElementBlock("div", _hoisted_46, [
                  (!trendDots.value.length)
                    ? (openBlock(), createElementBlock("div", _hoisted_47, " 该口径内没有统计行，期次刻度保留；换厂区或复原期次可看到已生成的行 "))
                    : createCommentVNode("", true),
                  _cache[49] || (_cache[49] = createElementVNode("div", { class: "cq-chart__scale" }, [
                    createElementVNode("span", null, "完成率 100%"),
                    createElementVNode("span", null, "0%")
                  ], -1)),
                  createElementVNode("div", _hoisted_48, [
                    (openBlock(), createElementBlock("svg", _hoisted_49, [
                      _cache[48] || (_cache[48] = createStaticVNode("<defs data-v-84d5a9a9><linearGradient id=\"cqAreaGrad\" x1=\"0\" y1=\"0\" x2=\"0\" y2=\"1\" data-v-84d5a9a9><stop offset=\"0%\" stop-color=\"#7FB6E8\" stop-opacity=\"0.42\" data-v-84d5a9a9></stop><stop offset=\"100%\" stop-color=\"#7FB6E8\" stop-opacity=\"0\" data-v-84d5a9a9></stop></linearGradient><linearGradient id=\"cqLineGrad\" x1=\"0\" y1=\"0\" x2=\"1\" y2=\"0\" data-v-84d5a9a9><stop offset=\"0%\" stop-color=\"#7FB6E8\" data-v-84d5a9a9></stop><stop offset=\"100%\" stop-color=\"#1B5FA8\" data-v-84d5a9a9></stop></linearGradient><linearGradient id=\"cqBarGrad\" x1=\"0\" y1=\"0\" x2=\"0\" y2=\"1\" data-v-84d5a9a9><stop offset=\"0%\" stop-color=\"#D98A1F\" stop-opacity=\"0.75\" data-v-84d5a9a9></stop><stop offset=\"100%\" stop-color=\"#D98A1F\" stop-opacity=\"0.18\" data-v-84d5a9a9></stop></linearGradient></defs>", 1)),
                      (openBlock(), createElementBlock(Fragment, null, renderList(GRID, (g, gi) => {
                        return createElementVNode("line", {
                          key: 'g' + gi,
                          x1: "24",
                          y1: g,
                          x2: "736",
                          y2: g,
                          class: "cq-grid"
                        }, null, 8, _hoisted_50)
                      }), 64)),
                      (openBlock(true), createElementBlock(Fragment, null, renderList(overdueBars.value, (bar, bi) => {
                        return (openBlock(), createElementBlock("rect", {
                          key: 'b' + bi,
                          x: bar.x,
                          y: bar.y,
                          width: bar.w,
                          height: bar.h,
                          rx: "4",
                          class: normalizeClass(["cq-bar", { 'is-active': periodName.value === bar.period }])
                        }, null, 10, _hoisted_51))
                      }), 128)),
                      createElementVNode("path", {
                        d: areaPath.value,
                        class: "cq-area"
                      }, null, 8, _hoisted_52),
                      createElementVNode("polyline", {
                        points: trendPoints.value,
                        class: "cq-line"
                      }, null, 8, _hoisted_53),
                      (openBlock(true), createElementBlock(Fragment, null, renderList(trendDots.value, (dot, di) => {
                        return (openBlock(), createElementBlock("g", {
                          key: 'd' + di,
                          class: normalizeClass(["cq-dot", { 'is-active': periodName.value === dot.period, 'is-hover': hoverIdx.value === di }]),
                          role: "button",
                          tabindex: "0",
                          "aria-label": `${dot.period} 完成率 ${pct(dot.rate)}`,
                          onClick: $event => (pickPeriod(dot.period)),
                          onKeydown: [
                            withKeys(withModifiers($event => (pickPeriod(dot.period)), ["prevent"]), ["enter"]),
                            withKeys(withModifiers($event => (pickPeriod(dot.period)), ["prevent"]), ["space"])
                          ],
                          onMouseenter: $event => (hoverIdx.value = di),
                          onMouseleave: _cache[7] || (_cache[7] = $event => (hoverIdx.value = -1))
                        }, [
                          createElementVNode("circle", {
                            cx: dot.x,
                            cy: dot.y,
                            r: "5"
                          }, null, 8, _hoisted_55),
                          createElementVNode("circle", {
                            cx: dot.x,
                            cy: dot.y,
                            r: "9",
                            class: "cq-dot__halo"
                          }, null, 8, _hoisted_56),
                          createElementVNode("text", {
                            x: dot.x,
                            y: dot.y - 14,
                            "text-anchor": "middle",
                            class: "cq-dot__label"
                          }, toDisplayString(pct(dot.rate)), 9, _hoisted_57)
                        ], 42, _hoisted_54))
                      }), 128)),
                      createElementVNode("g", _hoisted_58, [
                        (openBlock(true), createElementBlock(Fragment, null, renderList(trendAxes.value, (axis) => {
                          return (openBlock(), createElementBlock("text", {
                            key: axis.period,
                            x: axis.x,
                            y: "174",
                            "text-anchor": "middle",
                            class: "cq-axis"
                          }, toDisplayString(axis.period), 9, _hoisted_59))
                        }), 128))
                      ]),
                      (hoverTip.value)
                        ? (openBlock(), createElementBlock("g", _hoisted_60, [
                            createElementVNode("rect", {
                              x: hoverTip.value.x,
                              y: hoverTip.value.y,
                              width: "150",
                              height: "52",
                              rx: "8"
                            }, null, 8, _hoisted_61),
                            createElementVNode("text", {
                              x: hoverTip.value.x + 12,
                              y: hoverTip.value.y + 21
                            }, toDisplayString(hoverTip.value.period), 9, _hoisted_62),
                            createElementVNode("text", {
                              x: hoverTip.value.x + 12,
                              y: hoverTip.value.y + 39
                            }, "完成率 " + toDisplayString(hoverTip.value.rate) + " · 超期 " + toDisplayString(hoverTip.value.overdue), 9, _hoisted_63)
                          ]))
                        : createCommentVNode("", true)
                    ]))
                  ])
                ]))
      ])
    ]),
    createElementVNode("section", _hoisted_64, [
      createVNode(_component_el_tabs, {
        modelValue: tab.value,
        "onUpdate:modelValue": _cache[12] || (_cache[12] = $event => ((tab).value = $event)),
        class: "cq-tabs",
        onTabChange: onTabChange
      }, {
        default: withCtx(() => [
          createVNode(_component_el_tab_pane, {
            label: `统计行排名（${rows.value.length} 条）`,
            name: "rank"
          }, {
            default: withCtx(() => [
              createElementVNode("div", _hoisted_65, [
                (load.rows)
                  ? (openBlock(), createElementBlock("div", _hoisted_66, [...(_cache[50] || (_cache[50] = [
                      createElementVNode("span", { class: "cq-skeleton__bar" }, null, -1),
                      createElementVNode("span", { class: "cq-skeleton__bar" }, null, -1),
                      createElementVNode("span", { class: "cq-skeleton__bar cq-skeleton__bar--short" }, null, -1)
                    ]))]))
                  : (err.rows)
                    ? (openBlock(), createElementBlock("div", _hoisted_67, [
                        _cache[52] || (_cache[52] = createElementVNode("span", { class: "cq-error__icon" }, "!", -1)),
                        createElementVNode("span", _hoisted_68, toDisplayString(err.rows), 1),
                        createVNode(_component_el_button, {
                          size: "small",
                          class: "cq-error__btn",
                          onClick: _cache[8] || (_cache[8] = $event => (loadFinish(unref(seq))))
                        }, {
                          default: withCtx(() => [...(_cache[51] || (_cache[51] = [
                            createTextVNode("重试", -1)
                          ]))]),
                          _: 1
                        })
                      ]))
                    : (!rows.value.length)
                      ? (openBlock(), createElementBlock("div", _hoisted_69, [
                          _cache[54] || (_cache[54] = createElementVNode("span", { class: "cq-empty__title" }, "该厂区该期次没有统计行", -1)),
                          _cache[55] || (_cache[55] = createElementVNode("span", { class: "cq-empty__sub" }, "完成率统计由月度统计生成，换期次或复原厂区可看到已生成的行", -1)),
                          createVNode(_component_el_button, {
                            size: "small",
                            onClick: _cache[9] || (_cache[9] = $event => {pickPlant(''); pickPeriod('');})
                          }, {
                            default: withCtx(() => [...(_cache[53] || (_cache[53] = [
                              createTextVNode("复原全部", -1)
                            ]))]),
                            _: 1
                          })
                        ]))
                      : (openBlock(), createBlock(_component_el_table, {
                          key: 3,
                          data: rows.value,
                          class: "cq-table",
                          size: "small",
                          height: "100%",
                          "row-class-name": rankRowClass,
                          onRowClick: onRankRowClick
                        }, {
                          default: withCtx(() => [
                            createVNode(_component_el_table_column, {
                              label: "#",
                              width: "56",
                              align: "center"
                            }, {
                              default: withCtx((scope) => [
                                createTextVNode(toDisplayString(scope.$index + 1), 1)
                              ]),
                              _: 1
                            }),
                            createVNode(_component_el_table_column, {
                              label: "部门 · 班组",
                              "min-width": "180"
                            }, {
                              default: withCtx((scope) => [
                                createElementVNode("span", _hoisted_70, toDisplayString(scope.row.deptName || '未填部门'), 1),
                                createElementVNode("span", _hoisted_71, toDisplayString(scope.row.teamName || '未填班组') + " · " + toDisplayString(scope.row.postName || '未填岗位'), 1)
                              ]),
                              _: 1
                            }),
                            createVNode(_component_el_table_column, {
                              label: "期次",
                              prop: "periodName",
                              width: "96"
                            }),
                            createVNode(_component_el_table_column, {
                              label: "应参训",
                              prop: "shouldNum",
                              width: "80",
                              align: "right"
                            }),
                            createVNode(_component_el_table_column, {
                              label: "已完成",
                              prop: "finishNum",
                              width: "80",
                              align: "right"
                            }),
                            createVNode(_component_el_table_column, {
                              label: "完成率",
                              width: "188"
                            }, {
                              default: withCtx((scope) => [
                                createElementVNode("div", _hoisted_72, [
                                  createElementVNode("span", _hoisted_73, [
                                    createElementVNode("span", {
                                      class: "cq-rate__fill",
                                      style: normalizeStyle({ width: barWidth(scope.row.finishRate) })
                                    }, null, 4)
                                  ]),
                                  createElementVNode("span", {
                                    class: normalizeClass(["cq-rate__text", rateTone(scope.row.finishRate)])
                                  }, toDisplayString(pct(scope.row.finishRate)), 3),
                                  (num(scope.row.finishRate) < 60)
                                    ? (openBlock(), createElementBlock("span", _hoisted_74, "拖后腿"))
                                    : (num(scope.row.finishRate) === 45)
                                      ? (openBlock(), createElementBlock("span", _hoisted_75, "最低"))
                                      : createCommentVNode("", true)
                                ])
                              ]),
                              _: 1
                            }),
                            createVNode(_component_el_table_column, {
                              label: "超期未完成",
                              prop: "overdueNum",
                              width: "96",
                              align: "right"
                            }),
                            createVNode(_component_el_table_column, {
                              label: "操作",
                              width: "96",
                              align: "center"
                            }, {
                              default: withCtx((scope) => [
                                createElementVNode("button", {
                                  class: "cq-link",
                                  type: "button",
                                  onClick: withModifiers($event => (openStat(scope.row)), ["stop"])
                                }, "查看统计", 8, _hoisted_76)
                              ]),
                              _: 1
                            })
                          ]),
                          _: 1
                        }, 8, ["data"]))
              ])
            ]),
            _: 1
          }, 8, ["label"]),
          createVNode(_component_el_tab_pane, {
            label: `学时达标（${hours.value.length} 条）`,
            name: "hours"
          }, {
            default: withCtx(() => [
              createElementVNode("div", _hoisted_77, [
                (load.hours)
                  ? (openBlock(), createElementBlock("div", _hoisted_78, [...(_cache[56] || (_cache[56] = [
                      createElementVNode("span", { class: "cq-skeleton__bar" }, null, -1),
                      createElementVNode("span", { class: "cq-skeleton__bar" }, null, -1),
                      createElementVNode("span", { class: "cq-skeleton__bar cq-skeleton__bar--short" }, null, -1)
                    ]))]))
                  : (err.hours)
                    ? (openBlock(), createElementBlock("div", _hoisted_79, [
                        _cache[58] || (_cache[58] = createElementVNode("span", { class: "cq-error__icon" }, "!", -1)),
                        createElementVNode("span", _hoisted_80, toDisplayString(err.hours), 1),
                        createVNode(_component_el_button, {
                          size: "small",
                          class: "cq-error__btn",
                          onClick: _cache[10] || (_cache[10] = $event => (loadHours(unref(seq))))
                        }, {
                          default: withCtx(() => [...(_cache[57] || (_cache[57] = [
                            createTextVNode("重试", -1)
                          ]))]),
                          _: 1
                        })
                      ]))
                    : (!hours.value.length)
                      ? (openBlock(), createElementBlock("div", _hoisted_81, [
                          _cache[60] || (_cache[60] = createElementVNode("span", { class: "cq-empty__title" }, "该厂区当期没有学时统计", -1)),
                          _cache[61] || (_cache[61] = createElementVNode("span", { class: "cq-empty__sub" }, "学时统计按对象生成，厂区有学时行后才可核对达标与差额", -1)),
                          createVNode(_component_el_button, {
                            size: "small",
                            onClick: _cache[11] || (_cache[11] = $event => (loadHours(unref(seq))))
                          }, {
                            default: withCtx(() => [...(_cache[59] || (_cache[59] = [
                              createTextVNode("重新加载", -1)
                            ]))]),
                            _: 1
                          })
                        ]))
                      : (openBlock(), createBlock(_component_el_table, {
                          key: 3,
                          data: hours.value,
                          class: "cq-table",
                          size: "small",
                          height: "100%"
                        }, {
                          default: withCtx(() => [
                            createVNode(_component_el_table_column, {
                              label: "对象类型",
                              prop: "objectType",
                              width: "88"
                            }),
                            createVNode(_component_el_table_column, {
                              label: "对象名称",
                              "min-width": "170"
                            }, {
                              default: withCtx((scope) => [
                                createElementVNode("span", _hoisted_82, toDisplayString(scope.row.objectName), 1),
                                createElementVNode("span", _hoisted_83, toDisplayString(scope.row.periodName) + " · " + toDisplayString(scope.row.topCourse || '无最高学时课程'), 1)
                              ]),
                              _: 1
                            }),
                            createVNode(_component_el_table_column, {
                              label: "累计学时",
                              prop: "totalHours",
                              width: "88",
                              align: "right"
                            }),
                            createVNode(_component_el_table_column, {
                              label: "人均学时",
                              prop: "avgHours",
                              width: "88",
                              align: "right"
                            }),
                            createVNode(_component_el_table_column, {
                              label: "要求学时",
                              prop: "requireHours",
                              width: "88",
                              align: "right"
                            }),
                            createVNode(_component_el_table_column, {
                              label: "人均差额",
                              width: "100",
                              align: "right"
                            }, {
                              default: withCtx((scope) => [
                                createElementVNode("span", {
                                  class: normalizeClass(gapTone(scope.row.diffHours))
                                }, toDisplayString(num(scope.row.diffHours) > 0 ? '+' + num(scope.row.diffHours) : num(scope.row.diffHours)), 3)
                              ]),
                              _: 1
                            }),
                            createVNode(_component_el_table_column, {
                              label: "达标",
                              width: "88",
                              align: "center"
                            }, {
                              default: withCtx((scope) => [
                                createElementVNode("span", {
                                  class: normalizeClass(["cq-tag", String(scope.row.standardFlag) === '1' ? 'cq-tag--ok' : 'cq-tag--warn'])
                                }, toDisplayString(String(scope.row.standardFlag) === '1' ? '已达标' : '未达标'), 3)
                              ]),
                              _: 1
                            }),
                            createVNode(_component_el_table_column, {
                              label: "操作",
                              width: "96",
                              align: "center"
                            }, {
                              default: withCtx((scope) => [
                                createElementVNode("button", {
                                  class: "cq-link",
                                  type: "button",
                                  onClick: withModifiers($event => (openHour(scope.row)), ["stop"])
                                }, "查看统计", 8, _hoisted_84)
                              ]),
                              _: 1
                            })
                          ]),
                          _: 1
                        }, 8, ["data"]))
              ])
            ]),
            _: 1
          }, 8, ["label"])
        ]),
        _: 1
      }, 8, ["modelValue"])
    ]),
    createElementVNode("section", {
      ref_key: "listBox",
      ref: listBox,
      class: "cq-card cq-list",
      "aria-label": "未完成清单"
    }, [
      createElementVNode("header", _hoisted_85, [
        createElementVNode("div", null, [
          createElementVNode("h2", _hoisted_86, [
            _cache[62] || (_cache[62] = createTextVNode(" 未完成清单 ", -1)),
            createElementVNode("span", _hoisted_87, toDisplayString(checklist.value.length) + " 条", 1)
          ]),
          _cache[63] || (_cache[63] = createElementVNode("p", { class: "cq-card__sub" }, " 只列完成率低于 60% 的统计行，条数与 KPI「完成率」红标、排名红行同源；行尾只读查看，不写状态 ", -1))
        ]),
        createElementVNode("div", _hoisted_88, [
          createElementVNode("span", _hoisted_89, [
            _cache[64] || (_cache[64] = createTextVNode("低于 60% ", -1)),
            createElementVNode("b", null, toDisplayString(checklist.value.length), 1)
          ]),
          createElementVNode("span", _hoisted_90, [
            _cache[65] || (_cache[65] = createTextVNode("超期合计 ", -1)),
            createElementVNode("b", null, toDisplayString(checklistOverdue.value), 1)
          ]),
          (rowId.value)
            ? (openBlock(), createElementBlock("span", _hoisted_91, [
                _cache[66] || (_cache[66] = createTextVNode(" 已收窄到所选行 ", -1)),
                createElementVNode("button", {
                  class: "cq-chip__x",
                  type: "button",
                  title: "取消行收窄",
                  onClick: _cache[13] || (_cache[13] = $event => (rowId.value = ''))
                }, "×")
              ]))
            : createCommentVNode("", true)
        ])
      ]),
      createElementVNode("div", _hoisted_92, [
        (load.rows)
          ? (openBlock(), createElementBlock("div", _hoisted_93, [...(_cache[67] || (_cache[67] = [
              createElementVNode("span", { class: "cq-skeleton__bar" }, null, -1),
              createElementVNode("span", { class: "cq-skeleton__bar" }, null, -1),
              createElementVNode("span", { class: "cq-skeleton__bar cq-skeleton__bar--short" }, null, -1)
            ]))]))
          : (err.rows)
            ? (openBlock(), createElementBlock("div", _hoisted_94, [
                _cache[69] || (_cache[69] = createElementVNode("span", { class: "cq-error__icon" }, "!", -1)),
                createElementVNode("span", _hoisted_95, toDisplayString(err.rows), 1),
                createVNode(_component_el_button, {
                  size: "small",
                  class: "cq-error__btn",
                  onClick: _cache[14] || (_cache[14] = $event => (loadFinish(unref(seq))))
                }, {
                  default: withCtx(() => [...(_cache[68] || (_cache[68] = [
                    createTextVNode("重试", -1)
                  ]))]),
                  _: 1
                })
              ]))
            : (!checklist.value.length)
              ? (openBlock(), createElementBlock("div", _hoisted_96, [
                  createElementVNode("span", _hoisted_97, toDisplayString(plantName.value || '当前口径') + " 没有低于 60% 的统计行", 1),
                  _cache[71] || (_cache[71] = createElementVNode("span", { class: "cq-empty__sub" }, "该厂区该期次完成率都在 60% 以上，或还没有生成统计行；可复原厂区看全量", -1)),
                  createVNode(_component_el_button, {
                    size: "small",
                    onClick: clearAll
                  }, {
                    default: withCtx(() => [...(_cache[70] || (_cache[70] = [
                      createTextVNode("复原全部", -1)
                    ]))]),
                    _: 1
                  })
                ]))
              : (openBlock(), createBlock(_component_el_table, {
                  key: 3,
                  data: checklistPage.value,
                  class: normalizeClass(["cq-table", { 'is-flash': flashList.value }]),
                  size: "small"
                }, {
                  default: withCtx(() => [
                    createVNode(_component_el_table_column, {
                      label: "期次",
                      prop: "periodName",
                      width: "96"
                    }),
                    createVNode(_component_el_table_column, {
                      label: "厂区",
                      prop: "plantName",
                      width: "110"
                    }),
                    createVNode(_component_el_table_column, {
                      label: "部门 · 班组",
                      "min-width": "180"
                    }, {
                      default: withCtx((scope) => [
                        createElementVNode("span", _hoisted_98, toDisplayString(scope.row.deptName || '未填部门'), 1),
                        createElementVNode("span", _hoisted_99, toDisplayString(scope.row.teamName || '未填班组'), 1)
                      ]),
                      _: 1
                    }),
                    createVNode(_component_el_table_column, {
                      label: "岗位",
                      prop: "postName",
                      width: "96"
                    }),
                    createVNode(_component_el_table_column, {
                      label: "应参训",
                      prop: "shouldNum",
                      width: "80",
                      align: "right"
                    }),
                    createVNode(_component_el_table_column, {
                      label: "已完成",
                      prop: "finishNum",
                      width: "80",
                      align: "right"
                    }),
                    createVNode(_component_el_table_column, {
                      label: "完成率",
                      width: "96",
                      align: "right"
                    }, {
                      default: withCtx((scope) => [
                        createElementVNode("span", _hoisted_100, toDisplayString(pct(scope.row.finishRate)), 1)
                      ]),
                      _: 1
                    }),
                    createVNode(_component_el_table_column, {
                      label: "超期未完成",
                      prop: "overdueNum",
                      width: "96",
                      align: "right"
                    }),
                    createVNode(_component_el_table_column, {
                      label: "操作",
                      width: "96",
                      align: "center"
                    }, {
                      default: withCtx((scope) => [
                        createElementVNode("button", {
                          class: "cq-link",
                          type: "button",
                          onClick: withModifiers($event => (openStat(scope.row)), ["stop"])
                        }, "查看统计", 8, _hoisted_101)
                      ]),
                      _: 1
                    })
                  ]),
                  _: 1
                }, 8, ["data", "class"]))
      ]),
      (checklist.value.length)
        ? (openBlock(), createElementBlock("footer", _hoisted_102, [
            createVNode(_component_el_pagination, {
              "current-page": page.value,
              "onUpdate:currentPage": _cache[15] || (_cache[15] = $event => ((page).value = $event)),
              "page-size": PER_PAGE,
              total: checklist.value.length,
              layout: "total, prev, pager, next, jumper",
              background: "",
              small: ""
            }, null, 8, ["current-page", "total"])
          ]))
        : createCommentVNode("", true)
    ], 512),
    createVNode(_component_el_dialog, {
      modelValue: form.visible,
      "onUpdate:modelValue": _cache[16] || (_cache[16] = $event => ((form.visible) = $event)),
      title: form.title,
      width: "80%",
      top: "5vh",
      "append-to-body": "",
      "destroy-on-close": ""
    }, {
      default: withCtx(() => [
        createElementVNode("p", _hoisted_103, toDisplayString(form.tip), 1),
        createElementVNode("p", _hoisted_104, toDisplayString(form.title) + " · " + toDisplayString(form.path), 1),
        (form.visible)
          ? (openBlock(), createBlock(_component_dynamic_renderer, {
              key: 0,
              path: form.path,
              mode: form.mode,
              id: form.id,
              onSuccess: onFormSaved
            }, null, 8, ["path", "mode", "id"]))
          : createCommentVNode("", true)
      ]),
      _: 1
    }, 8, ["modelValue", "title"]),
    createVNode(_component_el_dialog, {
      modelValue: hourForm.visible,
      "onUpdate:modelValue": _cache[18] || (_cache[18] = $event => ((hourForm.visible) = $event)),
      title: hourForm.title,
      width: "80%",
      top: "5vh",
      "append-to-body": "",
      "destroy-on-close": ""
    }, {
      default: withCtx(() => [
        createElementVNode("p", _hoisted_105, toDisplayString(hourForm.tip), 1),
        createElementVNode("p", _hoisted_106, toDisplayString(hourForm.title) + " · " + toDisplayString(hourForm.path), 1),
        (hourForm.visible)
          ? (openBlock(), createBlock(_component_dynamic_renderer, {
              key: 0,
              path: hourForm.path,
              mode: hourForm.mode,
              id: hourForm.id,
              onSuccess: _cache[17] || (_cache[17] = $event => (hourForm.visible = false))
            }, null, 8, ["path", "mode", "id"]))
          : createCommentVNode("", true)
      ]),
      _: 1
    }, 8, ["modelValue", "title"])
  ]))
}
}

};
const Page = /*#__PURE__*/_export_sfc(_sfc_main, [['__scopeId',"data-v-84d5a9a9"]]);

export { Page, Page as default };
