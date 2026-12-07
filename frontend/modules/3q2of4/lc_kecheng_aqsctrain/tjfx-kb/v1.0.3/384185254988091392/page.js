const { ref, reactive, computed, onMounted, resolveComponent, resolveDirective, openBlock, createElementBlock, createElementVNode, toDisplayString, createVNode, unref, withCtx, createTextVNode, createBlock, createCommentVNode, normalizeClass, Fragment, renderList, normalizeStyle, withDirectives  } = window.__HC_VUE__ || {};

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
const _hoisted_4 = { class: "kb-stamp" };
const _hoisted_5 = { class: "kb-kpis" };
const _hoisted_6 = { class: "kb-kpi kb-kpi--blue" };
const _hoisted_7 = { class: "kb-kpi kb-kpi--green" };
const _hoisted_8 = { class: "kb-kpi kb-kpi--navy" };
const _hoisted_9 = { class: "kb-grid" };
const _hoisted_10 = { class: "kb-card" };
const _hoisted_11 = { class: "kb-card__head" };
const _hoisted_12 = { class: "kb-funnel" };
const _hoisted_13 = ["onClick"];
const _hoisted_14 = { class: "kb-card" };
const _hoisted_15 = { class: "kb-card__head" };
const _hoisted_16 = { class: "kb-donut" };
const _hoisted_17 = {
  viewBox: "0 0 220 220",
  role: "img",
  "aria-label": "课程类别环图"
};
const _hoisted_18 = ["stroke", "stroke-dasharray", "stroke-dashoffset", "onMouseenter"];
const _hoisted_19 = {
  x: "110",
  y: "104",
  "text-anchor": "middle",
  class: "kb-donut__num"
};
const _hoisted_20 = { class: "kb-legend" };
const _hoisted_21 = { class: "kb-card" };
const _hoisted_22 = { class: "kb-card__head" };
const _hoisted_23 = { class: "kb-bars" };
const _hoisted_24 = { class: "kb-card" };
const _hoisted_25 = { class: "kb-bars" };
const _hoisted_26 = { class: "kb-card kb-card--wide" };
const _hoisted_27 = { class: "kb-trend" };
const _hoisted_28 = {
  viewBox: "0 0 900 260",
  role: "img",
  "aria-label": "近六个月培训趋势"
};
const _hoisted_29 = ["y1", "y2"];
const _hoisted_30 = ["x", "y", "height"];
const _hoisted_31 = ["points"];
const _hoisted_32 = ["points"];
const _hoisted_33 = ["cx", "cy", "onMouseenter"];
const _hoisted_34 = ["x"];
const _hoisted_35 = {
  key: 0,
  class: "kb-trend__tip"
};
const _hoisted_36 = { class: "kb-grid" };
const _hoisted_37 = { class: "kb-card" };
const _hoisted_38 = { class: "kb-card" };
const _hoisted_39 = { class: "kb-warn" };
const _hoisted_40 = { class: "kb-card" };
const _hoisted_41 = { class: "kb-bars" };
const _hoisted_42 = { class: "kb-card" };
const _hoisted_43 = { class: "kb-statuslist" };
const _hoisted_44 = { class: "kb-card kb-card--wide" };
const _hoisted_45 = { class: "kb-heat" };
const _hoisted_46 = { class: "kb-heat__axis" };
const _hoisted_47 = { class: "kb-heat__label" };
const _hoisted_48 = ["title"];

const _sfc_main = {
  __name: 'Page',
  setup(__props) {

const ElMessage = new Proxy(function(){}, { apply(_t,_this,args){ const fn=(window.ElementPlus||{})["ElMessage"]; if(typeof fn==='function') return fn(...args); console.error('[lowcode] window.ElementPlus.ElMessage 未注入'); }, get(_t,prop){ const api=(window.ElementPlus||{})["ElMessage"]; const v=api&&api[prop]; return typeof v==='function'?v.bind(api):v; } });
const { Refresh, Download  } = window.ElementPlusIconsVue || {};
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


const CIRC = 2 * Math.PI * 78;
const COLORS = ['#1B5FA8', '#2C9FB8', '#2E9E5B', '#D99A2B', '#C24B4B'];
const URLS = {
  fresh: '/api/lc/data-service/ds_tj_fresh_kb',
  overview: '/api/lc/data-service/ds_tj_overview_kb',
  trend: '/api/lc/data-service/ds_tj_trend_kb',
  course: '/api/lc/data-service/ds_tj_course_rank',
  courseStruct: '/api/lc/data-service/ds_tj_course_struct',
  planStruct: '/api/lc/data-service/ds_tj_plan_struct',
  dept: '/api/lc/data-service/ds_tj_dept',
  activity: '/api/lc/data-service/ds_tj_activity'
};

const tab = ref('struct');
const loading = ref(false);
const errorMsg = ref('');
const fresh = reactive({ dataAt: '' });
const overview = reactive({});
const trend = ref([]);
const courseRows = ref([]);
const structRows = ref([]);
const planRows = ref([]);
const deptRows = ref([]);
const activity = ref([]);
const hover = ref(-1);
const donutHover = ref(-1);
const courseStatusPick = ref('');
const loadingCourse = ref(false);

const courseStatus = computed(() => structRows.value.filter((r) => r.row_type === 'status'));
const category = computed(() => structRows.value.filter((r) => r.row_type === 'category'));
const planStatus = computed(() => planRows.value.filter((r) => r.row_type === 'status'));
const planRank = computed(() => planRows.value.filter((r) => r.row_type === 'rank'));
const maxCourseStatus = computed(() => Math.max(1, ...courseStatus.value.map((r) => n(r.cnt))));
const maxPlanStatus = computed(() => Math.max(1, ...planStatus.value.map((r) => n(r.cnt))));
const maxDeptHours = computed(() => Math.max(1, ...deptRows.value.map((r) => n(r.totalHours))));
const onlineRate = computed(() => n(overview.courseTotal) ? (n(overview.courseOnline) / n(overview.courseTotal)) * 100 : 0);

const donutSegs = computed(() => {
  const total = category.value.reduce((sum, row) => sum + n(row.cnt), 0);
  let offset = 0;
  return category.value.map((row, i) => {
    const len = total ? (n(row.cnt) / total) * CIRC : 0;
    const seg = { label: row.label, cnt: n(row.cnt), color: COLORS[i % COLORS.length], len, offset };
    offset += len;
    return seg
  })
});

const courseTop = computed(() => courseRows.value.slice(0, 10));
const lowCourses = computed(() => courseRows.value.filter((r) => n(r.finishRate) < 50 && n(r.learnerCnt) > 0).slice(0, 10));

const grid = [30, 80, 130, 180, 230];
const maxSeries = computed(() => Math.max(1, ...trend.value.map((r) => Math.max(n(r.planCnt), n(r.finishCnt), n(r.studyHours) / 10))));
const planPoints = computed(() => trend.value.map((r, i) => `${tx(i)},${lineY(r.planCnt)}`).join(' '));
const finishPoints = computed(() => trend.value.map((r, i) => `${tx(i)},${lineY(r.finishCnt)}`).join(' '));

const weekLabel = ['周日', '周一', '周二', '周三', '周四', '周五', '周六'];
const heatRows = computed(() => {
  const rows = [];
  for (let d = 1; d <= 7; d += 1) {
    const cells = [];
    for (let h = 0; h < 24; h += 1) {
      const hit = activity.value.find((r) => n(r.dow) === d && n(r.hour) === h);
      cells.push({ hour: h, cnt: n(hit && hit.cnt) });
    }
    rows.push(cells);
  }
  return rows
});

function n(v) { const x = Number(v); return Number.isFinite(x) ? x : 0 }
function pct(v) { return n(v).toFixed(2) + '%' }
function statusTone(label) {
  if (label === '已上架') return 'is-green'
  if (label === '待上架') return 'is-gold'
  if (label === '已下架') return 'is-red'
  return 'is-grey'
}
function heatTone(cnt) {
  if (!cnt) return 'is-0'
  if (cnt >= 20) return 'is-4'
  if (cnt >= 10) return 'is-3'
  if (cnt >= 5) return 'is-2'
  return 'is-1'
}
function tx(i) { return 56 + (i * (870 - 56)) / Math.max(1, trend.value.length - 1) }
function lineY(value, kind) {
  const max = maxSeries.value;
  return 230 - (n(value) / max) * 200
}
function barY(value) {
  const max = Math.max(1, ...trend.value.map((r) => n(r.studyHours)));
  return 230 - (n(value) / max) * 150
}

function call(url, body) {
  return request({ url, method: 'post', data: body || {} }).then((res) => {
    if (res && res.code !== undefined && Number(res.code) !== 200) throw new Error(res.msg || '服务返回异常')
    return res && res.data !== undefined ? res.data : res
  })
}
function rows(data) { return Array.isArray(data) ? data : (data && Array.isArray(data.rows) ? data.rows : []) }
function one(data) { return rows(data)[0] || {} }

function load() {
  loading.value = true;
  errorMsg.value = '';
  const p = { plantName: '' };
  return Promise.all([
    call(URLS.fresh, {}), call(URLS.overview, p), call(URLS.trend, p), call(URLS.course, p),
    call(URLS.courseStruct, {}), call(URLS.planStruct, {}), call(URLS.dept, p), call(URLS.activity, {})
  ]).then(([f, o, t, c, cs, ps, d, a]) => {
    fresh.dataAt = one(f).loadedAt ? String(one(f).loadedAt).replace('T', ' ').slice(0, 16) : '';
    Object.assign(overview, one(o));
    trend.value = rows(t);
    courseRows.value = rows(c);
    structRows.value = rows(cs);
    planRows.value = rows(ps);
    deptRows.value = rows(d);
    activity.value = rows(a);
  }).catch((err) => { errorMsg.value = (err && err.message) || '接口异常'; })
    .finally(() => { loading.value = false; })
}
function reloadAll() { return load().then(() => ElMessage.success('看板已刷新')) }
function onTab() {}
function pickStatus(label) {
  courseStatusPick.value = courseStatusPick.value === label ? '' : label;
}
function exportCsv() {
  const list = courseTop.value.map((r) => ({ 课程: r.courseName, 选学人数: r.learnerCnt, 完成率: r.finishRate, 平均进度: r.avgProgress }));
  if (!list.length) { ElMessage.warning('暂无可导出数据'); return }
  const keys = Object.keys(list[0]);
  const csv = [keys.join(',')].concat(list.map((row) => keys.map((k) => `"${row[k] ?? ''}"`).join(','))).join('\n');
  const blob = new Blob(['\ufeff' + csv], { type: 'text/csv;charset=utf-8' });
  const a = document.createElement('a');
  a.href = URL.createObjectURL(blob); a.download = '培训数据看板.csv'; a.click(); URL.revokeObjectURL(a.href);
  ElMessage.success(`已导出 ${list.length} 条`);
}

onMounted(load);

return (_ctx, _cache) => {
  const _component_el_button = resolveComponent("el-button");
  const _component_el_alert = resolveComponent("el-alert");
  const _component_el_tab_pane = resolveComponent("el-tab-pane");
  const _component_el_table_column = resolveComponent("el-table-column");
  const _component_el_table = resolveComponent("el-table");
  const _component_el_pagination = resolveComponent("el-pagination");
  const _component_el_tabs = resolveComponent("el-tabs");
  const _directive_loading = resolveDirective("loading");

  return (openBlock(), createElementBlock("div", _hoisted_1, [
    createElementVNode("header", _hoisted_2, [
      _cache[5] || (_cache[5] = createElementVNode("div", null, [
        createElementVNode("h1", null, "培训数据看板"),
        createElementVNode("p", null, "课程与计划两类资源的全景看板：总量、结构、近 6 月趋势、课程排行、部门学时与学习时段热力")
      ], -1)),
      createElementVNode("div", _hoisted_3, [
        createElementVNode("span", _hoisted_4, "数据截至 " + toDisplayString(fresh.dataAt || '—'), 1),
        createVNode(_component_el_button, {
          icon: unref(Refresh),
          loading: loading.value,
          disabled: loading.value,
          onClick: reloadAll
        }, {
          default: withCtx(() => [...(_cache[3] || (_cache[3] = [
            createTextVNode("刷新", -1)
          ]))]),
          _: 1
        }, 8, ["icon", "loading", "disabled"]),
        createVNode(_component_el_button, {
          icon: unref(Download),
          onClick: exportCsv
        }, {
          default: withCtx(() => [...(_cache[4] || (_cache[4] = [
            createTextVNode("导出", -1)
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
            createElementVNode("span", null, "看板加载失败：" + toDisplayString(errorMsg.value), 1),
            createVNode(_component_el_button, {
              link: "",
              type: "primary",
              onClick: reloadAll
            }, {
              default: withCtx(() => [...(_cache[6] || (_cache[6] = [
                createTextVNode("重试", -1)
              ]))]),
              _: 1
            })
          ]),
          _: 1
        }))
      : createCommentVNode("", true),
    createElementVNode("section", _hoisted_5, [
      createElementVNode("article", _hoisted_6, [
        _cache[7] || (_cache[7] = createElementVNode("span", null, "课程总数", -1)),
        createElementVNode("b", null, toDisplayString(n(overview.courseTotal)), 1),
        createElementVNode("em", null, "已上架 " + toDisplayString(n(overview.courseOnline)) + " 门 · 上架率 " + toDisplayString(pct(onlineRate.value)), 1)
      ]),
      createElementVNode("article", _hoisted_7, [
        _cache[8] || (_cache[8] = createElementVNode("span", null, "培训计划", -1)),
        createElementVNode("b", null, toDisplayString(n(overview.planTotal)), 1),
        createElementVNode("em", null, "已下达 " + toDisplayString(n(overview.planIssued)) + " 个", 1)
      ]),
      createElementVNode("article", _hoisted_8, [
        _cache[9] || (_cache[9] = createElementVNode("span", null, "参训学员", -1)),
        createElementVNode("b", null, toDisplayString(n(overview.learnerTotal)), 1),
        createElementVNode("em", null, "累计学时 " + toDisplayString(n(overview.totalHours)), 1)
      ]),
      createElementVNode("article", {
        class: normalizeClass(["kb-kpi", n(overview.finishRate) < 60 ? 'kb-kpi--red' : 'kb-kpi--amber'])
      }, [
        _cache[10] || (_cache[10] = createElementVNode("span", null, "培训完成率", -1)),
        createElementVNode("b", null, toDisplayString(pct(overview.finishRate)), 1),
        createElementVNode("em", null, toDisplayString(n(overview.finishNum)) + " / " + toDisplayString(n(overview.shouldNum)) + " 人次 · 超期 " + toDisplayString(n(overview.overdueNum)), 1)
      ], 2)
    ]),
    createVNode(_component_el_tabs, {
      modelValue: tab.value,
      "onUpdate:modelValue": _cache[2] || (_cache[2] = $event => ((tab).value = $event)),
      class: "kb-tabs",
      onTabChange: onTab
    }, {
      default: withCtx(() => [
        createVNode(_component_el_tab_pane, {
          label: "资源结构",
          name: "struct"
        }, {
          default: withCtx(() => [
            createElementVNode("div", _hoisted_9, [
              createElementVNode("section", _hoisted_10, [
                createElementVNode("div", _hoisted_11, [
                  _cache[11] || (_cache[11] = createElementVNode("h2", null, "课程状态漏斗", -1)),
                  createElementVNode("span", null, "合计 " + toDisplayString(n(overview.courseTotal)) + " 门", 1)
                ]),
                createElementVNode("div", _hoisted_12, [
                  (openBlock(true), createElementBlock(Fragment, null, renderList(courseStatus.value, (item) => {
                    return (openBlock(), createElementBlock("button", {
                      key: item.label,
                      class: normalizeClass(["kb-funnel__row", { 'is-on': courseStatusPick.value === item.label }]),
                      onClick: $event => (pickStatus(item.label))
                    }, [
                      createElementVNode("span", null, toDisplayString(item.label), 1),
                      createElementVNode("i", {
                        style: normalizeStyle({ width: Math.max(4, (n(item.cnt) / maxCourseStatus.value) * 100) + '%' }),
                        class: normalizeClass(statusTone(item.label))
                      }, null, 6),
                      createElementVNode("b", null, toDisplayString(n(item.cnt)), 1)
                    ], 10, _hoisted_13))
                  }), 128))
                ])
              ]),
              createElementVNode("section", _hoisted_14, [
                createElementVNode("div", _hoisted_15, [
                  _cache[12] || (_cache[12] = createElementVNode("h2", null, "课程类别结构", -1)),
                  createElementVNode("span", null, toDisplayString(category.value.length) + " 类", 1)
                ]),
                createElementVNode("div", _hoisted_16, [
                  (openBlock(), createElementBlock("svg", _hoisted_17, [
                    _cache[13] || (_cache[13] = createElementVNode("circle", {
                      cx: "110",
                      cy: "110",
                      r: "78",
                      fill: "none",
                      stroke: "#eef3f9",
                      "stroke-width": "26"
                    }, null, -1)),
                    (openBlock(true), createElementBlock(Fragment, null, renderList(donutSegs.value, (seg, i) => {
                      return (openBlock(), createElementBlock("circle", {
                        key: seg.label,
                        cx: "110",
                        cy: "110",
                        r: "78",
                        fill: "none",
                        stroke: seg.color,
                        "stroke-width": "26",
                        "stroke-dasharray": seg.len + ' ' + (CIRC - seg.len),
                        "stroke-dashoffset": -seg.offset,
                        transform: "rotate(-90 110 110)",
                        onMouseenter: $event => (donutHover.value = i),
                        onMouseleave: _cache[0] || (_cache[0] = $event => (donutHover.value = -1))
                      }, null, 40, _hoisted_18))
                    }), 128)),
                    createElementVNode("text", _hoisted_19, toDisplayString(n(overview.courseTotal)), 1),
                    _cache[14] || (_cache[14] = createElementVNode("text", {
                      x: "110",
                      y: "124",
                      "text-anchor": "middle",
                      class: "kb-donut__label"
                    }, "课程", -1))
                  ])),
                  createElementVNode("ul", _hoisted_20, [
                    (openBlock(true), createElementBlock(Fragment, null, renderList(donutSegs.value, (seg, i) => {
                      return (openBlock(), createElementBlock("li", {
                        key: seg.label,
                        class: normalizeClass({ 'is-on': donutHover.value === i })
                      }, [
                        createElementVNode("i", {
                          style: normalizeStyle({ background: seg.color })
                        }, null, 4),
                        createElementVNode("span", null, toDisplayString(seg.label), 1),
                        createElementVNode("b", null, toDisplayString(seg.cnt), 1)
                      ], 2))
                    }), 128))
                  ])
                ])
              ]),
              createElementVNode("section", _hoisted_21, [
                createElementVNode("div", _hoisted_22, [
                  _cache[15] || (_cache[15] = createElementVNode("h2", null, "计划状态分布", -1)),
                  createElementVNode("span", null, "合计 " + toDisplayString(n(overview.planTotal)) + " 个", 1)
                ]),
                createElementVNode("div", _hoisted_23, [
                  (openBlock(true), createElementBlock(Fragment, null, renderList(planStatus.value, (item) => {
                    return (openBlock(), createElementBlock("div", {
                      key: item.label,
                      class: "kb-bar"
                    }, [
                      createElementVNode("span", null, toDisplayString(item.label), 1),
                      createElementVNode("i", {
                        style: normalizeStyle({ width: Math.max(4, (n(item.cnt) / maxPlanStatus.value) * 100) + '%' })
                      }, null, 4),
                      createElementVNode("b", null, toDisplayString(n(item.cnt)), 1)
                    ]))
                  }), 128))
                ])
              ]),
              createElementVNode("section", _hoisted_24, [
                _cache[16] || (_cache[16] = createElementVNode("div", { class: "kb-card__head" }, [
                  createElementVNode("h2", null, "厂区完成率排名"),
                  createElementVNode("span", null, "低于 60% 标红")
                ], -1)),
                createElementVNode("div", _hoisted_25, [
                  (openBlock(true), createElementBlock(Fragment, null, renderList(planRank.value, (row) => {
                    return (openBlock(), createElementBlock("div", {
                      key: row.label,
                      class: normalizeClass(["kb-bar", { 'is-risk': n(row.cnt) < 60 }])
                    }, [
                      createElementVNode("span", null, toDisplayString(row.label), 1),
                      createElementVNode("i", {
                        style: normalizeStyle({ width: Math.min(100, n(row.cnt)) + '%' })
                      }, null, 4),
                      createElementVNode("b", null, toDisplayString(pct(row.cnt)), 1)
                    ], 2))
                  }), 128))
                ])
              ])
            ])
          ]),
          _: 1
        }),
        createVNode(_component_el_tab_pane, {
          label: "趋势与排行",
          name: "trend"
        }, {
          default: withCtx(() => [
            createElementVNode("section", _hoisted_26, [
              _cache[17] || (_cache[17] = createElementVNode("div", { class: "kb-card__head" }, [
                createElementVNode("h2", null, "近 6 个月培训趋势"),
                createElementVNode("span", null, "下达 / 完成 / 学时三序列，缺月补 0")
              ], -1)),
              createElementVNode("div", _hoisted_27, [
                (openBlock(), createElementBlock("svg", _hoisted_28, [
                  (openBlock(), createElementBlock(Fragment, null, renderList(grid, (g) => {
                    return createElementVNode("line", {
                      key: 'g' + g,
                      x1: "56",
                      x2: "870",
                      y1: g,
                      y2: g,
                      class: "kb-trend__grid"
                    }, null, 8, _hoisted_29)
                  }), 64)),
                  (openBlock(true), createElementBlock(Fragment, null, renderList(trend.value, (row, i) => {
                    return (openBlock(), createElementBlock("rect", {
                      key: 'b' + row.monthLabel,
                      class: "kb-trend__bar",
                      x: tx(i) - 18,
                      y: barY(row.studyHours),
                      width: "36",
                      height: 230 - barY(row.studyHours),
                      rx: "4"
                    }, null, 8, _hoisted_30))
                  }), 128)),
                  createElementVNode("polyline", {
                    class: "kb-trend__line kb-trend__line--plan",
                    points: planPoints.value
                  }, null, 8, _hoisted_31),
                  createElementVNode("polyline", {
                    class: "kb-trend__line kb-trend__line--finish",
                    points: finishPoints.value
                  }, null, 8, _hoisted_32),
                  (openBlock(true), createElementBlock(Fragment, null, renderList(trend.value, (row, i) => {
                    return (openBlock(), createElementBlock("circle", {
                      key: 'p' + i,
                      class: "kb-trend__dot",
                      cx: tx(i),
                      cy: lineY(row.planCnt),
                      r: "4",
                      onMouseenter: $event => (hover.value = i),
                      onMouseleave: _cache[1] || (_cache[1] = $event => (hover.value = -1))
                    }, null, 40, _hoisted_33))
                  }), 128)),
                  (openBlock(true), createElementBlock(Fragment, null, renderList(trend.value, (row, i) => {
                    return (openBlock(), createElementBlock("text", {
                      key: 'x' + i,
                      class: "kb-trend__x",
                      x: tx(i),
                      y: "252",
                      "text-anchor": "middle"
                    }, toDisplayString(row.monthLabel.slice(5)), 9, _hoisted_34))
                  }), 128))
                ])),
                (hover.value >= 0)
                  ? (openBlock(), createElementBlock("div", _hoisted_35, toDisplayString(trend.value[hover.value].monthLabel) + " · 下达 " + toDisplayString(n(trend.value[hover.value].planCnt)) + " · 完成 " + toDisplayString(n(trend.value[hover.value].finishCnt)) + " · 学时 " + toDisplayString(n(trend.value[hover.value].studyHours)), 1))
                  : createCommentVNode("", true)
              ])
            ]),
            createElementVNode("div", _hoisted_36, [
              createElementVNode("section", _hoisted_37, [
                _cache[18] || (_cache[18] = createElementVNode("div", { class: "kb-card__head" }, [
                  createElementVNode("h2", null, "课程选学 TOP10"),
                  createElementVNode("span", null, "按有学习记录的学员去重")
                ], -1)),
                withDirectives((openBlock(), createBlock(_component_el_table, {
                  data: courseTop.value,
                  size: "small",
                  class: "kb-table"
                }, {
                  default: withCtx(() => [
                    createVNode(_component_el_table_column, {
                      prop: "courseName",
                      label: "课程",
                      "min-width": "180",
                      "show-overflow-tooltip": ""
                    }),
                    createVNode(_component_el_table_column, {
                      prop: "learnerCnt",
                      label: "选学",
                      width: "70",
                      align: "right"
                    }),
                    createVNode(_component_el_table_column, {
                      label: "完成率",
                      width: "90",
                      align: "right"
                    }, {
                      default: withCtx(({ row }) => [
                        createElementVNode("span", {
                          class: normalizeClass({ 'kb-warn': n(row.finishRate) < 50 })
                        }, toDisplayString(pct(row.finishRate)), 3)
                      ]),
                      _: 1
                    })
                  ]),
                  _: 1
                }, 8, ["data"])), [
                  [_directive_loading, loadingCourse.value]
                ]),
                createVNode(_component_el_pagination, {
                  class: "kb-pager",
                  "page-size": 10,
                  total: courseTop.value.length,
                  layout: "total, prev, pager, next",
                  small: "",
                  background: ""
                }, null, 8, ["total"])
              ]),
              createElementVNode("section", _hoisted_38, [
                _cache[19] || (_cache[19] = createElementVNode("div", { class: "kb-card__head" }, [
                  createElementVNode("h2", null, "低完成课程"),
                  createElementVNode("span", null, "完成率 < 50%")
                ], -1)),
                createVNode(_component_el_table, {
                  data: lowCourses.value,
                  size: "small",
                  class: "kb-table"
                }, {
                  default: withCtx(() => [
                    createVNode(_component_el_table_column, {
                      prop: "courseName",
                      label: "课程",
                      "min-width": "180",
                      "show-overflow-tooltip": ""
                    }),
                    createVNode(_component_el_table_column, {
                      prop: "learnerCnt",
                      label: "选学",
                      width: "70",
                      align: "right"
                    }),
                    createVNode(_component_el_table_column, {
                      label: "完成率",
                      width: "90",
                      align: "right"
                    }, {
                      default: withCtx(({ row }) => [
                        createElementVNode("span", _hoisted_39, toDisplayString(pct(row.finishRate)), 1)
                      ]),
                      _: 1
                    })
                  ]),
                  _: 1
                }, 8, ["data"])
              ]),
              createElementVNode("section", _hoisted_40, [
                _cache[20] || (_cache[20] = createElementVNode("div", { class: "kb-card__head" }, [
                  createElementVNode("h2", null, "部门 / 班组学时"),
                  createElementVNode("span", null, "按累计学时降序")
                ], -1)),
                createElementVNode("div", _hoisted_41, [
                  (openBlock(true), createElementBlock(Fragment, null, renderList(deptRows.value, (row) => {
                    return (openBlock(), createElementBlock("div", {
                      key: row.label,
                      class: "kb-bar"
                    }, [
                      createElementVNode("span", null, toDisplayString(row.label), 1),
                      createElementVNode("i", {
                        style: normalizeStyle({ width: Math.max(4, (n(row.totalHours) / maxDeptHours.value) * 100) + '%' })
                      }, null, 4),
                      createElementVNode("b", null, toDisplayString(n(row.totalHours)), 1)
                    ]))
                  }), 128))
                ])
              ]),
              createElementVNode("section", _hoisted_42, [
                _cache[21] || (_cache[21] = createElementVNode("div", { class: "kb-card__head" }, [
                  createElementVNode("h2", null, "课程状态明细"),
                  createElementVNode("span", null, "课程开发员看本人课程")
                ], -1)),
                createElementVNode("ul", _hoisted_43, [
                  (openBlock(true), createElementBlock(Fragment, null, renderList(courseStatus.value, (item) => {
                    return (openBlock(), createElementBlock("li", {
                      key: item.label
                    }, [
                      createElementVNode("i", {
                        class: normalizeClass(statusTone(item.label))
                      }, null, 2),
                      createElementVNode("span", null, toDisplayString(item.label), 1),
                      createElementVNode("b", null, toDisplayString(n(item.cnt)), 1),
                      createElementVNode("em", null, toDisplayString(pct(n(overview.courseTotal) ? (n(item.cnt) / n(overview.courseTotal)) * 100 : 0)), 1)
                    ]))
                  }), 128))
                ])
              ])
            ])
          ]),
          _: 1
        }),
        createVNode(_component_el_tab_pane, {
          label: "学习热力",
          name: "heat"
        }, {
          default: withCtx(() => [
            createElementVNode("section", _hoisted_44, [
              _cache[23] || (_cache[23] = createElementVNode("div", { class: "kb-card__head" }, [
                createElementVNode("h2", null, "学习发生时段热力"),
                createElementVNode("span", null, "星期 × 小时，颜色越深学习次数越多")
              ], -1)),
              createElementVNode("div", _hoisted_45, [
                createElementVNode("div", _hoisted_46, [
                  (openBlock(), createElementBlock(Fragment, null, renderList(24, (h) => {
                    return createElementVNode("span", { key: h }, toDisplayString((h - 1) % 3 === 0 ? h - 1 : ''), 1)
                  }), 64))
                ]),
                (openBlock(true), createElementBlock(Fragment, null, renderList(heatRows.value, (row, d) => {
                  return (openBlock(), createElementBlock("div", {
                    key: 'd' + d,
                    class: "kb-heat__row"
                  }, [
                    createElementVNode("span", _hoisted_47, toDisplayString(weekLabel[d]), 1),
                    (openBlock(true), createElementBlock(Fragment, null, renderList(row, (cell) => {
                      return (openBlock(), createElementBlock("i", {
                        key: cell.hour,
                        class: normalizeClass('kb-heat__cell ' + heatTone(cell.cnt)),
                        title: `${weekLabel[d]} ${cell.hour}:00 · ${cell.cnt} 次`
                      }, toDisplayString(cell.cnt || ''), 11, _hoisted_48))
                    }), 128))
                  ]))
                }), 128)),
                _cache[22] || (_cache[22] = createElementVNode("p", { class: "kb-foot" }, "数据源：学习记录开始学习时间；空格为无记录；暂不外链任何图表库，全部 SVG/CSS 绘制。", -1))
              ])
            ])
          ]),
          _: 1
        })
      ]),
      _: 1
    }, 8, ["modelValue"])
  ]))
}
}

};
const Page = /*#__PURE__*/_export_sfc(_sfc_main, [['__scopeId',"data-v-3263bc51"]]);

export { Page, Page as default };
