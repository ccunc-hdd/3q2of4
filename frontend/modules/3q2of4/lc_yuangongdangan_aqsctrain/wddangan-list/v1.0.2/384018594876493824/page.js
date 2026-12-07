const { computed, reactive, ref, onMounted, onBeforeUnmount, resolveComponent, openBlock, createElementBlock, createElementVNode, toDisplayString, createVNode, withCtx, createTextVNode, normalizeClass, Fragment, renderList, createBlock, createCommentVNode, withModifiers, normalizeStyle  } = window.__HC_VUE__ || {};
const { useRoute, useRouter  } = window.__HC_VUE_ROUTER__ || {};

const _export_sfc = (sfc, props) => {
  const target = sfc.__vccOpts || sfc;
  for (const [key, val] of props) {
    target[key] = val;
  }
  return target;
};

const _hoisted_1 = {
  class: "wd-archive",
  "data-page-archetype": "A12"
};
const _hoisted_2 = { class: "wd-head" };
const _hoisted_3 = { class: "wd-head__intro" };
const _hoisted_4 = { class: "wd-head__meta" };
const _hoisted_5 = { class: "wd-stamp" };
const _hoisted_6 = {
  key: 0,
  class: "wd-chip wd-chip--me"
};
const _hoisted_7 = {
  key: 1,
  class: "wd-chip wd-chip--wait"
};
const _hoisted_8 = { class: "wd-chip wd-chip--year" };
const _hoisted_9 = { class: "wd-head__ops" };
const _hoisted_10 = {
  class: "wd-kpis",
  "aria-label": "本人档案概览"
};
const _hoisted_11 = { class: "wd-kpi wd-kpi--year" };
const _hoisted_12 = { class: "wd-kpi__num" };
const _hoisted_13 = { class: "wd-kpi__foot" };
const _hoisted_14 = { class: "wd-kpi__num" };
const _hoisted_15 = { class: "wd-kpi wd-kpi--hours" };
const _hoisted_16 = { class: "wd-kpi__num" };
const _hoisted_17 = { class: "wd-kpi__foot" };
const _hoisted_18 = { class: "wd-kpi wd-kpi--study" };
const _hoisted_19 = { class: "wd-kpi__num" };
const _hoisted_20 = {
  class: "wd-filterbar",
  "aria-label": "档案筛选"
};
const _hoisted_21 = { class: "wd-field" };
const _hoisted_22 = { class: "wd-field" };
const _hoisted_23 = { class: "wd-filterbar__count" };
const _hoisted_24 = { class: "wd-flow" };
const _hoisted_25 = {
  key: 0,
  class: "wd-hold"
};
const _hoisted_26 = {
  key: 1,
  class: "wd-state wd-state--identity"
};
const _hoisted_27 = {
  key: 0,
  class: "wd-cards"
};
const _hoisted_28 = {
  key: 1,
  class: "wd-state wd-state--error"
};
const _hoisted_29 = { class: "wd-state__sub" };
const _hoisted_30 = {
  key: 2,
  class: "wd-state wd-state--empty"
};
const _hoisted_31 = {
  key: 3,
  class: "wd-cards"
};
const _hoisted_32 = ["onClick"];
const _hoisted_33 = { class: "wd-card__year" };
const _hoisted_34 = { class: "wd-card__num" };
const _hoisted_35 = { class: "wd-card__identity" };
const _hoisted_36 = { class: "wd-card__no" };
const _hoisted_37 = { class: "wd-card__org" };
const _hoisted_38 = ["onClick"];
const _hoisted_39 = { class: "wd-card__metrics" };
const _hoisted_40 = { class: "wd-metric" };
const _hoisted_41 = { class: "wd-metric__value" };
const _hoisted_42 = { class: "wd-metric" };
const _hoisted_43 = { class: "wd-metric__value" };
const _hoisted_44 = { class: "wd-metric" };
const _hoisted_45 = { class: "wd-metric__value" };
const _hoisted_46 = { class: "wd-metric" };
const _hoisted_47 = { class: "wd-metric__value wd-metric__value--date" };
const _hoisted_48 = {
  key: 0,
  class: "wd-card__body"
};
const _hoisted_49 = {
  key: 0,
  class: "wd-conclusion wd-conclusion--skeleton"
};
const _hoisted_50 = { class: "wd-conclusion__main" };
const _hoisted_51 = { class: "wd-conclusion__item" };
const _hoisted_52 = { class: "wd-conclusion__item" };
const _hoisted_53 = { class: "wd-conclusion__side" };
const _hoisted_54 = { class: "wd-conclusion__sum" };
const _hoisted_55 = { class: "wd-course-head" };
const _hoisted_56 = { class: "wd-course-head__count" };
const _hoisted_57 = {
  key: 2,
  class: "wd-course-list"
};
const _hoisted_58 = {
  key: 3,
  class: "wd-course-error"
};
const _hoisted_59 = { class: "wd-course-error__text" };
const _hoisted_60 = {
  key: 4,
  class: "wd-course-empty"
};
const _hoisted_61 = {
  key: 5,
  class: "wd-course-list"
};
const _hoisted_62 = ["title"];
const _hoisted_63 = { class: "wd-course__chap" };
const _hoisted_64 = { class: "wd-course__hours" };
const _hoisted_65 = { class: "wd-course__progress" };
const _hoisted_66 = { class: "wd-course__bar" };
const _hoisted_67 = { class: "wd-course__time" };
const _hoisted_68 = { class: "wd-course__ops" };
const _hoisted_69 = {
  key: 6,
  class: "wd-course-foot"
};
const _hoisted_70 = {
  key: 7,
  class: "wd-pager"
};
const _hoisted_71 = {
  key: 0,
  class: "wd-pager wd-pager--cards"
};
const _hoisted_72 = { class: "wd-dialog__body" };
const _hoisted_73 = { class: "wd-params" };
const _hoisted_74 = { class: "wd-params__row" };
const _hoisted_75 = { class: "wd-params__row" };
const _hoisted_76 = { class: "wd-params__row" };
const _hoisted_77 = { class: "wd-params__row" };
const _hoisted_78 = { class: "wd-dialog__body" };
const _hoisted_79 = { class: "wd-gapgrid" };
const _hoisted_80 = { class: "wd-gapgrid__cell" };
const _hoisted_81 = { class: "wd-gapgrid__value" };
const _hoisted_82 = { class: "wd-gapgrid__cell" };
const _hoisted_83 = { class: "wd-gapgrid__value" };
const _hoisted_84 = { class: "wd-gapgrid__cell wd-gapgrid__cell--warn" };
const _hoisted_85 = { class: "wd-gapgrid__value" };
const DETAIL_ROUTE = '/dynamic/lc_yuangongdangan_aqsctrain/dangan-mx';
const cardPageSize = 10;
const coursePageSize = 8;

const _sfc_main = {
  __name: 'Page',
  setup(__props) {

const ElMessage = new Proxy(function(){}, { apply(_t,_this,args){ const fn=(window.ElementPlus||{})["ElMessage"]; if(typeof fn==='function') return fn(...args); console.error('[lowcode] window.ElementPlus.ElMessage 未注入'); }, get(_t,prop){ const api=(window.ElementPlus||{})["ElMessage"]; const v=api&&api[prop]; return typeof v==='function'?v.bind(api):v; } });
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


const SVC = {
  list: '/api/lc/data-service/dagl_my_archive_list',
  detail: '/api/lc/data-service/dagl_my_archive_detail',
  courses: '/api/lc/data-service/dagl_my_archive_courses',
  summary: '/api/lc/data-service/dagl_my_archive_summary'
};
const statusOptions = [
  { label: '全部状态', value: '' },
  { label: '已归档', value: '已归档' },
  { label: '归档中', value: '归档中' }
];

const route = useRoute();
const router = useRouter();
const appKey = computed(() => {
  const hit = (route.path || '').match(/\/app\/([^/]+)\//);
  if (hit) return hit[1]
  return window.__HC_APP_ID__ || ''
});
function readCookie(name) {
  const hit = (document.cookie || '').split('; ').find((item) => item.indexOf(name + '=') === 0);
  return hit ? decodeURIComponent(hit.slice(name.length + 1)) : ''
}

const identity = reactive({ userId: '', nickName: '', ready: false, checked: false });
const summary = reactive({
  archiveCnt: 0, yearCnt: 0, archivedCnt: 0, buildingCnt: 0,
  totalHours: 0, passedHours: 0, inStudyCnt: 0, loadedAt: ''
});
const cards = ref([]);
const cardTotal = ref(0);
const cardPage = ref(1);
const yearOptions = ref([]);
const filters = reactive({ year: '', status: '' });
const activeId = ref('');
const detail = reactive({
  id: '', archiveNo: '', archiveYear: '', archiveStatus: '', statusText: '',
  archiveTime: '', attachment: '', hasAttachment: 0, archiveRemark: '',
  totalHours: 0, finishCourseNum: 0, courseHours: 0, hoursGap: 0, pendingCheck: 0
});
const courses = ref([]);
const courseTotal = ref(0);
const coursePage = ref(1);
const focusCourseId = ref(String(route.query.course_id || route.query.courseId || ''));
const presetYear = String(route.query.archive_year || route.query.archiveYear || '');

const loading = reactive({ identity: false, summary: false, list: false, detail: false, courses: false });
const errors = reactive({ summary: '', list: '', detail: '', courses: '' });
const degrade = reactive({ visible: false, loading: false, params: { archiveId: '', archiveYear: '', courseId: '', chapterId: '' } });
const gap = reactive({ visible: false, courseHours: 0, totalHours: 0, hoursGap: 0 });

let listSeq = 0;
let courseSeq = 0;
let booted = false;

const pageCourseHours = computed(() => courses.value.reduce((sum, row) => sum + num(row.validHours), 0));
const statusLabel = computed(() => {
  const hit = statusOptions.find((s) => s.value === filters.status);
  return hit ? hit.label : '全部状态'
});
const downloadTitle = computed(() => {
  if (num(detail.hasAttachment) !== 1) return '归档后可下载证明材料'
  if (detail.archiveStatus !== '已归档') return '归档中，暂不可下载'
  return `下载 ${detail.attachment || '证明材料'}`
});

function num(v) {
  const n = Number(v);
  return Number.isFinite(n) ? n : 0
}
function hours(v) {
  if (v === null || v === undefined || v === '') return '0.0'
  return num(v).toFixed(1)
}
function barWidth(v) {
  return `${Math.max(0, Math.min(100, num(v)))}%`
}
function statusClass(status) {
  if (status === '已归档') return 'is-archived'
  if (status === '已更新') return 'is-updated'
  if (status === '建档中') return 'is-building'
  return 'is-plain'
}
function isOpen(card) {
  return !!card && String(card.id) === String(activeId.value)
}
function callService(url, body) {
  return request({ url, method: 'post', data: body || {} }).then((res) => {
    if (res && res.code !== undefined && Number(res.code) !== 200) {
      throw new Error(res.msg || '服务返回异常')
    }
    return res && res.data !== undefined ? res.data : res
  })
}
function pickRows(data) {
  if (!data) return []
  if (Array.isArray(data)) return data
  if (Array.isArray(data.rows)) return data.rows
  return []
}
function pickOne(data) {
  const rows = pickRows(data);
  return rows[0] || null
}

function loadIdentity() {
  loading.identity = true;
  return request({ url: '/getInfo', method: 'get' })
    .then((res) => {
      const body = res && res.data && res.data.user ? res.data : res;
      const user = (body && body.user) || {};
      identity.userId = user.id || user.userId || '';
      identity.nickName = user.nickName || user.userName || '';
      identity.ready = !!identity.userId;
    })
    .catch(() => {
      identity.ready = false;
    })
    .finally(() => {
      identity.checked = true;
      loading.identity = false;
    })
}

function loadSummary() {
  if (!identity.ready) return Promise.resolve()
  loading.summary = true;
  errors.summary = '';
  return callService(SVC.summary, { userId: identity.userId })
    .then((data) => {
      const row = pickOne(data) || {};
      summary.archiveCnt = num(row.archiveCnt);
      summary.yearCnt = num(row.yearCnt);
      summary.archivedCnt = num(row.archivedCnt);
      summary.buildingCnt = num(row.buildingCnt);
      summary.totalHours = num(row.totalHours);
      summary.passedHours = num(row.passedHours);
      summary.inStudyCnt = num(row.inStudyCnt);
      summary.loadedAt = row.loadedAt || '';
    })
    .catch((e) => {
      errors.summary = e.message || '概览读取失败';
    })
    .finally(() => {
      loading.summary = false;
    })
}

function mergeYears(rows) {
  const set = new Set(yearOptions.value);
  rows.forEach((row) => {
    if (row.archiveYear) set.add(String(row.archiveYear));
  });
  yearOptions.value = Array.from(set).sort((a, b) => b.localeCompare(a));
}

function clearDetail() {
  Object.assign(detail, {
    id: '', archiveNo: '', archiveYear: '', archiveStatus: '', statusText: '',
    archiveTime: '', attachment: '', hasAttachment: 0, archiveRemark: '',
    totalHours: 0, finishCourseNum: 0, courseHours: 0, hoursGap: 0, pendingCheck: 0
  });
  courses.value = [];
  courseTotal.value = 0;
  coursePage.value = 1;
  errors.detail = '';
  errors.courses = '';
}

function loadList() {
  if (!identity.ready) return Promise.resolve()
  const mySeq = ++listSeq;
  loading.list = true;
  errors.list = '';
  const body = {
    userId: identity.userId,
    archive_year: filters.year || '',
    archive_status: filters.status || '',
    page: cardPage.value,
    perPage: cardPageSize
  };
  return callService(SVC.list, body)
    .then((data) => {
      if (mySeq !== listSeq) return
      const rows = pickRows(data).filter((row) => row && row.id);
      cards.value = rows;
      cardTotal.value = rows.length ? (num(data && data.total) || rows.length) : 0;
      mergeYears(rows);
      reconcileActive(rows);
    })
    .catch((e) => {
      if (mySeq !== listSeq) return
      errors.list = e.message || '档案列表读取失败';
    })
    .finally(() => {
      if (mySeq === listSeq) loading.list = false;
    })
}

function reconcileActive(rows) {
  if (!rows.length) {
    activeId.value = '';
    clearDetail();
    return
  }
  if (activeId.value && rows.some((row) => String(row.id) === String(activeId.value))) {
    return
  }
  const wanted = presetYear ? rows.find((row) => String(row.archiveYear) === presetYear) : null;
  expandCard(wanted || rows[0]);
}

function loadDetail(card) {
  const mySeq = courseSeq;
  loading.detail = true;
  errors.detail = '';
  Object.assign(detail, {
    id: String(card.id),
    archiveNo: card.archiveNo || '',
    archiveYear: card.archiveYear || '',
    archiveStatus: card.archiveStatus || '',
    statusText: card.statusText || card.archiveStatus || '',
    archiveTime: card.archiveTime || '',
    attachment: card.attachment || '',
    hasAttachment: num(card.hasAttachment),
    totalHours: num(card.totalHours),
    finishCourseNum: num(card.finishCourseNum),
    courseHours: num(card.courseHours),
    hoursGap: num(card.hoursGap),
    pendingCheck: num(card.pendingCheck)
  });
  return callService(SVC.detail, { userId: identity.userId, archive_id: card.id })
    .then((data) => {
      if (mySeq !== courseSeq) return
      const row = pickOne(data);
      if (!row || !row.id) return
      detail.archiveNo = row.archiveNo || detail.archiveNo;
      detail.archiveYear = row.archiveYear || detail.archiveYear;
      detail.archiveStatus = row.archiveStatus || detail.archiveStatus;
      detail.statusText = row.statusText || detail.statusText;
      detail.archiveTime = row.archiveTime || '';
      detail.attachment = row.attachment || '';
      detail.hasAttachment = num(row.hasAttachment);
      detail.archiveRemark = row.archiveRemark || '';
      detail.totalHours = num(row.totalHours);
      detail.finishCourseNum = num(row.finishCourseNum);
      detail.courseHours = num(row.courseHours);
      detail.hoursGap = num(row.hoursGap);
      detail.pendingCheck = num(row.pendingCheck);
    })
    .catch((e) => {
      if (mySeq !== courseSeq) return
      errors.detail = e.message || '归档结论读取失败';
    })
    .finally(() => {
      if (mySeq === courseSeq) loading.detail = false;
    })
}

function loadCourses(card) {
  const mySeq = courseSeq;
  loading.courses = true;
  errors.courses = '';
  const body = {
    userId: identity.userId,
    archive_id: card.id,
    archive_year: card.archiveYear || '',
    page: coursePage.value,
    perPage: coursePageSize
  };
  return callService(SVC.courses, body)
    .then((data) => {
      if (mySeq !== courseSeq) return
      const rows = pickRows(data).filter((row) => row && row.courseId);
      courses.value = rows;
      courseTotal.value = rows.length ? (num(data && data.total) || rows.length) : 0;
    })
    .catch((e) => {
      if (mySeq !== courseSeq) return
      errors.courses = e.message || '课程清单读取失败';
      courses.value = [];
      courseTotal.value = 0;
    })
    .finally(() => {
      if (mySeq === courseSeq) loading.courses = false;
    })
}

function expandCard(card) {
  if (!card) return
  if (String(card.id) === String(activeId.value)) return
  activeId.value = String(card.id);
  coursePage.value = 1;
  courseSeq += 1;
  loadDetail(card);
  loadCourses(card);
}

function toggleCard(card) {
  if (String(card.id) === String(activeId.value)) {
    activeId.value = '';
    courseSeq += 1;
    clearDetail();
    return
  }
  expandCard(card);
}

function onFilterChange() {
  cardPage.value = 1;
  loadList();
}
function resetFilters() {
  filters.year = '';
  filters.status = '';
  cardPage.value = 1;
  loadList();
}
function pickStatus(value) {
  filters.status = filters.status === value ? '' : value;
  onFilterChange();
}
function onCardPage(page) {
  cardPage.value = page;
  loadList();
}
function onCoursePage(page) {
  coursePage.value = page;
  const card = cards.value.find((row) => String(row.id) === String(activeId.value));
  if (card) loadCourses(card);
  else courses.value = [];
}
function reloadCourses() {
  const card = cards.value.find((row) => String(row.id) === String(activeId.value));
  if (card) loadCourses(card);
}
function refreshAll() {
  activeId.value = '';
  cardPage.value = 1;
  coursePage.value = 1;
  courseSeq += 1;
  clearDetail();
  loadSummary();
  loadList();
}

function openGap(row) {
  gap.courseHours = num(row && row.courseHours);
  gap.totalHours = num(row && row.totalHours);
  gap.hoursGap = num(row && row.hoursGap);
  gap.visible = true;
}

function openCourseDetail(course) {
  const params = {
    archiveId: String(activeId.value || detail.id || ''),
    archiveYear: detail.archiveYear || '',
    courseId: String(course.courseId || ''),
    chapterId: String(course.firstChapterId || '')
  };
  degrade.loading = true;
  const token = readCookie('Admin-Token');
  const url = `/prod-api/api/lowcode/page/registry?route=${encodeURIComponent(DETAIL_ROUTE)}`;
  fetch(url, {
    method: 'GET',
    credentials: 'include',
    headers: { Authorization: `Bearer ${token}`, 'X-App-Id': appKey.value }
  })
    .then((res) => res.json())
    .then((body) => {
      const data = body && body.data;
      const published = body && Number(body.code) === 200 && data && data.currentVersion;
      if (published) {
        router.push({ path: DETAIL_ROUTE, query: params });
        return
      }
      degrade.params = params;
      degrade.visible = true;
    })
    .catch(() => {
      degrade.params = params;
      degrade.visible = true;
    })
    .finally(() => {
      degrade.loading = false;
    });
}

function downloadProof() {
  if (num(detail.hasAttachment) !== 1 || detail.archiveStatus !== '已归档') {
    ElMessage.warning('归档后可下载证明材料');
    return
  }
  const lines = [
    '培训档案证明材料凭据',
    '====================',
    `档案编号：${detail.archiveNo || '—'}`,
    `档案年度：${detail.archiveYear || '—'}`,
    `员工姓名：${(cards.value.find((row) => String(row.id) === String(activeId.value)) || {}).employeeName || '—'}`,
    `归档状态：${detail.statusText || detail.archiveStatus || '—'}`,
    `归档时间：${detail.archiveTime || '—'}`,
    `证明材料：${detail.attachment || '—'}`,
    `累计学时：${hours(detail.totalHours)}`,
    `课程合计：${hours(detail.courseHours)}`,
    '',
    `生成时间：${new Date().toLocaleString()}`,
    '说明：本页只读，凭据由页面按档案结论生成，不代表平台文件库原件。'
  ];
  const blob = new Blob([lines.join('\n')], { type: 'text/plain;charset=utf-8' });
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.href = url;
  link.download = `${detail.archiveNo || 'my-archive'}-证明材料.txt`;
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  window.setTimeout(() => URL.revokeObjectURL(url), 1200);
  ElMessage.success('证明材料已生成下载');
}

function boot() {
  if (booted) {
    identity.checked = false;
  }
  booted = true;
  identity.ready = false;
  identity.checked = false;
  loadIdentity().then(() => {
    if (!identity.ready) return
    loadSummary();
    loadList();
  });
}

onMounted(boot);
onBeforeUnmount(() => {
  listSeq += 1;
  courseSeq += 1;
});

return (_ctx, _cache) => {
  const _component_el_button = resolveComponent("el-button");
  const _component_el_option = resolveComponent("el-option");
  const _component_el_select = resolveComponent("el-select");
  const _component_el_pagination = resolveComponent("el-pagination");
  const _component_el_dialog = resolveComponent("el-dialog");

  return (openBlock(), createElementBlock("div", _hoisted_1, [
    createElementVNode("header", _hoisted_2, [
      createElementVNode("div", _hoisted_3, [
        _cache[12] || (_cache[12] = createElementVNode("h1", { class: "wd-head__title" }, "我的培训档案", -1)),
        _cache[13] || (_cache[13] = createElementVNode("p", { class: "wd-head__sub" }, " 按年度回看本人档案：卡内展开该年度课程清单与有效学时；已归档可下载证明材料， 未归档显示归档中；课程合计与档案累计不一致时标口径待核，本页只读不写档案 ", -1)),
        createElementVNode("div", _hoisted_4, [
          createElementVNode("span", _hoisted_5, "数据截至 " + toDisplayString(summary.loadedAt || '—'), 1),
          (identity.ready)
            ? (openBlock(), createElementBlock("span", _hoisted_6, " 本人：" + toDisplayString(identity.nickName || '当前账号') + " · ID " + toDisplayString(identity.userId), 1))
            : (openBlock(), createElementBlock("span", _hoisted_7, "正在识别本人身份")),
          _cache[11] || (_cache[11] = createElementVNode("span", { class: "wd-chip" }, "只读 · 不写档案", -1)),
          createElementVNode("span", _hoisted_8, "年度 " + toDisplayString(filters.year || '全部') + " ／ 状态 " + toDisplayString(statusLabel.value), 1)
        ])
      ]),
      createElementVNode("div", _hoisted_9, [
        createVNode(_component_el_button, {
          class: "wd-btn wd-btn--ghost",
          size: "small",
          onClick: refreshAll
        }, {
          default: withCtx(() => [...(_cache[14] || (_cache[14] = [
            createTextVNode("刷新", -1)
          ]))]),
          _: 1
        }),
        createVNode(_component_el_button, {
          class: "wd-btn wd-btn--main",
          type: "primary",
          size: "small",
          loading: loading.list || loading.summary,
          onClick: refreshAll
        }, {
          default: withCtx(() => [...(_cache[15] || (_cache[15] = [
            createTextVNode(" 重新取数 ", -1)
          ]))]),
          _: 1
        }, 8, ["loading"])
      ])
    ]),
    createElementVNode("section", _hoisted_10, [
      createElementVNode("div", _hoisted_11, [
        _cache[16] || (_cache[16] = createElementVNode("span", { class: "wd-kpi__label" }, "年度档案", -1)),
        createElementVNode("span", _hoisted_12, toDisplayString(num(summary.yearCnt)), 1),
        createElementVNode("span", _hoisted_13, "共 " + toDisplayString(num(summary.archiveCnt)) + " 份档案", 1)
      ]),
      createElementVNode("button", {
        type: "button",
        class: normalizeClass(["wd-kpi wd-kpi--done", { 'is-active': filters.status === '已归档' }]),
        onClick: _cache[0] || (_cache[0] = $event => (pickStatus('已归档')))
      }, [
        _cache[17] || (_cache[17] = createElementVNode("span", { class: "wd-kpi__label" }, "已归档", -1)),
        createElementVNode("span", _hoisted_14, toDisplayString(num(summary.archivedCnt)), 1),
        _cache[18] || (_cache[18] = createElementVNode("span", { class: "wd-kpi__foot" }, "可下载证明材料", -1))
      ], 2),
      createElementVNode("div", _hoisted_15, [
        _cache[19] || (_cache[19] = createElementVNode("span", { class: "wd-kpi__label" }, "累计学时", -1)),
        createElementVNode("span", _hoisted_16, toDisplayString(hours(summary.totalHours)), 1),
        createElementVNode("span", _hoisted_17, "有效学时 " + toDisplayString(hours(summary.passedHours)), 1)
      ]),
      createElementVNode("div", _hoisted_18, [
        _cache[20] || (_cache[20] = createElementVNode("span", { class: "wd-kpi__label" }, "在学课程", -1)),
        createElementVNode("span", _hoisted_19, toDisplayString(num(summary.inStudyCnt)), 1),
        _cache[21] || (_cache[21] = createElementVNode("span", { class: "wd-kpi__foot" }, "仍有未完成记录", -1))
      ])
    ]),
    createElementVNode("section", _hoisted_20, [
      createElementVNode("label", _hoisted_21, [
        _cache[22] || (_cache[22] = createElementVNode("span", { class: "wd-field__label" }, "年度", -1)),
        createVNode(_component_el_select, {
          modelValue: filters.year,
          "onUpdate:modelValue": _cache[1] || (_cache[1] = $event => ((filters.year) = $event)),
          size: "small",
          class: "wd-field__ctl",
          placeholder: "全部年度",
          onChange: onFilterChange
        }, {
          default: withCtx(() => [
            createVNode(_component_el_option, {
              label: "全部年度",
              value: ""
            }),
            (openBlock(true), createElementBlock(Fragment, null, renderList(yearOptions.value, (y) => {
              return (openBlock(), createBlock(_component_el_option, {
                key: y,
                label: `${y} 年`,
                value: y
              }, null, 8, ["label", "value"]))
            }), 128))
          ]),
          _: 1
        }, 8, ["modelValue"])
      ]),
      createElementVNode("label", _hoisted_22, [
        _cache[23] || (_cache[23] = createElementVNode("span", { class: "wd-field__label" }, "状态", -1)),
        createVNode(_component_el_select, {
          modelValue: filters.status,
          "onUpdate:modelValue": _cache[2] || (_cache[2] = $event => ((filters.status) = $event)),
          size: "small",
          class: "wd-field__ctl",
          placeholder: "全部状态",
          onChange: onFilterChange
        }, {
          default: withCtx(() => [
            (openBlock(), createElementBlock(Fragment, null, renderList(statusOptions, (s) => {
              return createVNode(_component_el_option, {
                key: s.value,
                label: s.label,
                value: s.value
              }, null, 8, ["label", "value"])
            }), 64))
          ]),
          _: 1
        }, 8, ["modelValue"])
      ]),
      createElementVNode("span", _hoisted_23, [
        _cache[24] || (_cache[24] = createTextVNode("当前 ", -1)),
        createElementVNode("b", null, toDisplayString(cardTotal.value), 1),
        _cache[25] || (_cache[25] = createTextVNode(" 份 · 仅本人可见", -1))
      ]),
      (filters.year || filters.status)
        ? (openBlock(), createElementBlock("span", {
            key: 0,
            class: "wd-filterbar__reset",
            onClick: resetFilters
          }, "清空筛选"))
        : createCommentVNode("", true)
    ]),
    createElementVNode("main", _hoisted_24, [
      (!identity.checked)
        ? (openBlock(), createElementBlock("div", _hoisted_25, [...(_cache[26] || (_cache[26] = [
            createElementVNode("span", { class: "wd-hold__spinner" }, null, -1),
            createElementVNode("span", { class: "wd-hold__text" }, "正在识别本人身份，确认后才读取档案", -1)
          ]))]))
        : (!identity.ready)
          ? (openBlock(), createElementBlock("div", _hoisted_26, [
              _cache[28] || (_cache[28] = createElementVNode("span", { class: "wd-state__icon" }, "!", -1)),
              _cache[29] || (_cache[29] = createElementVNode("p", { class: "wd-state__title" }, "未识别到登录身份", -1)),
              _cache[30] || (_cache[30] = createElementVNode("p", { class: "wd-state__sub" }, "本页只按当前账号读取本人档案，没有身份时不发档案请求。请重新登录后再试。", -1)),
              createVNode(_component_el_button, {
                class: "wd-btn wd-btn--ghost",
                size: "small",
                onClick: boot
              }, {
                default: withCtx(() => [...(_cache[27] || (_cache[27] = [
                  createTextVNode("重新识别", -1)
                ]))]),
                _: 1
              })
            ]))
          : (openBlock(), createElementBlock(Fragment, { key: 2 }, [
              (loading.list)
                ? (openBlock(), createElementBlock("div", _hoisted_27, [
                    (openBlock(), createElementBlock(Fragment, null, renderList(2, (i) => {
                      return createElementVNode("div", {
                        key: 'sk' + i,
                        class: "wd-skeleton"
                      }, [...(_cache[31] || (_cache[31] = [
                        createElementVNode("span", { class: "wd-skeleton__line wd-skeleton__line--lg" }, null, -1),
                        createElementVNode("span", { class: "wd-skeleton__line" }, null, -1),
                        createElementVNode("span", { class: "wd-skeleton__line wd-skeleton__line--sm" }, null, -1)
                      ]))])
                    }), 64))
                  ]))
                : (errors.list)
                  ? (openBlock(), createElementBlock("div", _hoisted_28, [
                      _cache[33] || (_cache[33] = createElementVNode("span", { class: "wd-state__icon" }, "×", -1)),
                      _cache[34] || (_cache[34] = createElementVNode("p", { class: "wd-state__title" }, "档案列表读取失败", -1)),
                      createElementVNode("p", _hoisted_29, toDisplayString(errors.list), 1),
                      createVNode(_component_el_button, {
                        class: "wd-btn wd-btn--main",
                        type: "primary",
                        size: "small",
                        onClick: _cache[3] || (_cache[3] = $event => (loadList()))
                      }, {
                        default: withCtx(() => [...(_cache[32] || (_cache[32] = [
                          createTextVNode("重试", -1)
                        ]))]),
                        _: 1
                      })
                    ]))
                  : (!cards.value.length)
                    ? (openBlock(), createElementBlock("div", _hoisted_30, [
                        _cache[36] || (_cache[36] = createElementVNode("span", { class: "wd-state__icon" }, "○", -1)),
                        _cache[37] || (_cache[37] = createElementVNode("p", { class: "wd-state__title" }, "还没有培训档案", -1)),
                        _cache[38] || (_cache[38] = createElementVNode("p", { class: "wd-state__sub" }, " 当前账号在所选年度与状态下没有档案记录；换一个年度或清空筛选看看。 ", -1)),
                        (filters.year || filters.status)
                          ? (openBlock(), createBlock(_component_el_button, {
                              key: 0,
                              class: "wd-btn wd-btn--ghost",
                              size: "small",
                              onClick: resetFilters
                            }, {
                              default: withCtx(() => [...(_cache[35] || (_cache[35] = [
                                createTextVNode("清空筛选", -1)
                              ]))]),
                              _: 1
                            }))
                          : createCommentVNode("", true)
                      ]))
                    : (openBlock(), createElementBlock("div", _hoisted_31, [
                        (openBlock(true), createElementBlock(Fragment, null, renderList(cards.value, (card) => {
                          return (openBlock(), createElementBlock("article", {
                            key: card.id,
                            class: normalizeClass(["wd-card", { 'is-open': isOpen(card), 'is-pending': num(card.pendingCheck) === 1 }])
                          }, [
                            createElementVNode("header", {
                              class: "wd-card__head",
                              onClick: $event => (toggleCard(card))
                            }, [
                              createElementVNode("div", _hoisted_33, [
                                createElementVNode("span", _hoisted_34, toDisplayString(card.archiveYear || '—'), 1),
                                _cache[39] || (_cache[39] = createElementVNode("span", { class: "wd-card__unit" }, "年度档案", -1))
                              ]),
                              createElementVNode("div", _hoisted_35, [
                                createElementVNode("span", _hoisted_36, toDisplayString(card.archiveNo || '—'), 1),
                                createElementVNode("span", _hoisted_37, toDisplayString(card.plantName || '厂区待补') + " · " + toDisplayString(card.teamName || '班组待补') + " · " + toDisplayString(card.postName || '岗位待补'), 1)
                              ]),
                              createElementVNode("span", {
                                class: normalizeClass(["wd-tag", statusClass(card.archiveStatus)])
                              }, toDisplayString(card.statusText || card.archiveStatus), 3),
                              (num(card.pendingCheck) === 1)
                                ? (openBlock(), createElementBlock("span", {
                                    key: 0,
                                    class: "wd-badge wd-badge--warn",
                                    onClick: withModifiers($event => (openGap(card)), ["stop"])
                                  }, " 口径待核 ", 8, _hoisted_38))
                                : createCommentVNode("", true),
                              createElementVNode("span", {
                                class: normalizeClass(["wd-card__arrow", { 'is-up': isOpen(card) }])
                              }, toDisplayString(isOpen(card) ? '收起' : '展开课程'), 3)
                            ], 8, _hoisted_32),
                            createElementVNode("div", _hoisted_39, [
                              createElementVNode("div", _hoisted_40, [
                                _cache[40] || (_cache[40] = createElementVNode("span", { class: "wd-metric__label" }, "累计学时", -1)),
                                createElementVNode("span", _hoisted_41, toDisplayString(hours(card.totalHours)), 1),
                                _cache[41] || (_cache[41] = createElementVNode("span", { class: "wd-metric__tail" }, "档案值", -1))
                              ]),
                              createElementVNode("div", _hoisted_42, [
                                _cache[42] || (_cache[42] = createElementVNode("span", { class: "wd-metric__label" }, "已完成课程", -1)),
                                createElementVNode("span", _hoisted_43, toDisplayString(num(card.finishCourseNum)), 1),
                                _cache[43] || (_cache[43] = createElementVNode("span", { class: "wd-metric__tail" }, "门", -1))
                              ]),
                              createElementVNode("div", _hoisted_44, [
                                _cache[44] || (_cache[44] = createElementVNode("span", { class: "wd-metric__label" }, "年度课程", -1)),
                                createElementVNode("span", _hoisted_45, toDisplayString(num(card.courseCnt)), 1),
                                _cache[45] || (_cache[45] = createElementVNode("span", { class: "wd-metric__tail" }, "门", -1))
                              ]),
                              createElementVNode("div", _hoisted_46, [
                                _cache[46] || (_cache[46] = createElementVNode("span", { class: "wd-metric__label" }, "最近培训", -1)),
                                createElementVNode("span", _hoisted_47, toDisplayString(card.lastTrainTime || '—'), 1),
                                _cache[47] || (_cache[47] = createElementVNode("span", { class: "wd-metric__tail" }, "最近一次学习", -1))
                              ])
                            ]),
                            (isOpen(card))
                              ? (openBlock(), createElementBlock("div", _hoisted_48, [
                                  (loading.detail)
                                    ? (openBlock(), createElementBlock("div", _hoisted_49, [...(_cache[48] || (_cache[48] = [
                                        createElementVNode("span", { class: "wd-skeleton__line" }, null, -1),
                                        createElementVNode("span", { class: "wd-skeleton__line wd-skeleton__line--sm" }, null, -1)
                                      ]))]))
                                    : (openBlock(), createElementBlock("div", {
                                        key: 1,
                                        class: normalizeClass(["wd-conclusion", { 'is-warn': num(detail.pendingCheck) === 1 }])
                                      }, [
                                        createElementVNode("div", _hoisted_50, [
                                          _cache[49] || (_cache[49] = createElementVNode("span", { class: "wd-conclusion__label" }, "归档结论", -1)),
                                          createElementVNode("span", {
                                            class: normalizeClass(["wd-conclusion__status", statusClass(detail.archiveStatus)])
                                          }, toDisplayString(detail.statusText || detail.archiveStatus || '—'), 3),
                                          createElementVNode("span", _hoisted_51, " 归档时间：" + toDisplayString(detail.archiveTime || (num(detail.hasAttachment) ? '—' : '尚未归档')), 1),
                                          createElementVNode("span", _hoisted_52, " 证明材料：" + toDisplayString(detail.attachment || '无'), 1)
                                        ]),
                                        createElementVNode("div", _hoisted_53, [
                                          createElementVNode("span", _hoisted_54, [
                                            _cache[50] || (_cache[50] = createTextVNode(" 课程合计 ", -1)),
                                            createElementVNode("b", null, toDisplayString(hours(detail.courseHours)), 1),
                                            _cache[51] || (_cache[51] = createTextVNode(" ／ 累计 ", -1)),
                                            createElementVNode("b", null, toDisplayString(hours(detail.totalHours)), 1)
                                          ]),
                                          (num(detail.pendingCheck) === 1)
                                            ? (openBlock(), createElementBlock("span", {
                                                key: 0,
                                                class: "wd-conclusion__gap",
                                                onClick: _cache[4] || (_cache[4] = $event => (openGap(detail)))
                                              }, " 差 " + toDisplayString(hours(detail.hoursGap)) + " 学时 · 口径待核 ", 1))
                                            : createCommentVNode("", true),
                                          createVNode(_component_el_button, {
                                            class: "wd-btn wd-btn--download",
                                            size: "small",
                                            disabled: num(detail.hasAttachment) !== 1 || detail.archiveStatus !== '已归档',
                                            title: downloadTitle.value,
                                            onClick: downloadProof
                                          }, {
                                            default: withCtx(() => [...(_cache[52] || (_cache[52] = [
                                              createTextVNode(" 下载证明材料 ", -1)
                                            ]))]),
                                            _: 1
                                          }, 8, ["disabled", "title"])
                                        ])
                                      ], 2)),
                                  createElementVNode("div", _hoisted_55, [
                                    _cache[53] || (_cache[53] = createElementVNode("span", { class: "wd-course-head__title" }, "该年度课程清单", -1)),
                                    _cache[54] || (_cache[54] = createElementVNode("span", { class: "wd-course-head__hint" }, " 有效学时 = 该课已完成记录的有效学时之和；未完成课程置灰并显示进度 ", -1)),
                                    createElementVNode("span", _hoisted_56, "共 " + toDisplayString(courseTotal.value) + " 门", 1)
                                  ]),
                                  (loading.courses)
                                    ? (openBlock(), createElementBlock("div", _hoisted_57, [
                                        (openBlock(), createElementBlock(Fragment, null, renderList(3, (i) => {
                                          return createElementVNode("div", {
                                            key: 'cs' + i,
                                            class: "wd-course wd-course--skeleton"
                                          }, [...(_cache[55] || (_cache[55] = [
                                            createElementVNode("span", { class: "wd-skeleton__line" }, null, -1),
                                            createElementVNode("span", { class: "wd-skeleton__line wd-skeleton__line--sm" }, null, -1)
                                          ]))])
                                        }), 64))
                                      ]))
                                    : (errors.courses)
                                      ? (openBlock(), createElementBlock("div", _hoisted_58, [
                                          createElementVNode("span", _hoisted_59, toDisplayString(errors.courses), 1),
                                          createVNode(_component_el_button, {
                                            link: "",
                                            type: "primary",
                                            class: "wd-course-error__btn",
                                            onClick: reloadCourses
                                          }, {
                                            default: withCtx(() => [...(_cache[56] || (_cache[56] = [
                                              createTextVNode("重试", -1)
                                            ]))]),
                                            _: 1
                                          })
                                        ]))
                                      : (!courses.value.length)
                                        ? (openBlock(), createElementBlock("div", _hoisted_60, [...(_cache[57] || (_cache[57] = [
                                            createElementVNode("span", { class: "wd-course-empty__title" }, "该年度无课程学习记录", -1),
                                            createElementVNode("span", { class: "wd-course-empty__sub" }, " 档案仍可回看归档结论；课程明细按学习年度归集，不跨年度补齐。 ", -1)
                                          ]))]))
                                        : (openBlock(), createElementBlock("div", _hoisted_61, [
                                            _cache[59] || (_cache[59] = createElementVNode("div", { class: "wd-course wd-course--head" }, [
                                              createElementVNode("span", null, "课程"),
                                              createElementVNode("span", null, "完成状态"),
                                              createElementVNode("span", null, "章节"),
                                              createElementVNode("span", null, "有效学时"),
                                              createElementVNode("span", null, "进度"),
                                              createElementVNode("span", null, "最近学习"),
                                              createElementVNode("span", null, "操作")
                                            ], -1)),
                                            (openBlock(true), createElementBlock(Fragment, null, renderList(courses.value, (row) => {
                                              return (openBlock(), createElementBlock("div", {
                                                key: row.courseId,
                                                class: normalizeClass(["wd-course", { 'is-undone': num(row.finished) !== 1, 'is-focus': focusCourseId.value && focusCourseId.value === String(row.courseId) }])
                                              }, [
                                                createElementVNode("span", {
                                                  class: "wd-course__name",
                                                  title: row.courseName
                                                }, toDisplayString(row.courseName), 9, _hoisted_62),
                                                createElementVNode("span", {
                                                  class: normalizeClass(["wd-course__state", num(row.finished) === 1 ? 'is-done' : 'is-undone'])
                                                }, toDisplayString(num(row.finished) === 1 ? '已完成' : '未完成'), 3),
                                                createElementVNode("span", _hoisted_63, toDisplayString(num(row.doneChapterCnt)) + "/" + toDisplayString(num(row.chapterCnt)), 1),
                                                createElementVNode("span", _hoisted_64, toDisplayString(hours(row.validHours)), 1),
                                                createElementVNode("span", _hoisted_65, [
                                                  createElementVNode("span", _hoisted_66, [
                                                    createElementVNode("i", {
                                                      style: normalizeStyle({ width: barWidth(row.progress) })
                                                    }, null, 4)
                                                  ]),
                                                  createElementVNode("em", null, toDisplayString(num(row.progress)) + "%", 1)
                                                ]),
                                                createElementVNode("span", _hoisted_67, toDisplayString(row.lastTime || '—'), 1),
                                                createElementVNode("span", _hoisted_68, [
                                                  createVNode(_component_el_button, {
                                                    link: "",
                                                    type: "primary",
                                                    class: "wd-course__detail",
                                                    onClick: withModifiers($event => (openCourseDetail(row)), ["stop"])
                                                  }, {
                                                    default: withCtx(() => [...(_cache[58] || (_cache[58] = [
                                                      createTextVNode("档案明细", -1)
                                                    ]))]),
                                                    _: 1
                                                  }, 8, ["onClick"])
                                                ])
                                              ], 2))
                                            }), 128))
                                          ])),
                                  (courses.value.length)
                                    ? (openBlock(), createElementBlock("div", _hoisted_69, [
                                        createElementVNode("span", null, "本页 " + toDisplayString(courses.value.length) + " 门 · 有效学时合计 " + toDisplayString(hours(pageCourseHours.value)), 1),
                                        createElementVNode("span", null, "该年度课程合计 " + toDisplayString(hours(detail.courseHours)) + " ／ 档案累计 " + toDisplayString(hours(detail.totalHours)), 1)
                                      ]))
                                    : createCommentVNode("", true),
                                  (courseTotal.value > coursePageSize)
                                    ? (openBlock(), createElementBlock("div", _hoisted_70, [
                                        createVNode(_component_el_pagination, {
                                          "current-page": coursePage.value,
                                          "onUpdate:currentPage": _cache[5] || (_cache[5] = $event => ((coursePage).value = $event)),
                                          "page-size": coursePageSize,
                                          total: courseTotal.value,
                                          layout: "total, prev, pager, next",
                                          background: "",
                                          small: "",
                                          onCurrentChange: onCoursePage
                                        }, null, 8, ["current-page", "total"])
                                      ]))
                                    : createCommentVNode("", true)
                                ]))
                              : createCommentVNode("", true)
                          ], 2))
                        }), 128)),
                        (cardTotal.value > cardPageSize)
                          ? (openBlock(), createElementBlock("div", _hoisted_71, [
                              createVNode(_component_el_pagination, {
                                "current-page": cardPage.value,
                                "onUpdate:currentPage": _cache[6] || (_cache[6] = $event => ((cardPage).value = $event)),
                                "page-size": cardPageSize,
                                total: cardTotal.value,
                                layout: "total, prev, pager, next",
                                background: "",
                                small: "",
                                onCurrentChange: onCardPage
                              }, null, 8, ["current-page", "total"])
                            ]))
                          : createCommentVNode("", true),
                        _cache[60] || (_cache[60] = createElementVNode("footer", { class: "wd-foot" }, [
                          createElementVNode("span", { class: "wd-foot__item" }, "口径：有效学时只计已完成记录，累计学时取档案值，差额 >0.1 标「口径待核」。"),
                          createElementVNode("span", { class: "wd-foot__item" }, "本页只读，不写 M11；归档、增补与字段维护在「员工档案归档工作台」。"),
                          createElementVNode("span", { class: "wd-foot__item" }, "课程明细按学习年度归集，跨年度不补齐。")
                        ], -1))
                      ]))
            ], 64))
    ]),
    createVNode(_component_el_dialog, {
      modelValue: degrade.visible,
      "onUpdate:modelValue": _cache[8] || (_cache[8] = $event => ((degrade.visible) = $event)),
      title: "档案明细 · 目标页未发布",
      width: "640px",
      class: "wd-dialog",
      "destroy-on-close": "",
      "append-to-body": ""
    }, {
      footer: withCtx(() => [
        createVNode(_component_el_button, {
          class: "wd-btn wd-btn--ghost",
          size: "small",
          onClick: _cache[7] || (_cache[7] = $event => (degrade.visible = false))
        }, {
          default: withCtx(() => [...(_cache[67] || (_cache[67] = [
            createTextVNode("知道了", -1)
          ]))]),
          _: 1
        })
      ]),
      default: withCtx(() => [
        createElementVNode("div", _hoisted_72, [
          _cache[65] || (_cache[65] = createElementVNode("p", { class: "wd-dialog__lead" }, [
            createTextVNode(" 已按 registry 探测目标页 "),
            createElementVNode("code", null, "dangan-mx"),
            createTextVNode("：当前没有已发布版本，入口先降级提示，未发生 404 路由。 ")
          ], -1)),
          createElementVNode("dl", _hoisted_73, [
            createElementVNode("div", _hoisted_74, [
              _cache[61] || (_cache[61] = createElementVNode("dt", null, "档案 id", -1)),
              createElementVNode("dd", null, toDisplayString(degrade.params.archiveId || '—'), 1)
            ]),
            createElementVNode("div", _hoisted_75, [
              _cache[62] || (_cache[62] = createElementVNode("dt", null, "档案年度", -1)),
              createElementVNode("dd", null, toDisplayString(degrade.params.archiveYear || '—'), 1)
            ]),
            createElementVNode("div", _hoisted_76, [
              _cache[63] || (_cache[63] = createElementVNode("dt", null, "课程 id", -1)),
              createElementVNode("dd", null, toDisplayString(degrade.params.courseId || '—'), 1)
            ]),
            createElementVNode("div", _hoisted_77, [
              _cache[64] || (_cache[64] = createElementVNode("dt", null, "章节 id", -1)),
              createElementVNode("dd", null, toDisplayString(degrade.params.chapterId || '—'), 1)
            ])
          ]),
          _cache[66] || (_cache[66] = createElementVNode("p", { class: "wd-dialog__note" }, " 目标页发布后，同一按钮会携以上四个参数进入该课程并默认选中章节；本页只做只读回看，不代写档案。 ", -1))
        ])
      ]),
      _: 1
    }, 8, ["modelValue"]),
    createVNode(_component_el_dialog, {
      modelValue: gap.visible,
      "onUpdate:modelValue": _cache[10] || (_cache[10] = $event => ((gap.visible) = $event)),
      title: "口径待核说明",
      width: "560px",
      class: "wd-dialog",
      "destroy-on-close": "",
      "append-to-body": ""
    }, {
      footer: withCtx(() => [
        createVNode(_component_el_button, {
          class: "wd-btn wd-btn--ghost",
          size: "small",
          onClick: _cache[9] || (_cache[9] = $event => (gap.visible = false))
        }, {
          default: withCtx(() => [...(_cache[73] || (_cache[73] = [
            createTextVNode("关闭", -1)
          ]))]),
          _: 1
        })
      ]),
      default: withCtx(() => [
        createElementVNode("div", _hoisted_78, [
          _cache[71] || (_cache[71] = createElementVNode("p", { class: "wd-dialog__lead" }, " 课程清单的有效学时合计与档案累计学时相差超过 0.1，说明两处口径不一致，需人工核对后再采信档案累计值。 ", -1)),
          createElementVNode("div", _hoisted_79, [
            createElementVNode("div", _hoisted_80, [
              _cache[68] || (_cache[68] = createElementVNode("span", { class: "wd-gapgrid__label" }, "课程合计", -1)),
              createElementVNode("span", _hoisted_81, toDisplayString(hours(gap.courseHours)), 1)
            ]),
            createElementVNode("div", _hoisted_82, [
              _cache[69] || (_cache[69] = createElementVNode("span", { class: "wd-gapgrid__label" }, "档案累计", -1)),
              createElementVNode("span", _hoisted_83, toDisplayString(hours(gap.totalHours)), 1)
            ]),
            createElementVNode("div", _hoisted_84, [
              _cache[70] || (_cache[70] = createElementVNode("span", { class: "wd-gapgrid__label" }, "差额", -1)),
              createElementVNode("span", _hoisted_85, toDisplayString(hours(gap.hoursGap)), 1)
            ])
          ]),
          _cache[72] || (_cache[72] = createElementVNode("p", { class: "wd-dialog__note" }, " 差额通常来自未完成记录的有效学时：档案累计包含全部学习记录，课程合计只计已完成记录。本页不改档案，核对与修正回归档工作台。 ", -1))
        ])
      ]),
      _: 1
    }, 8, ["modelValue"])
  ]))
}
}

};
const Page = /*#__PURE__*/_export_sfc(_sfc_main, [['__scopeId',"data-v-476ff586"]]);

export { Page, Page as default };
