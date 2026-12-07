const { computed, reactive, ref, watch, onMounted, onBeforeUnmount, resolveComponent, openBlock, createElementBlock, createElementVNode, toDisplayString, createVNode, withCtx, unref, createBlock, createTextVNode, createCommentVNode, Fragment, renderList, normalizeClass, withKeys, withModifiers, normalizeStyle, nextTick  } = window.__HC_VUE__ || {};
const { useRoute, useRouter  } = window.__HC_VUE_ROUTER__ || {};

const _export_sfc = (sfc, props) => {
  const target = sfc.__vccOpts || sfc;
  for (const [key, val] of props) {
    target[key] = val;
  }
  return target;
};

const _hoisted_1 = {
  class: "wk-page",
  "data-page-archetype": "A3"
};
const _hoisted_2 = { class: "wk-head" };
const _hoisted_3 = { class: "wk-head__kpis" };
const _hoisted_4 = { class: "wk-kpi wk-kpi--total" };
const _hoisted_5 = { class: "wk-kpi__value" };
const _hoisted_6 = { class: "wk-kpi wk-kpi--learning" };
const _hoisted_7 = { class: "wk-kpi__value" };
const _hoisted_8 = { class: "wk-kpi wk-kpi--interrupt" };
const _hoisted_9 = { class: "wk-kpi__value" };
const _hoisted_10 = { class: "wk-kpi wk-kpi--finished" };
const _hoisted_11 = { class: "wk-kpi__value" };
const _hoisted_12 = { class: "wk-head__ops" };
const _hoisted_13 = { class: "wk-head__stamp" };
const _hoisted_14 = { class: "wk-alert__text" };
const _hoisted_15 = { class: "wk-alert__text" };
const _hoisted_16 = { class: "wk-body" };
const _hoisted_17 = { class: "wk-col wk-col--cards" };
const _hoisted_18 = { class: "wk-col__head" };
const _hoisted_19 = { class: "wk-filter" };
const _hoisted_20 = { class: "wk-groups" };
const _hoisted_21 = ["aria-pressed", "onClick"];
const _hoisted_22 = ["aria-pressed"];
const _hoisted_23 = { class: "wk-hit" };
const _hoisted_24 = { key: 0 };
const _hoisted_25 = {
  key: 0,
  class: "wk-skeleton",
  "aria-label": "课程加载中"
};
const _hoisted_26 = {
  key: 1,
  class: "wk-state wk-state--error"
};
const _hoisted_27 = { class: "wk-state__sub" };
const _hoisted_28 = {
  key: 2,
  class: "wk-state"
};
const _hoisted_29 = { class: "wk-state__main" };
const _hoisted_30 = { class: "wk-state__sub" };
const _hoisted_31 = ["aria-selected", "title", "onClick", "onKeydown"];
const _hoisted_32 = { class: "wk-card__top" };
const _hoisted_33 = ["title"];
const _hoisted_34 = { class: "wk-card__meta" };
const _hoisted_35 = { class: "wk-tag wk-tag--plain" };
const _hoisted_36 = { class: "wk-card__bar" };
const _hoisted_37 = { class: "wk-card__foot" };
const _hoisted_38 = { class: "wk-card__pct" };
const _hoisted_39 = { class: "wk-card__time" };
const _hoisted_40 = ["onClick"];
const _hoisted_41 = {
  key: 1,
  type: "button",
  class: "wk-card__eval is-done",
  disabled: "",
  title: "已提交过评价"
};
const _hoisted_42 = ["title"];
const _hoisted_43 = { class: "wk-col__foot" };
const _hoisted_44 = { class: "wk-col wk-col--detail" };
const _hoisted_45 = { class: "wk-col__head wk-course" };
const _hoisted_46 = {
  key: 0,
  class: "wk-course__main"
};
const _hoisted_47 = { class: "wk-course__title" };
const _hoisted_48 = { class: "wk-course__meta" };
const _hoisted_49 = { class: "wk-tag wk-tag--plain" };
const _hoisted_50 = { class: "wk-tag wk-tag--status" };
const _hoisted_51 = { class: "wk-course__fact" };
const _hoisted_52 = { class: "wk-course__fact" };
const _hoisted_53 = { class: "wk-course__fact" };
const _hoisted_54 = {
  key: 0,
  class: "wk-course__warn"
};
const _hoisted_55 = {
  key: 1,
  class: "wk-course__main"
};
const _hoisted_56 = { class: "wk-course__ops" };
const _hoisted_57 = { class: "wk-col__body wk-chapters" };
const _hoisted_58 = {
  key: 0,
  class: "wk-skeleton",
  "aria-label": "章节加载中"
};
const _hoisted_59 = {
  key: 1,
  class: "wk-state wk-state--error"
};
const _hoisted_60 = { class: "wk-state__sub" };
const _hoisted_61 = {
  key: 2,
  class: "wk-state"
};
const _hoisted_62 = {
  key: 3,
  class: "wk-table"
};
const _hoisted_63 = ["onClick"];
const _hoisted_64 = { class: "wk-td--no" };
const _hoisted_65 = ["title"];
const _hoisted_66 = ["onClick"];
const _hoisted_67 = ["title"];
const _hoisted_68 = { class: "wk-td--progress" };
const _hoisted_69 = { class: "wk-progress-wrap" };
const _hoisted_70 = { class: "wk-progress" };
const _hoisted_71 = { class: "wk-td--state" };
const _hoisted_72 = { class: "wk-td__sub" };
const _hoisted_73 = { class: "wk-td--time" };
const _hoisted_74 = { class: "wk-td--act" };
const _hoisted_75 = ["disabled", "title", "onClick"];
const _hoisted_76 = { class: "wk-dialog__foot" };
const TABLE = 'lc_xuexijilu_aqsctrain';
const CHAPTER_TABLE = 'lc_kechengzhangjie_aqsctrain';
const COURSE_TABLE = 'lc_kecheng_aqsctrain';
const EVAL_TABLE = 'lc_kechengpingjia_aqsctrain';
const LEARN_PAGE = 'kczj-xx';
const OVERVIEW_PAGE = 'kcxz-gk';
const PAGE_SIZE = 10;


const _sfc_main = {
  __name: 'Page',
  props: {
  id: { type: [String, Number], default: null },
  mode: { type: String, default: 'view' }
},
  setup(__props) {

const ElMessage = new Proxy(function(){}, { apply(_t,_this,args){ const fn=(window.ElementPlus||{})["ElMessage"]; if(typeof fn==='function') return fn(...args); console.error('[lowcode] window.ElementPlus.ElMessage 未注入'); }, get(_t,prop){ const api=(window.ElementPlus||{})["ElMessage"]; const v=api&&api[prop]; return typeof v==='function'?v.bind(api):v; } });
const request = (window.__HC_REQUEST__ || function(){ return Promise.reject(new Error("request not injected")); });
const { Refresh,
  Search,
  Reading,
  Document,
  Warning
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




const SERVICE = {
  summary: '/api/lc/data-service/xxzx_my_course_summary',
  cards: '/api/lc/data-service/xxzx_my_course_cards',
  chapters: '/api/lc/data-service/xxzx_my_course_chapters'
};

const GROUPS = [
  { key: 'learning', label: '学习中', countKey: 'learning_num', tag: 'learning' },
  { key: 'interrupted', label: '已中断', countKey: 'interrupted_num', tag: 'interrupted' },
  { key: 'finished', label: '已完成', countKey: 'finished_num', tag: 'finished' }
];

const GROUP_LABEL = { learning: '学习中', interrupted: '已中断', finished: '已完成' };

const route = useRoute();
const router = useRouter();
const appKey = computed(() => {
  const hit = (route.path || '').match(/\/app\/([^/]+)\//);
  if (hit) return hit[1]
  return window.__HC_APP_ID__ || ''
});

const identity = reactive({ userId: '', userName: '', ready: false, error: '' });
const summary = reactive({
  total_courses: 0,
  learning_num: 0,
  interrupted_num: 0,
  finished_num: 0,
  missing_courses: 0,
  last_study_time: ''
});

const cards = ref([]);
const loadingCards = ref(false);
const cardsError = ref('');
const loadingSummary = ref(false);
const summaryError = ref('');
const refreshing = ref(false);
const pageError = ref('');
const stamp = ref('');

const keyword = ref('');
const categoryFilter = ref('');
const groupFilter = ref('');
const missingOnly = ref(false);
const page = ref(1);
const selectedCardId = ref('');
const cardListRef = ref(null);

const chapters = ref([]);
const loadingChapters = ref(false);
const chaptersError = ref('');
const chapterSeq = ref(0);
const highlightChapterId = ref('');

const resume = reactive({
  visible: false,
  checking: false,
  ready: false,
  path: '',
  target: '',
  tip: '',
  recordId: '',
  chapterName: '',
  position: '',
  progress: 0
});

const evalForm = reactive({
  visible: false,
  path: '',
  preset: {},
  courseId: '',
  courseName: '',
  courseType: ''
});

const courseForm = reactive({ visible: false, path: '', id: '' });
const chapterForm = reactive({ visible: false, path: '', id: '' });
const detail = reactive({
  visible: false,
  checking: false,
  ready: false,
  path: '',
  target: '',
  tip: '',
  courseId: '',
  courseName: ''
});

let keywordTimer = null;

const filteredCards = computed(() => {
  const kw = String(keyword.value || '').trim().toLowerCase();
  return cards.value.filter((item) => {
    if (groupFilter.value && item.group_key !== groupFilter.value) return false
    if (categoryFilter.value && String(item.course_type_id) !== String(categoryFilter.value)) return false
    if (missingOnly.value && item.course_id) return false
    if (kw && String(item.course_name || '').toLowerCase().indexOf(kw) < 0) return false
    return true
  })
});

const pagedCards = computed(() => {
  const start = (page.value - 1) * PAGE_SIZE;
  return filteredCards.value.slice(start, start + PAGE_SIZE)
});

const missingCount = computed(() => cards.value.filter((item) => !item.course_id).length);

const categoryOptions = computed(() => {
  const map = {};
  cards.value.forEach((item) => {
    const id = String(item.course_type_id || '');
    if (!id) return
    if (!map[id]) map[id] = { course_type_id: id, course_type_name: item.course_type_name || '未分类', count: 0 };
    map[id].count += 1;
  });
  return Object.keys(map).map((key) => map[key])
});

const selectedCard = computed(() => {
  return cards.value.filter((item) => String(item.card_id) === String(selectedCardId.value))[0] || null
});

const stampText = computed(() => stamp.value || '—');

function num(value) {
  const n = Number(value);
  return Number.isFinite(n) ? n : 0
}

function hours(value) {
  const n = Number(value);
  if (!Number.isFinite(n)) return '0.0'
  return n.toFixed(1)
}

function barWidth(value) {
  const n = Math.max(0, Math.min(100, num(value)));
  return n + '%'
}

function groupLabel(key) {
  return GROUP_LABEL[key] || '学习中'
}

function rowStateText(row) {
  if (row.chapter_status !== '已发布') return row.chapter_status === '草稿' ? '草稿·不可学' : '已停用·不可学'
  if (row.finish_flag === '1') return '已完成'
  if (row.interrupt_flag === '1') return '已中断'
  if (num(row.study_progress) > 0) return '学习中'
  return '未开始'
}

function rowTone(row) {
  if (row.chapter_status !== '已发布') return 'wk-tag--muted'
  if (row.finish_flag === '1') return 'wk-tag--finished'
  if (row.interrupt_flag === '1') return 'wk-tag--interrupted'
  if (num(row.study_progress) > 0) return 'wk-tag--learning'
  return 'wk-tag--muted'
}

function canResume(row) {
  return !!selectedCard.value && !!selectedCard.value.course_id && row.chapter_status === '已发布' && !!row.record_id
}

function resumeTip(row) {
  if (!selectedCard.value || !selectedCard.value.course_id) return '课程关系缺失，补齐后可续学'
  if (row.chapter_status !== '已发布') return '章节' + (row.chapter_status || '未发布') + '，不可续学'
  if (!row.record_id) return '本章还没有学习记录'
  return '从上次断点「' + (row.last_position || '章首') + '」继续'
}

function canEval(card) {
  return !!card.course_id && card.group_key === 'finished' && num(card.eval_count) === 0
}

function evalTip(card) {
  if (!card.course_id) return '课程关系缺失，无法提交评价'
  if (card.group_key !== 'finished') return '学完才能评价'
  if (num(card.eval_count) > 0) return '已提交过评价'
  return '去评价'
}

function callService(url, body) {
  return request({ url, method: 'post', data: body || {} }).then((res) => {
    if (res && res.code !== undefined && Number(res.code) !== 200) {
      throw new Error(res.msg || '服务返回异常')
    }
    return res && res.data !== undefined ? res.data : res
  })
}

function pickRows(payload) {
  if (Array.isArray(payload)) return payload
  if (payload && Array.isArray(payload.rows)) return payload.rows
  return []
}

function readIdentity() {
  return request({ url: '/getInfo', method: 'get' })
    .then((res) => {
      const body = res && res.data && res.data.user ? res.data : res;
      const user = (body && body.user) || {};
      identity.userId = user.id || user.userId || '';
      identity.userName = user.nickName || user.userName || '';
      if (!identity.userId) {
        identity.ready = false;
        identity.error = '无法识别登录用户（userId 为空），本页不展示任何课程数据，请重新登录或联系管理员';
        return false
      }
      identity.ready = true;
      identity.error = '';
      return true
    })
    .catch((err) => {
      identity.ready = false;
      identity.error = (err && err.message) || '登录信息读取失败';
      return false
    })
}

function boot() {
  pageError.value = '';
  return readIdentity().then((ready) => {
    if (!ready) return false
    return loadSummary().then(() => loadCards())
  })
}

function loadSummary() {
  if (!identity.ready) return Promise.resolve(false)
  loadingSummary.value = true;
  summaryError.value = '';
  return callService(SERVICE.summary, { userId: identity.userId })
    .then((payload) => {
      const row = Array.isArray(payload) ? payload[0] : payload;
      if (!row) {
        summaryError.value = '汇总口径没取到';
        return false
      }
      summary.total_courses = num(row.total_courses);
      summary.learning_num = num(row.learning_num);
      summary.interrupted_num = num(row.interrupted_num);
      summary.finished_num = num(row.finished_num);
      summary.missing_courses = num(row.missing_courses);
      summary.last_study_time = row.last_study_time || '';
      stamp.value = summary.last_study_time || nowText();
      return true
    })
    .catch((err) => {
      summaryError.value = (err && err.message) || '汇总读取失败';
      pageError.value = summaryError.value;
      return false
    })
    .finally(() => {
      loadingSummary.value = false;
    })
}

function loadCards() {
  if (!identity.ready) return Promise.resolve(false)
  loadingCards.value = true;
  cardsError.value = '';
  pageError.value = '';
  return callService(SERVICE.cards, { userId: identity.userId })
    .then((payload) => {
      cards.value = pickRows(payload);
      const maxPage = Math.max(1, Math.ceil(filteredCards.value.length / PAGE_SIZE));
      if (page.value > maxPage) page.value = maxPage;
      ensureSelection();
      return true
    })
    .catch((err) => {
      cardsError.value = (err && err.message) || '课程卡读取失败';
      pageError.value = cardsError.value;
      return false
    })
    .finally(() => {
      loadingCards.value = false;
    })
}

function ensureSelection() {
  const list = filteredCards.value;
  const exists = list.some((item) => String(item.card_id) === String(selectedCardId.value));
  if (!exists) {
    selectedCardId.value = list.length ? String(list[0].card_id) : '';
    if (list.length) {
      loadChapters(list[0].course_id);
    } else {
      chapters.value = [];
      highlightChapterId.value = '';
    }
  }
}

function selectCard(card) {
  if (!card) return
  if (String(card.card_id) === String(selectedCardId.value)) return
  selectedCardId.value = String(card.card_id);
  chapters.value = [];
  highlightChapterId.value = '';
  loadChapters(card.course_id);
  nextTick(() => scrollActiveCard());
}

function scrollActiveCard() {
  const root = cardListRef.value;
  if (!root) return
  const active = root.querySelector('.wk-card.is-active');
  if (active && active.scrollIntoView) active.scrollIntoView({ block: 'nearest' });
}

function moveCard(step) {
  const list = filteredCards.value;
  if (!list.length) return
  let index = list.findIndex((item) => String(item.card_id) === String(selectedCardId.value));
  if (index < 0) index = 0;
  const next = Math.max(0, Math.min(list.length - 1, index + step));
  selectCard(list[next]);
}

function loadChapters(courseId) {
  const seq = chapterSeq.value + 1;
  chapterSeq.value = seq;
  chaptersError.value = '';
  if (!courseId) {
    chapters.value = [];
    highlightChapterId.value = '';
    return Promise.resolve(false)
  }
  loadingChapters.value = true;
  return callService(SERVICE.chapters, { userId: identity.userId, courseId })
    .then((payload) => {
      if (seq !== chapterSeq.value) return false
      const rows = pickRows(payload);
      chapters.value = rows;
      highlightChapterId.value = pickResumeChapter(rows);
      return true
    })
    .catch((err) => {
      if (seq !== chapterSeq.value) return false
      chaptersError.value = (err && err.message) || '章节读取失败';
      return false
    })
    .finally(() => {
      if (seq === chapterSeq.value) loadingChapters.value = false;
    })
}

function pickResumeChapter(rows) {
  if (!rows || !rows.length) return ''
  const pool = rows.filter((row) => row.finish_flag !== '1' && row.chapter_status === '已发布');
  const list = pool.length ? pool : rows;
  let pick = list[0];
  list.forEach((row) => {
    const t = row.last_time || '';
    if (t && (!pick.last_time || t > pick.last_time)) pick = row;
  });
  return pick ? String(pick.chapter_id) : ''
}

function reloadChapters() {
  if (!selectedCard.value) return
  loadChapters(selectedCard.value.course_id);
}

function onPage(value) {
  page.value = value;
  nextTick(() => scrollActiveCard());
}

function toggleGroup(key) {
  groupFilter.value = groupFilter.value === key ? '' : key;
  page.value = 1;
  ensureSelection();
}

function toggleMissing() {
  missingOnly.value = !missingOnly.value;
  page.value = 1;
  ensureSelection();
}

function clearFilters() {
  keyword.value = '';
  categoryFilter.value = '';
  groupFilter.value = '';
  missingOnly.value = false;
  page.value = 1;
  ensureSelection();
}

watch(keyword, () => {
  if (keywordTimer) clearTimeout(keywordTimer);
  keywordTimer = setTimeout(() => {
    page.value = 1;
    ensureSelection();
  }, 200);
});

function refreshAll() {
  refreshing.value = true;
  pageError.value = '';
  return loadSummary()
    .then(() => loadCards())
    .then(() => {
      if (selectedCard.value) reloadChapters();
    })
    .finally(() => {
      refreshing.value = false;
    })
}

function openResume(row) {
  if (!canResume(row)) return
  resume.chapterName = row.chapter_name || '';
  resume.position = row.last_position || '章首';
  resume.progress = num(row.study_progress);
  resume.recordId = row.record_id;
  resume.target = '/app/' + appKey.value + '/dynamic/' + TABLE + '/' + LEARN_PAGE;
  resume.path = resume.target;
  resume.tip = '章节学习页 ' + LEARN_PAGE + ' 尚未发布（属学习中心），已记录续学目标与断点参数；该页上线后此处直接内嵌打开，不新窗口。';
  resume.ready = false;
  resume.checking = true;
  resume.visible = true;
  probeLearnPage();
}

function probeLearnPage() {
  const routePath = '/dynamic/' + TABLE + '/' + LEARN_PAGE;
  return request({ url: '/api/lowcode/page/registry', method: 'get', params: { route: routePath } })
    .then((res) => {
      const ok = res && Number(res.code) === 200 && res.data && (res.data.remoteUrl || res.data.currentVersion);
      resume.ready = !!ok;
      return resume.ready
    })
    .catch(() => {
      resume.ready = false;
      return false
    })
    .finally(() => {
      resume.checking = false;
    })
}

function onResumeClosed() {
  if (!resume.ready) return
  loadCards();
  loadSummary();
  reloadChapters();
}

function openEval(card) {
  if (!canEval(card)) return
  evalForm.courseId = card.course_id;
  evalForm.courseName = card.course_name;
  evalForm.courseType = card.course_type_name;
  evalForm.path = '/app/' + appKey.value + '/dynamic/' + EVAL_TABLE + '/form';
  evalForm.preset = { course_ref: card.course_id };
  evalForm.visible = true;
}

function onEvalSaved() {
  evalForm.visible = false;
  ElMessage.success('评价已提交，本页已刷新评价状态');
  loadCards();
  loadSummary();
}

function onEvalClosed() {
  evalForm.preset = {};
}

function openCourse(card) {
  if (!card || !card.course_id) return
  courseForm.path = '/app/' + appKey.value + '/dynamic/' + COURSE_TABLE + '/form';
  courseForm.id = card.course_id;
  courseForm.visible = true;
}

function onCourseSaved() {
  courseForm.visible = false;
  loadCards();
}

function openChapter(row) {
  if (!row || !row.chapter_id) return
  chapterForm.path = '/app/' + appKey.value + '/dynamic/' + CHAPTER_TABLE + '/form';
  chapterForm.id = row.chapter_id;
  chapterForm.visible = true;
}

function onChapterSaved() {
  chapterForm.visible = false;
}

function openDetail(card) {
  if (!card) return
  detail.courseId = card.course_id || '';
  detail.courseName = card.course_name;
  const base = '/app/' + appKey.value + '/dynamic/' + TABLE + '/' + OVERVIEW_PAGE;
  detail.target = card.course_id ? base + '?courseId=' + encodeURIComponent(card.course_id) : base;
  detail.path = base;
  detail.tip = '课程学习概况页 ' + OVERVIEW_PAGE + ' 尚未发布（属学习中心），已记录目标课程；该页上线后此处直接内嵌打开。';
  detail.ready = false;
  detail.checking = true;
  const show = () => {
    detail.visible = true;
    probeDetail();
  };
  if (card.course_id) {
    const nextQuery = Object.assign({}, route.query, { courseId: String(card.course_id) });
    router.replace({ path: route.path, query: nextQuery }).then(show).catch(show);
  } else {
    show();
  }
}

function probeDetail() {
  const routePath = '/dynamic/' + TABLE + '/' + OVERVIEW_PAGE;
  return request({ url: '/api/lowcode/page/registry', method: 'get', params: { route: routePath } })
    .then((res) => {
      const ok = res && Number(res.code) === 200 && res.data && (res.data.remoteUrl || res.data.currentVersion);
      detail.ready = !!ok;
    })
    .catch(() => {
      detail.ready = false;
    })
    .finally(() => {
      detail.checking = false;
    })
}

function onDetailClosed() {
  const nextQuery = Object.assign({}, route.query);
  delete nextQuery.courseId;
  router.replace({ path: route.path, query: nextQuery }).catch(() => {});
}

function nowText() {
  const d = new Date();
  const pad = (n) => (n < 10 ? '0' + n : String(n));
  return d.getFullYear() + '-' + pad(d.getMonth() + 1) + '-' + pad(d.getDate()) + ' ' + pad(d.getHours()) + ':' + pad(d.getMinutes())
}

function onKeydownGlobal(event) {
  if (event.key !== 'Escape') return
  if (resume.visible) resume.visible = false;
}

onMounted(() => {
  boot();
  window.addEventListener('keydown', onKeydownGlobal);
});

onBeforeUnmount(() => {
  window.removeEventListener('keydown', onKeydownGlobal);
  if (keywordTimer) clearTimeout(keywordTimer);
});

return (_ctx, _cache) => {
  const _component_el_icon = resolveComponent("el-icon");
  const _component_el_button = resolveComponent("el-button");
  const _component_el_alert = resolveComponent("el-alert");
  const _component_el_input = resolveComponent("el-input");
  const _component_el_option = resolveComponent("el-option");
  const _component_el_select = resolveComponent("el-select");
  const _component_el_pagination = resolveComponent("el-pagination");
  const _component_el_descriptions_item = resolveComponent("el-descriptions-item");
  const _component_el_descriptions = resolveComponent("el-descriptions");
  const _component_dynamic_renderer = resolveComponent("dynamic-renderer");
  const _component_el_dialog = resolveComponent("el-dialog");

  return (openBlock(), createElementBlock("div", _hoisted_1, [
    createElementVNode("header", _hoisted_2, [
      _cache[26] || (_cache[26] = createElementVNode("div", { class: "wk-head__main" }, [
        createElementVNode("h1", { class: "wk-head__title" }, "我的课程"),
        createElementVNode("p", { class: "wk-head__sub" }, "按课程维度看本人已上架课程：左栏挑课程，右栏看章节与进度，行内「续学」直达断点")
      ], -1)),
      createElementVNode("div", _hoisted_3, [
        createElementVNode("div", _hoisted_4, [
          _cache[17] || (_cache[17] = createElementVNode("span", { class: "wk-kpi__label" }, "我的课程", -1)),
          createElementVNode("b", _hoisted_5, toDisplayString(num(summary.total_courses)), 1),
          _cache[18] || (_cache[18] = createElementVNode("span", { class: "wk-kpi__foot" }, "已上架且本人有记录", -1))
        ]),
        createElementVNode("div", _hoisted_6, [
          _cache[19] || (_cache[19] = createElementVNode("span", { class: "wk-kpi__label" }, "学习中", -1)),
          createElementVNode("b", _hoisted_7, toDisplayString(num(summary.learning_num)), 1),
          _cache[20] || (_cache[20] = createElementVNode("span", { class: "wk-kpi__foot" }, "还有章节没学完", -1))
        ]),
        createElementVNode("div", _hoisted_8, [
          _cache[21] || (_cache[21] = createElementVNode("span", { class: "wk-kpi__label" }, "已中断", -1)),
          createElementVNode("b", _hoisted_9, toDisplayString(num(summary.interrupted_num)), 1),
          _cache[22] || (_cache[22] = createElementVNode("span", { class: "wk-kpi__foot" }, "有校验中断章节", -1))
        ]),
        createElementVNode("div", _hoisted_10, [
          _cache[23] || (_cache[23] = createElementVNode("span", { class: "wk-kpi__label" }, "已完成", -1)),
          createElementVNode("b", _hoisted_11, toDisplayString(num(summary.finished_num)), 1),
          _cache[24] || (_cache[24] = createElementVNode("span", { class: "wk-kpi__foot" }, "全部章节已学完", -1))
        ])
      ]),
      createElementVNode("div", _hoisted_12, [
        createElementVNode("span", _hoisted_13, "数据截至 " + toDisplayString(stampText.value), 1),
        createVNode(_component_el_button, {
          class: "wk-refresh",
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
            _cache[25] || (_cache[25] = createElementVNode("span", null, "刷新", -1))
          ]),
          _: 1
        }, 8, ["loading"])
      ])
    ]),
    (identity.error)
      ? (openBlock(), createBlock(_component_el_alert, {
          key: 0,
          class: "wk-alert",
          type: "warning",
          closable: false,
          "show-icon": ""
        }, {
          title: withCtx(() => [
            createElementVNode("span", _hoisted_14, toDisplayString(identity.error), 1),
            createVNode(_component_el_button, {
              link: "",
              type: "primary",
              onClick: boot
            }, {
              default: withCtx(() => [...(_cache[27] || (_cache[27] = [
                createTextVNode("重新识别", -1)
              ]))]),
              _: 1
            })
          ]),
          _: 1
        }))
      : createCommentVNode("", true),
    (pageError.value)
      ? (openBlock(), createBlock(_component_el_alert, {
          key: 1,
          class: "wk-alert",
          type: "error",
          closable: false,
          "show-icon": ""
        }, {
          title: withCtx(() => [
            createElementVNode("span", _hoisted_15, "课程数据加载失败：" + toDisplayString(pageError.value), 1),
            createVNode(_component_el_button, {
              link: "",
              type: "primary",
              onClick: refreshAll
            }, {
              default: withCtx(() => [...(_cache[28] || (_cache[28] = [
                createTextVNode("重试", -1)
              ]))]),
              _: 1
            })
          ]),
          _: 1
        }))
      : createCommentVNode("", true),
    createElementVNode("div", _hoisted_16, [
      createElementVNode("aside", _hoisted_17, [
        createElementVNode("div", _hoisted_18, [
          createElementVNode("div", _hoisted_19, [
            createVNode(_component_el_input, {
              modelValue: keyword.value,
              "onUpdate:modelValue": _cache[0] || (_cache[0] = $event => ((keyword).value = $event)),
              class: "wk-filter__kw",
              size: "small",
              clearable: "",
              placeholder: "搜索课程名",
              "prefix-icon": unref(Search)
            }, null, 8, ["modelValue", "prefix-icon"]),
            createVNode(_component_el_select, {
              modelValue: categoryFilter.value,
              "onUpdate:modelValue": _cache[1] || (_cache[1] = $event => ((categoryFilter).value = $event)),
              class: "wk-filter__cat",
              size: "small",
              clearable: "",
              placeholder: "全部类别"
            }, {
              default: withCtx(() => [
                (openBlock(true), createElementBlock(Fragment, null, renderList(categoryOptions.value, (item) => {
                  return (openBlock(), createBlock(_component_el_option, {
                    key: item.course_type_id,
                    value: item.course_type_id,
                    label: item.course_type_name + '（' + item.count + '）'
                  }, null, 8, ["value", "label"]))
                }), 128))
              ]),
              _: 1
            }, 8, ["modelValue"])
          ]),
          createElementVNode("div", _hoisted_20, [
            (openBlock(), createElementBlock(Fragment, null, renderList(GROUPS, (item) => {
              return createElementVNode("button", {
                key: item.key,
                type: "button",
                class: normalizeClass(["wk-chip", { 'is-active': groupFilter.value === item.key, 'is-zero': !num(summary[item.countKey]) }]),
                "aria-pressed": groupFilter.value === item.key,
                onClick: $event => (toggleGroup(item.key))
              }, [
                createElementVNode("span", null, toDisplayString(item.label), 1),
                createElementVNode("b", null, toDisplayString(num(summary[item.countKey])), 1)
              ], 10, _hoisted_21)
            }), 64)),
            createElementVNode("button", {
              type: "button",
              class: normalizeClass(["wk-chip wk-chip--miss", { 'is-active': missingOnly.value }]),
              "aria-pressed": missingOnly.value,
              onClick: toggleMissing
            }, [
              _cache[29] || (_cache[29] = createElementVNode("span", null, "只看待挂", -1)),
              createElementVNode("b", null, toDisplayString(missingCount.value), 1)
            ], 10, _hoisted_22)
          ]),
          createElementVNode("p", _hoisted_23, [
            createTextVNode(" 命中 " + toDisplayString(filteredCards.value.length) + " 门 / 共 " + toDisplayString(cards.value.length) + " 门 ", 1),
            (num(summary.missing_courses) > 0)
              ? (openBlock(), createElementBlock("span", _hoisted_24, "，其中待挂课程 " + toDisplayString(num(summary.missing_courses)) + " 门", 1))
              : createCommentVNode("", true)
          ])
        ]),
        createElementVNode("div", {
          ref_key: "cardListRef",
          ref: cardListRef,
          class: "wk-col__body wk-cards",
          tabindex: "0",
          onKeydown: [
            _cache[2] || (_cache[2] = withKeys(withModifiers($event => (moveCard(1)), ["prevent"]), ["down"])),
            _cache[3] || (_cache[3] = withKeys(withModifiers($event => (moveCard(-1)), ["prevent"]), ["up"]))
          ]
        }, [
          (loadingCards.value && !cards.value.length)
            ? (openBlock(), createElementBlock("div", _hoisted_25, [
                (openBlock(), createElementBlock(Fragment, null, renderList(4, (n) => {
                  return createElementVNode("i", {
                    key: n,
                    class: "wk-skeleton__row"
                  })
                }), 64))
              ]))
            : (cardsError.value)
              ? (openBlock(), createElementBlock("div", _hoisted_26, [
                  createVNode(_component_el_icon, null, {
                    default: withCtx(() => [
                      createVNode(unref(Warning))
                    ]),
                    _: 1
                  }),
                  _cache[31] || (_cache[31] = createElementVNode("p", { class: "wk-state__main" }, "课程卡没取到", -1)),
                  createElementVNode("p", _hoisted_27, toDisplayString(cardsError.value), 1),
                  createVNode(_component_el_button, {
                    size: "small",
                    onClick: loadCards
                  }, {
                    default: withCtx(() => [...(_cache[30] || (_cache[30] = [
                      createTextVNode("重试", -1)
                    ]))]),
                    _: 1
                  })
                ]))
              : (!filteredCards.value.length)
                ? (openBlock(), createElementBlock("div", _hoisted_28, [
                    createVNode(_component_el_icon, null, {
                      default: withCtx(() => [
                        createVNode(unref(Reading))
                      ]),
                      _: 1
                    }),
                    createElementVNode("p", _hoisted_29, toDisplayString(cards.value.length ? '没有匹配的课程' : '你名下还没有已上架课程'), 1),
                    createElementVNode("p", _hoisted_30, toDisplayString(cards.value.length ? '换关键词或清空类别，恢复三组课程' : '课程上架并分配学习记录后，这里会出现课程卡'), 1),
                    (cards.value.length)
                      ? (openBlock(), createBlock(_component_el_button, {
                          key: 0,
                          size: "small",
                          onClick: clearFilters
                        }, {
                          default: withCtx(() => [...(_cache[32] || (_cache[32] = [
                            createTextVNode("清空筛选", -1)
                          ]))]),
                          _: 1
                        }))
                      : (openBlock(), createBlock(_component_el_button, {
                          key: 1,
                          size: "small",
                          onClick: refreshAll
                        }, {
                          default: withCtx(() => [...(_cache[33] || (_cache[33] = [
                            createTextVNode("刷新", -1)
                          ]))]),
                          _: 1
                        }))
                  ]))
                : (openBlock(true), createElementBlock(Fragment, { key: 3 }, renderList(pagedCards.value, (card) => {
                    return (openBlock(), createElementBlock("div", {
                      key: card.card_id,
                      class: normalizeClass(["wk-card", { 'is-active': String(card.card_id) === String(selectedCardId.value) }]),
                      role: "button",
                      tabindex: "0",
                      "aria-selected": String(card.card_id) === String(selectedCardId.value),
                      title: card.course_name,
                      onClick: $event => (selectCard(card)),
                      onKeydown: [
                        withKeys(withModifiers($event => (selectCard(card)), ["prevent"]), ["enter"]),
                        withKeys(withModifiers($event => (selectCard(card)), ["prevent"]), ["space"])
                      ]
                    }, [
                      createElementVNode("div", _hoisted_32, [
                        createElementVNode("b", {
                          class: "wk-card__name",
                          title: card.course_name
                        }, toDisplayString(card.course_name), 9, _hoisted_33)
                      ]),
                      createElementVNode("div", _hoisted_34, [
                        createElementVNode("span", _hoisted_35, toDisplayString(card.course_type_name), 1),
                        createElementVNode("span", {
                          class: normalizeClass(["wk-tag", 'wk-tag--' + card.group_key])
                        }, toDisplayString(groupLabel(card.group_key)), 3),
                        createElementVNode("span", null, toDisplayString(hours(card.chapter_hours_total)) + " 学时 / " + toDisplayString(num(card.chapter_count)) + " 章", 1)
                      ]),
                      createElementVNode("div", _hoisted_36, [
                        createElementVNode("i", {
                          style: normalizeStyle({ width: barWidth(card.avg_progress) })
                        }, null, 4)
                      ]),
                      createElementVNode("div", _hoisted_37, [
                        createElementVNode("span", _hoisted_38, toDisplayString(num(card.avg_progress)) + "%", 1),
                        createElementVNode("span", _hoisted_39, toDisplayString(card.last_time || '未开始'), 1),
                        (canEval(card))
                          ? (openBlock(), createElementBlock("button", {
                              key: 0,
                              type: "button",
                              class: "wk-card__eval",
                              onClick: withModifiers($event => (openEval(card)), ["stop"])
                            }, " 去评价 ", 8, _hoisted_40))
                          : (num(card.eval_count) > 0)
                            ? (openBlock(), createElementBlock("button", _hoisted_41, " 已评价 "))
                            : (openBlock(), createElementBlock("button", {
                                key: 2,
                                type: "button",
                                class: "wk-card__eval",
                                disabled: "",
                                title: evalTip(card)
                              }, " 去评价 ", 8, _hoisted_42))
                      ])
                    ], 42, _hoisted_31))
                  }), 128))
        ], 544),
        createElementVNode("div", _hoisted_43, [
          createVNode(_component_el_pagination, {
            background: "",
            small: "",
            layout: "total, prev, pager, next",
            total: filteredCards.value.length,
            "page-size": PAGE_SIZE,
            "current-page": page.value,
            onCurrentChange: onPage
          }, null, 8, ["total", "current-page"])
        ])
      ]),
      createElementVNode("section", _hoisted_44, [
        createElementVNode("div", _hoisted_45, [
          (selectedCard.value)
            ? (openBlock(), createElementBlock("div", _hoisted_46, [
                createElementVNode("h2", _hoisted_47, [
                  createElementVNode("a", {
                    class: "wk-link",
                    href: "javascript:void(0)",
                    onClick: _cache[4] || (_cache[4] = withModifiers($event => (openCourse(selectedCard.value)), ["prevent"]))
                  }, toDisplayString(selectedCard.value.course_name), 1)
                ]),
                createElementVNode("div", _hoisted_48, [
                  createElementVNode("span", _hoisted_49, toDisplayString(selectedCard.value.course_type_name), 1),
                  createElementVNode("span", _hoisted_50, toDisplayString(selectedCard.value.course_status), 1),
                  createElementVNode("span", _hoisted_51, toDisplayString(hours(selectedCard.value.chapter_hours_total)) + " 学时 / " + toDisplayString(num(selectedCard.value.chapter_count)) + " 章", 1),
                  createElementVNode("span", _hoisted_52, "已完成 " + toDisplayString(num(selectedCard.value.finished_chapters)) + "/" + toDisplayString(num(selectedCard.value.chapter_count)), 1),
                  createElementVNode("span", _hoisted_53, "本人进度 " + toDisplayString(num(selectedCard.value.avg_progress)) + "%", 1)
                ]),
                (!selectedCard.value.course_id)
                  ? (openBlock(), createElementBlock("p", _hoisted_54, " 该课程关系缺失（待挂课程），补齐「章节→课程」关系后才能续学与评价 "))
                  : createCommentVNode("", true)
              ]))
            : (openBlock(), createElementBlock("div", _hoisted_55, [...(_cache[34] || (_cache[34] = [
                createElementVNode("h2", { class: "wk-course__title" }, "尚未选中课程", -1),
                createElementVNode("p", { class: "wk-course__warn" }, "从左侧选一门课程，这里显示它的章节清单与本人进度", -1)
              ]))])),
          createElementVNode("div", _hoisted_56, [
            createVNode(_component_el_button, {
              size: "small",
              text: "",
              disabled: !selectedCard.value,
              onClick: _cache[5] || (_cache[5] = $event => (openDetail(selectedCard.value)))
            }, {
              default: withCtx(() => [...(_cache[35] || (_cache[35] = [
                createTextVNode("学习详情", -1)
              ]))]),
              _: 1
            }, 8, ["disabled"]),
            createVNode(_component_el_button, {
              size: "small",
              loading: loadingChapters.value,
              disabled: !selectedCard.value,
              onClick: reloadChapters
            }, {
              default: withCtx(() => [...(_cache[36] || (_cache[36] = [
                createTextVNode("刷新章节", -1)
              ]))]),
              _: 1
            }, 8, ["loading", "disabled"])
          ])
        ]),
        createElementVNode("div", _hoisted_57, [
          (loadingChapters.value && !chapters.value.length)
            ? (openBlock(), createElementBlock("div", _hoisted_58, [
                (openBlock(), createElementBlock(Fragment, null, renderList(4, (n) => {
                  return createElementVNode("i", {
                    key: n,
                    class: "wk-skeleton__row wk-skeleton__row--table"
                  })
                }), 64))
              ]))
            : (chaptersError.value)
              ? (openBlock(), createElementBlock("div", _hoisted_59, [
                  createVNode(_component_el_icon, null, {
                    default: withCtx(() => [
                      createVNode(unref(Warning))
                    ]),
                    _: 1
                  }),
                  _cache[38] || (_cache[38] = createElementVNode("p", { class: "wk-state__main" }, "章节清单没取到", -1)),
                  createElementVNode("p", _hoisted_60, toDisplayString(chaptersError.value), 1),
                  createVNode(_component_el_button, {
                    size: "small",
                    onClick: reloadChapters
                  }, {
                    default: withCtx(() => [...(_cache[37] || (_cache[37] = [
                      createTextVNode("重试", -1)
                    ]))]),
                    _: 1
                  })
                ]))
              : (!chapters.value.length)
                ? (openBlock(), createElementBlock("div", _hoisted_61, [
                    createVNode(_component_el_icon, null, {
                      default: withCtx(() => [
                        createVNode(unref(Document))
                      ]),
                      _: 1
                    }),
                    _cache[40] || (_cache[40] = createElementVNode("p", { class: "wk-state__main" }, "该课程还没有章节", -1)),
                    _cache[41] || (_cache[41] = createElementVNode("p", { class: "wk-state__sub" }, "请联系课程开发员补章节，或换一门课程查看", -1)),
                    createVNode(_component_el_button, {
                      size: "small",
                      onClick: reloadChapters
                    }, {
                      default: withCtx(() => [...(_cache[39] || (_cache[39] = [
                        createTextVNode("刷新", -1)
                      ]))]),
                      _: 1
                    })
                  ]))
                : (openBlock(), createElementBlock("table", _hoisted_62, [
                    _cache[42] || (_cache[42] = createElementVNode("thead", null, [
                      createElementVNode("tr", null, [
                        createElementVNode("th", { class: "wk-th--no" }, "序号"),
                        createElementVNode("th", { class: "wk-th--name" }, "章节"),
                        createElementVNode("th", { class: "wk-th--type" }, "类型"),
                        createElementVNode("th", { class: "wk-th--hours" }, "学时"),
                        createElementVNode("th", { class: "wk-th--ware" }, "课件"),
                        createElementVNode("th", { class: "wk-th--progress" }, "本人进度"),
                        createElementVNode("th", { class: "wk-th--state" }, "状态 / 断点"),
                        createElementVNode("th", { class: "wk-th--time" }, "最近学习"),
                        createElementVNode("th", { class: "wk-th--act" }, "操作")
                      ])
                    ], -1)),
                    createElementVNode("tbody", null, [
                      (openBlock(true), createElementBlock(Fragment, null, renderList(chapters.value, (row) => {
                        return (openBlock(), createElementBlock("tr", {
                          key: row.chapter_id,
                          class: normalizeClass({
                  'is-active': String(row.chapter_id) === String(highlightChapterId.value),
                  'is-pending': row.chapter_status !== '已发布'
                }),
                          onClick: $event => (highlightChapterId.value = row.chapter_id)
                        }, [
                          createElementVNode("td", _hoisted_64, toDisplayString(num(row.sort_no)), 1),
                          createElementVNode("td", {
                            class: "wk-td--name",
                            title: row.chapter_name
                          }, [
                            createElementVNode("a", {
                              class: "wk-link",
                              href: "javascript:void(0)",
                              onClick: withModifiers($event => (openChapter(row)), ["stop"])
                            }, toDisplayString(row.chapter_name), 9, _hoisted_66)
                          ], 8, _hoisted_65),
                          createElementVNode("td", null, [
                            createElementVNode("span", {
                              class: normalizeClass(["wk-tag", row.study_type === '必修' ? 'wk-tag--must' : 'wk-tag--opt'])
                            }, toDisplayString(row.study_type || '未分类'), 3)
                          ]),
                          createElementVNode("td", null, toDisplayString(hours(row.chapter_hours)), 1),
                          createElementVNode("td", {
                            class: "wk-td--ware",
                            title: row.courseware_name
                          }, [
                            createElementVNode("span", null, toDisplayString(row.courseware_name || '未挂课件'), 1),
                            createElementVNode("em", null, toDisplayString(row.courseware_type || '—') + " · " + toDisplayString(num(row.courseware_duration)) + " 分钟", 1)
                          ], 8, _hoisted_67),
                          createElementVNode("td", _hoisted_68, [
                            createElementVNode("div", _hoisted_69, [
                              createElementVNode("div", _hoisted_70, [
                                createElementVNode("i", {
                                  style: normalizeStyle({ width: barWidth(row.study_progress) })
                                }, null, 4)
                              ]),
                              createElementVNode("span", null, toDisplayString(num(row.study_progress)) + "%", 1)
                            ])
                          ]),
                          createElementVNode("td", _hoisted_71, [
                            createElementVNode("span", {
                              class: normalizeClass(["wk-tag", rowTone(row)])
                            }, toDisplayString(rowStateText(row)), 3),
                            createElementVNode("em", _hoisted_72, toDisplayString(row.last_position || '章首'), 1)
                          ]),
                          createElementVNode("td", _hoisted_73, toDisplayString(row.last_time || '未开始'), 1),
                          createElementVNode("td", _hoisted_74, [
                            createElementVNode("button", {
                              type: "button",
                              class: "wk-resume",
                              disabled: !canResume(row),
                              title: resumeTip(row),
                              onClick: withModifiers($event => (openResume(row)), ["stop"])
                            }, " 续学 ", 8, _hoisted_75)
                          ])
                        ], 10, _hoisted_63))
                      }), 128))
                    ])
                  ]))
        ])
      ])
    ]),
    createVNode(_component_el_dialog, {
      modelValue: resume.visible,
      "onUpdate:modelValue": _cache[8] || (_cache[8] = $event => ((resume.visible) = $event)),
      title: "续学（断点）",
      width: "80%",
      top: "5vh",
      "append-to-body": "",
      "destroy-on-close": "",
      class: "wk-dialog",
      onClosed: onResumeClosed
    }, {
      footer: withCtx(() => [
        createElementVNode("span", _hoisted_76, toDisplayString(resume.ready ? '在下方直接续学，关闭后本页按库刷新进度' : '章节学习页上线后此处内嵌打开，不新窗口'), 1),
        createVNode(_component_el_button, {
          onClick: _cache[6] || (_cache[6] = $event => (resume.visible = false))
        }, {
          default: withCtx(() => [...(_cache[43] || (_cache[43] = [
            createTextVNode("关闭", -1)
          ]))]),
          _: 1
        }),
        createVNode(_component_el_button, {
          type: "primary",
          disabled: !resume.ready,
          onClick: _cache[7] || (_cache[7] = $event => (resume.visible = false))
        }, {
          default: withCtx(() => [...(_cache[44] || (_cache[44] = [
            createTextVNode("学完一段，刷新本页", -1)
          ]))]),
          _: 1
        }, 8, ["disabled"])
      ]),
      default: withCtx(() => [
        createVNode(_component_el_descriptions, {
          class: "wk-desc",
          column: 2,
          size: "small",
          border: ""
        }, {
          default: withCtx(() => [
            createVNode(_component_el_descriptions_item, { label: "课程" }, {
              default: withCtx(() => [
                createTextVNode(toDisplayString(selectedCard.value ? selectedCard.value.course_name : '—'), 1)
              ]),
              _: 1
            }),
            createVNode(_component_el_descriptions_item, { label: "章节" }, {
              default: withCtx(() => [
                createTextVNode(toDisplayString(resume.chapterName || '—'), 1)
              ]),
              _: 1
            }),
            createVNode(_component_el_descriptions_item, { label: "上次断点" }, {
              default: withCtx(() => [
                createTextVNode(toDisplayString(resume.position || '章首'), 1)
              ]),
              _: 1
            }),
            createVNode(_component_el_descriptions_item, { label: "当前进度" }, {
              default: withCtx(() => [
                createTextVNode(toDisplayString(num(resume.progress)) + "%", 1)
              ]),
              _: 1
            }),
            createVNode(_component_el_descriptions_item, {
              label: "目标页",
              span: 2
            }, {
              default: withCtx(() => [
                createTextVNode(toDisplayString(resume.target), 1)
              ]),
              _: 1
            })
          ]),
          _: 1
        }),
        (resume.checking)
          ? (openBlock(), createBlock(_component_el_alert, {
              key: 0,
              class: "wk-alert",
              type: "info",
              closable: false,
              "show-icon": "",
              title: "正在核对章节学习页是否已发布"
            }))
          : (!resume.ready)
            ? (openBlock(), createBlock(_component_el_alert, {
                key: 1,
                class: "wk-alert",
                type: "warning",
                closable: false,
                "show-icon": "",
                title: resume.tip
              }, null, 8, ["title"]))
            : createCommentVNode("", true),
        (resume.ready && resume.visible)
          ? (openBlock(), createBlock(_component_dynamic_renderer, {
              key: 2,
              path: resume.path,
              mode: "edit",
              id: resume.recordId
            }, null, 8, ["path", "id"]))
          : createCommentVNode("", true)
      ]),
      _: 1
    }, 8, ["modelValue"]),
    createVNode(_component_el_dialog, {
      modelValue: evalForm.visible,
      "onUpdate:modelValue": _cache[10] || (_cache[10] = $event => ((evalForm.visible) = $event)),
      title: "课程评价",
      width: "80%",
      top: "5vh",
      "append-to-body": "",
      "destroy-on-close": "",
      class: "wk-dialog",
      onClosed: onEvalClosed
    }, {
      footer: withCtx(() => [
        createVNode(_component_el_button, {
          onClick: _cache[9] || (_cache[9] = $event => (evalForm.visible = false))
        }, {
          default: withCtx(() => [...(_cache[45] || (_cache[45] = [
            createTextVNode("关闭", -1)
          ]))]),
          _: 1
        })
      ]),
      default: withCtx(() => [
        createVNode(_component_el_descriptions, {
          class: "wk-desc",
          column: 2,
          size: "small",
          border: ""
        }, {
          default: withCtx(() => [
            createVNode(_component_el_descriptions_item, { label: "课程" }, {
              default: withCtx(() => [
                createTextVNode(toDisplayString(evalForm.courseName || '—'), 1)
              ]),
              _: 1
            }),
            createVNode(_component_el_descriptions_item, { label: "课程类别" }, {
              default: withCtx(() => [
                createTextVNode(toDisplayString(evalForm.courseType || '未分类'), 1)
              ]),
              _: 1
            }),
            createVNode(_component_el_descriptions_item, {
              label: "目标页",
              span: 2
            }, {
              default: withCtx(() => [
                createTextVNode(toDisplayString(evalForm.path), 1)
              ]),
              _: 1
            })
          ]),
          _: 1
        }),
        _cache[46] || (_cache[46] = createElementVNode("p", { class: "wk-dialog__tip" }, "评价表单由课程评价模型的生成页承载（新建），本页只做入口；提交成功后回到本页刷新「已评价」状态，评价汇总回看归课程评价汇总页。", -1)),
        (evalForm.visible)
          ? (openBlock(), createBlock(_component_dynamic_renderer, {
              key: 0,
              path: evalForm.path,
              mode: "add",
              preset: evalForm.preset,
              onSuccess: onEvalSaved
            }, null, 8, ["path", "preset"]))
          : createCommentVNode("", true)
      ]),
      _: 1
    }, 8, ["modelValue"]),
    createVNode(_component_el_dialog, {
      modelValue: courseForm.visible,
      "onUpdate:modelValue": _cache[12] || (_cache[12] = $event => ((courseForm.visible) = $event)),
      title: "查看课程",
      width: "80%",
      top: "5vh",
      "append-to-body": "",
      "destroy-on-close": "",
      class: "wk-dialog"
    }, {
      footer: withCtx(() => [
        createVNode(_component_el_button, {
          onClick: _cache[11] || (_cache[11] = $event => (courseForm.visible = false))
        }, {
          default: withCtx(() => [...(_cache[47] || (_cache[47] = [
            createTextVNode("关闭", -1)
          ]))]),
          _: 1
        })
      ]),
      default: withCtx(() => [
        createVNode(_component_el_descriptions, {
          class: "wk-desc",
          column: 2,
          size: "small",
          border: ""
        }, {
          default: withCtx(() => [
            createVNode(_component_el_descriptions_item, { label: "页面" }, {
              default: withCtx(() => [
                createTextVNode(toDisplayString(courseForm.path), 1)
              ]),
              _: 1
            }),
            createVNode(_component_el_descriptions_item, { label: "记录" }, {
              default: withCtx(() => [
                createTextVNode(toDisplayString(courseForm.id), 1)
              ]),
              _: 1
            })
          ]),
          _: 1
        }),
        _cache[48] || (_cache[48] = createElementVNode("p", { class: "wk-dialog__tip" }, "课程详情由平台生成的课程表单承载（只读查看），本页不改生成页代码，关闭不写库。", -1)),
        (courseForm.visible)
          ? (openBlock(), createBlock(_component_dynamic_renderer, {
              key: 0,
              path: courseForm.path,
              mode: "view",
              id: courseForm.id,
              onSuccess: onCourseSaved
            }, null, 8, ["path", "id"]))
          : createCommentVNode("", true)
      ]),
      _: 1
    }, 8, ["modelValue"]),
    createVNode(_component_el_dialog, {
      modelValue: chapterForm.visible,
      "onUpdate:modelValue": _cache[14] || (_cache[14] = $event => ((chapterForm.visible) = $event)),
      title: "查看章节",
      width: "80%",
      top: "5vh",
      "append-to-body": "",
      "destroy-on-close": "",
      class: "wk-dialog"
    }, {
      footer: withCtx(() => [
        createVNode(_component_el_button, {
          onClick: _cache[13] || (_cache[13] = $event => (chapterForm.visible = false))
        }, {
          default: withCtx(() => [...(_cache[49] || (_cache[49] = [
            createTextVNode("关闭", -1)
          ]))]),
          _: 1
        })
      ]),
      default: withCtx(() => [
        createVNode(_component_el_descriptions, {
          class: "wk-desc",
          column: 2,
          size: "small",
          border: ""
        }, {
          default: withCtx(() => [
            createVNode(_component_el_descriptions_item, { label: "页面" }, {
              default: withCtx(() => [
                createTextVNode(toDisplayString(chapterForm.path), 1)
              ]),
              _: 1
            }),
            createVNode(_component_el_descriptions_item, { label: "记录" }, {
              default: withCtx(() => [
                createTextVNode(toDisplayString(chapterForm.id), 1)
              ]),
              _: 1
            })
          ]),
          _: 1
        }),
        _cache[50] || (_cache[50] = createElementVNode("p", { class: "wk-dialog__tip" }, "章节详情由平台生成的章节表单承载（只读查看），本页只引用不改写，关闭后保留当前课程与章节高亮。", -1)),
        (chapterForm.visible)
          ? (openBlock(), createBlock(_component_dynamic_renderer, {
              key: 0,
              path: chapterForm.path,
              mode: "view",
              id: chapterForm.id,
              onSuccess: onChapterSaved
            }, null, 8, ["path", "id"]))
          : createCommentVNode("", true)
      ]),
      _: 1
    }, 8, ["modelValue"]),
    createVNode(_component_el_dialog, {
      modelValue: detail.visible,
      "onUpdate:modelValue": _cache[16] || (_cache[16] = $event => ((detail.visible) = $event)),
      title: "学习详情",
      width: "80%",
      top: "5vh",
      "append-to-body": "",
      "destroy-on-close": "",
      class: "wk-dialog",
      onClosed: onDetailClosed
    }, {
      footer: withCtx(() => [
        createVNode(_component_el_button, {
          onClick: _cache[15] || (_cache[15] = $event => (detail.visible = false))
        }, {
          default: withCtx(() => [...(_cache[51] || (_cache[51] = [
            createTextVNode("关闭", -1)
          ]))]),
          _: 1
        })
      ]),
      default: withCtx(() => [
        createVNode(_component_el_descriptions, {
          class: "wk-desc",
          column: 2,
          size: "small",
          border: ""
        }, {
          default: withCtx(() => [
            createVNode(_component_el_descriptions_item, { label: "课程" }, {
              default: withCtx(() => [
                createTextVNode(toDisplayString(detail.courseName || '—'), 1)
              ]),
              _: 1
            }),
            createVNode(_component_el_descriptions_item, { label: "目标页" }, {
              default: withCtx(() => [
                createTextVNode(toDisplayString(detail.target), 1)
              ]),
              _: 1
            })
          ]),
          _: 1
        }),
        (detail.checking)
          ? (openBlock(), createBlock(_component_el_alert, {
              key: 0,
              class: "wk-alert",
              type: "info",
              closable: false,
              "show-icon": "",
              title: "正在核对课程学习概况页是否已发布"
            }))
          : (!detail.ready)
            ? (openBlock(), createBlock(_component_el_alert, {
                key: 1,
                class: "wk-alert",
                type: "warning",
                closable: false,
                "show-icon": "",
                title: detail.tip
              }, null, 8, ["title"]))
            : createCommentVNode("", true),
        (detail.ready && detail.visible)
          ? (openBlock(), createBlock(_component_dynamic_renderer, {
              key: 2,
              path: detail.path,
              mode: "view"
            }, null, 8, ["path"]))
          : createCommentVNode("", true)
      ]),
      _: 1
    }, 8, ["modelValue"])
  ]))
}
}

};
const Page = /*#__PURE__*/_export_sfc(_sfc_main, [['__scopeId',"data-v-e29bc2c2"]]);

export { Page, Page as default };
