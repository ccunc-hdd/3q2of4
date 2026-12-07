const { computed, reactive, ref, onMounted, resolveComponent, resolveDirective, openBlock, createElementBlock, createElementVNode, toDisplayString, createVNode, withCtx, unref, createTextVNode, Fragment, renderList, normalizeClass, withKeys, createBlock, withModifiers, normalizeStyle, createCommentVNode, withDirectives, nextTick  } = window.__HC_VUE__ || {};
const { useRoute, useRouter  } = window.__HC_VUE_ROUTER__ || {};

const _export_sfc = (sfc, props) => {
  const target = sfc.__vccOpts || sfc;
  for (const [key, val] of props) {
    target[key] = val;
  }
  return target;
};

const _hoisted_1 = {
  class: "wd-desk",
  "data-page-archetype": "A14"
};
const _hoisted_2 = { class: "wd-band" };
const _hoisted_3 = { class: "wd-band__id" };
const _hoisted_4 = { class: "wd-band__tags" };
const _hoisted_5 = { class: "wd-chip wd-chip--dim" };
const _hoisted_6 = { class: "wd-band__nums" };
const _hoisted_7 = { class: "wd-num" };
const _hoisted_8 = { class: "wd-num__value" };
const _hoisted_9 = { class: "wd-num" };
const _hoisted_10 = { class: "wd-num__value" };
const _hoisted_11 = { class: "wd-num" };
const _hoisted_12 = { class: "wd-num__value wd-num__value--cool" };
const _hoisted_13 = { class: "wd-num wd-num--late" };
const _hoisted_14 = { class: "wd-num__value wd-num__value--hot" };
const _hoisted_15 = { class: "wd-num wd-num--wide" };
const _hoisted_16 = { class: "wd-num__value" };
const _hoisted_17 = { class: "wd-band__ops" };
const _hoisted_18 = { class: "wd-stamp" };
const _hoisted_19 = {
  key: 0,
  class: "wd-tip"
};
const _hoisted_20 = {
  key: 1,
  class: "wd-tip wd-tip--error"
};
const _hoisted_21 = { class: "wd-tip__text" };
const _hoisted_22 = { class: "wd-body" };
const _hoisted_23 = { class: "wd-master" };
const _hoisted_24 = { class: "wd-master__chips" };
const _hoisted_25 = ["aria-pressed", "onClick"];
const _hoisted_26 = { class: "wd-schip__label" };
const _hoisted_27 = { class: "wd-schip__n" };
const _hoisted_28 = { class: "wd-master__search" };
const _hoisted_29 = { class: "wd-master__bar" };
const _hoisted_30 = { class: "wd-master__scope" };
const _hoisted_31 = {
  key: 0,
  class: "wd-skel"
};
const _hoisted_32 = {
  key: 1,
  class: "wd-state",
  "data-state": "error"
};
const _hoisted_33 = { class: "wd-state__sub" };
const _hoisted_34 = {
  key: 2,
  class: "wd-state",
  "data-state": "empty"
};
const _hoisted_35 = { class: "wd-state__title" };
const _hoisted_36 = { class: "wd-state__sub" };
const _hoisted_37 = ["aria-pressed", "onClick", "onKeydown"];
const _hoisted_38 = { class: "wd-card__top" };
const _hoisted_39 = ["title"];
const _hoisted_40 = { class: "wd-card__line" };
const _hoisted_41 = { class: "wd-card__code" };
const _hoisted_42 = { class: "wd-card__range" };
const _hoisted_43 = { class: "wd-card__due" };
const _hoisted_44 = { class: "wd-card__nums" };
const _hoisted_45 = { class: "wd-mini" };
const _hoisted_46 = { class: "wd-mini" };
const _hoisted_47 = { class: "wd-mini" };
const _hoisted_48 = { class: "wd-card__prog" };
const _hoisted_49 = { class: "wd-bar" };
const _hoisted_50 = { class: "wd-card__pct" };
const _hoisted_51 = { class: "wd-master__foot" };
const _hoisted_52 = {
  key: 1,
  class: "wd-master__foottext"
};
const _hoisted_53 = { class: "wd-detail" };
const _hoisted_54 = {
  key: 0,
  class: "wd-state wd-state--big",
  "data-state": "empty"
};
const _hoisted_55 = { class: "wd-detail__head" };
const _hoisted_56 = { class: "wd-detail__title" };
const _hoisted_57 = { class: "wd-detail__name" };
const _hoisted_58 = { class: "wd-detail__code" };
const _hoisted_59 = { class: "wd-detail__facts" };
const _hoisted_60 = { class: "wd-fact" };
const _hoisted_61 = { class: "wd-fact" };
const _hoisted_62 = { class: "wd-fact" };
const _hoisted_63 = { class: "wd-detail__prog" };
const _hoisted_64 = { class: "wd-bar wd-bar--wide" };
const _hoisted_65 = { class: "wd-detail__pct" };
const _hoisted_66 = { class: "wd-detail__ops" };
const _hoisted_67 = { class: "wd-detail__meta" };
const _hoisted_68 = { key: 0 };
const _hoisted_69 = { class: "wd-detail__scroll" };
const _hoisted_70 = {
  key: 0,
  class: "wd-state",
  "data-state": "error"
};
const _hoisted_71 = { class: "wd-state__sub" };
const _hoisted_72 = {
  key: 1,
  class: "wd-state",
  "data-state": "empty"
};
const _hoisted_73 = { class: "wd-modal__head" };
const _hoisted_74 = { class: "wd-modal__name" };
const TABLE = 'lc_peixunjihua_aqsctrain';
const OVERVIEW_PATH = '/dynamic/lc_peixunjihua_aqsctrain/pxjh-gk';
const PAGE_SIZE = 12;

// 每个服务编码在源码里保留一条可直接检索的请求地址，便于平台门禁解析与核对

const _sfc_main = {
  __name: 'Page',
  setup(__props) {

const request = (window.__HC_REQUEST__ || function(){ return Promise.reject(new Error("request not injected")); });
const { Refresh, Search, Reading, Warning, Document, CircleClose, DataAnalysis  } = window.ElementPlusIconsVue || {};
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
  stat: '/api/lc/data-service/lc_wdjh_stat',
  list: '/api/lc/data-service/lc_wdjh_list',
  courses: '/api/lc/data-service/lc_wdjh_courses',
  detail: '/api/lc/data-service/lc_wdjh_plan_detail'
};

const CHIPS = [
  { key: 'all', label: '全部' },
  { key: 'start', label: '待开始' },
  { key: 'doing', label: '进行中' },
  { key: 'overdue', label: '已超期' },
  { key: 'done', label: '已完成' }
];
const LANE_KEYS = ['overdue', 'doing', 'start', 'done'];
const LANE_LABEL = { start: '待开始', doing: '进行中', overdue: '已超期', done: '已完成' };

const route = useRoute();
const router = useRouter();
const appKey = computed(() => {
  const hit = (route.path || '').match(/\/app\/([^/]+)\//);
  if (hit) return hit[1]
  return window.__HC_APP_ID__ || ''
});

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

function pickRow(data) {
  if (!data) return null
  if (Array.isArray(data)) return data[0] || null
  if (Array.isArray(data.rows)) return data.rows[0] || null
  return data
}

function callService(url, body) {
  return request({ url, method: 'post', data: body || {} }).then((res) => {
    if (res && res.code !== undefined && Number(res.code) !== 200) {
      throw new Error(res.msg || '服务返回异常')
    }
    return res && res.data !== undefined ? res.data : res
  })
}

function shortDate(text) {
  if (!text) return '—'
  return String(text).replace('T', ' ').slice(0, 10)
}

function hours(value) {
  const n = Number(value);
  if (!Number.isFinite(n)) return '0'
  return String(Math.round(n * 10) / 10)
}

function pad(n) {
  return String(n).padStart(2, '0')
}

function stamp(date) {
  return `${date.getFullYear()}-${pad(date.getMonth() + 1)}-${pad(date.getDate())} ${pad(date.getHours())}:${pad(date.getMinutes())}`
}

function parseDate(text) {
  if (!text) return null
  const parts = String(text).slice(0, 10).split('-');
  if (parts.length !== 3) return null
  return new Date(Number(parts[0]), Number(parts[1]) - 1, Number(parts[2]))
}

function dayDiff(from, to) {
  if (!from || !to) return null
  const a = new Date(from.getFullYear(), from.getMonth(), from.getDate());
  const b = new Date(to.getFullYear(), to.getMonth(), to.getDate());
  return Math.round((b.getTime() - a.getTime()) / 86400000)
}

const identity = reactive({ userId: '', deptId: '', deptName: '', ready: false, error: '' });
const stat = reactive({
  lane_start: 0,
  lane_doing: 0,
  lane_overdue: 0,
  lane_done: 0,
  task_total: 0,
  overdue_num: 0,
  course_total: 0,
  must_course_total: 0,
  pending_course_total: 0
});

const filters = reactive({ status: 'all', keyword: '' });
const plans = reactive({ rows: [], total: 0, page: 1, loading: false, error: '', seq: 0 });
const courses = reactive({ rows: [], loading: false, error: '', seq: 0 });
const detail = reactive({
  train_type_name: '',
  plant_name: '',
  scope_desc: '',
  my_batch_num: 0,
  my_obj_rows: 0,
  batch_names: ''
});
const selectedId = ref('');
const refreshing = ref(false);
const updatedAt = ref('');
const masterScroll = ref(null);

const selectedPlan = computed(() => {
  const id = String(selectedId.value || '');
  if (!id) return null
  return plans.rows.find((row) => String(row.id) === id) || null
});

const filterDirty = computed(() => !!filters.keyword || filters.status !== 'all');

const statusText = computed(() => {
  const hit = CHIPS.find((chip) => chip.key === filters.status);
  return hit ? hit.label : '全部'
});

const emptyTitle = computed(() => {
  if (filters.keyword) return '当前关键字没有匹配的计划'
  if (filters.status !== 'all') return '没有' + statusText.value + '的计划'
  return '还没有被下达的培训计划'
});

const emptySub = computed(() => {
  if (filters.keyword) return '清空关键字后可以看到本人全部任务；计划名与计划编号都参与匹配。'
  if (filters.status !== 'all') return '切换上方状态看其它计划，或点左侧「全部」回到全部任务。'
  return '计划下达后按登录部门出现在这里；可以先看右侧提示确认部门是否识别正确。'
});

function laneOf(plan) {
  if (!plan) return 'start'
  const lane = String(plan.lane || '');
  if (LANE_LABEL[lane]) return lane
  if (plan.plan_status === '已关闭') return 'done'
  if (num(plan.overdue_days) > 0) return 'overdue'
  return 'doing'
}

function laneText(plan) {
  return LANE_LABEL[laneOf(plan)] || '待开始'
}

function chipCount(key) {
  if (key === 'all') return stat.task_total
  if (key === 'start') return stat.lane_start
  if (key === 'doing') return stat.lane_doing
  if (key === 'overdue') return stat.lane_overdue
  return stat.lane_done
}

function progressOf(plan) {
  if (!plan) return 0
  if (laneOf(plan) === 'done') return 100
  const value = num(plan.time_progress);
  if (value < 0) return 0
  if (value > 100) return 100
  return value
}

function daysLeft(plan) {
  const end = parseDate(plan && plan.end_date);
  if (!end) return null
  return dayDiff(new Date(), end)
}

function daysToStart(plan) {
  const start = parseDate(plan && plan.start_date);
  if (!start) return null
  return dayDiff(new Date(), start)
}

function dueText(plan) {
  if (!plan) return ''
  if (laneOf(plan) === 'done') return '完成于 ' + shortDate(plan.actual_finish_date || plan.end_date)
  if (num(plan.overdue_days) > 0) return '已超期 ' + num(plan.overdue_days) + ' 天'
  const left = daysLeft(plan);
  if (left === null) return '期限未填'
  if (left >= 0 && left <= 3) return '剩 ' + left + ' 天'
  if (left > 3) return '剩余 ' + left + ' 天'
  const start = daysToStart(plan);
  if (start !== null && start > 0) return '距开始 ' + start + ' 天'
  return '期限已过'
}

function courseName(row) {
  if (!row) return '待挂课程'
  return row.course_name || '待挂课程'
}

function courseKind(row) {
  if (!row) return '未填'
  const must = String(row.must_study || '');
  if (must === '1' || must === '是' || must === '必修') return '必修'
  if (must === '0' || must === '否' || must === '选修') return '选修'
  return row.study_type || '未填'
}

function loadIdentity() {
  identity.error = '';
  return request({ url: '/getInfo', method: 'get' })
    .then((res) => {
      const body = res && res.data && res.data.user ? res.data : res;
      const user = (body && body.user) || {};
      const dept = user.dept || {};
      identity.userId = user.id || user.userId || '';
      identity.deptId = user.deptId || dept.id || '';
      identity.deptName = dept.deptName || dept.dept_name || '';
      if (!identity.deptId) {
        identity.ready = false;
        identity.error = '无法识别登录部门（deptId 为空），本页不会展示任何计划，请重新登录或联系管理员配置部门';
        return false
      }
      identity.ready = true;
      return true
    })
    .catch((err) => {
      identity.ready = false;
      identity.error = err && err.message ? err.message : '登录信息读取失败';
      return false
    })
}

function loadStat() {
  if (!identity.deptId) return Promise.resolve()
  return callService(SERVICE_URLS.stat, { deptId: identity.deptId, userId: identity.userId })
    .then((data) => {
      const row = pickRow(data);
      if (!row) return
      Object.keys(stat).forEach((key) => {
        stat[key] = num(row[key]);
      });
    })
    .catch(() => {})
}

function listOf(status, page, perPage) {
  return callService(SERVICE_URLS.list, {
    status,
    keyword: filters.keyword,
    page,
    perPage,
    deptId: identity.deptId,
    userId: identity.userId
  })
}

function loadPlans() {
  if (!identity.deptId) return Promise.resolve()
  const seq = ++plans.seq;
  plans.loading = true;
  plans.error = '';
  let task;
  if (filters.status === 'all') {
    // 「全部」＝四次状态查询合并（每状态 100 条），前端按 超期→进行中→待开始→已完成 排序并本地分页
    task = Promise.all(LANE_KEYS.map((lane) => listOf(lane, 1, 100))).then((groups) => {
      const merged = [];
      groups.forEach((group) => {
        pickRows(group).forEach((row) => merged.push(row));
      });
      const start = (plans.page - 1) * PAGE_SIZE;
      return { rows: merged.slice(start, start + PAGE_SIZE), total: merged.length }
    });
  } else {
    task = listOf(filters.status, plans.page, PAGE_SIZE).then((data) => {
      const rows = pickRows(data);
      return { rows, total: num(data && data.total !== undefined ? data.total : rows.length) }
    });
  }
  return task
    .then((res) => {
      if (seq !== plans.seq) return
      plans.rows = res.rows;
      plans.total = res.total;
      scrollMasterTop();
      ensureSelection();
    })
    .catch((err) => {
      if (seq !== plans.seq) return
      plans.rows = [];
      plans.total = 0;
      plans.error = err && err.message ? err.message : '计划列表加载失败';
    })
    .finally(() => {
      if (seq === plans.seq) plans.loading = false;
    })
}

function ensureSelection() {
  const rows = plans.rows || [];
  if (!rows.length) {
    clearSelection();
    return
  }
  const hit = rows.find((row) => String(row.id) === String(selectedId.value));
  selectPlan(hit || rows[0]);
}

function clearSelection() {
  selectedId.value = '';
  courses.seq += 1;
  courses.rows = [];
  courses.error = '';
  courses.loading = false;
  detail.train_type_name = '';
  detail.plant_name = '';
  detail.scope_desc = '';
  detail.my_batch_num = 0;
  detail.my_obj_rows = 0;
  detail.batch_names = '';
}

function selectPlan(plan) {
  if (!plan || plan.id === undefined || plan.id === null) return
  const id = String(plan.id);
  if (id === String(selectedId.value)) return
  selectedId.value = id;
  loadCourses(id);
  loadDetail(id);
}

function loadCourses(planId) {
  const seq = ++courses.seq;
  courses.loading = true;
  courses.error = '';
  return callService(SERVICE_URLS.courses, { planId })
    .then((data) => {
      if (seq !== courses.seq) return
      courses.rows = pickRows(data);
    })
    .catch((err) => {
      if (seq !== courses.seq) return
      courses.rows = [];
      courses.error = err && err.message ? err.message : '课程清单加载失败';
    })
    .finally(() => {
      if (seq === courses.seq) courses.loading = false;
    })
}

function reloadCourses() {
  if (selectedId.value) loadCourses(selectedId.value);
}

function loadDetail(planId) {
  detail.train_type_name = '';
  detail.plant_name = '';
  detail.scope_desc = '';
  detail.my_batch_num = 0;
  detail.my_obj_rows = 0;
  detail.batch_names = '';
  return callService(SERVICE_URLS.detail, { planId, deptId: identity.deptId })
    .then((data) => {
      if (String(selectedId.value) !== String(planId)) return
      const row = pickRow(data);
      if (!row) return
      detail.train_type_name = row.train_type_name || '';
      detail.plant_name = row.plant_name || '';
      detail.scope_desc = row.scope_desc || '';
      detail.my_batch_num = num(row.my_batch_num);
      detail.my_obj_rows = num(row.my_obj_rows);
      detail.batch_names = row.batch_names || '';
    })
    .catch(() => {})
}

function refreshAll() {
  if (!identity.deptId) {
    bootIdentity();
    return Promise.resolve()
  }
  refreshing.value = true;
  return Promise.all([loadStat(), loadPlans()])
    .then(() => {
      if (selectedId.value) {
        loadCourses(selectedId.value);
        loadDetail(selectedId.value);
      }
    })
    .finally(() => {
      refreshing.value = false;
      updatedAt.value = stamp(new Date());
    })
}

function bootIdentity() {
  return loadIdentity().then((ok) => {
    if (ok) return refreshAll()
    return null
  })
}

function pickStatus(key) {
  if (filters.status === key) return
  filters.status = key;
  plans.page = 1;
  loadPlans();
}

function applyFilters() {
  plans.page = 1;
  loadPlans();
}

function resetFilter() {
  filters.keyword = '';
  filters.status = 'all';
  applyFilters();
}

function gotoPage(page) {
  plans.page = Math.max(1, num(page));
  loadPlans();
}

function scrollMasterTop() {
  nextTick(() => {
    const el = masterScroll.value;
    if (el) el.scrollTop = 0;
  });
}

const planForm = reactive({ visible: false, id: '', mode: 'view', path: '' });

function openPlanForm(plan) {
  if (!plan) return
  planForm.id = String(plan.id);
  planForm.mode = 'view';
  planForm.path = `/app/${appKey.value}/dynamic/${TABLE}/form`;
  planForm.visible = true;
}

function onPlanSaved() {
  planForm.visible = false;
  loadStat();
  loadPlans();
}

function openOverview(plan) {
  if (!plan || !plan.id) return
  router.push({ path: OVERVIEW_PATH, query: { id: plan.id } });
}

const courseModal = reactive({
  visible: false,
  row: {},
  planName: '',
  planCode: ''
});

function openCourse(row) {
  courseModal.visible = true;
  courseModal.row = row || {};
  courseModal.planName = selectedPlan.value ? selectedPlan.value.plan_name : '';
  courseModal.planCode = selectedPlan.value ? selectedPlan.value.plan_code : '';
}

function openOverviewFromModal() {
  courseModal.visible = false;
  openOverview(selectedPlan.value);
}

onMounted(() => {
  bootIdentity();
});

return (_ctx, _cache) => {
  const _component_el_icon = resolveComponent("el-icon");
  const _component_el_button = resolveComponent("el-button");
  const _component_el_input = resolveComponent("el-input");
  const _component_el_pagination = resolveComponent("el-pagination");
  const _component_el_table_column = resolveComponent("el-table-column");
  const _component_el_table = resolveComponent("el-table");
  const _component_dynamic_renderer = resolveComponent("dynamic-renderer");
  const _component_el_dialog = resolveComponent("el-dialog");
  const _component_el_descriptions_item = resolveComponent("el-descriptions-item");
  const _component_el_descriptions = resolveComponent("el-descriptions");
  const _directive_loading = resolveDirective("loading");

  return (openBlock(), createElementBlock("div", _hoisted_1, [
    createElementVNode("header", _hoisted_2, [
      createElementVNode("div", _hoisted_3, [
        _cache[10] || (_cache[10] = createElementVNode("h1", { class: "wd-band__title" }, "我的培训计划", -1)),
        _cache[11] || (_cache[11] = createElementVNode("p", { class: "wd-band__sub" }, "左侧一张计划卡＝一个本人任务，选中即在右侧看这门计划的课程清单、时间进度与培训概况入口", -1)),
        createElementVNode("div", _hoisted_4, [
          _cache[8] || (_cache[8] = createElementVNode("span", { class: "wd-chip" }, "数据范围 SELF", -1)),
          createElementVNode("span", _hoisted_5, toDisplayString(identity.deptName || '登录部门待识别'), 1),
          _cache[9] || (_cache[9] = createElementVNode("span", { class: "wd-chip wd-chip--dim" }, "时间进度 ≠ 学习完成度", -1))
        ])
      ]),
      createElementVNode("div", _hoisted_6, [
        createElementVNode("div", _hoisted_7, [
          _cache[12] || (_cache[12] = createElementVNode("span", { class: "wd-num__label" }, "本人任务", -1)),
          createElementVNode("b", _hoisted_8, toDisplayString(num(stat.task_total)), 1)
        ]),
        createElementVNode("div", _hoisted_9, [
          _cache[13] || (_cache[13] = createElementVNode("span", { class: "wd-num__label" }, "应学课程", -1)),
          createElementVNode("b", _hoisted_10, toDisplayString(num(stat.course_total)), 1)
        ]),
        createElementVNode("div", _hoisted_11, [
          _cache[14] || (_cache[14] = createElementVNode("span", { class: "wd-num__label" }, "必修课程", -1)),
          createElementVNode("b", _hoisted_12, toDisplayString(num(stat.must_course_total)), 1)
        ]),
        createElementVNode("div", _hoisted_13, [
          _cache[15] || (_cache[15] = createElementVNode("span", { class: "wd-num__label" }, "已超期", -1)),
          createElementVNode("b", _hoisted_14, toDisplayString(num(stat.overdue_num)), 1)
        ]),
        createElementVNode("div", _hoisted_15, [
          _cache[16] || (_cache[16] = createElementVNode("span", { class: "wd-num__label" }, "待学课程 / 已完成计划", -1)),
          createElementVNode("b", _hoisted_16, toDisplayString(num(stat.pending_course_total)) + " / " + toDisplayString(num(stat.lane_done)), 1)
        ])
      ]),
      createElementVNode("div", _hoisted_17, [
        createElementVNode("span", _hoisted_18, "更新于 " + toDisplayString(updatedAt.value || '—'), 1),
        createVNode(_component_el_button, {
          class: "wd-ghost",
          size: "small",
          loading: refreshing.value,
          onClick: refreshAll
        }, {
          default: withCtx(() => [
            createVNode(_component_el_icon, null, {
              default: withCtx(() => [
                createVNode(unref(Refresh))
              ]),
              _: 1
            }),
            _cache[17] || (_cache[17] = createElementVNode("span", null, "刷新", -1))
          ]),
          _: 1
        }, 8, ["loading"])
      ])
    ]),
    (identity.deptId)
      ? (openBlock(), createElementBlock("div", _hoisted_19, [
          createVNode(_component_el_icon, { class: "wd-tip__icon" }, {
            default: withCtx(() => [
              createVNode(unref(Reading))
            ]),
            _: 1
          }),
          _cache[18] || (_cache[18] = createElementVNode("span", { class: "wd-tip__text" }, " 本人任务＝登录部门名下的参训对象行（未移出）且计划已下达或已关闭；学习完成度由学习中心的课程学习页回写，本页只给时间进度与课程门数。 ", -1))
        ]))
      : (openBlock(), createElementBlock("div", _hoisted_20, [
          createVNode(_component_el_icon, { class: "wd-tip__icon" }, {
            default: withCtx(() => [
              createVNode(unref(Warning))
            ]),
            _: 1
          }),
          createElementVNode("span", _hoisted_21, toDisplayString(identity.error || '正在读取登录身份…'), 1),
          createVNode(_component_el_button, {
            class: "wd-btn wd-btn--tiny",
            size: "small",
            onClick: bootIdentity
          }, {
            default: withCtx(() => [...(_cache[19] || (_cache[19] = [
              createTextVNode("重试识别", -1)
            ]))]),
            _: 1
          })
        ])),
    createElementVNode("div", _hoisted_22, [
      createElementVNode("aside", _hoisted_23, [
        createElementVNode("div", _hoisted_24, [
          (openBlock(), createElementBlock(Fragment, null, renderList(CHIPS, (chip) => {
            return createElementVNode("button", {
              key: chip.key,
              type: "button",
              class: normalizeClass(["wd-schip", ['wd-schip--' + chip.key, { 'is-on': filters.status === chip.key }]]),
              "aria-pressed": filters.status === chip.key ? 'true' : 'false',
              onClick: $event => (pickStatus(chip.key))
            }, [
              createElementVNode("span", _hoisted_26, toDisplayString(chip.label), 1),
              createElementVNode("i", _hoisted_27, toDisplayString(num(chipCount(chip.key))), 1)
            ], 10, _hoisted_25)
          }), 64))
        ]),
        createElementVNode("div", _hoisted_28, [
          createVNode(_component_el_input, {
            modelValue: filters.keyword,
            "onUpdate:modelValue": _cache[0] || (_cache[0] = $event => ((filters.keyword) = $event)),
            size: "small",
            clearable: "",
            placeholder: "搜计划名 / 计划编号",
            onKeyup: withKeys(applyFilters, ["enter"]),
            onClear: applyFilters
          }, {
            prefix: withCtx(() => [
              createVNode(_component_el_icon, null, {
                default: withCtx(() => [
                  createVNode(unref(Search))
                ]),
                _: 1
              })
            ]),
            _: 1
          }, 8, ["modelValue"])
        ]),
        createElementVNode("div", _hoisted_29, [
          createElementVNode("span", _hoisted_30, toDisplayString(statusText.value) + " · " + toDisplayString(num(plans.total)) + " 个计划", 1),
          createElementVNode("span", { class: "wd-master__per" }, "每页 " + toDisplayString(PAGE_SIZE) + " 条")
        ]),
        createElementVNode("div", {
          ref_key: "masterScroll",
          ref: masterScroll,
          class: "wd-master__scroll"
        }, [
          (plans.loading && !plans.rows.length)
            ? (openBlock(), createElementBlock("div", _hoisted_31, [
                (openBlock(), createElementBlock(Fragment, null, renderList(3, (n) => {
                  return createElementVNode("div", {
                    key: n,
                    class: "wd-skel__card"
                  }, [...(_cache[20] || (_cache[20] = [
                    createElementVNode("div", { class: "wd-skel__line wd-skel__line--title" }, null, -1),
                    createElementVNode("div", { class: "wd-skel__line" }, null, -1),
                    createElementVNode("div", { class: "wd-skel__line wd-skel__line--short" }, null, -1)
                  ]))])
                }), 64))
              ]))
            : (plans.error)
              ? (openBlock(), createElementBlock("div", _hoisted_32, [
                  createVNode(_component_el_icon, { class: "wd-state__icon" }, {
                    default: withCtx(() => [
                      createVNode(unref(CircleClose))
                    ]),
                    _: 1
                  }),
                  _cache[22] || (_cache[22] = createElementVNode("p", { class: "wd-state__title" }, "计划列表加载失败", -1)),
                  createElementVNode("p", _hoisted_33, toDisplayString(plans.error), 1),
                  createVNode(_component_el_button, {
                    class: "wd-btn wd-btn--tiny",
                    size: "small",
                    onClick: loadPlans
                  }, {
                    default: withCtx(() => [...(_cache[21] || (_cache[21] = [
                      createTextVNode("重试", -1)
                    ]))]),
                    _: 1
                  })
                ]))
              : (!plans.rows.length)
                ? (openBlock(), createElementBlock("div", _hoisted_34, [
                    createVNode(_component_el_icon, { class: "wd-state__icon" }, {
                      default: withCtx(() => [
                        createVNode(unref(Document))
                      ]),
                      _: 1
                    }),
                    createElementVNode("p", _hoisted_35, toDisplayString(emptyTitle.value), 1),
                    createElementVNode("p", _hoisted_36, toDisplayString(emptySub.value), 1),
                    (filterDirty.value)
                      ? (openBlock(), createBlock(_component_el_button, {
                          key: 0,
                          class: "wd-btn wd-btn--tiny",
                          size: "small",
                          onClick: resetFilter
                        }, {
                          default: withCtx(() => [...(_cache[23] || (_cache[23] = [
                            createTextVNode("清除筛选", -1)
                          ]))]),
                          _: 1
                        }))
                      : (openBlock(), createBlock(_component_el_button, {
                          key: 1,
                          class: "wd-btn wd-btn--tiny",
                          size: "small",
                          onClick: loadPlans
                        }, {
                          default: withCtx(() => [...(_cache[24] || (_cache[24] = [
                            createTextVNode("刷新", -1)
                          ]))]),
                          _: 1
                        }))
                  ]))
                : (openBlock(true), createElementBlock(Fragment, { key: 3 }, renderList(plans.rows, (plan) => {
                    return (openBlock(), createElementBlock("article", {
                      key: plan.id,
                      class: normalizeClass(["wd-card", { 'is-on': String(plan.id) === String(selectedId.value), 'is-late': num(plan.overdue_days) > 0 }]),
                      role: "button",
                      tabindex: "0",
                      "aria-pressed": String(plan.id) === String(selectedId.value) ? 'true' : 'false',
                      onClick: $event => (selectPlan(plan)),
                      onKeydown: [
                        withKeys(withModifiers($event => (selectPlan(plan)), ["prevent"]), ["enter"]),
                        withKeys(withModifiers($event => (selectPlan(plan)), ["prevent"]), ["space"])
                      ]
                    }, [
                      createElementVNode("div", _hoisted_38, [
                        createElementVNode("span", {
                          class: "wd-card__name",
                          title: plan.plan_name
                        }, toDisplayString(plan.plan_name), 9, _hoisted_39),
                        createElementVNode("span", {
                          class: normalizeClass(["wd-stat", 'wd-stat--' + laneOf(plan)])
                        }, toDisplayString(laneText(plan)), 3)
                      ]),
                      createElementVNode("p", _hoisted_40, [
                        createElementVNode("span", _hoisted_41, toDisplayString(plan.plan_code), 1),
                        _cache[25] || (_cache[25] = createElementVNode("span", { class: "wd-sep" }, "·", -1)),
                        createElementVNode("span", null, toDisplayString(plan.train_type_name || '未分类'), 1),
                        _cache[26] || (_cache[26] = createElementVNode("span", { class: "wd-sep" }, "·", -1)),
                        createElementVNode("span", null, toDisplayString(num(plan.my_batch_num)) + " 个批次", 1)
                      ]),
                      createElementVNode("p", _hoisted_42, [
                        createElementVNode("span", null, toDisplayString(shortDate(plan.start_date)) + " ~ " + toDisplayString(shortDate(plan.end_date)), 1),
                        createElementVNode("span", _hoisted_43, toDisplayString(dueText(plan)), 1)
                      ]),
                      createElementVNode("div", _hoisted_44, [
                        createElementVNode("span", _hoisted_45, [
                          createElementVNode("b", null, toDisplayString(hours(plan.require_hours)), 1),
                          _cache[27] || (_cache[27] = createTextVNode(" 要求学时", -1))
                        ]),
                        createElementVNode("span", _hoisted_46, [
                          createElementVNode("b", null, toDisplayString(num(plan.course_num)), 1),
                          _cache[28] || (_cache[28] = createTextVNode(" 应学课程", -1))
                        ]),
                        createElementVNode("span", _hoisted_47, [
                          createElementVNode("b", null, toDisplayString(num(plan.must_num)), 1),
                          _cache[29] || (_cache[29] = createTextVNode(" 必修", -1))
                        ])
                      ]),
                      createElementVNode("div", _hoisted_48, [
                        createElementVNode("div", _hoisted_49, [
                          createElementVNode("i", {
                            class: "wd-bar__fill",
                            style: normalizeStyle({ width: progressOf(plan) + '%' })
                          }, null, 4)
                        ]),
                        createElementVNode("span", _hoisted_50, toDisplayString(progressOf(plan)) + "%", 1)
                      ])
                    ], 42, _hoisted_37))
                  }), 128))
        ], 512),
        createElementVNode("div", _hoisted_51, [
          (num(plans.total) > PAGE_SIZE)
            ? (openBlock(), createBlock(_component_el_pagination, {
                key: 0,
                small: "",
                background: "",
                layout: "prev, pager, next",
                total: num(plans.total),
                "page-size": PAGE_SIZE,
                "current-page": plans.page,
                onCurrentChange: gotoPage
              }, null, 8, ["total", "current-page"]))
            : (openBlock(), createElementBlock("span", _hoisted_52, toDisplayString(num(plans.total)) + " 条 · 每页 " + toDisplayString(PAGE_SIZE) + " 条", 1))
        ])
      ]),
      createElementVNode("section", _hoisted_53, [
        (!selectedPlan.value)
          ? (openBlock(), createElementBlock("div", _hoisted_54, [
              createVNode(_component_el_icon, { class: "wd-state__icon" }, {
                default: withCtx(() => [
                  createVNode(unref(Document))
                ]),
                _: 1
              }),
              _cache[30] || (_cache[30] = createElementVNode("p", { class: "wd-state__title" }, "先在左侧选一张计划卡", -1)),
              _cache[31] || (_cache[31] = createElementVNode("p", { class: "wd-state__sub" }, "右侧显示所选计划的起止、要求学时、时间进度与课程清单；「培训概况」按钮在选中后出现。", -1))
            ]))
          : (openBlock(), createElementBlock(Fragment, { key: 1 }, [
              createElementVNode("header", _hoisted_55, [
                createElementVNode("div", _hoisted_56, [
                  createElementVNode("h2", _hoisted_57, toDisplayString(selectedPlan.value.plan_name), 1),
                  createElementVNode("span", {
                    class: normalizeClass(["wd-stat", 'wd-stat--' + laneOf(selectedPlan.value)])
                  }, toDisplayString(laneText(selectedPlan.value)), 3),
                  createElementVNode("span", _hoisted_58, toDisplayString(selectedPlan.value.plan_code), 1)
                ]),
                createElementVNode("div", _hoisted_59, [
                  createElementVNode("span", _hoisted_60, [
                    _cache[32] || (_cache[32] = createElementVNode("em", null, "起止", -1)),
                    createTextVNode(" " + toDisplayString(shortDate(selectedPlan.value.start_date)) + " ~ " + toDisplayString(shortDate(selectedPlan.value.end_date)), 1)
                  ]),
                  createElementVNode("span", _hoisted_61, [
                    _cache[33] || (_cache[33] = createElementVNode("em", null, "要求学时", -1)),
                    createTextVNode(" " + toDisplayString(hours(selectedPlan.value.require_hours)), 1)
                  ]),
                  createElementVNode("span", _hoisted_62, [
                    _cache[34] || (_cache[34] = createElementVNode("em", null, "课程 / 必修", -1)),
                    createTextVNode(" " + toDisplayString(num(selectedPlan.value.course_num)) + " 门 / " + toDisplayString(num(selectedPlan.value.must_num)) + " 门 ", 1)
                  ]),
                  createElementVNode("span", {
                    class: normalizeClass(["wd-fact", { 'is-late': num(selectedPlan.value.overdue_days) > 0 }])
                  }, [
                    _cache[35] || (_cache[35] = createElementVNode("em", null, "进度提示", -1)),
                    createTextVNode(" " + toDisplayString(dueText(selectedPlan.value)), 1)
                  ], 2)
                ]),
                createElementVNode("div", _hoisted_63, [
                  createElementVNode("div", _hoisted_64, [
                    createElementVNode("i", {
                      class: "wd-bar__fill",
                      style: normalizeStyle({ width: progressOf(selectedPlan.value) + '%' })
                    }, null, 4)
                  ]),
                  createElementVNode("span", _hoisted_65, toDisplayString(progressOf(selectedPlan.value)) + "% 时间进度", 1)
                ]),
                createElementVNode("div", _hoisted_66, [
                  createVNode(_component_el_button, {
                    class: "wd-btn wd-btn--primary",
                    size: "small",
                    type: "primary",
                    onClick: _cache[1] || (_cache[1] = $event => (openOverview(selectedPlan.value)))
                  }, {
                    default: withCtx(() => [
                      createVNode(_component_el_icon, null, {
                        default: withCtx(() => [
                          createVNode(unref(DataAnalysis))
                        ]),
                        _: 1
                      }),
                      _cache[36] || (_cache[36] = createElementVNode("span", null, "培训概况", -1))
                    ]),
                    _: 1
                  }),
                  createVNode(_component_el_button, {
                    class: "wd-btn",
                    size: "small",
                    onClick: _cache[2] || (_cache[2] = $event => (openPlanForm(selectedPlan.value)))
                  }, {
                    default: withCtx(() => [...(_cache[37] || (_cache[37] = [
                      createTextVNode("计划详情", -1)
                    ]))]),
                    _: 1
                  }),
                  _cache[38] || (_cache[38] = createElementVNode("span", { class: "wd-detail__ops-tip" }, "培训概况看整门计划的完成情况，计划详情为只读字段", -1))
                ])
              ]),
              createElementVNode("p", _hoisted_67, [
                createElementVNode("span", null, "培训类型 " + toDisplayString(detail.train_type_name || selectedPlan.value.train_type_name || '未分类'), 1),
                createElementVNode("span", null, "厂区 " + toDisplayString(detail.plant_name || selectedPlan.value.plant_name || '未定'), 1),
                createElementVNode("span", null, "参训范围 " + toDisplayString(detail.scope_desc || '未填'), 1),
                createElementVNode("span", null, "本人批次 " + toDisplayString(num(detail.my_batch_num || selectedPlan.value.my_batch_num)) + " 个 / 对象行 " + toDisplayString(num(detail.my_obj_rows || selectedPlan.value.my_obj_rows)) + " 行", 1),
                (detail.batch_names)
                  ? (openBlock(), createElementBlock("span", _hoisted_68, "批次名 " + toDisplayString(detail.batch_names), 1))
                  : createCommentVNode("", true)
              ]),
              createElementVNode("div", _hoisted_69, [
                (courses.error)
                  ? (openBlock(), createElementBlock("div", _hoisted_70, [
                      createVNode(_component_el_icon, { class: "wd-state__icon" }, {
                        default: withCtx(() => [
                          createVNode(unref(CircleClose))
                        ]),
                        _: 1
                      }),
                      _cache[40] || (_cache[40] = createElementVNode("p", { class: "wd-state__title" }, "课程清单加载失败", -1)),
                      createElementVNode("p", _hoisted_71, toDisplayString(courses.error), 1),
                      createVNode(_component_el_button, {
                        class: "wd-btn wd-btn--tiny",
                        size: "small",
                        onClick: reloadCourses
                      }, {
                        default: withCtx(() => [...(_cache[39] || (_cache[39] = [
                          createTextVNode("重试", -1)
                        ]))]),
                        _: 1
                      })
                    ]))
                  : (!courses.loading && !courses.rows.length)
                    ? (openBlock(), createElementBlock("div", _hoisted_72, [
                        createVNode(_component_el_icon, { class: "wd-state__icon" }, {
                          default: withCtx(() => [
                            createVNode(unref(Document))
                          ]),
                          _: 1
                        }),
                        _cache[42] || (_cache[42] = createElementVNode("p", { class: "wd-state__title" }, "这个计划还没有挂接课程", -1)),
                        _cache[43] || (_cache[43] = createElementVNode("p", { class: "wd-state__sub" }, "课程由管理端在计划课程里挂接；挂接后这里会按顺序列出，并可直接去培训概况看进度。", -1)),
                        createVNode(_component_el_button, {
                          class: "wd-btn wd-btn--tiny",
                          size: "small",
                          onClick: _cache[3] || (_cache[3] = $event => (openOverview(selectedPlan.value)))
                        }, {
                          default: withCtx(() => [...(_cache[41] || (_cache[41] = [
                            createTextVNode("去培训概况", -1)
                          ]))]),
                          _: 1
                        })
                      ]))
                    : withDirectives((openBlock(), createBlock(_component_el_table, {
                        key: 2,
                        data: courses.rows,
                        size: "small",
                        class: "wd-courses",
                        "row-key": "course_id",
                        "empty-text": "这个计划还没有挂接课程"
                      }, {
                        default: withCtx(() => [
                          createVNode(_component_el_table_column, {
                            prop: "course_order",
                            label: "顺序",
                            width: "64",
                            align: "center"
                          }),
                          createVNode(_component_el_table_column, {
                            label: "课程名称",
                            "min-width": "240",
                            "show-overflow-tooltip": ""
                          }, {
                            default: withCtx(({ row }) => [
                              createTextVNode(toDisplayString(courseName(row)), 1)
                            ]),
                            _: 1
                          }),
                          createVNode(_component_el_table_column, {
                            label: "类型",
                            width: "96",
                            align: "center"
                          }, {
                            default: withCtx(({ row }) => [
                              createTextVNode(toDisplayString(courseKind(row)), 1)
                            ]),
                            _: 1
                          }),
                          createVNode(_component_el_table_column, {
                            label: "要求学时",
                            width: "96",
                            align: "right"
                          }, {
                            default: withCtx(({ row }) => [
                              createTextVNode(toDisplayString(hours(row.require_hours)), 1)
                            ]),
                            _: 1
                          }),
                          createVNode(_component_el_table_column, {
                            label: "挂接状态",
                            width: "104",
                            align: "center"
                          }, {
                            default: withCtx(({ row }) => [
                              createElementVNode("span", {
                                class: normalizeClass(["wd-linkstat", { 'is-miss': !row.course_name }])
                              }, toDisplayString(row.link_status || '已挂接'), 3)
                            ]),
                            _: 1
                          }),
                          createVNode(_component_el_table_column, {
                            label: "操作",
                            width: "150",
                            align: "center"
                          }, {
                            default: withCtx(({ row }) => [
                              createVNode(_component_el_button, {
                                class: "wd-btn wd-btn--tiny",
                                size: "small",
                                onClick: $event => (openCourse(row))
                              }, {
                                default: withCtx(() => [...(_cache[44] || (_cache[44] = [
                                  createTextVNode("查看", -1)
                                ]))]),
                                _: 1
                              }, 8, ["onClick"]),
                              createVNode(_component_el_button, {
                                class: "wd-btn wd-btn--primary wd-btn--tiny",
                                size: "small",
                                type: "primary",
                                onClick: _cache[4] || (_cache[4] = $event => (openOverview(selectedPlan.value)))
                              }, {
                                default: withCtx(() => [...(_cache[45] || (_cache[45] = [
                                  createTextVNode(" 去学习 ", -1)
                                ]))]),
                                _: 1
                              })
                            ]),
                            _: 1
                          })
                        ]),
                        _: 1
                      }, 8, ["data"])), [
                        [_directive_loading, courses.loading]
                      ]),
                _cache[46] || (_cache[46] = createElementVNode("p", { class: "wd-detail__note" }, " 顺序按课程顺序字段升序；「去学习」跳到本计划的培训概况（课程学习入口在计划概况里），本页只读，不改计划状态、不写学习记录。 ", -1))
              ])
            ], 64))
      ])
    ]),
    createVNode(_component_el_dialog, {
      modelValue: planForm.visible,
      "onUpdate:modelValue": _cache[5] || (_cache[5] = $event => ((planForm.visible) = $event)),
      title: "计划详情（平台生成表单，只读）",
      width: "80%",
      top: "5vh",
      "append-to-body": "",
      "destroy-on-close": ""
    }, {
      default: withCtx(() => [
        _cache[47] || (_cache[47] = createElementVNode("p", { class: "wd-modal__tip" }, "计划字段由平台生成表单维护，本页只读查看，不提供新增、修改与删除；关闭后不会写库。", -1)),
        _cache[48] || (_cache[48] = createElementVNode("p", { class: "wd-modal__tip wd-modal__tip--sub" }, "表单里改了计划并保存时，关闭后本页会重取当前计划与统计。", -1)),
        (planForm.visible)
          ? (openBlock(), createBlock(_component_dynamic_renderer, {
              key: 0,
              path: planForm.path,
              mode: planForm.mode,
              id: planForm.id,
              onSuccess: onPlanSaved
            }, null, 8, ["path", "mode", "id"]))
          : createCommentVNode("", true)
      ]),
      _: 1
    }, 8, ["modelValue"]),
    createVNode(_component_el_dialog, {
      modelValue: courseModal.visible,
      "onUpdate:modelValue": _cache[7] || (_cache[7] = $event => ((courseModal.visible) = $event)),
      title: "课程详情（只读）",
      width: "620px",
      "append-to-body": ""
    }, {
      footer: withCtx(() => [
        createVNode(_component_el_button, {
          class: "wd-btn",
          size: "small",
          onClick: _cache[6] || (_cache[6] = $event => (courseModal.visible = false))
        }, {
          default: withCtx(() => [...(_cache[49] || (_cache[49] = [
            createTextVNode("关闭", -1)
          ]))]),
          _: 1
        }),
        createVNode(_component_el_button, {
          class: "wd-btn wd-btn--primary",
          size: "small",
          type: "primary",
          onClick: openOverviewFromModal
        }, {
          default: withCtx(() => [...(_cache[50] || (_cache[50] = [
            createTextVNode("去学习", -1)
          ]))]),
          _: 1
        })
      ]),
      default: withCtx(() => [
        createElementVNode("div", _hoisted_73, [
          createElementVNode("span", _hoisted_74, toDisplayString(courseModal.row.course_name || '待挂课程'), 1),
          createElementVNode("span", {
            class: normalizeClass(["wd-stat", 'wd-stat--' + laneOf(selectedPlan.value)])
          }, toDisplayString(courseKind(courseModal.row)), 3)
        ]),
        createVNode(_component_el_descriptions, {
          column: 2,
          size: "small",
          border: ""
        }, {
          default: withCtx(() => [
            createVNode(_component_el_descriptions_item, { label: "所属计划" }, {
              default: withCtx(() => [
                createTextVNode(toDisplayString(courseModal.planName), 1)
              ]),
              _: 1
            }),
            createVNode(_component_el_descriptions_item, { label: "计划编号" }, {
              default: withCtx(() => [
                createTextVNode(toDisplayString(courseModal.planCode), 1)
              ]),
              _: 1
            }),
            createVNode(_component_el_descriptions_item, { label: "课程顺序" }, {
              default: withCtx(() => [
                createTextVNode("第 " + toDisplayString(num(courseModal.row.course_order)) + " 门", 1)
              ]),
              _: 1
            }),
            createVNode(_component_el_descriptions_item, { label: "要求学时" }, {
              default: withCtx(() => [
                createTextVNode(toDisplayString(hours(courseModal.row.require_hours)), 1)
              ]),
              _: 1
            }),
            createVNode(_component_el_descriptions_item, { label: "必修选修" }, {
              default: withCtx(() => [
                createTextVNode(toDisplayString(courseKind(courseModal.row)), 1)
              ]),
              _: 1
            }),
            createVNode(_component_el_descriptions_item, { label: "挂接状态" }, {
              default: withCtx(() => [
                createTextVNode(toDisplayString(courseModal.row.link_status || '已挂接'), 1)
              ]),
              _: 1
            })
          ]),
          _: 1
        }),
        _cache[51] || (_cache[51] = createElementVNode("p", { class: "wd-modal__tip wd-modal__tip--sub" }, " 课程名经计划课程关系取课程库；挂接缺失时显示「待挂课程」并可去培训概况看计划整体进度。 ", -1))
      ]),
      _: 1
    }, 8, ["modelValue"])
  ]))
}
}

};
const Page = /*#__PURE__*/_export_sfc(_sfc_main, [['__scopeId',"data-v-5a842ef4"]]);

export { Page, Page as default };
