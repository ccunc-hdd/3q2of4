const { ref, reactive, shallowRef, onErrorCaptured, onMounted, nextTick, resolveComponent, openBlock, createElementBlock, createElementVNode, toDisplayString, normalizeClass, createBlock, resolveDynamicComponent, createVNode, withCtx, createTextVNode, createCommentVNode  } = window.__HC_VUE__ || {};

const _export_sfc = (sfc, props) => {
  const target = sfc.__vccOpts || sfc;
  for (const [key, val] of props) {
    target[key] = val;
  }
  return target;
};

const _hoisted_1 = {
  class: "cp-desk",
  "data-page-archetype": "A99"
};
const _hoisted_2 = { class: "cp-head" };
const _hoisted_3 = { class: "cp-head__meta" };
const _hoisted_4 = { class: "cp-chip" };
const _hoisted_5 = { class: "cp-chip" };
const _hoisted_6 = { class: "cp-chip" };
const _hoisted_7 = { class: "cp-chip" };
const _hoisted_8 = { class: "cp-grid" };
const _hoisted_9 = { class: "cp-panel" };
const _hoisted_10 = { class: "cp-panel__head" };
const _hoisted_11 = { class: "cp-panel" };
const _hoisted_12 = { class: "cp-panel__head" };
const _hoisted_13 = { class: "cp-x6" };
const _hoisted_14 = {
  key: 1,
  class: "cp-empty"
};
const _hoisted_15 = { class: "cp-panel__foot" };
const _hoisted_16 = { class: "cp-note" };
const _hoisted_17 = { class: "cp-panel" };
const _hoisted_18 = { class: "cp-panel__head" };
const _hoisted_19 = { class: "cp-host" };
const _hoisted_20 = {
  key: 1,
  class: "cp-empty"
};
const _hoisted_21 = { class: "cp-panel" };
const _hoisted_22 = { class: "cp-panel__head" };
const _hoisted_23 = { class: "cp-host" };
const _hoisted_24 = {
  key: 1,
  class: "cp-empty"
};
const _hoisted_25 = { class: "cp-foot" };
const _hoisted_26 = {
  key: 0,
  class: "cp-foot__err"
};

const _sfc_main = {
  __name: 'Page',
  setup(__props) {

const echarts = window.__HC_ECHART__ || window.echarts;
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


const chartEl = ref(null);
const x6Ref = ref(null);
const graphNote = ref('');
const errs = ref([]);
const st = reactive({ chart: '待验', x6: '待验', gantt: '待验', cal: '待验' });

const LcX6Designer = shallowRef(window.LcX6Designer || null);
const LcGantt = shallowRef(window.LcGantt || null);
const LcCalendar = shallowRef(window.LcCalendar || null);

const nodeTypes = [
  { type: 'start', label: '计划下达', color: '#409eff' },
  { type: 'learn', label: '课程学习', color: '#67c23a' },
  { type: 'check', label: '学时校验', color: '#e6a23c' },
  { type: 'archive', label: '档案归档', color: '#909399' }
];

onErrorCaptured((error) => {
  errs.value = errs.value.concat(String(error && error.message ? error.message : error).slice(0, 120));
  return false
});

function readGraph() {
  const api = x6Ref.value;
  const json = api && api.getGraphJson ? api.getGraphJson() : null;
  graphNote.value = json ? `节点 ${json.cells.filter(c => c.shape).length} / 连线 ${json.cells.filter(c => !c.shape).length}` : '未取到图 JSON';
}

function fitCanvas() {
  const api = x6Ref.value;
  if (api && api.fitCanvas) api.fitCanvas();
}

onMounted(async () => {
  await nextTick();
  try {
    if (chartEl.value) {
      const chart = echarts.init(chartEl.value);
      chart.setOption({
        grid: { left: 36, right: 16, top: 24, bottom: 28 },
        xAxis: { type: 'category', data: ['09', '10', '11', '12'] },
        yAxis: { type: 'value' },
        series: [{ type: 'line', smooth: true, areaStyle: {}, data: [57.2, 51.9, 77.1, 68.4] }]
      });
      st.chart = chart && typeof chart.getOption === 'function' ? 'OK' : 'FAIL';
    } else {
      st.chart = 'FAIL';
    }
  } catch (e) {
    st.chart = 'FAIL';
    errs.value = errs.value.concat('echarts: ' + String(e && e.message).slice(0, 100));
  }
  st.x6 = LcX6Designer.value ? 'OK' : 'MISS';
  st.gantt = LcGantt.value ? 'OK' : 'MISS';
  st.cal = LcCalendar.value ? 'OK' : 'MISS';
});

return (_ctx, _cache) => {
  const _component_el_button = resolveComponent("el-button");

  return (openBlock(), createElementBlock("div", _hoisted_1, [
    createElementVNode("header", _hoisted_2, [
      _cache[0] || (_cache[0] = createElementVNode("h1", { class: "cp-head__title" }, "平台前端能力探针（cap-probe）", -1)),
      _cache[1] || (_cache[1] = createElementVNode("p", { class: "cp-head__sub" }, " 不挂菜单的临时探针页：验证宿主已注入的 4 项能力能否在真实 SFC 里挂载并渲染， 用完即下架；结论写进《平台前端能力清单》。 ", -1)),
      createElementVNode("div", _hoisted_3, [
        createElementVNode("span", _hoisted_4, "ECharts " + toDisplayString(st.chart), 1),
        createElementVNode("span", _hoisted_5, "LcX6Designer " + toDisplayString(st.x6), 1),
        createElementVNode("span", _hoisted_6, "LcGantt " + toDisplayString(st.gantt), 1),
        createElementVNode("span", _hoisted_7, "LcCalendar " + toDisplayString(st.cal), 1)
      ])
    ]),
    createElementVNode("section", _hoisted_8, [
      createElementVNode("div", _hoisted_9, [
        createElementVNode("div", _hoisted_10, [
          _cache[2] || (_cache[2] = createElementVNode("span", { class: "cp-panel__name" }, "1 · ECharts 折线（代理库 import）", -1)),
          createElementVNode("span", {
            class: normalizeClass(["cp-panel__tag", 'is-' + st.chart])
          }, toDisplayString(st.chart), 3)
        ]),
        createElementVNode("div", {
          ref_key: "chartEl",
          ref: chartEl,
          class: "cp-chart"
        }, null, 512)
      ]),
      createElementVNode("div", _hoisted_11, [
        createElementVNode("div", _hoisted_12, [
          _cache[3] || (_cache[3] = createElementVNode("span", { class: "cp-panel__name" }, "2 · LcX6Designer（宿主 X6 设计器）", -1)),
          createElementVNode("span", {
            class: normalizeClass(["cp-panel__tag", 'is-' + st.x6])
          }, toDisplayString(st.x6), 3)
        ]),
        createElementVNode("div", _hoisted_13, [
          (LcX6Designer.value)
            ? (openBlock(), createBlock(resolveDynamicComponent(LcX6Designer.value), {
                key: 0,
                ref_key: "x6Ref",
                ref: x6Ref,
                "node-types": nodeTypes,
                title: "流程画布：拖左侧节点到画布，连线、撤销、缩放",
                height: "360px",
                "show-save": false
              }, null, 512))
            : (openBlock(), createElementBlock("div", _hoisted_14, "宿主未注入 LcX6Designer"))
        ]),
        createElementVNode("div", _hoisted_15, [
          createVNode(_component_el_button, {
            size: "small",
            onClick: readGraph
          }, {
            default: withCtx(() => [...(_cache[4] || (_cache[4] = [
              createTextVNode("读取图 JSON", -1)
            ]))]),
            _: 1
          }),
          createVNode(_component_el_button, {
            size: "small",
            onClick: fitCanvas
          }, {
            default: withCtx(() => [...(_cache[5] || (_cache[5] = [
              createTextVNode("画布适应", -1)
            ]))]),
            _: 1
          }),
          createElementVNode("span", _hoisted_16, toDisplayString(graphNote.value || '点「读取图 JSON」看节点/连线数'), 1)
        ])
      ]),
      createElementVNode("div", _hoisted_17, [
        createElementVNode("div", _hoisted_18, [
          _cache[6] || (_cache[6] = createElementVNode("span", { class: "cp-panel__name" }, "3 · LcGantt（宿主甘特图，空表挂载）", -1)),
          createElementVNode("span", {
            class: normalizeClass(["cp-panel__tag", 'is-' + st.gantt])
          }, toDisplayString(st.gantt), 3)
        ]),
        createElementVNode("div", _hoisted_19, [
          (LcGantt.value)
            ? (openBlock(), createBlock(resolveDynamicComponent(LcGantt.value), {
                key: 0,
                height: "280px",
                "show-search": false
              }))
            : (openBlock(), createElementBlock("div", _hoisted_20, "宿主未注入 LcGantt"))
        ])
      ]),
      createElementVNode("div", _hoisted_21, [
        createElementVNode("div", _hoisted_22, [
          _cache[7] || (_cache[7] = createElementVNode("span", { class: "cp-panel__name" }, "4 · LcCalendar（宿主日历，空表挂载）", -1)),
          createElementVNode("span", {
            class: normalizeClass(["cp-panel__tag", 'is-' + st.cal])
          }, toDisplayString(st.cal), 3)
        ]),
        createElementVNode("div", _hoisted_23, [
          (LcCalendar.value)
            ? (openBlock(), createBlock(resolveDynamicComponent(LcCalendar.value), {
                key: 0,
                height: "280px"
              }))
            : (openBlock(), createElementBlock("div", _hoisted_24, "宿主未注入 LcCalendar"))
        ])
      ])
    ]),
    createElementVNode("footer", _hoisted_25, [
      _cache[8] || (_cache[8] = createElementVNode("span", null, "探针只验证「能不能挂载/渲染」；业务用法见《平台前端能力清单》§一~§五。", -1)),
      (errs.value.length)
        ? (openBlock(), createElementBlock("span", _hoisted_26, toDisplayString(errs.value.join(' ｜ ')), 1))
        : createCommentVNode("", true)
    ])
  ]))
}
}

};
const Page = /*#__PURE__*/_export_sfc(_sfc_main, [['__scopeId',"data-v-34a50dbe"]]);

export { Page, Page as default };
