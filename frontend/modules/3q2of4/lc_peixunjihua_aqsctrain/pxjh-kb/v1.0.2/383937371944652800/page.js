const { computed, ref, reactive, onMounted, resolveComponent, openBlock, createElementBlock, createElementVNode, toDisplayString, createTextVNode, createCommentVNode, Fragment, renderList, normalizeClass, createVNode, withCtx, createBlock, createStaticVNode, normalizeStyle, withKeys, withModifiers  } = window.__HC_VUE__ || {};
const { useRoute  } = window.__HC_VUE_ROUTER__ || {};

const _export_sfc = (sfc, props) => {
  const target = sfc.__vccOpts || sfc;
  for (const [key, val] of props) {
    target[key] = val;
  }
  return target;
};

const _hoisted_1 = {
  class: "pxjh-kb",
  "data-page-archetype": "A2"
};
const _hoisted_2 = { class: "pxjh-head" };
const _hoisted_3 = { class: "pxjh-head__intro" };
const _hoisted_4 = { class: "pxjh-head__meta" };
const _hoisted_5 = { class: "pxjh-head__at" };
const _hoisted_6 = {
  key: 0,
  class: "pxjh-chip"
};
const _hoisted_7 = {
  key: 1,
  class: "pxjh-head__hint"
};
const _hoisted_8 = {
  key: 2,
  class: "pxjh-head__hint"
};
const _hoisted_9 = { class: "pxjh-head__filters" };
const _hoisted_10 = { class: "pxjh-pills" };
const _hoisted_11 = ["onClick"];
const _hoisted_12 = { class: "pxjh-body" };
const _hoisted_13 = { class: "pxjh-alert__text" };
const _hoisted_14 = {
  class: "pxjh-kpis",
  "aria-label": "四项关键指标"
};
const _hoisted_15 = { class: "pxjh-kpi pxjh-kpi--total" };
const _hoisted_16 = { class: "pxjh-kpi__value" };
const _hoisted_17 = { class: "pxjh-kpi__foot" };
const _hoisted_18 = { class: "pxjh-kpi pxjh-kpi--issued" };
const _hoisted_19 = { class: "pxjh-kpi__value" };
const _hoisted_20 = { class: "pxjh-kpi__foot" };
const _hoisted_21 = { class: "pxjh-kpi pxjh-kpi--audit" };
const _hoisted_22 = { class: "pxjh-kpi__value" };
const _hoisted_23 = { class: "pxjh-kpi__foot" };
const _hoisted_24 = { class: "pxjh-kpi__value" };
const _hoisted_25 = { class: "pxjh-kpi__foot" };
const _hoisted_26 = { class: "pxjh-card__head" };
const _hoisted_27 = { class: "pxjh-trend__facts" };
const _hoisted_28 = { class: "pxjh-fact" };
const _hoisted_29 = { class: "pxjh-fact" };
const _hoisted_30 = { class: "pxjh-fact" };
const _hoisted_31 = { class: "pxjh-trend__body" };
const _hoisted_32 = {
  key: 0,
  class: "pxjh-skeleton pxjh-skeleton--chart"
};
const _hoisted_33 = {
  key: 1,
  class: "pxjh-error"
};
const _hoisted_34 = { class: "pxjh-error__text" };
const _hoisted_35 = {
  key: 2,
  class: "pxjh-empty pxjh-empty--inline"
};
const _hoisted_36 = {
  key: 3,
  class: "pxjh-chart"
};
const _hoisted_37 = { class: "pxjh-chart__scale" };
const _hoisted_38 = { class: "pxjh-chart__canvas" };
const _hoisted_39 = {
  class: "pxjh-chart__svg",
  viewBox: "0 0 760 160",
  preserveAspectRatio: "none",
  role: "img",
  "aria-label": "近 12 月计划数与下达数双折线"
};
const _hoisted_40 = ["y1", "y2"];
const _hoisted_41 = ["d"];
const _hoisted_42 = ["points"];
const _hoisted_43 = ["points"];
const _hoisted_44 = ["cx", "cy", "onMouseenter", "onFocus"];
const _hoisted_45 = ["cx", "cy", "onMouseenter", "onFocus"];
const _hoisted_46 = { class: "pxjh-chart__axis" };
const _hoisted_47 = { class: "pxjh-chart__legend" };
const _hoisted_48 = { class: "pxjh-chart__note" };
const _hoisted_49 = {
  ref: "typeBox",
  class: "pxjh-card pxjh-struct",
  "aria-label": "培训类型结构"
};
const _hoisted_50 = { class: "pxjh-card__head" };
const _hoisted_51 = { class: "pxjh-trend__facts" };
const _hoisted_52 = { class: "pxjh-fact" };
const _hoisted_53 = ["disabled"];
const _hoisted_54 = { class: "pxjh-struct__body" };
const _hoisted_55 = {
  key: 0,
  class: "pxjh-skeleton pxjh-skeleton--donut"
};
const _hoisted_56 = {
  key: 1,
  class: "pxjh-error"
};
const _hoisted_57 = { class: "pxjh-error__text" };
const _hoisted_58 = {
  key: 2,
  class: "pxjh-empty pxjh-empty--inline"
};
const _hoisted_59 = { class: "pxjh-donut" };
const _hoisted_60 = {
  class: "pxjh-donut__svg",
  viewBox: "0 0 200 200",
  role: "img",
  "aria-label": "培训类型构成环图"
};
const _hoisted_61 = ["aria-label", "onClick", "onKeyup"];
const _hoisted_62 = { class: "pxjh-donut__center" };
const _hoisted_63 = { class: "pxjh-legend-list" };
const _hoisted_64 = ["disabled", "onClick"];
const _hoisted_65 = { class: "pxjh-legend-item__name" };
const _hoisted_66 = { class: "pxjh-legend-item__num" };
const _hoisted_67 = { class: "pxjh-legend-item__sub" };
const _hoisted_68 = { class: "pxjh-card__head pxjh-gap__head" };
const _hoisted_69 = { class: "pxjh-seg" };
const _hoisted_70 = ["onClick"];
const _hoisted_71 = { class: "pxjh-seg__label" };
const _hoisted_72 = { class: "pxjh-seg__num" };
const _hoisted_73 = {
  key: 0,
  class: "pxjh-skeleton pxjh-skeleton--table"
};
const _hoisted_74 = {
  key: 1,
  class: "pxjh-error"
};
const _hoisted_75 = { class: "pxjh-error__text" };
const _hoisted_76 = {
  key: 2,
  class: "pxjh-empty"
};
const _hoisted_77 = { class: "pxjh-empty__title" };
const _hoisted_78 = { class: "pxjh-empty__sub" };
const _hoisted_79 = ["onClick"];
const _hoisted_80 = ["onClick"];
const _hoisted_81 = { class: "pxjh-gap__foot" };
const TABLE = 'lc_peixunjihua_aqsctrain';
const kpiCode = 'lc_pxjh_kb_kpi';
const trendCode = 'lc_pxjh_kb_trend';
const typeCode = 'lc_pxjh_kb_type';
const gapCode = 'lc_pxjh_kb_gap';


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


const GRID = [4, 56, 108, 154];
const MONTH_PILLS = [
  { key: 'month', label: '本月' },
  { key: 'last', label: '上个月' },
  { key: 'all', label: '全部月份' }
];
const GAP_SEGMENTS = [
  { key: 'overdue', label: '超期未关闭', emptyTitle: '本窗口没有超期未关闭的计划', emptySub: '计划都在结束日期内走完，或已关闭；可换月份或清空类型过滤复核' },
  { key: 'noCourse', label: '未挂课程', emptyTitle: '每条计划都挂了有效课程', emptySub: '课程挂接维护在培训管理工作台的计划课程分区，本页只统计有效门数' },
  { key: 'noObject', label: '未定对象', emptyTitle: '已下达计划都已圈定参训范围', emptySub: '需要补圈参训对象时到参训对象圈定工作台按组织范围批量生成' }
];
const TYPE_COLORS = ['#1B5FA8', '#2E7BC4', '#7FB6E8', '#2E9E5B', '#D98A1F', '#5B6B82'];

const route = useRoute();
const appKey = computed(() => {
  const hit = (route.path || '').match(/\/app\/([^/]+)\//);
  if (hit) return hit[1]
  return window.__HC_APP_ID__ || ''
});

function ymOf(date) {
  return `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, '0')}`
}
const now = new Date();
const currentYm = ymOf(now);
const lastYm = ymOf(new Date(now.getFullYear(), now.getMonth() - 1, 1));
const monthLabelOfCurrent = currentYm.replace('-', ' 年 ') + ' 月';

const monthMode = ref('month');
const month = ref(currentYm);
const typeFilter = reactive({ id: '', name: '' });
const page = ref(1);
const perPage = ref(10);
const gapType = ref('overdue');
const hoverIdx = ref(-1);
const flashOverdue = ref(false);
const trendBox = ref(null);
const gapBox = ref(null);

const kpi = reactive({
  planTotal: 0,
  issuedNum: 0,
  auditNum: 0,
  overdueNum: 0,
  issueRate: 0,
  noCourseNum: 0,
  noObjectNum: 0,
  futureNum: 0,
  loadedAt: ''
});
const trend = ref([]);
const types = ref([]);
const gapRows = ref([]);
const gapTotal = ref(0);

const load = reactive({ kpi: false, trend: false, type: false, gap: false });
const err = reactive({ kpi: '', trend: '', type: '', gap: '' });

const form = reactive({ visible: false, title: '', path: '', mode: 'view', id: '' });

computed(() => load.kpi);
const trendLoading = computed(() => load.trend);
const typeLoading = computed(() => load.type);
const gapLoading = computed(() => load.gap);
const trendError = computed(() => err.trend);
const typeError = computed(() => err.type);
const gapError = computed(() => err.gap);
const anyLoading = computed(() => load.kpi || load.trend || load.type || load.gap);
const anyError = computed(() => err.kpi || err.trend || err.type || err.gap);
const futureNum = computed(() => num(kpi.futureNum));

function num(value) {
  const n = Number(value);
  return Number.isFinite(n) ? n : 0
}

function shareText(part, total) {
  const t = num(total);
  if (!t) return '—'
  return Math.round((num(part) * 1000) / t) / 10 + '%'
}

function rateText(rate, total) {
  if (!num(total)) return '—'
  return num(rate).toFixed(1) + '%'
}

function shortTime(value) {
  if (!value) return '—'
  return String(value).replace('T', ' ').slice(0, 16)
}

function callService(code, body) {
  return request({ url: '/api/lc/data-service/' + code, method: 'post', data: body || {} }).then((res) => {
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

function monthArg() {
  return monthMode.value === 'all' ? '' : month.value || ''
}

// ------- KPI -------
function loadKpi() {
  load.kpi = true;
  err.kpi = '';
  return callService(kpiCode, { ym: monthArg(), typeId: typeFilter.id })
    .then((data) => {
      const row = pickRows(data)[0] || {};
      kpi.planTotal = num(row.planTotal);
      kpi.issuedNum = num(row.issuedNum);
      kpi.auditNum = num(row.auditNum);
      kpi.overdueNum = num(row.overdueNum);
      kpi.issueRate = num(row.issueRate);
      kpi.noCourseNum = num(row.noCourseNum);
      kpi.noObjectNum = num(row.noObjectNum);
      kpi.futureNum = num(row.futureNum);
      kpi.loadedAt = row.loadedAt || '';
    })
    .catch((e) => {
      err.kpi = e.message || '指标服务失败';
    })
    .finally(() => {
      load.kpi = false;
    })
}

// ------- 趋势 -------
function loadTrend() {
  load.trend = true;
  err.trend = '';
  return callService(trendCode, { typeId: typeFilter.id })
    .then((data) => {
      trend.value = pickRows(data);
    })
    .catch((e) => {
      err.trend = e.message || '趋势服务失败';
    })
    .finally(() => {
      load.trend = false;
    })
}

// ------- 结构 -------
function loadTypes() {
  load.type = true;
  err.type = '';
  return callService(typeCode, { ym: monthArg() })
    .then((data) => {
      types.value = pickRows(data);
    })
    .catch((e) => {
      err.type = e.message || '结构服务失败';
    })
    .finally(() => {
      load.type = false;
    })
}

// ------- 缺口清单 -------
function loadGap() {
  load.gap = true;
  err.gap = '';
  return callService(gapCode, {
    gapType: gapType.value,
    ym: monthArg(),
    typeId: typeFilter.id,
    page: page.value,
    perPage: perPage.value
  })
    .then((data) => {
      const rows = pickRows(data);
      gapRows.value = rows;
      gapTotal.value = data && data.total !== undefined ? num(data.total) : rows.length;
    })
    .catch((e) => {
      err.gap = e.message || '缺口清单服务失败';
    })
    .finally(() => {
      load.gap = false;
    })
}

function refreshAll() {
  return Promise.all([loadKpi(), loadTrend(), loadTypes(), loadGap()])
}

function retryFailed() {
  const jobs = [];
  if (err.kpi) jobs.push(loadKpi());
  if (err.trend) jobs.push(loadTrend());
  if (err.type) jobs.push(loadTypes());
  if (err.gap) jobs.push(loadGap());
  if (!jobs.length) return refreshAll()
  return Promise.all(jobs)
}

function pickMonthMode(key) {
  if (monthMode.value === key && key !== 'all') return
  monthMode.value = key;
  if (key === 'all') {
    month.value = '';
  } else if (key === 'last') {
    month.value = lastYm;
  } else {
    month.value = currentYm;
  }
  onMonthChange();
}

function onPickerMonth() {
  monthMode.value = 'month';
  onMonthChange();
}

function onMonthChange() {
  page.value = 1;
  loadKpi();
  loadTypes();
  loadGap();
}

function onTypeClick(seg) {
  if (!seg || num(seg.planCnt) === 0) return
  if (typeFilter.id === seg.typeId) {
    clearType();
    return
  }
  typeFilter.id = seg.typeId;
  typeFilter.name = seg.typeName;
  page.value = 1;
  loadKpi();
  loadTrend();
  loadTypes();
  loadGap();
}

function clearType() {
  if (!typeFilter.id) return
  typeFilter.id = '';
  typeFilter.name = '';
  page.value = 1;
  loadKpi();
  loadTrend();
  loadTypes();
  loadGap();
}

function switchGapType(key) {
  if (gapType.value === key) return
  gapType.value = key;
  page.value = 1;
  loadGap();
}

function locateOverdue() {
  if (num(kpi.overdueNum) === 0) {
    ElMessage({
      message: `当前窗口没有超期未关闭的计划${monthMode.value === 'all' ? '' : '；点「全部月份」可看累计缺口'}`,
      type: 'success'
    });
    return
  }
  const changed = gapType.value !== 'overdue';
  gapType.value = 'overdue';
  page.value = 1;
  const tick = changed ? loadGap() : Promise.resolve();
  tick.then(() => {
    if (gapBox.value && gapBox.value.scrollIntoView) {
      gapBox.value.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
    }
    flashOverdue.value = true;
    setTimeout(() => {
      flashOverdue.value = false;
    }, 2000);
  });
}

function gapCount(key) {
  if (key === 'overdue') return kpi.overdueNum
  if (key === 'noCourse') return kpi.noCourseNum
  return kpi.noObjectNum
}

function onPageChange(next) {
  page.value = next;
  loadGap();
}

function onSizeChange(size) {
  perPage.value = size;
  page.value = 1;
  loadGap();
}

// ------- 模态 -------
function openPlan(row) {
  if (!row || !row.id) return
  form.title = '查看计划 · ' + (row.planName || row.planCode || '');
  form.path = `/app/${appKey.value}/dynamic/${TABLE}/form`;
  form.mode = 'view';
  form.id = row.id;
  form.visible = true;
}

function onFormSaved() {
  form.visible = false;
  refreshAll();
}

// ------- 展示派生 -------
const trendRows = computed(() => {
  return [...trend.value].sort((a, b) => String(a.monthLabel).localeCompare(String(b.monthLabel)))
});
const trendPlanSum = computed(() => trendRows.value.reduce((s, r) => s + num(r.planCnt), 0));
const trendIssuedSum = computed(() => trendRows.value.reduce((s, r) => s + num(r.issuedCnt), 0));
const trendRate = computed(() => {
  const total = trendPlanSum.value;
  return total ? Math.round((trendIssuedSum.value * 1000) / total) / 10 : 0
});
const trendMax = computed(() => {
  let max = 1;
  trendRows.value.forEach((r) => {
    max = Math.max(max, num(r.planCnt), num(r.issuedCnt));
  });
  return max
});

function yOf(value) {
  return 154 - (num(value) / trendMax.value) * 150
}
function xOf(index, total) {
  if (total <= 1) return 380
  return (index / (total - 1)) * 740 + 10
}

const trendDots = computed(() => {
  const rows = trendRows.value;
  return rows.map((r, i) => ({
    label: r.monthLabel,
    short: String(r.monthLabel).slice(5) + '月',
    plan: num(r.planCnt),
    issued: num(r.issuedCnt),
    rate: num(r.planCnt) ? Math.round((num(r.issuedCnt) * 1000) / num(r.planCnt)) / 10 : 0,
    x: xOf(i, rows.length),
    y1: yOf(r.planCnt),
    y2: yOf(r.issuedCnt),
    pct: rows.length > 1 ? (i / (rows.length - 1)) * 100 : 50
  }))
});

const trendPlanPoints = computed(() => trendDots.value.map((d) => `${d.x},${d.y1}`).join(' '));
const trendIssuedPoints = computed(() => trendDots.value.map((d) => `${d.x},${d.y2}`).join(' '));
const trendAreaPath = computed(() => {
  const dots = trendDots.value;
  if (!dots.length) return ''
  const head = `M ${dots[0].x} 154`;
  const body = dots.map((d) => `L ${d.x} ${d.y1}`).join(' ');
  return `${head} ${body} L ${dots[dots.length - 1].x} 154 Z`
});
const hoverDot = computed(() => (hoverIdx.value >= 0 ? trendDots.value[hoverIdx.value] || null : null));

const typeRows = computed(() => types.value || []);
const selectedTypeCnt = computed(() => {
  const hit = typeRows.value.find((t) => t.typeId === typeFilter.id);
  return hit ? num(hit.planCnt) : 0
});
const donutSegs = computed(() => {
  const rows = typeRows.value;
  const total = rows.reduce((s, r) => s + num(r.planCnt), 0);
  const circumference = 2 * Math.PI * 70;
  let acc = 0;
  return rows.map((r, i) => {
    const share = total ? num(r.planCnt) / total : 0;
    const len = Math.max(share * circumference - 2, 0);
    const seg = {
      typeId: r.typeId,
      typeName: r.typeName,
      planCnt: num(r.planCnt),
      issuedCnt: num(r.issuedCnt),
      overdueCnt: num(r.overdueCnt),
      share,
      dash: `${len} ${circumference}`,
      offset: -acc * circumference,
      color: TYPE_COLORS[i % TYPE_COLORS.length]
    };
    acc += share;
    return seg
  })
});

const maxOverdueDays = computed(() => {
  if (gapType.value !== 'overdue') return 0
  return gapRows.value.reduce((m, r) => Math.max(m, num(r.overdueDays)), 0)
});
const emptyTitle = computed(() => {
  const hit = GAP_SEGMENTS.find((s) => s.key === gapType.value);
  return hit ? hit.emptyTitle : '暂无缺口'
});
const emptySub = computed(() => {
  const hit = GAP_SEGMENTS.find((s) => s.key === gapType.value);
  return hit ? hit.emptySub : '换个月份或清空类型过滤再看看'
});

function statusClass(status) {
  if (status === '已下达') return 'pxjh-tag--issued'
  if (status === '待审批') return 'pxjh-tag--audit'
  if (status === '已关闭') return 'pxjh-tag--closed'
  return 'pxjh-tag--draft'
}
function overdueClass(days) {
  const n = num(days);
  if (n > 60) return 'pxjh-num--bad'
  if (n > 30) return 'pxjh-num--warn'
  return ''
}
function rowClass() {
  return ''
}

onMounted(() => {
  refreshAll();
});

return (_ctx, _cache) => {
  const _component_el_date_picker = resolveComponent("el-date-picker");
  const _component_el_button = resolveComponent("el-button");
  const _component_el_alert = resolveComponent("el-alert");
  const _component_el_table_column = resolveComponent("el-table-column");
  const _component_el_table = resolveComponent("el-table");
  const _component_el_pagination = resolveComponent("el-pagination");
  const _component_dynamic_renderer = resolveComponent("dynamic-renderer");
  const _component_el_dialog = resolveComponent("el-dialog");

  return (openBlock(), createElementBlock("div", _hoisted_1, [
    createElementVNode("header", _hoisted_2, [
      createElementVNode("div", _hoisted_3, [
        _cache[10] || (_cache[10] = createElementVNode("h1", { class: "pxjh-head__title" }, "培训计划执行看板", -1)),
        _cache[11] || (_cache[11] = createElementVNode("p", { class: "pxjh-head__sub" }, " 跨计划聚合：计划总数 / 已下达 / 待审批 / 超期未关闭四项，配近 12 月下达节奏与培训类型结构； 缺口清单只读下钻，完成率归档案子系统，本页不含完成率 ", -1)),
        createElementVNode("div", _hoisted_4, [
          createElementVNode("span", _hoisted_5, "数据截至 " + toDisplayString(kpi.loadedAt || '—'), 1),
          (typeFilter.id)
            ? (openBlock(), createElementBlock("span", _hoisted_6, [
                createTextVNode(" 已筛类型：" + toDisplayString(typeFilter.name) + " ", 1),
                createElementVNode("button", {
                  class: "pxjh-chip__x",
                  type: "button",
                  title: "复原全部类型",
                  onClick: clearType
                }, "×")
              ]))
            : (openBlock(), createElementBlock("span", _hoisted_7, "未按类型过滤")),
          (futureNum.value > 0)
            ? (openBlock(), createElementBlock("span", _hoisted_8, " 另有 " + toDisplayString(futureNum.value) + " 条计划排期在 " + toDisplayString(monthLabelOfCurrent) + " 之后，计入 KPI 不计入趋势 ", 1))
            : createCommentVNode("", true)
        ])
      ]),
      createElementVNode("div", _hoisted_9, [
        createElementVNode("div", _hoisted_10, [
          (openBlock(), createElementBlock(Fragment, null, renderList(MONTH_PILLS, (pill) => {
            return createElementVNode("button", {
              key: pill.key,
              class: normalizeClass(["pxjh-pill", { 'is-active': monthMode.value === pill.key }]),
              type: "button",
              onClick: $event => (pickMonthMode(pill.key))
            }, toDisplayString(pill.label), 11, _hoisted_11)
          }), 64))
        ]),
        createVNode(_component_el_date_picker, {
          modelValue: month.value,
          "onUpdate:modelValue": _cache[0] || (_cache[0] = $event => ((month).value = $event)),
          class: "pxjh-month",
          type: "month",
          size: "small",
          "value-format": "YYYY-MM",
          format: "YYYY 年 M 月",
          placeholder: "选择月份",
          clearable: false,
          disabled: monthMode.value === 'all',
          onChange: onPickerMonth
        }, null, 8, ["modelValue", "disabled"]),
        createVNode(_component_el_button, {
          class: "pxjh-refresh",
          size: "small",
          loading: anyLoading.value,
          onClick: refreshAll
        }, {
          default: withCtx(() => [...(_cache[12] || (_cache[12] = [
            createTextVNode("刷新", -1)
          ]))]),
          _: 1
        }, 8, ["loading"])
      ])
    ]),
    createElementVNode("div", _hoisted_12, [
      (anyError.value)
        ? (openBlock(), createBlock(_component_el_alert, {
            key: 0,
            class: "pxjh-alert",
            type: "error",
            closable: false,
            "show-icon": ""
          }, {
            title: withCtx(() => [
              createElementVNode("span", _hoisted_13, "部分区块加载失败：" + toDisplayString(anyError.value), 1),
              createVNode(_component_el_button, {
                link: "",
                type: "primary",
                class: "pxjh-alert__retry",
                onClick: retryFailed
              }, {
                default: withCtx(() => [...(_cache[13] || (_cache[13] = [
                  createTextVNode("重试", -1)
                ]))]),
                _: 1
              })
            ]),
            _: 1
          }))
        : createCommentVNode("", true),
      createElementVNode("section", _hoisted_14, [
        createElementVNode("div", _hoisted_15, [
          _cache[14] || (_cache[14] = createElementVNode("span", { class: "pxjh-kpi__label" }, "计划总数", -1)),
          createElementVNode("b", _hoisted_16, toDisplayString(num(kpi.planTotal)), 1),
          createElementVNode("span", _hoisted_17, " 下达率 " + toDisplayString(rateText(kpi.issueRate, kpi.planTotal)), 1)
        ]),
        createElementVNode("div", _hoisted_18, [
          _cache[15] || (_cache[15] = createElementVNode("span", { class: "pxjh-kpi__label" }, "已下达", -1)),
          createElementVNode("b", _hoisted_19, toDisplayString(num(kpi.issuedNum)), 1),
          createElementVNode("span", _hoisted_20, "占计划总数 " + toDisplayString(shareText(kpi.issuedNum, kpi.planTotal)), 1)
        ]),
        createElementVNode("div", _hoisted_21, [
          _cache[16] || (_cache[16] = createElementVNode("span", { class: "pxjh-kpi__label" }, "待审批", -1)),
          createElementVNode("b", _hoisted_22, toDisplayString(num(kpi.auditNum)), 1),
          createElementVNode("span", _hoisted_23, "占计划总数 " + toDisplayString(shareText(kpi.auditNum, kpi.planTotal)), 1)
        ]),
        createElementVNode("button", {
          class: normalizeClass(["pxjh-kpi pxjh-kpi--overdue", { 'is-hot': num(kpi.overdueNum) > 0, 'is-flash': flashOverdue.value }]),
          type: "button",
          title: "点此定位超期未关闭清单",
          onClick: locateOverdue
        }, [
          _cache[17] || (_cache[17] = createElementVNode("span", { class: "pxjh-kpi__label" }, "超期未关闭", -1)),
          createElementVNode("b", _hoisted_24, toDisplayString(num(kpi.overdueNum)), 1),
          createElementVNode("span", _hoisted_25, toDisplayString(num(kpi.overdueNum) > 0 ? `点此定位清单${maxOverdueDays.value > 0 ? '，最久 ' + maxOverdueDays.value + ' 天' : ''}` : '本窗口无超期'), 1)
        ], 2)
      ]),
      createElementVNode("section", {
        ref_key: "trendBox",
        ref: trendBox,
        class: "pxjh-card pxjh-trend",
        "aria-label": "近 12 月计划数与下达数"
      }, [
        createElementVNode("header", _hoisted_26, [
          _cache[21] || (_cache[21] = createElementVNode("div", null, [
            createElementVNode("h2", { class: "pxjh-card__title" }, "近 12 月计划数与下达数"),
            createElementVNode("p", { class: "pxjh-card__sub" }, " 窗口固定为本月往前 11 个月至本月；双序列同用计划开始日期所属月，下达数=该月计划中「已下达」条数 ")
          ], -1)),
          createElementVNode("div", _hoisted_27, [
            createElementVNode("span", _hoisted_28, [
              _cache[18] || (_cache[18] = createTextVNode(" 窗口计划数 ", -1)),
              createElementVNode("b", null, toDisplayString(trendPlanSum.value), 1)
            ]),
            createElementVNode("span", _hoisted_29, [
              _cache[19] || (_cache[19] = createTextVNode(" 窗口下达数 ", -1)),
              createElementVNode("b", null, toDisplayString(trendIssuedSum.value), 1)
            ]),
            createElementVNode("span", _hoisted_30, [
              _cache[20] || (_cache[20] = createTextVNode(" 窗口下达率 ", -1)),
              createElementVNode("b", null, toDisplayString(rateText(trendRate.value, trendPlanSum.value)), 1)
            ])
          ])
        ]),
        createElementVNode("div", _hoisted_31, [
          (trendLoading.value)
            ? (openBlock(), createElementBlock("div", _hoisted_32, [...(_cache[22] || (_cache[22] = [
                createElementVNode("span", { class: "pxjh-skeleton__bar" }, null, -1),
                createElementVNode("span", { class: "pxjh-skeleton__bar pxjh-skeleton__bar--short" }, null, -1)
              ]))]))
            : (trendError.value)
              ? (openBlock(), createElementBlock("div", _hoisted_33, [
                  _cache[24] || (_cache[24] = createElementVNode("span", { class: "pxjh-error__icon" }, "!", -1)),
                  createElementVNode("span", _hoisted_34, toDisplayString(trendError.value), 1),
                  createVNode(_component_el_button, {
                    size: "small",
                    class: "pxjh-error__btn",
                    onClick: _cache[1] || (_cache[1] = $event => (loadTrend()))
                  }, {
                    default: withCtx(() => [...(_cache[23] || (_cache[23] = [
                      createTextVNode("重试", -1)
                    ]))]),
                    _: 1
                  })
                ]))
              : (!trendRows.value.length)
                ? (openBlock(), createElementBlock("div", _hoisted_35, [...(_cache[25] || (_cache[25] = [
                    createElementVNode("span", { class: "pxjh-empty__title" }, "该窗口内没有计划", -1),
                    createElementVNode("span", { class: "pxjh-empty__sub" }, "换个月份或清空类型过滤再看看", -1)
                  ]))]))
                : (openBlock(), createElementBlock("div", _hoisted_36, [
                    createElementVNode("div", _hoisted_37, [
                      createElementVNode("span", null, "峰值 " + toDisplayString(trendMax.value) + " 条/月", 1),
                      _cache[26] || (_cache[26] = createElementVNode("span", null, "0", -1))
                    ]),
                    createElementVNode("div", _hoisted_38, [
                      (openBlock(), createElementBlock("svg", _hoisted_39, [
                        _cache[27] || (_cache[27] = createStaticVNode("<defs data-v-b5efbd18><linearGradient id=\"pxjhAreaGrad\" x1=\"0\" y1=\"0\" x2=\"0\" y2=\"1\" data-v-b5efbd18><stop offset=\"0%\" stop-color=\"#7FB6E8\" stop-opacity=\"0.42\" data-v-b5efbd18></stop><stop offset=\"100%\" stop-color=\"#7FB6E8\" stop-opacity=\"0\" data-v-b5efbd18></stop></linearGradient><linearGradient id=\"pxjhLineGrad\" x1=\"0\" y1=\"0\" x2=\"1\" y2=\"0\" data-v-b5efbd18><stop offset=\"0%\" stop-color=\"#7FB6E8\" data-v-b5efbd18></stop><stop offset=\"100%\" stop-color=\"#1B5FA8\" data-v-b5efbd18></stop></linearGradient></defs>", 1)),
                        (openBlock(), createElementBlock(Fragment, null, renderList(GRID, (g, gi) => {
                          return createElementVNode("line", {
                            key: 'g' + gi,
                            x1: "0",
                            y1: g,
                            x2: "760",
                            y2: g,
                            class: "pxjh-grid"
                          }, null, 8, _hoisted_40)
                        }), 64)),
                        createElementVNode("path", {
                          d: trendAreaPath.value,
                          class: "pxjh-area"
                        }, null, 8, _hoisted_41),
                        createElementVNode("polyline", {
                          points: trendPlanPoints.value,
                          class: "pxjh-line pxjh-line--plan"
                        }, null, 8, _hoisted_42),
                        createElementVNode("polyline", {
                          points: trendIssuedPoints.value,
                          class: "pxjh-line pxjh-line--issued"
                        }, null, 8, _hoisted_43),
                        (openBlock(true), createElementBlock(Fragment, null, renderList(trendDots.value, (dot, di) => {
                          return (openBlock(), createElementBlock("circle", {
                            key: 'd' + di,
                            cx: dot.x,
                            cy: dot.y1,
                            r: "4",
                            class: "pxjh-dot pxjh-dot--plan",
                            tabindex: "0",
                            onMouseenter: $event => (hoverIdx.value = di),
                            onFocus: $event => (hoverIdx.value = di),
                            onMouseleave: _cache[2] || (_cache[2] = $event => (hoverIdx.value = -1)),
                            onBlur: _cache[3] || (_cache[3] = $event => (hoverIdx.value = -1))
                          }, null, 40, _hoisted_44))
                        }), 128)),
                        (openBlock(true), createElementBlock(Fragment, null, renderList(trendDots.value, (dot, di) => {
                          return (openBlock(), createElementBlock("circle", {
                            key: 'e' + di,
                            cx: dot.x,
                            cy: dot.y2,
                            r: "3.5",
                            class: "pxjh-dot pxjh-dot--issued",
                            tabindex: "0",
                            onMouseenter: $event => (hoverIdx.value = di),
                            onFocus: $event => (hoverIdx.value = di),
                            onMouseleave: _cache[4] || (_cache[4] = $event => (hoverIdx.value = -1)),
                            onBlur: _cache[5] || (_cache[5] = $event => (hoverIdx.value = -1))
                          }, null, 40, _hoisted_45))
                        }), 128))
                      ])),
                      (hoverDot.value)
                        ? (openBlock(), createElementBlock("div", {
                            key: 0,
                            class: "pxjh-tip",
                            style: normalizeStyle({ left: hoverDot.value.pct + '%' })
                          }, [
                            createElementVNode("b", null, toDisplayString(hoverDot.value.label), 1),
                            createElementVNode("span", null, "计划数 " + toDisplayString(hoverDot.value.plan), 1),
                            createElementVNode("span", null, "下达数 " + toDisplayString(hoverDot.value.issued), 1),
                            createElementVNode("span", null, "当月下达率 " + toDisplayString(rateText(hoverDot.value.rate, hoverDot.value.plan)), 1)
                          ], 4))
                        : createCommentVNode("", true)
                    ]),
                    createElementVNode("div", _hoisted_46, [
                      (openBlock(true), createElementBlock(Fragment, null, renderList(trendDots.value, (dot, ai) => {
                        return (openBlock(), createElementBlock("span", {
                          key: 'a' + ai,
                          class: "pxjh-chart__axis-label"
                        }, toDisplayString(dot.short), 1))
                      }), 128))
                    ]),
                    createElementVNode("div", _hoisted_47, [
                      _cache[28] || (_cache[28] = createElementVNode("span", { class: "pxjh-legend pxjh-legend--plan" }, "计划数", -1)),
                      _cache[29] || (_cache[29] = createElementVNode("span", { class: "pxjh-legend pxjh-legend--issued" }, "下达数", -1)),
                      createElementVNode("span", _hoisted_48, "脚注：本月之后排期的 " + toDisplayString(futureNum.value) + " 条计划不计入趋势", 1)
                    ])
                  ]))
        ])
      ], 512),
      createElementVNode("section", _hoisted_49, [
        createElementVNode("header", _hoisted_50, [
          _cache[31] || (_cache[31] = createElementVNode("div", null, [
            createElementVNode("h2", { class: "pxjh-card__title" }, "培训类型结构"),
            createElementVNode("p", { class: "pxjh-card__sub" }, "结构块按计划条数占比；点块或图例按该类型过滤 KPI、趋势与三张缺口清单")
          ], -1)),
          createElementVNode("div", _hoisted_51, [
            createElementVNode("span", _hoisted_52, [
              _cache[30] || (_cache[30] = createTextVNode("类型数 ", -1)),
              createElementVNode("b", null, toDisplayString(typeRows.value.length), 1)
            ]),
            createElementVNode("button", {
              class: "pxjh-fact pxjh-fact--link",
              type: "button",
              disabled: !typeFilter.id,
              onClick: clearType
            }, toDisplayString(typeFilter.id ? '复原全部' : '未过滤'), 9, _hoisted_53)
          ])
        ]),
        createElementVNode("div", _hoisted_54, [
          (typeLoading.value)
            ? (openBlock(), createElementBlock("div", _hoisted_55, [...(_cache[32] || (_cache[32] = [
                createElementVNode("span", { class: "pxjh-skeleton__ring" }, null, -1)
              ]))]))
            : (typeError.value)
              ? (openBlock(), createElementBlock("div", _hoisted_56, [
                  _cache[34] || (_cache[34] = createElementVNode("span", { class: "pxjh-error__icon" }, "!", -1)),
                  createElementVNode("span", _hoisted_57, toDisplayString(typeError.value), 1),
                  createVNode(_component_el_button, {
                    size: "small",
                    class: "pxjh-error__btn",
                    onClick: _cache[6] || (_cache[6] = $event => (loadTypes()))
                  }, {
                    default: withCtx(() => [...(_cache[33] || (_cache[33] = [
                      createTextVNode("重试", -1)
                    ]))]),
                    _: 1
                  })
                ]))
              : (!typeRows.value.length)
                ? (openBlock(), createElementBlock("div", _hoisted_58, [...(_cache[35] || (_cache[35] = [
                    createElementVNode("span", { class: "pxjh-empty__title" }, "没有可分析的类型", -1),
                    createElementVNode("span", { class: "pxjh-empty__sub" }, "培训类型字典缺叶子节点，请先维护计划类型", -1)
                  ]))]))
                : (openBlock(), createElementBlock(Fragment, { key: 3 }, [
                    createElementVNode("div", _hoisted_59, [
                      (openBlock(), createElementBlock("svg", _hoisted_60, [
                        _cache[36] || (_cache[36] = createElementVNode("circle", {
                          cx: "100",
                          cy: "100",
                          r: "70",
                          class: "pxjh-donut__track"
                        }, null, -1)),
                        (openBlock(true), createElementBlock(Fragment, null, renderList(donutSegs.value, (seg) => {
                          return (openBlock(), createElementBlock("circle", {
                            key: seg.typeId,
                            cx: "100",
                            cy: "100",
                            r: "70",
                            class: normalizeClass(["pxjh-donut__seg", { 'is-dim': !!typeFilter.id && typeFilter.id !== seg.typeId }]),
                            style: normalizeStyle({ stroke: seg.color, strokeDasharray: seg.dash, strokeDashoffset: seg.offset }),
                            role: "button",
                            tabindex: "0",
                            "aria-label": `${seg.typeName} ${seg.planCnt} 条`,
                            onClick: $event => (onTypeClick(seg)),
                            onKeyup: [
                              withKeys($event => (onTypeClick(seg)), ["enter"]),
                              withKeys($event => (onTypeClick(seg)), ["space"])
                            ]
                          }, null, 46, _hoisted_61))
                        }), 128))
                      ])),
                      createElementVNode("div", _hoisted_62, [
                        createElementVNode("b", null, toDisplayString(typeFilter.id ? num(selectedTypeCnt.value) : num(kpi.planTotal)), 1),
                        createElementVNode("span", null, toDisplayString(typeFilter.id ? '当前类型条数' : '计划总数'), 1)
                      ])
                    ]),
                    createElementVNode("ul", _hoisted_63, [
                      (openBlock(true), createElementBlock(Fragment, null, renderList(donutSegs.value, (seg) => {
                        return (openBlock(), createElementBlock("li", {
                          key: 'l' + seg.typeId,
                          class: normalizeClass(["pxjh-legend-item", { 'is-active': typeFilter.id === seg.typeId, 'is-empty': num(seg.planCnt) === 0 }])
                        }, [
                          createElementVNode("button", {
                            class: "pxjh-legend-item__btn",
                            type: "button",
                            disabled: num(seg.planCnt) === 0,
                            onClick: $event => (onTypeClick(seg))
                          }, [
                            createElementVNode("i", {
                              class: "pxjh-legend-item__dot",
                              style: normalizeStyle({ background: seg.color })
                            }, null, 4),
                            createElementVNode("span", _hoisted_65, toDisplayString(seg.typeName), 1),
                            createElementVNode("b", _hoisted_66, toDisplayString(num(seg.planCnt)), 1),
                            createElementVNode("span", _hoisted_67, "已下达 " + toDisplayString(num(seg.issuedCnt)) + " · 超期 " + toDisplayString(num(seg.overdueCnt)), 1)
                          ], 8, _hoisted_64)
                        ], 2))
                      }), 128))
                    ])
                  ], 64))
        ])
      ], 512),
      createElementVNode("section", {
        ref_key: "gapBox",
        ref: gapBox,
        class: "pxjh-card pxjh-gap",
        "aria-label": "缺口清单"
      }, [
        createElementVNode("header", _hoisted_68, [
          _cache[37] || (_cache[37] = createElementVNode("div", null, [
            createElementVNode("h2", { class: "pxjh-card__title" }, "缺口清单"),
            createElementVNode("p", { class: "pxjh-card__sub" }, "三类缺口与角标同条件；点行打开计划表单只读查看，本页不改数")
          ], -1)),
          createElementVNode("div", _hoisted_69, [
            (openBlock(), createElementBlock(Fragment, null, renderList(GAP_SEGMENTS, (seg) => {
              return createElementVNode("button", {
                key: seg.key,
                class: normalizeClass(["pxjh-seg__item", { 'is-active': gapType.value === seg.key }]),
                type: "button",
                onClick: $event => (switchGapType(seg.key))
              }, [
                createElementVNode("span", _hoisted_71, toDisplayString(seg.label), 1),
                createElementVNode("b", _hoisted_72, toDisplayString(num(gapCount(seg.key))), 1)
              ], 10, _hoisted_70)
            }), 64))
          ])
        ]),
        createElementVNode("div", {
          class: normalizeClass(["pxjh-gap__body", { 'is-busy': gapLoading.value && gapRows.value.length > 0 }])
        }, [
          (gapLoading.value && !gapRows.value.length)
            ? (openBlock(), createElementBlock("div", _hoisted_73, [
                (openBlock(), createElementBlock(Fragment, null, renderList(3, (n) => {
                  return createElementVNode("span", {
                    key: n,
                    class: "pxjh-skeleton__row"
                  })
                }), 64))
              ]))
            : (gapError.value)
              ? (openBlock(), createElementBlock("div", _hoisted_74, [
                  _cache[39] || (_cache[39] = createElementVNode("span", { class: "pxjh-error__icon" }, "!", -1)),
                  createElementVNode("span", _hoisted_75, toDisplayString(gapError.value), 1),
                  createVNode(_component_el_button, {
                    size: "small",
                    class: "pxjh-error__btn",
                    onClick: _cache[7] || (_cache[7] = $event => (loadGap()))
                  }, {
                    default: withCtx(() => [...(_cache[38] || (_cache[38] = [
                      createTextVNode("重试", -1)
                    ]))]),
                    _: 1
                  })
                ]))
              : (!gapRows.value.length)
                ? (openBlock(), createElementBlock("div", _hoisted_76, [
                    _cache[41] || (_cache[41] = createElementVNode("span", { class: "pxjh-empty__icon" }, "✓", -1)),
                    createElementVNode("span", _hoisted_77, toDisplayString(emptyTitle.value), 1),
                    createElementVNode("span", _hoisted_78, toDisplayString(emptySub.value), 1),
                    (gapType.value === 'overdue' && monthMode.value !== 'all')
                      ? (openBlock(), createBlock(_component_el_button, {
                          key: 0,
                          class: "pxjh-empty__btn",
                          size: "small",
                          onClick: _cache[8] || (_cache[8] = $event => (pickMonthMode('all')))
                        }, {
                          default: withCtx(() => [...(_cache[40] || (_cache[40] = [
                            createTextVNode(" 切到全部月份看累计缺口 ", -1)
                          ]))]),
                          _: 1
                        }))
                      : createCommentVNode("", true)
                  ]))
                : (openBlock(), createBlock(_component_el_table, {
                    key: 3,
                    data: gapRows.value,
                    class: "pxjh-table",
                    "row-key": "id",
                    size: "small",
                    "row-class-name": rowClass,
                    onRowClick: openPlan
                  }, {
                    default: withCtx(() => [
                      createVNode(_component_el_table_column, {
                        label: "计划编号",
                        "min-width": "118"
                      }, {
                        default: withCtx((scope) => [
                          createElementVNode("button", {
                            class: "pxjh-link",
                            type: "button",
                            onClick: withModifiers($event => (openPlan(scope.row)), ["stop"])
                          }, toDisplayString(scope.row.planCode), 9, _hoisted_79)
                        ]),
                        _: 1
                      }),
                      createVNode(_component_el_table_column, {
                        prop: "planName",
                        label: "计划名称",
                        "min-width": "220",
                        "show-overflow-tooltip": ""
                      }),
                      createVNode(_component_el_table_column, {
                        prop: "typeName",
                        label: "类型",
                        "min-width": "110"
                      }),
                      createVNode(_component_el_table_column, {
                        label: "状态",
                        "min-width": "92"
                      }, {
                        default: withCtx((scope) => [
                          createElementVNode("span", {
                            class: normalizeClass(["pxjh-tag", statusClass(scope.row.planStatus)])
                          }, toDisplayString(scope.row.planStatus), 3)
                        ]),
                        _: 1
                      }),
                      createVNode(_component_el_table_column, {
                        prop: "startDate",
                        label: "开始日期",
                        "min-width": "106"
                      }),
                      createVNode(_component_el_table_column, {
                        prop: "endDate",
                        label: "结束日期",
                        "min-width": "106"
                      }),
                      createVNode(_component_el_table_column, {
                        label: "超期天数",
                        "min-width": "96",
                        align: "right"
                      }, {
                        default: withCtx((scope) => [
                          createElementVNode("span", {
                            class: normalizeClass(overdueClass(scope.row.overdueDays))
                          }, toDisplayString(num(scope.row.overdueDays) > 0 ? num(scope.row.overdueDays) + ' 天' : '—'), 3)
                        ]),
                        _: 1
                      }),
                      createVNode(_component_el_table_column, {
                        label: "有效课程",
                        "min-width": "96",
                        align: "right"
                      }, {
                        default: withCtx((scope) => [
                          createElementVNode("span", {
                            class: normalizeClass({ 'pxjh-num--bad': num(scope.row.courseCnt) === 0 })
                          }, toDisplayString(num(scope.row.courseCnt) === 0 ? '未挂课程' : num(scope.row.courseCnt) + ' 门'), 3)
                        ]),
                        _: 1
                      }),
                      createVNode(_component_el_table_column, {
                        label: "应参训人数",
                        "min-width": "106",
                        align: "right"
                      }, {
                        default: withCtx((scope) => [
                          createElementVNode("span", {
                            class: normalizeClass({ 'pxjh-num--warn': num(scope.row.personNum) === 0 })
                          }, toDisplayString(num(scope.row.personNum) === 0 ? '未定对象' : num(scope.row.personNum)), 3)
                        ]),
                        _: 1
                      }),
                      createVNode(_component_el_table_column, {
                        label: "下达时间",
                        "min-width": "140",
                        "class-name": "pxjh-col-optional"
                      }, {
                        default: withCtx((scope) => [
                          createTextVNode(toDisplayString(shortTime(scope.row.issueTime)), 1)
                        ]),
                        _: 1
                      }),
                      createVNode(_component_el_table_column, {
                        label: "操作",
                        width: "76",
                        align: "center"
                      }, {
                        default: withCtx((scope) => [
                          createElementVNode("button", {
                            class: "pxjh-link",
                            type: "button",
                            onClick: withModifiers($event => (openPlan(scope.row)), ["stop"])
                          }, "查看", 8, _hoisted_80)
                        ]),
                        _: 1
                      })
                    ]),
                    _: 1
                  }, 8, ["data"]))
        ], 2),
        createElementVNode("footer", _hoisted_81, [
          _cache[42] || (_cache[42] = createElementVNode("span", { class: "pxjh-gap__note" }, "本页只读：缺口不计入完成率，完成率归档案子系统", -1)),
          createVNode(_component_el_pagination, {
            class: "pxjh-pager",
            background: "",
            small: "",
            total: gapTotal.value,
            "current-page": page.value,
            "page-size": perPage.value,
            "page-sizes": [10, 20, 50],
            layout: "total, sizes, prev, pager, next",
            onCurrentChange: onPageChange,
            onSizeChange: onSizeChange
          }, null, 8, ["total", "current-page", "page-size"])
        ])
      ], 512)
    ]),
    createVNode(_component_el_dialog, {
      modelValue: form.visible,
      "onUpdate:modelValue": _cache[9] || (_cache[9] = $event => ((form.visible) = $event)),
      title: form.title,
      width: "80%",
      top: "5vh",
      "append-to-body": "",
      "destroy-on-close": ""
    }, {
      default: withCtx(() => [
        _cache[43] || (_cache[43] = createElementVNode("p", { class: "pxjh-modal__tip" }, " 计划主记录与计划课程 / 参训对象两个分区都在平台生成表单里维护；本页只做只读查看，不在本页改数、不新增、不删除。 ", -1)),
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
    }, 8, ["modelValue", "title"])
  ]))
}
}

};
const Page = /*#__PURE__*/_export_sfc(_sfc_main, [['__scopeId',"data-v-b5efbd18"]]);

export { Page, Page as default };
