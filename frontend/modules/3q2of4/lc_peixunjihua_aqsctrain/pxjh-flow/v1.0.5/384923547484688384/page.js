const { shallowRef, ref, reactive, computed, onMounted, onBeforeUnmount, resolveComponent, openBlock, createElementBlock, createElementVNode, toDisplayString, createCommentVNode, normalizeClass, createVNode, withCtx, Fragment, renderList, createBlock, withKeys, createTextVNode, withModifiers, resolveDynamicComponent  } = window.__HC_VUE__ || {};

const _export_sfc = (sfc, props) => {
  const target = sfc.__vccOpts || sfc;
  for (const [key, val] of props) {
    target[key] = val;
  }
  return target;
};

const _hoisted_1 = {
  class: "pf-desk",
  "data-page-archetype": "A15"
};
const _hoisted_2 = { class: "pf-head" };
const _hoisted_3 = { class: "pf-head__intro" };
const _hoisted_4 = { class: "pf-head__meta" };
const _hoisted_5 = { class: "pf-chip" };
const _hoisted_6 = {
  key: 0,
  class: "pf-chip"
};
const _hoisted_7 = { class: "pf-head__ops" };
const _hoisted_8 = { class: "pf-body" };
const _hoisted_9 = { class: "pf-plans" };
const _hoisted_10 = { class: "pf-plans__head" };
const _hoisted_11 = { class: "pf-plans__title" };
const _hoisted_12 = { class: "pf-plans__body" };
const _hoisted_13 = {
  key: 0,
  class: "pf-skeleton"
};
const _hoisted_14 = {
  key: 1,
  class: "pf-error"
};
const _hoisted_15 = {
  key: 2,
  class: "pf-empty"
};
const _hoisted_16 = {
  key: 3,
  class: "pf-plan"
};
const _hoisted_17 = ["onClick", "onKeydown"];
const _hoisted_18 = { class: "pf-plan__top" };
const _hoisted_19 = ["title"];
const _hoisted_20 = { class: "pf-plan__code" };
const _hoisted_21 = { class: "pf-plan__row" };
const _hoisted_22 = { class: "pf-plan__date" };
const _hoisted_23 = { class: "pf-plans__foot" };
const _hoisted_24 = {
  key: 0,
  class: "pf-empty pf-empty--canvas"
};
const _hoisted_25 = {
  key: 0,
  class: "pf-lock"
};
const _hoisted_26 = {
  key: 2,
  class: "pf-empty pf-empty--canvas"
};
const _hoisted_27 = { class: "pf-foot" };
const _hoisted_28 = { class: "pf-foot__stat" };
const _hoisted_29 = { class: "pf-foot__stat" };
const _hoisted_30 = {
  key: 0,
  class: "pf-foot__pick"
};
const _hoisted_31 = { class: "pf-dlg" };
const _hoisted_32 = { class: "pf-dlg__meta" };
const _hoisted_33 = { class: "pf-dlg__title" };
const TABLE = 'lc_peixunjihua_aqsctrain';
const size = 10;

const _sfc_main = {
  __name: 'Page',
  setup(__props) {

const ElMessage = new Proxy(function(){}, { apply(_t,_this,args){ const fn=(window.ElementPlus||{})["ElMessage"]; if(typeof fn==='function') return fn(...args); console.error('[lowcode] window.ElementPlus.ElMessage 未注入'); }, get(_t,prop){ const api=(window.ElementPlus||{})["ElMessage"]; const v=api&&api[prop]; return typeof v==='function'?v.bind(api):v; } });
const ElMessageBox = new Proxy(function(){}, { apply(_t,_this,args){ const fn=(window.ElementPlus||{})["ElMessageBox"]; if(typeof fn==='function') return fn(...args); console.error('[lowcode] window.ElementPlus.ElMessageBox 未注入'); }, get(_t,prop){ const api=(window.ElementPlus||{})["ElMessageBox"]; const v=api&&api[prop]; return typeof v==='function'?v.bind(api):v; } });
const { Refresh  } = window.ElementPlusIconsVue || {};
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


const SVC = { plans: '/api/lc/data-service/pxgl_flow_plans' };

const LcX6Designer = shallowRef(window.LcX6Designer || null);
const designer = ref(null);

const plans = ref([]);
const total = ref(0);
const page = ref(1);
const keyword = ref('');
const status = ref('');
const selected = ref(null);
const canvasKey = ref(0);
const dirty = ref(false);
const saving = ref(false);
const nodes = ref(0);
const edges = ref(0);
const saveTime = ref('');
const picked = ref(null);
const valid = reactive({ ok: true, msg: '校验：选计划后可编辑流程' });
const load = reactive({ plans: false });
const err = reactive({ plans: '' });
const dlg = reactive({ visible: false, path: '', id: null, mode: 'view', key: 0 });
const statusOptions = ref([
  { value: '草稿', label: '草稿', count: 0 },
  { value: '待审批', label: '待审批', count: 0 },
  { value: '已下达', label: '已下达', count: 0 },
  { value: '已关闭', label: '已关闭', count: 0 }
]);

const nodeTypes = [
  { type: 'start', label: '计划下达', color: '#409eff', width: 150, height: 48 },
  { type: 'learn', label: '课程学习', color: '#67c23a', width: 150, height: 48 },
  { type: 'check', label: '学时校验', color: '#D98A1F', width: 150, height: 48 },
  { type: 'branch', label: '条件分支', color: '#8e44ad', width: 130, height: 64 },
  { type: 'archive', label: '档案归档', color: '#909399', width: 150, height: 48 }
];

const readonly = computed(() => !!selected.value && ['已下达', '已关闭'].includes(selected.value.planStatus));
let planSeq = 0;

function statusTone(value) {
  if (value === '草稿') return 'draft'
  if (value === '待审批') return 'audit'
  if (value === '已下达') return 'issued'
  if (value === '已关闭') return 'closed'
  return 'draft'
}

function callService(url, body) {
  return request({ url, method: 'post', data: body || {} }).then((res) => {
    const payload = res && res.data !== undefined ? res.data : res;
    if (payload && Array.isArray(payload.rows)) return payload
    if (Array.isArray(payload)) return { rows: payload, total: payload.length }
    return { rows: [], total: 0 }
  })
}

function loadPlans() {
  const seq = ++planSeq;
  load.plans = true;
  err.plans = '';
  return callService(SVC.plans, { keyword: keyword.value || '', plan_status: status.value || '', page: page.value, perPage: size })
    .then((res) => {
      if (seq !== planSeq) return
      plans.value = res.rows || [];
      total.value = Number(res.total || plans.value.length);
      if (!plans.value.length) {
        selected.value = null;
      } else if (!selected.value || !plans.value.some((p) => String(p.id) === String(selected.value.id))) {
        pickPlan(plans.value[0]);
      }
      if (statusOptions.value.every((s) => !s.count) && plans.value.length) {
        statusOptions.value = statusOptions.value.map((s) => ({
          ...s,
          count: plans.value.filter((p) => p.planStatus === s.value).length
        }));
      }
    })
    .catch((e) => {
      if (seq !== planSeq) return
      err.plans = '计划加载失败：' + (e && e.message ? e.message : '未知错误');
    })
    .finally(() => {
      if (seq === planSeq) load.plans = false;
    })
}

function pickPlan(plan) {
  if (selected.value && String(selected.value.id) === String(plan.id)) return
  const go = () => {
    selected.value = plan;
    dirty.value = false;
    picked.value = null;
    nodes.value = 0;
    edges.value = 0;
    saveTime.value = '';
    valid.ok = true;
    valid.msg = readonly.value ? '只读：已下达/已关闭计划的流程不可改' : '校验：等待保存';
    canvasKey.value += 1;
  };
  if (dirty.value) {
    ElMessageBox.confirm('当前流程有未保存改动，切换计划会丢弃这些改动，继续？', '未保存改动', {
      type: 'warning', confirmButtonText: '丢弃并切换', cancelButtonText: '留在本计划'
    }).then(go).catch(() => {});
    return
  }
  go();
}

function onPage(value) {
  page.value = value;
  loadPlans();
}

function reloadPlans() {
  page.value = 1;
  loadPlans();
}

function refreshAll() {
  reloadPlans();
  if (selected.value) canvasKey.value += 1;
}

function onCanvasChange() {
  dirty.value = true;
  readStat();
}

function onNodeClick(data) {
  picked.value = data || null;
}

function readStat() {
  const api = designer.value;
  const json = api && api.getGraphJson ? api.getGraphJson() : null;
  const cells = (json && json.cells) || [];
  nodes.value = cells.filter((c) => c.shape && c.shape !== 'edge').length;
  edges.value = cells.filter((c) => c.shape === 'edge' || (!c.shape && c.source)).length;
  return cells
}

function validate(cells) {
  const shapeCells = (cells || []).filter((c) => c.shape && c.shape !== 'edge');
  const edgeCells = (cells || []).filter((c) => c.shape === 'edge' || (!c.shape && c.source));
  const types = shapeCells.map((c) => (c.data && c.data.nodeType) || '');
  if (shapeCells.length < 2) return { ok: false, msg: '校验失败：至少要有 2 个节点' }
  if (!types.includes('start')) return { ok: false, msg: '校验失败：缺「计划下达」开始节点' }
  if (!types.includes('archive')) return { ok: false, msg: '校验失败：缺「档案归档」结束节点' }
  const loop = edgeCells.some((e) => e.source && e.target && String(e.source.cell) === String(e.target.cell));
  if (loop) return { ok: false, msg: '校验失败：存在自环连线' }
  return { ok: true, msg: `校验通过：${shapeCells.length} 节点 / ${edgeCells.length} 连线` }
}

function readPlanRow(id) {
  return request({ url: `/lowCode/data/${TABLE}/${id}`, method: 'get' }).then((res) => {
    if (res && res.code !== undefined && Number(res.code) !== 200) throw new Error(res.msg || '读取计划失败')
    return (res && res.data !== undefined ? res.data : res) || {}
  })
}

function writeFlow(id, graph) {
  return readPlanRow(id)
    .then((row) => request({
      url: `/lowCode/data/${TABLE}/${id}`,
      method: 'put',
      data: Object.assign({}, row, { flow_graph_json: JSON.stringify(graph) })
    }))
    .then((res) => {
      if (res && res.code !== undefined && Number(res.code) !== 200) throw new Error(res.msg || '写库失败')
      return readPlanRow(id)
    })
    .then((row) => {
      if (!row.flow_graph_json) throw new Error('保存校验失败：回读无流程图')
      return row
    })
}

function stamp() {
  const now = new Date();
  const pad = (n) => (n < 10 ? '0' + n : '' + n);
  return `${now.getFullYear()}-${pad(now.getMonth() + 1)}-${pad(now.getDate())} ${pad(now.getHours())}:${pad(now.getMinutes())}`
}

function saveFlow() {
  if (readonly.value || !selected.value) return
  const cells = readStat();
  const check = validate(cells);
  valid.ok = check.ok;
  valid.msg = check.msg;
  if (!check.ok) return
  ElMessageBox.confirm(`保存后立即生效：${check.msg}，写入计划「${selected.value.planName}」的 flow_graph_json。`, '保存流程', {
    confirmButtonText: '保存', cancelButtonText: '取消', type: 'info'
  }).then(async () => {
    saving.value = true;
    try {
      const graph = designer.value && designer.value.getGraphJson ? designer.value.getGraphJson() : { cells };
      await writeFlow(selected.value.id, graph);
      saveTime.value = stamp();
      dirty.value = false;
      ElMessage.success('流程已保存');
      const target = plans.value.find((p) => String(p.id) === String(selected.value.id));
      if (target) target.hasFlow = 1;
    } catch (e) {
      valid.ok = false;
      valid.msg = '保存失败：' + (e && e.message ? e.message : '未知错误');
      ElMessage.error(valid.msg);
    } finally {
      saving.value = false;
    }
  }).catch(() => {});
}

function templateGraph() {
  const port = {
    top: { position: 'top', attrs: { circle: { r: 4, magnet: true, stroke: '#409eff', strokeWidth: 1, fill: '#fff' } } },
    right: { position: 'right', attrs: { circle: { r: 4, magnet: true, stroke: '#409eff', strokeWidth: 1, fill: '#fff' } } },
    bottom: { position: 'bottom', attrs: { circle: { r: 4, magnet: true, stroke: '#409eff', strokeWidth: 1, fill: '#fff' } } },
    left: { position: 'left', attrs: { circle: { r: 4, magnet: true, stroke: '#409eff', strokeWidth: 1, fill: '#fff' } } }
  };
  const ports = { groups: port, items: [{ group: 'top' }, { group: 'right' }, { group: 'bottom' }, { group: 'left' }] };
  const node = (id, x, y, label, type, color) => ({
    id, shape: 'rect', x, y, width: 150, height: 48, label,
    attrs: { body: { fill: '#f0f5ff', stroke: color, strokeWidth: 1, rx: 8, ry: 8 }, label: { fill: '#303133', fontSize: 13 } },
    ports, data: { nodeType: type }
  });
  const edge = (id, source, target) => ({
    id, shape: 'edge',
    source: { cell: source, port: 'bottom' }, target: { cell: target, port: 'top' },
    attrs: { line: { stroke: '#409eff', strokeWidth: 2, targetMarker: { name: 'block', width: 10, height: 7 } } }
  });
  return {
    cells: [
      node('n1', 80, 40, '计划下达', 'start', '#409eff'),
      node('n2', 80, 160, '课程学习', 'learn', '#67c23a'),
      node('n3', 80, 280, '学时校验', 'check', '#D98A1F'),
      node('n4', 80, 400, '档案归档', 'archive', '#909399'),
      edge('e1', 'n1', 'n2'), edge('e2', 'n2', 'n3'), edge('e3', 'n3', 'n4')
    ]
  }
}

function applyTemplate() {
  if (!selected.value || readonly.value) return
  ElMessageBox.confirm('套用标准模板会覆盖当前画布并**立即保存**（组件只提供读取图 JSON，没有回填 API）：计划下达 → 课程学习 → 学时校验 → 档案归档。继续？', '套用标准模板', {
    confirmButtonText: '套用并保存', cancelButtonText: '取消', type: 'warning'
  }).then(async () => {
    saving.value = true;
    try {
      const graph = templateGraph();
      await writeFlow(selected.value.id, graph);
      const target = plans.value.find((p) => String(p.id) === String(selected.value.id));
      if (target) target.hasFlow = 1;
      canvasKey.value += 1;
      dirty.value = false;
      saveTime.value = stamp();
      valid.ok = true;
      valid.msg = '已套用标准模板并保存（4 节点 / 3 连线）';
      ElMessage.success('已套用标准模板');
    } catch (e) {
      valid.ok = false;
      valid.msg = '套用失败：' + (e && e.message ? e.message : '未知错误');
    } finally {
      saving.value = false;
    }
  }).catch(() => {});
}

function openPlanForm() {
  if (!selected.value) return
  dlg.path = 'form';
  dlg.id = selected.value.id;
  dlg.mode = 'view';
  dlg.key += 1;
  dlg.visible = true;
}

let statTimer = null;
onMounted(() => {
  loadPlans();
  statTimer = setInterval(readStat, 1500);
});
onBeforeUnmount(() => {
  if (statTimer) clearInterval(statTimer);
});

return (_ctx, _cache) => {
  const _component_el_option = resolveComponent("el-option");
  const _component_el_select = resolveComponent("el-select");
  const _component_el_input = resolveComponent("el-input");
  const _component_el_button = resolveComponent("el-button");
  const _component_el_pagination = resolveComponent("el-pagination");
  const _component_dynamic_renderer = resolveComponent("dynamic-renderer");
  const _component_el_dialog = resolveComponent("el-dialog");

  return (openBlock(), createElementBlock("div", _hoisted_1, [
    createElementVNode("header", _hoisted_2, [
      createElementVNode("div", _hoisted_3, [
        _cache[4] || (_cache[4] = createElementVNode("h1", { class: "pf-head__title" }, "培训流程设计", -1)),
        _cache[5] || (_cache[5] = createElementVNode("p", { class: "pf-head__sub" }, " 按培训计划编排执行流程：左侧计划卡选定计划，右侧从节点面板拖入「计划下达／课程学习／学时校验／条件分支／档案归档」， 拉端口连线成流程，校验通过后保存回写计划；已下达与已关闭的计划只读。 ", -1)),
        createElementVNode("div", _hoisted_4, [
          createElementVNode("span", _hoisted_5, toDisplayString(selected.value ? selected.value.planName : '未选计划'), 1),
          (selected.value)
            ? (openBlock(), createElementBlock("span", _hoisted_6, toDisplayString(selected.value.planCode) + " · " + toDisplayString(selected.value.plantName), 1))
            : createCommentVNode("", true),
          (selected.value)
            ? (openBlock(), createElementBlock("span", {
                key: 1,
                class: normalizeClass(["pf-chip", 'is-' + statusTone(selected.value.planStatus)])
              }, toDisplayString(selected.value.planStatus), 3))
            : createCommentVNode("", true),
          createElementVNode("span", {
            class: normalizeClass(["pf-chip", { 'is-warn': dirty.value }])
          }, toDisplayString(dirty.value ? '有未保存改动' : '已同步'), 3)
        ])
      ]),
      createElementVNode("div", _hoisted_7, [
        createVNode(_component_el_select, {
          modelValue: status.value,
          "onUpdate:modelValue": _cache[0] || (_cache[0] = $event => ((status).value = $event)),
          size: "small",
          class: "pf-field",
          placeholder: "全部状态",
          onChange: reloadPlans
        }, {
          default: withCtx(() => [
            createVNode(_component_el_option, {
              label: "全部状态",
              value: ""
            }),
            (openBlock(true), createElementBlock(Fragment, null, renderList(statusOptions.value, (s) => {
              return (openBlock(), createBlock(_component_el_option, {
                key: s.value,
                label: `${s.label}（${s.count}）`,
                value: s.value
              }, null, 8, ["label", "value"]))
            }), 128))
          ]),
          _: 1
        }, 8, ["modelValue"]),
        createVNode(_component_el_input, {
          modelValue: keyword.value,
          "onUpdate:modelValue": _cache[1] || (_cache[1] = $event => ((keyword).value = $event)),
          size: "small",
          class: "pf-field pf-field--kw",
          placeholder: "计划名称/编号",
          clearable: "",
          onKeyup: withKeys(reloadPlans, ["enter"]),
          onClear: reloadPlans
        }, null, 8, ["modelValue"]),
        createVNode(_component_el_button, {
          size: "small",
          disabled: !selected.value || readonly.value,
          onClick: applyTemplate
        }, {
          default: withCtx(() => [...(_cache[6] || (_cache[6] = [
            createTextVNode("套用标准模板", -1)
          ]))]),
          _: 1
        }, 8, ["disabled"]),
        createVNode(_component_el_button, {
          size: "small",
          disabled: !selected.value,
          onClick: openPlanForm
        }, {
          default: withCtx(() => [...(_cache[7] || (_cache[7] = [
            createTextVNode("查看计划", -1)
          ]))]),
          _: 1
        }, 8, ["disabled"]),
        createVNode(_component_el_button, {
          size: "small",
          disabled: !selected.value || readonly.value,
          loading: saving.value,
          type: "primary",
          onClick: saveFlow
        }, {
          default: withCtx(() => [...(_cache[8] || (_cache[8] = [
            createTextVNode("保存流程", -1)
          ]))]),
          _: 1
        }, 8, ["disabled", "loading"]),
        createVNode(_component_el_button, {
          size: "small",
          onClick: refreshAll
        }, {
          default: withCtx(() => [...(_cache[9] || (_cache[9] = [
            createTextVNode("刷新", -1)
          ]))]),
          _: 1
        })
      ])
    ]),
    createElementVNode("section", _hoisted_8, [
      createElementVNode("aside", _hoisted_9, [
        createElementVNode("div", _hoisted_10, [
          createElementVNode("span", _hoisted_11, "计划（" + toDisplayString(total.value) + "）", 1),
          createElementVNode("span", { class: "pf-plans__hint" }, "每页 " + toDisplayString(size) + " 条")
        ]),
        createElementVNode("div", _hoisted_12, [
          (load.plans)
            ? (openBlock(), createElementBlock("div", _hoisted_13, [
                (openBlock(), createElementBlock(Fragment, null, renderList(5, (i) => {
                  return createElementVNode("span", {
                    key: 'sk' + i,
                    class: "pf-skeleton__row"
                  })
                }), 64))
              ]))
            : (err.plans)
              ? (openBlock(), createElementBlock("div", _hoisted_14, [
                  createElementVNode("span", null, toDisplayString(err.plans), 1),
                  createVNode(_component_el_button, {
                    link: "",
                    type: "primary",
                    onClick: reloadPlans
                  }, {
                    default: withCtx(() => [...(_cache[10] || (_cache[10] = [
                      createTextVNode("重试", -1)
                    ]))]),
                    _: 1
                  })
                ]))
              : (!plans.value.length)
                ? (openBlock(), createElementBlock("div", _hoisted_15, [...(_cache[11] || (_cache[11] = [
                    createElementVNode("span", { class: "pf-empty__main" }, "该状态下没有计划", -1),
                    createElementVNode("span", { class: "pf-empty__sub" }, "换状态或清空搜索再试", -1)
                  ]))]))
                : (openBlock(), createElementBlock("div", _hoisted_16, [
                    (openBlock(true), createElementBlock(Fragment, null, renderList(plans.value, (p) => {
                      return (openBlock(), createElementBlock("div", {
                        key: p.id,
                        class: normalizeClass(["pf-plan__card", { 'is-on': selected.value && selected.value.id === p.id }]),
                        role: "button",
                        tabindex: "0",
                        onClick: $event => (pickPlan(p)),
                        onKeydown: [
                          withKeys(withModifiers($event => (pickPlan(p)), ["prevent"]), ["enter"]),
                          withKeys(withModifiers($event => (pickPlan(p)), ["prevent"]), ["space"])
                        ]
                      }, [
                        createElementVNode("div", _hoisted_18, [
                          createElementVNode("span", {
                            class: "pf-plan__name",
                            title: p.planName
                          }, toDisplayString(p.planName), 9, _hoisted_19),
                          createElementVNode("span", {
                            class: normalizeClass(["pf-tag", 'is-' + statusTone(p.planStatus)])
                          }, toDisplayString(p.planStatus), 3)
                        ]),
                        createElementVNode("div", _hoisted_20, toDisplayString(p.planCode), 1),
                        createElementVNode("div", _hoisted_21, [
                          createElementVNode("span", null, toDisplayString(p.plantName || '厂区待定'), 1),
                          createElementVNode("span", {
                            class: normalizeClass(["pf-plan__flow", { 'is-done': Number(p.hasFlow) === 1 }])
                          }, toDisplayString(Number(p.hasFlow) === 1 ? '已配置' : '未配置'), 3)
                        ]),
                        createElementVNode("div", _hoisted_22, toDisplayString(p.startDate || '—') + " ~ " + toDisplayString(p.endDate || '—'), 1)
                      ], 42, _hoisted_17))
                    }), 128))
                  ]))
        ]),
        createElementVNode("div", _hoisted_23, [
          createVNode(_component_el_pagination, {
            small: "",
            layout: "prev, pager, next",
            "page-size": size,
            total: total.value,
            "current-page": page.value,
            onCurrentChange: onPage
          }, null, 8, ["total", "current-page"])
        ])
      ]),
      createElementVNode("div", {
        class: "pf-canvas",
        onMouseup: readStat,
        onClick: readStat
      }, [
        (!selected.value)
          ? (openBlock(), createElementBlock("div", _hoisted_24, [...(_cache[12] || (_cache[12] = [
              createElementVNode("span", { class: "pf-empty__main" }, "先在左侧选一份计划", -1),
              createElementVNode("span", { class: "pf-empty__sub" }, "计划选定后即可拖入节点编排流程", -1)
            ]))]))
          : (openBlock(), createElementBlock(Fragment, { key: 1 }, [
              (readonly.value)
                ? (openBlock(), createElementBlock("div", _hoisted_25, [
                    _cache[13] || (_cache[13] = createElementVNode("span", { class: "pf-lock__icon" }, "!", -1)),
                    createElementVNode("span", null, "「" + toDisplayString(selected.value.planStatus) + "」计划的流程不可改；如需调整，请复制为新计划后再设计。", 1)
                  ]))
                : createCommentVNode("", true),
              (LcX6Designer.value)
                ? (openBlock(), createBlock(resolveDynamicComponent(LcX6Designer.value), {
                    key: canvasKey.value,
                    ref_key: "designer",
                    ref: designer,
                    "node-types": nodeTypes,
                    "table-name": TABLE,
                    id: selected.value.id,
                    "graph-field": "flow_graph_json",
                    title: '流程画布：' + selected.value.planName,
                    height: "calc(100vh - 300px)",
                    mode: readonly.value ? 'view' : 'edit',
                    readonly: readonly.value,
                    "show-save": false,
                    minimap: true,
                    "extra-data": { title: selected.value.planName },
                    onChange: onCanvasChange,
                    onNodeClick: onNodeClick
                  }, null, 40, ["id", "title", "mode", "readonly", "extra-data"]))
                : (openBlock(), createElementBlock("div", _hoisted_26, [...(_cache[14] || (_cache[14] = [
                    createElementVNode("span", { class: "pf-empty__main" }, "宿主未注入 LcX6Designer", -1),
                    createElementVNode("span", { class: "pf-empty__sub" }, "请确认平台版本；兜底可参考 designer-kit 用 @antv/x6 手写", -1)
                  ]))]))
            ], 64))
      ], 32)
    ]),
    createElementVNode("footer", _hoisted_27, [
      createElementVNode("span", _hoisted_28, toDisplayString(nodes.value) + " 节点 / " + toDisplayString(edges.value) + " 连线", 1),
      createElementVNode("span", _hoisted_29, "上次保存：" + toDisplayString(saveTime.value || '—'), 1),
      createElementVNode("span", {
        class: normalizeClass(["pf-foot__msg", { 'is-bad': !valid.ok }])
      }, toDisplayString(valid.msg), 3),
      (picked.value)
        ? (openBlock(), createElementBlock("span", _hoisted_30, "选中：" + toDisplayString(picked.value.label || picked.value.nodeType || '节点'), 1))
        : createCommentVNode("", true)
    ]),
    createVNode(_component_el_dialog, {
      modelValue: dlg.visible,
      "onUpdate:modelValue": _cache[3] || (_cache[3] = $event => ((dlg.visible) = $event)),
      title: "计划详情（只读）",
      width: "700px",
      "destroy-on-close": true
    }, {
      footer: withCtx(() => [
        createVNode(_component_el_button, {
          size: "small",
          onClick: _cache[2] || (_cache[2] = $event => (dlg.visible = false))
        }, {
          default: withCtx(() => [...(_cache[16] || (_cache[16] = [
            createTextVNode("关闭", -1)
          ]))]),
          _: 1
        })
      ]),
      default: withCtx(() => [
        createElementVNode("div", _hoisted_31, [
          createElementVNode("div", _hoisted_32, [
            createElementVNode("span", _hoisted_33, toDisplayString(selected.value ? selected.value.planName : '计划'), 1),
            _cache[15] || (_cache[15] = createElementVNode("span", { class: "pf-dlg__hint" }, "只读查看：计划编号/状态/厂区/起止日期/计划课程/参训对象，字段维护请回计划列表", -1))
          ]),
          (openBlock(), createBlock(_component_dynamic_renderer, {
            key: dlg.key,
            path: dlg.path,
            id: dlg.id,
            mode: dlg.mode
          }, null, 8, ["path", "id", "mode"]))
        ])
      ]),
      _: 1
    }, 8, ["modelValue"])
  ]))
}
}

};
const Page = /*#__PURE__*/_export_sfc(_sfc_main, [['__scopeId',"data-v-68d09558"]]);

export { Page, Page as default };
