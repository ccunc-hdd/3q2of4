const { computed, reactive, ref, onMounted, resolveComponent, openBlock, createElementBlock, createElementVNode, toDisplayString, createVNode, withCtx, createTextVNode, createBlock, createCommentVNode, Fragment, renderList, normalizeClass, withKeys, nextTick  } = window.__HC_VUE__ || {};
const { useRoute  } = window.__HC_VUE_ROUTER__ || {};

const _export_sfc = (sfc, props) => {
  const target = sfc.__vccOpts || sfc;
  for (const [key, val] of props) {
    target[key] = val;
  }
  return target;
};

const _hoisted_1 = {
  class: "bz-desk",
  "data-page-archetype": "A12"
};
const _hoisted_2 = { class: "bz-head" };
const _hoisted_3 = { class: "bz-head__main" };
const _hoisted_4 = { class: "bz-scope" };
const _hoisted_5 = { class: "bz-scope__badge" };
const _hoisted_6 = { class: "bz-head__kpis" };
const _hoisted_7 = { class: "bz-kpi bz-kpi--total" };
const _hoisted_8 = { class: "bz-kpi__value" };
const _hoisted_9 = { class: "bz-kpi__foot" };
const _hoisted_10 = { class: "bz-kpi bz-kpi--diff" };
const _hoisted_11 = { class: "bz-kpi__value" };
const _hoisted_12 = { class: "bz-kpi__foot" };
const _hoisted_13 = { class: "bz-kpi bz-kpi--pending" };
const _hoisted_14 = { class: "bz-kpi__value" };
const _hoisted_15 = { class: "bz-kpi bz-kpi--removed" };
const _hoisted_16 = { class: "bz-kpi__value" };
const _hoisted_17 = { class: "bz-head__ops" };
const _hoisted_18 = { class: "bz-head__time" };
const _hoisted_19 = { class: "bz-alert__text" };
const _hoisted_20 = { class: "bz-body" };
const _hoisted_21 = {
  key: 0,
  class: "bz-advice"
};
const _hoisted_22 = { class: "bz-advice__text" };
const _hoisted_23 = { class: "bz-filter" };
const _hoisted_24 = { class: "bz-seg" };
const _hoisted_25 = ["onClick"];
const _hoisted_26 = { class: "bz-seg__label" };
const _hoisted_27 = { class: "bz-seg__num" };
const _hoisted_28 = { class: "bz-filter__ops" };
const _hoisted_29 = { class: "bz-batch" };
const _hoisted_30 = { class: "bz-batch__info" };
const _hoisted_31 = { class: "bz-batch__count" };
const _hoisted_32 = {
  key: 0,
  class: "bz-batch__diff"
};
const _hoisted_33 = {
  key: 1,
  class: "bz-batch__diff bz-batch__diff--ok"
};
const _hoisted_34 = { class: "bz-batch__ops" };
const _hoisted_35 = {
  key: 0,
  class: "bz-skeleton"
};
const _hoisted_36 = {
  key: 1,
  class: "bz-state bz-state--error"
};
const _hoisted_37 = { class: "bz-state__sub" };
const _hoisted_38 = {
  key: 2,
  class: "bz-state"
};
const _hoisted_39 = { class: "bz-state__title" };
const _hoisted_40 = { class: "bz-state__sub" };
const _hoisted_41 = { class: "bz-state__ops" };
const _hoisted_42 = { class: "bz-card__top" };
const _hoisted_43 = { class: "bz-card__id" };
const _hoisted_44 = { class: "bz-card__team" };
const _hoisted_45 = { class: "bz-card__dept" };
const _hoisted_46 = { class: "bz-card__plan" };
const _hoisted_47 = ["onClick"];
const _hoisted_48 = {
  key: 1,
  class: "bz-card__noplan"
};
const _hoisted_49 = { class: "bz-card__batch" };
const _hoisted_50 = { class: "bz-card__nums" };
const _hoisted_51 = { class: "bz-card__learn" };
const _hoisted_52 = { class: "bz-card__learnitem" };
const _hoisted_53 = { class: "bz-card__learnitem" };
const _hoisted_54 = { class: "bz-card__learnitem" };
const _hoisted_55 = { class: "bz-card__acts" };
const _hoisted_56 = ["disabled", "onClick"];
const _hoisted_57 = ["disabled", "onClick"];
const _hoisted_58 = ["onClick"];
const _hoisted_59 = { class: "bz-card__must" };
const _hoisted_60 = { class: "bz-pager" };
const _hoisted_61 = { class: "bz-modal__text" };
const _hoisted_62 = { class: "bz-modal__text" };
const _hoisted_63 = { class: "bz-modal__text" };
const _hoisted_64 = { class: "bz-modal__text" };
const _hoisted_65 = { class: "bz-remove__list" };
const _hoisted_66 = { class: "bz-remove__batch" };
const _hoisted_67 = { class: "bz-remove__team" };
const _hoisted_68 = { class: "bz-remove__quick" };
const _hoisted_69 = ["onClick"];
const TABLE = 'lc_canxunduixiang_aqsctrain';
const PLAN_TABLE = 'lc_peixunjihua_aqsctrain';
const statCode = 'lc_bz_team_stat';
const listCode = 'lc_bz_team_list';
const optionsCode = 'lc_bz_team_options';
const removeCode = 'lc_bz_team_act_remove';
const mustCode = 'lc_bz_team_act_must';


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


const SEGMENTS = [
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

const scope = reactive({ deptId: '', deptName: '' });
const stat = reactive({
  obj_total: 0,
  grp_pending: 0,
  grp_included: 0,
  grp_removed: 0,
  person_total: 0,
  diff_rows: 0,
  diff_person: 0,
  active_num: 0,
  must_num: 0,
  team_num: 0,
  plant_num: 0
});

const status = ref('');
const team = ref('');
const plant = ref('');
const keyword = ref('');
const onlyDiff = ref(false);
const teamOptions = ref([]);
const plantOptions = ref([]);

const cards = ref([]);
const cardTotal = ref(0);
const page = ref(1);
const pageSize = ref(12);
const cardLoading = ref(false);
const cardError = ref('');
const refreshing = ref(false);
const errMsg = ref('');
const updatedAt = ref('');
const cardArea = ref(null);
const listSeq = { value: 0 };

const selectedMap = reactive({});

const add = reactive({
  visible: false,
  loading: false,
  planId: '',
  planName: '',
  batch_no: '',
  plantName: '',
  plantId: '',
  deptId: '',
  deptName: '',
  team_name: '',
  post_name: '',
  plan_person_num: null,
  is_must: '1'
});

const remove = reactive({ visible: false, loading: false, targets: [], reason: '' });

const form = reactive({ visible: false, title: '', mode: 'view', id: '', path: '' });

const scopeLabel = computed(() => {
  if (!scope.deptId) return '范围未识别（按全部可见）'
  return `${scope.deptName || '本部门'}（DEPT）`
});
const filterDirty = computed(() => !!(status.value || team.value || plant.value || keyword.value || onlyDiff.value));
const selectedIds = computed(() => Object.keys(selectedMap));
const selectedList = computed(() => Object.keys(selectedMap).map((key) => selectedMap[key]));
const selectedDiffPerson = computed(() =>
  selectedList.value.reduce((sum, item) => sum + num(item.diff_num), 0)
);
const emptyTitle = computed(() =>
  filterDirty.value ? '当前筛选没有参训对象' : '本部门还没有参训名单'
);
const emptySub = computed(() =>
  filterDirty.value
    ? '可以清除筛选看全部名单，或换个班组/厂区再查。'
    : '名单来自培训计划下达时的参训对象；这里可先「补录第一人」，批量圈人请到「参训对象圈定工作台」。'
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
  return request({ url: '/api/lc/data-service/' + code, method: 'post', data: body || {} }).then((res) => {
    if (res && res.code !== undefined && Number(res.code) !== 200) {
      throw new Error(res.msg || '服务返回异常')
    }
    return res && res.data !== undefined ? res.data : res
  })
}

function toneOf(statusText) {
  if (statusText === '待参训') return 'idle'
  if (statusText === '已纳入') return 'active'
  if (statusText === '已移出') return 'off'
  return 'idle'
}

function learnTone(row) {
  if (row.learn_state === '已移出') return 'off'
  if (row.learn_state === '未开始') return 'idle'
  return 'active'
}

function learnDoneText(row) {
  if (row.learn_done === null || row.learn_done === undefined || row.learn_done === '') return '—'
  return num(row.learn_done)
}

function isRemoved(row) {
  return row.obj_status === '已移出'
}

function diffText(row) {
  if (isRemoved(row)) return '—'
  const diff = num(row.diff_num);
  if (diff === 0) return '一致'
  return diff > 0 ? `+${diff}` : String(diff)
}

function diffTone(row) {
  if (isRemoved(row)) return 'bz-num--off'
  const diff = num(row.diff_num);
  if (diff === 0) return 'bz-num--ok'
  return 'bz-num--warn'
}

function segCount(value) {
  if (value === '') return stat.obj_total
  if (value === '待参训') return stat.grp_pending
  if (value === '已纳入') return stat.grp_included
  return stat.grp_removed
}

function isChecked(row) {
  return !!selectedMap[row.id]
}

function toggleCheck(row) {
  if (isRemoved(row)) return
  if (selectedMap[row.id]) {
    delete selectedMap[row.id];
  } else {
    selectedMap[row.id] = {
      id: row.id,
      batch_no: row.batch_no,
      team_name: row.team_name,
      obj_status: row.obj_status,
      diff_num: row.diff_num
    };
  }
}

function clearSelection() {
  Object.keys(selectedMap).forEach((key) => delete selectedMap[key]);
}

function selectPage() {
  cards.value.forEach((row) => {
    if (!isRemoved(row) && !selectedMap[row.id]) {
      selectedMap[row.id] = {
        id: row.id,
        batch_no: row.batch_no,
        team_name: row.team_name,
        obj_status: row.obj_status,
        diff_num: row.diff_num
      };
    }
  });
}

function pruneSelection() {
  const alive = {};
  cards.value.forEach((row) => {
    if (selectedMap[row.id]) alive[row.id] = selectedMap[row.id];
  });
  Object.keys(selectedMap).forEach((key) => delete selectedMap[key]);
  Object.keys(alive).forEach((key) => {
    selectedMap[key] = alive[key];
  });
}

function nowLabel() {
  const d = new Date();
  const p = (n) => String(n).padStart(2, '0');
  return `更新于 ${p(d.getHours())}:${p(d.getMinutes())}`
}

function loadScope() {
  return request({ url: '/getInfo', method: 'get' })
    .then((res) => {
      const user = (res && res.user) || {};
      scope.deptId = user.deptId ? String(user.deptId) : '';
      scope.deptName = (user.dept && user.dept.deptName) || '';
    })
    .catch(() => {
      scope.deptId = '';
      scope.deptName = '';
    })
}

function loadStat() {
  return callService(statCode, { deptId: scope.deptId }).then((data) => {
    const one = pickRows(data)[0] || {};
    Object.keys(stat).forEach((key) => {
      stat[key] = num(one[key]);
    });
  })
}

function loadOptions() {
  return callService(optionsCode, { deptId: scope.deptId })
    .then((data) => {
      const rows = pickRows(data);
      teamOptions.value = rows.filter((r) => r.option_type === 'team');
      plantOptions.value = rows.filter((r) => r.option_type === 'plant');
    })
    .catch(() => {
      teamOptions.value = [];
      plantOptions.value = [];
    })
}

function loadCards(keepSelection) {
  listSeq.value += 1;
  const seq = listSeq.value;
  cardLoading.value = true;
  cardError.value = '';
  const body = {
    deptId: scope.deptId,
    status: status.value,
    team: team.value,
    plant: plant.value,
    keyword: (keyword.value || '').trim(),
    onlyDiff: onlyDiff.value ? '1' : '0',
    page: page.value,
    perPage: pageSize.value
  };
  return callService(listCode, body)
    .then((data) => {
      if (seq !== listSeq.value) return
      cards.value = pickRows(data);
      cardTotal.value = num(data && data.total !== undefined ? data.total : cards.value.length);
      if (!keepSelection) pruneSelection();
      if (!cards.value.length && page.value > 1 && cardTotal.value > 0) {
        page.value = 1;
        return loadCards(keepSelection)
      }
      return nextTick(() => {
        if (cardArea.value) cardArea.value.scrollTop = 0;
      })
    })
    .catch((err) => {
      if (seq !== listSeq.value) return
      cardError.value = err.message || '服务不可用';
    })
    .finally(() => {
      if (seq === listSeq.value) cardLoading.value = false;
    })
}

function reloadCards() {
  return loadCards(true)
}

function refreshAll() {
  refreshing.value = true;
  errMsg.value = '';
  return loadStat()
    .then(() => Promise.all([loadOptions(), loadCards(true)]))
    .then(() => {
      updatedAt.value = nowLabel();
    })
    .catch((err) => {
      errMsg.value = err.message || '服务不可用';
    })
    .finally(() => {
      refreshing.value = false;
    })
}

function onFilterChange() {
  page.value = 1;
  clearSelection();
  loadCards(false);
}

function switchStatus(value) {
  if (status.value === value) return
  status.value = value;
  onFilterChange();
}

function showOnlyDiff() {
  onlyDiff.value = true;
  onFilterChange();
}

function clearOnlyDiff() {
  onlyDiff.value = false;
  onFilterChange();
}

function resetFilter() {
  status.value = '';
  team.value = '';
  plant.value = '';
  keyword.value = '';
  onlyDiff.value = false;
  onFilterChange();
}

function onPageChange(next) {
  page.value = next;
  loadCards(true);
}

function onSizeChange(size) {
  pageSize.value = size;
  page.value = 1;
  loadCards(true);
}

function openPlan(row) {
  if (!row.plan_id) return
  form.title = `查看计划 · ${row.plan_name || ''}`;
  form.path = `/app/${appKey.value}/dynamic/${PLAN_TABLE}/form`;
  form.mode = 'view';
  form.id = row.plan_id;
  form.visible = true;
}

function openObject(row) {
  form.title = `查看参训对象 · ${row.batch_no || ''}`;
  form.path = `/app/${appKey.value}/dynamic/${TABLE}/form`;
  form.mode = 'view';
  form.id = row.id;
  form.visible = true;
}

function openAdd(row) {
  add.visible = true;
  add.loading = false;
  add.planId = row ? row.plan_id || '' : '';
  add.planName = row ? row.plan_name || '' : '';
  add.batch_no = row ? row.batch_no || '' : '';
  add.plantId = row ? row.plant_id || '' : '';
  add.plantName = row ? row.plant_name || '' : '';
  add.deptId = row ? row.dept_id || '' : '';
  add.deptName = row ? row.dept_name || '' : '';
  add.team_name = row ? row.team_name || '' : '';
  add.post_name = '';
  add.plan_person_num = null;
  add.is_must = '1';
}

function currentStamp() {
  const d = new Date();
  const p = (n) => String(n).padStart(2, '0');
  return `${d.getFullYear()}-${p(d.getMonth() + 1)}-${p(d.getDate())} ${p(d.getHours())}:${p(d.getMinutes())}:${p(d.getSeconds())}`
}

function submitAdd() {
  if (!add.team_name || !String(add.team_name).trim()) {
    ElMessage.warning('请填写班组');
    return
  }
  if (!add.plan_person_num || num(add.plan_person_num) < 1) {
    ElMessage.warning('请填写应参训人数（≥1）');
    return
  }
  add.loading = true;
  const stamp = currentStamp();
  const payload = {
    batch_no: add.batch_no,
    plant_name: add.plantId,
    dept_ref: add.deptId,
    post_name: add.post_name,
    team_name: add.team_name,
    plan_person_num: num(add.plan_person_num),
    is_must: add.is_must,
    obj_status: '待参训',
    include_time: stamp
  };
  return request({ url: `/lowCode/data/${TABLE}`, method: 'post', data: payload })
    .then((res) => {
      if (!res || Number(res.code) !== 200) {
        throw new Error((res && res.msg) || '新增失败')
      }
      const newId = res.data && res.data.id ? res.data.id : res.data;
      if (!add.planId) return null
      return request({
        url: '/lowCode/data/relations/bind',
        method: 'post',
        data: {
          mainTable: PLAN_TABLE,
          mainId: add.planId,
          fieldName: 'trainees',
          relateTable: TABLE,
          relateId: newId
        }
      }).then((bind) => {
        if (bind && bind.code !== undefined && Number(bind.code) !== 200) {
          throw new Error(`对象已新增，但挂到计划失败：${bind.msg || ''}`)
        }
        return bind
      })
    })
    .then(() => {
      ElMessage.success('已补录 1 条待参训对象');
      add.visible = false;
      return refreshAll()
    })
    .catch((err) => {
      ElMessage.error(err.message || '补录失败');
    })
    .finally(() => {
      add.loading = false;
    })
}

function removeTargetOf(id) {
  const key = String(id);
  if (selectedMap[key]) return selectedMap[key]
  const row = cards.value.find((item) => String(item.id) === key);
  if (row) {
    return { id: row.id, batch_no: row.batch_no, team_name: row.team_name, obj_status: row.obj_status, diff_num: row.diff_num }
  }
  return { id: key, batch_no: '', team_name: '', obj_status: '', diff_num: 0 }
}

function openRemove(ids) {
  remove.targets = ids.map((id) => removeTargetOf(id));
  remove.reason = '';
  remove.visible = true;
}

function submitRemove() {
  const reason = (remove.reason || '').trim();
  if (reason.length < 2) {
    ElMessage.warning('移出原因必填（至少 2 个字）');
    return
  }
  const ids = remove.targets.map((item) => item.id).join(',');
  ElMessageBox.confirm(
    `确认移出 ${remove.targets.length} 条参训对象？移出后不计完成率分母，原因会被保留可回查。`,
    '移出确认',
    { type: 'warning', confirmButtonText: '确认移出', cancelButtonText: '再看看' }
  )
    .then(() => {
      remove.loading = true;
      return callService(removeCode, { ids, reason }).then((data) => {
        const affected = num(data);
        if (affected < remove.targets.length) {
          ElMessage.warning(`已移出 ${affected} 条，其余 ${remove.targets.length - affected} 条已移出被跳过`);
        } else {
          ElMessage.success(`已移出 ${affected} 条`);
        }
        remove.visible = false;
        remove.targets = [];
        clearSelection();
        page.value = 1;
        return refreshAll()
      })
    })
    .catch((err) => {
      if (err === 'cancel' || err === 'close') return
      ElMessage.error((err && err.message) || '移出失败');
    })
    .finally(() => {
      remove.loading = false;
    });
}

function onMustChange(row) {
  const next = row.is_must === '1' ? '0' : '1';
  const label = next === '1' ? '设为必修' : '改为选修';
  ElMessageBox.confirm(
    `确认把「${row.batch_no} · ${row.team_name}」${label}？只改这一条对象，不影响同批次其它行。`,
    '必修标记确认',
    { type: 'warning', confirmButtonText: '确认', cancelButtonText: '取消' }
  )
    .then(() => {
      return callService(mustCode, { objId: row.id, must: next }).then((data) => {
        const affected = num(data);
        if (affected < 1) {
          ElMessage.warning('该对象状态已变化，已重新加载');
        } else {
          row.is_must = next;
          ElMessage.success(label + '成功');
        }
        return loadCards(true)
      })
    })
    .catch((err) => {
      if (err === 'cancel' || err === 'close') return
      ElMessage.error((err && err.message) || '切换失败，已恢复原值');
    });
}

function urgeTip() {
  ElMessage.info('M06 参训对象没有催办字段，本页只做页面标记与站内提醒说明，不写库；要留痕需补字段。');
}

function onFormSaved() {
  form.visible = false;
  refreshAll();
}

onMounted(() => {
  loadScope()
    .then(() => refreshAll())
    .catch((err) => {
      errMsg.value = err.message || '初始化失败';
    });
});

return (_ctx, _cache) => {
  const _component_el_button = resolveComponent("el-button");
  const _component_el_alert = resolveComponent("el-alert");
  const _component_el_option = resolveComponent("el-option");
  const _component_el_select = resolveComponent("el-select");
  const _component_el_input = resolveComponent("el-input");
  const _component_el_checkbox = resolveComponent("el-checkbox");
  const _component_el_switch = resolveComponent("el-switch");
  const _component_el_pagination = resolveComponent("el-pagination");
  const _component_el_form_item = resolveComponent("el-form-item");
  const _component_el_input_number = resolveComponent("el-input-number");
  const _component_el_form = resolveComponent("el-form");
  const _component_el_dialog = resolveComponent("el-dialog");
  const _component_dynamic_renderer = resolveComponent("dynamic-renderer");

  return (openBlock(), createElementBlock("div", _hoisted_1, [
    createElementVNode("header", _hoisted_2, [
      createElementVNode("div", _hoisted_3, [
        _cache[17] || (_cache[17] = createElementVNode("h1", { class: "bz-head__title" }, "班组督学工作台", -1)),
        _cache[18] || (_cache[18] = createElementVNode("p", { class: "bz-head__sub" }, "按待参训 / 已纳入 / 已移出三段看本部门参训名单，卡内补录、移出留原因、纠必修标记，并按计划课程看学习进度", -1)),
        createElementVNode("div", _hoisted_4, [
          createElementVNode("span", _hoisted_5, toDisplayString(scopeLabel.value), 1),
          _cache[16] || (_cache[16] = createElementVNode("span", { class: "bz-scope__hint" }, "数据范围 DEPT：只看本部门及下级部门的参训对象", -1))
        ])
      ]),
      createElementVNode("div", _hoisted_6, [
        createElementVNode("div", _hoisted_7, [
          _cache[19] || (_cache[19] = createElementVNode("span", { class: "bz-kpi__label" }, "应参训人数", -1)),
          createElementVNode("b", _hoisted_8, toDisplayString(num(stat.person_total)), 1),
          createElementVNode("span", _hoisted_9, "未移出名单合计 · " + toDisplayString(num(stat.active_num)) + " 人在册", 1)
        ]),
        createElementVNode("div", _hoisted_10, [
          _cache[20] || (_cache[20] = createElementVNode("span", { class: "bz-kpi__label" }, "名单差异", -1)),
          createElementVNode("b", _hoisted_11, toDisplayString(num(stat.diff_rows)), 1),
          createElementVNode("span", _hoisted_12, "条人数不符 · 差额合计 " + toDisplayString(num(stat.diff_person)), 1)
        ]),
        createElementVNode("div", _hoisted_13, [
          _cache[21] || (_cache[21] = createElementVNode("span", { class: "bz-kpi__label" }, "待纳入", -1)),
          createElementVNode("b", _hoisted_14, toDisplayString(num(stat.grp_pending)), 1),
          _cache[22] || (_cache[22] = createElementVNode("span", { class: "bz-kpi__foot" }, "待参训对象行", -1))
        ]),
        createElementVNode("div", _hoisted_15, [
          _cache[23] || (_cache[23] = createElementVNode("span", { class: "bz-kpi__label" }, "已移出", -1)),
          createElementVNode("b", _hoisted_16, toDisplayString(num(stat.grp_removed)), 1),
          _cache[24] || (_cache[24] = createElementVNode("span", { class: "bz-kpi__foot" }, "保留原因可追溯", -1))
        ])
      ]),
      createElementVNode("div", _hoisted_17, [
        createElementVNode("span", _hoisted_18, toDisplayString(updatedAt.value), 1),
        createVNode(_component_el_button, {
          class: "bz-refresh",
          size: "small",
          loading: refreshing.value,
          onClick: refreshAll
        }, {
          default: withCtx(() => [...(_cache[25] || (_cache[25] = [
            createTextVNode("刷新", -1)
          ]))]),
          _: 1
        }, 8, ["loading"])
      ])
    ]),
    (errMsg.value)
      ? (openBlock(), createBlock(_component_el_alert, {
          key: 0,
          class: "bz-alert",
          type: "error",
          closable: false,
          "show-icon": ""
        }, {
          title: withCtx(() => [
            createElementVNode("span", _hoisted_19, "数据加载失败：" + toDisplayString(errMsg.value), 1),
            createVNode(_component_el_button, {
              link: "",
              type: "primary",
              onClick: refreshAll
            }, {
              default: withCtx(() => [...(_cache[26] || (_cache[26] = [
                createTextVNode("重试", -1)
              ]))]),
              _: 1
            })
          ]),
          _: 1
        }))
      : createCommentVNode("", true),
    createElementVNode("div", _hoisted_20, [
      (num(stat.diff_rows) > 0)
        ? (openBlock(), createElementBlock("div", _hoisted_21, [
            _cache[32] || (_cache[32] = createElementVNode("span", { class: "bz-advice__icon" }, "!", -1)),
            createElementVNode("span", _hoisted_22, [
              _cache[27] || (_cache[27] = createTextVNode(" 本部门有 ", -1)),
              createElementVNode("b", null, toDisplayString(num(stat.diff_rows)), 1),
              _cache[28] || (_cache[28] = createTextVNode(" 条对象行的应参训人数与在册账号数不符，合计差 ", -1)),
              createElementVNode("b", null, toDisplayString(num(stat.diff_person)), 1),
              _cache[29] || (_cache[29] = createTextVNode(" 人；差额为正可能是漏录、为负可能是重复录或已离岗未移出。 ", -1))
            ]),
            (!onlyDiff.value)
              ? (openBlock(), createBlock(_component_el_button, {
                  key: 0,
                  class: "bz-advice__btn",
                  size: "small",
                  onClick: showOnlyDiff
                }, {
                  default: withCtx(() => [...(_cache[30] || (_cache[30] = [
                    createTextVNode("只看差异行", -1)
                  ]))]),
                  _: 1
                }))
              : (openBlock(), createBlock(_component_el_button, {
                  key: 1,
                  class: "bz-advice__btn",
                  size: "small",
                  onClick: clearOnlyDiff
                }, {
                  default: withCtx(() => [...(_cache[31] || (_cache[31] = [
                    createTextVNode("看全部名单", -1)
                  ]))]),
                  _: 1
                }))
          ]))
        : createCommentVNode("", true),
      createElementVNode("section", _hoisted_23, [
        createElementVNode("div", _hoisted_24, [
          (openBlock(), createElementBlock(Fragment, null, renderList(SEGMENTS, (seg) => {
            return createElementVNode("button", {
              key: seg.key,
              class: normalizeClass(["bz-seg__item", { 'is-active': status.value === seg.value }]),
              type: "button",
              onClick: $event => (switchStatus(seg.value))
            }, [
              createElementVNode("span", _hoisted_26, toDisplayString(seg.label), 1),
              createElementVNode("b", _hoisted_27, toDisplayString(num(segCount(seg.value))), 1)
            ], 10, _hoisted_25)
          }), 64))
        ]),
        createElementVNode("div", _hoisted_28, [
          createVNode(_component_el_select, {
            modelValue: team.value,
            "onUpdate:modelValue": _cache[0] || (_cache[0] = $event => ((team).value = $event)),
            class: "bz-select",
            size: "small",
            clearable: "",
            placeholder: "全部班组",
            onChange: onFilterChange
          }, {
            default: withCtx(() => [
              (openBlock(true), createElementBlock(Fragment, null, renderList(teamOptions.value, (item) => {
                return (openBlock(), createBlock(_component_el_option, {
                  key: item.option_value,
                  label: `${item.option_label}（${item.option_num}）`,
                  value: item.option_value
                }, null, 8, ["label", "value"]))
              }), 128))
            ]),
            _: 1
          }, 8, ["modelValue"]),
          createVNode(_component_el_select, {
            modelValue: plant.value,
            "onUpdate:modelValue": _cache[1] || (_cache[1] = $event => ((plant).value = $event)),
            class: "bz-select",
            size: "small",
            clearable: "",
            placeholder: "全部厂区",
            onChange: onFilterChange
          }, {
            default: withCtx(() => [
              (openBlock(true), createElementBlock(Fragment, null, renderList(plantOptions.value, (item) => {
                return (openBlock(), createBlock(_component_el_option, {
                  key: item.option_value,
                  label: `${item.option_label}（${item.option_num}）`,
                  value: item.option_value
                }, null, 8, ["label", "value"]))
              }), 128))
            ]),
            _: 1
          }, 8, ["modelValue"]),
          createVNode(_component_el_input, {
            modelValue: keyword.value,
            "onUpdate:modelValue": _cache[2] || (_cache[2] = $event => ((keyword).value = $event)),
            class: "bz-search",
            size: "small",
            clearable: "",
            placeholder: "搜批次 / 班组 / 岗位 / 计划名",
            onKeyup: withKeys(onFilterChange, ["enter"]),
            onClear: onFilterChange
          }, null, 8, ["modelValue"]),
          createVNode(_component_el_checkbox, {
            modelValue: onlyDiff.value,
            "onUpdate:modelValue": _cache[3] || (_cache[3] = $event => ((onlyDiff).value = $event)),
            class: "bz-check",
            onChange: onFilterChange
          }, {
            default: withCtx(() => [...(_cache[33] || (_cache[33] = [
              createTextVNode("只看差异行", -1)
            ]))]),
            _: 1
          }, 8, ["modelValue"]),
          createVNode(_component_el_button, {
            link: "",
            type: "primary",
            class: "bz-reset",
            onClick: resetFilter
          }, {
            default: withCtx(() => [...(_cache[34] || (_cache[34] = [
              createTextVNode("重置", -1)
            ]))]),
            _: 1
          })
        ])
      ]),
      createElementVNode("section", _hoisted_29, [
        createElementVNode("div", _hoisted_30, [
          createElementVNode("span", _hoisted_31, [
            _cache[35] || (_cache[35] = createTextVNode("已选 ", -1)),
            createElementVNode("b", null, toDisplayString(selectedIds.value.length), 1),
            _cache[36] || (_cache[36] = createTextVNode(" 条", -1))
          ]),
          (selectedDiffPerson.value !== 0)
            ? (openBlock(), createElementBlock("span", _hoisted_32, "所选差额合计 " + toDisplayString(selectedDiffPerson.value) + " 人", 1))
            : (openBlock(), createElementBlock("span", _hoisted_33, "所选行人数与在册一致"))
        ]),
        createElementVNode("div", _hoisted_34, [
          createVNode(_component_el_button, {
            size: "small",
            disabled: !cards.value.length,
            onClick: selectPage
          }, {
            default: withCtx(() => [...(_cache[37] || (_cache[37] = [
              createTextVNode("全选本页", -1)
            ]))]),
            _: 1
          }, 8, ["disabled"]),
          createVNode(_component_el_button, {
            size: "small",
            disabled: !selectedIds.value.length,
            onClick: clearSelection
          }, {
            default: withCtx(() => [...(_cache[38] || (_cache[38] = [
              createTextVNode("清空选择", -1)
            ]))]),
            _: 1
          }, 8, ["disabled"]),
          createVNode(_component_el_button, {
            class: "bz-batch__remove",
            type: "primary",
            size: "small",
            disabled: !selectedIds.value.length,
            onClick: _cache[4] || (_cache[4] = $event => (openRemove(selectedIds.value.slice())))
          }, {
            default: withCtx(() => [...(_cache[39] || (_cache[39] = [
              createTextVNode(" 批量移出 ", -1)
            ]))]),
            _: 1
          }, 8, ["disabled"])
        ])
      ]),
      createElementVNode("section", {
        ref_key: "cardArea",
        ref: cardArea,
        class: normalizeClass(["bz-cards", { 'is-busy': cardLoading.value && cards.value.length > 0 }])
      }, [
        (cardLoading.value && !cards.value.length)
          ? (openBlock(), createElementBlock("div", _hoisted_35, [
              (openBlock(), createElementBlock(Fragment, null, renderList(6, (n) => {
                return createElementVNode("div", {
                  key: n,
                  class: "bz-skeleton__card"
                }, [...(_cache[40] || (_cache[40] = [
                  createElementVNode("div", { class: "bz-skeleton__line bz-skeleton__line--title" }, null, -1),
                  createElementVNode("div", { class: "bz-skeleton__line" }, null, -1),
                  createElementVNode("div", { class: "bz-skeleton__line bz-skeleton__line--short" }, null, -1)
                ]))])
              }), 64))
            ]))
          : (cardError.value)
            ? (openBlock(), createElementBlock("div", _hoisted_36, [
                _cache[42] || (_cache[42] = createElementVNode("p", { class: "bz-state__title" }, "名单加载失败", -1)),
                createElementVNode("p", _hoisted_37, toDisplayString(cardError.value), 1),
                createVNode(_component_el_button, {
                  size: "small",
                  type: "primary",
                  onClick: reloadCards
                }, {
                  default: withCtx(() => [...(_cache[41] || (_cache[41] = [
                    createTextVNode("重试", -1)
                  ]))]),
                  _: 1
                })
              ]))
            : (!cards.value.length)
              ? (openBlock(), createElementBlock("div", _hoisted_38, [
                  createElementVNode("p", _hoisted_39, toDisplayString(emptyTitle.value), 1),
                  createElementVNode("p", _hoisted_40, toDisplayString(emptySub.value), 1),
                  createElementVNode("div", _hoisted_41, [
                    (filterDirty.value)
                      ? (openBlock(), createBlock(_component_el_button, {
                          key: 0,
                          size: "small",
                          onClick: resetFilter
                        }, {
                          default: withCtx(() => [...(_cache[43] || (_cache[43] = [
                            createTextVNode("清除筛选", -1)
                          ]))]),
                          _: 1
                        }))
                      : (openBlock(), createBlock(_component_el_button, {
                          key: 1,
                          size: "small",
                          onClick: _cache[5] || (_cache[5] = $event => (openAdd(null)))
                        }, {
                          default: withCtx(() => [...(_cache[44] || (_cache[44] = [
                            createTextVNode("补录第一人", -1)
                          ]))]),
                          _: 1
                        })),
                    createVNode(_component_el_button, {
                      size: "small",
                      onClick: refreshAll
                    }, {
                      default: withCtx(() => [...(_cache[45] || (_cache[45] = [
                        createTextVNode("刷新", -1)
                      ]))]),
                      _: 1
                    })
                  ])
                ]))
              : (openBlock(true), createElementBlock(Fragment, { key: 3 }, renderList(cards.value, (row) => {
                  return (openBlock(), createElementBlock("article", {
                    key: row.id,
                    class: normalizeClass(["bz-card", {
            'is-removed': isRemoved(row),
            'is-checked': isChecked(row),
            'is-diff': num(row.diff_num) > 0
          }])
                  }, [
                    createElementVNode("div", _hoisted_42, [
                      createVNode(_component_el_checkbox, {
                        class: "bz-card__check",
                        "model-value": isChecked(row),
                        disabled: isRemoved(row),
                        onChange: $event => (toggleCheck(row))
                      }, null, 8, ["model-value", "disabled", "onChange"]),
                      createElementVNode("div", _hoisted_43, [
                        createElementVNode("b", _hoisted_44, toDisplayString(row.team_name || '未填班组'), 1),
                        createElementVNode("span", _hoisted_45, toDisplayString(row.dept_name || '—') + " · " + toDisplayString(row.post_name || '未填岗位'), 1)
                      ]),
                      createElementVNode("span", {
                        class: normalizeClass(["bz-tag", `bz-tag--${toneOf(row.obj_status)}`])
                      }, toDisplayString(row.obj_status), 3)
                    ]),
                    createElementVNode("div", _hoisted_46, [
                      (row.plan_id)
                        ? (openBlock(), createElementBlock("button", {
                            key: 0,
                            class: "bz-link",
                            type: "button",
                            onClick: $event => (openPlan(row))
                          }, toDisplayString(row.plan_name || '未命名计划'), 9, _hoisted_47))
                        : (openBlock(), createElementBlock("span", _hoisted_48, "未关联计划（可去「参训对象圈定工作台」圈定）")),
                      createElementVNode("span", _hoisted_49, "批次 " + toDisplayString(row.batch_no) + " · " + toDisplayString(row.plant_name || '未填厂区'), 1)
                    ]),
                    createElementVNode("ul", _hoisted_50, [
                      createElementVNode("li", null, [
                        _cache[46] || (_cache[46] = createElementVNode("span", null, "应参训", -1)),
                        createElementVNode("b", null, toDisplayString(num(row.plan_person_num)), 1)
                      ]),
                      createElementVNode("li", null, [
                        _cache[47] || (_cache[47] = createElementVNode("span", null, "在册", -1)),
                        createElementVNode("b", null, toDisplayString(num(row.user_num)), 1)
                      ]),
                      createElementVNode("li", null, [
                        _cache[48] || (_cache[48] = createElementVNode("span", null, "差异", -1)),
                        createElementVNode("b", {
                          class: normalizeClass(diffTone(row))
                        }, toDisplayString(diffText(row)), 3)
                      ])
                    ]),
                    createElementVNode("div", _hoisted_51, [
                      createElementVNode("span", _hoisted_52, [
                        _cache[49] || (_cache[49] = createTextVNode("应学 ", -1)),
                        createElementVNode("b", null, toDisplayString(num(row.course_num)), 1),
                        _cache[50] || (_cache[50] = createTextVNode(" 门", -1))
                      ]),
                      createElementVNode("span", _hoisted_53, [
                        _cache[51] || (_cache[51] = createTextVNode("已完成 ", -1)),
                        createElementVNode("b", null, toDisplayString(learnDoneText(row)), 1)
                      ]),
                      createElementVNode("span", _hoisted_54, "最近学习 " + toDisplayString(row.learn_last || '—'), 1),
                      createElementVNode("i", {
                        class: normalizeClass(["bz-tag", `bz-tag--${learnTone(row)}`])
                      }, toDisplayString(row.learn_state), 3)
                    ]),
                    createElementVNode("div", _hoisted_55, [
                      createElementVNode("button", {
                        class: "bz-act bz-act--add",
                        type: "button",
                        disabled: isRemoved(row),
                        onClick: $event => (openAdd(row))
                      }, "补录", 8, _hoisted_56),
                      createElementVNode("button", {
                        class: "bz-act bz-act--remove",
                        type: "button",
                        disabled: isRemoved(row),
                        onClick: $event => (openRemove([row.id]))
                      }, "移出", 8, _hoisted_57),
                      createElementVNode("button", {
                        class: "bz-act bz-act--urge",
                        type: "button",
                        disabled: "",
                        title: "M06 无催办字段，本页只做页面标记与站内提醒",
                        onClick: urgeTip
                      }, "催办"),
                      createElementVNode("button", {
                        class: "bz-act bz-act--view",
                        type: "button",
                        onClick: $event => (openObject(row))
                      }, "查看对象", 8, _hoisted_58),
                      createElementVNode("div", _hoisted_59, [
                        _cache[52] || (_cache[52] = createElementVNode("span", { class: "bz-card__mustlabel" }, "是否必修", -1)),
                        createVNode(_component_el_switch, {
                          "model-value": row.is_must === '1',
                          disabled: isRemoved(row),
                          size: "small",
                          "inline-prompt": "",
                          "active-text": "必修",
                          "inactive-text": "选修",
                          onChange: $event => (onMustChange(row))
                        }, null, 8, ["model-value", "disabled", "onChange"])
                      ])
                    ])
                  ], 2))
                }), 128))
      ], 2),
      createElementVNode("footer", _hoisted_60, [
        _cache[53] || (_cache[53] = createElementVNode("span", { class: "bz-pager__hint" }, "排序：待参训 → 已纳入 → 已移出，再按人数差异从大到小", -1)),
        createVNode(_component_el_pagination, {
          background: "",
          layout: "total, sizes, prev, pager, next",
          total: cardTotal.value,
          "current-page": page.value,
          "page-size": pageSize.value,
          "page-sizes": [12, 24],
          onCurrentChange: onPageChange,
          onSizeChange: onSizeChange
        }, null, 8, ["total", "current-page", "page-size"])
      ])
    ]),
    createVNode(_component_el_dialog, {
      modelValue: add.visible,
      "onUpdate:modelValue": _cache[11] || (_cache[11] = $event => ((add.visible) = $event)),
      title: "补录参训对象",
      width: "640px",
      "append-to-body": "",
      "destroy-on-close": ""
    }, {
      footer: withCtx(() => [
        createVNode(_component_el_button, {
          size: "small",
          onClick: _cache[10] || (_cache[10] = $event => (add.visible = false))
        }, {
          default: withCtx(() => [...(_cache[54] || (_cache[54] = [
            createTextVNode("取消", -1)
          ]))]),
          _: 1
        }),
        createVNode(_component_el_button, {
          size: "small",
          type: "primary",
          loading: add.loading,
          onClick: submitAdd
        }, {
          default: withCtx(() => [...(_cache[55] || (_cache[55] = [
            createTextVNode("保存并刷新", -1)
          ]))]),
          _: 1
        }, 8, ["loading"])
      ]),
      default: withCtx(() => [
        _cache[56] || (_cache[56] = createElementVNode("p", { class: "bz-modal__tip" }, " 批次与厂区按当前卡片预填（补录沿用同批次同厂区），只需补岗位与人数；保存后新行落在「待参训」段并挂到所属计划下。 ", -1)),
        createVNode(_component_el_form, {
          "label-width": "96px",
          size: "small"
        }, {
          default: withCtx(() => [
            createVNode(_component_el_form_item, { label: "所属计划" }, {
              default: withCtx(() => [
                createElementVNode("span", _hoisted_61, toDisplayString(add.planName || '未关联计划（仅新增对象，不挂计划）'), 1)
              ]),
              _: 1
            }),
            createVNode(_component_el_form_item, { label: "参训批次" }, {
              default: withCtx(() => [
                createElementVNode("span", _hoisted_62, toDisplayString(add.batch_no || '—'), 1)
              ]),
              _: 1
            }),
            createVNode(_component_el_form_item, { label: "厂区" }, {
              default: withCtx(() => [
                createElementVNode("span", _hoisted_63, toDisplayString(add.plantName || '—'), 1)
              ]),
              _: 1
            }),
            createVNode(_component_el_form_item, { label: "部门" }, {
              default: withCtx(() => [
                createElementVNode("span", _hoisted_64, toDisplayString(add.deptName || '—'), 1)
              ]),
              _: 1
            }),
            createVNode(_component_el_form_item, { label: "班组" }, {
              default: withCtx(() => [
                createVNode(_component_el_input, {
                  modelValue: add.team_name,
                  "onUpdate:modelValue": _cache[6] || (_cache[6] = $event => ((add.team_name) = $event)),
                  maxlength: "50",
                  placeholder: "默认沿用当前卡片的班组"
                }, null, 8, ["modelValue"])
              ]),
              _: 1
            }),
            createVNode(_component_el_form_item, { label: "岗位" }, {
              default: withCtx(() => [
                createVNode(_component_el_input, {
                  modelValue: add.post_name,
                  "onUpdate:modelValue": _cache[7] || (_cache[7] = $event => ((add.post_name) = $event)),
                  maxlength: "50",
                  placeholder: "选填，例如：电气维修工"
                }, null, 8, ["modelValue"])
              ]),
              _: 1
            }),
            createVNode(_component_el_form_item, { label: "应参训人数" }, {
              default: withCtx(() => [
                createVNode(_component_el_input_number, {
                  modelValue: add.plan_person_num,
                  "onUpdate:modelValue": _cache[8] || (_cache[8] = $event => ((add.plan_person_num) = $event)),
                  min: 1,
                  max: 9999,
                  "controls-position": "right",
                  placeholder: "必填"
                }, null, 8, ["modelValue"])
              ]),
              _: 1
            }),
            createVNode(_component_el_form_item, { label: "是否必修" }, {
              default: withCtx(() => [
                createVNode(_component_el_switch, {
                  modelValue: add.is_must,
                  "onUpdate:modelValue": _cache[9] || (_cache[9] = $event => ((add.is_must) = $event)),
                  "active-value": "1",
                  "inactive-value": "0"
                }, null, 8, ["modelValue"])
              ]),
              _: 1
            })
          ]),
          _: 1
        })
      ]),
      _: 1
    }, 8, ["modelValue"]),
    createVNode(_component_el_dialog, {
      modelValue: remove.visible,
      "onUpdate:modelValue": _cache[14] || (_cache[14] = $event => ((remove.visible) = $event)),
      title: "移出参训对象",
      width: "560px",
      "append-to-body": "",
      "destroy-on-close": ""
    }, {
      footer: withCtx(() => [
        createVNode(_component_el_button, {
          size: "small",
          onClick: _cache[13] || (_cache[13] = $event => (remove.visible = false))
        }, {
          default: withCtx(() => [...(_cache[57] || (_cache[57] = [
            createTextVNode("取消", -1)
          ]))]),
          _: 1
        }),
        createVNode(_component_el_button, {
          size: "small",
          type: "primary",
          loading: remove.loading,
          onClick: submitRemove
        }, {
          default: withCtx(() => [
            createTextVNode(" 确认移出（" + toDisplayString(remove.targets.length) + " 条） ", 1)
          ]),
          _: 1
        }, 8, ["loading"])
      ]),
      default: withCtx(() => [
        _cache[58] || (_cache[58] = createElementVNode("p", { class: "bz-modal__tip bz-modal__tip--warn" }, " 移出不删除记录：写「已移出」状态、移出时间与原因，移出后不计完成率分母，可在「已移出」段按原因回查。 ", -1)),
        createElementVNode("div", _hoisted_65, [
          (openBlock(true), createElementBlock(Fragment, null, renderList(remove.targets, (item) => {
            return (openBlock(), createElementBlock("div", {
              key: item.id,
              class: "bz-remove__row"
            }, [
              createElementVNode("span", _hoisted_66, toDisplayString(item.batch_no), 1),
              createElementVNode("span", _hoisted_67, toDisplayString(item.team_name), 1),
              createElementVNode("span", {
                class: normalizeClass(["bz-tag", `bz-tag--${toneOf(item.obj_status)}`])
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
                  "onUpdate:modelValue": _cache[12] || (_cache[12] = $event => ((remove.reason) = $event)),
                  type: "textarea",
                  rows: 3,
                  maxlength: "200",
                  "show-word-limit": "",
                  placeholder: "必填：岗位调整 / 离职 / 转岗 / 重复录入等，将写入 remove_reason 供追溯"
                }, null, 8, ["modelValue"]),
                createElementVNode("div", _hoisted_68, [
                  (openBlock(), createElementBlock(Fragment, null, renderList(REASONS, (word) => {
                    return createElementVNode("button", {
                      key: word,
                      class: "bz-chip",
                      type: "button",
                      onClick: $event => (remove.reason = word)
                    }, toDisplayString(word), 9, _hoisted_69)
                  }), 64))
                ])
              ]),
              _: 1
            })
          ]),
          _: 1
        })
      ]),
      _: 1
    }, 8, ["modelValue"]),
    createVNode(_component_el_dialog, {
      modelValue: form.visible,
      "onUpdate:modelValue": _cache[15] || (_cache[15] = $event => ((form.visible) = $event)),
      title: form.title,
      width: "80%",
      top: "5vh",
      "append-to-body": "",
      "destroy-on-close": ""
    }, {
      default: withCtx(() => [
        _cache[59] || (_cache[59] = createElementVNode("p", { class: "bz-modal__tip" }, "计划与对象明细在平台生成表单里维护，本页不自写增删改表单，也不直接改这两个模型的主记录。", -1)),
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
const Page = /*#__PURE__*/_export_sfc(_sfc_main, [['__scopeId',"data-v-697ebc56"]]);

export { Page, Page as default };
