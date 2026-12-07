const { computed, reactive, ref, onMounted, resolveComponent, openBlock, createElementBlock, createElementVNode, createStaticVNode, toDisplayString, createVNode, withCtx, createTextVNode, createBlock, createCommentVNode, Fragment, renderList, normalizeClass, withKeys  } = window.__HC_VUE__ || {};
const { useRoute  } = window.__HC_VUE_ROUTER__ || {};

const _export_sfc = (sfc, props) => {
  const target = sfc.__vccOpts || sfc;
  for (const [key, val] of props) {
    target[key] = val;
  }
  return target;
};

const _hoisted_1 = {
  class: "cx-desk",
  "data-page-archetype": "A3"
};
const _hoisted_2 = { class: "cx-head" };
const _hoisted_3 = { class: "cx-stats" };
const _hoisted_4 = { class: "cx-stat" };
const _hoisted_5 = { class: "cx-stat__value" };
const _hoisted_6 = { class: "cx-stat" };
const _hoisted_7 = { class: "cx-stat__value cx-stat__value--blue" };
const _hoisted_8 = { class: "cx-stat" };
const _hoisted_9 = { class: "cx-stat__value cx-stat__value--green" };
const _hoisted_10 = { class: "cx-stat cx-stat--warn" };
const _hoisted_11 = { class: "cx-stat__value" };
const _hoisted_12 = { class: "cx-stat cx-stat--wide" };
const _hoisted_13 = { class: "cx-stat__value" };
const _hoisted_14 = { class: "cx-head__ops" };
const _hoisted_15 = { class: "cx-updated" };
const _hoisted_16 = { class: "cx-alert__text" };
const _hoisted_17 = { class: "cx-grid" };
const _hoisted_18 = { class: "cx-pane cx-pane--plans" };
const _hoisted_19 = { class: "cx-pane__head" };
const _hoisted_20 = { class: "cx-pane__title" };
const _hoisted_21 = { class: "cx-pane__count" };
const _hoisted_22 = { class: "cx-seg" };
const _hoisted_23 = ["onClick"];
const _hoisted_24 = { class: "cx-seg__num" };
const _hoisted_25 = {
  key: 0,
  class: "cx-skeleton"
};
const _hoisted_26 = {
  key: 1,
  class: "cx-state cx-state--error"
};
const _hoisted_27 = { class: "cx-state__sub" };
const _hoisted_28 = {
  key: 2,
  class: "cx-state"
};
const _hoisted_29 = ["aria-selected", "onClick"];
const _hoisted_30 = { class: "cx-plan__top" };
const _hoisted_31 = ["title"];
const _hoisted_32 = { class: "cx-plan__meta" };
const _hoisted_33 = { class: "cx-plan__nums" };
const _hoisted_34 = { class: "cx-plan__num" };
const _hoisted_35 = { class: "cx-plan__num" };
const _hoisted_36 = { class: "cx-plan__num" };
const _hoisted_37 = { class: "cx-plan__flags" };
const _hoisted_38 = {
  key: 0,
  class: "cx-flag cx-flag--warn"
};
const _hoisted_39 = {
  key: 1,
  class: "cx-flag cx-flag--ok"
};
const _hoisted_40 = {
  key: 2,
  class: "cx-flag cx-flag--danger"
};
const _hoisted_41 = {
  key: 3,
  class: "cx-plan__hint"
};
const _hoisted_42 = { class: "cx-pane__foot" };
const _hoisted_43 = { class: "cx-pane cx-pane--objs" };
const _hoisted_44 = { class: "cx-pane__head cx-objhead" };
const _hoisted_45 = { class: "cx-objhead__main" };
const _hoisted_46 = { class: "cx-objhead__title" };
const _hoisted_47 = ["title"];
const _hoisted_48 = { class: "cx-objhead__meta" };
const _hoisted_49 = { class: "cx-objhead__stats" };
const _hoisted_50 = { class: "cx-chip" };
const _hoisted_51 = { class: "cx-chip" };
const _hoisted_52 = { class: "cx-chip" };
const _hoisted_53 = { class: "cx-chip" };
const _hoisted_54 = { class: "cx-chip cx-chip--off" };
const _hoisted_55 = { class: "cx-objhead__ops" };
const _hoisted_56 = {
  key: 1,
  class: "cx-objhead__idle"
};
const _hoisted_57 = { class: "cx-pane__body cx-objsbody" };
const _hoisted_58 = {
  key: 0,
  class: "cx-state cx-state--idle"
};
const _hoisted_59 = { class: "cx-scope__chev" };
const _hoisted_60 = {
  key: 0,
  class: "cx-scope__body"
};
const _hoisted_61 = { class: "cx-scope__grid" };
const _hoisted_62 = { class: "cx-field" };
const _hoisted_63 = { class: "cx-field" };
const _hoisted_64 = { class: "cx-field cx-field--full" };
const _hoisted_65 = { class: "cx-field" };
const _hoisted_66 = { id: "cx-post-list" };
const _hoisted_67 = ["value"];
const _hoisted_68 = { class: "cx-field" };
const _hoisted_69 = { id: "cx-team-list" };
const _hoisted_70 = ["value"];
const _hoisted_71 = { class: "cx-preview" };
const _hoisted_72 = { class: "cx-preview__cell" };
const _hoisted_73 = { class: "cx-preview__value" };
const _hoisted_74 = { class: "cx-preview__cell" };
const _hoisted_75 = { class: "cx-preview__value cx-preview__value--blue" };
const _hoisted_76 = { class: "cx-preview__cell cx-preview__cell--warn" };
const _hoisted_77 = { class: "cx-preview__value" };
const _hoisted_78 = { class: "cx-preview__actions" };
const _hoisted_79 = {
  key: 0,
  class: "cx-scope__notice cx-scope__notice--info"
};
const _hoisted_80 = {
  key: 1,
  class: "cx-scope__notice"
};
const _hoisted_81 = {
  key: 2,
  class: "cx-scope__msg"
};
const _hoisted_82 = { class: "cx-toolbar" };
const _hoisted_83 = { class: "cx-seg cx-seg--objs" };
const _hoisted_84 = ["onClick"];
const _hoisted_85 = { class: "cx-seg__num" };
const _hoisted_86 = { key: 0 };
const _hoisted_87 = { class: "cx-tablewrap" };
const _hoisted_88 = ["title"];
const _hoisted_89 = { class: "cx-cell" };
const _hoisted_90 = { class: "cx-cell cx-cell--sub" };
const _hoisted_91 = {
  key: 0,
  class: "cx-edit"
};
const _hoisted_92 = { class: "cx-edit__ops" };
const _hoisted_93 = {
  key: 1,
  class: "cx-numcell"
};
const _hoisted_94 = { class: "cx-numcell__value" };
const _hoisted_95 = { class: "cx-state cx-state--inline" };
const _hoisted_96 = { class: "cx-state__title" };
const _hoisted_97 = { class: "cx-state__sub" };
const _hoisted_98 = {
  key: 0,
  class: "cx-mask"
};
const _hoisted_99 = {
  key: 1,
  class: "cx-tableerror"
};
const _hoisted_100 = {
  key: 0,
  class: "cx-pane__foot"
};
const _hoisted_101 = { class: "cx-remove" };
const _hoisted_102 = { class: "cx-remove__list" };
const _hoisted_103 = { class: "cx-remove__batch" };
const _hoisted_104 = { class: "cx-remove__dept" };
const _hoisted_105 = { class: "cx-remove__quick" };
const _hoisted_106 = ["onClick"];
const TABLE = 'lc_canxunduixiang_aqsctrain';
const PLAN_TABLE = 'lc_peixunjihua_aqsctrain';
const planStatCode = 'lc_cxdx_plan_stat';
const planListCode = 'lc_cxdx_plan_list';
const objStatCode = 'lc_cxdx_obj_stat';
const objListCode = 'lc_cxdx_obj_list';
const scopeOptionsCode = 'lc_cxdx_scope_options';
const scopePreviewCode = 'lc_cxdx_scope_preview';
const actUpdateCode = 'lc_cxdx_act_update';
const actRemoveCode = 'lc_cxdx_act_remove';

// 每个服务编码在源码里保留一条可直接检索的请求地址，便于平台门禁解析与核对

const _sfc_main = {
  __name: 'Page',
  setup(__props) {

const ElMessage = new Proxy(function(){}, { apply(_t,_this,args){ const fn=(window.ElementPlus||{})["ElMessage"]; if(typeof fn==='function') return fn(...args); console.error('[lowcode] window.ElementPlus.ElMessage 未注入'); }, get(_t,prop){ const api=(window.ElementPlus||{})["ElMessage"]; const v=api&&api[prop]; return typeof v==='function'?v.bind(api):v; } });
const ElMessageBox = new Proxy(function(){}, { apply(_t,_this,args){ const fn=(window.ElementPlus||{})["ElMessageBox"]; if(typeof fn==='function') return fn(...args); console.error('[lowcode] window.ElementPlus.ElMessageBox 未注入'); }, get(_t,prop){ const api=(window.ElementPlus||{})["ElMessageBox"]; const v=api&&api[prop]; return typeof v==='function'?v.bind(api):v; } });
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


const SERVICE_URLS = {
  lc_cxdx_plan_stat: '/api/lc/data-service/lc_cxdx_plan_stat',
  lc_cxdx_plan_list: '/api/lc/data-service/lc_cxdx_plan_list',
  lc_cxdx_obj_stat: '/api/lc/data-service/lc_cxdx_obj_stat',
  lc_cxdx_obj_list: '/api/lc/data-service/lc_cxdx_obj_list',
  lc_cxdx_scope_options: '/api/lc/data-service/lc_cxdx_scope_options',
  lc_cxdx_scope_preview: '/api/lc/data-service/lc_cxdx_scope_preview',
  lc_cxdx_act_update: '/api/lc/data-service/lc_cxdx_act_update',
  lc_cxdx_act_remove: '/api/lc/data-service/lc_cxdx_act_remove'
};

const PLAN_SEGS = [
  { key: 'all', label: '全部', value: '' },
  { key: 'open', label: '可圈定', value: 'open' },
  { key: 'issued', label: '已下达', value: 'issued' },
  { key: 'closed', label: '已关闭', value: 'closed' }
];
const OBJ_SEGS = [
  { key: 'all', label: '全部', value: '' },
  { key: 'pending', label: '待参训', value: '待参训' },
  { key: 'included', label: '已纳入', value: '已纳入' },
  { key: 'removed', label: '已移出', value: '已移出' }
];
const REASONS = ['岗位调整', '离职', '转岗', '重复录入'];

const route = useRoute();
const appKey = computed(() => {
  const hit = (route.path || '').match(/\/app\/([^/]+)\//);
  if (hit) return hit[1]
  return window.__HC_APP_ID__ || ''
});

const pool = reactive({
  plan_total: 0,
  open_num: 0,
  issued_num: 0,
  closed_num: 0,
  no_obj_num: 0,
  obj_rows: 0,
  person_total: 0,
  batch_num: 0
});

const plans = ref([]);
const planTotal = ref(0);
const planPage = ref(1);
const planPageSize = ref(8);
const planScope = ref('');
const planKeyword = ref('');
const planLoading = ref(false);
const planError = ref('');
const planBody = ref(null);
const activePlanId = ref('');
const activePlan = ref(null);

const objStat = reactive({
  obj_rows: 0,
  person_total: 0,
  batch_num: 0,
  dept_num: 0,
  must_rows: 0,
  pending_rows: 0,
  included_rows: 0,
  removed_rows: 0
});
const objects = ref([]);
const objTotal = ref(0);
const objPage = ref(1);
const objPageSize = ref(10);
const objStatus = ref('');
const objBatch = ref('');
const objKeyword = ref('');
const objLoading = ref(false);
const objError = ref('');
const objSeq = { value: 0 };
const selectedRows = ref([]);

const plantOptions = ref([]);
const deptOptions = ref([]);
const postOptions = ref([]);
const teamOptions = ref([]);
const batchOptions = ref([]);

const scopeOpen = ref(false);
const scopeForm = reactive({ plant: '', batchNo: '', depts: [], post: '', team: '' });
const preview = reactive({ row_num: 0, user_num: 0, skip_num: 0, skip_depts: '' });
const previewing = ref(false);
const generating = ref(false);
const scopeMsg = ref('');

const editId = ref('');
const editValue = ref(0);
const savingId = ref('');

const remove = reactive({ visible: false, loading: false, rows: [], reason: '' });
const form = reactive({ visible: false, title: '', mode: 'view', id: '', path: '' });

const refreshing = ref(false);
const pageError = ref('');
const updatedAt = ref('');

computed(() => !!(planScope.value || planKeyword.value));
const objFilterDirty = computed(() => !!(objStatus.value || objBatch.value || objKeyword.value));
const canGenerate = computed(() =>
  !generating.value && !previewing.value && num(preview.row_num) > 0 && num(preview.user_num) > 0 && scopeForm.depts.length > 0
);
const objEmptyTitle = computed(() => (objFilterDirty.value ? '当前筛选没有参训对象' : '这个计划还没圈人'));
const objEmptySub = computed(() =>
  objFilterDirty.value
    ? '清空状态、批次或关键字后可以看到该计划的全部对象行。'
    : '展开上方「按部门圈定参训对象」，勾选部门预演人数后生成第一批对象行。'
);

function num(value) {
  const n = Number(value);
  return Number.isFinite(n) ? n : 0
}

function pickRows(data) {
  if (!data) return []
  if (Array.isArray(data)) return data
  if (Array.isArray(data.rows)) return data.rows
  return []
}

function callService(code, body) {
  const url = SERVICE_URLS[code] || '/api/lc/data-service/' + code;
  return request({ url, method: 'post', data: body || {} }).then((res) => {
    if (res && res.code !== undefined && Number(res.code) !== 200) {
      throw new Error(res.msg || '服务返回异常')
    }
    return res && res.data !== undefined ? res.data : res
  })
}

function shortDate(text) {
  if (!text) return ''
  return String(text).slice(0, 10)
}

function shortTime(text) {
  if (!text) return '—'
  return String(text).replace('T', ' ').slice(0, 16)
}

function planTone(status) {
  if (status === '草稿') return 'idle'
  if (status === '待审批') return 'wait'
  if (status === '已下达') return 'ok'
  return 'off'
}

function objTone(status) {
  if (status === '待参训') return 'idle'
  if (status === '已纳入') return 'active'
  if (status === '已移出') return 'off'
  return 'idle'
}

function segCount(value) {
  if (!value) return num(pool.plan_total)
  if (value === 'open') return num(pool.open_num)
  if (value === 'issued') return num(pool.issued_num)
  return num(pool.closed_num)
}

function objSegCount(value) {
  if (!value) return num(objStat.obj_rows)
  if (value === '待参训') return num(objStat.pending_rows)
  if (value === '已纳入') return num(objStat.included_rows)
  return num(objStat.removed_rows)
}

function rowClassName({ row }) {
  return row.obj_status === '已移出' ? 'cx-row--off' : ''
}

function rowSelectable(row) {
  return row.obj_status !== '已移出'
}

function stampText() {
  const d = new Date();
  const p = (n) => String(n).padStart(2, '0');
  return `${d.getFullYear()}-${p(d.getMonth() + 1)}-${p(d.getDate())} ${p(d.getHours())}:${p(d.getMinutes())}:${p(d.getSeconds())}`
}

function batchCode() {
  const d = new Date();
  const p = (n) => String(n).padStart(2, '0');
  return `PC-${d.getFullYear()}${p(d.getMonth() + 1)}${p(d.getDate())}${p(d.getHours())}${p(d.getMinutes())}`
}

function loadPool() {
  return callService(planStatCode, {}).then((data) => {
    const row = Array.isArray(data) ? data[0] : data && data.rows ? data.rows[0] : data;
    if (!row) return
    Object.keys(pool).forEach((key) => {
      pool[key] = num(row[key]);
    });
  })
}

function loadPlans(keep) {
  planLoading.value = true;
  planError.value = '';
  const body = { scope: planScope.value, keyword: planKeyword.value, page: planPage.value, perPage: planPageSize.value };
  return callService(planListCode, body)
    .then((data) => {
      const rows = pickRows(data);
      plans.value = rows;
      planTotal.value = num(data && data.total !== undefined ? data.total : rows.length);
      if (activePlanId.value) {
        const hit = rows.find((item) => String(item.id) === String(activePlanId.value));
        if (hit) activePlan.value = hit;
      } else if (rows.length) {
        loadActivePlan(rows[0]);
      }
      return rows
    })
    .catch((err) => {
      planError.value = err.message || '计划池加载失败';
      return []
    })
    .finally(() => {
      planLoading.value = false;
    })
}

function loadObjStat() {
  if (!activePlanId.value) return Promise.resolve()
  return callService(objStatCode, { planId: activePlanId.value })
    .then((data) => {
      const row = Array.isArray(data) ? data[0] : data && data.rows ? data.rows[0] : data;
      if (!row) return
      Object.keys(objStat).forEach((key) => {
        objStat[key] = num(row[key]);
      });
    })
    .catch(() => {})
}

function loadObjects() {
  if (!activePlanId.value) return Promise.resolve()
  const seq = ++objSeq.value;
  objLoading.value = true;
  objError.value = '';
  const body = {
    planId: activePlanId.value,
    status: objStatus.value,
    batch: objBatch.value,
    keyword: objKeyword.value,
    page: objPage.value,
    perPage: objPageSize.value
  };
  return callService(objListCode, body)
    .then((data) => {
      if (seq !== objSeq.value) return
      const rows = pickRows(data);
      objects.value = rows;
      objTotal.value = num(data && data.total !== undefined ? data.total : rows.length);
      selectedRows.value = [];
    })
    .catch((err) => {
      if (seq !== objSeq.value) return
      objError.value = err.message || '对象清单加载失败';
    })
    .finally(() => {
      if (seq === objSeq.value) objLoading.value = false;
    })
}

function loadScopeOptions() {
  if (!activePlanId.value) return Promise.resolve()
  return callService(scopeOptionsCode, { planId: activePlanId.value })
    .then((data) => {
      const rows = pickRows(data);
      plantOptions.value = rows.filter((item) => item.option_type === 'plant');
      deptOptions.value = rows.filter((item) => item.option_type === 'dept');
      postOptions.value = rows.filter((item) => item.option_type === 'post');
      teamOptions.value = rows.filter((item) => item.option_type === 'team');
      batchOptions.value = rows.filter((item) => item.option_type === 'batch');
    })
    .catch(() => {})
}

function loadActivePlan(plan) {
  activePlanId.value = plan.id;
  activePlan.value = plan;
  objStatus.value = '';
  objBatch.value = '';
  objKeyword.value = '';
  objPage.value = 1;
  objects.value = [];
  objTotal.value = 0;
  objError.value = '';
  selectedRows.value = [];
  scopeForm.plant = plan.plan_plant || '';
  scopeForm.batchNo = batchCode();
  scopeForm.depts = [];
  scopeForm.post = '';
  scopeForm.team = '';
  scopeMsg.value = '';
  resetPreview();
  return Promise.all([loadObjStat(), loadObjects(), loadScopeOptions()])
}

function selectPlan(plan) {
  if (String(plan.id) === String(activePlanId.value)) return
  loadActivePlan(plan);
}

function selectFirstPlan() {
  if (!plans.value.length) {
    ElMessage.warning('当前筛选下没有可选计划');
    return
  }
  selectPlan(plans.value[0]);
}

function switchPlanScope(value) {
  if (planScope.value === value) return
  planScope.value = value;
  planPage.value = 1;
  loadPlans();
}

function resetPlanFilter() {
  planScope.value = '';
  planKeyword.value = '';
  planPage.value = 1;
  reloadPlans();
}

function reloadPlans() {
  planPage.value = 1;
  return loadPlans()
}

function onPlanPage(page) {
  planPage.value = page;
  loadPlans();
}

function switchObjStatus(value) {
  if (objStatus.value === value) return
  objStatus.value = value;
  objPage.value = 1;
  reloadObjects();
}

function resetObjFilter() {
  objStatus.value = '';
  objBatch.value = '';
  objKeyword.value = '';
  objPage.value = 1;
  reloadObjects();
}

function reloadObjects() {
  objPage.value = 1;
  return loadObjects()
}

function refreshObjects() {
  return Promise.all([loadObjStat(), loadObjects(), loadScopeOptions()])
}

function onObjPage(page) {
  objPage.value = page;
  loadObjects();
}

function onObjSize(size) {
  objPageSize.value = size;
  objPage.value = 1;
  loadObjects();
}

function onSelectionChange(rows) {
  selectedRows.value = rows || [];
}

function resetPreview() {
  preview.row_num = 0;
  preview.user_num = 0;
  preview.skip_num = 0;
  preview.skip_depts = '';
  scopeMsg.value = '';
}

function isDeptDisabled(item) {
  if (num(item.option_num) === 0) return true
  if (scopeForm.depts.indexOf(item.option_value) >= 0) return false
  return scopeForm.depts.length >= 10
}

function onDeptChange() {
  if (scopeForm.depts.length > 10) {
    scopeForm.depts = scopeForm.depts.slice(0, 10);
    ElMessage.warning('一次最多选择 10 个部门');
  }
  resetPreview();
}

function runPreview() {
  if (!scopeForm.depts.length) {
    ElMessage.warning('请先勾选要圈定的部门');
    return
  }
  if (!String(scopeForm.batchNo || '').trim()) {
    ElMessage.warning('请填写批次号');
    return
  }
  previewing.value = true;
  scopeMsg.value = '';
  return callService(scopePreviewCode, {
    planId: activePlanId.value,
    depts: scopeForm.depts.join(','),
    batchNo: String(scopeForm.batchNo).trim(),
    plant: scopeForm.plant || ''
  })
    .then((data) => {
      const row = Array.isArray(data) ? data[0] : data && data.rows ? data.rows[0] : data;
      preview.row_num = num(row && row.row_num);
      preview.user_num = num(row && row.user_num);
      preview.skip_num = num(row && row.skip_num);
      preview.skip_depts = (row && row.skip_depts) || '';
      if (preview.user_num === 0) {
        scopeMsg.value = '所选部门没有在册账号，无法生成对象行；请换有在册人员的部门。';
      } else if (preview.skip_num > 0) {
        scopeMsg.value = `同计划同批次已有 ${preview.skip_num} 行，生成时会跳过这些部门，不会重复新增。`;
      } else {
        scopeMsg.value = '';
      }
    })
    .catch((err) => {
      scopeMsg.value = err.message || '预演失败';
    })
    .finally(() => {
      previewing.value = false;
    })
}

function generateObjects() {
  if (!canGenerate.value) {
    ElMessage.warning(preview.user_num === 0 ? '覆盖人数为 0，不能生成' : '请先预演人数再生成');
    return
  }
  const batchNo = String(scopeForm.batchNo).trim();
  const skipDepts = (preview.skip_depts || '').split(',').filter(Boolean).map((item) => String(item));
  const targets = scopeForm.depts.filter((dept) => skipDepts.indexOf(String(dept)) < 0);
  const summary = `计划「${activePlan.value.plan_name}」\n批次 ${batchNo}\n将生成 ${targets.length} 行，覆盖 ${preview.user_num} 人`;
  return ElMessageBox.confirm(`${summary}\n\n生成后可在右表行内改人数与必修；重复提交同批次同部门会被跳过。`, '生成参训对象', {
    confirmButtonText: '确认生成',
    cancelButtonText: '取消',
    type: 'warning'
  })
    .then(() => doGenerate(targets, batchNo))
    .catch(() => {})
}

function postObject(deptId, batchNo) {
  const stamp = stampText();
  const dept = deptOptions.value.find((item) => String(item.option_value) === String(deptId));
  const payload = {
    batch_no: batchNo,
    plant_name: scopeForm.plant || '',
    dept_ref: String(deptId),
    post_name: scopeForm.post || '',
    team_name: scopeForm.team || '',
    plan_person_num: dept ? num(dept.option_num) : 0,
    is_must: '1',
    obj_status: '待参训',
    include_time: stamp
  };
  return request({ url: `/lowCode/data/${TABLE}`, method: 'post', data: payload }).then((res) => {
    if (!res || Number(res.code) !== 200) {
      throw new Error((res && res.msg) || '新增对象行失败')
    }
    const newId = res.data && res.data.id ? res.data.id : res.data;
    return request({
      url: '/lowCode/data/relations/bind',
      method: 'post',
      data: {
        mainTable: PLAN_TABLE,
        mainId: activePlanId.value,
        fieldName: 'trainees',
        relateTable: TABLE,
        relateId: newId
      }
    }).then((bind) => {
      if (bind && bind.code !== undefined && Number(bind.code) !== 200) {
        throw new Error(`对象已生成，但挂到计划失败：${bind.msg || ''}`)
      }
      return newId
    })
  })
}

function doGenerate(targets, batchNo) {
  generating.value = true;
  scopeMsg.value = '';
  const failed = [];
  let ok = 0;
  const run = (index) => {
    if (index >= targets.length) return Promise.resolve()
    return postObject(targets[index], batchNo)
      .then(() => {
        ok += 1;
      })
      .catch((err) => {
        failed.push(`${targets[index]}：${err.message || '失败'}`);
      })
      .then(() => run(index + 1))
  };
  return run(0)
    .then(() => {
      if (failed.length) {
        scopeMsg.value = `成功 ${ok} 行，失败 ${failed.length} 行：${failed.join('；')}`;
        ElMessage.warning(`生成完成：成功 ${ok} 行，失败 ${failed.length} 行`);
      } else {
        ElMessage.success(`已生成 ${ok} 行参训对象，覆盖 ${preview.user_num} 人`);
        scopeForm.depts = [];
        resetPreview();
      }
      return Promise.all([loadPool(), loadPlans(), loadObjStat(), loadObjects(), loadScopeOptions()])
    })
    .finally(() => {
      generating.value = false;
    })
}

function startEdit(row) {
  editId.value = String(row.id);
  editValue.value = num(row.plan_person_num);
}

function cancelEdit() {
  editId.value = '';
  editValue.value = 0;
}

function savePerson(row) {
  const value = num(editValue.value);
  if (value < 0) {
    ElMessage.warning('应参训人数不能为负数');
    return
  }
  savingId.value = String(row.id);
  return callService(actUpdateCode, { id: row.id, personNum: value, must: row.is_must === '1' ? '1' : '0' })
    .then((data) => {
      const affected = num(Array.isArray(data) ? data[0] : data);
      if (affected < 1) {
        ElMessage.warning('该行没有更新（可能已被移出或不在当前计划）');
      } else {
        row.plan_person_num = value;
        ElMessage.success('人数已保存');
        editId.value = '';
        loadObjStat();
        loadPlans();
      }
    })
    .catch((err) => {
      ElMessage.error(err.message || '保存失败');
    })
    .finally(() => {
      savingId.value = '';
    })
}

function toggleMust(row, next) {
  const target = next ? '1' : '0';
  return ElMessageBox.confirm(`把「${row.dept_name || row.batch_no}」这一行的必修标记改为${next ? '必修' : '选修'}？`, '修改必修标记', {
    confirmButtonText: '确认修改',
    cancelButtonText: '取消',
    type: 'info'
  })
    .then(() => {
      savingId.value = String(row.id);
      return callService(actUpdateCode, {
        id: row.id,
        personNum: num(row.plan_person_num),
        must: target
      }).then((data) => {
        const affected = num(Array.isArray(data) ? data[0] : data);
        if (affected < 1) {
          ElMessage.warning('该行没有更新（可能已被移出）');
        } else {
          row.is_must = target;
          ElMessage.success('必修标记已更新');
          loadObjStat();
        }
      })
    })
    .catch(() => {})
    .finally(() => {
      savingId.value = '';
    })
}

function openRemove(ids) {
  if (!ids || !ids.length) {
    ElMessage.warning('请先选择要移出的对象行');
    return
  }
  const rows = ids.map((id) => {
    const hit = objects.value.find((item) => String(item.id) === String(id));
    return hit || { id, batch_no: '—', dept_name: '—', obj_status: '' }
  });
  remove.rows = rows;
  remove.reason = '';
  remove.visible = true;
}

function submitRemove() {
  const reason = (remove.reason || '').trim();
  if (reason.length < 2) {
    ElMessage.warning('移出原因必填（至少 2 个字）');
    return
  }
  remove.loading = true;
  const ids = remove.rows.map((item) => item.id).join(',');
  return ElMessageBox.confirm(`确认移出 ${remove.rows.length} 行？移出后不在默认视图显示，可凭原因追溯。`, '确认移出', {
    confirmButtonText: '确认移出',
    cancelButtonText: '取消',
    type: 'warning'
  })
    .then(() =>
      callService(actRemoveCode, { ids, reason }).then((data) => {
        const affected = num(Array.isArray(data) ? data[0] : data);
        if (affected < 1) {
          ElMessage.warning('没有可移出的行（可能已被移出）');
        } else {
          ElMessage.success(`已移出 ${affected} 行`);
          if (affected < remove.rows.length) {
            ElMessage.info(`有 ${remove.rows.length - affected} 行已被移出，已跳过`);
          }
        }
        remove.visible = false;
        return Promise.all([loadObjStat(), loadObjects(), loadPlans(), loadPool()])
      })
    )
    .catch(() => {})
    .finally(() => {
      remove.loading = false;
    })
}

function openPlanForm(plan) {
  form.title = '查看计划';
  form.mode = 'view';
  form.id = plan.id;
  form.path = `/app/${appKey.value}/dynamic/${PLAN_TABLE}/form`;
  form.visible = true;
}

function openObjectForm(row) {
  form.title = '查看参训对象';
  form.mode = 'view';
  form.id = row.id;
  form.path = `/app/${appKey.value}/dynamic/${TABLE}/form`;
  form.visible = true;
}

function onFormSaved() {
  return Promise.all([loadPool(), loadPlans(), loadObjStat(), loadObjects(), loadScopeOptions()])
}

function refreshAll() {
  refreshing.value = true;
  pageError.value = '';
  return loadPool()
    .then(() => loadPlans())
    .then(() => loadObjStat())
    .then(() => loadObjects())
    .then(() => loadScopeOptions())
    .catch((err) => {
      pageError.value = err.message || '数据加载失败';
    })
    .finally(() => {
      refreshing.value = false;
      updatedAt.value = stampText();
    })
}

onMounted(() => {
  refreshAll();
});

return (_ctx, _cache) => {
  const _component_el_button = resolveComponent("el-button");
  const _component_el_alert = resolveComponent("el-alert");
  const _component_el_input = resolveComponent("el-input");
  const _component_el_pagination = resolveComponent("el-pagination");
  const _component_el_option = resolveComponent("el-option");
  const _component_el_select = resolveComponent("el-select");
  const _component_el_table_column = resolveComponent("el-table-column");
  const _component_el_input_number = resolveComponent("el-input-number");
  const _component_el_switch = resolveComponent("el-switch");
  const _component_el_table = resolveComponent("el-table");
  const _component_el_form_item = resolveComponent("el-form-item");
  const _component_el_form = resolveComponent("el-form");
  const _component_el_dialog = resolveComponent("el-dialog");
  const _component_dynamic_renderer = resolveComponent("dynamic-renderer");

  return (openBlock(), createElementBlock("div", _hoisted_1, [
    createElementVNode("header", _hoisted_2, [
      _cache[30] || (_cache[30] = createStaticVNode("<div class=\"cx-head__intro\" data-v-b543f95f><h1 class=\"cx-head__title\" data-v-b543f95f>参训对象圈定工作台</h1><p class=\"cx-head__sub\" data-v-b543f95f>左栏选计划，右栏按部门勾选范围预演人数后批量生成参训对象行；行内改应参训人数与必修，移出留原因</p><div class=\"cx-head__tags\" data-v-b543f95f><span class=\"cx-badge\" data-v-b543f95f>数据范围 ALL</span><span class=\"cx-badge cx-badge--ghost\" data-v-b543f95f>一行 = 一个部门批次</span></div></div>", 1)),
      createElementVNode("div", _hoisted_3, [
        createElementVNode("div", _hoisted_4, [
          _cache[24] || (_cache[24] = createElementVNode("span", { class: "cx-stat__label" }, "计划总数", -1)),
          createElementVNode("b", _hoisted_5, toDisplayString(num(pool.plan_total)), 1)
        ]),
        createElementVNode("div", _hoisted_6, [
          _cache[25] || (_cache[25] = createElementVNode("span", { class: "cx-stat__label" }, "可圈定", -1)),
          createElementVNode("b", _hoisted_7, toDisplayString(num(pool.open_num)), 1)
        ]),
        createElementVNode("div", _hoisted_8, [
          _cache[26] || (_cache[26] = createElementVNode("span", { class: "cx-stat__label" }, "已下达", -1)),
          createElementVNode("b", _hoisted_9, toDisplayString(num(pool.issued_num)), 1)
        ]),
        createElementVNode("div", _hoisted_10, [
          _cache[27] || (_cache[27] = createElementVNode("span", { class: "cx-stat__label" }, "未圈人计划", -1)),
          createElementVNode("b", _hoisted_11, toDisplayString(num(pool.no_obj_num)), 1)
        ]),
        createElementVNode("div", _hoisted_12, [
          _cache[28] || (_cache[28] = createElementVNode("span", { class: "cx-stat__label" }, "对象行 / 覆盖人数", -1)),
          createElementVNode("b", _hoisted_13, toDisplayString(num(pool.obj_rows)) + " / " + toDisplayString(num(pool.person_total)), 1)
        ])
      ]),
      createElementVNode("div", _hoisted_14, [
        createElementVNode("span", _hoisted_15, "更新于 " + toDisplayString(updatedAt.value || '—'), 1),
        createVNode(_component_el_button, {
          class: "cx-btn cx-btn--ghost",
          size: "small",
          loading: refreshing.value,
          onClick: refreshAll
        }, {
          default: withCtx(() => [...(_cache[29] || (_cache[29] = [
            createTextVNode("刷新", -1)
          ]))]),
          _: 1
        }, 8, ["loading"])
      ])
    ]),
    (pageError.value)
      ? (openBlock(), createBlock(_component_el_alert, {
          key: 0,
          class: "cx-alert",
          type: "error",
          closable: false,
          "show-icon": ""
        }, {
          title: withCtx(() => [
            createElementVNode("span", _hoisted_16, toDisplayString(pageError.value), 1),
            createVNode(_component_el_button, {
              link: "",
              type: "primary",
              onClick: refreshAll
            }, {
              default: withCtx(() => [...(_cache[31] || (_cache[31] = [
                createTextVNode("重试", -1)
              ]))]),
              _: 1
            })
          ]),
          _: 1
        }))
      : createCommentVNode("", true),
    createElementVNode("div", _hoisted_17, [
      createElementVNode("section", _hoisted_18, [
        createElementVNode("div", _hoisted_19, [
          createElementVNode("div", _hoisted_20, [
            _cache[32] || (_cache[32] = createElementVNode("b", null, "培训计划池", -1)),
            createElementVNode("span", _hoisted_21, toDisplayString(planTotal.value) + " 个", 1)
          ]),
          createElementVNode("div", _hoisted_22, [
            (openBlock(), createElementBlock(Fragment, null, renderList(PLAN_SEGS, (seg) => {
              return createElementVNode("button", {
                key: seg.key,
                type: "button",
                class: normalizeClass(["cx-seg__item", { 'is-active': planScope.value === seg.value }]),
                onClick: $event => (switchPlanScope(seg.value))
              }, [
                createTextVNode(toDisplayString(seg.label), 1),
                createElementVNode("i", _hoisted_24, toDisplayString(segCount(seg.value)), 1)
              ], 10, _hoisted_23)
            }), 64))
          ]),
          createVNode(_component_el_input, {
            modelValue: planKeyword.value,
            "onUpdate:modelValue": _cache[0] || (_cache[0] = $event => ((planKeyword).value = $event)),
            class: "cx-search",
            size: "small",
            clearable: "",
            placeholder: "搜计划名 / 计划编号",
            onKeyup: _cache[1] || (_cache[1] = withKeys($event => (reloadPlans()), ["enter"])),
            onClear: _cache[2] || (_cache[2] = $event => (reloadPlans()))
          }, null, 8, ["modelValue"])
        ]),
        createElementVNode("div", {
          ref_key: "planBody",
          ref: planBody,
          class: "cx-pane__body cx-planlist"
        }, [
          (planLoading.value && !plans.value.length)
            ? (openBlock(), createElementBlock("div", _hoisted_25, [
                (openBlock(), createElementBlock(Fragment, null, renderList(4, (n) => {
                  return createElementVNode("div", {
                    key: n,
                    class: "cx-skeleton__card"
                  }, [...(_cache[33] || (_cache[33] = [
                    createElementVNode("div", { class: "cx-skeleton__line cx-skeleton__line--title" }, null, -1),
                    createElementVNode("div", { class: "cx-skeleton__line" }, null, -1),
                    createElementVNode("div", { class: "cx-skeleton__line cx-skeleton__line--short" }, null, -1)
                  ]))])
                }), 64))
              ]))
            : (planError.value)
              ? (openBlock(), createElementBlock("div", _hoisted_26, [
                  _cache[35] || (_cache[35] = createElementVNode("p", { class: "cx-state__title" }, "计划池加载失败", -1)),
                  createElementVNode("p", _hoisted_27, toDisplayString(planError.value), 1),
                  createVNode(_component_el_button, {
                    size: "small",
                    onClick: _cache[3] || (_cache[3] = $event => (reloadPlans()))
                  }, {
                    default: withCtx(() => [...(_cache[34] || (_cache[34] = [
                      createTextVNode("重试", -1)
                    ]))]),
                    _: 1
                  })
                ]))
              : (!plans.value.length)
                ? (openBlock(), createElementBlock("div", _hoisted_28, [
                    _cache[37] || (_cache[37] = createElementVNode("p", { class: "cx-state__title" }, "没有符合条件的计划", -1)),
                    _cache[38] || (_cache[38] = createElementVNode("p", { class: "cx-state__sub" }, "换一个状态分段或清空关键字再查；新计划到培训管理工作台编制。", -1)),
                    createVNode(_component_el_button, {
                      size: "small",
                      onClick: resetPlanFilter
                    }, {
                      default: withCtx(() => [...(_cache[36] || (_cache[36] = [
                        createTextVNode("清除筛选", -1)
                      ]))]),
                      _: 1
                    })
                  ]))
                : (openBlock(true), createElementBlock(Fragment, { key: 3 }, renderList(plans.value, (plan) => {
                    return (openBlock(), createElementBlock("button", {
                      key: plan.id,
                      type: "button",
                      class: normalizeClass(["cx-plan", { 'is-active': String(plan.id) === String(activePlanId.value) }]),
                      "aria-selected": String(plan.id) === String(activePlanId.value) ? 'true' : 'false',
                      onClick: $event => (selectPlan(plan))
                    }, [
                      createElementVNode("div", _hoisted_30, [
                        createElementVNode("span", {
                          class: "cx-plan__name",
                          title: plan.plan_name
                        }, toDisplayString(plan.plan_name), 9, _hoisted_31),
                        createElementVNode("span", {
                          class: normalizeClass(["cx-tag", 'cx-tag--' + planTone(plan.plan_status)])
                        }, toDisplayString(plan.plan_status), 3)
                      ]),
                      createElementVNode("div", _hoisted_32, [
                        createElementVNode("span", null, toDisplayString(plan.plan_code), 1),
                        _cache[39] || (_cache[39] = createElementVNode("span", { class: "cx-dot" }, "·", -1)),
                        createElementVNode("span", null, toDisplayString(plan.train_type_name || '未分类'), 1),
                        _cache[40] || (_cache[40] = createElementVNode("span", { class: "cx-dot" }, "·", -1)),
                        createElementVNode("span", null, toDisplayString(plan.plan_plant_name || '厂区未定'), 1)
                      ]),
                      createElementVNode("div", _hoisted_33, [
                        createElementVNode("span", _hoisted_34, [
                          createElementVNode("i", null, toDisplayString(num(plan.obj_rows)), 1),
                          _cache[41] || (_cache[41] = createTextVNode(" 对象行", -1))
                        ]),
                        createElementVNode("span", _hoisted_35, [
                          createElementVNode("i", null, toDisplayString(num(plan.person_total)), 1),
                          _cache[42] || (_cache[42] = createTextVNode(" 覆盖人数", -1))
                        ]),
                        createElementVNode("span", _hoisted_36, [
                          createElementVNode("i", null, toDisplayString(num(plan.batch_num)), 1),
                          _cache[43] || (_cache[43] = createTextVNode(" 批次", -1))
                        ])
                      ]),
                      createElementVNode("div", _hoisted_37, [
                        (num(plan.obj_rows) === 0)
                          ? (openBlock(), createElementBlock("span", _hoisted_38, "未圈人"))
                          : createCommentVNode("", true),
                        (plan.plan_status === '已下达')
                          ? (openBlock(), createElementBlock("span", _hoisted_39, "已下达"))
                          : createCommentVNode("", true),
                        (num(plan.overdue_days) > 0)
                          ? (openBlock(), createElementBlock("span", _hoisted_40, "超期 " + toDisplayString(num(plan.overdue_days)) + " 天", 1))
                          : createCommentVNode("", true),
                        (String(plan.id) === String(activePlanId.value))
                          ? (openBlock(), createElementBlock("span", _hoisted_41, "当前选中"))
                          : createCommentVNode("", true)
                      ])
                    ], 10, _hoisted_29))
                  }), 128))
        ], 512),
        createElementVNode("div", _hoisted_42, [
          createVNode(_component_el_pagination, {
            class: "cx-pager",
            layout: "total, prev, pager, next",
            total: planTotal.value,
            "page-size": planPageSize.value,
            "current-page": planPage.value,
            small: "",
            background: "",
            onCurrentChange: onPlanPage
          }, null, 8, ["total", "page-size", "current-page"])
        ])
      ]),
      createElementVNode("section", _hoisted_43, [
        createElementVNode("div", _hoisted_44, [
          (activePlan.value)
            ? (openBlock(), createElementBlock(Fragment, { key: 0 }, [
                createElementVNode("div", _hoisted_45, [
                  createElementVNode("div", _hoisted_46, [
                    createElementVNode("b", {
                      title: activePlan.value.plan_name
                    }, toDisplayString(activePlan.value.plan_name), 9, _hoisted_47),
                    createElementVNode("span", {
                      class: normalizeClass(["cx-tag", 'cx-tag--' + planTone(activePlan.value.plan_status)])
                    }, toDisplayString(activePlan.value.plan_status), 3)
                  ]),
                  createElementVNode("div", _hoisted_48, toDisplayString(activePlan.value.plan_code) + " · " + toDisplayString(activePlan.value.plan_plant_name || '厂区未定') + " · " + toDisplayString(shortDate(activePlan.value.start_date)) + " 至 " + toDisplayString(shortDate(activePlan.value.end_date) || '未定'), 1)
                ]),
                createElementVNode("div", _hoisted_49, [
                  createElementVNode("span", _hoisted_50, [
                    _cache[44] || (_cache[44] = createTextVNode("对象行 ", -1)),
                    createElementVNode("b", null, toDisplayString(num(objStat.obj_rows)), 1)
                  ]),
                  createElementVNode("span", _hoisted_51, [
                    _cache[45] || (_cache[45] = createTextVNode("覆盖人数 ", -1)),
                    createElementVNode("b", null, toDisplayString(num(objStat.person_total)), 1)
                  ]),
                  createElementVNode("span", _hoisted_52, [
                    _cache[46] || (_cache[46] = createTextVNode("批次 ", -1)),
                    createElementVNode("b", null, toDisplayString(num(objStat.batch_num)), 1)
                  ]),
                  createElementVNode("span", _hoisted_53, [
                    _cache[47] || (_cache[47] = createTextVNode("必修 ", -1)),
                    createElementVNode("b", null, toDisplayString(num(objStat.must_rows)), 1)
                  ]),
                  createElementVNode("span", _hoisted_54, [
                    _cache[48] || (_cache[48] = createTextVNode("已移出 ", -1)),
                    createElementVNode("b", null, toDisplayString(num(objStat.removed_rows)), 1)
                  ])
                ]),
                createElementVNode("div", _hoisted_55, [
                  createVNode(_component_el_button, {
                    class: "cx-btn",
                    size: "small",
                    onClick: _cache[4] || (_cache[4] = $event => (openPlanForm(activePlan.value)))
                  }, {
                    default: withCtx(() => [...(_cache[49] || (_cache[49] = [
                      createTextVNode("查看计划", -1)
                    ]))]),
                    _: 1
                  }),
                  createVNode(_component_el_button, {
                    class: "cx-btn",
                    size: "small",
                    loading: objLoading.value,
                    onClick: refreshObjects
                  }, {
                    default: withCtx(() => [...(_cache[50] || (_cache[50] = [
                      createTextVNode("刷新本栏", -1)
                    ]))]),
                    _: 1
                  }, 8, ["loading"])
                ])
              ], 64))
            : (openBlock(), createElementBlock("div", _hoisted_56, [...(_cache[51] || (_cache[51] = [
                createElementVNode("span", null, "尚未选择计划", -1)
              ]))]))
        ]),
        createElementVNode("div", _hoisted_57, [
          (!activePlan.value)
            ? (openBlock(), createElementBlock("div", _hoisted_58, [
                _cache[53] || (_cache[53] = createElementVNode("p", { class: "cx-state__title" }, "先从左侧选择一个计划", -1)),
                _cache[54] || (_cache[54] = createElementVNode("p", { class: "cx-state__sub" }, "选中计划后可查看它的参训对象、按部门圈人、行内改人数与必修。", -1)),
                createVNode(_component_el_button, {
                  size: "small",
                  onClick: selectFirstPlan
                }, {
                  default: withCtx(() => [...(_cache[52] || (_cache[52] = [
                    createTextVNode("选中第一个计划", -1)
                  ]))]),
                  _: 1
                })
              ]))
            : (openBlock(), createElementBlock(Fragment, { key: 1 }, [
                createElementVNode("div", {
                  class: normalizeClass(["cx-scope", { 'is-open': scopeOpen.value }])
                }, [
                  createElementVNode("button", {
                    class: "cx-scope__head",
                    type: "button",
                    onClick: _cache[5] || (_cache[5] = $event => (scopeOpen.value = !scopeOpen.value))
                  }, [
                    _cache[55] || (_cache[55] = createElementVNode("span", { class: "cx-scope__title" }, "按部门圈定参训对象", -1)),
                    _cache[56] || (_cache[56] = createElementVNode("span", { class: "cx-scope__tip" }, "勾选部门 → 预演人数 → 生成对象行", -1)),
                    createElementVNode("span", _hoisted_59, toDisplayString(scopeOpen.value ? '收起' : '展开'), 1)
                  ]),
                  (scopeOpen.value)
                    ? (openBlock(), createElementBlock("div", _hoisted_60, [
                        createElementVNode("div", _hoisted_61, [
                          createElementVNode("div", _hoisted_62, [
                            _cache[57] || (_cache[57] = createElementVNode("label", { class: "cx-field__label" }, "厂区（行标签）", -1)),
                            createVNode(_component_el_select, {
                              modelValue: scopeForm.plant,
                              "onUpdate:modelValue": _cache[6] || (_cache[6] = $event => ((scopeForm.plant) = $event)),
                              size: "small",
                              class: "cx-field__control",
                              clearable: "",
                              placeholder: "取计划所属厂区",
                              onChange: resetPreview
                            }, {
                              default: withCtx(() => [
                                (openBlock(true), createElementBlock(Fragment, null, renderList(plantOptions.value, (item) => {
                                  return (openBlock(), createBlock(_component_el_option, {
                                    key: item.option_value,
                                    label: item.option_label,
                                    value: item.option_value
                                  }, null, 8, ["label", "value"]))
                                }), 128))
                              ]),
                              _: 1
                            }, 8, ["modelValue"])
                          ]),
                          createElementVNode("div", _hoisted_63, [
                            _cache[58] || (_cache[58] = createElementVNode("label", { class: "cx-field__label" }, "批次号", -1)),
                            createVNode(_component_el_input, {
                              modelValue: scopeForm.batchNo,
                              "onUpdate:modelValue": _cache[7] || (_cache[7] = $event => ((scopeForm.batchNo) = $event)),
                              size: "small",
                              class: "cx-field__control",
                              maxlength: "50",
                              placeholder: "默认 PC-年月日时分",
                              onInput: resetPreview
                            }, null, 8, ["modelValue"])
                          ]),
                          createElementVNode("div", _hoisted_64, [
                            _cache[59] || (_cache[59] = createElementVNode("label", { class: "cx-field__label" }, [
                              createTextVNode(" 部门（参与在册人数计算，最多 10 个） "),
                              createElementVNode("span", { class: "cx-field__hint" }, "厂区/岗位/班组只作行标签，不筛人")
                            ], -1)),
                            createVNode(_component_el_select, {
                              modelValue: scopeForm.depts,
                              "onUpdate:modelValue": _cache[8] || (_cache[8] = $event => ((scopeForm.depts) = $event)),
                              size: "small",
                              class: "cx-field__control",
                              multiple: "",
                              filterable: "",
                              "collapse-tags": "",
                              "collapse-tags-tooltip": "",
                              placeholder: "勾选要圈定的部门",
                              onChange: onDeptChange
                            }, {
                              default: withCtx(() => [
                                (openBlock(true), createElementBlock(Fragment, null, renderList(deptOptions.value, (item) => {
                                  return (openBlock(), createBlock(_component_el_option, {
                                    key: item.option_value,
                                    label: item.option_label + '（在册 ' + num(item.option_num) + ' 人）',
                                    value: item.option_value,
                                    disabled: isDeptDisabled(item)
                                  }, null, 8, ["label", "value", "disabled"]))
                                }), 128))
                              ]),
                              _: 1
                            }, 8, ["modelValue"])
                          ]),
                          createElementVNode("div", _hoisted_65, [
                            _cache[60] || (_cache[60] = createElementVNode("label", { class: "cx-field__label" }, "岗位", -1)),
                            createVNode(_component_el_input, {
                              modelValue: scopeForm.post,
                              "onUpdate:modelValue": _cache[9] || (_cache[9] = $event => ((scopeForm.post) = $event)),
                              size: "small",
                              class: "cx-field__control",
                              maxlength: "50",
                              placeholder: "如 电气维修工",
                              list: "cx-post-list",
                              onInput: resetPreview
                            }, null, 8, ["modelValue"]),
                            createElementVNode("datalist", _hoisted_66, [
                              (openBlock(true), createElementBlock(Fragment, null, renderList(postOptions.value, (item) => {
                                return (openBlock(), createElementBlock("option", {
                                  key: item.option_value,
                                  value: item.option_value
                                }, null, 8, _hoisted_67))
                              }), 128))
                            ])
                          ]),
                          createElementVNode("div", _hoisted_68, [
                            _cache[61] || (_cache[61] = createElementVNode("label", { class: "cx-field__label" }, "班组", -1)),
                            createVNode(_component_el_input, {
                              modelValue: scopeForm.team,
                              "onUpdate:modelValue": _cache[10] || (_cache[10] = $event => ((scopeForm.team) = $event)),
                              size: "small",
                              class: "cx-field__control",
                              maxlength: "50",
                              placeholder: "如 运行一班",
                              list: "cx-team-list",
                              onInput: resetPreview
                            }, null, 8, ["modelValue"]),
                            createElementVNode("datalist", _hoisted_69, [
                              (openBlock(true), createElementBlock(Fragment, null, renderList(teamOptions.value, (item) => {
                                return (openBlock(), createElementBlock("option", {
                                  key: item.option_value,
                                  value: item.option_value
                                }, null, 8, _hoisted_70))
                              }), 128))
                            ])
                          ])
                        ]),
                        createElementVNode("div", _hoisted_71, [
                          createElementVNode("div", _hoisted_72, [
                            _cache[62] || (_cache[62] = createElementVNode("span", { class: "cx-preview__label" }, "将生成", -1)),
                            createElementVNode("b", _hoisted_73, toDisplayString(num(preview.row_num)), 1),
                            _cache[63] || (_cache[63] = createElementVNode("i", { class: "cx-preview__unit" }, "行", -1))
                          ]),
                          createElementVNode("div", _hoisted_74, [
                            _cache[64] || (_cache[64] = createElementVNode("span", { class: "cx-preview__label" }, "覆盖人数", -1)),
                            createElementVNode("b", _hoisted_75, toDisplayString(num(preview.user_num)), 1),
                            _cache[65] || (_cache[65] = createElementVNode("i", { class: "cx-preview__unit" }, "人", -1))
                          ]),
                          createElementVNode("div", _hoisted_76, [
                            _cache[66] || (_cache[66] = createElementVNode("span", { class: "cx-preview__label" }, "同批已存在", -1)),
                            createElementVNode("b", _hoisted_77, toDisplayString(num(preview.skip_num)), 1),
                            _cache[67] || (_cache[67] = createElementVNode("i", { class: "cx-preview__unit" }, "行", -1))
                          ]),
                          createElementVNode("div", _hoisted_78, [
                            createVNode(_component_el_button, {
                              class: "cx-btn",
                              size: "small",
                              loading: previewing.value,
                              onClick: runPreview
                            }, {
                              default: withCtx(() => [...(_cache[68] || (_cache[68] = [
                                createTextVNode("预演人数", -1)
                              ]))]),
                              _: 1
                            }, 8, ["loading"]),
                            createVNode(_component_el_button, {
                              class: "cx-btn cx-btn--primary",
                              type: "primary",
                              size: "small",
                              loading: generating.value,
                              disabled: !canGenerate.value,
                              onClick: generateObjects
                            }, {
                              default: withCtx(() => [...(_cache[69] || (_cache[69] = [
                                createTextVNode(" 生成对象 ", -1)
                              ]))]),
                              _: 1
                            }, 8, ["loading", "disabled"])
                          ])
                        ]),
                        (scopeForm.batchNo && String(scopeForm.batchNo).indexOf('PC-') !== 0 && String(scopeForm.batchNo).indexOf('【测试】') !== 0)
                          ? (openBlock(), createElementBlock("div", _hoisted_79, " 批次号建议以 PC- 开头，便于与历史测试批次区分；同计划同批次同部门重复提交会被跳过。 "))
                          : createCommentVNode("", true),
                        (activePlan.value.plan_status === '已下达')
                          ? (openBlock(), createElementBlock("div", _hoisted_80, " 该计划已下达：补人后需要重新下达才生效（本页不改计划状态）。 "))
                          : createCommentVNode("", true),
                        (scopeMsg.value)
                          ? (openBlock(), createElementBlock("div", _hoisted_81, toDisplayString(scopeMsg.value), 1))
                          : createCommentVNode("", true)
                      ]))
                    : createCommentVNode("", true)
                ], 2),
                createElementVNode("div", _hoisted_82, [
                  createElementVNode("div", _hoisted_83, [
                    (openBlock(), createElementBlock(Fragment, null, renderList(OBJ_SEGS, (seg) => {
                      return createElementVNode("button", {
                        key: seg.key,
                        type: "button",
                        class: normalizeClass(["cx-seg__item", { 'is-active': objStatus.value === seg.value }]),
                        onClick: $event => (switchObjStatus(seg.value))
                      }, [
                        createTextVNode(toDisplayString(seg.label), 1),
                        createElementVNode("i", _hoisted_85, toDisplayString(objSegCount(seg.value)), 1)
                      ], 10, _hoisted_84)
                    }), 64))
                  ]),
                  createVNode(_component_el_select, {
                    modelValue: objBatch.value,
                    "onUpdate:modelValue": _cache[11] || (_cache[11] = $event => ((objBatch).value = $event)),
                    class: "cx-toolbar__select",
                    size: "small",
                    clearable: "",
                    placeholder: "全部批次",
                    onChange: _cache[12] || (_cache[12] = $event => (reloadObjects()))
                  }, {
                    default: withCtx(() => [
                      (openBlock(true), createElementBlock(Fragment, null, renderList(batchOptions.value, (item) => {
                        return (openBlock(), createBlock(_component_el_option, {
                          key: item.option_value,
                          label: item.option_label + '（' + num(item.option_num) + '）',
                          value: item.option_value
                        }, null, 8, ["label", "value"]))
                      }), 128))
                    ]),
                    _: 1
                  }, 8, ["modelValue"]),
                  createVNode(_component_el_input, {
                    modelValue: objKeyword.value,
                    "onUpdate:modelValue": _cache[13] || (_cache[13] = $event => ((objKeyword).value = $event)),
                    class: "cx-toolbar__search",
                    size: "small",
                    clearable: "",
                    placeholder: "搜部门 / 岗位 / 班组 / 批次",
                    onKeyup: _cache[14] || (_cache[14] = withKeys($event => (reloadObjects()), ["enter"])),
                    onClear: _cache[15] || (_cache[15] = $event => (reloadObjects()))
                  }, null, 8, ["modelValue"]),
                  createVNode(_component_el_button, {
                    class: "cx-btn cx-btn--danger",
                    size: "small",
                    disabled: !selectedRows.value.length,
                    onClick: _cache[16] || (_cache[16] = $event => (openRemove(selectedRows.value.map((row) => row.id))))
                  }, {
                    default: withCtx(() => [
                      _cache[70] || (_cache[70] = createTextVNode(" 批量移出", -1)),
                      (selectedRows.value.length)
                        ? (openBlock(), createElementBlock("span", _hoisted_86, "（" + toDisplayString(selectedRows.value.length) + "）", 1))
                        : createCommentVNode("", true)
                    ]),
                    _: 1
                  }, 8, ["disabled"])
                ]),
                createElementVNode("div", _hoisted_87, [
                  createVNode(_component_el_table, {
                    data: objects.value,
                    class: "cx-table",
                    size: "small",
                    border: "",
                    "row-class-name": rowClassName,
                    onSelectionChange: onSelectionChange
                  }, {
                    empty: withCtx(() => [
                      createElementVNode("div", _hoisted_95, [
                        createElementVNode("p", _hoisted_96, toDisplayString(objEmptyTitle.value), 1),
                        createElementVNode("p", _hoisted_97, toDisplayString(objEmptySub.value), 1),
                        (objFilterDirty.value)
                          ? (openBlock(), createBlock(_component_el_button, {
                              key: 0,
                              size: "small",
                              onClick: resetObjFilter
                            }, {
                              default: withCtx(() => [...(_cache[76] || (_cache[76] = [
                                createTextVNode("清除筛选", -1)
                              ]))]),
                              _: 1
                            }))
                          : (openBlock(), createBlock(_component_el_button, {
                              key: 1,
                              size: "small",
                              onClick: _cache[18] || (_cache[18] = $event => (scopeOpen.value = true))
                            }, {
                              default: withCtx(() => [...(_cache[77] || (_cache[77] = [
                                createTextVNode("去圈人", -1)
                              ]))]),
                              _: 1
                            }))
                      ])
                    ]),
                    default: withCtx(() => [
                      createVNode(_component_el_table_column, {
                        type: "selection",
                        width: "42",
                        selectable: rowSelectable
                      }),
                      createVNode(_component_el_table_column, {
                        label: "批次",
                        "min-width": "150",
                        "show-overflow-tooltip": ""
                      }, {
                        default: withCtx(({ row }) => [
                          createElementVNode("span", {
                            class: "cx-cell cx-cell--strong",
                            title: row.batch_no
                          }, toDisplayString(row.batch_no), 9, _hoisted_88)
                        ]),
                        _: 1
                      }),
                      createVNode(_component_el_table_column, {
                        label: "厂区",
                        width: "96",
                        "show-overflow-tooltip": ""
                      }, {
                        default: withCtx(({ row }) => [
                          createTextVNode(toDisplayString(row.plant_name || '—'), 1)
                        ]),
                        _: 1
                      }),
                      createVNode(_component_el_table_column, {
                        label: "部门",
                        width: "110",
                        "show-overflow-tooltip": ""
                      }, {
                        default: withCtx(({ row }) => [
                          createTextVNode(toDisplayString(row.dept_name || '—'), 1)
                        ]),
                        _: 1
                      }),
                      createVNode(_component_el_table_column, {
                        label: "岗位 / 班组",
                        "min-width": "150",
                        "show-overflow-tooltip": ""
                      }, {
                        default: withCtx(({ row }) => [
                          createElementVNode("span", _hoisted_89, toDisplayString(row.post_name || '—'), 1),
                          createElementVNode("span", _hoisted_90, " / " + toDisplayString(row.team_name || '—'), 1)
                        ]),
                        _: 1
                      }),
                      createVNode(_component_el_table_column, {
                        label: "应参训人数",
                        width: "150"
                      }, {
                        default: withCtx(({ row }) => [
                          (editId.value === String(row.id))
                            ? (openBlock(), createElementBlock("div", _hoisted_91, [
                                createVNode(_component_el_input_number, {
                                  modelValue: editValue.value,
                                  "onUpdate:modelValue": _cache[17] || (_cache[17] = $event => ((editValue).value = $event)),
                                  size: "small",
                                  min: 0,
                                  max: 9999,
                                  "controls-position": "right",
                                  onKeyup: [
                                    withKeys($event => (savePerson(row)), ["enter"]),
                                    withKeys(cancelEdit, ["esc"])
                                  ]
                                }, null, 8, ["modelValue", "onKeyup"]),
                                createElementVNode("div", _hoisted_92, [
                                  createVNode(_component_el_button, {
                                    link: "",
                                    type: "primary",
                                    size: "small",
                                    loading: savingId.value === String(row.id),
                                    onClick: $event => (savePerson(row))
                                  }, {
                                    default: withCtx(() => [...(_cache[71] || (_cache[71] = [
                                      createTextVNode("保存", -1)
                                    ]))]),
                                    _: 1
                                  }, 8, ["loading", "onClick"]),
                                  createVNode(_component_el_button, {
                                    link: "",
                                    size: "small",
                                    onClick: cancelEdit
                                  }, {
                                    default: withCtx(() => [...(_cache[72] || (_cache[72] = [
                                      createTextVNode("取消", -1)
                                    ]))]),
                                    _: 1
                                  })
                                ])
                              ]))
                            : (openBlock(), createElementBlock("div", _hoisted_93, [
                                createElementVNode("b", _hoisted_94, toDisplayString(num(row.plan_person_num)), 1),
                                (row.obj_status !== '已移出')
                                  ? (openBlock(), createBlock(_component_el_button, {
                                      key: 0,
                                      link: "",
                                      type: "primary",
                                      size: "small",
                                      class: "cx-numcell__edit",
                                      title: "改应参训人数",
                                      onClick: $event => (startEdit(row))
                                    }, {
                                      default: withCtx(() => [...(_cache[73] || (_cache[73] = [
                                        createTextVNode(" 改 ", -1)
                                      ]))]),
                                      _: 1
                                    }, 8, ["onClick"]))
                                  : createCommentVNode("", true)
                              ]))
                        ]),
                        _: 1
                      }),
                      createVNode(_component_el_table_column, {
                        label: "是否必修",
                        width: "96",
                        align: "center"
                      }, {
                        default: withCtx(({ row }) => [
                          createVNode(_component_el_switch, {
                            "model-value": row.is_must === '1',
                            size: "small",
                            disabled: row.obj_status === '已移出' || savingId.value === String(row.id),
                            onChange: (val) => toggleMust(row, val)
                          }, null, 8, ["model-value", "disabled", "onChange"])
                        ]),
                        _: 1
                      }),
                      createVNode(_component_el_table_column, {
                        label: "对象状态",
                        width: "98",
                        align: "center"
                      }, {
                        default: withCtx(({ row }) => [
                          createElementVNode("span", {
                            class: normalizeClass(["cx-tag", 'cx-tag--' + objTone(row.obj_status)])
                          }, toDisplayString(row.obj_status), 3)
                        ]),
                        _: 1
                      }),
                      createVNode(_component_el_table_column, {
                        label: "纳入时间",
                        width: "146"
                      }, {
                        default: withCtx(({ row }) => [
                          createTextVNode(toDisplayString(shortTime(row.include_time)), 1)
                        ]),
                        _: 1
                      }),
                      createVNode(_component_el_table_column, {
                        label: "操作",
                        width: "132",
                        fixed: "right",
                        align: "center"
                      }, {
                        default: withCtx(({ row }) => [
                          createVNode(_component_el_button, {
                            link: "",
                            type: "primary",
                            size: "small",
                            onClick: $event => (openObjectForm(row))
                          }, {
                            default: withCtx(() => [...(_cache[74] || (_cache[74] = [
                              createTextVNode("查看", -1)
                            ]))]),
                            _: 1
                          }, 8, ["onClick"]),
                          createVNode(_component_el_button, {
                            link: "",
                            type: "danger",
                            size: "small",
                            disabled: row.obj_status === '已移出',
                            onClick: $event => (openRemove([row.id]))
                          }, {
                            default: withCtx(() => [...(_cache[75] || (_cache[75] = [
                              createTextVNode(" 移出 ", -1)
                            ]))]),
                            _: 1
                          }, 8, ["disabled", "onClick"])
                        ]),
                        _: 1
                      })
                    ]),
                    _: 1
                  }, 8, ["data"]),
                  (objLoading.value && objects.value.length)
                    ? (openBlock(), createElementBlock("div", _hoisted_98, [...(_cache[78] || (_cache[78] = [
                        createElementVNode("span", { class: "cx-mask__text" }, "加载中…", -1)
                      ]))]))
                    : createCommentVNode("", true),
                  (objError.value)
                    ? (openBlock(), createElementBlock("div", _hoisted_99, [
                        createElementVNode("span", null, toDisplayString(objError.value), 1),
                        createVNode(_component_el_button, {
                          link: "",
                          type: "primary",
                          size: "small",
                          onClick: _cache[19] || (_cache[19] = $event => (reloadObjects()))
                        }, {
                          default: withCtx(() => [...(_cache[79] || (_cache[79] = [
                            createTextVNode("重试", -1)
                          ]))]),
                          _: 1
                        })
                      ]))
                    : createCommentVNode("", true)
                ])
              ], 64))
        ]),
        (activePlan.value)
          ? (openBlock(), createElementBlock("div", _hoisted_100, [
              createVNode(_component_el_pagination, {
                class: "cx-pager",
                layout: "total, sizes, prev, pager, next",
                total: objTotal.value,
                "page-sizes": [10, 20],
                "page-size": objPageSize.value,
                "current-page": objPage.value,
                small: "",
                background: "",
                onCurrentChange: onObjPage,
                onSizeChange: onObjSize
              }, null, 8, ["total", "page-size", "current-page"])
            ]))
          : createCommentVNode("", true)
      ])
    ]),
    createVNode(_component_el_dialog, {
      modelValue: remove.visible,
      "onUpdate:modelValue": _cache[22] || (_cache[22] = $event => ((remove.visible) = $event)),
      title: "移出参训对象",
      width: "560px",
      "append-to-body": "",
      "destroy-on-close": ""
    }, {
      footer: withCtx(() => [
        createVNode(_component_el_button, {
          size: "small",
          onClick: _cache[21] || (_cache[21] = $event => (remove.visible = false))
        }, {
          default: withCtx(() => [...(_cache[81] || (_cache[81] = [
            createTextVNode("取消", -1)
          ]))]),
          _: 1
        }),
        createVNode(_component_el_button, {
          class: "cx-btn cx-btn--primary",
          type: "primary",
          size: "small",
          loading: remove.loading,
          onClick: submitRemove
        }, {
          default: withCtx(() => [
            createTextVNode(" 确认移出（" + toDisplayString(remove.rows.length) + " 条） ", 1)
          ]),
          _: 1
        }, 8, ["loading"])
      ]),
      default: withCtx(() => [
        createElementVNode("div", _hoisted_101, [
          _cache[80] || (_cache[80] = createElementVNode("p", { class: "cx-remove__tip" }, " 移出只改对象状态并留原因，不删除记录；移出后该对象退出默认视图，也不再计入覆盖人数与完成率分母。 ", -1)),
          createElementVNode("div", _hoisted_102, [
            (openBlock(true), createElementBlock(Fragment, null, renderList(remove.rows, (item) => {
              return (openBlock(), createElementBlock("div", {
                key: item.id,
                class: "cx-remove__row"
              }, [
                createElementVNode("span", _hoisted_103, toDisplayString(item.batch_no), 1),
                createElementVNode("span", _hoisted_104, toDisplayString(item.dept_name || '—'), 1),
                createElementVNode("span", {
                  class: normalizeClass(["cx-tag", 'cx-tag--' + objTone(item.obj_status)])
                }, toDisplayString(item.obj_status), 3)
              ]))
            }), 128))
          ]),
          createVNode(_component_el_form, {
            "label-width": "80px",
            size: "small"
          }, {
            default: withCtx(() => [
              createVNode(_component_el_form_item, {
                label: "移出原因",
                required: ""
              }, {
                default: withCtx(() => [
                  createVNode(_component_el_input, {
                    modelValue: remove.reason,
                    "onUpdate:modelValue": _cache[20] || (_cache[20] = $event => ((remove.reason) = $event)),
                    type: "textarea",
                    rows: 3,
                    maxlength: "200",
                    "show-word-limit": "",
                    placeholder: "必填：岗位调整 / 离职 / 转岗 / 重复录入等，将写入 remove_reason 供追溯"
                  }, null, 8, ["modelValue"]),
                  createElementVNode("div", _hoisted_105, [
                    (openBlock(), createElementBlock(Fragment, null, renderList(REASONS, (word) => {
                      return createElementVNode("button", {
                        key: word,
                        class: "cx-chip",
                        type: "button",
                        onClick: $event => (remove.reason = word)
                      }, toDisplayString(word), 9, _hoisted_106)
                    }), 64))
                  ])
                ]),
                _: 1
              })
            ]),
            _: 1
          })
        ])
      ]),
      _: 1
    }, 8, ["modelValue"]),
    createVNode(_component_el_dialog, {
      modelValue: form.visible,
      "onUpdate:modelValue": _cache[23] || (_cache[23] = $event => ((form.visible) = $event)),
      title: form.title,
      width: "80%",
      top: "5vh",
      "append-to-body": "",
      "destroy-on-close": ""
    }, {
      default: withCtx(() => [
        _cache[82] || (_cache[82] = createElementVNode("p", { class: "cx-modal__tip" }, "计划与对象明细在平台生成表单里维护，本页只读查看，不自写增删改表单。", -1)),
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
const Page = /*#__PURE__*/_export_sfc(_sfc_main, [['__scopeId',"data-v-b543f95f"]]);

export { Page, Page as default };
