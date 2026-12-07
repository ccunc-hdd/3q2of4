const { computed, reactive, ref, onMounted, resolveComponent, resolveDirective, openBlock, createElementBlock, createElementVNode, toDisplayString, createVNode, withCtx, unref, createTextVNode, withKeys, Fragment, renderList, createBlock, normalizeClass, withDirectives, normalizeStyle, createCommentVNode, vShow, nextTick  } = window.__HC_VUE__ || {};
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
  "data-page-archetype": "A5"
};
const _hoisted_2 = { class: "wd-head" };
const _hoisted_3 = { class: "wd-head__intro" };
const _hoisted_4 = { class: "wd-head__tags" };
const _hoisted_5 = { class: "wd-chip wd-chip--ghost" };
const _hoisted_6 = { class: "wd-stats" };
const _hoisted_7 = { class: "wd-stat" };
const _hoisted_8 = { class: "wd-stat__value" };
const _hoisted_9 = { class: "wd-stat" };
const _hoisted_10 = { class: "wd-stat__value" };
const _hoisted_11 = { class: "wd-stat" };
const _hoisted_12 = { class: "wd-stat__value wd-stat__value--blue" };
const _hoisted_13 = { class: "wd-stat wd-stat--warn" };
const _hoisted_14 = { class: "wd-stat__value wd-stat__value--red" };
const _hoisted_15 = { class: "wd-stat wd-stat--wide" };
const _hoisted_16 = { class: "wd-stat__value" };
const _hoisted_17 = { class: "wd-head__ops" };
const _hoisted_18 = { class: "wd-updated" };
const _hoisted_19 = {
  key: 0,
  class: "wd-notice"
};
const _hoisted_20 = {
  key: 1,
  class: "wd-notice wd-notice--error"
};
const _hoisted_21 = { class: "wd-notice__text" };
const _hoisted_22 = { class: "wd-toolbar" };
const _hoisted_23 = { class: "wd-lanes" };
const _hoisted_24 = ["aria-expanded", "onClick"];
const _hoisted_25 = { class: "wd-lane__name" };
const _hoisted_26 = { class: "wd-lane__count" };
const _hoisted_27 = { class: "wd-lane__hours" };
const _hoisted_28 = {
  key: 0,
  class: "wd-skeleton"
};
const _hoisted_29 = {
  key: 1,
  class: "wd-state wd-state--error",
  "data-state": "error"
};
const _hoisted_30 = { class: "wd-state__title" };
const _hoisted_31 = { class: "wd-state__sub" };
const _hoisted_32 = {
  key: 2,
  class: "wd-state",
  "data-state": "empty"
};
const _hoisted_33 = { class: "wd-state__title" };
const _hoisted_34 = { class: "wd-state__sub" };
const _hoisted_35 = { class: "wd-card__top" };
const _hoisted_36 = ["title"];
const _hoisted_37 = {
  key: 0,
  class: "wd-card__badge"
};
const _hoisted_38 = {
  key: 1,
  class: "wd-tag wd-tag--done"
};
const _hoisted_39 = {
  key: 2,
  class: "wd-tag wd-tag--warn"
};
const _hoisted_40 = { class: "wd-card__meta" };
const _hoisted_41 = { class: "wd-card__code" };
const _hoisted_42 = { class: "wd-card__due" };
const _hoisted_43 = { class: "wd-card__due-date" };
const _hoisted_44 = { class: "wd-card__due-hint" };
const _hoisted_45 = { class: "wd-card__progress" };
const _hoisted_46 = { class: "wd-progress" };
const _hoisted_47 = { class: "wd-progress__num" };
const _hoisted_48 = { class: "wd-card__metrics" };
const _hoisted_49 = { class: "wd-metric" };
const _hoisted_50 = { class: "wd-metric" };
const _hoisted_51 = { class: "wd-metric" };
const _hoisted_52 = { class: "wd-card__ops" };
const _hoisted_53 = { class: "wd-lane__foot" };
const _hoisted_54 = {
  key: 1,
  class: "wd-lane__foot-text"
};
const _hoisted_55 = { class: "wd-modal__head" };
const _hoisted_56 = { class: "wd-modal__name" };
const _hoisted_57 = { class: "wd-modal__meta" };
const _hoisted_58 = { class: "wd-modal__meta" };
const _hoisted_59 = {
  key: 0,
  class: "wd-modal__error"
};
const _hoisted_60 = { class: "wd-resume" };
const _hoisted_61 = { class: "wd-resume__plan" };
const _hoisted_62 = { class: "wd-resume__name" };
const _hoisted_63 = { class: "wd-resume__deadline" };
const _hoisted_64 = { class: "wd-resume__url" };
const _hoisted_65 = {
  key: 0,
  class: "wd-modal__error"
};
const TABLE = 'lc_peixunjihua_aqsctrain';
const COURSE_TABLE = 'lc_kecheng_aqsctrain';
const COURSE_PAGE = 'kczj-xx';
const PAGE_SIZE = 12;

// 每个服务编码在源码里保留一条可直接检索的请求地址，便于平台门禁解析与核对

const _sfc_main = {
  __name: 'Page',
  setup(__props) {

const request = (window.__HC_REQUEST__ || function(){ return Promise.reject(new Error("request not injected")); });
const { Clock,
  Loading,
  Warning,
  CircleCheck,
  CircleClose,
  Refresh,
  Search,
  Reading,
  Document,
  ArrowDown,
  ArrowRight
 } = window.ElementPlusIconsVue || {};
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

const LANES = [
  { key: 'start', label: '待开始' },
  { key: 'doing', label: '进行中' },
  { key: 'overdue', label: '已超期' },
  { key: 'done', label: '已完成' }
];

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

function dayDiff(from, to) {
  if (!from || !to) return null
  const a = new Date(from.getFullYear(), from.getMonth(), from.getDate());
  const b = new Date(to.getFullYear(), to.getMonth(), to.getDate());
  return Math.round((b.getTime() - a.getTime()) / 86400000)
}

function parseDate(text) {
  if (!text) return null
  const parts = String(text).slice(0, 10).split('-');
  if (parts.length !== 3) return null
  return new Date(Number(parts[0]), Number(parts[1]) - 1, Number(parts[2]))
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

const state = reactive({});
LANES.forEach((lane) => {
  state[lane.key] = { rows: [], total: 0, page: 1, loading: false, error: '', seq: 0 };
});

const collapsed = reactive({ start: false, doing: false, overdue: false, done: false });
const filters = reactive({ keyword: '', trainType: '' });
const typeMap = reactive({});
const refreshing = ref(false);
const updatedAt = ref('');
const laneBodies = {};

const typeOptions = computed(() =>
  Object.keys(typeMap).map((value) => ({ value, label: typeMap[value] }))
);
const filterDirty = computed(() => !!(filters.keyword || filters.trainType));

function setLaneBody(key, el) {
  if (el) laneBodies[key] = el;
}

function scrollLaneTop(key) {
  nextTick(() => {
    const el = laneBodies[key];
    if (el) el.scrollTop = 0;
  });
}

function collectTypes(rows) {
  rows.forEach((row) => {
    const id = row.train_type;
    if (id && !typeMap[id]) typeMap[id] = row.train_type_name || String(id);
  });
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

function loadLane(key) {
  if (!identity.deptId) return Promise.resolve()
  const box = state[key];
  const seq = ++box.seq;
  box.loading = true;
  box.error = '';
  const body = {
    status: key,
    keyword: filters.keyword,
    trainType: filters.trainType,
    page: box.page,
    perPage: PAGE_SIZE,
    deptId: identity.deptId,
    userId: identity.userId
  };
  return callService(SERVICE_URLS.list, body)
    .then((data) => {
      if (seq !== box.seq) return
      const rows = pickRows(data);
      box.rows = rows;
      box.total = num(data && data.total !== undefined ? data.total : rows.length);
      collectTypes(rows);
      scrollLaneTop(key);
    })
    .catch((err) => {
      if (seq !== box.seq) return
      box.error = err && err.message ? err.message : '本列加载失败';
    })
    .finally(() => {
      if (seq === box.seq) box.loading = false;
    })
}

function refreshAll() {
  if (!identity.deptId) {
    bootIdentity();
    return Promise.resolve()
  }
  refreshing.value = true;
  const tasks = [loadStat()];
  LANES.forEach((lane) => tasks.push(loadLane(lane.key)));
  return Promise.all(tasks).finally(() => {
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

function applyFilters() {
  LANES.forEach((lane) => {
    state[lane.key].page = 1;
  });
  if (!identity.deptId) return
  LANES.forEach((lane) => loadLane(lane.key));
}

function resetFilters() {
  filters.keyword = '';
  filters.trainType = '';
  applyFilters();
}

function gotoPage(key, page) {
  const box = state[key];
  box.page = Math.max(1, num(page));
  loadLane(key);
}

function toggleLane(key) {
  collapsed[key] = !collapsed[key];
}

function laneHours(key) {
  const rows = state[key].rows || [];
  const total = rows.reduce((sum, row) => sum + Number(row.require_hours || 0), 0);
  return String(Math.round(total * 10) / 10)
}

function emptyTitle(key) {
  if (filterDirty.value) return '当前筛选没有' + laneLabel(key)
  if (key === 'done') return '还没有已完成的计划'
  if (key === 'overdue') return '没有超期计划'
  return '没有' + laneLabel(key) + '的计划'
}

function emptySub(key) {
  if (filterDirty.value) return '清空关键字或培训类型后可以看到本列全部任务。'
  if (key === 'done') return '计划被管理端关闭后会出现在这一列，历史记录保留。'
  if (key === 'overdue') return '所有计划的完成期限都没过，或已超期计划已关闭。'
  return '新计划下达后会出现在这里；也可以去课程资源管理先看课程。'
}

function laneLabel(key) {
  const hit = LANES.find((lane) => lane.key === key);
  return hit ? hit.label : '任务'
}

function progressOf(plan, laneKey) {
  if (laneKey === 'done') return 100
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

function nearDue(plan) {
  const left = daysLeft(plan);
  return left !== null && left >= 0 && left <= 3
}

function dueText(plan, laneKey) {
  if (!plan) return ''
  if (laneKey === 'done') return '完成于 ' + shortDate(plan.actual_finish_date || plan.end_date)
  if (num(plan.overdue_days) > 0) return '已超期 ' + num(plan.overdue_days) + ' 天'
  const left = daysLeft(plan);
  if (left === null) return '期限未填'
  if (left >= 0) return '剩余 ' + left + ' 天'
  const start = daysToStart(plan);
  if (start !== null && start > 0) return '距开始 ' + start + ' 天'
  return '期限已过'
}

const planForm = reactive({ visible: false, id: '', mode: 'view', path: '' });

function openPlanForm(plan) {
  planForm.id = String(plan.id);
  planForm.mode = 'view';
  planForm.path = `/app/${appKey.value}/dynamic/${TABLE}/form`;
  planForm.visible = true;
}

function onPlanSaved() {
  planForm.visible = false;
  loadStat();
  LANES.forEach((lane) => loadLane(lane.key));
}

const courseModal = reactive({ visible: false, planName: '', planCode: '', rows: [], loading: false, error: '', seq: 0 });

function openOverview(plan) {
  if (!plan || !plan.id) return
  router.push({ path: '/dynamic/lc_peixunjihua_aqsctrain/pxjh-gk', query: { id: plan.id } });
}

function openCourses(plan) {
  courseModal.visible = true;
  courseModal.planName = plan.plan_name;
  courseModal.planCode = plan.plan_code;
  courseModal.rows = [];
  courseModal.error = '';
  courseModal.loading = true;
  const seq = ++courseModal.seq;
  callService(SERVICE_URLS.courses, { planId: plan.id })
    .then((data) => {
      if (seq !== courseModal.seq) return
      courseModal.rows = pickRows(data);
      if (!courseModal.rows.length) courseModal.error = '这个计划还没有挂接课程';
    })
    .catch((err) => {
      if (seq !== courseModal.seq) return
      courseModal.error = err && err.message ? err.message : '课程清单加载失败';
    })
    .finally(() => {
      if (seq === courseModal.seq) courseModal.loading = false;
    });
}

const resume = reactive({
  visible: false,
  plan: null,
  laneKey: 'doing',
  courses: [],
  courseId: '',
  detail: null,
  loading: false,
  error: '',
  openPanels: [],
  seq: 0
});

const resumeTarget = computed(() => {
  const plan = resume.plan;
  if (!plan) return ''
  const course = resume.courseId ? `&courseId=${resume.courseId}` : '';
  return `/app/${appKey.value}/dynamic/${COURSE_TABLE}/${COURSE_PAGE}?planId=${plan.id}${course}`
});

function detailOf(key) {
  if (!resume.detail) return ''
  return resume.detail[key] === undefined || resume.detail[key] === null ? '' : resume.detail[key]
}

function openResume(plan) {
  resume.visible = true;
  resume.plan = plan;
  resume.laneKey = num(plan.overdue_days) > 0 ? 'overdue' : 'doing';
  resume.courses = [];
  resume.courseId = '';
  resume.detail = null;
  resume.error = '';
  resume.loading = true;
  resume.openPanels = [];
  const seq = ++resume.seq;
  Promise.all([
    callService(SERVICE_URLS.courses, { planId: plan.id }).catch(() => []),
    callService(SERVICE_URLS.detail, { planId: plan.id, deptId: identity.deptId }).catch(() => null)
  ]).then(([courses, detail]) => {
    if (seq !== resume.seq) return
    const list = pickRows(courses);
    resume.courses = list;
    resume.courseId = list.length ? String(list[0].course_id) : '';
    resume.detail = pickRow(detail);
    if (!list.length) resume.error = '这个计划还没有挂接课程，续学不可用；请先去课程资源管理确认课程挂接';
  }).finally(() => {
    if (seq === resume.seq) resume.loading = false;
  });
}

onMounted(() => {
  bootIdentity();
});

return (_ctx, _cache) => {
  const _component_el_icon = resolveComponent("el-icon");
  const _component_el_button = resolveComponent("el-button");
  const _component_el_input = resolveComponent("el-input");
  const _component_el_option = resolveComponent("el-option");
  const _component_el_select = resolveComponent("el-select");
  const _component_el_pagination = resolveComponent("el-pagination");
  const _component_dynamic_renderer = resolveComponent("dynamic-renderer");
  const _component_el_dialog = resolveComponent("el-dialog");
  const _component_el_table_column = resolveComponent("el-table-column");
  const _component_el_table = resolveComponent("el-table");
  const _component_el_form_item = resolveComponent("el-form-item");
  const _component_el_form = resolveComponent("el-form");
  const _component_el_alert = resolveComponent("el-alert");
  const _component_el_descriptions_item = resolveComponent("el-descriptions-item");
  const _component_el_descriptions = resolveComponent("el-descriptions");
  const _component_el_collapse_item = resolveComponent("el-collapse-item");
  const _component_el_collapse = resolveComponent("el-collapse");
  const _directive_loading = resolveDirective("loading");

  return (openBlock(), createElementBlock("div", _hoisted_1, [
    createElementVNode("header", _hoisted_2, [
      createElementVNode("div", _hoisted_3, [
        _cache[11] || (_cache[11] = createElementVNode("h1", { class: "wd-head__title" }, "我的培训计划", -1)),
        _cache[12] || (_cache[12] = createElementVNode("p", { class: "wd-head__sub" }, "按待开始 / 进行中 / 已超期 / 已完成四列看本人任务；卡内给出完成期限、时间进度与应学课程门数，可展开课程清单与续学", -1)),
        createElementVNode("div", _hoisted_4, [
          _cache[9] || (_cache[9] = createElementVNode("span", { class: "wd-chip" }, "数据范围 SELF", -1)),
          createElementVNode("span", _hoisted_5, toDisplayString(identity.deptName || '登录部门待识别'), 1),
          _cache[10] || (_cache[10] = createElementVNode("span", { class: "wd-chip wd-chip--ghost" }, "时间进度 ≠ 学习完成度", -1))
        ])
      ]),
      createElementVNode("div", _hoisted_6, [
        createElementVNode("div", _hoisted_7, [
          _cache[13] || (_cache[13] = createElementVNode("span", { class: "wd-stat__label" }, "本人任务", -1)),
          createElementVNode("b", _hoisted_8, toDisplayString(num(stat.task_total)), 1)
        ]),
        createElementVNode("div", _hoisted_9, [
          _cache[14] || (_cache[14] = createElementVNode("span", { class: "wd-stat__label" }, "应学课程", -1)),
          createElementVNode("b", _hoisted_10, toDisplayString(num(stat.course_total)), 1)
        ]),
        createElementVNode("div", _hoisted_11, [
          _cache[15] || (_cache[15] = createElementVNode("span", { class: "wd-stat__label" }, "必修课程", -1)),
          createElementVNode("b", _hoisted_12, toDisplayString(num(stat.must_course_total)), 1)
        ]),
        createElementVNode("div", _hoisted_13, [
          _cache[16] || (_cache[16] = createElementVNode("span", { class: "wd-stat__label" }, "已超期", -1)),
          createElementVNode("b", _hoisted_14, toDisplayString(num(stat.overdue_num)), 1)
        ]),
        createElementVNode("div", _hoisted_15, [
          _cache[17] || (_cache[17] = createElementVNode("span", { class: "wd-stat__label" }, "待学课程 / 已完成计划", -1)),
          createElementVNode("b", _hoisted_16, toDisplayString(num(stat.pending_course_total)) + " / " + toDisplayString(num(stat.lane_done)), 1)
        ])
      ]),
      createElementVNode("div", _hoisted_17, [
        createElementVNode("span", _hoisted_18, "更新于 " + toDisplayString(updatedAt.value || '—'), 1),
        createVNode(_component_el_button, {
          class: "wd-btn wd-btn--ghost",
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
            _cache[18] || (_cache[18] = createElementVNode("span", null, "刷新", -1))
          ]),
          _: 1
        }, 8, ["loading"])
      ])
    ]),
    (identity.deptId)
      ? (openBlock(), createElementBlock("div", _hoisted_19, [
          createVNode(_component_el_icon, { class: "wd-notice__icon" }, {
            default: withCtx(() => [
              createVNode(unref(Reading))
            ]),
            _: 1
          }),
          _cache[19] || (_cache[19] = createElementVNode("span", { class: "wd-notice__text" }, " 本人任务＝按登录部门匹配的参训对象行（未移出）且计划已下达或已关闭；学习完成度由学习中心的课程学习页回写，本页只显示时间进度与课程门数。 ", -1))
        ]))
      : (openBlock(), createElementBlock("div", _hoisted_20, [
          createVNode(_component_el_icon, { class: "wd-notice__icon" }, {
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
            default: withCtx(() => [...(_cache[20] || (_cache[20] = [
              createTextVNode("重试识别", -1)
            ]))]),
            _: 1
          })
        ])),
    createElementVNode("div", _hoisted_22, [
      createVNode(_component_el_input, {
        modelValue: filters.keyword,
        "onUpdate:modelValue": _cache[0] || (_cache[0] = $event => ((filters.keyword) = $event)),
        class: "wd-search",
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
      }, 8, ["modelValue"]),
      createVNode(_component_el_select, {
        modelValue: filters.trainType,
        "onUpdate:modelValue": _cache[1] || (_cache[1] = $event => ((filters.trainType) = $event)),
        class: "wd-select",
        size: "small",
        clearable: "",
        placeholder: "培训类型",
        onChange: applyFilters
      }, {
        default: withCtx(() => [
          (openBlock(true), createElementBlock(Fragment, null, renderList(typeOptions.value, (opt) => {
            return (openBlock(), createBlock(_component_el_option, {
              key: opt.value,
              label: opt.label,
              value: opt.value
            }, null, 8, ["label", "value"]))
          }), 128))
        ]),
        _: 1
      }, 8, ["modelValue"]),
      _cache[22] || (_cache[22] = createElementVNode("span", { class: "wd-toolbar__hint" }, " 排序：待开始按开始日期升序 · 进行中按截止日期升序 · 已超期按超期天数降序 · 已完成按完成日期降序 ", -1)),
      createVNode(_component_el_button, {
        class: "wd-btn wd-btn--text",
        size: "small",
        onClick: resetFilters
      }, {
        default: withCtx(() => [...(_cache[21] || (_cache[21] = [
          createTextVNode("重置", -1)
        ]))]),
        _: 1
      })
    ]),
    createElementVNode("div", _hoisted_23, [
      (openBlock(), createElementBlock(Fragment, null, renderList(LANES, (lane) => {
        return createElementVNode("section", {
          key: lane.key,
          class: normalizeClass(["wd-lane", ['wd-lane--' + lane.key, { 'is-collapsed': collapsed[lane.key] }]])
        }, [
          createElementVNode("button", {
            class: "wd-lane__head",
            type: "button",
            "aria-expanded": collapsed[lane.key] ? 'false' : 'true',
            onClick: $event => (toggleLane(lane.key))
          }, [
            _cache[23] || (_cache[23] = createElementVNode("span", { class: "wd-lane__dot" }, null, -1)),
            createElementVNode("span", _hoisted_25, toDisplayString(lane.label), 1),
            createElementVNode("span", _hoisted_26, toDisplayString(num(state[lane.key].total)) + " 条", 1),
            createElementVNode("span", _hoisted_27, "本页 " + toDisplayString(laneHours(lane.key)) + " 学时", 1),
            createVNode(_component_el_icon, { class: "wd-lane__caret" }, {
              default: withCtx(() => [
                createVNode(unref(ArrowDown))
              ]),
              _: 1
            })
          ], 8, _hoisted_24),
          withDirectives(createElementVNode("div", {
            ref_for: true,
            ref: (el) => setLaneBody(lane.key, el),
            class: "wd-lane__body"
          }, [
            (state[lane.key].loading && !state[lane.key].rows.length)
              ? (openBlock(), createElementBlock("div", _hoisted_28, [
                  (openBlock(), createElementBlock(Fragment, null, renderList(2, (n) => {
                    return createElementVNode("div", {
                      key: n,
                      class: "wd-skeleton__card"
                    }, [...(_cache[24] || (_cache[24] = [
                      createElementVNode("div", { class: "wd-skeleton__line wd-skeleton__line--title" }, null, -1),
                      createElementVNode("div", { class: "wd-skeleton__line" }, null, -1),
                      createElementVNode("div", { class: "wd-skeleton__line wd-skeleton__line--short" }, null, -1)
                    ]))])
                  }), 64))
                ]))
              : (state[lane.key].error)
                ? (openBlock(), createElementBlock("div", _hoisted_29, [
                    createVNode(_component_el_icon, { class: "wd-state__icon" }, {
                      default: withCtx(() => [
                        createVNode(unref(CircleClose))
                      ]),
                      _: 1
                    }),
                    createElementVNode("p", _hoisted_30, toDisplayString(lane.label) + "列加载失败", 1),
                    createElementVNode("p", _hoisted_31, toDisplayString(state[lane.key].error), 1),
                    createVNode(_component_el_button, {
                      class: "wd-btn wd-btn--tiny",
                      size: "small",
                      onClick: $event => (loadLane(lane.key))
                    }, {
                      default: withCtx(() => [...(_cache[25] || (_cache[25] = [
                        createTextVNode("重试", -1)
                      ]))]),
                      _: 1
                    }, 8, ["onClick"])
                  ]))
                : (!state[lane.key].rows.length)
                  ? (openBlock(), createElementBlock("div", _hoisted_32, [
                      createVNode(_component_el_icon, { class: "wd-state__icon" }, {
                        default: withCtx(() => [
                          createVNode(unref(Document))
                        ]),
                        _: 1
                      }),
                      createElementVNode("p", _hoisted_33, toDisplayString(emptyTitle(lane.key)), 1),
                      createElementVNode("p", _hoisted_34, toDisplayString(emptySub(lane.key)), 1),
                      (filterDirty.value)
                        ? (openBlock(), createBlock(_component_el_button, {
                            key: 0,
                            class: "wd-btn wd-btn--tiny",
                            size: "small",
                            onClick: resetFilters
                          }, {
                            default: withCtx(() => [...(_cache[26] || (_cache[26] = [
                              createTextVNode("清除筛选", -1)
                            ]))]),
                            _: 1
                          }))
                        : (openBlock(), createBlock(_component_el_button, {
                            key: 1,
                            class: "wd-btn wd-btn--tiny",
                            size: "small",
                            onClick: $event => (loadLane(lane.key))
                          }, {
                            default: withCtx(() => [...(_cache[27] || (_cache[27] = [
                              createTextVNode("刷新本列", -1)
                            ]))]),
                            _: 1
                          }, 8, ["onClick"]))
                    ]))
                  : (openBlock(true), createElementBlock(Fragment, { key: 3 }, renderList(state[lane.key].rows, (plan) => {
                      return (openBlock(), createElementBlock("article", {
                        key: plan.id,
                        class: normalizeClass(["wd-card", { 'is-overdue': num(plan.overdue_days) > 0, 'is-done': lane.key === 'done' }])
                      }, [
                        createElementVNode("div", _hoisted_35, [
                          createElementVNode("span", {
                            class: "wd-card__name",
                            title: plan.plan_name
                          }, toDisplayString(plan.plan_name), 9, _hoisted_36),
                          (num(plan.overdue_days) > 0)
                            ? (openBlock(), createElementBlock("span", _hoisted_37, "超期 " + toDisplayString(num(plan.overdue_days)) + " 天", 1))
                            : (lane.key === 'done')
                              ? (openBlock(), createElementBlock("span", _hoisted_38, [
                                  createVNode(_component_el_icon, null, {
                                    default: withCtx(() => [
                                      createVNode(unref(CircleCheck))
                                    ]),
                                    _: 1
                                  }),
                                  _cache[28] || (_cache[28] = createTextVNode("已完成 ", -1))
                                ]))
                              : (nearDue(plan))
                                ? (openBlock(), createElementBlock("span", _hoisted_39, [
                                    createVNode(_component_el_icon, null, {
                                      default: withCtx(() => [
                                        createVNode(unref(Warning))
                                      ]),
                                      _: 1
                                    }),
                                    createTextVNode("剩 " + toDisplayString(daysLeft(plan)) + " 天 ", 1)
                                  ]))
                                : (openBlock(), createElementBlock("span", {
                                    key: 3,
                                    class: normalizeClass(["wd-tag", 'wd-tag--' + lane.key])
                                  }, [
                                    createVNode(_component_el_icon, null, {
                                      default: withCtx(() => [
                                        createVNode(unref(Clock))
                                      ]),
                                      _: 1
                                    }),
                                    createTextVNode(toDisplayString(lane.label), 1)
                                  ], 2))
                        ]),
                        createElementVNode("div", _hoisted_40, [
                          createElementVNode("span", _hoisted_41, toDisplayString(plan.plan_code), 1),
                          _cache[29] || (_cache[29] = createElementVNode("span", { class: "wd-dot" }, "·", -1)),
                          createElementVNode("span", null, toDisplayString(plan.train_type_name || '未分类'), 1),
                          _cache[30] || (_cache[30] = createElementVNode("span", { class: "wd-dot" }, "·", -1)),
                          createElementVNode("span", null, toDisplayString(plan.plant_name || '厂区未定'), 1),
                          _cache[31] || (_cache[31] = createElementVNode("span", { class: "wd-dot" }, "·", -1)),
                          createElementVNode("span", null, toDisplayString(num(plan.my_batch_num)) + " 个批次", 1)
                        ]),
                        createElementVNode("div", _hoisted_42, [
                          _cache[32] || (_cache[32] = createElementVNode("span", { class: "wd-card__due-label" }, "完成期限", -1)),
                          createElementVNode("b", _hoisted_43, toDisplayString(shortDate(plan.end_date)), 1),
                          createElementVNode("span", _hoisted_44, toDisplayString(dueText(plan, lane.key)), 1)
                        ]),
                        createElementVNode("div", _hoisted_45, [
                          createElementVNode("div", _hoisted_46, [
                            createElementVNode("i", {
                              class: "wd-progress__bar",
                              style: normalizeStyle({ width: progressOf(plan, lane.key) + '%' })
                            }, null, 4)
                          ]),
                          createElementVNode("span", _hoisted_47, toDisplayString(progressOf(plan, lane.key)) + "%", 1),
                          _cache[33] || (_cache[33] = createElementVNode("span", { class: "wd-progress__label" }, "时间进度", -1))
                        ]),
                        createElementVNode("div", _hoisted_48, [
                          createElementVNode("span", _hoisted_49, [
                            createElementVNode("b", null, toDisplayString(num(plan.course_num)), 1),
                            _cache[34] || (_cache[34] = createTextVNode(" 应学课程", -1))
                          ]),
                          createElementVNode("span", _hoisted_50, [
                            createElementVNode("b", null, toDisplayString(num(plan.must_num)), 1),
                            _cache[35] || (_cache[35] = createTextVNode(" 必修", -1))
                          ]),
                          createElementVNode("span", _hoisted_51, [
                            createElementVNode("b", null, toDisplayString(hours(plan.require_hours)), 1),
                            _cache[36] || (_cache[36] = createTextVNode(" 学时", -1))
                          ])
                        ]),
                        createElementVNode("div", _hoisted_52, [
                          createVNode(_component_el_button, {
                            class: "wd-btn wd-btn--tiny",
                            size: "small",
                            onClick: $event => (openCourses(plan))
                          }, {
                            default: withCtx(() => [...(_cache[37] || (_cache[37] = [
                              createTextVNode("查看课程", -1)
                            ]))]),
                            _: 1
                          }, 8, ["onClick"]),
                          (lane.key !== 'done')
                            ? (openBlock(), createBlock(_component_el_button, {
                                key: 0,
                                class: "wd-btn wd-btn--primary wd-btn--tiny",
                                size: "small",
                                type: "primary",
                                disabled: num(plan.course_num) === 0,
                                onClick: $event => (openResume(plan))
                              }, {
                                default: withCtx(() => [
                                  createVNode(_component_el_icon, null, {
                                    default: withCtx(() => [
                                      createVNode(unref(ArrowRight))
                                    ]),
                                    _: 1
                                  }),
                                  createElementVNode("span", null, toDisplayString(lane.key === 'start' ? '去学习' : '继续学习'), 1)
                                ]),
                                _: 2
                              }, 1032, ["disabled", "onClick"]))
                            : createCommentVNode("", true),
                          createVNode(_component_el_button, {
                            class: "wd-btn wd-btn--tiny",
                            size: "small",
                            onClick: $event => (openOverview(plan))
                          }, {
                            default: withCtx(() => [...(_cache[38] || (_cache[38] = [
                              createTextVNode("培训概况", -1)
                            ]))]),
                            _: 1
                          }, 8, ["onClick"]),
                          createVNode(_component_el_button, {
                            class: "wd-btn wd-btn--text wd-btn--tiny",
                            size: "small",
                            onClick: $event => (openPlanForm(plan))
                          }, {
                            default: withCtx(() => [...(_cache[39] || (_cache[39] = [
                              createTextVNode("计划详情", -1)
                            ]))]),
                            _: 1
                          }, 8, ["onClick"])
                        ])
                      ], 2))
                    }), 128))
          ], 512), [
            [vShow, !collapsed[lane.key]]
          ]),
          withDirectives(createElementVNode("div", _hoisted_53, [
            (num(state[lane.key].total) > PAGE_SIZE)
              ? (openBlock(), createBlock(_component_el_pagination, {
                  key: 0,
                  small: "",
                  background: "",
                  layout: "prev, pager, next",
                  total: num(state[lane.key].total),
                  "page-size": PAGE_SIZE,
                  "current-page": state[lane.key].page,
                  onCurrentChange: (p) => gotoPage(lane.key, p)
                }, null, 8, ["total", "current-page", "onCurrentChange"]))
              : (openBlock(), createElementBlock("span", _hoisted_54, toDisplayString(num(state[lane.key].total)) + " 条 · 每页 " + toDisplayString(PAGE_SIZE) + " 条", 1))
          ], 512), [
            [vShow, !collapsed[lane.key]]
          ])
        ], 2)
      }), 64))
    ]),
    createVNode(_component_el_dialog, {
      modelValue: planForm.visible,
      "onUpdate:modelValue": _cache[2] || (_cache[2] = $event => ((planForm.visible) = $event)),
      title: "计划详情（平台生成表单，只读）",
      width: "80%",
      top: "5vh",
      "append-to-body": "",
      "destroy-on-close": ""
    }, {
      default: withCtx(() => [
        _cache[40] || (_cache[40] = createElementVNode("p", { class: "wd-modal__tip" }, "计划字段由平台生成表单维护，本页只读查看，不提供新增、修改与删除；关闭后不会写库。", -1)),
        _cache[41] || (_cache[41] = createElementVNode("p", { class: "wd-modal__tip wd-modal__tip--sub" }, "表单里改了计划并保存时，关闭后本页会重取当前列与页头统计。", -1)),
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
      "onUpdate:modelValue": _cache[4] || (_cache[4] = $event => ((courseModal.visible) = $event)),
      title: "课程清单（只读）",
      width: "720px",
      "append-to-body": ""
    }, {
      footer: withCtx(() => [
        createVNode(_component_el_button, {
          class: "wd-btn",
          size: "small",
          onClick: _cache[3] || (_cache[3] = $event => (courseModal.visible = false))
        }, {
          default: withCtx(() => [...(_cache[42] || (_cache[42] = [
            createTextVNode("关闭", -1)
          ]))]),
          _: 1
        })
      ]),
      default: withCtx(() => [
        createElementVNode("div", _hoisted_55, [
          createElementVNode("span", _hoisted_56, toDisplayString(courseModal.planName), 1),
          createElementVNode("span", _hoisted_57, toDisplayString(courseModal.planCode), 1),
          createElementVNode("span", _hoisted_58, toDisplayString(num(courseModal.rows.length)) + " 门课程", 1)
        ]),
        withDirectives((openBlock(), createBlock(_component_el_table, {
          data: courseModal.rows,
          size: "small",
          "max-height": "420",
          class: "wd-table",
          "empty-text": "这个计划还没挂接课程"
        }, {
          default: withCtx(() => [
            createVNode(_component_el_table_column, {
              prop: "course_order",
              label: "顺序",
              width: "72",
              align: "center"
            }),
            createVNode(_component_el_table_column, {
              prop: "course_name",
              label: "课程名",
              "min-width": "240",
              "show-overflow-tooltip": ""
            }),
            createVNode(_component_el_table_column, {
              prop: "require_hours",
              label: "要求学时",
              width: "96",
              align: "right"
            }),
            createVNode(_component_el_table_column, {
              prop: "study_type",
              label: "必修选修",
              width: "96",
              align: "center"
            }),
            createVNode(_component_el_table_column, {
              prop: "link_status",
              label: "挂接状态",
              width: "96",
              align: "center"
            })
          ]),
          _: 1
        }, 8, ["data"])), [
          [_directive_loading, courseModal.loading]
        ]),
        (courseModal.error)
          ? (openBlock(), createElementBlock("p", _hoisted_59, toDisplayString(courseModal.error), 1))
          : createCommentVNode("", true),
        _cache[43] || (_cache[43] = createElementVNode("p", { class: "wd-modal__tip wd-modal__tip--sub" }, "顺序按课程顺序字段升序展示；本清单只读，课程维护在课程资源管理。", -1))
      ]),
      _: 1
    }, 8, ["modelValue"]),
    createVNode(_component_el_dialog, {
      modelValue: resume.visible,
      "onUpdate:modelValue": _cache[8] || (_cache[8] = $event => ((resume.visible) = $event)),
      title: "继续学习",
      width: "560px",
      "append-to-body": ""
    }, {
      footer: withCtx(() => [
        createVNode(_component_el_button, {
          class: "wd-btn",
          size: "small",
          onClick: _cache[7] || (_cache[7] = $event => (resume.visible = false))
        }, {
          default: withCtx(() => [...(_cache[45] || (_cache[45] = [
            createTextVNode("关闭", -1)
          ]))]),
          _: 1
        }),
        createVNode(_component_el_button, {
          class: "wd-btn wd-btn--primary",
          size: "small",
          type: "primary",
          disabled: ""
        }, {
          default: withCtx(() => [...(_cache[46] || (_cache[46] = [
            createTextVNode("打开课程学习页（待发布）", -1)
          ]))]),
          _: 1
        })
      ]),
      default: withCtx(() => [
        createElementVNode("div", _hoisted_60, [
          createElementVNode("div", _hoisted_61, [
            createElementVNode("span", _hoisted_62, toDisplayString(resume.plan ? resume.plan.plan_name : ''), 1),
            createElementVNode("span", {
              class: normalizeClass(["wd-tag", resume.plan ? 'wd-tag--' + resume.laneKey : ''])
            }, toDisplayString(resume.plan ? resume.plan.plan_status : ''), 3)
          ]),
          createElementVNode("p", _hoisted_63, " 完成期限 " + toDisplayString(resume.plan ? shortDate(resume.plan.end_date) : '—') + " · " + toDisplayString(resume.plan ? dueText(resume.plan, resume.laneKey) : ''), 1),
          createVNode(_component_el_form, {
            "label-width": "88px",
            class: "wd-resume__form",
            size: "small"
          }, {
            default: withCtx(() => [
              createVNode(_component_el_form_item, { label: "推荐课程" }, {
                default: withCtx(() => [
                  createVNode(_component_el_select, {
                    modelValue: resume.courseId,
                    "onUpdate:modelValue": _cache[5] || (_cache[5] = $event => ((resume.courseId) = $event)),
                    class: "wd-resume__select",
                    placeholder: "这个计划还没有可学课程",
                    disabled: !resume.courses.length,
                    loading: resume.loading
                  }, {
                    default: withCtx(() => [
                      (openBlock(true), createElementBlock(Fragment, null, renderList(resume.courses, (course) => {
                        return (openBlock(), createBlock(_component_el_option, {
                          key: course.course_id,
                          label: '第 ' + course.course_order + ' 门 · ' + course.course_name,
                          value: String(course.course_id)
                        }, null, 8, ["label", "value"]))
                      }), 128))
                    ]),
                    _: 1
                  }, 8, ["modelValue", "disabled", "loading"])
                ]),
                _: 1
              }),
              createVNode(_component_el_form_item, { label: "目标地址" }, {
                default: withCtx(() => [
                  createElementVNode("code", _hoisted_64, toDisplayString(resumeTarget.value), 1)
                ]),
                _: 1
              })
            ]),
            _: 1
          }),
          (resume.error)
            ? (openBlock(), createElementBlock("p", _hoisted_65, toDisplayString(resume.error), 1))
            : createCommentVNode("", true),
          createVNode(_component_el_alert, {
            class: "wd-resume__alert",
            type: "warning",
            closable: false,
            "show-icon": ""
          }, {
            title: withCtx(() => [...(_cache[44] || (_cache[44] = [
              createTextVNode(" 课程学习页 ", -1),
              createElementVNode("b", null, "kczj-xx", -1),
              createTextVNode(" 尚未发布（属学习中心），本页只展示计划、推荐课程与目标地址；待该页上线后按同一地址直接打开，不做无效跳转。 ", -1)
            ]))]),
            _: 1
          }),
          createVNode(_component_el_collapse, {
            modelValue: resume.openPanels,
            "onUpdate:modelValue": _cache[6] || (_cache[6] = $event => ((resume.openPanels) = $event)),
            class: "wd-resume__more"
          }, {
            default: withCtx(() => [
              createVNode(_component_el_collapse_item, {
                title: "计划范围与本人在册批次",
                name: "scope"
              }, {
                default: withCtx(() => [
                  createVNode(_component_el_descriptions, {
                    column: 2,
                    size: "small",
                    border: ""
                  }, {
                    default: withCtx(() => [
                      createVNode(_component_el_descriptions_item, { label: "培训类型" }, {
                        default: withCtx(() => [
                          createTextVNode(toDisplayString(detailOf('train_type_name') || '未分类'), 1)
                        ]),
                        _: 1
                      }),
                      createVNode(_component_el_descriptions_item, { label: "所属厂区" }, {
                        default: withCtx(() => [
                          createTextVNode(toDisplayString(detailOf('plant_name') || '未定'), 1)
                        ]),
                        _: 1
                      }),
                      createVNode(_component_el_descriptions_item, { label: "参训范围" }, {
                        default: withCtx(() => [
                          createTextVNode(toDisplayString(detailOf('scope_desc') || '未填'), 1)
                        ]),
                        _: 1
                      }),
                      createVNode(_component_el_descriptions_item, { label: "要求学时" }, {
                        default: withCtx(() => [
                          createTextVNode(toDisplayString(hours(detailOf('require_hours'))), 1)
                        ]),
                        _: 1
                      }),
                      createVNode(_component_el_descriptions_item, { label: "开始日期" }, {
                        default: withCtx(() => [
                          createTextVNode(toDisplayString(shortDate(detailOf('start_date'))), 1)
                        ]),
                        _: 1
                      }),
                      createVNode(_component_el_descriptions_item, { label: "完成期限" }, {
                        default: withCtx(() => [
                          createTextVNode(toDisplayString(shortDate(detailOf('end_date'))), 1)
                        ]),
                        _: 1
                      }),
                      createVNode(_component_el_descriptions_item, { label: "本人批次" }, {
                        default: withCtx(() => [
                          createTextVNode(toDisplayString(detailOf('batch_names') || '—'), 1)
                        ]),
                        _: 1
                      }),
                      createVNode(_component_el_descriptions_item, { label: "批次 / 对象行" }, {
                        default: withCtx(() => [
                          createTextVNode(toDisplayString(num(detailOf('my_batch_num'))) + " / " + toDisplayString(num(detailOf('my_obj_rows'))), 1)
                        ]),
                        _: 1
                      })
                    ]),
                    _: 1
                  })
                ]),
                _: 1
              })
            ]),
            _: 1
          }, 8, ["modelValue"])
        ])
      ]),
      _: 1
    }, 8, ["modelValue"])
  ]))
}
}

};
const Page = /*#__PURE__*/_export_sfc(_sfc_main, [['__scopeId',"data-v-8687aa01"]]);

export { Page, Page as default };
