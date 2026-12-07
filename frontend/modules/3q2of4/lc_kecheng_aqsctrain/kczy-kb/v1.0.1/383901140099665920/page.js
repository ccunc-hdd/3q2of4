const { computed, ref, reactive, onMounted, resolveComponent, resolveDirective, openBlock, createElementBlock, createElementVNode, toDisplayString, createVNode, unref, withCtx, createTextVNode, createBlock, createCommentVNode, normalizeClass, withDirectives, Fragment, renderList, vShow, withKeys, withModifiers, normalizeStyle  } = window.__HC_VUE__ || {};
const { useRoute  } = window.__HC_VUE_ROUTER__ || {};

const _export_sfc = (sfc, props) => {
  const target = sfc.__vccOpts || sfc;
  for (const [key, val] of props) {
    target[key] = val;
  }
  return target;
};

const _hoisted_1 = {
  class: "kb-page",
  "data-page-archetype": "A2"
};
const _hoisted_2 = { class: "kb-head" };
const _hoisted_3 = { class: "kb-head__ops" };
const _hoisted_4 = { class: "kb-head__stamp" };
const _hoisted_5 = { class: "kb-error__text" };
const _hoisted_6 = { class: "kb-kpis" };
const _hoisted_7 = { class: "kb-kpi kb-kpi--all" };
const _hoisted_8 = { class: "kb-kpi__value" };
const _hoisted_9 = { class: "kb-kpi kb-kpi--online" };
const _hoisted_10 = { class: "kb-kpi__value" };
const _hoisted_11 = { class: "kb-kpi__foot" };
const _hoisted_12 = { class: "kb-kpi kb-kpi--pending" };
const _hoisted_13 = { class: "kb-kpi__value" };
const _hoisted_14 = { class: "kb-kpi kb-kpi--draft" };
const _hoisted_15 = { class: "kb-kpi__value" };
const _hoisted_16 = { class: "kb-scope" };
const _hoisted_17 = ["title"];
const _hoisted_18 = { class: "kb-scope__gap" };
const _hoisted_19 = { class: "kb-body" };
const _hoisted_20 = {
  key: 0,
  class: "kb-pane kb-pane--trend"
};
const _hoisted_21 = {
  key: 0,
  class: "kb-skeleton"
};
const _hoisted_22 = {
  key: 1,
  class: "kb-empty"
};
const _hoisted_23 = { class: "kb-chart__head" };
const _hoisted_24 = { class: "kb-chart__hover" };
const _hoisted_25 = {
  class: "kb-line",
  viewBox: "0 0 880 250",
  role: "img",
  "aria-label": "近 12 个月上下架折线"
};
const _hoisted_26 = ["x1", "x2", "y1", "y2"];
const _hoisted_27 = ["x", "y"];
const _hoisted_28 = ["d"];
const _hoisted_29 = ["points"];
const _hoisted_30 = ["points"];
const _hoisted_31 = ["cx", "cy", "r", "onMouseenter", "onFocus"];
const _hoisted_32 = ["cx", "cy", "r", "onMouseenter", "onFocus"];
const _hoisted_33 = ["x"];
const _hoisted_34 = {
  key: 1,
  class: "kb-pane kb-pane--structure"
};
const _hoisted_35 = {
  key: 0,
  class: "kb-skeleton"
};
const _hoisted_36 = {
  key: 1,
  class: "kb-empty"
};
const _hoisted_37 = {
  key: 2,
  class: "kb-struct"
};
const _hoisted_38 = { class: "kb-struct__donut" };
const _hoisted_39 = {
  viewBox: "0 0 260 260",
  class: "kb-donut",
  role: "img",
  "aria-label": "课程类别结构环图"
};
const _hoisted_40 = { transform: "rotate(-90 130 130)" };
const _hoisted_41 = ["stroke", "stroke-dasharray", "stroke-dashoffset", "aria-label", "onClick", "onKeydown"];
const _hoisted_42 = {
  class: "kb-donut__num",
  x: "130",
  y: "126",
  "text-anchor": "middle"
};
const _hoisted_43 = {
  class: "kb-donut__cap",
  x: "130",
  y: "150",
  "text-anchor": "middle"
};
const _hoisted_44 = { class: "kb-legend" };
const _hoisted_45 = ["onClick", "onKeydown"];
const _hoisted_46 = { class: "kb-legend__name" };
const _hoisted_47 = { class: "kb-legend__num" };
const _hoisted_48 = { class: "kb-legend__pct" };
const _hoisted_49 = { class: "kb-struct__bars" };
const _hoisted_50 = { class: "kb-chart__head" };
const _hoisted_51 = { class: "kb-chart__hover" };
const _hoisted_52 = ["title"];
const _hoisted_53 = { class: "kb-bar__track" };
const _hoisted_54 = { class: "kb-bar__val" };
const _hoisted_55 = { class: "kb-bar__online" };
const _hoisted_56 = { class: "kb-foot" };
const _hoisted_57 = {
  key: 2,
  class: "kb-pane kb-pane--gap"
};
const _hoisted_58 = {
  key: 0,
  class: "kb-inline-error"
};
const _hoisted_59 = {
  key: 1,
  class: "kb-empty kb-empty--inline"
};
const _hoisted_60 = { class: "kb-empty__title" };
const _hoisted_61 = { class: "kb-empty__ops" };
const _hoisted_62 = ["title", "onClick"];
const _hoisted_63 = {
  key: 0,
  class: "kb-miss"
};
const _hoisted_64 = { key: 1 };
const _hoisted_65 = { class: "kb-pager" };
const PAGE_SIZE = 10;
const TABLE = 'lc_kecheng_aqsctrain';
const CW = 880;
const CH = 250;
const URL_KPI = '/api/lc/data-service/ds_kc_kb_kpi';
const URL_TREND = '/api/lc/data-service/ds_kc_kb_trend';
const URL_CATEGORY = '/api/lc/data-service/ds_kc_kb_category';
const URL_PLANT = '/api/lc/data-service/ds_kc_kb_plant';
const URL_GAP = '/api/lc/data-service/ds_kc_kb_gap';
const URL_FRESH = '/api/lc/data-service/ds_kc_kb_fresh';


const _sfc_main = {
  __name: 'Page',
  setup(__props) {

const ElMessage = new Proxy(function(){}, { apply(_t,_this,args){ const fn=(window.ElementPlus||{})["ElMessage"]; if(typeof fn==='function') return fn(...args); console.error('[lowcode] window.ElementPlus.ElMessage 未注入'); }, get(_t,prop){ const api=(window.ElementPlus||{})["ElMessage"]; const v=api&&api[prop]; return typeof v==='function'?v.bind(api):v; } });
const { Refresh, Plus, DataLine, PieChart  } = window.ElementPlusIconsVue || {};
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


const CIRC = 2 * Math.PI * 96;
const PAD = { l: 44, r: 20, t: 18, b: 30 };
const DONUT_COLORS = ['#1B5FA8', '#2E9E5B', '#D98A1F', '#C24B4B', '#7FB6E8'];

const route = useRoute();
const appKey = computed(() => {
  const hit = (route.path || '').match(/\/app\/([^/]+)\//);
  return hit ? hit[1] : (window.__HC_APP_ID__ || '')
});

const activeTab = ref('trend');
const categoryId = ref('');
const categoryName = ref('');
const page = ref(1);
const hoverIndex = ref(-1);
const loading = ref(false);
const loadingTrend = ref(false);
const loadingStructure = ref(false);
const loadingGap = ref(false);
const errorMsg = ref('');

const kpi = reactive({ total: 0, online: 0, pending: 0, toSubmit: 0, onlineRate: 0, gap: 0 });
const fresh = reactive({ loadedAt: '', dataAt: '', courseCnt: 0 });
const trend = ref([]);
const category = ref([]);
const plant = ref([]);
const gap = reactive({ rows: [], total: 0, error: '' });

let seq = 0;

const form = reactive({ visible: false, mode: 'view', id: null, title: '课程信息', path: '', row: null });

const pickedCategory = computed(() => category.value.find((row) => String(row.categoryId) === categoryId.value) || {});
const plantRows = computed(() => plant.value.filter((row) => n(row.courseCnt) > 0 || row.plantId !== 'none'));
const plantSum = computed(() => plantRows.value.reduce((sum, row) => sum + n(row.courseCnt), 0));
const maxPlant = computed(() => Math.max(1, ...plant.value.map((row) => n(row.courseCnt))));
const hoverMonth = computed(() => (hoverIndex.value >= 0 ? trend.value[hoverIndex.value] : null));
const trendMax = computed(() => Math.max(1, ...trend.value.map((row) => Math.max(n(row.onlineCnt), n(row.offlineCnt)))));
const gridLines = computed(() => {
  const max = trendMax.value;
  return [1, 0.75, 0.5, 0.25, 0].map((ratio) => ({ v: Math.round(max * ratio), y: py(max * ratio) }))
});

const donutSegs = computed(() => {
  const rows = category.value;
  const total = rows.reduce((sum, row) => sum + n(row.courseCnt), 0);
  let acc = 0;
  return rows.map((row, i) => {
    const share = total > 0 ? n(row.courseCnt) / total : 0;
    const len = share * CIRC;
    const seg = {
      categoryId: row.categoryId,
      categoryName: row.categoryName,
      courseCnt: n(row.courseCnt),
      onlineCnt: n(row.onlineCnt),
      color: DONUT_COLORS[i % DONUT_COLORS.length],
      len,
      offset: acc,
      pct: share * 100
    };
    acc += len;
    return seg
  })
});

const onlinePoints = computed(() => trend.value.map((row, i) => px(i) + ',' + py(n(row.onlineCnt))).join(' '));
const offlinePoints = computed(() => trend.value.map((row, i) => px(i) + ',' + py(n(row.offlineCnt))).join(' '));
const areaPath = computed(() => {
  if (!trend.value.length) return ''
  const base = py(0);
  const pts = trend.value.map((row, i) => px(i) + ' ' + py(n(row.onlineCnt)));
  return 'M' + pts[0] + ' L' + pts.slice(1).join(' L') + ' L' + px(trend.value.length - 1) + ' ' + base + ' L' + px(0) + ' ' + base + ' Z'
});

function n(value) {
  const num = Number(value);
  return Number.isFinite(num) ? num : 0
}
function num1(value) {
  return n(value).toFixed(1)
}
function pct(value) {
  return n(value).toFixed(1) + '%'
}
function signed(value) {
  const num = n(value);
  return (num > 0 ? '+' : '') + num.toFixed(1)
}
function fmt(value) {
  if (!value) return '—'
  return String(value).replace('T', ' ').slice(0, 16)
}
function shortMonth(label) {
  return String(label || '').slice(5)
}
function px(i) {
  const span = CW - PAD.l - PAD.r;
  const step = trend.value.length > 1 ? span / (trend.value.length - 1) : 0;
  return PAD.l + i * step
}
function py(value) {
  const inner = CH - PAD.t - PAD.b;
  return PAD.t + (1 - n(value) / trendMax.value) * inner
}
function barWidth(row) {
  return Math.max(4, Math.round((n(row.courseCnt) / maxPlant.value) * 100))
}
function statusTone(status) {
  if (status === '已上架') return 'online'
  if (status === '待上架') return 'pending'
  if (status === '已下架') return 'offline'
  return 'draft'
}
function gapTone(value) {
  if (n(value) > 0) return 'is-more'
  if (n(value) < 0) return 'is-less'
  return ''
}

function call(url, body) {
  const token = seq;
  return request({ url, method: 'post', data: body || {} }).then((res) => {
    if (token !== seq) return null
    if (res && res.code !== undefined && Number(res.code) !== 200) {
      throw new Error(res.msg || '服务返回异常')
    }
    return res && res.data !== undefined ? res.data : res
  })
}
function asRows(data) {
  if (Array.isArray(data)) return data
  if (data && Array.isArray(data.rows)) return data.rows
  return []
}

function loadKpi() {
  return call(URL_KPI, { categoryId: categoryId.value }).then((data) => {
    if (!data) return
    const one = asRows(data)[0] || {};
    kpi.total = n(one.total);
    kpi.online = n(one.online);
    kpi.pending = n(one.pending);
    kpi.toSubmit = n(one.toSubmit);
    kpi.onlineRate = n(one.onlineRate);
    kpi.gap = n(one.gap);
  })
}
function loadFresh() {
  return call(URL_FRESH, {}).then((data) => {
    if (!data) return
    const one = asRows(data)[0] || {};
    fresh.dataAt = one.dataAt || '';
    fresh.loadedAt = one.loadedAt || '';
    fresh.courseCnt = n(one.courseCnt);
  })
}
function loadTrend() {
  loadingTrend.value = true;
  return call(URL_TREND, { categoryId: categoryId.value })
    .then((data) => { if (data) trend.value = asRows(data); })
    .finally(() => { loadingTrend.value = false; })
}
function loadStructure() {
  loadingStructure.value = true;
  return Promise.all([call(URL_CATEGORY, {}), call(URL_PLANT, {})])
    .then(([cats, plants]) => {
      if (!cats && !plants) return
      category.value = asRows(cats);
      plant.value = asRows(plants);
    })
    .finally(() => { loadingStructure.value = false; })
}
function loadGap() {
  loadingGap.value = true;
  gap.error = '';
  return call(URL_GAP, { categoryId: categoryId.value, page: page.value, perPage: PAGE_SIZE })
    .then((data) => {
      if (!data) return
      gap.rows = asRows(data);
      gap.total = n(data.total !== undefined ? data.total : gap.rows.length);
      if (!gap.rows.length && page.value > 1 && gap.total > 0) {
        page.value = Math.max(1, Math.ceil(gap.total / PAGE_SIZE));
        return loadGap()
      }
    })
    .catch((err) => {
      gap.error = '待完善明细加载失败：' + ((err && err.message) || '接口异常');
    })
    .finally(() => { loadingGap.value = false; })
}

function reloadAll() {
  seq += 1;
  loading.value = true;
  errorMsg.value = '';
  return Promise.all([loadKpi(), loadFresh(), loadTrend(), loadStructure(), loadGap()])
    .catch((err) => {
      errorMsg.value = (err && err.message) || '接口异常';
    })
    .finally(() => { loading.value = false; })
}

function refreshAll() {
  categoryId.value = '';
  categoryName.value = '';
  page.value = 1;
  return reloadAll().then(() => {
    ElMessage.success('已刷新，数据截至 ' + (fresh.dataAt || '—'));
  })
}

function retryAll() {
  return reloadAll()
}

function pickCategory(seg) {
  if (!seg) {
    if (!categoryId.value) return
    categoryId.value = '';
    categoryName.value = '';
  } else if (n(seg.courseCnt) === 0) {
    ElMessage.warning('该类别下还没有课程，无法下钻');
    return
  } else {
    const next = String(seg.categoryId);
    if (categoryId.value === next) {
      categoryId.value = '';
      categoryName.value = '';
    } else {
      categoryId.value = next;
      categoryName.value = seg.categoryName;
    }
  }
  page.value = 1;
  seq += 1;
  loading.value = true;
  Promise.all([loadKpi(), loadTrend(), loadGap()])
    .catch((err) => { errorMsg.value = (err && err.message) || '接口异常'; })
    .finally(() => { loading.value = false; });
}

function onTabChange(name) {
  if (name === 'structure' && !category.value.length) loadStructure();
  if (name === 'gap') {
    page.value = 1;
    loadGap();
  }
  if (name === 'trend' && !trend.value.length) loadTrend();
}

function onPageChange(next) {
  page.value = next;
  loadGap();
}

function openView(row) {
  if (!row) return
  openForm('view', row);
}

function openForm(mode, row) {
  const safeMode = mode === 'add' ? 'add' : 'view';
  form.mode = safeMode;
  form.id = safeMode === 'add' ? null : (row && row.id);
  form.row = safeMode === 'add' ? null : row;
  form.title = safeMode === 'add' ? '登记课程（生成表单）' : '查看课程（只读）';
  form.path = '/app/' + appKey.value + '/dynamic/' + TABLE + '/form';
  form.visible = true;
}

function onFormSaved() {
  form.visible = false;
  ElMessage.success('已保存，正在重取看板口径');
  reloadAll();
}

onMounted(() => { reloadAll(); });

return (_ctx, _cache) => {
  const _component_el_button = resolveComponent("el-button");
  const _component_el_alert = resolveComponent("el-alert");
  const _component_el_tab_pane = resolveComponent("el-tab-pane");
  const _component_el_tabs = resolveComponent("el-tabs");
  const _component_el_icon = resolveComponent("el-icon");
  const _component_el_table_column = resolveComponent("el-table-column");
  const _component_el_table = resolveComponent("el-table");
  const _component_el_pagination = resolveComponent("el-pagination");
  const _component_el_descriptions_item = resolveComponent("el-descriptions-item");
  const _component_el_descriptions = resolveComponent("el-descriptions");
  const _component_dynamic_renderer = resolveComponent("dynamic-renderer");
  const _component_el_dialog = resolveComponent("el-dialog");
  const _directive_loading = resolveDirective("loading");

  return (openBlock(), createElementBlock("div", _hoisted_1, [
    createElementVNode("header", _hoisted_2, [
      _cache[13] || (_cache[13] = createElementVNode("div", { class: "kb-head__main" }, [
        createElementVNode("h1", { class: "kb-head__title" }, "课程资源看板"),
        createElementVNode("p", { class: "kb-head__sub" }, "看总量与上架率、近 12 个月上下架节奏、类别结构与待完善课程；点类别块下钻只读明细")
      ], -1)),
      createElementVNode("div", _hoisted_3, [
        createElementVNode("span", _hoisted_4, "数据截至 " + toDisplayString(fresh.dataAt || '—'), 1),
        createVNode(_component_el_button, {
          class: "kb-refresh",
          icon: unref(Refresh),
          loading: loading.value,
          disabled: loading.value,
          onClick: refreshAll
        }, {
          default: withCtx(() => [...(_cache[11] || (_cache[11] = [
            createTextVNode("刷新", -1)
          ]))]),
          _: 1
        }, 8, ["icon", "loading", "disabled"]),
        createVNode(_component_el_button, {
          type: "primary",
          icon: unref(Plus),
          onClick: _cache[0] || (_cache[0] = $event => (openForm('add')))
        }, {
          default: withCtx(() => [...(_cache[12] || (_cache[12] = [
            createTextVNode("登记课程", -1)
          ]))]),
          _: 1
        }, 8, ["icon"])
      ])
    ]),
    (errorMsg.value)
      ? (openBlock(), createBlock(_component_el_alert, {
          key: 0,
          class: "kb-error",
          type: "error",
          closable: false,
          "show-icon": ""
        }, {
          title: withCtx(() => [
            createElementVNode("span", _hoisted_5, "数据加载失败：" + toDisplayString(errorMsg.value), 1),
            createVNode(_component_el_button, {
              link: "",
              type: "primary",
              class: "kb-error__retry",
              onClick: retryAll
            }, {
              default: withCtx(() => [...(_cache[14] || (_cache[14] = [
                createTextVNode("重试", -1)
              ]))]),
              _: 1
            })
          ]),
          _: 1
        }))
      : createCommentVNode("", true),
    createElementVNode("section", _hoisted_6, [
      createElementVNode("article", _hoisted_7, [
        _cache[15] || (_cache[15] = createElementVNode("span", { class: "kb-kpi__label" }, "课程总数", -1)),
        createElementVNode("b", _hoisted_8, toDisplayString(n(kpi.total)), 1),
        _cache[16] || (_cache[16] = createElementVNode("span", { class: "kb-kpi__foot" }, "全部上架状态", -1))
      ]),
      createElementVNode("article", _hoisted_9, [
        _cache[17] || (_cache[17] = createElementVNode("span", { class: "kb-kpi__label" }, "已上架", -1)),
        createElementVNode("b", _hoisted_10, toDisplayString(n(kpi.online)), 1),
        createElementVNode("span", _hoisted_11, "上架率 " + toDisplayString(pct(kpi.onlineRate)), 1)
      ]),
      createElementVNode("article", _hoisted_12, [
        _cache[18] || (_cache[18] = createElementVNode("span", { class: "kb-kpi__label" }, "待上架", -1)),
        createElementVNode("b", _hoisted_13, toDisplayString(n(kpi.pending)), 1),
        _cache[19] || (_cache[19] = createElementVNode("span", { class: "kb-kpi__foot" }, "已送审待生效", -1))
      ]),
      createElementVNode("article", _hoisted_14, [
        _cache[20] || (_cache[20] = createElementVNode("span", { class: "kb-kpi__label" }, "待送审", -1)),
        createElementVNode("b", _hoisted_15, toDisplayString(n(kpi.toSubmit)), 1),
        _cache[21] || (_cache[21] = createElementVNode("span", { class: "kb-kpi__foot" }, "草稿待提交上架", -1))
      ])
    ]),
    createVNode(_component_el_tabs, {
      modelValue: activeTab.value,
      "onUpdate:modelValue": _cache[1] || (_cache[1] = $event => ((activeTab).value = $event)),
      class: "kb-tabs",
      onTabChange: onTabChange
    }, {
      default: withCtx(() => [
        createVNode(_component_el_tab_pane, {
          name: "trend",
          label: `近 12 个月趋势（${trend.value.length} 条）`
        }, null, 8, ["label"]),
        createVNode(_component_el_tab_pane, {
          name: "structure",
          label: `类别结构（${category.value.length} 类）`
        }, null, 8, ["label"]),
        createVNode(_component_el_tab_pane, {
          name: "gap",
          label: `待完善明细（${n(gap.total)} 条）`
        }, null, 8, ["label"])
      ]),
      _: 1
    }, 8, ["modelValue"]),
    createElementVNode("div", _hoisted_16, [
      _cache[22] || (_cache[22] = createElementVNode("span", { class: "kb-scope__label" }, "当前范围", -1)),
      createElementVNode("button", {
        class: normalizeClass(["kb-chip", { 'is-on': !categoryId.value }]),
        onClick: _cache[2] || (_cache[2] = $event => (pickCategory(null)))
      }, "全部类别", 2),
      (categoryId.value)
        ? (openBlock(), createElementBlock("button", {
            key: 0,
            class: "kb-chip kb-chip--picked",
            title: categoryName.value,
            onClick: _cache[3] || (_cache[3] = $event => (pickCategory(null)))
          }, "已筛：" + toDisplayString(categoryName.value) + " ×", 9, _hoisted_17))
        : createCommentVNode("", true),
      createElementVNode("span", _hoisted_18, "待完善 " + toDisplayString(n(kpi.gap)) + " 门（与明细条数同口径）", 1)
    ]),
    createElementVNode("div", _hoisted_19, [
      (activeTab.value === 'trend')
        ? withDirectives((openBlock(), createElementBlock("section", _hoisted_20, [
            (loadingTrend.value && !trend.value.length)
              ? (openBlock(), createElementBlock("div", _hoisted_21, [
                  (openBlock(), createElementBlock(Fragment, null, renderList(3, (i) => {
                    return createElementVNode("div", {
                      key: 'sk' + i,
                      class: "kb-skeleton__row"
                    })
                  }), 64))
                ]))
              : (!trend.value.length)
                ? (openBlock(), createElementBlock("div", _hoisted_22, [
                    createVNode(_component_el_icon, { class: "kb-empty__icon" }, {
                      default: withCtx(() => [
                        createVNode(unref(DataLine))
                      ]),
                      _: 1
                    }),
                    _cache[24] || (_cache[24] = createElementVNode("p", { class: "kb-empty__title" }, "还没有月份数据", -1)),
                    _cache[25] || (_cache[25] = createElementVNode("span", { class: "kb-empty__hint" }, "课程上架或下架后，这里按月累计成双序列", -1)),
                    createVNode(_component_el_button, {
                      size: "small",
                      onClick: refreshAll
                    }, {
                      default: withCtx(() => [...(_cache[23] || (_cache[23] = [
                        createTextVNode("刷新", -1)
                      ]))]),
                      _: 1
                    })
                  ]))
                : (openBlock(), createElementBlock(Fragment, { key: 2 }, [
                    createElementVNode("div", _hoisted_23, [
                      _cache[26] || (_cache[26] = createElementVNode("span", { class: "kb-chart__title" }, "近 12 个月上架 / 下架", -1)),
                      _cache[27] || (_cache[27] = createElementVNode("span", { class: "kb-chart__legend" }, [
                        createElementVNode("i", { class: "kb-dot kb-dot--online" }),
                        createTextVNode("上架"),
                        createElementVNode("i", { class: "kb-dot kb-dot--offline" }),
                        createTextVNode("下架")
                      ], -1)),
                      createElementVNode("span", _hoisted_24, [
                        (hoverMonth.value)
                          ? (openBlock(), createElementBlock(Fragment, { key: 0 }, [
                              createTextVNode(toDisplayString(hoverMonth.value.monthLabel) + " · 上架 " + toDisplayString(n(hoverMonth.value.onlineCnt)) + " / 下架 " + toDisplayString(n(hoverMonth.value.offlineCnt)), 1)
                            ], 64))
                          : (openBlock(), createElementBlock(Fragment, { key: 1 }, [
                              createTextVNode("悬停圆点看当月数值")
                            ], 64))
                      ])
                    ]),
                    (openBlock(), createElementBlock("svg", _hoisted_25, [
                      _cache[28] || (_cache[28] = createElementVNode("defs", null, [
                        createElementVNode("linearGradient", {
                          id: "kbArea",
                          x1: "0",
                          y1: "0",
                          x2: "0",
                          y2: "1"
                        }, [
                          createElementVNode("stop", {
                            offset: "0%",
                            "stop-color": "#7FB6E8",
                            "stop-opacity": "0.42"
                          }),
                          createElementVNode("stop", {
                            offset: "100%",
                            "stop-color": "#7FB6E8",
                            "stop-opacity": "0"
                          })
                        ])
                      ], -1)),
                      (openBlock(true), createElementBlock(Fragment, null, renderList(gridLines.value, (g) => {
                        return (openBlock(), createElementBlock("line", {
                          key: 'g' + g.v,
                          class: "kb-line__grid",
                          x1: PAD.l,
                          x2: 880 - PAD.r,
                          y1: g.y,
                          y2: g.y
                        }, null, 8, _hoisted_26))
                      }), 128)),
                      (openBlock(true), createElementBlock(Fragment, null, renderList(gridLines.value, (g) => {
                        return (openBlock(), createElementBlock("text", {
                          key: 'gt' + g.v,
                          class: "kb-line__axis",
                          x: PAD.l - 8,
                          y: g.y + 4,
                          "text-anchor": "end"
                        }, toDisplayString(g.v), 9, _hoisted_27))
                      }), 128)),
                      createElementVNode("path", {
                        class: "kb-line__area",
                        d: areaPath.value
                      }, null, 8, _hoisted_28),
                      createElementVNode("polyline", {
                        class: "kb-line__series kb-line__series--online",
                        points: onlinePoints.value
                      }, null, 8, _hoisted_29),
                      createElementVNode("polyline", {
                        class: "kb-line__series kb-line__series--offline",
                        points: offlinePoints.value
                      }, null, 8, _hoisted_30),
                      (openBlock(true), createElementBlock(Fragment, null, renderList(trend.value, (row, i) => {
                        return (openBlock(), createElementBlock("g", {
                          key: 'p' + row.monthLabel,
                          class: "kb-line__node"
                        }, [
                          createElementVNode("circle", {
                            class: normalizeClass(["kb-line__dot kb-line__dot--online", { 'is-hot': hoverIndex.value === i }]),
                            cx: px(i),
                            cy: py(n(row.onlineCnt)),
                            r: hoverIndex.value === i ? 6 : 4,
                            tabindex: "0",
                            onMouseenter: $event => (hoverIndex.value = i),
                            onFocus: $event => (hoverIndex.value = i),
                            onMouseleave: _cache[4] || (_cache[4] = $event => (hoverIndex.value = -1)),
                            onBlur: _cache[5] || (_cache[5] = $event => (hoverIndex.value = -1))
                          }, [
                            createElementVNode("title", null, toDisplayString(row.monthLabel) + " 上架 " + toDisplayString(n(row.onlineCnt)), 1)
                          ], 42, _hoisted_31),
                          createElementVNode("circle", {
                            class: normalizeClass(["kb-line__dot kb-line__dot--offline", { 'is-hot': hoverIndex.value === i }]),
                            cx: px(i),
                            cy: py(n(row.offlineCnt)),
                            r: hoverIndex.value === i ? 6 : 4,
                            tabindex: "0",
                            onMouseenter: $event => (hoverIndex.value = i),
                            onFocus: $event => (hoverIndex.value = i),
                            onMouseleave: _cache[6] || (_cache[6] = $event => (hoverIndex.value = -1)),
                            onBlur: _cache[7] || (_cache[7] = $event => (hoverIndex.value = -1))
                          }, [
                            createElementVNode("title", null, toDisplayString(row.monthLabel) + " 下架 " + toDisplayString(n(row.offlineCnt)), 1)
                          ], 42, _hoisted_32)
                        ]))
                      }), 128)),
                      (openBlock(true), createElementBlock(Fragment, null, renderList(trend.value, (row, i) => {
                        return withDirectives((openBlock(), createElementBlock("text", {
                          key: 'x' + row.monthLabel,
                          class: "kb-line__x",
                          x: px(i),
                          y: 250 - 6,
                          "text-anchor": "middle"
                        }, toDisplayString(shortMonth(row.monthLabel)), 9, _hoisted_33)), [
                          [vShow, i % 2 === 0 || i === trend.value.length - 1]
                        ])
                      }), 128))
                    ])),
                    _cache[29] || (_cache[29] = createElementVNode("p", { class: "kb-foot" }, [
                      createTextVNode("窗口固定含当月往前 11 个月；空月补 0 不断线，上架取 "),
                      createElementVNode("code", null, "publish_time"),
                      createTextVNode("、下架取 "),
                      createElementVNode("code", null, "offline_time"),
                      createTextVNode(" 所在月。")
                    ], -1))
                  ], 64))
          ])), [
            [_directive_loading, loadingTrend.value]
          ])
        : (activeTab.value === 'structure')
          ? withDirectives((openBlock(), createElementBlock("section", _hoisted_34, [
              (loadingStructure.value && !category.value.length)
                ? (openBlock(), createElementBlock("div", _hoisted_35, [
                    (openBlock(), createElementBlock(Fragment, null, renderList(3, (i) => {
                      return createElementVNode("div", {
                        key: 'sk2' + i,
                        class: "kb-skeleton__row"
                      })
                    }), 64))
                  ]))
                : (!category.value.length)
                  ? (openBlock(), createElementBlock("div", _hoisted_36, [
                      createVNode(_component_el_icon, { class: "kb-empty__icon" }, {
                        default: withCtx(() => [
                          createVNode(unref(PieChart))
                        ]),
                        _: 1
                      }),
                      _cache[31] || (_cache[31] = createElementVNode("p", { class: "kb-empty__title" }, "还没有课程类别数据", -1)),
                      _cache[32] || (_cache[32] = createElementVNode("span", { class: "kb-empty__hint" }, "先维护课程类别字典，或点刷新重取", -1)),
                      createVNode(_component_el_button, {
                        size: "small",
                        onClick: refreshAll
                      }, {
                        default: withCtx(() => [...(_cache[30] || (_cache[30] = [
                          createTextVNode("刷新", -1)
                        ]))]),
                        _: 1
                      })
                    ]))
                  : (openBlock(), createElementBlock("div", _hoisted_37, [
                      createElementVNode("div", _hoisted_38, [
                        (openBlock(), createElementBlock("svg", _hoisted_39, [
                          _cache[33] || (_cache[33] = createElementVNode("circle", {
                            class: "kb-donut__track",
                            cx: "130",
                            cy: "130",
                            r: "96"
                          }, null, -1)),
                          createElementVNode("g", _hoisted_40, [
                            (openBlock(true), createElementBlock(Fragment, null, renderList(donutSegs.value, (seg, i) => {
                              return (openBlock(), createElementBlock("circle", {
                                key: 'seg' + seg.categoryId,
                                class: normalizeClass(["kb-donut__seg", { 'is-active': categoryId.value === String(seg.categoryId), 'is-dim': categoryId.value && categoryId.value !== String(seg.categoryId), 'is-zero': n(seg.courseCnt) === 0 }]),
                                cx: "130",
                                cy: "130",
                                r: "96",
                                stroke: seg.color,
                                "stroke-dasharray": seg.len + ' ' + (CIRC - seg.len),
                                "stroke-dashoffset": -seg.offset,
                                role: "button",
                                tabindex: "0",
                                "aria-label": seg.categoryName + ' ' + n(seg.courseCnt) + ' 门',
                                onClick: $event => (pickCategory(seg)),
                                onKeydown: [
                                  withKeys($event => (pickCategory(seg)), ["enter"]),
                                  withKeys(withModifiers($event => (pickCategory(seg)), ["prevent"]), ["space"])
                                ]
                              }, null, 42, _hoisted_41))
                            }), 128))
                          ]),
                          createElementVNode("text", _hoisted_42, toDisplayString(categoryId.value ? n(pickedCategory.value.courseCnt) : n(kpi.total)), 1),
                          createElementVNode("text", _hoisted_43, toDisplayString(categoryId.value ? pickedCategory.value.categoryName : '课程总数'), 1)
                        ])),
                        createElementVNode("ul", _hoisted_44, [
                          (openBlock(true), createElementBlock(Fragment, null, renderList(donutSegs.value, (seg, i) => {
                            return (openBlock(), createElementBlock("li", {
                              key: 'lg' + seg.categoryId,
                              class: normalizeClass(["kb-legend__item", { 'is-active': categoryId.value === String(seg.categoryId) }]),
                              role: "button",
                              tabindex: "0",
                              onClick: $event => (pickCategory(seg)),
                              onKeydown: withKeys($event => (pickCategory(seg)), ["enter"])
                            }, [
                              createElementVNode("i", {
                                class: "kb-legend__dot",
                                style: normalizeStyle({ background: seg.color })
                              }, null, 4),
                              createElementVNode("span", _hoisted_46, toDisplayString(seg.categoryName), 1),
                              createElementVNode("b", _hoisted_47, toDisplayString(n(seg.courseCnt)), 1),
                              createElementVNode("span", _hoisted_48, toDisplayString(pct(seg.pct)), 1)
                            ], 42, _hoisted_45))
                          }), 128))
                        ])
                      ]),
                      createElementVNode("div", _hoisted_49, [
                        createElementVNode("div", _hoisted_50, [
                          _cache[34] || (_cache[34] = createElementVNode("span", { class: "kb-chart__title" }, "适用厂区覆盖", -1)),
                          createElementVNode("span", _hoisted_51, toDisplayString(plantRows.value.length) + " 个厂区 · 覆盖合计 " + toDisplayString(plantSum.value) + " 门", 1)
                        ]),
                        (openBlock(true), createElementBlock(Fragment, null, renderList(plantRows.value, (row) => {
                          return (openBlock(), createElementBlock("div", {
                            key: 'pl' + row.plantId,
                            class: "kb-bar"
                          }, [
                            createElementVNode("span", {
                              class: "kb-bar__name",
                              title: row.plantName
                            }, toDisplayString(row.plantName), 9, _hoisted_52),
                            createElementVNode("span", _hoisted_53, [
                              createElementVNode("i", {
                                class: "kb-bar__fill",
                                style: normalizeStyle({ width: barWidth(row) + '%' })
                              }, null, 4)
                            ]),
                            createElementVNode("span", _hoisted_54, [
                              createTextVNode(toDisplayString(n(row.courseCnt)) + " 门", 1),
                              createElementVNode("i", _hoisted_55, "上架 " + toDisplayString(n(row.onlineCnt)), 1)
                            ])
                          ]))
                        }), 128)),
                        createElementVNode("p", _hoisted_56, [
                          _cache[35] || (_cache[35] = createTextVNode("厂区覆盖＝按 ", -1)),
                          _cache[36] || (_cache[36] = createElementVNode("code", null, "apply_plant", -1)),
                          createTextVNode(" 逐厂区计数，一门课命中多个厂区就计入多次（多厂区按覆盖计），故条数之和 " + toDisplayString(plantSum.value) + " ≥ 已上架 " + toDisplayString(n(kpi.online)) + "。", 1)
                        ])
                      ])
                    ]))
            ])), [
              [_directive_loading, loadingStructure.value]
            ])
          : (openBlock(), createElementBlock("section", _hoisted_57, [
              (gap.error)
                ? (openBlock(), createElementBlock("div", _hoisted_58, [
                    createElementVNode("span", null, toDisplayString(gap.error), 1),
                    createVNode(_component_el_button, {
                      size: "small",
                      onClick: loadGap
                    }, {
                      default: withCtx(() => [...(_cache[37] || (_cache[37] = [
                        createTextVNode("重试", -1)
                      ]))]),
                      _: 1
                    })
                  ]))
                : createCommentVNode("", true),
              (!loadingGap.value && !gap.rows.length)
                ? (openBlock(), createElementBlock("div", _hoisted_59, [
                    createVNode(_component_el_icon, { class: "kb-empty__icon" }, {
                      default: withCtx(() => [
                        createVNode(unref(DataLine))
                      ]),
                      _: 1
                    }),
                    createElementVNode("p", _hoisted_60, toDisplayString(categoryId.value ? '该类别下没有待完善课程' : '没有待完善课程'), 1),
                    _cache[40] || (_cache[40] = createElementVNode("span", { class: "kb-empty__hint" }, "所有课程的章节学时都与总学时一致；换一个类别或刷新再看", -1)),
                    createElementVNode("div", _hoisted_61, [
                      (categoryId.value)
                        ? (openBlock(), createBlock(_component_el_button, {
                            key: 0,
                            size: "small",
                            onClick: _cache[8] || (_cache[8] = $event => (pickCategory(null)))
                          }, {
                            default: withCtx(() => [...(_cache[38] || (_cache[38] = [
                              createTextVNode("清除类别筛选", -1)
                            ]))]),
                            _: 1
                          }))
                        : createCommentVNode("", true),
                      createVNode(_component_el_button, {
                        size: "small",
                        type: "primary",
                        onClick: refreshAll
                      }, {
                        default: withCtx(() => [...(_cache[39] || (_cache[39] = [
                          createTextVNode("刷新", -1)
                        ]))]),
                        _: 1
                      })
                    ])
                  ]))
                : withDirectives((openBlock(), createBlock(_component_el_table, {
                    key: 2,
                    data: gap.rows,
                    class: "kb-table",
                    size: "small",
                    border: "",
                    "empty-text": "没有待完善课程：所有课程的章节学时与总学时一致",
                    onRowClick: openView
                  }, {
                    default: withCtx(() => [
                      createVNode(_component_el_table_column, {
                        label: "课程",
                        "min-width": "210",
                        "show-overflow-tooltip": ""
                      }, {
                        default: withCtx((scope) => [
                          createElementVNode("button", {
                            class: "kb-link",
                            title: scope.row.courseName,
                            onClick: withModifiers($event => (openForm('view', scope.row)), ["stop"])
                          }, toDisplayString(scope.row.courseName), 9, _hoisted_62)
                        ]),
                        _: 1
                      }),
                      createVNode(_component_el_table_column, {
                        prop: "courseCode",
                        label: "编码",
                        width: "118",
                        "show-overflow-tooltip": ""
                      }),
                      createVNode(_component_el_table_column, {
                        prop: "categoryName",
                        label: "类别",
                        width: "96",
                        "show-overflow-tooltip": ""
                      }),
                      createVNode(_component_el_table_column, {
                        label: "状态",
                        width: "94",
                        align: "center"
                      }, {
                        default: withCtx((scope) => [
                          createElementVNode("span", {
                            class: normalizeClass(["kb-tag", 'kb-tag--' + statusTone(scope.row.courseStatus)])
                          }, toDisplayString(scope.row.courseStatus), 3)
                        ]),
                        _: 1
                      }),
                      createVNode(_component_el_table_column, {
                        label: "章节数",
                        width: "94",
                        align: "center"
                      }, {
                        default: withCtx((scope) => [
                          (n(scope.row.chapterCnt) === 0)
                            ? (openBlock(), createElementBlock("span", _hoisted_63, "缺章节"))
                            : (openBlock(), createElementBlock("span", _hoisted_64, toDisplayString(n(scope.row.chapterCnt)) + " 章", 1))
                        ]),
                        _: 1
                      }),
                      createVNode(_component_el_table_column, {
                        label: "章节学时",
                        width: "96",
                        align: "right"
                      }, {
                        default: withCtx((scope) => [
                          createTextVNode(toDisplayString(num1(scope.row.chapterHours)), 1)
                        ]),
                        _: 1
                      }),
                      createVNode(_component_el_table_column, {
                        label: "总学时",
                        width: "88",
                        align: "right"
                      }, {
                        default: withCtx((scope) => [
                          createTextVNode(toDisplayString(num1(scope.row.totalHours)), 1)
                        ]),
                        _: 1
                      }),
                      createVNode(_component_el_table_column, {
                        label: "差额",
                        width: "88",
                        align: "right"
                      }, {
                        default: withCtx((scope) => [
                          createElementVNode("span", {
                            class: normalizeClass(["kb-gap", gapTone(scope.row.hourGap)])
                          }, toDisplayString(signed(scope.row.hourGap)), 3)
                        ]),
                        _: 1
                      }),
                      createVNode(_component_el_table_column, {
                        prop: "plantName",
                        label: "厂区",
                        width: "110",
                        "show-overflow-tooltip": ""
                      }),
                      createVNode(_component_el_table_column, {
                        label: "上架时间",
                        width: "132"
                      }, {
                        default: withCtx((scope) => [
                          createTextVNode(toDisplayString(fmt(scope.row.publishTime)), 1)
                        ]),
                        _: 1
                      }),
                      createVNode(_component_el_table_column, {
                        label: "操作",
                        width: "72",
                        align: "center",
                        fixed: "right"
                      }, {
                        default: withCtx((scope) => [
                          createVNode(_component_el_button, {
                            link: "",
                            type: "primary",
                            onClick: withModifiers($event => (openForm('view', scope.row)), ["stop"])
                          }, {
                            default: withCtx(() => [...(_cache[41] || (_cache[41] = [
                              createTextVNode("查看", -1)
                            ]))]),
                            _: 1
                          }, 8, ["onClick"])
                        ]),
                        _: 1
                      })
                    ]),
                    _: 1
                  }, 8, ["data"])), [
                    [_directive_loading, loadingGap.value]
                  ]),
              createElementVNode("footer", _hoisted_65, [
                createElementVNode("span", { class: "kb-pager__hint" }, "每页 " + toDisplayString(PAGE_SIZE) + " 条 · 按创建时间倒序"),
                createVNode(_component_el_pagination, {
                  "current-page": page.value,
                  "onUpdate:currentPage": _cache[9] || (_cache[9] = $event => ((page).value = $event)),
                  "page-size": PAGE_SIZE,
                  total: n(gap.total),
                  layout: "total, prev, pager, next, jumper",
                  background: "",
                  onCurrentChange: onPageChange
                }, null, 8, ["current-page", "total"])
              ])
            ]))
    ]),
    createVNode(_component_el_dialog, {
      modelValue: form.visible,
      "onUpdate:modelValue": _cache[10] || (_cache[10] = $event => ((form.visible) = $event)),
      title: form.title,
      width: "80%",
      top: "5vh",
      "append-to-body": "",
      "destroy-on-close": "",
      class: "kb-dialog"
    }, {
      default: withCtx(() => [
        (form.row)
          ? (openBlock(), createBlock(_component_el_descriptions, {
              key: 0,
              column: 3,
              border: "",
              size: "small",
              class: "kb-modal"
            }, {
              default: withCtx(() => [
                createVNode(_component_el_descriptions_item, { label: "课程" }, {
                  default: withCtx(() => [
                    createTextVNode(toDisplayString(form.row.courseName), 1)
                  ]),
                  _: 1
                }),
                createVNode(_component_el_descriptions_item, { label: "编码" }, {
                  default: withCtx(() => [
                    createTextVNode(toDisplayString(form.row.courseCode), 1)
                  ]),
                  _: 1
                }),
                createVNode(_component_el_descriptions_item, { label: "状态" }, {
                  default: withCtx(() => [
                    createTextVNode(toDisplayString(form.row.courseStatus), 1)
                  ]),
                  _: 1
                }),
                createVNode(_component_el_descriptions_item, { label: "类别" }, {
                  default: withCtx(() => [
                    createTextVNode(toDisplayString(form.row.categoryName || '未分类'), 1)
                  ]),
                  _: 1
                }),
                createVNode(_component_el_descriptions_item, { label: "章节学时" }, {
                  default: withCtx(() => [
                    createTextVNode(toDisplayString(num1(form.row.chapterHours)) + " 学时", 1)
                  ]),
                  _: 1
                }),
                createVNode(_component_el_descriptions_item, { label: "总学时" }, {
                  default: withCtx(() => [
                    createTextVNode(toDisplayString(num1(form.row.totalHours)) + " 学时", 1)
                  ]),
                  _: 1
                })
              ]),
              _: 1
            }))
          : createCommentVNode("", true),
        _cache[42] || (_cache[42] = createElementVNode("p", { class: "kb-modal__tip" }, "课程字段、必填校验与保存都由平台生成表单负责；本页只读打开，不写库、不落任何字段。", -1)),
        (form.visible)
          ? (openBlock(), createBlock(_component_dynamic_renderer, {
              key: 1,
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
const Page = /*#__PURE__*/_export_sfc(_sfc_main, [['__scopeId',"data-v-007c28e4"]]);

export { Page, Page as default };
