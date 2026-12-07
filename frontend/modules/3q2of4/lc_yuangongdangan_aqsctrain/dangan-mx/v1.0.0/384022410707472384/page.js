const { reactive, ref, computed, onMounted, resolveComponent, openBlock, createElementBlock, createElementVNode, toDisplayString, createCommentVNode, createTextVNode, normalizeClass, withDirectives, withKeys, vModelText, Fragment, renderList, normalizeStyle, createVNode, withCtx  } = window.__HC_VUE__ || {};
const { useRoute, useRouter  } = window.__HC_VUE_ROUTER__ || {};

const _export_sfc = (sfc, props) => {
  const target = sfc.__vccOpts || sfc;
  for (const [key, val] of props) {
    target[key] = val;
  }
  return target;
};

const _hoisted_1 = {
  class: "dm-page",
  "data-page-archetype": "A3"
};
const _hoisted_2 = { class: "dm-summary" };
const _hoisted_3 = { class: "dm-summary__title" };
const _hoisted_4 = { class: "dm-title" };
const _hoisted_5 = { class: "dm-who" };
const _hoisted_6 = { key: 0 };
const _hoisted_7 = {
  key: 1,
  class: "dm-dot"
};
const _hoisted_8 = { key: 2 };
const _hoisted_9 = {
  key: 3,
  class: "dm-dot"
};
const _hoisted_10 = { key: 4 };
const _hoisted_11 = {
  key: 5,
  class: "dm-dot"
};
const _hoisted_12 = { key: 6 };
const _hoisted_13 = {
  key: 0,
  class: "dm-metrics"
};
const _hoisted_14 = { class: "dm-metric" };
const _hoisted_15 = { class: "dm-metric" };
const _hoisted_16 = { class: "dm-metric" };
const _hoisted_17 = { class: "dm-metric" };
const _hoisted_18 = { class: "dm-summary__side" };
const _hoisted_19 = { class: "dm-stamp" };
const _hoisted_20 = ["disabled"];
const _hoisted_21 = {
  key: 0,
  class: "dm-blank"
};
const _hoisted_22 = {
  key: 1,
  class: "dm-blank is-error"
};
const _hoisted_23 = { class: "dm-blank__hint" };
const _hoisted_24 = {
  key: 2,
  class: "dm-blank"
};
const _hoisted_25 = {
  key: 3,
  class: "dm-grid"
};
const _hoisted_26 = { class: "dm-left" };
const _hoisted_27 = { class: "dm-left__head" };
const _hoisted_28 = { class: "dm-search" };
const _hoisted_29 = { class: "dm-count" };
const _hoisted_30 = { class: "dm-left__body" };
const _hoisted_31 = {
  key: 0,
  class: "dm-skeleton"
};
const _hoisted_32 = {
  key: 1,
  class: "dm-inline-error"
};
const _hoisted_33 = {
  key: 2,
  class: "dm-inline-empty"
};
const _hoisted_34 = ["aria-selected", "onClick"];
const _hoisted_35 = { class: "dm-card__top" };
const _hoisted_36 = ["title"];
const _hoisted_37 = { class: "dm-card__meta" };
const _hoisted_38 = { class: "dm-card__bar" };
const _hoisted_39 = { class: "dm-card__foot" };
const _hoisted_40 = { class: "dm-card__time" };
const _hoisted_41 = {
  key: 0,
  class: "dm-card__warn"
};
const _hoisted_42 = { class: "dm-left__foot" };
const _hoisted_43 = { class: "dm-right" };
const _hoisted_44 = { class: "dm-right__head" };
const _hoisted_45 = { class: "dm-course" };
const _hoisted_46 = ["title"];
const _hoisted_47 = { key: 0 };
const _hoisted_48 = { class: "dm-course__kpi" };
const _hoisted_49 = { class: "dm-chip" };
const _hoisted_50 = {
  key: 0,
  class: "dm-line",
  role: "list",
  "aria-label": "培训时间轴"
};
const _hoisted_51 = ["title", "onClick"];
const _hoisted_52 = { class: "dm-node__label" };
const _hoisted_53 = { class: "dm-node__time" };
const _hoisted_54 = { class: "dm-right__body" };
const _hoisted_55 = {
  key: 0,
  class: "dm-skeleton dm-skeleton--panel"
};
const _hoisted_56 = {
  key: 1,
  class: "dm-inline-error"
};
const _hoisted_57 = {
  key: 2,
  class: "dm-inline-empty"
};
const _hoisted_58 = ["id"];
const _hoisted_59 = ["onClick"];
const _hoisted_60 = { class: "dm-panel__no" };
const _hoisted_61 = ["title"];
const _hoisted_62 = { class: "dm-panel__nums" };
const _hoisted_63 = {
  key: 0,
  class: "dm-panel__warn"
};
const _hoisted_64 = ["aria-expanded"];
const _hoisted_65 = {
  key: 0,
  class: "dm-panel__body"
};
const _hoisted_66 = { class: "dm-chips" };
const _hoisted_67 = { class: "dm-chip" };
const _hoisted_68 = { class: "dm-chip" };
const _hoisted_69 = { class: "dm-chip" };
const _hoisted_70 = { class: "dm-chip" };
const _hoisted_71 = {
  key: 0,
  class: "dm-skeleton dm-skeleton--rows"
};
const _hoisted_72 = {
  key: 1,
  class: "dm-inline-error"
};
const _hoisted_73 = ["onClick"];
const _hoisted_74 = {
  key: 2,
  class: "dm-inline-empty dm-inline-empty--line"
};
const _hoisted_75 = {
  key: 3,
  class: "dm-checks"
};
const _hoisted_76 = { class: "dm-nowrap" };
const _hoisted_77 = { class: "dm-nowrap" };
const _hoisted_78 = { class: "dm-nowrap" };
const _hoisted_79 = ["onClick"];
const _hoisted_80 = { class: "dm-modal" };
const _hoisted_81 = { class: "dm-modal__grid" };
const _hoisted_82 = { class: "dm-modal__cell" };
const _hoisted_83 = { class: "dm-modal__cell" };
const _hoisted_84 = { class: "dm-modal__cell is-warn" };
const _hoisted_85 = {
  key: 0,
  class: "dm-modal"
};
const COURSE_PAGE_SIZE = 6;
const CHECK_PAGE_SIZE = 50;
const CARDS_ROUTE = '/dynamic/lc_yuangongdangan_aqsctrain/wddangan-list';


const _sfc_main = {
  __name: 'Page',
  setup(__props) {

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
  context: '/api/lc/data-service/dagl_archive_detail_context',
  courses: '/api/lc/data-service/dagl_archive_detail_courses',
  chapters: '/api/lc/data-service/dagl_archive_detail_chapters',
  checks: '/api/lc/data-service/dagl_archive_detail_checks',
  timeline: '/api/lc/data-service/dagl_archive_detail_timeline'
};
const route = useRoute();
const router = useRouter();
const query = route.query || {};
const entry = {
  archiveId: String(query.archiveId || query.archive_id || ''),
  archiveYear: String(query.archiveYear || query.archive_year || ''),
  courseId: String(query.courseId || query.course_id || ''),
  chapterId: String(query.chapterId || query.chapter_id || '')
};

const identity = reactive({ userId: '', nickName: '', ready: false, checked: false });
const ctx = reactive({
  archiveId: '', archiveNo: '', archiveYear: '', archiveStatus: '', employeeName: '', employeeNo: '',
  plantName: '', teamName: '', postName: '', registeredHours: 0, courseHours: 0, finishCourseNum: 0,
  courseCnt: 0, chapterCnt: 0, recordCnt: 0, pendingCheck: 0, standardHours: null, gapHours: null,
  archiveTime: '', lastTrainTime: '', defaultYear: '', defaultCourseId: '', defaultChapterId: '',
  gapCourses: '', loadedAt: ''
});
const ctxError = ref('');
const ctxLoaded = ref(false);
const courses = ref([]);
const courseTotal = ref(0);
const coursePage = ref(1);
const keywordInput = ref('');
const keyword = ref('');
const activeCourseId = ref('');
const chapters = ref([]);
const timeline = ref([]);
const openIds = ref([]);
const checks = reactive({});
const loading = reactive({ context: false, courses: false, chapters: false });
const errors = reactive({ context: '', courses: '', chapters: '' });
const gapDialog = reactive({ visible: false });
const checkDialog = reactive({ visible: false, row: null });
let courseSeq = 0;
let chapterSeq = 0;

const activeCourse = computed(() => courses.value.find((row) => String(row.courseId) === String(activeCourseId.value)) || {});
const pageCount = computed(() => Math.max(1, Math.ceil(num(courseTotal.value) / COURSE_PAGE_SIZE)));
const signedGap = computed(() => {
  const gap = num(ctx.hoursGap);
  const text = hours(Math.abs(gap));
  if (gap > 0) return '+' + text
  if (gap < 0) return '-' + text
  return text
});
const gapRows = computed(() => {
  const text = String(ctx.gapCourses || '');
  if (!text) return []
  return text.split(' | ').slice(0, 3).map((item) => {
    const at = item.lastIndexOf('：');
    return { courseName: at > 0 ? item.slice(0, at) : item, gap: at > 0 ? item.slice(at + 1) : '' }
  })
});

function num(value) {
  const n = Number(value);
  return Number.isFinite(n) ? n : 0
}
function hours(value) {
  if (value === null || value === undefined || value === '') return '0.0'
  return num(value).toFixed(1)
}
function barWidth(value) {
  return Math.max(0, Math.min(100, num(value))) + '%'
}
function shortTime(value) {
  const text = String(value || '');
  return text.length >= 16 ? text.slice(5, 16) : text
}
function stateClass(result) {
  if (result === '已通过') return 'is-pass'
  if (result === '已失败') return 'is-fail'
  if (result === '已超时') return 'is-timeout'
  return 'is-wait'
}
function rowClass(row) {
  const result = row && row.checkResult;
  const out = { 'is-fail-row': result === '已失败', 'is-timeout-row': result === '已超时' };
  return out
}
function isOpen(chapterId) {
  return openIds.value.some((id) => String(id) === String(chapterId))
}
function checksOf(chapterId) {
  return checks[String(chapterId)] || { rows: [], loading: false, error: '' }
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
function pickTotal(data, rows) {
  if (data && !Array.isArray(data) && data.total !== undefined && data.total !== null) return num(data.total)
  return rows.length
}
function pickOne(data) {
  const rows = pickRows(data);
  return rows[0] || null
}

function loadIdentity() {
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
    })
}

function loadContext() {
  loading.context = true;
  errors.context = '';
  const body = { userId: identity.userId, archiveId: entry.archiveId, archiveYear: entry.archiveYear };
  return callService(SVC.context, body)
    .then((data) => {
      const row = pickOne(data) || {};
      Object.keys(ctx).forEach((key) => {
        ctx[key] = row[key] === undefined || row[key] === null ? ctx[key] : row[key];
      });
      ctx.standardHours = row.standardHours === undefined ? null : row.standardHours;
      ctx.gapHours = row.gapHours === undefined ? null : row.gapHours;
      ctx.loadedAt = row.loadedAt || '';
      ctx.archiveId = row.archiveId || '';
      ctx.archiveYear = row.archiveYear || entry.archiveYear || '';
    })
    .catch((e) => {
      ctxError.value = e.message || '档案口径读取失败';
      errors.context = ctxError.value;
    })
    .finally(() => {
      ctxLoaded.value = true;
      loading.context = false;
      ctxError.value = errors.context;
    })
}

function loadCourses(page) {
  if (!ctx.archiveId) return Promise.resolve()
  const seq = ++courseSeq;
  loading.courses = true;
  errors.courses = '';
  const body = {
    userId: identity.userId,
    archiveId: ctx.archiveId,
    archiveYear: ctx.archiveYear,
    keyword: keyword.value,
    page: page,
    perPage: COURSE_PAGE_SIZE
  };
  return callService(SVC.courses, body)
    .then((data) => {
      if (seq !== courseSeq) return
      const rows = pickRows(data).filter((row) => row && row.courseId);
      courses.value = rows;
      courseTotal.value = rows.length ? pickTotal(data, rows) : 0;
      coursePage.value = page;
      if (!rows.length) {
        activeCourseId.value = '';
        chapters.value = [];
        timeline.value = [];
        return
      }
      const preferred = [entry.courseId, ctx.defaultCourseId, activeCourseId.value].find(
        (id) => id && rows.some((row) => String(row.courseId) === String(id))
      );
      selectCourse(rows.find((row) => String(row.courseId) === String(preferred)) || rows[0]);
    })
    .catch((e) => {
      if (seq !== courseSeq) return
      errors.courses = e.message || '课程卡读取失败';
    })
    .finally(() => {
      if (seq === courseSeq) loading.courses = false;
    })
}

function withCourseContext() {
  return { userId: identity.userId, archiveId: ctx.archiveId, archiveYear: ctx.archiveYear, courseId: activeCourseId.value }
}

function selectCourse(row) {
  if (!row || !row.courseId) return
  const same = String(activeCourseId.value) === String(row.courseId);
  activeCourseId.value = String(row.courseId);
  if (same && chapters.value.length) return
  chapterSeq += 1;
  const seq = chapterSeq;
  chapters.value = [];
  timeline.value = [];
  openIds.value = [];
  loadChapters(seq);
  loadTimeline(seq);
}

function loadChapters(seq) {
  if (!activeCourseId.value) return Promise.resolve()
  loading.chapters = true;
  errors.chapters = '';
  const body = Object.assign(withCourseContext(), { page: 1, perPage: 40 });
  return callService(SVC.chapters, body)
    .then((data) => {
      if (seq !== chapterSeq) return
      const rows = pickRows(data).filter((row) => row && row.chapterId);
      chapters.value = rows;
      if (!rows.length) {
        openIds.value = [];
        return
      }
      const wanted = [entry.chapterId, ctx.defaultChapterId].find(
        (id) => id && rows.some((row) => String(row.chapterId) === String(id))
      );
      const target = rows.find((row) => String(row.chapterId) === String(wanted)) || rows[0];
      openIds.value = [String(target.chapterId)];
      loadChecks(target.chapterId);
    })
    .catch((e) => {
      if (seq !== chapterSeq) return
      errors.chapters = e.message || '章节读取失败';
    })
    .finally(() => {
      if (seq === chapterSeq) loading.chapters = false;
    })
}

function loadTimeline(seq) {
  if (!activeCourseId.value) return Promise.resolve()
  const body = Object.assign(withCourseContext(), { page: 1, perPage: 30 });
  return callService(SVC.timeline, body)
    .then((data) => {
      if (seq !== chapterSeq) return
      timeline.value = pickRows(data).filter((row) => row && row.nodeType);
    })
    .catch(() => {
      if (seq === chapterSeq) timeline.value = [];
    })
}

function loadChecks(chapterId, force) {
  const key = String(chapterId);
  if (!key) return Promise.resolve()
  if (!force && checks[key] && (checks[key].loading || checks[key].rows.length)) return Promise.resolve()
  checks[key] = { rows: (checks[key] && checks[key].rows) || [], loading: true, error: '' };
  const seq = chapterSeq;
  const body = Object.assign(withCourseContext(), { chapterId: key, page: 1, perPage: CHECK_PAGE_SIZE });
  return callService(SVC.checks, body)
    .then((data) => {
      if (seq !== chapterSeq) return
      checks[key] = { rows: pickRows(data).filter((row) => row && row.checkId), loading: false, error: '' };
    })
    .catch((e) => {
      if (seq !== chapterSeq) return
      checks[key] = { rows: [], loading: false, error: e.message || '校验记录读取失败' };
    })
}

function toggleChapter(chapter) {
  const key = String(chapter.chapterId);
  if (isOpen(key)) {
    openIds.value = openIds.value.filter((id) => String(id) !== key);
    return
  }
  openIds.value = openIds.value.concat(key);
  loadChecks(key);
}

function focusNode(node) {
  if (!node || !node.chapterId) return
  const key = String(node.chapterId);
  if (!chapters.value.some((row) => String(row.chapterId) === key)) return
  if (!isOpen(key)) openIds.value = openIds.value.concat(key);
  loadChecks(key);
  const target = document.getElementById('dm-chapter-' + key);
  if (target && target.scrollIntoView) target.scrollIntoView({ block: 'nearest', behavior: 'smooth' });
}

function applyKeyword() {
  keyword.value = String(keywordInput.value || '').trim();
  loadCourses(1);
}
function clearKeyword() {
  keywordInput.value = '';
  keyword.value = '';
  loadCourses(1);
}
function onCoursePage(page) {
  loadCourses(page);
}
function reloadCourses() {
  loadCourses(coursePage.value || 1);
}
function reloadChapters() {
  chapterSeq += 1;
  loadChapters(chapterSeq);
}
function openGap() {
  gapDialog.visible = true;
}
function openCheck(row) {
  checkDialog.row = row;
  checkDialog.visible = true;
}
function backToCards() {
  const query = ctx.archiveYear ? { archiveYear: ctx.archiveYear } : {};
  router.push({ path: CARDS_ROUTE, query });
}
function refreshAll() {
  loadContext().then(() => {
    if (ctx.archiveId) loadCourses(1);
  });
}

onMounted(() => {
  loadIdentity().then(() => {
    if (!identity.ready) return
    loadContext().then(() => {
      if (ctx.archiveId) loadCourses(1);
    });
  });
});

return (_ctx, _cache) => {
  const _component_el_pagination = resolveComponent("el-pagination");
  const _component_el_descriptions_item = resolveComponent("el-descriptions-item");
  const _component_el_descriptions = resolveComponent("el-descriptions");
  const _component_el_table_column = resolveComponent("el-table-column");
  const _component_el_table = resolveComponent("el-table");
  const _component_el_dialog = resolveComponent("el-dialog");

  return (openBlock(), createElementBlock("div", _hoisted_1, [
    createElementVNode("header", _hoisted_2, [
      createElementVNode("div", _hoisted_3, [
        _cache[6] || (_cache[6] = createElementVNode("span", { class: "dm-eyebrow" }, "培训档案明细", -1)),
        createElementVNode("h1", _hoisted_4, toDisplayString(ctx.archiveYear ? ctx.archiveYear + ' 年度培训档案' : '本人年度培训档案'), 1),
        createElementVNode("p", _hoisted_5, [
          (ctx.employeeName)
            ? (openBlock(), createElementBlock("span", _hoisted_6, toDisplayString(ctx.employeeName), 1))
            : createCommentVNode("", true),
          (ctx.employeeNo)
            ? (openBlock(), createElementBlock("span", _hoisted_7, "·"))
            : createCommentVNode("", true),
          (ctx.employeeNo)
            ? (openBlock(), createElementBlock("span", _hoisted_8, toDisplayString(ctx.employeeNo), 1))
            : createCommentVNode("", true),
          (ctx.teamName)
            ? (openBlock(), createElementBlock("span", _hoisted_9, "·"))
            : createCommentVNode("", true),
          (ctx.teamName)
            ? (openBlock(), createElementBlock("span", _hoisted_10, toDisplayString(ctx.teamName), 1))
            : createCommentVNode("", true),
          (ctx.postName)
            ? (openBlock(), createElementBlock("span", _hoisted_11, "·"))
            : createCommentVNode("", true),
          (ctx.postName)
            ? (openBlock(), createElementBlock("span", _hoisted_12, toDisplayString(ctx.postName), 1))
            : createCommentVNode("", true)
        ])
      ]),
      (ctx.archiveId)
        ? (openBlock(), createElementBlock("div", _hoisted_13, [
            createElementVNode("div", _hoisted_14, [
              createElementVNode("b", null, toDisplayString(hours(ctx.courseHours)), 1),
              _cache[7] || (_cache[7] = createElementVNode("span", null, "累计有效学时", -1))
            ]),
            createElementVNode("div", _hoisted_15, [
              createElementVNode("b", null, [
                createTextVNode(toDisplayString(num(ctx.finishCourseNum)), 1),
                createElementVNode("i", null, "/" + toDisplayString(num(ctx.courseCnt)), 1)
              ]),
              _cache[8] || (_cache[8] = createElementVNode("span", null, "已完成课程", -1))
            ]),
            createElementVNode("div", _hoisted_16, [
              createElementVNode("b", null, toDisplayString(num(ctx.chapterCnt)), 1),
              _cache[9] || (_cache[9] = createElementVNode("span", null, "章节数", -1))
            ]),
            createElementVNode("div", _hoisted_17, [
              createElementVNode("b", null, toDisplayString(hours(ctx.registeredHours)), 1),
              _cache[10] || (_cache[10] = createElementVNode("span", null, "档案登记学时", -1))
            ]),
            createElementVNode("button", {
              type: "button",
              class: normalizeClass(["dm-gap", { 'is-pending': num(ctx.pendingCheck) === 1 }]),
              onClick: openGap
            }, [
              createElementVNode("b", null, toDisplayString(signedGap.value), 1),
              _cache[11] || (_cache[11] = createElementVNode("span", null, "学时差额 · 点看口径", -1))
            ], 2)
          ]))
        : createCommentVNode("", true),
      createElementVNode("div", _hoisted_18, [
        createElementVNode("span", _hoisted_19, "数据截至 " + toDisplayString(ctx.loadedAt || '—'), 1),
        createElementVNode("button", {
          type: "button",
          class: "dm-ghost",
          disabled: loading.context,
          onClick: refreshAll
        }, toDisplayString(loading.context ? '刷新中…' : '刷新'), 9, _hoisted_20),
        createElementVNode("button", {
          type: "button",
          class: "dm-ghost",
          onClick: backToCards
        }, "返回档案卡")
      ])
    ]),
    (identity.checked && !identity.ready)
      ? (openBlock(), createElementBlock("div", _hoisted_21, [...(_cache[12] || (_cache[12] = [
          createElementVNode("p", { class: "dm-blank__title" }, "正在识别本人身份", -1),
          createElementVNode("p", { class: "dm-blank__hint" }, "未取到登录账号时不加载档案明细，避免显示他人学时。", -1)
        ]))]))
      : (ctxError.value)
        ? (openBlock(), createElementBlock("div", _hoisted_22, [
            _cache[13] || (_cache[13] = createElementVNode("p", { class: "dm-blank__title" }, "档案明细读取失败", -1)),
            createElementVNode("p", _hoisted_23, toDisplayString(ctxError.value), 1),
            createElementVNode("button", {
              type: "button",
              class: "dm-ghost",
              onClick: refreshAll
            }, "重试")
          ]))
        : (ctxLoaded.value && !ctx.archiveId)
          ? (openBlock(), createElementBlock("div", _hoisted_24, [
              _cache[14] || (_cache[14] = createElementVNode("p", { class: "dm-blank__title" }, "本人暂无培训档案", -1)),
              _cache[15] || (_cache[15] = createElementVNode("p", { class: "dm-blank__hint" }, "当前账号在本年度没有建档记录，可先在「员工档案归档工作台」生成档案。", -1)),
              createElementVNode("button", {
                type: "button",
                class: "dm-ghost",
                onClick: backToCards
              }, "返回我的培训档案")
            ]))
          : (openBlock(), createElementBlock("main", _hoisted_25, [
              createElementVNode("section", _hoisted_26, [
                createElementVNode("div", _hoisted_27, [
                  createElementVNode("label", _hoisted_28, [
                    _cache[16] || (_cache[16] = createElementVNode("span", { class: "dm-search__icon" }, "⌕", -1)),
                    withDirectives(createElementVNode("input", {
                      "onUpdate:modelValue": _cache[0] || (_cache[0] = $event => ((keywordInput).value = $event)),
                      type: "search",
                      placeholder: "搜索课程名称",
                      "aria-label": "搜索课程名称",
                      onKeyup: withKeys(applyKeyword, ["enter"]),
                      onSearch: applyKeyword
                    }, null, 544), [
                      [vModelText, keywordInput.value]
                    ]),
                    (keyword.value)
                      ? (openBlock(), createElementBlock("button", {
                          key: 0,
                          type: "button",
                          class: "dm-search__clear",
                          onClick: clearKeyword
                        }, "×"))
                      : createCommentVNode("", true)
                  ]),
                  createElementVNode("span", _hoisted_29, toDisplayString(num(courseTotal.value)) + " 门 · " + toDisplayString(coursePage.value) + "/" + toDisplayString(pageCount.value) + " 页", 1)
                ]),
                createElementVNode("div", _hoisted_30, [
                  (loading.courses)
                    ? (openBlock(), createElementBlock("div", _hoisted_31, [
                        (openBlock(), createElementBlock(Fragment, null, renderList(3, (n) => {
                          return createElementVNode("div", {
                            key: 'sk' + n,
                            class: "dm-skeleton__row"
                          })
                        }), 64))
                      ]))
                    : (errors.courses)
                      ? (openBlock(), createElementBlock("div", _hoisted_32, [
                          createElementVNode("span", null, toDisplayString(errors.courses), 1),
                          createElementVNode("button", {
                            type: "button",
                            class: "dm-ghost dm-ghost--mini",
                            onClick: reloadCourses
                          }, "重试")
                        ]))
                      : (!courses.value.length)
                        ? (openBlock(), createElementBlock("div", _hoisted_33, [
                            createElementVNode("p", null, toDisplayString(keyword.value ? '没有匹配的课程' : '该年度无课程学习记录'), 1),
                            createElementVNode("button", {
                              type: "button",
                              class: "dm-ghost dm-ghost--mini",
                              onClick: _cache[1] || (_cache[1] = $event => (keyword.value ? clearKeyword() : reloadCourses()))
                            }, toDisplayString(keyword.value ? '清空搜索' : '刷新'), 1)
                          ]))
                        : createCommentVNode("", true),
                  (openBlock(true), createElementBlock(Fragment, null, renderList(courses.value, (row) => {
                    return (openBlock(), createElementBlock("button", {
                      key: row.courseId,
                      type: "button",
                      class: normalizeClass(["dm-card", { 'is-active': String(row.courseId) === String(activeCourseId.value) }]),
                      "aria-selected": String(row.courseId) === String(activeCourseId.value),
                      onClick: $event => (selectCourse(row))
                    }, [
                      createElementVNode("span", _hoisted_35, [
                        createElementVNode("span", {
                          class: "dm-card__name",
                          title: row.courseName
                        }, toDisplayString(row.courseName), 9, _hoisted_36),
                        createElementVNode("span", {
                          class: normalizeClass(["dm-card__flag", num(row.finished) === 1 ? 'is-done' : 'is-doing'])
                        }, toDisplayString(num(row.finished) === 1 ? '已完成' : '在学'), 3)
                      ]),
                      createElementVNode("span", _hoisted_37, [
                        createElementVNode("em", null, toDisplayString(num(row.chapterCnt)), 1),
                        _cache[17] || (_cache[17] = createTextVNode(" 章节 ", -1)),
                        createElementVNode("em", null, toDisplayString(num(row.doneChapterCnt)), 1),
                        _cache[18] || (_cache[18] = createTextVNode(" 完成 ", -1)),
                        createElementVNode("em", null, toDisplayString(hours(row.validHours)), 1),
                        _cache[19] || (_cache[19] = createTextVNode(" 学时 ", -1))
                      ]),
                      createElementVNode("span", _hoisted_38, [
                        createElementVNode("i", {
                          style: normalizeStyle({ width: barWidth(row.progress) })
                        }, null, 4)
                      ]),
                      createElementVNode("span", _hoisted_39, [
                        createElementVNode("span", _hoisted_40, toDisplayString(row.lastTime || '—'), 1),
                        (num(row.interruptCnt) > 0)
                          ? (openBlock(), createElementBlock("span", _hoisted_41, "中断 " + toDisplayString(num(row.interruptCnt)) + " 次", 1))
                          : createCommentVNode("", true)
                      ])
                    ], 10, _hoisted_34))
                  }), 128))
                ]),
                createElementVNode("div", _hoisted_42, [
                  createVNode(_component_el_pagination, {
                    small: "",
                    background: "",
                    layout: "total, prev, pager, next",
                    total: num(courseTotal.value),
                    "page-size": COURSE_PAGE_SIZE,
                    "current-page": coursePage.value,
                    onCurrentChange: onCoursePage
                  }, null, 8, ["total", "current-page"])
                ])
              ]),
              createElementVNode("section", _hoisted_43, [
                createElementVNode("div", _hoisted_44, [
                  createElementVNode("div", _hoisted_45, [
                    createElementVNode("h2", {
                      title: activeCourse.value.courseName
                    }, toDisplayString(activeCourse.value.courseName || '未选择课程'), 9, _hoisted_46),
                    createElementVNode("p", null, [
                      (activeCourse.value.courseCode)
                        ? (openBlock(), createElementBlock("span", _hoisted_47, toDisplayString(activeCourse.value.courseCode), 1))
                        : createCommentVNode("", true),
                      _cache[20] || (_cache[20] = createElementVNode("span", { class: "dm-dot" }, "·", -1)),
                      createElementVNode("span", null, toDisplayString(num(activeCourse.value.chapterCnt)) + " 章节 / " + toDisplayString(num(activeCourse.value.recordCnt)) + " 条记录", 1),
                      _cache[21] || (_cache[21] = createElementVNode("span", { class: "dm-dot" }, "·", -1)),
                      createElementVNode("span", null, "有效 " + toDisplayString(hours(activeCourse.value.validHours)) + " / 章节合计 " + toDisplayString(hours(activeCourse.value.chapterHours)), 1)
                    ])
                  ]),
                  createElementVNode("div", _hoisted_48, [
                    createElementVNode("span", _hoisted_49, toDisplayString(num(activeCourse.value.progress)) + "% 进度", 1),
                    createElementVNode("span", {
                      class: normalizeClass(["dm-chip", num(activeCourse.value.finished) === 1 ? 'is-done' : 'is-doing'])
                    }, toDisplayString(num(activeCourse.value.finished) === 1 ? '课程已完成' : '课程在学'), 3)
                  ])
                ]),
                (timeline.value.length)
                  ? (openBlock(), createElementBlock("div", _hoisted_50, [
                      (openBlock(true), createElementBlock(Fragment, null, renderList(timeline.value, (node) => {
                        return (openBlock(), createElementBlock("button", {
                          key: node.nodeType + node.nodeTime,
                          type: "button",
                          class: normalizeClass(["dm-node", 'is-' + node.nodeType]),
                          role: "listitem",
                          title: node.nodeLabel + ' ' + node.nodeTime,
                          onClick: $event => (focusNode(node))
                        }, [
                          _cache[22] || (_cache[22] = createElementVNode("i", { class: "dm-node__dot" }, null, -1)),
                          createElementVNode("span", _hoisted_52, toDisplayString(node.nodeLabel), 1),
                          createElementVNode("span", _hoisted_53, toDisplayString(shortTime(node.nodeTime)), 1)
                        ], 10, _hoisted_51))
                      }), 128))
                    ]))
                  : createCommentVNode("", true),
                createElementVNode("div", _hoisted_54, [
                  (loading.chapters)
                    ? (openBlock(), createElementBlock("div", _hoisted_55, [
                        (openBlock(), createElementBlock(Fragment, null, renderList(2, (n) => {
                          return createElementVNode("div", {
                            key: 'psk' + n,
                            class: "dm-skeleton__row"
                          })
                        }), 64))
                      ]))
                    : (errors.chapters)
                      ? (openBlock(), createElementBlock("div", _hoisted_56, [
                          createElementVNode("span", null, toDisplayString(errors.chapters), 1),
                          createElementVNode("button", {
                            type: "button",
                            class: "dm-ghost dm-ghost--mini",
                            onClick: reloadChapters
                          }, "重试")
                        ]))
                      : (!chapters.value.length)
                        ? (openBlock(), createElementBlock("div", _hoisted_57, [
                            _cache[23] || (_cache[23] = createElementVNode("p", null, "该课程下还没有章节", -1)),
                            createElementVNode("button", {
                              type: "button",
                              class: "dm-ghost dm-ghost--mini",
                              onClick: reloadChapters
                            }, "刷新")
                          ]))
                        : createCommentVNode("", true),
                  (openBlock(true), createElementBlock(Fragment, null, renderList(chapters.value, (chapter) => {
                    return (openBlock(), createElementBlock("article", {
                      key: chapter.chapterId,
                      id: 'dm-chapter-' + chapter.chapterId,
                      class: normalizeClass(["dm-panel", { 'is-open': isOpen(chapter.chapterId) }])
                    }, [
                      createElementVNode("button", {
                        type: "button",
                        class: "dm-panel__head",
                        onClick: $event => (toggleChapter(chapter))
                      }, [
                        createElementVNode("span", _hoisted_60, toDisplayString(num(chapter.sortNo)), 1),
                        createElementVNode("span", {
                          class: "dm-panel__name",
                          title: chapter.chapterName
                        }, toDisplayString(chapter.chapterName), 9, _hoisted_61),
                        createElementVNode("span", _hoisted_62, [
                          createTextVNode(" 学时 " + toDisplayString(hours(chapter.validHours)) + "/" + toDisplayString(hours(chapter.chapterHours)) + " ", 1),
                          createElementVNode("em", null, toDisplayString(num(chapter.progress)) + "%", 1)
                        ]),
                        (num(chapter.interruptFlag) === 1)
                          ? (openBlock(), createElementBlock("span", _hoisted_63, "含中断"))
                          : createCommentVNode("", true),
                        createElementVNode("span", {
                          class: normalizeClass(["dm-panel__check", { 'has-fail': num(chapter.failCnt) > 0 || num(chapter.timeoutCnt) > 0 }])
                        }, [
                          createTextVNode(" 校验 " + toDisplayString(num(chapter.checkCnt)) + " ", 1),
                          (num(chapter.failCnt) > 0)
                            ? (openBlock(), createElementBlock(Fragment, { key: 0 }, [
                                createTextVNode("· 失败 " + toDisplayString(num(chapter.failCnt)), 1)
                              ], 64))
                            : createCommentVNode("", true),
                          (num(chapter.timeoutCnt) > 0)
                            ? (openBlock(), createElementBlock(Fragment, { key: 1 }, [
                                createTextVNode("· 超时 " + toDisplayString(num(chapter.timeoutCnt)), 1)
                              ], 64))
                            : createCommentVNode("", true)
                        ], 2),
                        createElementVNode("span", {
                          class: "dm-panel__arrow",
                          "aria-expanded": isOpen(chapter.chapterId)
                        }, toDisplayString(isOpen(chapter.chapterId) ? '▾' : '▸'), 9, _hoisted_64)
                      ], 8, _hoisted_59),
                      (isOpen(chapter.chapterId))
                        ? (openBlock(), createElementBlock("div", _hoisted_65, [
                            createElementVNode("div", _hoisted_66, [
                              createElementVNode("span", _hoisted_67, "章节学时 " + toDisplayString(hours(chapter.chapterHours)), 1),
                              createElementVNode("span", _hoisted_68, "有效学时 " + toDisplayString(hours(chapter.validHours)), 1),
                              createElementVNode("span", _hoisted_69, "学习记录 " + toDisplayString(num(chapter.recordCnt)), 1),
                              createElementVNode("span", {
                                class: normalizeClass(["dm-chip", num(chapter.finished) === 1 ? 'is-done' : 'is-doing'])
                              }, toDisplayString(num(chapter.finished) === 1 ? '章节已完成' : '章节在学'), 3),
                              createElementVNode("span", _hoisted_70, "最近 " + toDisplayString(chapter.lastTime || '—'), 1)
                            ]),
                            (checksOf(chapter.chapterId).loading)
                              ? (openBlock(), createElementBlock("div", _hoisted_71, [
                                  (openBlock(), createElementBlock(Fragment, null, renderList(3, (n) => {
                                    return createElementVNode("div", {
                                      key: 'csk' + n,
                                      class: "dm-skeleton__row"
                                    })
                                  }), 64))
                                ]))
                              : (checksOf(chapter.chapterId).error)
                                ? (openBlock(), createElementBlock("div", _hoisted_72, [
                                    createElementVNode("span", null, toDisplayString(checksOf(chapter.chapterId).error), 1),
                                    createElementVNode("button", {
                                      type: "button",
                                      class: "dm-ghost dm-ghost--mini",
                                      onClick: $event => (loadChecks(chapter.chapterId, true))
                                    }, "重试", 8, _hoisted_73)
                                  ]))
                                : (!checksOf(chapter.chapterId).rows.length)
                                  ? (openBlock(), createElementBlock("div", _hoisted_74, [...(_cache[24] || (_cache[24] = [
                                      createElementVNode("p", null, "该章还没有校验记录", -1)
                                    ]))]))
                                  : (openBlock(), createElementBlock("table", _hoisted_75, [
                                      _cache[25] || (_cache[25] = createElementVNode("thead", null, [
                                        createElementVNode("tr", null, [
                                          createElementVNode("th", null, "校验编号"),
                                          createElementVNode("th", null, "方式"),
                                          createElementVNode("th", null, "结果"),
                                          createElementVNode("th", null, "响应/超时(秒)"),
                                          createElementVNode("th", null, "连续失败"),
                                          createElementVNode("th", null, "是否计入"),
                                          createElementVNode("th", null, "记录编号"),
                                          createElementVNode("th", null, "校验时间"),
                                          createElementVNode("th", null, "说明")
                                        ])
                                      ], -1)),
                                      createElementVNode("tbody", null, [
                                        (openBlock(true), createElementBlock(Fragment, null, renderList(checksOf(chapter.chapterId).rows, (row) => {
                                          return (openBlock(), createElementBlock("tr", {
                                            key: row.checkId,
                                            class: normalizeClass(rowClass(row))
                                          }, [
                                            createElementVNode("td", _hoisted_76, toDisplayString(row.checkNo), 1),
                                            createElementVNode("td", null, toDisplayString(row.checkType), 1),
                                            createElementVNode("td", null, [
                                              createElementVNode("span", {
                                                class: normalizeClass(["dm-state", stateClass(row.checkResult)])
                                              }, toDisplayString(row.checkResult), 3)
                                            ]),
                                            createElementVNode("td", null, toDisplayString(num(row.responseSeconds)) + " / " + toDisplayString(num(row.timeoutSeconds)), 1),
                                            createElementVNode("td", null, toDisplayString(num(row.failCount)), 1),
                                            createElementVNode("td", null, [
                                              createElementVNode("span", {
                                                class: normalizeClass(num(row.countHoursFlag) === 1 ? 'dm-in' : 'dm-out')
                                              }, toDisplayString(num(row.countHoursFlag) === 1 ? '计入' : '不计入'), 3)
                                            ]),
                                            createElementVNode("td", _hoisted_77, toDisplayString(row.recordNo), 1),
                                            createElementVNode("td", _hoisted_78, toDisplayString(row.checkTime), 1),
                                            createElementVNode("td", null, [
                                              createElementVNode("button", {
                                                type: "button",
                                                class: "dm-link",
                                                onClick: $event => (openCheck(row))
                                              }, "查看", 8, _hoisted_79)
                                            ])
                                          ], 2))
                                        }), 128))
                                      ])
                                    ]))
                          ]))
                        : createCommentVNode("", true)
                    ], 10, _hoisted_58))
                  }), 128))
                ])
              ])
            ])),
    createVNode(_component_el_dialog, {
      modelValue: gapDialog.visible,
      "onUpdate:modelValue": _cache[3] || (_cache[3] = $event => ((gapDialog.visible) = $event)),
      title: "学时口径说明",
      width: "640px",
      "append-to-body": "",
      "destroy-on-close": ""
    }, {
      footer: withCtx(() => [
        createElementVNode("button", {
          type: "button",
          class: "dm-ghost",
          onClick: _cache[2] || (_cache[2] = $event => (gapDialog.visible = false))
        }, "关闭")
      ]),
      default: withCtx(() => [
        createElementVNode("div", _hoisted_80, [
          createElementVNode("div", _hoisted_81, [
            createElementVNode("div", _hoisted_82, [
              createElementVNode("b", null, toDisplayString(hours(ctx.courseHours)), 1),
              _cache[26] || (_cache[26] = createElementVNode("span", null, "课程有效学时合计", -1))
            ]),
            createElementVNode("div", _hoisted_83, [
              createElementVNode("b", null, toDisplayString(hours(ctx.registeredHours)), 1),
              _cache[27] || (_cache[27] = createElementVNode("span", null, "档案登记学时", -1))
            ]),
            createElementVNode("div", _hoisted_84, [
              createElementVNode("b", null, toDisplayString(signedGap.value), 1),
              _cache[28] || (_cache[28] = createElementVNode("span", null, "差额（登记 − 课程）", -1))
            ])
          ]),
          createVNode(_component_el_descriptions, {
            column: 2,
            border: "",
            size: "small",
            class: "dm-modal__desc"
          }, {
            default: withCtx(() => [
              createVNode(_component_el_descriptions_item, { label: "档案编号" }, {
                default: withCtx(() => [
                  createTextVNode(toDisplayString(ctx.archiveNo || '—'), 1)
                ]),
                _: 1
              }),
              createVNode(_component_el_descriptions_item, { label: "档案状态" }, {
                default: withCtx(() => [
                  createTextVNode(toDisplayString(ctx.archiveStatus || '—'), 1)
                ]),
                _: 1
              }),
              createVNode(_component_el_descriptions_item, { label: "学时标准" }, {
                default: withCtx(() => [
                  createTextVNode(toDisplayString(ctx.standardHours === null || ctx.standardHours === undefined ? '学时标准未配置' : hours(ctx.standardHours)), 1)
                ]),
                _: 1
              }),
              createVNode(_component_el_descriptions_item, { label: "达标差额" }, {
                default: withCtx(() => [
                  createTextVNode(toDisplayString(ctx.gapHours === null || ctx.gapHours === undefined ? '不适用' : hours(ctx.gapHours)), 1)
                ]),
                _: 1
              })
            ]),
            _: 1
          }),
          _cache[29] || (_cache[29] = createElementVNode("p", { class: "dm-modal__title" }, "差距最大 3 门课程", -1)),
          createVNode(_component_el_table, {
            data: gapRows.value,
            size: "small",
            border: "",
            "empty-text": "该年度课程学时均已达标"
          }, {
            default: withCtx(() => [
              createVNode(_component_el_table_column, {
                prop: "courseName",
                label: "课程",
                "min-width": "220",
                "show-overflow-tooltip": ""
              }),
              createVNode(_component_el_table_column, {
                prop: "gap",
                label: "学时缺口",
                width: "100",
                align: "right"
              })
            ]),
            _: 1
          }, 8, ["data"]),
          _cache[30] || (_cache[30] = createElementVNode("p", { class: "dm-modal__note" }, " 差额＝档案登记学时 − 该年度全部课程有效学时之和；课程侧学时按各章完成记录的 valid_hours 汇总，口径不一致时以本表为准，页面不写库。 ", -1))
        ])
      ]),
      _: 1
    }, 8, ["modelValue"]),
    createVNode(_component_el_dialog, {
      modelValue: checkDialog.visible,
      "onUpdate:modelValue": _cache[5] || (_cache[5] = $event => ((checkDialog.visible) = $event)),
      title: "校验记录说明",
      width: "560px",
      "append-to-body": "",
      "destroy-on-close": ""
    }, {
      footer: withCtx(() => [
        createElementVNode("button", {
          type: "button",
          class: "dm-ghost",
          onClick: _cache[4] || (_cache[4] = $event => (checkDialog.visible = false))
        }, "关闭")
      ]),
      default: withCtx(() => [
        (checkDialog.row)
          ? (openBlock(), createElementBlock("div", _hoisted_85, [
              createVNode(_component_el_descriptions, {
                column: 1,
                border: "",
                size: "small"
              }, {
                default: withCtx(() => [
                  createVNode(_component_el_descriptions_item, { label: "校验编号" }, {
                    default: withCtx(() => [
                      createTextVNode(toDisplayString(checkDialog.row.checkNo), 1)
                    ]),
                    _: 1
                  }),
                  createVNode(_component_el_descriptions_item, { label: "校验方式" }, {
                    default: withCtx(() => [
                      createTextVNode(toDisplayString(checkDialog.row.checkType), 1)
                    ]),
                    _: 1
                  }),
                  createVNode(_component_el_descriptions_item, { label: "校验结果" }, {
                    default: withCtx(() => [
                      createTextVNode(toDisplayString(checkDialog.row.checkResult), 1)
                    ]),
                    _: 1
                  }),
                  createVNode(_component_el_descriptions_item, { label: "响应时长" }, {
                    default: withCtx(() => [
                      createTextVNode(toDisplayString(num(checkDialog.row.responseSeconds)) + " 秒", 1)
                    ]),
                    _: 1
                  }),
                  createVNode(_component_el_descriptions_item, { label: "超时未响应" }, {
                    default: withCtx(() => [
                      createTextVNode(toDisplayString(num(checkDialog.row.timeoutSeconds)) + " 秒", 1)
                    ]),
                    _: 1
                  }),
                  createVNode(_component_el_descriptions_item, { label: "连续失败次数" }, {
                    default: withCtx(() => [
                      createTextVNode(toDisplayString(num(checkDialog.row.failCount)) + " 次", 1)
                    ]),
                    _: 1
                  }),
                  createVNode(_component_el_descriptions_item, { label: "是否计入有效学时" }, {
                    default: withCtx(() => [
                      createTextVNode(toDisplayString(num(checkDialog.row.countHoursFlag) === 1 ? '计入' : '不计入'), 1)
                    ]),
                    _: 1
                  }),
                  createVNode(_component_el_descriptions_item, { label: "学习记录" }, {
                    default: withCtx(() => [
                      createTextVNode(toDisplayString(checkDialog.row.recordNo), 1)
                    ]),
                    _: 1
                  }),
                  createVNode(_component_el_descriptions_item, { label: "处置说明" }, {
                    default: withCtx(() => [
                      createTextVNode(toDisplayString(checkDialog.row.handleNote || '—'), 1)
                    ]),
                    _: 1
                  })
                ]),
                _: 1
              }),
              _cache[31] || (_cache[31] = createElementVNode("p", { class: "dm-modal__note" }, "校验结果与是否计入学时由学习中心写定，本页只读展示，不改写记录。", -1))
            ]))
          : createCommentVNode("", true)
      ]),
      _: 1
    }, 8, ["modelValue"])
  ]))
}
}

};
const Page = /*#__PURE__*/_export_sfc(_sfc_main, [['__scopeId',"data-v-8aef2418"]]);

export { Page, Page as default };
