const { ref, reactive, computed, onMounted, resolveComponent, resolveDirective, openBlock, createElementBlock, createElementVNode, toDisplayString, createVNode, unref, withCtx, createTextVNode, createBlock, createCommentVNode, Fragment, renderList, normalizeClass, withDirectives, normalizeStyle  } = window.__HC_VUE__ || {};

const _export_sfc = (sfc, props) => {
  const target = sfc.__vccOpts || sfc;
  for (const [key, val] of props) {
    target[key] = val;
  }
  return target;
};

const _hoisted_1 = {
  class: "fx-page",
  "data-page-archetype": "A5"
};
const _hoisted_2 = { class: "fx-head" };
const _hoisted_3 = { class: "fx-head__ops" };
const _hoisted_4 = { class: "fx-stamp" };
const _hoisted_5 = { class: "fx-kpis" };
const _hoisted_6 = ["onClick"];
const _hoisted_7 = { class: "fx-grid" };
const _hoisted_8 = { class: "fx-card" };
const _hoisted_9 = { class: "fx-matrix" };
const _hoisted_10 = { class: "fx-matrix__label" };
const _hoisted_11 = ["onClick"];
const _hoisted_12 = { class: "fx-card" };
const _hoisted_13 = { class: "fx-card__head" };
const _hoisted_14 = { class: "fx-lanes" };
const _hoisted_15 = { class: "fx-lane__body" };
const _hoisted_16 = ["onClick"];
const _hoisted_17 = { class: "fx-riskm__top" };
const _hoisted_18 = {
  key: 0,
  class: "fx-lane__empty"
};
const _hoisted_19 = { class: "fx-grid fx-grid--two" };
const _hoisted_20 = { class: "fx-card" };
const _hoisted_21 = { class: "fx-pager" };
const _hoisted_22 = { class: "fx-card" };
const _hoisted_23 = { class: "fx-warn" };
const _hoisted_24 = { class: "fx-grid fx-grid--two" };
const _hoisted_25 = { class: "fx-card" };
const _hoisted_26 = { class: "fx-idlesum" };
const _hoisted_27 = { class: "fx-bigring" };
const _hoisted_28 = { viewBox: "0 0 160 160" };
const _hoisted_29 = ["stroke-dasharray"];
const _hoisted_30 = {
  x: "80",
  y: "84",
  "text-anchor": "middle",
  class: "fx-bigring__num"
};
const _hoisted_31 = { class: "fx-idlelist" };
const _hoisted_32 = { class: "is-green" };
const _hoisted_33 = { class: "is-red" };
const _hoisted_34 = { class: "is-gold" };
const _hoisted_35 = { class: "fx-card" };
const _hoisted_36 = { class: "fx-bars" };
const _hoisted_37 = { class: "fx-card fx-card--wide" };
const _hoisted_38 = { class: "fx-trend" };
const _hoisted_39 = { class: "fx-grid fx-grid--two" };
const _hoisted_40 = { class: "fx-card" };
const _hoisted_41 = { class: "fx-card__head" };
const _hoisted_42 = { class: "fx-score" };
const _hoisted_43 = { class: "fx-tags" };
const _hoisted_44 = { class: "fx-card" };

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


const URLS = {
  fresh: '/api/lc/data-service/ds_tj_fresh_fx',
  risk: '/api/lc/data-service/ds_tj_risk',
  items: '/api/lc/data-service/ds_tj_risk_items_fx',
  idle: '/api/lc/data-service/ds_tj_idle_fx',
  quality: '/api/lc/data-service/ds_tj_quality',
  learner: '/api/lc/data-service/ds_tj_learner_rank',
  planRisk: '/api/lc/data-service/ds_tj_plan_risk'
};

const tab = ref('overview');
const loading = ref(false);
const errorMsg = ref('');
const fresh = reactive({ dataAt: '' });
const risk = reactive({});
const items = ref([]);
const idle = reactive({});
const idleTypes = ref([]);
const idleTrend = ref([]);
const quality = ref([]);
const learnerRows = ref([]);
const learnerTotal = ref(0);
const learnerPage = ref(1);
const planRisk = ref([]);
const loadingLearner = ref(false);
const loadingPlan = ref(false);
const filter = ref('');
const pickLevel = ref('');
const pickType = ref('');

const levels = ['高', '中', '低'];
const riskTypes = ['超期未完成', '学习中断', '防挂机失败', '低分课程', '档案未归档'];

const kpis = computed(() => [
  { key: 'overdue', label: '超期未完成', value: risk.overdueNum, foot: '统计行 overdue_num', tone: 'red' },
  { key: 'interrupt', label: '学习中断', value: risk.interruptCnt, foot: '学习记录已中断', tone: 'gold' },
  { key: 'idle', label: '挂机失败/超时', value: risk.idleFailCnt, foot: '校验事件', tone: 'gold' },
  { key: 'low', label: '低分课程', value: risk.lowCourseCnt, foot: '均分 ≤2', tone: 'red' },
  { key: 'archive', label: '档案未归档', value: risk.pendingArchive, foot: '建档中 / 已更新', tone: 'blue' }
]);

const laneHint = computed(() => (pickLevel.value || pickType.value ? `已筛选：${pickType.value || '全部类型'} · ${pickLevel.value || '全部级别'}` : '按严重度排队处置'));
const idleTrendMax = computed(() => Math.max(1, ...idleTrend.value.map((r) => n(r.cnt))));
const scoreDist = computed(() => quality.value.filter((r) => r.row_type === 'dist').sort((a, b) => n(a.label) - n(b.label)));
const lowCourses = computed(() => quality.value.filter((r) => r.row_type === 'course' && n(r.avgScore) <= 2));
const tags = computed(() => quality.value.filter((r) => r.row_type === 'tag').slice(0, 8));
const qualityTotal = computed(() => scoreDist.value.reduce((sum, row) => sum + n(row.cnt), 0));
const maxScore = computed(() => Math.max(1, ...scoreDist.value.map((r) => n(r.cnt))));
const learnerPageRows = computed(() => learnerRows.value.slice((learnerPage.value - 1) * 10, learnerPage.value * 10));

function n(v) { const x = Number(v); return Number.isFinite(x) ? x : 0 }
function pct(v) { return n(v).toFixed(2) + '%' }
function levelTone(level) {
  if (level === '高') return 'high'
  if (level === '中') return 'mid'
  return 'low'
}
function cellCount(type, level) {
  return items.value.filter((r) => r.riskType === type && (r.riskLevel || r.level) === level).length
}
function laneRows(level) {
  return items.value.filter((r) => (r.riskLevel || r.level) === level
    && (!pickLevel.value || (r.riskLevel || r.level) === pickLevel.value)
    && (!pickType.value || r.riskType === pickType.value))
}

function call(url, body) {
  return request({ url, method: 'post', data: body || {} }).then((res) => {
    if (res && res.code !== undefined && Number(res.code) !== 200) throw new Error(res.msg || '服务返回异常')
    return res && res.data !== undefined ? res.data : res
  })
}
function rows(data) { return Array.isArray(data) ? data : (data && Array.isArray(data.rows) ? data.rows : []) }
function one(data) { return rows(data)[0] || {} }

function loadLearner() {
  loadingLearner.value = true;
  return call(URLS.learner, { plantName: '', keyword: '', riskType: '风险' })
    .then((data) => {
      learnerRows.value = rows(data);
      learnerTotal.value = n(learnerRows.value[0] && learnerRows.value[0].total) || learnerRows.value.length;
    }).finally(() => { loadingLearner.value = false; })
}
function loadPlan() {
  loadingPlan.value = true;
  return call(URLS.planRisk, { plantName: '' })
    .then((data) => { planRisk.value = rows(data); })
    .finally(() => { loadingPlan.value = false; })
}
function reloadAll() {
  loading.value = true;
  errorMsg.value = '';
  return Promise.all([
    call(URLS.fresh, {}), call(URLS.risk, { plantName: '' }), call(URLS.items, { plantName: '' }),
    call(URLS.idle, {}), call(URLS.quality, {}), loadLearner(), loadPlan()
  ]).then(([f, r, it, idleData, q]) => {
    fresh.dataAt = one(f).loadedAt ? String(one(f).loadedAt).replace('T', ' ').slice(0, 16) : '';
    Object.assign(risk, one(r));
    items.value = rows(it);
    const idleRows = rows(idleData);
    Object.assign(idle, idleRows.find((x) => x.row_type === 'summary') || {});
    idleTypes.value = idleRows.filter((x) => x.row_type === 'type');
    idleTrend.value = idleRows.filter((x) => x.row_type === 'trend');
    quality.value = rows(q);
  }).catch((err) => { errorMsg.value = (err && err.message) || '接口异常'; })
    .finally(() => { loading.value = false; })
}
function pickKpi(key) {
  filter.value = filter.value === key ? '' : key;
  ElMessage.info(filter.value ? '已按 KPI 收窄，清单与泳道同步高亮' : '已取消筛选');
}
function pickCell(type, level) {
  if (pickType.value === type && pickLevel.value === level) {
    pickType.value = '';
    pickLevel.value = '';
  } else {
    pickType.value = type;
    pickLevel.value = level;
  }
}
function focusItem(row) {
  ElMessage.info(`${row.riskType} · ${row.objectName}：${row.suggestion}`);
}
function openArchive(row) {
  const app = (window.__HC_APP_ID__ || '');
  window.open(`/app/${app}/dynamic/lc_yuangongdangan_aqsctrain/form?id=${row.id}&mode=view`, '_blank');
}
function onTab() {}
function exportCsv() {
  const list = items.value.map((r) => ({ 类型: r.riskType, 级别: r.riskLevel || r.level, 对象: r.objectName, 指标: r.metric, 建议: r.suggestion }));
  if (!list.length) { ElMessage.warning('暂无风险清单'); return }
  const keys = Object.keys(list[0]);
  const csv = [keys.join(',')].concat(list.map((row) => keys.map((k) => `"${row[k] ?? ''}"`).join(','))).join('\n');
  const blob = new Blob(['\ufeff' + csv], { type: 'text/csv;charset=utf-8' });
  const a = document.createElement('a');
  a.href = URL.createObjectURL(blob); a.download = '培训风险清单.csv'; a.click(); URL.revokeObjectURL(a.href);
  ElMessage.success(`已导出 ${list.length} 条`);
}

onMounted(reloadAll);

return (_ctx, _cache) => {
  const _component_el_button = resolveComponent("el-button");
  const _component_el_alert = resolveComponent("el-alert");
  const _component_el_table_column = resolveComponent("el-table-column");
  const _component_el_tag = resolveComponent("el-tag");
  const _component_el_table = resolveComponent("el-table");
  const _component_el_pagination = resolveComponent("el-pagination");
  const _component_el_tab_pane = resolveComponent("el-tab-pane");
  const _component_el_tabs = resolveComponent("el-tabs");
  const _directive_loading = resolveDirective("loading");

  return (openBlock(), createElementBlock("div", _hoisted_1, [
    createElementVNode("header", _hoisted_2, [
      _cache[4] || (_cache[4] = createElementVNode("div", null, [
        createElementVNode("h1", null, "培训风险与质量分析"),
        createElementVNode("p", null, "超期、中断、防挂机失败、低分课程、未归档五类风险按严重度分泳道；配套风险矩阵、校验分析、课程质量与处置清单")
      ], -1)),
      createElementVNode("div", _hoisted_3, [
        createElementVNode("span", _hoisted_4, "数据截至 " + toDisplayString(fresh.dataAt || '—'), 1),
        createVNode(_component_el_button, {
          icon: unref(Refresh),
          loading: loading.value,
          disabled: loading.value,
          onClick: reloadAll
        }, {
          default: withCtx(() => [...(_cache[2] || (_cache[2] = [
            createTextVNode("刷新", -1)
          ]))]),
          _: 1
        }, 8, ["icon", "loading", "disabled"]),
        createVNode(_component_el_button, {
          icon: unref(Download),
          onClick: exportCsv
        }, {
          default: withCtx(() => [...(_cache[3] || (_cache[3] = [
            createTextVNode("导出清单", -1)
          ]))]),
          _: 1
        }, 8, ["icon"])
      ])
    ]),
    (errorMsg.value)
      ? (openBlock(), createBlock(_component_el_alert, {
          key: 0,
          class: "fx-error",
          type: "error",
          closable: false,
          "show-icon": ""
        }, {
          title: withCtx(() => [
            createElementVNode("span", null, "加载失败：" + toDisplayString(errorMsg.value), 1),
            createVNode(_component_el_button, {
              link: "",
              type: "primary",
              onClick: reloadAll
            }, {
              default: withCtx(() => [...(_cache[5] || (_cache[5] = [
                createTextVNode("重试", -1)
              ]))]),
              _: 1
            })
          ]),
          _: 1
        }))
      : createCommentVNode("", true),
    createElementVNode("section", _hoisted_5, [
      (openBlock(true), createElementBlock(Fragment, null, renderList(kpis.value, (item) => {
        return (openBlock(), createElementBlock("button", {
          key: item.key,
          class: normalizeClass(["fx-kpi", ['is-' + item.tone, { 'is-on': filter.value === item.key }]]),
          onClick: $event => (pickKpi(item.key))
        }, [
          createElementVNode("span", null, toDisplayString(item.label), 1),
          createElementVNode("b", null, toDisplayString(n(item.value)), 1),
          createElementVNode("em", null, toDisplayString(item.foot), 1)
        ], 10, _hoisted_6))
      }), 128))
    ]),
    createVNode(_component_el_tabs, {
      modelValue: tab.value,
      "onUpdate:modelValue": _cache[1] || (_cache[1] = $event => ((tab).value = $event)),
      class: "fx-tabs",
      onTabChange: onTab
    }, {
      default: withCtx(() => [
        createVNode(_component_el_tab_pane, {
          label: "风险总览",
          name: "overview"
        }, {
          default: withCtx(() => [
            createElementVNode("div", _hoisted_7, [
              createElementVNode("section", _hoisted_8, [
                _cache[7] || (_cache[7] = createElementVNode("div", { class: "fx-card__head" }, [
                  createElementVNode("h2", null, "风险矩阵"),
                  createElementVNode("span", null, "类型 × 严重度，点格子收窄泳道")
                ], -1)),
                createElementVNode("div", _hoisted_9, [
                  _cache[6] || (_cache[6] = createElementVNode("div", { class: "fx-matrix__corner" }, "类型 / 级别", -1)),
                  (openBlock(), createElementBlock(Fragment, null, renderList(levels, (lv) => {
                    return createElementVNode("div", {
                      key: lv,
                      class: normalizeClass(["fx-matrix__head", 'is-' + levelTone(lv)])
                    }, toDisplayString(lv), 3)
                  }), 64)),
                  (openBlock(), createElementBlock(Fragment, null, renderList(riskTypes, (type) => {
                    return (openBlock(), createElementBlock(Fragment, { key: type }, [
                      createElementVNode("div", _hoisted_10, toDisplayString(type), 1),
                      (openBlock(), createElementBlock(Fragment, null, renderList(levels, (lv) => {
                        return createElementVNode("button", {
                          key: type + lv,
                          class: normalizeClass(["fx-matrix__cell", ['is-' + levelTone(lv), { 'is-on': pickLevel.value === lv && pickType.value === type, 'is-zero': cellCount(type, lv) === 0 }]]),
                          onClick: $event => (pickCell(type, lv))
                        }, toDisplayString(cellCount(type, lv)), 11, _hoisted_11)
                      }), 64))
                    ], 64))
                  }), 64))
                ]),
                _cache[8] || (_cache[8] = createElementVNode("p", { class: "fx-foot" }, "高危格子带脉冲边；数值为对应风险清单条数，点第二下取消筛选。", -1))
              ]),
              createElementVNode("section", _hoisted_12, [
                createElementVNode("div", _hoisted_13, [
                  _cache[9] || (_cache[9] = createElementVNode("h2", null, "处置泳道", -1)),
                  createElementVNode("span", null, toDisplayString(laneHint.value), 1)
                ]),
                createElementVNode("div", _hoisted_14, [
                  (openBlock(), createElementBlock(Fragment, null, renderList(levels, (lv) => {
                    return createElementVNode("div", {
                      key: lv,
                      class: normalizeClass(["fx-lane", 'is-' + levelTone(lv)])
                    }, [
                      createElementVNode("header", null, [
                        createElementVNode("b", null, toDisplayString(lv), 1),
                        createElementVNode("span", null, toDisplayString(laneRows(lv).length) + " 条", 1)
                      ]),
                      createElementVNode("div", _hoisted_15, [
                        (openBlock(true), createElementBlock(Fragment, null, renderList(laneRows(lv), (row, i) => {
                          return (openBlock(), createElementBlock("article", {
                            key: lv + i,
                            class: "fx-riskm",
                            onClick: $event => (focusItem(row))
                          }, [
                            createElementVNode("div", _hoisted_17, [
                              createElementVNode("span", {
                                class: normalizeClass(["fx-tag", 'is-' + levelTone(lv)])
                              }, toDisplayString(row.riskType), 3),
                              createElementVNode("b", null, toDisplayString(row.objectName), 1)
                            ]),
                            createElementVNode("p", null, toDisplayString(row.metric), 1),
                            createElementVNode("em", null, toDisplayString(row.suggestion), 1)
                          ], 8, _hoisted_16))
                        }), 128)),
                        (!laneRows(lv).length)
                          ? (openBlock(), createElementBlock("div", _hoisted_18, "本级无风险"))
                          : createCommentVNode("", true)
                      ])
                    ], 2)
                  }), 64))
                ])
              ])
            ]),
            createElementVNode("div", _hoisted_19, [
              createElementVNode("section", _hoisted_20, [
                _cache[11] || (_cache[11] = createElementVNode("div", { class: "fx-card__head" }, [
                  createElementVNode("h2", null, "学员风险清单"),
                  createElementVNode("span", null, "学时不足 / 进度偏低 / 未归档")
                ], -1)),
                withDirectives((openBlock(), createBlock(_component_el_table, {
                  data: learnerPageRows.value,
                  size: "small",
                  class: "fx-table"
                }, {
                  default: withCtx(() => [
                    createVNode(_component_el_table_column, {
                      prop: "learnerName",
                      label: "学员",
                      "min-width": "110"
                    }),
                    createVNode(_component_el_table_column, {
                      prop: "teamName",
                      label: "班组",
                      width: "100"
                    }),
                    createVNode(_component_el_table_column, {
                      prop: "hours",
                      label: "学时",
                      width: "70",
                      align: "right"
                    }),
                    createVNode(_component_el_table_column, {
                      prop: "finishedCnt",
                      label: "完成课程",
                      width: "90",
                      align: "right"
                    }),
                    createVNode(_component_el_table_column, {
                      label: "风险",
                      width: "110"
                    }, {
                      default: withCtx(({ row }) => [
                        createVNode(_component_el_tag, {
                          size: "small",
                          type: row.riskLevel === '高' ? 'danger' : 'warning'
                        }, {
                          default: withCtx(() => [
                            createTextVNode(toDisplayString(row.riskType), 1)
                          ]),
                          _: 2
                        }, 1032, ["type"])
                      ]),
                      _: 1
                    }),
                    createVNode(_component_el_table_column, {
                      label: "操作",
                      width: "80"
                    }, {
                      default: withCtx(({ row }) => [
                        createVNode(_component_el_button, {
                          link: "",
                          type: "primary",
                          size: "small",
                          onClick: $event => (openArchive(row))
                        }, {
                          default: withCtx(() => [...(_cache[10] || (_cache[10] = [
                            createTextVNode("看档案", -1)
                          ]))]),
                          _: 1
                        }, 8, ["onClick"])
                      ]),
                      _: 1
                    })
                  ]),
                  _: 1
                }, 8, ["data"])), [
                  [_directive_loading, loadingLearner.value]
                ]),
                createElementVNode("div", _hoisted_21, [
                  createVNode(_component_el_pagination, {
                    "current-page": learnerPage.value,
                    "onUpdate:currentPage": _cache[0] || (_cache[0] = $event => ((learnerPage).value = $event)),
                    "page-size": 10,
                    total: learnerTotal.value,
                    layout: "total, prev, pager, next",
                    small: "",
                    background: ""
                  }, null, 8, ["current-page", "total"])
                ])
              ]),
              createElementVNode("section", _hoisted_22, [
                _cache[12] || (_cache[12] = createElementVNode("div", { class: "fx-card__head" }, [
                  createElementVNode("h2", null, "计划风险清单"),
                  createElementVNode("span", null, "临期 ≤7 天 / 完成率 <60%")
                ], -1)),
                withDirectives((openBlock(), createBlock(_component_el_table, {
                  data: planRisk.value,
                  size: "small",
                  class: "fx-table"
                }, {
                  default: withCtx(() => [
                    createVNode(_component_el_table_column, {
                      prop: "name",
                      label: "计划",
                      "min-width": "200",
                      "show-overflow-tooltip": ""
                    }),
                    createVNode(_component_el_table_column, {
                      prop: "plantName",
                      label: "厂区",
                      width: "100"
                    }),
                    createVNode(_component_el_table_column, {
                      label: "完成率",
                      width: "90",
                      align: "right"
                    }, {
                      default: withCtx(({ row }) => [
                        createElementVNode("span", _hoisted_23, toDisplayString(pct(row.finishRate)), 1)
                      ]),
                      _: 1
                    }),
                    createVNode(_component_el_table_column, {
                      prop: "daysLeft",
                      label: "距结束",
                      width: "80",
                      align: "right"
                    }),
                    createVNode(_component_el_table_column, {
                      prop: "riskType",
                      label: "风险",
                      width: "80"
                    })
                  ]),
                  _: 1
                }, 8, ["data"])), [
                  [_directive_loading, loadingPlan.value]
                ])
              ])
            ])
          ]),
          _: 1
        }),
        createVNode(_component_el_tab_pane, {
          label: "防挂机分析",
          name: "idle"
        }, {
          default: withCtx(() => [
            createElementVNode("div", _hoisted_24, [
              createElementVNode("section", _hoisted_25, [
                _cache[20] || (_cache[20] = createElementVNode("div", { class: "fx-card__head" }, [
                  createElementVNode("h2", null, "校验通过率"),
                  createElementVNode("span", null, "分母不含「待校验」")
                ], -1)),
                createElementVNode("div", _hoisted_26, [
                  createElementVNode("div", _hoisted_27, [
                    (openBlock(), createElementBlock("svg", _hoisted_28, [
                      _cache[13] || (_cache[13] = createElementVNode("circle", {
                        cx: "80",
                        cy: "80",
                        r: "62",
                        fill: "none",
                        stroke: "#EEE7DC",
                        "stroke-width": "14"
                      }, null, -1)),
                      createElementVNode("circle", {
                        cx: "80",
                        cy: "80",
                        r: "62",
                        fill: "none",
                        stroke: "#2E7D5B",
                        "stroke-width": "14",
                        "stroke-linecap": "round",
                        "stroke-dasharray": (n(idle.passRate) / 100) * 390 + ' 999',
                        transform: "rotate(-90 80 80)"
                      }, null, 8, _hoisted_29),
                      createElementVNode("text", _hoisted_30, toDisplayString(pct(idle.passRate)), 1),
                      _cache[14] || (_cache[14] = createElementVNode("text", {
                        x: "80",
                        y: "104",
                        "text-anchor": "middle",
                        class: "fx-bigring__label"
                      }, "通过率", -1))
                    ]))
                  ]),
                  createElementVNode("ul", _hoisted_31, [
                    createElementVNode("li", null, [
                      _cache[15] || (_cache[15] = createElementVNode("span", null, "校验总数", -1)),
                      createElementVNode("b", null, toDisplayString(n(idle.total)), 1)
                    ]),
                    createElementVNode("li", null, [
                      _cache[16] || (_cache[16] = createElementVNode("span", null, "已通过", -1)),
                      createElementVNode("b", _hoisted_32, toDisplayString(n(idle.passCnt)), 1)
                    ]),
                    createElementVNode("li", null, [
                      _cache[17] || (_cache[17] = createElementVNode("span", null, "已失败", -1)),
                      createElementVNode("b", _hoisted_33, toDisplayString(n(idle.failCnt)), 1)
                    ]),
                    createElementVNode("li", null, [
                      _cache[18] || (_cache[18] = createElementVNode("span", null, "已超时", -1)),
                      createElementVNode("b", _hoisted_34, toDisplayString(n(idle.timeoutCnt)), 1)
                    ]),
                    createElementVNode("li", null, [
                      _cache[19] || (_cache[19] = createElementVNode("span", null, "待校验", -1)),
                      createElementVNode("b", null, toDisplayString(n(idle.pendingCnt)), 1)
                    ])
                  ])
                ])
              ]),
              createElementVNode("section", _hoisted_35, [
                _cache[21] || (_cache[21] = createElementVNode("div", { class: "fx-card__head" }, [
                  createElementVNode("h2", null, "三种校验方式"),
                  createElementVNode("span", null, "弹窗确认 / 随机提问 / 人脸比对")
                ], -1)),
                createElementVNode("div", _hoisted_36, [
                  (openBlock(true), createElementBlock(Fragment, null, renderList(idleTypes.value, (row) => {
                    return (openBlock(), createElementBlock("div", {
                      key: row.label,
                      class: "fx-bar"
                    }, [
                      createElementVNode("span", null, toDisplayString(row.label), 1),
                      createElementVNode("i", {
                        style: normalizeStyle({ width: Math.min(100, n(row.passRate)) + '%' })
                      }, null, 4),
                      createElementVNode("b", null, toDisplayString(pct(row.passRate)), 1),
                      createElementVNode("em", null, toDisplayString(n(row.cnt)) + " 次", 1)
                    ]))
                  }), 128))
                ])
              ])
            ]),
            createElementVNode("section", _hoisted_37, [
              _cache[22] || (_cache[22] = createElementVNode("div", { class: "fx-card__head" }, [
                createElementVNode("h2", null, "校验趋势"),
                createElementVNode("span", null, "按月份")
              ], -1)),
              createElementVNode("div", _hoisted_38, [
                (openBlock(true), createElementBlock(Fragment, null, renderList(idleTrend.value, (row) => {
                  return (openBlock(), createElementBlock("div", {
                    key: row.label,
                    class: "fx-trend__col"
                  }, [
                    createElementVNode("span", {
                      class: "fx-trend__bar",
                      style: normalizeStyle({ height: Math.max(6, (n(row.cnt) / idleTrendMax.value) * 100) + '%' })
                    }, null, 4),
                    createElementVNode("em", null, toDisplayString(row.label), 1),
                    createElementVNode("b", null, toDisplayString(n(row.cnt)), 1)
                  ]))
                }), 128))
              ])
            ])
          ]),
          _: 1
        }),
        createVNode(_component_el_tab_pane, {
          label: "课程质量",
          name: "quality"
        }, {
          default: withCtx(() => [
            createElementVNode("div", _hoisted_39, [
              createElementVNode("section", _hoisted_40, [
                createElementVNode("div", _hoisted_41, [
                  _cache[23] || (_cache[23] = createElementVNode("h2", null, "评分分布", -1)),
                  createElementVNode("span", null, "已提交评价 " + toDisplayString(qualityTotal.value) + " 条", 1)
                ]),
                createElementVNode("div", _hoisted_42, [
                  (openBlock(true), createElementBlock(Fragment, null, renderList(scoreDist.value, (row) => {
                    return (openBlock(), createElementBlock("div", {
                      key: row.label,
                      class: "fx-score__row"
                    }, [
                      createElementVNode("span", null, toDisplayString(row.label) + " 分", 1),
                      createElementVNode("i", {
                        style: normalizeStyle({ width: Math.max(3, (n(row.cnt) / maxScore.value) * 100) + '%' }),
                        class: normalizeClass(n(row.label) <= 2 ? 'is-low' : '')
                      }, null, 6),
                      createElementVNode("b", null, toDisplayString(n(row.cnt)), 1)
                    ]))
                  }), 128))
                ]),
                _cache[24] || (_cache[24] = createElementVNode("h3", { class: "fx-subtitle" }, "评价标签", -1)),
                createElementVNode("div", _hoisted_43, [
                  (openBlock(true), createElementBlock(Fragment, null, renderList(tags.value, (row) => {
                    return (openBlock(), createElementBlock("span", {
                      key: row.label
                    }, [
                      createTextVNode(toDisplayString(row.label) + " ", 1),
                      createElementVNode("b", null, toDisplayString(n(row.cnt)), 1)
                    ]))
                  }), 128))
                ])
              ]),
              createElementVNode("section", _hoisted_44, [
                _cache[25] || (_cache[25] = createElementVNode("div", { class: "fx-card__head" }, [
                  createElementVNode("h2", null, "低分课程"),
                  createElementVNode("span", null, "均分 ≤2 分")
                ], -1)),
                createVNode(_component_el_table, {
                  data: lowCourses.value,
                  size: "small",
                  class: "fx-table"
                }, {
                  default: withCtx(() => [
                    createVNode(_component_el_table_column, {
                      prop: "courseName",
                      label: "课程",
                      "min-width": "200",
                      "show-overflow-tooltip": ""
                    }),
                    createVNode(_component_el_table_column, {
                      prop: "avgScore",
                      label: "均分",
                      width: "70",
                      align: "right"
                    }),
                    createVNode(_component_el_table_column, {
                      prop: "evalCnt",
                      label: "评价数",
                      width: "80",
                      align: "right"
                    }),
                    createVNode(_component_el_table_column, {
                      prop: "lowCnt",
                      label: "低分",
                      width: "70",
                      align: "right"
                    })
                  ]),
                  _: 1
                }, 8, ["data"])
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
const Page = /*#__PURE__*/_export_sfc(_sfc_main, [['__scopeId',"data-v-9a040c3e"]]);

export { Page, Page as default };
