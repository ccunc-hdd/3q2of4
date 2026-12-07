const { ref, reactive, computed, onMounted, onUnmounted, resolveComponent, openBlock, createElementBlock, createElementVNode, normalizeStyle, toDisplayString, Fragment, renderList, normalizeClass, createVNode, withCtx, createBlock, createCommentVNode, createTextVNode  } = window.__HC_VUE__ || {};

const _export_sfc = (sfc, props) => {
  const target = sfc.__vccOpts || sfc;
  for (const [key, val] of props) {
    target[key] = val;
  }
  return target;
};

const _hoisted_1 = {
  class: "dp-page",
  "data-page-archetype": "A1"
};
const _hoisted_2 = { class: "dp-head" };
const _hoisted_3 = { class: "dp-head__center" };
const _hoisted_4 = { class: "dp-clock" };
const _hoisted_5 = { class: "dp-date" };
const _hoisted_6 = { class: "dp-head__right" };
const _hoisted_7 = ["onClick"];
const _hoisted_8 = { class: "dp-grid" };
const _hoisted_9 = { class: "dp-col dp-col--left" };
const _hoisted_10 = { class: "dp-kpis" };
const _hoisted_11 = { class: "dp-panel dp-panel--plant" };
const _hoisted_12 = { class: "dp-plantlist" };
const _hoisted_13 = ["onClick"];
const _hoisted_14 = { class: "dp-plant__name" };
const _hoisted_15 = { class: "dp-plant__track" };
const _hoisted_16 = { class: "dp-col dp-col--center" };
const _hoisted_17 = { class: "dp-panel dp-panel--gauge" };
const _hoisted_18 = { class: "dp-gauge" };
const _hoisted_19 = {
  viewBox: "0 0 260 160",
  role: "img",
  "aria-label": "培训完成率仪表"
};
const _hoisted_20 = ["stroke", "stroke-dasharray"];
const _hoisted_21 = {
  x: "130",
  y: "122",
  "text-anchor": "middle",
  class: "dp-gauge__num"
};
const _hoisted_22 = { class: "dp-gauge__side" };
const _hoisted_23 = { class: "dp-panel dp-panel--trend" };
const _hoisted_24 = {
  viewBox: "0 0 840 250",
  class: "dp-trend",
  role: "img",
  "aria-label": "近六个月完成率与学时"
};
const _hoisted_25 = ["y1", "y2"];
const _hoisted_26 = ["x", "y", "height"];
const _hoisted_27 = ["points"];
const _hoisted_28 = ["cx", "cy"];
const _hoisted_29 = ["x"];
const _hoisted_30 = { class: "dp-panel dp-panel--plans" };
const _hoisted_31 = { class: "dp-planstrip" };
const _hoisted_32 = ["title"];
const _hoisted_33 = { class: "dp-plan__track" };
const _hoisted_34 = { class: "dp-col dp-col--right" };
const _hoisted_35 = {
  key: 0,
  class: "dp-panel"
};
const _hoisted_36 = { class: "dp-rank" };
const _hoisted_37 = ["title"];
const _hoisted_38 = {
  key: 1,
  class: "dp-panel dp-panel--risklist"
};
const _hoisted_39 = { class: "dp-risklist" };
const _hoisted_40 = { class: "dp-panel dp-panel--rings" };
const _hoisted_41 = { class: "dp-ring" };
const _hoisted_42 = { viewBox: "0 0 120 120" };
const _hoisted_43 = ["stroke-dasharray"];
const _hoisted_44 = {
  x: "60",
  y: "62",
  "text-anchor": "middle",
  class: "dp-ring__num"
};
const _hoisted_45 = { class: "dp-ring" };
const _hoisted_46 = { viewBox: "0 0 120 120" };
const _hoisted_47 = ["stroke-dasharray"];
const _hoisted_48 = {
  x: "60",
  y: "62",
  "text-anchor": "middle",
  class: "dp-ring__num"
};
const _hoisted_49 = { class: "dp-risk__track" };
const _hoisted_50 = { class: "dp-risk__run" };

const _sfc_main = {
  __name: 'Page',
  setup(__props) {

new Proxy(function(){}, { apply(_t,_this,args){ const fn=(window.ElementPlus||{})["ElMessage"]; if(typeof fn==='function') return fn(...args); console.error('[lowcode] window.ElementPlus.ElMessage 未注入'); }, get(_t,prop){ const api=(window.ElementPlus||{})["ElMessage"]; const v=api&&api[prop]; return typeof v==='function'?v.bind(api):v; } });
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


const URLS = {
  fresh: '/api/lc/data-service/ds_tj_fresh_dp',
  overview: '/api/lc/data-service/ds_tj_overview_dp',
  plant: '/api/lc/data-service/ds_tj_plant',
  trend: '/api/lc/data-service/ds_tj_trend',
  course: '/api/lc/data-service/ds_tj_course_rank_dp',
  plans: '/api/lc/data-service/ds_tj_plan_progress',
  hours: '/api/lc/data-service/ds_tj_hours',
  idle: '/api/lc/data-service/ds_tj_idle',
  risk: '/api/lc/data-service/ds_tj_risk_items'
};

const plantName = ref('');
const view = ref('all');
const paused = ref(false);
const full = ref(false);
const clock = ref('');
const dateLabel = ref('');
const scale = ref(1);
const loading = ref(false);
const errorMsg = ref('');
const overview = reactive({});
const hours = reactive({});
const idle = reactive({});
const plantRows = ref([]);
const trend = ref([]);
const courseRows = ref([]);
const planRows = ref([]);
const riskItems = ref([]);

let timer = null;
let clockTimer = null;

const plants = [
  { label: '全部', value: '' },
  { label: '北京', value: '北京总部' },
  { label: '苏州', value: '苏州分公司' },
  { label: '广州', value: '广州分公司' }
];

const kpis = computed(() => [
  { label: '应参训', value: n(overview.shouldNum), foot: '人次', tone: 'blue' },
  { label: '已完成', value: n(overview.finishNum), foot: '人次', tone: 'green' },
  { label: '完成率', value: pct(overview.finishRate), foot: '当期', tone: n(overview.finishRate) < 60 ? 'red' : 'green' },
  { label: '参训学员', value: n(overview.learnerTotal), foot: '档案去重', tone: 'cyan' },
  { label: '累计学时', value: n(overview.totalHours), foot: '小时', tone: 'cyan' },
  { label: '超期未完成', value: n(overview.overdueNum), foot: '人', tone: 'orange' }
]);

const courseTop = computed(() => courseRows.value.slice(0, 8));
const gaugeLen = computed(() => (n(overview.finishRate) / 100) * 314);
const gaugeColor = computed(() => (n(overview.finishRate) < 60 ? '#FF5C6C' : '#00D6FF'));
const trendPoints = computed(() => trend.value.map((r, i) => `${tx(i)},${lineY(r.finishRate)}`).join(' '));
const riskTicker = computed(() => {
  const items = riskItems.value.slice(0, 8).map((r) => ({
    tone: r.riskLevel === '高' ? 'red' : (r.riskLevel === '中' ? 'orange' : 'blue'),
    text: `${r.riskType} · ${r.objectName} · ${r.metric}`
  }));
  return items.length ? items : [{ tone: 'green', text: '当前无风险告警' }]
});
const stageStyle = computed(() => ({ transform: `translate(-50%, -50%) scale(${scale.value})` }));

function n(v) { const x = Number(v); return Number.isFinite(x) ? x : 0 }
function pct(v) { return n(v).toFixed(2) + '%' }
function ringLen(v) { return (Math.min(100, n(v)) / 100) * 289 }
function tx(i) { return 50 + (i * (820 - 50)) / Math.max(1, trend.value.length - 1) }
function lineY(v) { return 230 - (n(v) / 100) * 200 }
function barY(v) {
  const max = Math.max(1, ...trend.value.map((r) => n(r.studyHours)));
  return 230 - (n(v) / max) * 140
}

function call(url, body) {
  return request({ url, method: 'post', data: body || {} }).then((res) => {
    if (res && res.code !== undefined && Number(res.code) !== 200) throw new Error(res.msg || '服务返回异常')
    return res && res.data !== undefined ? res.data : res
  })
}
function rows(data) { return Array.isArray(data) ? data : (data && Array.isArray(data.rows) ? data.rows : []) }
function one(data) { return rows(data)[0] || {} }

function reload() {
  loading.value = true;
  errorMsg.value = '';
  const p = { plantName: plantName.value };
  return Promise.all([
    call(URLS.fresh, {}), call(URLS.overview, p), call(URLS.plant, {}), call(URLS.trend, p),
    call(URLS.course, p), call(URLS.plans, p), call(URLS.hours, p), call(URLS.idle, {}), call(URLS.risk, p)
  ]).then(([f, o, pl, t, c, pp, h, i, r]) => {
    const fr = one(f);
    dateLabel.value = fr.loadedAt ? String(fr.loadedAt).replace('T', ' ').slice(0, 16) : '';
    Object.assign(overview, one(o));
    plantRows.value = rows(pl);
    trend.value = rows(t);
    courseRows.value = rows(c);
    planRows.value = rows(pp);
    Object.assign(hours, one(h));
    const idleRows = rows(i).filter((x) => x.row_type === 'summary');
    Object.assign(idle, idleRows[0] || {});
    riskItems.value = rows(r);
  }).catch((err) => { errorMsg.value = (err && err.message) || '接口异常'; })
    .finally(() => { loading.value = false; })
}
function pickPlant(value) {
  plantName.value = plantName.value === value ? '' : value;
  reload();
}
function toggleFull() {
  if (!document.fullscreenElement) {
    document.documentElement.requestFullscreen && document.documentElement.requestFullscreen();
    full.value = true;
  } else {
    document.exitFullscreen && document.exitFullscreen();
    full.value = false;
  }
}
function resize() {
  const w = window.innerWidth;
  const h = window.innerHeight;
  scale.value = Math.min(w / 1920, h / 1080);
}
function tick() {
  const now = new Date();
  clock.value = now.toLocaleTimeString('zh-CN', { hour12: false, timeZone: 'Asia/Shanghai' });
}
function start() {
  stop();
  timer = setInterval(() => { if (!paused.value) reload(); }, 60000);
  clockTimer = setInterval(tick, 1000);
  tick();
}
function stop() {
  if (timer) clearInterval(timer);
  if (clockTimer) clearInterval(clockTimer);
  timer = null;
  clockTimer = null;
}
onMounted(() => {
  resize();
  window.addEventListener('resize', resize);
  reload();
  start();
});
onUnmounted(() => {
  stop();
  window.removeEventListener('resize', resize);
});

return (_ctx, _cache) => {
  const _component_el_tab_pane = resolveComponent("el-tab-pane");
  const _component_el_tabs = resolveComponent("el-tabs");
  const _component_el_alert = resolveComponent("el-alert");
  const _component_el_pagination = resolveComponent("el-pagination");

  return (openBlock(), createElementBlock("div", _hoisted_1, [
    createElementVNode("div", {
      class: "dp-stage",
      style: normalizeStyle(stageStyle.value)
    }, [
      createElementVNode("header", _hoisted_2, [
        _cache[2] || (_cache[2] = createElementVNode("div", { class: "dp-head__left" }, [
          createElementVNode("span", { class: "dp-head__badge" }, "SAFETY TRAINING"),
          createElementVNode("h1", null, "培训运营数据大屏")
        ], -1)),
        createElementVNode("div", _hoisted_3, [
          createElementVNode("span", _hoisted_4, toDisplayString(clock.value), 1),
          createElementVNode("span", _hoisted_5, toDisplayString(dateLabel.value), 1)
        ]),
        createElementVNode("div", _hoisted_6, [
          (openBlock(), createElementBlock(Fragment, null, renderList(plants, (item) => {
            return createElementVNode("button", {
              key: item.value,
              class: normalizeClass(["dp-chip", { 'is-on': plantName.value === item.value }]),
              onClick: $event => (pickPlant(item.value))
            }, toDisplayString(item.label), 11, _hoisted_7)
          }), 64)),
          createVNode(_component_el_tabs, {
            modelValue: view.value,
            "onUpdate:modelValue": _cache[0] || (_cache[0] = $event => ((view).value = $event)),
            class: "dp-tabs"
          }, {
            default: withCtx(() => [
              createVNode(_component_el_tab_pane, {
                label: "运营总览",
                name: "all"
              }),
              createVNode(_component_el_tab_pane, {
                label: "风险聚焦",
                name: "risk"
              })
            ]),
            _: 1
          }, 8, ["modelValue"]),
          createElementVNode("button", {
            class: "dp-op",
            onClick: _cache[1] || (_cache[1] = $event => (paused.value = !paused.value))
          }, toDisplayString(paused.value ? '继续' : '暂停'), 1),
          createElementVNode("button", {
            class: "dp-op",
            onClick: toggleFull
          }, toDisplayString(full.value ? '退出全屏' : '全屏'), 1),
          createElementVNode("button", {
            class: "dp-op",
            onClick: reload
          }, "刷新")
        ])
      ]),
      (errorMsg.value)
        ? (openBlock(), createBlock(_component_el_alert, {
            key: 0,
            class: "dp-error",
            type: "error",
            closable: false,
            "show-icon": "",
            title: '数据加载失败：' + errorMsg.value
          }, null, 8, ["title"]))
        : createCommentVNode("", true),
      createElementVNode("main", _hoisted_8, [
        createElementVNode("section", _hoisted_9, [
          createElementVNode("div", _hoisted_10, [
            (openBlock(true), createElementBlock(Fragment, null, renderList(kpis.value, (item) => {
              return (openBlock(), createElementBlock("article", {
                key: item.label,
                class: normalizeClass(["dp-kpi", 'is-' + item.tone])
              }, [
                createElementVNode("span", null, toDisplayString(item.label), 1),
                createElementVNode("b", null, toDisplayString(item.value), 1),
                createElementVNode("em", null, toDisplayString(item.foot), 1)
              ], 2))
            }), 128))
          ]),
          createElementVNode("section", _hoisted_11, [
            _cache[3] || (_cache[3] = createElementVNode("div", { class: "dp-panel__head" }, [
              createElementVNode("h2", null, "厂区完成率排名"),
              createElementVNode("span", null, "升序 · 最低标红")
            ], -1)),
            createElementVNode("div", _hoisted_12, [
              (openBlock(true), createElementBlock(Fragment, null, renderList(plantRows.value, (row) => {
                return (openBlock(), createElementBlock("button", {
                  key: row.plantName,
                  class: normalizeClass(["dp-plant", { 'is-risk': n(row.finishRate) < 60, 'is-on': plantName.value === row.plantName }]),
                  onClick: $event => (pickPlant(row.plantName))
                }, [
                  createElementVNode("span", _hoisted_14, toDisplayString(row.plantName), 1),
                  createElementVNode("span", _hoisted_15, [
                    createElementVNode("i", {
                      style: normalizeStyle({ width: Math.max(3, n(row.finishRate)) + '%' })
                    }, null, 4)
                  ]),
                  createElementVNode("b", null, toDisplayString(pct(row.finishRate)), 1),
                  createElementVNode("em", null, "超期 " + toDisplayString(n(row.overdueNum)), 1)
                ], 10, _hoisted_13))
              }), 128))
            ])
          ])
        ]),
        createElementVNode("section", _hoisted_16, [
          createElementVNode("section", _hoisted_17, [
            createElementVNode("div", _hoisted_18, [
              (openBlock(), createElementBlock("svg", _hoisted_19, [
                _cache[4] || (_cache[4] = createElementVNode("path", {
                  d: "M30 140 A100 100 0 0 1 230 140",
                  fill: "none",
                  stroke: "rgba(143,166,196,.18)",
                  "stroke-width": "16",
                  "stroke-linecap": "round"
                }, null, -1)),
                createElementVNode("path", {
                  d: "M30 140 A100 100 0 0 1 230 140",
                  fill: "none",
                  stroke: gaugeColor.value,
                  "stroke-width": "16",
                  "stroke-linecap": "round",
                  "stroke-dasharray": gaugeLen.value + ' 999'
                }, null, 8, _hoisted_20),
                createElementVNode("text", _hoisted_21, toDisplayString(pct(overview.finishRate)), 1),
                _cache[5] || (_cache[5] = createElementVNode("text", {
                  x: "130",
                  y: "146",
                  "text-anchor": "middle",
                  class: "dp-gauge__label"
                }, "培训完成率", -1))
              ])),
              createElementVNode("div", _hoisted_22, [
                createElementVNode("p", null, [
                  createElementVNode("b", null, toDisplayString(n(overview.finishNum)), 1),
                  _cache[6] || (_cache[6] = createElementVNode("span", null, "已完成", -1))
                ]),
                createElementVNode("p", null, [
                  createElementVNode("b", null, toDisplayString(n(overview.shouldNum)), 1),
                  _cache[7] || (_cache[7] = createElementVNode("span", null, "应参训", -1))
                ]),
                createElementVNode("p", null, [
                  createElementVNode("b", null, toDisplayString(n(overview.overdueNum)), 1),
                  _cache[8] || (_cache[8] = createElementVNode("span", null, "超期未完成", -1))
                ])
              ])
            ])
          ]),
          createElementVNode("section", _hoisted_23, [
            _cache[9] || (_cache[9] = createElementVNode("div", { class: "dp-panel__head" }, [
              createElementVNode("h2", null, "近 6 个月完成率与学时"),
              createElementVNode("span", null, "折线完成率 · 柱学时")
            ], -1)),
            (openBlock(), createElementBlock("svg", _hoisted_24, [
              (openBlock(), createElementBlock(Fragment, null, renderList([30,80,130,180,230], (g) => {
                return createElementVNode("line", {
                  key: g,
                  x1: "50",
                  x2: "820",
                  y1: g,
                  y2: g,
                  class: "dp-trend__grid"
                }, null, 8, _hoisted_25)
              }), 64)),
              (openBlock(true), createElementBlock(Fragment, null, renderList(trend.value, (row, i) => {
                return (openBlock(), createElementBlock("rect", {
                  key: 'b' + i,
                  x: tx(i) - 22,
                  y: barY(row.studyHours),
                  width: "44",
                  height: 230 - barY(row.studyHours),
                  rx: "4",
                  class: "dp-trend__bar"
                }, null, 8, _hoisted_26))
              }), 128)),
              createElementVNode("polyline", {
                points: trendPoints.value,
                class: "dp-trend__line"
              }, null, 8, _hoisted_27),
              (openBlock(true), createElementBlock(Fragment, null, renderList(trend.value, (row, i) => {
                return (openBlock(), createElementBlock("circle", {
                  key: 'd' + i,
                  cx: tx(i),
                  cy: lineY(row.finishRate),
                  r: "5",
                  class: "dp-trend__dot"
                }, null, 8, _hoisted_28))
              }), 128)),
              (openBlock(true), createElementBlock(Fragment, null, renderList(trend.value, (row, i) => {
                return (openBlock(), createElementBlock("text", {
                  key: 'x' + i,
                  x: tx(i),
                  y: "244",
                  "text-anchor": "middle",
                  class: "dp-trend__x"
                }, toDisplayString(row.monthLabel.slice(5)), 9, _hoisted_29))
              }), 128))
            ]))
          ]),
          createElementVNode("section", _hoisted_30, [
            _cache[10] || (_cache[10] = createElementVNode("div", { class: "dp-panel__head" }, [
              createElementVNode("h2", null, "计划进度"),
              createElementVNode("span", null, "已下达计划 · 按完成率升序")
            ], -1)),
            createElementVNode("div", _hoisted_31, [
              (openBlock(true), createElementBlock(Fragment, null, renderList(planRows.value, (row) => {
                return (openBlock(), createElementBlock("div", {
                  key: row.id,
                  class: normalizeClass(["dp-plan", { 'is-risk': n(row.finishRate) < 60 || n(row.overdueNum) > 0 }])
                }, [
                  createElementVNode("span", {
                    class: "dp-plan__name",
                    title: row.name
                  }, toDisplayString(row.name), 9, _hoisted_32),
                  createElementVNode("span", _hoisted_33, [
                    createElementVNode("i", {
                      style: normalizeStyle({ width: Math.min(100, n(row.finishRate)) + '%' })
                    }, null, 4)
                  ]),
                  createElementVNode("b", null, toDisplayString(pct(row.finishRate)), 1)
                ], 2))
              }), 128))
            ]),
            createVNode(_component_el_pagination, {
              class: "dp-pager",
              "page-size": 10,
              total: planRows.value.length,
              layout: "total, prev, pager, next",
              small: "",
              background: ""
            }, null, 8, ["total"])
          ])
        ]),
        createElementVNode("section", _hoisted_34, [
          (view.value === 'all')
            ? (openBlock(), createElementBlock("section", _hoisted_35, [
                _cache[11] || (_cache[11] = createElementVNode("div", { class: "dp-panel__head" }, [
                  createElementVNode("h2", null, "课程选学 TOP8"),
                  createElementVNode("span", null, "去重学员数")
                ], -1)),
                createElementVNode("ol", _hoisted_36, [
                  (openBlock(true), createElementBlock(Fragment, null, renderList(courseTop.value, (row, i) => {
                    return (openBlock(), createElementBlock("li", {
                      key: row.id
                    }, [
                      createElementVNode("i", null, toDisplayString(i + 1), 1),
                      createElementVNode("span", {
                        title: row.courseName
                      }, toDisplayString(row.courseName), 9, _hoisted_37),
                      createElementVNode("b", null, toDisplayString(n(row.learnerCnt)), 1)
                    ]))
                  }), 128))
                ])
              ]))
            : (openBlock(), createElementBlock("section", _hoisted_38, [
                _cache[12] || (_cache[12] = createElementVNode("div", { class: "dp-panel__head" }, [
                  createElementVNode("h2", null, "风险聚焦"),
                  createElementVNode("span", null, "按严重度排序")
                ], -1)),
                createElementVNode("ul", _hoisted_39, [
                  (openBlock(true), createElementBlock(Fragment, null, renderList(riskItems.value.slice(0, 6), (row, i) => {
                    return (openBlock(), createElementBlock("li", {
                      key: 'r' + i
                    }, [
                      createElementVNode("i", {
                        class: normalizeClass('is-' + (row.riskLevel === '高' ? 'red' : (row.riskLevel === '中' ? 'orange' : 'blue')))
                      }, null, 2),
                      createElementVNode("span", null, toDisplayString(row.riskType) + " · " + toDisplayString(row.objectName), 1),
                      createElementVNode("b", null, toDisplayString(row.metric), 1)
                    ]))
                  }), 128))
                ])
              ])),
          createElementVNode("section", _hoisted_40, [
            createElementVNode("div", _hoisted_41, [
              (openBlock(), createElementBlock("svg", _hoisted_42, [
                _cache[13] || (_cache[13] = createElementVNode("circle", {
                  cx: "60",
                  cy: "60",
                  r: "46",
                  fill: "none",
                  stroke: "rgba(143,166,196,.18)",
                  "stroke-width": "10"
                }, null, -1)),
                createElementVNode("circle", {
                  cx: "60",
                  cy: "60",
                  r: "46",
                  fill: "none",
                  stroke: "#27D68A",
                  "stroke-width": "10",
                  "stroke-linecap": "round",
                  "stroke-dasharray": ringLen(hours.standardRate) + ' 999',
                  transform: "rotate(-90 60 60)"
                }, null, 8, _hoisted_43),
                createElementVNode("text", _hoisted_44, toDisplayString(pct(hours.standardRate)), 1),
                _cache[14] || (_cache[14] = createElementVNode("text", {
                  x: "60",
                  y: "80",
                  "text-anchor": "middle",
                  class: "dp-ring__label"
                }, "学时达标率", -1))
              ])),
              createElementVNode("p", null, "达标 " + toDisplayString(n(hours.standardCnt)) + " / 不足 " + toDisplayString(n(hours.gapCnt)), 1)
            ]),
            createElementVNode("div", _hoisted_45, [
              (openBlock(), createElementBlock("svg", _hoisted_46, [
                _cache[15] || (_cache[15] = createElementVNode("circle", {
                  cx: "60",
                  cy: "60",
                  r: "46",
                  fill: "none",
                  stroke: "rgba(143,166,196,.18)",
                  "stroke-width": "10"
                }, null, -1)),
                createElementVNode("circle", {
                  cx: "60",
                  cy: "60",
                  r: "46",
                  fill: "none",
                  stroke: "#FFB347",
                  "stroke-width": "10",
                  "stroke-linecap": "round",
                  "stroke-dasharray": ringLen(idle.passRate) + ' 999',
                  transform: "rotate(-90 60 60)"
                }, null, 8, _hoisted_47),
                createElementVNode("text", _hoisted_48, toDisplayString(pct(idle.passRate)), 1),
                _cache[16] || (_cache[16] = createElementVNode("text", {
                  x: "60",
                  y: "80",
                  "text-anchor": "middle",
                  class: "dp-ring__label"
                }, "挂机校验通过", -1))
              ])),
              createElementVNode("p", null, "失败 " + toDisplayString(n(idle.failCnt)) + " / 超时 " + toDisplayString(n(idle.timeoutCnt)), 1)
            ])
          ])
        ])
      ]),
      createElementVNode("footer", {
        class: normalizeClass(["dp-risk", { 'is-paused': paused.value }])
      }, [
        _cache[18] || (_cache[18] = createElementVNode("span", { class: "dp-risk__label" }, "风险告警", -1)),
        createElementVNode("div", _hoisted_49, [
          createElementVNode("div", _hoisted_50, [
            (openBlock(true), createElementBlock(Fragment, null, renderList(riskTicker.value, (item, i) => {
              return (openBlock(), createElementBlock("span", {
                key: i,
                class: normalizeClass(["dp-risk__item", 'is-' + item.tone])
              }, [
                _cache[17] || (_cache[17] = createElementVNode("i", null, null, -1)),
                createTextVNode(toDisplayString(item.text), 1)
              ], 2))
            }), 128))
          ])
        ])
      ], 2)
    ], 4)
  ]))
}
}

};
const Page = /*#__PURE__*/_export_sfc(_sfc_main, [['__scopeId',"data-v-2b4e3a21"]]);

export { Page, Page as default };
