const { computed, ref, reactive, onMounted, resolveComponent, resolveDirective, openBlock, createElementBlock, createElementVNode, toDisplayString, createVNode, unref, withCtx, createTextVNode, createBlock, createCommentVNode, Fragment, renderList, normalizeClass, withKeys, withDirectives, normalizeStyle, nextTick  } = window.__HC_VUE__ || {};
const { useRoute  } = window.__HC_VUE_ROUTER__ || {};

const _export_sfc = (sfc, props) => {
  const target = sfc.__vccOpts || sfc;
  for (const [key, val] of props) {
    target[key] = val;
  }
  return target;
};

const _hoisted_1 = {
  class: "zx-page",
  "data-page-archetype": "A13"
};
const _hoisted_2 = { class: "zx-head" };
const _hoisted_3 = { class: "zx-head__ops" };
const _hoisted_4 = { class: "zx-head__stamp" };
const _hoisted_5 = { class: "zx-filter" };
const _hoisted_6 = ["onClick"];
const _hoisted_7 = { class: "zx-pane" };
const _hoisted_8 = { class: "zx-kpis" };
const _hoisted_9 = { class: "zx-kpi__label" };
const _hoisted_10 = { class: "zx-kpi__value" };
const _hoisted_11 = { class: "zx-kpi__foot" };
const _hoisted_12 = { class: "zx-grid2" };
const _hoisted_13 = { class: "zx-card" };
const _hoisted_14 = { class: "zx-bars" };
const _hoisted_15 = {
  key: 0,
  class: "zx-empty"
};
const _hoisted_16 = ["onClick"];
const _hoisted_17 = { class: "zx-bar__name" };
const _hoisted_18 = { class: "zx-bar__track" };
const _hoisted_19 = { class: "zx-bar__value" };
const _hoisted_20 = { class: "zx-bar__extra" };
const _hoisted_21 = { class: "zx-card" };
const _hoisted_22 = { class: "zx-trend" };
const _hoisted_23 = {
  key: 0,
  viewBox: "0 0 640 230",
  role: "img",
  "aria-label": "近六个月完成率与学时"
};
const _hoisted_24 = ["y1", "y2"];
const _hoisted_25 = ["x", "y", "height"];
const _hoisted_26 = ["points"];
const _hoisted_27 = ["cx", "cy", "r", "onMouseenter"];
const _hoisted_28 = ["x"];
const _hoisted_29 = {
  key: 1,
  class: "zx-trend__tip"
};
const _hoisted_30 = { class: "zx-card zx-risksnap" };
const _hoisted_31 = { class: "zx-riskrow" };
const _hoisted_32 = ["onClick"];
const _hoisted_33 = { class: "zx-tablabel" };
const _hoisted_34 = { class: "zx-pane" };
const _hoisted_35 = { class: "zx-panehead" };
const _hoisted_36 = { class: "zx-panehead__ops" };
const _hoisted_37 = { class: "zx-progress" };
const _hoisted_38 = { class: "zx-pager" };
const _hoisted_39 = { class: "zx-tablabel" };
const _hoisted_40 = { class: "zx-pane" };
const _hoisted_41 = { class: "zx-progress" };
const _hoisted_42 = { class: "zx-pager" };
const _hoisted_43 = { class: "zx-tablabel" };
const _hoisted_44 = { class: "zx-pane" };
const _hoisted_45 = { class: "zx-progress" };
const _hoisted_46 = { class: "zx-pager" };
const _hoisted_47 = { class: "zx-pane" };
const _hoisted_48 = { class: "zx-panehead" };
const _hoisted_49 = { class: "zx-panehead__ops" };
const _hoisted_50 = {
  key: 0,
  class: "zx-empty zx-empty--big"
};
const _hoisted_51 = { class: "zx-kpis zx-kpis--drill" };
const _hoisted_52 = { class: "zx-kpi__label" };
const _hoisted_53 = { class: "zx-kpi__value" };
const _hoisted_54 = { class: "zx-kpi__foot" };
const _hoisted_55 = { class: "zx-grid2" };
const _hoisted_56 = { class: "zx-card" };
const _hoisted_57 = { class: "zx-card__head" };
const _hoisted_58 = { class: "zx-progress" };
const _hoisted_59 = { class: "zx-card" };
const _hoisted_60 = { class: "zx-card__head" };
const _hoisted_61 = { class: "zx-progress" };
const _hoisted_62 = { class: "zx-pager" };
const _hoisted_63 = { class: "zx-pane" };
const _hoisted_64 = { class: "zx-panehead" };
const _hoisted_65 = { class: "zx-panehead__ops" };
const _hoisted_66 = {
  key: 0,
  class: "zx-empty zx-empty--big"
};
const _hoisted_67 = { class: "zx-kpis zx-kpis--drill" };
const _hoisted_68 = { class: "zx-kpi__label" };
const _hoisted_69 = { class: "zx-kpi__value" };
const _hoisted_70 = { class: "zx-kpi__foot" };
const _hoisted_71 = { class: "zx-grid2" };
const _hoisted_72 = { class: "zx-card" };
const _hoisted_73 = { class: "zx-card__head" };
const _hoisted_74 = { class: "zx-card" };
const _hoisted_75 = { class: "zx-card__head" };
const _hoisted_76 = { class: "zx-progress" };
const _hoisted_77 = { class: "zx-pager" };
const PAGE_SIZE = 10;

const _sfc_main = {
  __name: 'Page',
  setup(__props) {

const ElMessage = new Proxy(function(){}, { apply(_t,_this,args){ const fn=(window.ElementPlus||{})["ElMessage"]; if(typeof fn==='function') return fn(...args); console.error('[lowcode] window.ElementPlus.ElMessage 未注入'); }, get(_t,prop){ const api=(window.ElementPlus||{})["ElMessage"]; const v=api&&api[prop]; return typeof v==='function'?v.bind(api):v; } });
const { Refresh, Download, Search, Filter, InfoFilled, DataAnalysis  } = window.ElementPlusIconsVue || {};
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


const route = useRoute();
const appKey = computed(() => {
  const hit = (route.path || '').match(/\/app\/([^/]+)\//);
  return hit ? hit[1] : (window.__HC_APP_ID__ || '')
});

const URL = {
  fresh: '/api/lc/data-service/ds_tj_fresh',
  overview: '/api/lc/data-service/ds_tj_overview',
  trend: '/api/lc/data-service/ds_tj_trend_zx',
  plant: '/api/lc/data-service/ds_tj_plant_zx',
  course: '/api/lc/data-service/ds_tj_course_rank_zx',
  courseDetail: '/api/lc/data-service/ds_tj_course_detail',
  courseLearners: '/api/lc/data-service/ds_tj_course_learners',
  plan: '/api/lc/data-service/ds_tj_plan_rank',
  planDetail: '/api/lc/data-service/ds_tj_plan_detail',
  planLearners: '/api/lc/data-service/ds_tj_plan_learners',
  learner: '/api/lc/data-service/ds_tj_learner_rank_zx',
  risk: '/api/lc/data-service/ds_tj_risk_zx'
};

const topic = ref('overview');
const plantName = ref('');
const keyword = ref('');
const riskType = ref('');
const loading = ref(false);
const errorMsg = ref('');
const helpVisible = ref(false);

const fresh = reactive({ dataAt: '', loadedAt: '' });
const overview = reactive({});
const trend = ref([]);
const plantRows = ref([]);
const courseRows = ref([]);
const planRows = ref([]);
const learnerRows = ref([]);
const learnerTotal = ref(0);
const risk = reactive({});

const courseId = ref('');
const courseDetail = reactive({});
const chapterRows = ref([]);
const courseLearners = ref([]);
const courseLearnerTotal = ref(0);
const planId = ref('');
const planDetail = reactive({});
const planCourseRows = ref([]);
const planTraineeRows = ref([]);
const planLearners = ref([]);
const planLearnerTotal = ref(0);

const learnerPage = ref(1);
const coursePage = ref(1);
const planPage = ref(1);
const courseLearnerPage = ref(1);
const planLearnerPage = ref(1);
const hoverMonth = ref(-1);

const loadingPlant = ref(false);
const loadingTrend = ref(false);
const loadingCourse = ref(false);
const loadingPlan = ref(false);
const loadingLearner = ref(false);
const loadingCourseDrill = ref(false);
const loadingPlanDrill = ref(false);

let seq = 0;

const plantOptions = [
  { label: '全部厂区', value: '' },
  { label: '北京总部', value: '北京总部' },
  { label: '苏州分公司', value: '苏州分公司' },
  { label: '广州分公司', value: '广州分公司' },
  { label: '集团全部', value: '集团全部' }
];

const kpis = computed(() => [
  { key: 'course', label: '课程总数', value: n(overview.courseTotal), foot: `已上架 ${n(overview.courseOnline)} 门`, tone: 'blue' },
  { key: 'plan', label: '培训计划', value: n(overview.planTotal), foot: `已下达 ${n(overview.planIssued)} 个`, tone: 'teal' },
  { key: 'learner', label: '参训学员', value: n(overview.learnerTotal), foot: '按培训档案去重', tone: 'navy' },
  { key: 'rate', label: '完成率', value: pct(overview.finishRate), foot: `${n(overview.finishNum)} / ${n(overview.shouldNum)} 人次`, tone: n(overview.finishRate) < 60 ? 'red' : 'teal' },
  { key: 'hours', label: '累计学时', value: n(overview.totalHours), foot: `均值 ${avgHours.value} 学时/人`, tone: 'amber' }
]);

const avgHours = computed(() => {
  const total = n(overview.learnerTotal);
  return total ? (n(overview.totalHours) / total).toFixed(1) : '0.0'
});

const riskSnapshot = computed(() => [
  { label: '超期未完成', value: n(risk.overdueNum), tone: 'red', type: 'overdue' },
  { label: '学习中断', value: n(risk.interruptCnt), tone: 'amber', type: 'interrupt' },
  { label: '挂机失败/超时', value: n(risk.idleFailCnt), tone: 'amber', type: 'idle' },
  { label: '低分课程', value: n(risk.lowCourseCnt), tone: 'red', type: 'low' },
  { label: '档案未归档', value: n(risk.pendingArchive), tone: 'blue', type: 'archive' }
]);

const trendGrid = [26, 72, 118, 164, 210];
const trendMaxHours = computed(() => Math.max(1, ...trend.value.map((r) => n(r.studyHours))));
const trendPoints = computed(() => trend.value.map((r, i) => `${trendX(i)},${trendLineY(r.finishRate)}`).join(' '));

const learnerPageRows = computed(() => learnerRows.value.slice((learnerPage.value - 1) * PAGE_SIZE, learnerPage.value * PAGE_SIZE));
const coursePageRows = computed(() => courseRows.value.slice((coursePage.value - 1) * PAGE_SIZE, coursePage.value * PAGE_SIZE));
const planPageRows = computed(() => planRows.value.slice((planPage.value - 1) * PAGE_SIZE, planPage.value * PAGE_SIZE));
const courseLearnerPageRows = computed(() => courseLearners.value.slice((courseLearnerPage.value - 1) * PAGE_SIZE, courseLearnerPage.value * PAGE_SIZE));
const planLearnerPageRows = computed(() => planLearners.value.slice((planLearnerPage.value - 1) * PAGE_SIZE, planLearnerPage.value * PAGE_SIZE));

const courseKpis = computed(() => [
  { label: '选学人数', value: n(courseDetail.learnerCnt), foot: '有学习或评价记录' },
  { label: '平均进度', value: pct(courseDetail.avgProgress), foot: '按章节学习进度平均' },
  { label: '完成率', value: pct(courseDetail.finishRate), foot: '已完成记录 ÷ 总记录' },
  { label: '平均评分', value: courseDetail.avgScore == null ? '—' : n(courseDetail.avgScore), foot: `评价 ${n(courseDetail.evalCnt)} 条` }
]);

const planKpis = computed(() => [
  { label: '应参训', value: n(planDetail.shouldNum), foot: '统计行口径' },
  { label: '已完成', value: n(planDetail.finishNum), foot: n(planDetail.status) },
  { label: '完成率', value: pct(planDetail.finishRate), foot: '按计划归集' },
  { label: '超期未完成', value: n(planDetail.overdueNum), foot: '人' },
  { label: '参训学员', value: n(planLearnerTotal.value), foot: '按参训班组匹配档案' }
]);

function n(value) {
  const num = Number(value);
  return Number.isFinite(num) ? num : 0
}
function pct(value) {
  return n(value).toFixed(2) + '%'
}
function fmt(value) {
  if (!value) return '—'
  return String(value).replace('T', ' ').slice(0, 16)
}
function progressTone(value) {
  const v = n(value);
  if (v >= 80) return 'is-good'
  if (v >= 50) return 'is-mid'
  return 'is-low'
}
function riskTagType(level) {
  if (level === '高') return 'danger'
  if (level === '中') return 'warning'
  return 'info'
}
function trendX(i) {
  const span = 620 - 48;
  return 48 + (trend.value.length > 1 ? (i * span) / (trend.value.length - 1) : span / 2)
}
function trendLineY(value) {
  return 210 - (n(value) / 100) * (210 - 26)
}
function trendBarY(value) {
  const max = trendMaxHours.value;
  return 210 - (n(value) / max) * 120
}

function call(url, body) {
  const token = seq;
  return request({ url, method: 'post', data: body || {} }).then((res) => {
    if (token !== seq) return null
    if (res && res.code !== undefined && Number(res.code) !== 200) throw new Error(res.msg || '服务返回异常')
    return res && res.data !== undefined ? res.data : res
  })
}
function asRows(data) {
  if (Array.isArray(data)) return data
  if (data && Array.isArray(data.rows)) return data.rows
  return []
}
function one(data) {
  return asRows(data)[0] || {}
}

function params() {
  return { plantName: plantName.value || '' }
}

function loadFresh() {
  return call(URL.fresh, {}).then((data) => {
    if (!data) return
    const row = one(data);
    fresh.dataAt = fmt(row.loadedAt);
    fresh.loadedAt = row.loadedAt || '';
  })
}
function loadOverview() {
  return call(URL.overview, params()).then((data) => {
    if (!data) return
    Object.assign(overview, one(data));
  })
}
function loadTrend() {
  loadingTrend.value = true;
  return call(URL.trend, params())
    .then((data) => { if (data) trend.value = asRows(data); })
    .finally(() => { loadingTrend.value = false; })
}
function loadPlant() {
  loadingPlant.value = true;
  return call(URL.plant, {})
    .then((data) => { if (data) plantRows.value = asRows(data); })
    .finally(() => { loadingPlant.value = false; })
}
function loadRisk() {
  return call(URL.risk, params()).then((data) => { if (data) Object.assign(risk, one(data)); })
}
function loadCourses() {
  loadingCourse.value = true;
  return call(URL.course, params())
    .then((data) => { if (data) courseRows.value = asRows(data); })
    .finally(() => { loadingCourse.value = false; })
}
function loadPlans() {
  loadingPlan.value = true;
  return call(URL.plan, params())
    .then((data) => { if (data) planRows.value = asRows(data); })
    .finally(() => { loadingPlan.value = false; })
}
function loadLearners() {
  loadingLearner.value = true;
  return call(URL.learner, { ...params(), keyword: keyword.value, riskType: riskType.value })
    .then((data) => {
      if (!data) return
      learnerRows.value = asRows(data);
      learnerTotal.value = n(learnerRows.value[0] && learnerRows.value[0].total) || learnerRows.value.length;
    })
    .finally(() => { loadingLearner.value = false; })
}
function loadCourseDrill() {
  if (!courseId.value) return
  loadingCourseDrill.value = true;
  courseLearnerPage.value = 1;
  return Promise.all([
    call(URL.courseDetail, { courseId: courseId.value }),
    call(URL.courseLearners, { courseId: courseId.value })
  ]).then(([detail, learners]) => {
    const rows = asRows(detail);
    const head = rows.find((r) => r.row_type === 'course') || {};
    Object.keys(courseDetail).forEach((k) => delete courseDetail[k]);
    Object.assign(courseDetail, head);
    chapterRows.value = rows.filter((r) => r.row_type === 'chapter');
    courseLearners.value = asRows(learners);
    courseLearnerTotal.value = n(courseLearners.value[0] && courseLearners.value[0].total) || courseLearners.value.length;
  }).finally(() => { loadingCourseDrill.value = false; })
}
function loadPlanDrill() {
  if (!planId.value) return
  loadingPlanDrill.value = true;
  planLearnerPage.value = 1;
  return Promise.all([
    call(URL.planDetail, { planId: planId.value }),
    call(URL.planLearners, { planId: planId.value })
  ]).then(([detail, learners]) => {
    const rows = asRows(detail);
    const head = rows.find((r) => r.row_type === 'plan') || {};
    Object.keys(planDetail).forEach((k) => delete planDetail[k]);
    Object.assign(planDetail, head);
    planCourseRows.value = rows.filter((r) => r.row_type === 'course');
    planTraineeRows.value = rows.filter((r) => r.row_type === 'trainee');
    planLearners.value = asRows(learners);
    planLearnerTotal.value = n(planLearners.value[0] && planLearners.value[0].total) || planLearners.value.length;
  }).finally(() => { loadingPlanDrill.value = false; })
}

function reloadAll() {
  seq += 1;
  loading.value = true;
  errorMsg.value = '';
  return Promise.all([loadFresh(), loadOverview(), loadTrend(), loadPlant(), loadCourses(), loadPlans(), loadLearners(), loadRisk()])
    .catch((err) => { errorMsg.value = (err && err.message) || '接口异常'; })
    .finally(() => { loading.value = false; })
}
function refreshAll() {
  return reloadAll().then(() => ElMessage.success('已刷新，数据截至 ' + (fresh.dataAt || '—')))
}
function pickPlant(value) {
  plantName.value = plantName.value === value ? '' : value;
  learnerPage.value = 1;
  coursePage.value = 1;
  planPage.value = 1;
  seq += 1;
  loading.value = true;
  Promise.all([loadOverview(), loadTrend(), loadCourses(), loadPlans(), loadLearners(), loadRisk()])
    .catch((err) => { errorMsg.value = (err && err.message) || '接口异常'; })
    .finally(() => { loading.value = false; });
}
function applyLearnerFilter() {
  learnerPage.value = 1;
  loadLearners().catch((err) => ElMessage.error(err.message || '筛选失败'));
}
function resetFilters() {
  plantName.value = '';
  keyword.value = '';
  riskType.value = '';
  learnerPage.value = 1;
  refreshAll();
}
function onTopic(name) {
  if (name === 'learner') applyLearnerFilter();
  if (name === 'courseDrill' && courseId.value) loadCourseDrill();
  if (name === 'planDrill' && planId.value) loadPlanDrill();
}
async function openCourse(row) {
  topic.value = 'courseDrill';
  await nextTick();
  courseId.value = String(row.id);
  loadCourseDrill();
}
async function openPlan(row) {
  topic.value = 'planDrill';
  await nextTick();
  planId.value = String(row.id);
  loadPlanDrill();
}
function openArchive(row) {
  const path = `/app/${appKey.value}/dynamic/lc_yuangongdangan_aqsctrain/form?id=${row.id}&mode=view`;
  window.open(path, '_blank');
}
function goRisk() {
  window.location.href = `/app/${appKey.value}/dynamic/lc_kechengpingjia_aqsctrain/tjfx-fx`;
}
function exportCsv() {
  let rows = [];
  let name = '统计分析';
  if (topic.value === 'learner') { rows = learnerPageRows.value; name = '学员进度'; }
  else if (topic.value === 'course') { rows = coursePageRows.value; name = '课程完成'; }
  else if (topic.value === 'plan') { rows = planPageRows.value; name = '计划完成'; }
  else if (topic.value === 'courseDrill') { rows = courseLearners.value; name = '课程学员'; }
  else if (topic.value === 'planDrill') { rows = planLearners.value; name = '计划学员'; }
  if (!rows.length) {
    ElMessage.warning('当前页签没有可导出的数据');
    return
  }
  const keys = Object.keys(rows[0]).filter((k) => k !== 'total');
  const head = keys.join(',');
  const body = rows.map((row) => keys.map((k) => `"${String(row[k] == null ? '' : row[k]).replace(/"/g, '""')}"`).join(',')).join('\n');
  const blob = new Blob(['\ufeff' + head + '\n' + body], { type: 'text/csv;charset=utf-8' });
  const link = document.createElement('a');
  link.href = URL.createObjectURL(blob);
  link.download = `${name}-${fresh.dataAt.slice(0, 10) || 'export'}.csv`;
  link.click();
  URL.revokeObjectURL(link.href);
  ElMessage.success(`已导出 ${rows.length} 条`);
}

onMounted(reloadAll);

return (_ctx, _cache) => {
  const _component_el_button = resolveComponent("el-button");
  const _component_el_alert = resolveComponent("el-alert");
  const _component_el_input = resolveComponent("el-input");
  const _component_el_tab_pane = resolveComponent("el-tab-pane");
  const _component_el_option = resolveComponent("el-option");
  const _component_el_select = resolveComponent("el-select");
  const _component_el_table_column = resolveComponent("el-table-column");
  const _component_el_tag = resolveComponent("el-tag");
  const _component_el_table = resolveComponent("el-table");
  const _component_el_pagination = resolveComponent("el-pagination");
  const _component_el_icon = resolveComponent("el-icon");
  const _component_el_tabs = resolveComponent("el-tabs");
  const _component_el_dialog = resolveComponent("el-dialog");
  const _directive_loading = resolveDirective("loading");

  return (openBlock(), createElementBlock("div", _hoisted_1, [
    createElementVNode("header", _hoisted_2, [
      _cache[18] || (_cache[18] = createElementVNode("div", { class: "zx-head__main" }, [
        createElementVNode("h1", { class: "zx-head__title" }, "培训统计分析中心"),
        createElementVNode("p", { class: "zx-head__sub" }, "按总览 / 学员 / 课程 / 计划四个主题看培训全流程；点课程或计划行，直接下钻到全部学员")
      ], -1)),
      createElementVNode("div", _hoisted_3, [
        createElementVNode("span", _hoisted_4, "数据截至 " + toDisplayString(fresh.dataAt || '—'), 1),
        createVNode(_component_el_button, {
          icon: unref(Refresh),
          loading: loading.value,
          disabled: loading.value,
          onClick: refreshAll
        }, {
          default: withCtx(() => [...(_cache[15] || (_cache[15] = [
            createTextVNode("刷新", -1)
          ]))]),
          _: 1
        }, 8, ["icon", "loading", "disabled"]),
        createVNode(_component_el_button, {
          icon: unref(Download),
          onClick: exportCsv
        }, {
          default: withCtx(() => [...(_cache[16] || (_cache[16] = [
            createTextVNode("导出当前页签", -1)
          ]))]),
          _: 1
        }, 8, ["icon"]),
        createVNode(_component_el_button, {
          type: "primary",
          icon: unref(InfoFilled),
          onClick: _cache[0] || (_cache[0] = $event => (helpVisible.value = true))
        }, {
          default: withCtx(() => [...(_cache[17] || (_cache[17] = [
            createTextVNode("口径说明", -1)
          ]))]),
          _: 1
        }, 8, ["icon"])
      ])
    ]),
    (errorMsg.value)
      ? (openBlock(), createBlock(_component_el_alert, {
          key: 0,
          class: "zx-error",
          type: "error",
          closable: false,
          "show-icon": ""
        }, {
          title: withCtx(() => [
            createElementVNode("span", null, "数据加载失败：" + toDisplayString(errorMsg.value), 1),
            createVNode(_component_el_button, {
              link: "",
              type: "primary",
              onClick: reloadAll
            }, {
              default: withCtx(() => [...(_cache[19] || (_cache[19] = [
                createTextVNode("重试", -1)
              ]))]),
              _: 1
            })
          ]),
          _: 1
        }))
      : createCommentVNode("", true),
    createElementVNode("div", _hoisted_5, [
      _cache[22] || (_cache[22] = createElementVNode("span", { class: "zx-filter__label" }, "厂区", -1)),
      (openBlock(), createElementBlock(Fragment, null, renderList(plantOptions, (item) => {
        return createElementVNode("button", {
          key: item.value,
          class: normalizeClass(["zx-chip", { 'is-on': plantName.value === item.value }]),
          onClick: $event => (pickPlant(item.value))
        }, toDisplayString(item.label), 11, _hoisted_6)
      }), 64)),
      _cache[23] || (_cache[23] = createElementVNode("span", { class: "zx-filter__gap" }, null, -1)),
      createVNode(_component_el_input, {
        modelValue: keyword.value,
        "onUpdate:modelValue": _cache[1] || (_cache[1] = $event => ((keyword).value = $event)),
        class: "zx-search",
        placeholder: "搜学员姓名 / 工号",
        clearable: "",
        "prefix-icon": unref(Search),
        onKeyup: withKeys(applyLearnerFilter, ["enter"]),
        onClear: applyLearnerFilter
      }, null, 8, ["modelValue", "prefix-icon"]),
      createVNode(_component_el_button, {
        icon: unref(Filter),
        onClick: applyLearnerFilter
      }, {
        default: withCtx(() => [...(_cache[20] || (_cache[20] = [
          createTextVNode("筛选", -1)
        ]))]),
        _: 1
      }, 8, ["icon"]),
      createVNode(_component_el_button, {
        link: "",
        onClick: resetFilters
      }, {
        default: withCtx(() => [...(_cache[21] || (_cache[21] = [
          createTextVNode("复原", -1)
        ]))]),
        _: 1
      })
    ]),
    createVNode(_component_el_tabs, {
      modelValue: topic.value,
      "onUpdate:modelValue": _cache[13] || (_cache[13] = $event => ((topic).value = $event)),
      "tab-position": "left",
      class: "zx-tabs",
      onTabChange: onTopic
    }, {
      default: withCtx(() => [
        createVNode(_component_el_tab_pane, { name: "overview" }, {
          label: withCtx(() => [...(_cache[24] || (_cache[24] = [
            createElementVNode("span", { class: "zx-tablabel" }, "总览", -1)
          ]))]),
          default: withCtx(() => [
            createElementVNode("section", _hoisted_7, [
              createElementVNode("div", _hoisted_8, [
                (openBlock(true), createElementBlock(Fragment, null, renderList(kpis.value, (item) => {
                  return (openBlock(), createElementBlock("article", {
                    key: item.key,
                    class: normalizeClass(["zx-kpi", 'zx-kpi--' + item.tone])
                  }, [
                    createElementVNode("span", _hoisted_9, toDisplayString(item.label), 1),
                    createElementVNode("b", _hoisted_10, toDisplayString(item.value), 1),
                    createElementVNode("span", _hoisted_11, toDisplayString(item.foot), 1)
                  ], 2))
                }), 128))
              ]),
              createElementVNode("div", _hoisted_12, [
                createElementVNode("section", _hoisted_13, [
                  _cache[27] || (_cache[27] = createElementVNode("div", { class: "zx-card__head" }, [
                    createElementVNode("h2", null, "厂区完成率对比"),
                    createElementVNode("span", null, "按完成率升序，低于 60% 标红")
                  ], -1)),
                  withDirectives((openBlock(), createElementBlock("div", _hoisted_14, [
                    (!plantRows.value.length && !loadingPlant.value)
                      ? (openBlock(), createElementBlock("div", _hoisted_15, [
                          _cache[26] || (_cache[26] = createElementVNode("p", null, "当前范围暂无厂区统计", -1)),
                          createVNode(_component_el_button, {
                            size: "small",
                            onClick: resetFilters
                          }, {
                            default: withCtx(() => [...(_cache[25] || (_cache[25] = [
                              createTextVNode("复原筛选", -1)
                            ]))]),
                            _: 1
                          })
                        ]))
                      : createCommentVNode("", true),
                    (openBlock(true), createElementBlock(Fragment, null, renderList(plantRows.value, (row) => {
                      return (openBlock(), createElementBlock("button", {
                        key: row.plantName,
                        class: normalizeClass(["zx-bar", { 'is-risk': n(row.finishRate) < 60, 'is-on': plantName.value === row.plantName }]),
                        onClick: $event => (pickPlant(row.plantName))
                      }, [
                        createElementVNode("span", _hoisted_17, toDisplayString(row.plantName), 1),
                        createElementVNode("span", _hoisted_18, [
                          createElementVNode("i", {
                            style: normalizeStyle({ width: Math.max(2, n(row.finishRate)) + '%' })
                          }, null, 4)
                        ]),
                        createElementVNode("span", _hoisted_19, toDisplayString(pct(row.finishRate)), 1),
                        createElementVNode("span", _hoisted_20, "超期 " + toDisplayString(n(row.overdueNum)) + " 人 · 学时 " + toDisplayString(n(row.totalHours)), 1)
                      ], 10, _hoisted_16))
                    }), 128))
                  ])), [
                    [_directive_loading, loadingPlant.value]
                  ])
                ]),
                createElementVNode("section", _hoisted_21, [
                  _cache[29] || (_cache[29] = createElementVNode("div", { class: "zx-card__head" }, [
                    createElementVNode("h2", null, "近 6 个月走势"),
                    createElementVNode("span", null, "完成率折线 + 学习学时柱")
                  ], -1)),
                  withDirectives((openBlock(), createElementBlock("div", _hoisted_22, [
                    (trend.value.length)
                      ? (openBlock(), createElementBlock("svg", _hoisted_23, [
                          (openBlock(), createElementBlock(Fragment, null, renderList(trendGrid, (g) => {
                            return createElementVNode("line", {
                              key: 'g' + g,
                              class: "zx-trend__grid",
                              x1: "48",
                              x2: "620",
                              y1: g,
                              y2: g
                            }, null, 8, _hoisted_24)
                          }), 64)),
                          (openBlock(true), createElementBlock(Fragment, null, renderList(trend.value, (row, i) => {
                            return (openBlock(), createElementBlock("rect", {
                              key: 'b' + row.monthLabel,
                              class: "zx-trend__bar",
                              x: trendX(i) - 14,
                              y: trendBarY(row.studyHours),
                              width: "28",
                              height: 230 - 26 - trendBarY(row.studyHours),
                              rx: "3"
                            }, null, 8, _hoisted_25))
                          }), 128)),
                          createElementVNode("polyline", {
                            class: "zx-trend__line",
                            points: trendPoints.value
                          }, null, 8, _hoisted_26),
                          (openBlock(true), createElementBlock(Fragment, null, renderList(trend.value, (row, i) => {
                            return (openBlock(), createElementBlock("circle", {
                              key: 'c' + row.monthLabel,
                              class: "zx-trend__dot",
                              cx: trendX(i),
                              cy: trendLineY(row.finishRate),
                              r: hoverMonth.value === i ? 6 : 4,
                              tabindex: "0",
                              onMouseenter: $event => (hoverMonth.value = i),
                              onMouseleave: _cache[2] || (_cache[2] = $event => (hoverMonth.value = -1))
                            }, null, 40, _hoisted_27))
                          }), 128)),
                          (openBlock(true), createElementBlock(Fragment, null, renderList(trend.value, (row, i) => {
                            return (openBlock(), createElementBlock("text", {
                              key: 'x' + row.monthLabel,
                              class: "zx-trend__x",
                              x: trendX(i),
                              y: "224",
                              "text-anchor": "middle"
                            }, toDisplayString(row.monthLabel.slice(5)), 9, _hoisted_28))
                          }), 128))
                        ]))
                      : createCommentVNode("", true),
                    (hoverMonth.value >= 0)
                      ? (openBlock(), createElementBlock("div", _hoisted_29, toDisplayString(trend.value[hoverMonth.value].monthLabel) + " · 完成率 " + toDisplayString(pct(trend.value[hoverMonth.value].finishRate)) + " · 学时 " + toDisplayString(n(trend.value[hoverMonth.value].studyHours)) + " · 完成 " + toDisplayString(n(trend.value[hoverMonth.value].finishCnt)) + " 人次 ", 1))
                      : createCommentVNode("", true),
                    _cache[28] || (_cache[28] = createElementVNode("p", { class: "zx-foot" }, "完成率取当期完成率快照；学时按学习记录最近学习月归集；缺月补 0 不断线。", -1))
                  ])), [
                    [_directive_loading, loadingTrend.value]
                  ])
                ])
              ]),
              createElementVNode("section", _hoisted_30, [
                _cache[30] || (_cache[30] = createElementVNode("div", { class: "zx-card__head" }, [
                  createElementVNode("h2", null, "一眼看风险"),
                  createElementVNode("span", null, "点击进入风险与质量分析")
                ], -1)),
                createElementVNode("div", _hoisted_31, [
                  (openBlock(true), createElementBlock(Fragment, null, renderList(riskSnapshot.value, (item) => {
                    return (openBlock(), createElementBlock("button", {
                      key: item.label,
                      class: normalizeClass(["zx-riskitem", 'is-' + item.tone]),
                      onClick: $event => (goRisk())
                    }, [
                      createElementVNode("b", null, toDisplayString(item.value), 1),
                      createElementVNode("span", null, toDisplayString(item.label), 1)
                    ], 10, _hoisted_32))
                  }), 128))
                ])
              ])
            ])
          ]),
          _: 1
        }),
        createVNode(_component_el_tab_pane, { name: "learner" }, {
          label: withCtx(() => [
            createElementVNode("span", _hoisted_33, "学员（" + toDisplayString(learnerTotal.value) + "）", 1)
          ]),
          default: withCtx(() => [
            createElementVNode("section", _hoisted_34, [
              createElementVNode("div", _hoisted_35, [
                _cache[32] || (_cache[32] = createElementVNode("h2", null, "学员学习进度", -1)),
                createElementVNode("div", _hoisted_36, [
                  createVNode(_component_el_select, {
                    modelValue: riskType.value,
                    "onUpdate:modelValue": _cache[3] || (_cache[3] = $event => ((riskType).value = $event)),
                    size: "small",
                    style: {"width":"140px"},
                    onChange: applyLearnerFilter
                  }, {
                    default: withCtx(() => [
                      createVNode(_component_el_option, {
                        label: "全部学员",
                        value: ""
                      }),
                      createVNode(_component_el_option, {
                        label: "只看风险学员",
                        value: "风险"
                      }),
                      createVNode(_component_el_option, {
                        label: "学时不足",
                        value: "学时不足"
                      }),
                      createVNode(_component_el_option, {
                        label: "进度偏低",
                        value: "进度偏低"
                      }),
                      createVNode(_component_el_option, {
                        label: "档案未归档",
                        value: "档案未归档"
                      })
                    ]),
                    _: 1
                  }, 8, ["modelValue"]),
                  createVNode(_component_el_button, {
                    size: "small",
                    icon: unref(Download),
                    onClick: exportCsv
                  }, {
                    default: withCtx(() => [...(_cache[31] || (_cache[31] = [
                      createTextVNode("导出", -1)
                    ]))]),
                    _: 1
                  }, 8, ["icon"])
                ])
              ]),
              withDirectives((openBlock(), createBlock(_component_el_table, {
                data: learnerPageRows.value,
                class: "zx-table",
                size: "small",
                stripe: ""
              }, {
                default: withCtx(() => [
                  createVNode(_component_el_table_column, {
                    prop: "learnerName",
                    label: "学员",
                    "min-width": "120",
                    fixed: ""
                  }),
                  createVNode(_component_el_table_column, {
                    prop: "learnerNo",
                    label: "工号",
                    width: "130"
                  }),
                  createVNode(_component_el_table_column, {
                    prop: "plantName",
                    label: "厂区",
                    width: "110"
                  }),
                  createVNode(_component_el_table_column, {
                    prop: "teamName",
                    label: "班组",
                    width: "110"
                  }),
                  createVNode(_component_el_table_column, {
                    prop: "postName",
                    label: "岗位",
                    width: "110"
                  }),
                  createVNode(_component_el_table_column, {
                    label: "累计学时",
                    width: "100",
                    align: "right"
                  }, {
                    default: withCtx(({ row }) => [
                      createElementVNode("span", {
                        class: normalizeClass({ 'zx-warn': n(row.hours) < 24 })
                      }, toDisplayString(n(row.hours)), 3)
                    ]),
                    _: 1
                  }),
                  createVNode(_component_el_table_column, {
                    prop: "finishedCnt",
                    label: "完成课程",
                    width: "100",
                    align: "right"
                  }),
                  createVNode(_component_el_table_column, {
                    label: "进度",
                    "min-width": "170"
                  }, {
                    default: withCtx(({ row }) => [
                      createElementVNode("div", _hoisted_37, [
                        createElementVNode("i", {
                          style: normalizeStyle({ width: n(row.progress) + '%' }),
                          class: normalizeClass(progressTone(row.progress))
                        }, null, 6),
                        createElementVNode("span", null, toDisplayString(n(row.progress)) + "%", 1)
                      ])
                    ]),
                    _: 1
                  }),
                  createVNode(_component_el_table_column, {
                    label: "风险",
                    width: "120"
                  }, {
                    default: withCtx(({ row }) => [
                      createVNode(_component_el_tag, {
                        size: "small",
                        type: riskTagType(row.riskLevel),
                        effect: "light"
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
                    prop: "archiveStatus",
                    label: "档案",
                    width: "100"
                  }),
                  createVNode(_component_el_table_column, {
                    label: "最近学习",
                    width: "150"
                  }, {
                    default: withCtx(({ row }) => [
                      createTextVNode(toDisplayString(fmt(row.lastTime)), 1)
                    ]),
                    _: 1
                  }),
                  createVNode(_component_el_table_column, {
                    label: "操作",
                    width: "90",
                    fixed: "right"
                  }, {
                    default: withCtx(({ row }) => [
                      createVNode(_component_el_button, {
                        link: "",
                        type: "primary",
                        size: "small",
                        onClick: $event => (openArchive(row))
                      }, {
                        default: withCtx(() => [...(_cache[33] || (_cache[33] = [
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
              createElementVNode("div", _hoisted_38, [
                createVNode(_component_el_pagination, {
                  "current-page": learnerPage.value,
                  "onUpdate:currentPage": _cache[4] || (_cache[4] = $event => ((learnerPage).value = $event)),
                  "page-size": PAGE_SIZE,
                  total: learnerTotal.value,
                  layout: "total, prev, pager, next, jumper",
                  background: ""
                }, null, 8, ["current-page", "total"])
              ])
            ])
          ]),
          _: 1
        }),
        createVNode(_component_el_tab_pane, { name: "course" }, {
          label: withCtx(() => [
            createElementVNode("span", _hoisted_39, "课程（" + toDisplayString(courseRows.value.length) + "）", 1)
          ]),
          default: withCtx(() => [
            createElementVNode("section", _hoisted_40, [
              _cache[35] || (_cache[35] = createElementVNode("div", { class: "zx-panehead" }, [
                createElementVNode("h2", null, "课程学习完成情况"),
                createElementVNode("span", { class: "zx-panehead__hint" }, "按选学人数降序；点行进入课程下钻，看该课程全部学员")
              ], -1)),
              withDirectives((openBlock(), createBlock(_component_el_table, {
                data: coursePageRows.value,
                class: "zx-table",
                size: "small",
                stripe: ""
              }, {
                default: withCtx(() => [
                  createVNode(_component_el_table_column, {
                    prop: "courseName",
                    label: "课程",
                    "min-width": "200",
                    fixed: "",
                    "show-overflow-tooltip": ""
                  }),
                  createVNode(_component_el_table_column, {
                    prop: "courseCode",
                    label: "编码",
                    width: "130"
                  }),
                  createVNode(_component_el_table_column, {
                    prop: "courseType",
                    label: "类别",
                    width: "110"
                  }),
                  createVNode(_component_el_table_column, {
                    prop: "courseStatus",
                    label: "状态",
                    width: "90"
                  }),
                  createVNode(_component_el_table_column, {
                    prop: "chapter_count",
                    label: "章节",
                    width: "70",
                    align: "right"
                  }),
                  createVNode(_component_el_table_column, {
                    prop: "total_hours",
                    label: "学时",
                    width: "70",
                    align: "right"
                  }),
                  createVNode(_component_el_table_column, {
                    prop: "learnerCnt",
                    label: "选学人数",
                    width: "90",
                    align: "right"
                  }),
                  createVNode(_component_el_table_column, {
                    label: "平均进度",
                    "min-width": "160"
                  }, {
                    default: withCtx(({ row }) => [
                      createElementVNode("div", _hoisted_41, [
                        createElementVNode("i", {
                          style: normalizeStyle({ width: n(row.avgProgress) + '%' }),
                          class: normalizeClass(progressTone(row.avgProgress))
                        }, null, 6),
                        createElementVNode("span", null, toDisplayString(n(row.avgProgress)) + "%", 1)
                      ])
                    ]),
                    _: 1
                  }),
                  createVNode(_component_el_table_column, {
                    label: "完成率",
                    width: "110",
                    align: "right"
                  }, {
                    default: withCtx(({ row }) => [
                      createElementVNode("span", {
                        class: normalizeClass({ 'zx-warn': n(row.finishRate) < 50 })
                      }, toDisplayString(pct(row.finishRate)), 3)
                    ]),
                    _: 1
                  }),
                  createVNode(_component_el_table_column, {
                    label: "评分",
                    width: "80",
                    align: "right"
                  }, {
                    default: withCtx(({ row }) => [
                      createTextVNode(toDisplayString(row.avgScore == null ? '—' : n(row.avgScore)), 1)
                    ]),
                    _: 1
                  }),
                  createVNode(_component_el_table_column, {
                    label: "操作",
                    width: "100",
                    fixed: "right"
                  }, {
                    default: withCtx(({ row }) => [
                      createVNode(_component_el_button, {
                        link: "",
                        type: "primary",
                        size: "small",
                        onClick: $event => (openCourse(row))
                      }, {
                        default: withCtx(() => [...(_cache[34] || (_cache[34] = [
                          createTextVNode("下钻", -1)
                        ]))]),
                        _: 1
                      }, 8, ["onClick"])
                    ]),
                    _: 1
                  })
                ]),
                _: 1
              }, 8, ["data"])), [
                [_directive_loading, loadingCourse.value]
              ]),
              createElementVNode("div", _hoisted_42, [
                createVNode(_component_el_pagination, {
                  "current-page": coursePage.value,
                  "onUpdate:currentPage": _cache[5] || (_cache[5] = $event => ((coursePage).value = $event)),
                  "page-size": PAGE_SIZE,
                  total: courseRows.value.length,
                  layout: "total, prev, pager, next",
                  background: ""
                }, null, 8, ["current-page", "total"])
              ])
            ])
          ]),
          _: 1
        }),
        createVNode(_component_el_tab_pane, { name: "plan" }, {
          label: withCtx(() => [
            createElementVNode("span", _hoisted_43, "计划（" + toDisplayString(planRows.value.length) + "）", 1)
          ]),
          default: withCtx(() => [
            createElementVNode("section", _hoisted_44, [
              _cache[37] || (_cache[37] = createElementVNode("div", { class: "zx-panehead" }, [
                createElementVNode("h2", null, "培训计划完成情况"),
                createElementVNode("span", { class: "zx-panehead__hint" }, "完成率按计划归集的统计行计算；点行进入计划下钻，看参训班组与全部学员")
              ], -1)),
              withDirectives((openBlock(), createBlock(_component_el_table, {
                data: planPageRows.value,
                class: "zx-table",
                size: "small",
                stripe: ""
              }, {
                default: withCtx(() => [
                  createVNode(_component_el_table_column, {
                    prop: "name",
                    label: "计划",
                    "min-width": "220",
                    fixed: "",
                    "show-overflow-tooltip": ""
                  }),
                  createVNode(_component_el_table_column, {
                    prop: "code",
                    label: "编号",
                    width: "130"
                  }),
                  createVNode(_component_el_table_column, {
                    prop: "trainType",
                    label: "类型",
                    width: "120"
                  }),
                  createVNode(_component_el_table_column, {
                    prop: "plantName",
                    label: "厂区",
                    width: "110"
                  }),
                  createVNode(_component_el_table_column, {
                    prop: "status",
                    label: "状态",
                    width: "90"
                  }),
                  createVNode(_component_el_table_column, {
                    prop: "courseCnt",
                    label: "课程",
                    width: "70",
                    align: "right"
                  }),
                  createVNode(_component_el_table_column, {
                    prop: "traineeGroups",
                    label: "参训组",
                    width: "80",
                    align: "right"
                  }),
                  createVNode(_component_el_table_column, {
                    prop: "shouldNum",
                    label: "应参训",
                    width: "90",
                    align: "right"
                  }),
                  createVNode(_component_el_table_column, {
                    prop: "finishNum",
                    label: "已完成",
                    width: "90",
                    align: "right"
                  }),
                  createVNode(_component_el_table_column, {
                    label: "完成率",
                    width: "160"
                  }, {
                    default: withCtx(({ row }) => [
                      createElementVNode("div", _hoisted_45, [
                        createElementVNode("i", {
                          style: normalizeStyle({ width: Math.min(100, n(row.finishRate)) + '%' }),
                          class: normalizeClass(progressTone(row.finishRate))
                        }, null, 6),
                        createElementVNode("span", null, toDisplayString(pct(row.finishRate)), 1)
                      ])
                    ]),
                    _: 1
                  }),
                  createVNode(_component_el_table_column, {
                    label: "超期",
                    width: "80",
                    align: "right"
                  }, {
                    default: withCtx(({ row }) => [
                      createElementVNode("span", {
                        class: normalizeClass({ 'zx-warn': n(row.overdueNum) > 0 })
                      }, toDisplayString(n(row.overdueNum)), 3)
                    ]),
                    _: 1
                  }),
                  createVNode(_component_el_table_column, {
                    label: "操作",
                    width: "100",
                    fixed: "right"
                  }, {
                    default: withCtx(({ row }) => [
                      createVNode(_component_el_button, {
                        link: "",
                        type: "primary",
                        size: "small",
                        onClick: $event => (openPlan(row))
                      }, {
                        default: withCtx(() => [...(_cache[36] || (_cache[36] = [
                          createTextVNode("下钻", -1)
                        ]))]),
                        _: 1
                      }, 8, ["onClick"])
                    ]),
                    _: 1
                  })
                ]),
                _: 1
              }, 8, ["data"])), [
                [_directive_loading, loadingPlan.value]
              ]),
              createElementVNode("div", _hoisted_46, [
                createVNode(_component_el_pagination, {
                  "current-page": planPage.value,
                  "onUpdate:currentPage": _cache[6] || (_cache[6] = $event => ((planPage).value = $event)),
                  "page-size": PAGE_SIZE,
                  total: planRows.value.length,
                  layout: "total, prev, pager, next",
                  background: ""
                }, null, 8, ["current-page", "total"])
              ])
            ])
          ]),
          _: 1
        }),
        createVNode(_component_el_tab_pane, { name: "courseDrill" }, {
          label: withCtx(() => [...(_cache[38] || (_cache[38] = [
            createElementVNode("span", { class: "zx-tablabel" }, "课程下钻", -1)
          ]))]),
          default: withCtx(() => [
            createElementVNode("section", _hoisted_47, [
              createElementVNode("div", _hoisted_48, [
                _cache[40] || (_cache[40] = createElementVNode("h2", null, "单门课程 · 全部学员", -1)),
                createElementVNode("div", _hoisted_49, [
                  createVNode(_component_el_select, {
                    modelValue: courseId.value,
                    "onUpdate:modelValue": _cache[7] || (_cache[7] = $event => ((courseId).value = $event)),
                    filterable: "",
                    placeholder: "选择课程",
                    style: {"width":"320px"},
                    onChange: loadCourseDrill
                  }, {
                    default: withCtx(() => [
                      (openBlock(true), createElementBlock(Fragment, null, renderList(courseRows.value, (row) => {
                        return (openBlock(), createBlock(_component_el_option, {
                          key: row.id,
                          label: row.courseName,
                          value: String(row.id)
                        }, null, 8, ["label", "value"]))
                      }), 128))
                    ]),
                    _: 1
                  }, 8, ["modelValue"]),
                  createVNode(_component_el_button, {
                    size: "small",
                    icon: unref(Download),
                    disabled: !courseId.value,
                    onClick: exportCsv
                  }, {
                    default: withCtx(() => [...(_cache[39] || (_cache[39] = [
                      createTextVNode("导出", -1)
                    ]))]),
                    _: 1
                  }, 8, ["icon", "disabled"])
                ])
              ]),
              (!courseId.value)
                ? (openBlock(), createElementBlock("div", _hoisted_50, [
                    createVNode(_component_el_icon, null, {
                      default: withCtx(() => [
                        createVNode(unref(DataAnalysis))
                      ]),
                      _: 1
                    }),
                    _cache[42] || (_cache[42] = createElementVNode("p", null, "先在「课程」页签点一行，或在上方选择一门课程", -1)),
                    createVNode(_component_el_button, {
                      type: "primary",
                      plain: "",
                      onClick: _cache[8] || (_cache[8] = $event => (topic.value = 'course'))
                    }, {
                      default: withCtx(() => [...(_cache[41] || (_cache[41] = [
                        createTextVNode("去课程列表", -1)
                      ]))]),
                      _: 1
                    })
                  ]))
                : (openBlock(), createElementBlock(Fragment, { key: 1 }, [
                    createElementVNode("div", _hoisted_51, [
                      (openBlock(true), createElementBlock(Fragment, null, renderList(courseKpis.value, (item) => {
                        return (openBlock(), createElementBlock("article", {
                          key: item.label,
                          class: "zx-kpi"
                        }, [
                          createElementVNode("span", _hoisted_52, toDisplayString(item.label), 1),
                          createElementVNode("b", _hoisted_53, toDisplayString(item.value), 1),
                          createElementVNode("span", _hoisted_54, toDisplayString(item.foot), 1)
                        ]))
                      }), 128))
                    ]),
                    createElementVNode("div", _hoisted_55, [
                      createElementVNode("section", _hoisted_56, [
                        createElementVNode("div", _hoisted_57, [
                          _cache[43] || (_cache[43] = createElementVNode("h2", null, "章节进度", -1)),
                          createElementVNode("span", null, toDisplayString(courseDetail.name) + " · " + toDisplayString(courseDetail.code), 1)
                        ]),
                        withDirectives((openBlock(), createBlock(_component_el_table, {
                          data: chapterRows.value,
                          size: "small",
                          class: "zx-table"
                        }, {
                          default: withCtx(() => [
                            createVNode(_component_el_table_column, {
                              prop: "sortNo",
                              label: "序",
                              width: "55"
                            }),
                            createVNode(_component_el_table_column, {
                              prop: "name",
                              label: "章节",
                              "min-width": "180",
                              "show-overflow-tooltip": ""
                            }),
                            createVNode(_component_el_table_column, {
                              prop: "typeName",
                              label: "必修/选修",
                              width: "95"
                            }),
                            createVNode(_component_el_table_column, {
                              prop: "chapterHours",
                              label: "学时",
                              width: "70",
                              align: "right"
                            }),
                            createVNode(_component_el_table_column, {
                              label: "平均进度",
                              "min-width": "150"
                            }, {
                              default: withCtx(({ row }) => [
                                createElementVNode("div", _hoisted_58, [
                                  createElementVNode("i", {
                                    style: normalizeStyle({ width: n(row.chapterProgress) + '%' }),
                                    class: normalizeClass(progressTone(row.chapterProgress))
                                  }, null, 6),
                                  createElementVNode("span", null, toDisplayString(n(row.chapterProgress)) + "%", 1)
                                ])
                              ]),
                              _: 1
                            }),
                            createVNode(_component_el_table_column, {
                              prop: "completedCnt",
                              label: "完成人次",
                              width: "90",
                              align: "right"
                            })
                          ]),
                          _: 1
                        }, 8, ["data"])), [
                          [_directive_loading, loadingCourseDrill.value]
                        ])
                      ]),
                      createElementVNode("section", _hoisted_59, [
                        createElementVNode("div", _hoisted_60, [
                          _cache[44] || (_cache[44] = createElementVNode("h2", null, "学员明细", -1)),
                          createElementVNode("span", null, "按进度降序，共 " + toDisplayString(courseLearnerTotal.value) + " 人", 1)
                        ]),
                        withDirectives((openBlock(), createBlock(_component_el_table, {
                          data: courseLearnerPageRows.value,
                          size: "small",
                          class: "zx-table"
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
                              label: "进度",
                              "min-width": "140"
                            }, {
                              default: withCtx(({ row }) => [
                                createElementVNode("div", _hoisted_61, [
                                  createElementVNode("i", {
                                    style: normalizeStyle({ width: n(row.progress) + '%' }),
                                    class: normalizeClass(progressTone(row.progress))
                                  }, null, 6),
                                  createElementVNode("span", null, toDisplayString(n(row.progress)) + "%", 1)
                                ])
                              ]),
                              _: 1
                            }),
                            createVNode(_component_el_table_column, {
                              prop: "finishedCnt",
                              label: "完成章节",
                              width: "90",
                              align: "right"
                            }),
                            createVNode(_component_el_table_column, {
                              prop: "hours",
                              label: "学时",
                              width: "70",
                              align: "right"
                            }),
                            createVNode(_component_el_table_column, {
                              prop: "studyStatus",
                              label: "状态",
                              width: "90"
                            }),
                            createVNode(_component_el_table_column, {
                              label: "评分",
                              width: "70",
                              align: "right"
                            }, {
                              default: withCtx(({ row }) => [
                                createTextVNode(toDisplayString(row.score == null ? '—' : n(row.score)), 1)
                              ]),
                              _: 1
                            })
                          ]),
                          _: 1
                        }, 8, ["data"])), [
                          [_directive_loading, loadingCourseDrill.value]
                        ]),
                        createElementVNode("div", _hoisted_62, [
                          createVNode(_component_el_pagination, {
                            "current-page": courseLearnerPage.value,
                            "onUpdate:currentPage": _cache[9] || (_cache[9] = $event => ((courseLearnerPage).value = $event)),
                            "page-size": PAGE_SIZE,
                            total: courseLearnerTotal.value,
                            layout: "total, prev, pager, next",
                            small: "",
                            background: ""
                          }, null, 8, ["current-page", "total"])
                        ])
                      ])
                    ])
                  ], 64))
            ])
          ]),
          _: 1
        }),
        createVNode(_component_el_tab_pane, { name: "planDrill" }, {
          label: withCtx(() => [...(_cache[45] || (_cache[45] = [
            createElementVNode("span", { class: "zx-tablabel" }, "计划下钻", -1)
          ]))]),
          default: withCtx(() => [
            createElementVNode("section", _hoisted_63, [
              createElementVNode("div", _hoisted_64, [
                _cache[47] || (_cache[47] = createElementVNode("h2", null, "单个计划 · 全部学员", -1)),
                createElementVNode("div", _hoisted_65, [
                  createVNode(_component_el_select, {
                    modelValue: planId.value,
                    "onUpdate:modelValue": _cache[10] || (_cache[10] = $event => ((planId).value = $event)),
                    filterable: "",
                    placeholder: "选择培训计划",
                    style: {"width":"360px"},
                    onChange: loadPlanDrill
                  }, {
                    default: withCtx(() => [
                      (openBlock(true), createElementBlock(Fragment, null, renderList(planRows.value, (row) => {
                        return (openBlock(), createBlock(_component_el_option, {
                          key: row.id,
                          label: row.name,
                          value: String(row.id)
                        }, null, 8, ["label", "value"]))
                      }), 128))
                    ]),
                    _: 1
                  }, 8, ["modelValue"]),
                  createVNode(_component_el_button, {
                    size: "small",
                    icon: unref(Download),
                    disabled: !planId.value,
                    onClick: exportCsv
                  }, {
                    default: withCtx(() => [...(_cache[46] || (_cache[46] = [
                      createTextVNode("导出", -1)
                    ]))]),
                    _: 1
                  }, 8, ["icon", "disabled"])
                ])
              ]),
              (!planId.value)
                ? (openBlock(), createElementBlock("div", _hoisted_66, [
                    createVNode(_component_el_icon, null, {
                      default: withCtx(() => [
                        createVNode(unref(DataAnalysis))
                      ]),
                      _: 1
                    }),
                    _cache[49] || (_cache[49] = createElementVNode("p", null, "先在「计划」页签点一行，或在上方选择一个计划", -1)),
                    createVNode(_component_el_button, {
                      type: "primary",
                      plain: "",
                      onClick: _cache[11] || (_cache[11] = $event => (topic.value = 'plan'))
                    }, {
                      default: withCtx(() => [...(_cache[48] || (_cache[48] = [
                        createTextVNode("去计划列表", -1)
                      ]))]),
                      _: 1
                    })
                  ]))
                : (openBlock(), createElementBlock(Fragment, { key: 1 }, [
                    createElementVNode("div", _hoisted_67, [
                      (openBlock(true), createElementBlock(Fragment, null, renderList(planKpis.value, (item) => {
                        return (openBlock(), createElementBlock("article", {
                          key: item.label,
                          class: "zx-kpi"
                        }, [
                          createElementVNode("span", _hoisted_68, toDisplayString(item.label), 1),
                          createElementVNode("b", _hoisted_69, toDisplayString(item.value), 1),
                          createElementVNode("span", _hoisted_70, toDisplayString(item.foot), 1)
                        ]))
                      }), 128))
                    ]),
                    createElementVNode("div", _hoisted_71, [
                      createElementVNode("section", _hoisted_72, [
                        createElementVNode("div", _hoisted_73, [
                          _cache[50] || (_cache[50] = createElementVNode("h2", null, "计划课程与参训班组", -1)),
                          createElementVNode("span", null, toDisplayString(planDetail.name) + " · " + toDisplayString(planDetail.code), 1)
                        ]),
                        withDirectives((openBlock(), createBlock(_component_el_table, {
                          data: planCourseRows.value,
                          size: "small",
                          class: "zx-table"
                        }, {
                          default: withCtx(() => [
                            createVNode(_component_el_table_column, {
                              prop: "name",
                              label: "课程",
                              "min-width": "180",
                              "show-overflow-tooltip": ""
                            }),
                            createVNode(_component_el_table_column, {
                              prop: "teamName",
                              label: "必修/选修",
                              width: "95"
                            }),
                            createVNode(_component_el_table_column, {
                              prop: "requireHours",
                              label: "要求学时",
                              width: "90",
                              align: "right"
                            }),
                            createVNode(_component_el_table_column, {
                              prop: "courseHours",
                              label: "课程学时",
                              width: "90",
                              align: "right"
                            })
                          ]),
                          _: 1
                        }, 8, ["data"])), [
                          [_directive_loading, loadingPlanDrill.value]
                        ]),
                        _cache[51] || (_cache[51] = createElementVNode("h3", { class: "zx-subtitle" }, "参训班组", -1)),
                        createVNode(_component_el_table, {
                          data: planTraineeRows.value,
                          size: "small",
                          class: "zx-table"
                        }, {
                          default: withCtx(() => [
                            createVNode(_component_el_table_column, {
                              prop: "teamName",
                              label: "班组",
                              "min-width": "120"
                            }),
                            createVNode(_component_el_table_column, {
                              prop: "postName",
                              label: "岗位",
                              "min-width": "110"
                            }),
                            createVNode(_component_el_table_column, {
                              prop: "shouldNum",
                              label: "应参训",
                              width: "90",
                              align: "right"
                            }),
                            createVNode(_component_el_table_column, {
                              prop: "learnerCnt",
                              label: "档案人数",
                              width: "90",
                              align: "right"
                            }),
                            createVNode(_component_el_table_column, {
                              prop: "status",
                              label: "状态",
                              width: "90"
                            })
                          ]),
                          _: 1
                        }, 8, ["data"])
                      ]),
                      createElementVNode("section", _hoisted_74, [
                        createElementVNode("div", _hoisted_75, [
                          _cache[52] || (_cache[52] = createElementVNode("h2", null, "学员完成情况", -1)),
                          createElementVNode("span", null, "按参训班组匹配档案，共 " + toDisplayString(planLearnerTotal.value) + " 人", 1)
                        ]),
                        withDirectives((openBlock(), createBlock(_component_el_table, {
                          data: planLearnerPageRows.value,
                          size: "small",
                          class: "zx-table"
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
                              label: "进度",
                              "min-width": "140"
                            }, {
                              default: withCtx(({ row }) => [
                                createElementVNode("div", _hoisted_76, [
                                  createElementVNode("i", {
                                    style: normalizeStyle({ width: n(row.progress) + '%' }),
                                    class: normalizeClass(progressTone(row.progress))
                                  }, null, 6),
                                  createElementVNode("span", null, toDisplayString(n(row.progress)) + "%", 1)
                                ])
                              ]),
                              _: 1
                            }),
                            createVNode(_component_el_table_column, {
                              prop: "archiveStatus",
                              label: "档案",
                              width: "95"
                            })
                          ]),
                          _: 1
                        }, 8, ["data"])), [
                          [_directive_loading, loadingPlanDrill.value]
                        ]),
                        createElementVNode("div", _hoisted_77, [
                          createVNode(_component_el_pagination, {
                            "current-page": planLearnerPage.value,
                            "onUpdate:currentPage": _cache[12] || (_cache[12] = $event => ((planLearnerPage).value = $event)),
                            "page-size": PAGE_SIZE,
                            total: planLearnerTotal.value,
                            layout: "total, prev, pager, next",
                            small: "",
                            background: ""
                          }, null, 8, ["current-page", "total"])
                        ])
                      ])
                    ])
                  ], 64))
            ])
          ]),
          _: 1
        })
      ]),
      _: 1
    }, 8, ["modelValue"]),
    createVNode(_component_el_dialog, {
      modelValue: helpVisible.value,
      "onUpdate:modelValue": _cache[14] || (_cache[14] = $event => ((helpVisible).value = $event)),
      title: "口径说明",
      width: "560px"
    }, {
      default: withCtx(() => [...(_cache[53] || (_cache[53] = [
        createElementVNode("ul", { class: "zx-help" }, [
          createElementVNode("li", null, [
            createTextVNode("完成率：培训完成率分析表当期行 "),
            createElementVNode("code", null, "SUM(finish_num) / SUM(should_num)"),
            createTextVNode("。")
          ]),
          createElementVNode("li", null, "学员进度：档案「已完成课程数 ÷ 12」封顶 100%；学时标准 24 学时/年。"),
          createElementVNode("li", null, "课程学习：学习记录经「学习记录→章节」与「课程→章节」两跳归集到课程。"),
          createElementVNode("li", null, "计划完成：按完成率表的计划引用归集；参训班组取计划参训对象。"),
          createElementVNode("li", null, "数据只读；写动作请回课程、计划、学习、档案各子系统。")
        ], -1)
      ]))]),
      _: 1
    }, 8, ["modelValue"])
  ]))
}
}

};
const Page = /*#__PURE__*/_export_sfc(_sfc_main, [['__scopeId',"data-v-aeec6ebf"]]);

export { Page, Page as default };
