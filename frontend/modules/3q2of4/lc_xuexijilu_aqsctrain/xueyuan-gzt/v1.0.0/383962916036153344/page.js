const { computed, reactive, ref, onMounted, resolveComponent, openBlock, createElementBlock, createElementVNode, toDisplayString, createCommentVNode, createVNode, withCtx, createTextVNode, createBlock, Fragment, renderList, withKeys, normalizeClass, withDirectives, vShow, nextTick  } = window.__HC_VUE__ || {};
const { useRoute  } = window.__HC_VUE_ROUTER__ || {};

const _export_sfc = (sfc, props) => {
  const target = sfc.__vccOpts || sfc;
  for (const [key, val] of props) {
    target[key] = val;
  }
  return target;
};

const _hoisted_1 = {
  class: "xy-desk",
  "data-page-archetype": "A4"
};
const _hoisted_2 = { class: "xy-head" };
const _hoisted_3 = { class: "xy-head__kpis" };
const _hoisted_4 = { class: "xy-kpi xy-kpi--task" };
const _hoisted_5 = { class: "xy-kpi__value" };
const _hoisted_6 = { class: "xy-kpi xy-kpi--learning" };
const _hoisted_7 = { class: "xy-kpi__value" };
const _hoisted_8 = { class: "xy-kpi xy-kpi--interrupt" };
const _hoisted_9 = { class: "xy-kpi__value" };
const _hoisted_10 = { class: "xy-kpi xy-kpi--hours" };
const _hoisted_11 = { class: "xy-kpi__value" };
const _hoisted_12 = { class: "xy-kpi__foot" };
const _hoisted_13 = { class: "xy-head__ops" };
const _hoisted_14 = ["title"];
const _hoisted_15 = { class: "xy-head__time" };
const _hoisted_16 = { class: "xy-alert__text" };
const _hoisted_17 = { class: "xy-alert__text" };
const _hoisted_18 = { class: "xy-body" };
const _hoisted_19 = { class: "xy-col xy-col--queue" };
const _hoisted_20 = { class: "xy-col__head" };
const _hoisted_21 = { class: "xy-search" };
const _hoisted_22 = { class: "xy-search__count" };
const _hoisted_23 = {
  key: 0,
  class: "xy-skeleton"
};
const _hoisted_24 = {
  key: 0,
  class: "xy-state xy-state--error"
};
const _hoisted_25 = {
  key: 1,
  class: "xy-state"
};
const _hoisted_26 = { class: "xy-state__sub" };
const _hoisted_27 = { class: "xy-state__ops" };
const _hoisted_28 = ["aria-selected", "data-index", "onClick"];
const _hoisted_29 = { class: "xy-card__top" };
const _hoisted_30 = ["title"];
const _hoisted_31 = ["title"];
const _hoisted_32 = { class: "xy-card__foot" };
const _hoisted_33 = { class: "xy-card__time" };
const _hoisted_34 = ["title"];
const _hoisted_35 = { class: "xy-col__foot" };
const _hoisted_36 = { class: "xy-col xy-col--detail" };
const _hoisted_37 = { class: "xy-col__head xy-col__head--plain" };
const _hoisted_38 = { class: "xy-col__hint" };
const _hoisted_39 = { class: "xy-col__body xy-detail-col" };
const _hoisted_40 = {
  key: 0,
  class: "xy-skeleton xy-skeleton--detail"
};
const _hoisted_41 = {
  key: 1,
  class: "xy-state xy-state--error"
};
const _hoisted_42 = {
  key: 2,
  class: "xy-state"
};
const _hoisted_43 = { class: "xy-state__ops" };
const _hoisted_44 = {
  key: 3,
  class: "xy-detail"
};
const _hoisted_45 = { class: "xy-detail__head" };
const _hoisted_46 = { class: "xy-detail__title-wrap" };
const _hoisted_47 = ["title"];
const _hoisted_48 = { class: "xy-tag xy-tag--ghost" };
const _hoisted_49 = ["title"];
const _hoisted_50 = {
  key: 0,
  class: "xy-warn"
};
const _hoisted_51 = { class: "xy-block" };
const _hoisted_52 = { class: "xy-metrics" };
const _hoisted_53 = { class: "xy-metric xy-metric--main" };
const _hoisted_54 = { class: "xy-metric" };
const _hoisted_55 = {
  key: 0,
  class: "xy-metrics__note"
};
const _hoisted_56 = { class: "xy-block" };
const _hoisted_57 = { class: "xy-block__head" };
const _hoisted_58 = { class: "xy-block__hint" };
const _hoisted_59 = {
  key: 0,
  class: "xy-skeleton xy-skeleton--chapters"
};
const _hoisted_60 = {
  key: 1,
  class: "xy-state xy-state--inline xy-state--error"
};
const _hoisted_61 = ["onClick"];
const _hoisted_62 = { class: "xy-table__num" };
const _hoisted_63 = { class: "xy-tag xy-tag--ghost" };
const _hoisted_64 = {
  key: 3,
  class: "xy-state xy-state--inline"
};
const _hoisted_65 = { class: "xy-col xy-col--action" };
const _hoisted_66 = { class: "xy-col__head xy-col__head--plain" };
const _hoisted_67 = { class: "xy-col__hint" };
const _hoisted_68 = { class: "xy-col__body xy-action" };
const _hoisted_69 = {
  key: 0,
  class: "xy-state"
};
const _hoisted_70 = { class: "xy-state__ops" };
const _hoisted_71 = { class: "xy-check__head" };
const _hoisted_72 = { class: "xy-check__time" };
const _hoisted_73 = { class: "xy-check__body" };
const _hoisted_74 = { class: "xy-check__result" };
const _hoisted_75 = { class: "xy-actions" };
const _hoisted_76 = {
  key: 0,
  class: "xy-actions__reason"
};
const _hoisted_77 = { class: "xy-profile" };
const _hoisted_78 = { class: "xy-profile__row" };
const _hoisted_79 = { class: "xy-profile__row" };
const _hoisted_80 = { class: "xy-profile__row" };
const _hoisted_81 = { class: "xy-profile__row" };
const _hoisted_82 = { class: "xy-profile__row" };
const _hoisted_83 = { class: "xy-timeline" };
const _hoisted_84 = { class: "xy-timeline__title" };
const _hoisted_85 = { class: "xy-timeline__hint" };
const _hoisted_86 = {
  key: 0,
  class: "xy-skeleton xy-skeleton--timeline"
};
const _hoisted_87 = {
  key: 1,
  class: "xy-state xy-state--inline xy-state--error"
};
const _hoisted_88 = {
  key: 2,
  class: "xy-timeline__list"
};
const _hoisted_89 = { class: "xy-node__body" };
const _hoisted_90 = ["title"];
const _hoisted_91 = { class: "xy-node__meta" };
const _hoisted_92 = {
  key: 3,
  class: "xy-state xy-state--inline"
};
const _hoisted_93 = {
  key: 0,
  class: "xy-modal__hint"
};
const _hoisted_94 = { class: "xy-modal__foot" };
const TABLE = 'lc_xuexijilu_aqsctrain';
const CHAPTER_TABLE = 'lc_kechengzhangjie_aqsctrain';
const CHECK_TABLE = 'lc_xuexijiaoyanjilu_aqsctrain';
const QUESTION_TABLE = 'lc_xuexiwenda_aqsctrain';
const LEARN_PAGE = 'kczj-xx';
const PAGE_SIZE = 10;
const TIMELINE_LIMIT = 8;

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
  stat: '/api/lc/data-service/xxzx_learn_desk_stat',
  queue: '/api/lc/data-service/xxzx_learn_desk_queue',
  detail: '/api/lc/data-service/xxzx_learn_desk_detail',
  chapters: '/api/lc/data-service/xxzx_learn_desk_chapters',
  timeline: '/api/lc/data-service/xxzx_learn_desk_timeline'
};

const GROUPS = [
  { key: 'all', label: '全部', countKey: 'task_total' },
  { key: 'learning', label: '学习中', countKey: 'learning_num' },
  { key: 'interrupted', label: '已中断', countKey: 'interrupted_num' },
  { key: 'finished', label: '已完成', countKey: 'finished_num' }
];

const TONE = {
  学习中: 'learning',
  已完成: 'done',
  已中断: 'stop',
  已通过: 'done',
  已失败: 'danger',
  已超时: 'danger',
  待校验: 'pending'
};

const COLOR = {
  学习中: '#1B5FA8',
  已完成: '#2E9E5B',
  已中断: '#C24B4B'
};

const route = useRoute();
const appKey = computed(() => {
  const hit = (route.path || '').match(/\/app\/([^/]+)\//);
  if (hit) return hit[1]
  return window.__HC_APP_ID__ || ''
});

function num(value) {
  const n = Number(value);
  return Number.isFinite(n) ? n : 0
}

function hours(value) {
  const n = Number(value);
  if (!Number.isFinite(n)) return '0'
  return String(Math.round(n * 10) / 10)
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

function fmtTime(text) {
  if (!text) return '—'
  return String(text).replace('T', ' ').slice(0, 16)
}

function pad(n) {
  return String(n).padStart(2, '0')
}

function stamp(date) {
  return `${date.getFullYear()}-${pad(date.getMonth() + 1)}-${pad(date.getDate())} ${pad(date.getHours())}:${pad(date.getMinutes())}:${pad(date.getSeconds())}`
}

function statusTone(status) {
  return TONE[status] || 'todo'
}

function statusColor(status) {
  return COLOR[status] || '#7FB6E8'
}

const identity = reactive({ userId: '', userName: '', ready: false, error: '' });
const stat = reactive({
  task_total: 0,
  learning_num: 0,
  interrupted_num: 0,
  finished_num: 0,
  valid_hours_total: 0,
  check_total: 0,
  check_pass: 0,
  check_pass_rate: 0,
  check_abnormal: 0,
  pending_question: 0,
  last_study_time: ''
});

const loading = ref(false);
const errMsg = ref('');
const updatedAt = ref('');
const activeGroup = ref('learning');
const keyword = ref('');
const page = ref(1);
const cards = ref([]);
const queueTotal = ref(0);
const queueLoading = ref(false);
const queueError = ref('');
const selectedId = ref('');
const listRef = ref(null);

const detail = ref(null);
const detailLoading = ref(false);
const detailError = ref('');
const chapters = ref([]);
const chapterLoading = ref(false);
const chapterError = ref('');
const timeline = ref([]);
const timelineLoading = ref(false);
const timelineError = ref('');
const showProfile = ref(false);
const acting = ref('');

const queueSeq = ref(0);
const detailSeq = ref(0);
const chapterSeq = ref(0);
const timelineSeq = ref(0);

const form = reactive({ visible: false, kind: '', mode: 'view', id: null, title: '', path: '', hint: '', preset: null });
const resume = reactive({
  visible: false,
  checking: false,
  ready: false,
  target: '',
  routePath: `/dynamic/${TABLE}/${LEARN_PAGE}`,
  path: '',
  tip: ''
});

const rateText = computed(() => {
  const total = num(stat.check_total);
  if (!total) return '暂无校验'
  return `${num(stat.check_pass_rate)}%（${num(stat.check_pass)}/${total}）`
});

const pendingRelation = computed(() => {
  const d = detail.value;
  if (!d) return false
  return d.course_name === '待挂课程' || d.chapter_name === '待挂章节' || !d.chapter_id
});

const canResume = computed(() => {
  const d = detail.value;
  if (!d || acting.value) return false
  return !!d.chapter_id && !pendingRelation.value
});

const blockReason = computed(() => {
  const d = detail.value;
  if (!d) return '未选任务，动作不可用'
  if (pendingRelation.value) return '课程或章节关联缺失，续学不可用'
  if (num(d.interrupt_flag) === 1) return '该记录已标记中断，续学从上次断点继续'
  return ''
});

const completeness = computed(() => {
  const d = detail.value;
  if (!d) return null
  const total = num(d.chapter_count);
  if (!total) return null
  return Math.round((num(d.finished_chapter) / total) * 100)
});

const hoursGap = computed(() => {
  const d = detail.value;
  if (!d) return 0
  const gap = num(d.chapter_hours_total) - num(d.course_valid_hours);
  return gap > 0 ? Math.round(gap * 10) / 10 : 0
});

const checkTone = computed(() => {
  const d = detail.value;
  if (!d || !d.last_check_result) return 'todo'
  return statusTone(d.last_check_result)
});

const lastCountHoursText = computed(() => {
  const d = detail.value;
  if (!d) return '尚无校验'
  if (String(d.last_count_hours) === '1') return '该时段计入有效学时'
  if (String(d.last_count_hours) === '0') return '该时段不计有效学时'
  return '计学时口径待校验'
});

const emptyQueueTitle = computed(() => {
  if (keyword.value) return `没有匹配「${keyword.value}」的学习任务`
  if (activeGroup.value === 'learning') return '当前没有学习中的任务'
  if (activeGroup.value === 'interrupted') return '当前没有已中断的任务'
  if (activeGroup.value === 'finished') return '当前没有已完成的任务'
  return '名下还没有学习任务'
});

const emptyQueueHint = computed(() => {
  if (keyword.value) return '换个课程名、章节名或记录编号再试'
  if (activeGroup.value === 'learning') return '可切到「全部」查看已完成与已中断任务'
  return '任务由课程分配产生，可在「我的课程」查看课程维度'
});

function scrollListTop() {
  nextTick(() => {
    if (listRef.value) listRef.value.scrollTop = 0;
  });
}

function scrollToCard(index) {
  nextTick(() => {
    if (!listRef.value) return
    const el = listRef.value.querySelector(`.xy-card[data-index="${index}"]`);
    if (el && el.scrollIntoView) el.scrollIntoView({ block: 'nearest' });
  });
}

function loadIdentity() {
  identity.error = '';
  return request({ url: '/getInfo', method: 'get' })
    .then((res) => {
      const body = res && res.data && res.data.user ? res.data : res;
      const user = (body && body.user) || {};
      identity.userId = user.id || user.userId || '';
      identity.userName = user.nickName || user.userName || '';
      if (!identity.userId) {
        identity.ready = false;
        identity.error = '无法识别登录用户（userId 为空），本页不展示任何学习任务，请重新登录或联系管理员';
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
  if (!identity.userId) return Promise.resolve()
  return callService(SERVICE_URLS.stat, { userId: identity.userId })
    .then((data) => {
      const row = pickRow(data);
      if (!row) return
      Object.keys(stat).forEach((key) => {
        if (key === 'last_study_time') {
          stat[key] = row[key] || '';
        } else {
          stat[key] = num(row[key]);
        }
      });
    })
    .catch(() => {})
}

function loadQueue() {
  if (!identity.userId) return Promise.resolve()
  const seq = ++queueSeq.value;
  queueLoading.value = true;
  queueError.value = '';
  const body = {
    userId: identity.userId,
    group: activeGroup.value === 'all' ? '' : activeGroup.value,
    keyword: keyword.value,
    page: page.value,
    perPage: PAGE_SIZE
  };
  return callService(SERVICE_URLS.queue, body)
    .then((data) => {
      if (seq !== queueSeq.value) return null
      cards.value = pickRows(data);
      queueTotal.value = num(data && data.total !== undefined ? data.total : cards.value.length);
      scrollListTop();
      return selectFirst()
    })
    .catch((err) => {
      if (seq !== queueSeq.value) return null
      cards.value = [];
      queueTotal.value = 0;
      queueError.value = err && err.message ? err.message : '待办队列加载失败';
      clearDownstream();
      return null
    })
    .finally(() => {
      if (seq === queueSeq.value) queueLoading.value = false;
    })
}

function clearDownstream() {
  detail.value = null;
  detailError.value = '';
  chapters.value = [];
  chapterError.value = '';
  timeline.value = [];
  timelineError.value = '';
  showProfile.value = false;
}

function selectFirst() {
  if (!cards.value.length) {
    selectedId.value = '';
    clearDownstream();
    return null
  }
  const hit = cards.value.find((card) => String(card.id) === String(selectedId.value));
  const target = hit || cards.value[0];
  return selectRecord(target)
}

function selectRecord(card) {
  if (!card) return null
  selectedId.value = String(card.id);
  clearDownstream();
  const jobs = [loadDetail(card.id), loadTimeline(card.id)];
  return Promise.all(jobs)
}

function loadDetail(recordId) {
  if (!identifyReady()) return Promise.resolve()
  const seq = ++detailSeq.value;
  detailLoading.value = true;
  detailError.value = '';
  chapters.value = [];
  chapterError.value = '';
  return callService(SERVICE_URLS.detail, { userId: identity.userId, recordId })
    .then((data) => {
      if (seq !== detailSeq.value) return null
      detail.value = pickRow(data);
      if (!detail.value) return null
      return loadChapters(recordId)
    })
    .catch((err) => {
      if (seq !== detailSeq.value) return null
      detail.value = null;
      detailError.value = err && err.message ? err.message : '任务详情加载失败';
      return null
    })
    .finally(() => {
      if (seq === detailSeq.value) detailLoading.value = false;
    })
}

function loadChapters(recordId) {
  if (!identifyReady()) return Promise.resolve()
  const seq = ++chapterSeq.value;
  chapterLoading.value = true;
  chapterError.value = '';
  return callService(SERVICE_URLS.chapters, { userId: identity.userId, recordId })
    .then((data) => {
      if (seq !== chapterSeq.value) return null
      chapters.value = pickRows(data);
      return chapters.value
    })
    .catch((err) => {
      if (seq !== chapterSeq.value) return null
      chapters.value = [];
      chapterError.value = err && err.message ? err.message : '章节清单加载失败';
      return null
    })
    .finally(() => {
      if (seq === chapterSeq.value) chapterLoading.value = false;
    })
}

function loadTimeline(recordId) {
  if (!identifyReady()) return Promise.resolve()
  const seq = ++timelineSeq.value;
  timelineLoading.value = true;
  timelineError.value = '';
  return callService(SERVICE_URLS.timeline, { userId: identity.userId, recordId })
    .then((data) => {
      if (seq !== timelineSeq.value) return null
      timeline.value = pickRows(data).slice(0, TIMELINE_LIMIT);
      return timeline.value
    })
    .catch((err) => {
      if (seq !== timelineSeq.value) return null
      timeline.value = [];
      timelineError.value = err && err.message ? err.message : '时间轴加载失败';
      return null
    })
    .finally(() => {
      if (seq === timelineSeq.value) timelineLoading.value = false;
    })
}

function identifyReady() {
  if (identity.userId) return true
  errMsg.value = identity.error || '未识别登录用户，无法取数';
  return false
}

function onGroupChange() {
  page.value = 1;
  loadQueue();
}

function switchGroup(key) {
  activeGroup.value = key;
  page.value = 1;
  loadQueue();
}

function onPageChange(next) {
  page.value = next;
  loadQueue();
}

function clearKeyword() {
  keyword.value = '';
  page.value = 1;
  loadQueue();
}

function reloadQueue() {
  page.value = 1;
  return loadQueue()
}

function onListKeydown(ev) {
  if (ev.key !== 'ArrowDown' && ev.key !== 'ArrowUp') return
  if (!cards.value.length) return
  ev.preventDefault();
  const current = cards.value.findIndex((card) => String(card.id) === String(selectedId.value));
  const start = current < 0 ? 0 : current;
  const next = ev.key === 'ArrowDown' ? Math.min(cards.value.length - 1, start + 1) : Math.max(0, start - 1);
  const card = cards.value[next];
  if (card && String(card.id) !== String(selectedId.value)) {
    selectRecord(card);
    scrollToCard(next);
  }
}

function chapterRowClass({ row }) {
  const d = detail.value;
  if (d && String(row.chapter_id) === String(d.chapter_id)) return 'is-current'
  return ''
}

function openFormModal(options) {
  form.kind = options.kind;
  form.mode = options.mode;
  form.id = options.id || null;
  form.title = options.title;
  form.path = options.path;
  form.hint = options.hint || '';
  form.preset = options.preset || null;
  form.visible = true;
}

function openQuestion() {
  const d = detail.value;
  if (!d) return
  openFormModal({
    kind: 'question',
    mode: 'add',
    id: null,
    title: '新增提问',
    path: `/app/${appKey.value}/dynamic/${QUESTION_TABLE}/form`,
    hint: `已按当前任务预填：课程 ${d.course_name} / 章节 ${d.chapter_name || '待挂章节'}，可在表单内改选`,
    preset: { course_ref: d.course_id, chapter_ref: d.chapter_id, expect_answerer: '' }
  });
}

function openChapter(chapterId) {
  if (!chapterId) return
  openFormModal({
    kind: 'chapter',
    mode: 'view',
    id: chapterId,
    title: '查看章节',
    path: `/app/${appKey.value}/dynamic/${CHAPTER_TABLE}/form`,
    hint: '章节信息在平台生成表单里只读查看，本页不自写表单，关闭后章节清单保持'
  });
}

function openCheck() {
  const d = detail.value;
  if (!d || !d.last_check_id) return
  openFormModal({
    kind: 'check',
    mode: 'view',
    id: d.last_check_id,
    title: '查看校验记录',
    path: `/app/${appKey.value}/dynamic/${CHECK_TABLE}/form`,
    hint: `最近一条校验：${d.last_check_result || '待校验'} · ${d.last_check_time || '时间待补'}`
  });
}

function onFormSaved() {
  const kind = form.kind;
  form.visible = false;
  if (kind === 'question') {
    ElMessage.success('提问已提交，待回复角标与时间轴已刷新');
    loadStat();
    if (selectedId.value) loadTimeline(selectedId.value);
    return
  }
  ElMessage.success('已保存');
}

function openResume() {
  const d = detail.value;
  if (!d) return
  const query = `recordId=${encodeURIComponent(d.id || '')}&chapterRef=${encodeURIComponent(d.chapter_id || '')}&position=${encodeURIComponent(d.last_position || '')}`;
  resume.target = `/app/${appKey.value}${resume.routePath}?${query}`;
  resume.path = `/app/${appKey.value}${resume.routePath}`;
  resume.ready = false;
  resume.tip = `章节学习页 ${LEARN_PAGE} 尚未发布（属学习中心），已记录续学目标与断点参数；该页上线后此处直接内嵌打开，不新窗口、不无效跳转。`;
  ElMessageBox.confirm(
    `将进入章节学习页并从上次断点「${d.last_position || '章首'}」继续；返回后本页按库刷新进度与最近学习时间。`,
    '一键续学',
    { confirmButtonText: '继续学习', cancelButtonText: '取消', type: 'warning' }
  )
    .then(() => {
      acting.value = 'resume';
      resume.visible = true;
      probeLearnPage();
    })
    .catch(() => {})
    .finally(() => {
      acting.value = '';
    });
}

function probeLearnPage() {
  resume.checking = true;
  return request({ url: '/api/lowcode/page/registry', method: 'get', params: { route: resume.routePath } })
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

function finishResume() {
  resume.visible = false;
  ElMessage.success('已按断点续学，正在刷新本页数据');
  if (selectedId.value) {
    loadDetail(selectedId.value);
    loadTimeline(selectedId.value);
  }
  loadStat();
  loadQueue();
}

function loadAll() {
  loading.value = true;
  errMsg.value = '';
  const ready = identity.userId ? Promise.resolve(true) : loadIdentity();
  return ready
    .then((ok) => {
      if (!ok) {
        loading.value = false;
        return null
      }
      return loadStat().then(() => loadQueue())
    })
    .catch((err) => {
      errMsg.value = err && err.message ? err.message : '页面初始化失败';
    })
    .finally(() => {
      loading.value = false;
      updatedAt.value = stamp(new Date());
    })
}

onMounted(loadAll);

return (_ctx, _cache) => {
  const _component_el_button = resolveComponent("el-button");
  const _component_el_alert = resolveComponent("el-alert");
  const _component_el_tab_pane = resolveComponent("el-tab-pane");
  const _component_el_tabs = resolveComponent("el-tabs");
  const _component_el_input = resolveComponent("el-input");
  const _component_el_progress = resolveComponent("el-progress");
  const _component_el_pagination = resolveComponent("el-pagination");
  const _component_el_descriptions_item = resolveComponent("el-descriptions-item");
  const _component_el_descriptions = resolveComponent("el-descriptions");
  const _component_el_table_column = resolveComponent("el-table-column");
  const _component_el_table = resolveComponent("el-table");
  const _component_el_collapse_transition = resolveComponent("el-collapse-transition");
  const _component_dynamic_renderer = resolveComponent("dynamic-renderer");
  const _component_el_dialog = resolveComponent("el-dialog");

  return (openBlock(), createElementBlock("div", _hoisted_1, [
    createElementVNode("header", _hoisted_2, [
      _cache[23] || (_cache[23] = createElementVNode("div", { class: "xy-head__main" }, [
        createElementVNode("h1", { class: "xy-head__title" }, "学员学习工作台"),
        createElementVNode("p", { class: "xy-head__sub" }, "左栏按四组收本人学习任务，中栏看章节进度、有效学时与上次断点，右栏一键续学、提问并回看学习与校验时间轴")
      ], -1)),
      createElementVNode("div", _hoisted_3, [
        createElementVNode("div", _hoisted_4, [
          _cache[15] || (_cache[15] = createElementVNode("span", { class: "xy-kpi__label" }, "我的任务", -1)),
          createElementVNode("b", _hoisted_5, toDisplayString(num(stat.task_total)), 1),
          _cache[16] || (_cache[16] = createElementVNode("span", { class: "xy-kpi__foot" }, "全部本人学习记录", -1))
        ]),
        createElementVNode("div", _hoisted_6, [
          _cache[17] || (_cache[17] = createElementVNode("span", { class: "xy-kpi__label" }, "学习中", -1)),
          createElementVNode("b", _hoisted_7, toDisplayString(num(stat.learning_num)), 1),
          _cache[18] || (_cache[18] = createElementVNode("span", { class: "xy-kpi__foot" }, "可一键续学", -1))
        ]),
        createElementVNode("div", _hoisted_8, [
          _cache[19] || (_cache[19] = createElementVNode("span", { class: "xy-kpi__label" }, "已中断", -1)),
          createElementVNode("b", _hoisted_9, toDisplayString(num(stat.interrupted_num)), 1),
          _cache[20] || (_cache[20] = createElementVNode("span", { class: "xy-kpi__foot" }, "需重新续学", -1))
        ]),
        createElementVNode("div", _hoisted_10, [
          _cache[21] || (_cache[21] = createElementVNode("span", { class: "xy-kpi__label" }, "累计有效学时", -1)),
          createElementVNode("b", _hoisted_11, toDisplayString(hours(stat.valid_hours_total)), 1),
          createElementVNode("span", _hoisted_12, "校验通过 " + toDisplayString(num(stat.check_pass)) + "/" + toDisplayString(num(stat.check_total)) + " · " + toDisplayString(rateText.value), 1)
        ])
      ]),
      createElementVNode("div", _hoisted_13, [
        (num(stat.pending_question) > 0)
          ? (openBlock(), createElementBlock("span", {
              key: 0,
              class: "xy-badge",
              title: `本人待回复提问 ${num(stat.pending_question)} 条`
            }, " 待回复 " + toDisplayString(num(stat.pending_question)), 9, _hoisted_14))
          : createCommentVNode("", true),
        createElementVNode("span", _hoisted_15, toDisplayString(updatedAt.value), 1),
        createVNode(_component_el_button, {
          class: "xy-refresh",
          size: "small",
          loading: loading.value,
          onClick: loadAll
        }, {
          default: withCtx(() => [...(_cache[22] || (_cache[22] = [
            createTextVNode("刷新", -1)
          ]))]),
          _: 1
        }, 8, ["loading"])
      ])
    ]),
    (identity.error)
      ? (openBlock(), createBlock(_component_el_alert, {
          key: 0,
          class: "xy-alert",
          type: "warning",
          closable: false,
          "show-icon": ""
        }, {
          title: withCtx(() => [
            createElementVNode("span", _hoisted_16, toDisplayString(identity.error), 1),
            createVNode(_component_el_button, {
              link: "",
              type: "primary",
              onClick: loadAll
            }, {
              default: withCtx(() => [...(_cache[24] || (_cache[24] = [
                createTextVNode("重试", -1)
              ]))]),
              _: 1
            })
          ]),
          _: 1
        }))
      : createCommentVNode("", true),
    (errMsg.value)
      ? (openBlock(), createBlock(_component_el_alert, {
          key: 1,
          class: "xy-alert",
          type: "error",
          closable: false,
          "show-icon": ""
        }, {
          title: withCtx(() => [
            createElementVNode("span", _hoisted_17, "数据加载失败：" + toDisplayString(errMsg.value), 1),
            createVNode(_component_el_button, {
              link: "",
              type: "primary",
              onClick: loadAll
            }, {
              default: withCtx(() => [...(_cache[25] || (_cache[25] = [
                createTextVNode("重试", -1)
              ]))]),
              _: 1
            })
          ]),
          _: 1
        }))
      : createCommentVNode("", true),
    createElementVNode("div", _hoisted_18, [
      createElementVNode("section", _hoisted_19, [
        createElementVNode("div", _hoisted_20, [
          createVNode(_component_el_tabs, {
            modelValue: activeGroup.value,
            "onUpdate:modelValue": _cache[0] || (_cache[0] = $event => ((activeGroup).value = $event)),
            class: "xy-tabs",
            onTabChange: onGroupChange
          }, {
            default: withCtx(() => [
              (openBlock(), createElementBlock(Fragment, null, renderList(GROUPS, (tab) => {
                return createVNode(_component_el_tab_pane, {
                  key: tab.key,
                  name: tab.key,
                  label: `${tab.label} ${num(stat[tab.countKey])}`
                }, null, 8, ["name", "label"])
              }), 64))
            ]),
            _: 1
          }, 8, ["modelValue"]),
          createElementVNode("div", _hoisted_21, [
            createVNode(_component_el_input, {
              modelValue: keyword.value,
              "onUpdate:modelValue": _cache[1] || (_cache[1] = $event => ((keyword).value = $event)),
              size: "small",
              placeholder: "搜课程 / 章节 / 记录编号",
              clearable: "",
              onKeyup: withKeys(reloadQueue, ["enter"]),
              onClear: reloadQueue
            }, null, 8, ["modelValue"]),
            createElementVNode("span", _hoisted_22, "本页 " + toDisplayString(cards.value.length) + " 条 / 共 " + toDisplayString(queueTotal.value) + " 条", 1)
          ])
        ]),
        createElementVNode("div", {
          ref_key: "listRef",
          ref: listRef,
          class: "xy-col__body xy-list",
          tabindex: "0",
          onKeydown: onListKeydown
        }, [
          (queueLoading.value)
            ? (openBlock(), createElementBlock("div", _hoisted_23, [
                (openBlock(), createElementBlock(Fragment, null, renderList(3, (n) => {
                  return createElementVNode("div", {
                    key: 'qsk' + n,
                    class: "xy-skeleton__row"
                  })
                }), 64))
              ]))
            : (openBlock(), createElementBlock(Fragment, { key: 1 }, [
                (queueError.value)
                  ? (openBlock(), createElementBlock("div", _hoisted_24, [
                      _cache[27] || (_cache[27] = createElementVNode("i", { class: "xy-state__icon" }, "!", -1)),
                      createElementVNode("p", null, "待办队列加载失败：" + toDisplayString(queueError.value), 1),
                      createVNode(_component_el_button, {
                        size: "small",
                        onClick: loadQueue
                      }, {
                        default: withCtx(() => [...(_cache[26] || (_cache[26] = [
                          createTextVNode("重试", -1)
                        ]))]),
                        _: 1
                      })
                    ]))
                  : (!cards.value.length)
                    ? (openBlock(), createElementBlock("div", _hoisted_25, [
                        _cache[31] || (_cache[31] = createElementVNode("i", { class: "xy-state__icon" }, "∅", -1)),
                        createElementVNode("p", null, toDisplayString(emptyQueueTitle.value), 1),
                        createElementVNode("span", _hoisted_26, toDisplayString(emptyQueueHint.value), 1),
                        createElementVNode("div", _hoisted_27, [
                          createVNode(_component_el_button, {
                            size: "small",
                            onClick: loadQueue
                          }, {
                            default: withCtx(() => [...(_cache[28] || (_cache[28] = [
                              createTextVNode("刷新", -1)
                            ]))]),
                            _: 1
                          }),
                          (activeGroup.value !== 'all')
                            ? (openBlock(), createBlock(_component_el_button, {
                                key: 0,
                                size: "small",
                                type: "primary",
                                plain: "",
                                onClick: _cache[2] || (_cache[2] = $event => (switchGroup('all')))
                              }, {
                                default: withCtx(() => [...(_cache[29] || (_cache[29] = [
                                  createTextVNode("切到全部", -1)
                                ]))]),
                                _: 1
                              }))
                            : (keyword.value)
                              ? (openBlock(), createBlock(_component_el_button, {
                                  key: 1,
                                  size: "small",
                                  onClick: clearKeyword
                                }, {
                                  default: withCtx(() => [...(_cache[30] || (_cache[30] = [
                                    createTextVNode("清除检索", -1)
                                  ]))]),
                                  _: 1
                                }))
                              : createCommentVNode("", true)
                        ])
                      ]))
                    : (openBlock(true), createElementBlock(Fragment, { key: 2 }, renderList(cards.value, (card, index) => {
                        return (openBlock(), createElementBlock("article", {
                          key: card.id,
                          class: normalizeClass(["xy-card", { 'is-active': String(card.id) === String(selectedId.value), 'is-interrupted': card.study_status === '已中断' }]),
                          role: "button",
                          "aria-selected": String(card.id) === String(selectedId.value),
                          "data-index": index,
                          onClick: $event => (selectRecord(card))
                        }, [
                          createElementVNode("div", _hoisted_29, [
                            createElementVNode("span", {
                              class: "xy-card__name",
                              title: card.course_name
                            }, toDisplayString(card.course_name), 9, _hoisted_30),
                            createElementVNode("span", {
                              class: normalizeClass(["xy-tag", 'xy-tag--' + statusTone(card.study_status)])
                            }, toDisplayString(card.study_status), 3)
                          ]),
                          createElementVNode("div", {
                            class: "xy-card__chapter",
                            title: card.chapter_name
                          }, toDisplayString(card.chapter_name), 9, _hoisted_31),
                          createVNode(_component_el_progress, {
                            class: "xy-card__bar",
                            percentage: num(card.study_progress),
                            "stroke-width": 6,
                            "show-text": false,
                            color: statusColor(card.study_status)
                          }, null, 8, ["percentage", "color"]),
                          createElementVNode("div", _hoisted_32, [
                            createElementVNode("span", null, toDisplayString(num(card.study_progress)) + "%", 1),
                            createElementVNode("span", null, toDisplayString(hours(card.valid_hours)) + " 学时", 1),
                            createElementVNode("span", _hoisted_33, toDisplayString(fmtTime(card.last_time)), 1)
                          ]),
                          createElementVNode("div", {
                            class: "xy-card__pos",
                            title: card.last_position
                          }, "断点 " + toDisplayString(card.last_position || '章首'), 9, _hoisted_34)
                        ], 10, _hoisted_28))
                      }), 128))
              ], 64))
        ], 544),
        createElementVNode("div", _hoisted_35, [
          createVNode(_component_el_pagination, {
            "current-page": page.value,
            "onUpdate:currentPage": _cache[3] || (_cache[3] = $event => ((page).value = $event)),
            "page-size": PAGE_SIZE,
            total: queueTotal.value,
            layout: "total, prev, pager, next",
            small: "",
            background: "",
            onCurrentChange: onPageChange
          }, null, 8, ["current-page", "total"])
        ])
      ]),
      createElementVNode("section", _hoisted_36, [
        createElementVNode("div", _hoisted_37, [
          _cache[32] || (_cache[32] = createElementVNode("span", { class: "xy-col__title" }, "任务详情与章节", -1)),
          createElementVNode("span", _hoisted_38, toDisplayString(detail.value ? detail.value.record_no : '未选任务'), 1)
        ]),
        createElementVNode("div", _hoisted_39, [
          (detailLoading.value)
            ? (openBlock(), createElementBlock("div", _hoisted_40, [
                (openBlock(), createElementBlock(Fragment, null, renderList(4, (n) => {
                  return createElementVNode("div", {
                    key: 'dsk' + n,
                    class: "xy-skeleton__row"
                  })
                }), 64))
              ]))
            : (detailError.value)
              ? (openBlock(), createElementBlock("div", _hoisted_41, [
                  _cache[34] || (_cache[34] = createElementVNode("i", { class: "xy-state__icon" }, "!", -1)),
                  createElementVNode("p", null, "任务详情加载失败：" + toDisplayString(detailError.value), 1),
                  createVNode(_component_el_button, {
                    size: "small",
                    onClick: _cache[4] || (_cache[4] = $event => (loadDetail(selectedId.value)))
                  }, {
                    default: withCtx(() => [...(_cache[33] || (_cache[33] = [
                      createTextVNode("重试", -1)
                    ]))]),
                    _: 1
                  })
                ]))
              : (!detail.value)
                ? (openBlock(), createElementBlock("div", _hoisted_42, [
                    _cache[36] || (_cache[36] = createElementVNode("i", { class: "xy-state__icon" }, "←", -1)),
                    _cache[37] || (_cache[37] = createElementVNode("p", null, "从左侧选择一条学习任务", -1)),
                    _cache[38] || (_cache[38] = createElementVNode("span", { class: "xy-state__sub" }, "选中后这里显示课程与章节、学习进度、上次断点与学时指标", -1)),
                    createElementVNode("div", _hoisted_43, [
                      createVNode(_component_el_button, {
                        size: "small",
                        onClick: loadQueue
                      }, {
                        default: withCtx(() => [...(_cache[35] || (_cache[35] = [
                          createTextVNode("刷新队列", -1)
                        ]))]),
                        _: 1
                      })
                    ])
                  ]))
                : (openBlock(), createElementBlock("div", _hoisted_44, [
                    createElementVNode("div", _hoisted_45, [
                      createElementVNode("div", _hoisted_46, [
                        createElementVNode("h2", {
                          class: "xy-detail__title",
                          title: detail.value.course_name
                        }, toDisplayString(detail.value.course_name), 9, _hoisted_47),
                        createElementVNode("span", {
                          class: normalizeClass(["xy-tag", 'xy-tag--' + statusTone(detail.value.study_status)])
                        }, toDisplayString(detail.value.study_status), 3),
                        createElementVNode("span", _hoisted_48, toDisplayString(detail.value.study_type || '未分类'), 1)
                      ]),
                      createVNode(_component_el_button, {
                        size: "small",
                        disabled: !detail.value.chapter_id,
                        onClick: _cache[5] || (_cache[5] = $event => (openChapter(detail.value.chapter_id)))
                      }, {
                        default: withCtx(() => [...(_cache[39] || (_cache[39] = [
                          createTextVNode("查看章节", -1)
                        ]))]),
                        _: 1
                      }, 8, ["disabled"])
                    ]),
                    createElementVNode("p", {
                      class: "xy-detail__sub",
                      title: detail.value.chapter_name
                    }, toDisplayString(detail.value.chapter_name) + " · " + toDisplayString(detail.value.courseware_type || '课件类型待补') + " · 章节 " + toDisplayString(hours(detail.value.chapter_hours)) + " 学时 ", 9, _hoisted_49),
                    (pendingRelation.value)
                      ? (openBlock(), createElementBlock("p", _hoisted_50, " 该记录关联的课程或章节缺失，按「待挂课程 / 待挂章节」占位显示；补齐关系后「一键续学」才可用。 "))
                      : createCommentVNode("", true),
                    createVNode(_component_el_descriptions, {
                      class: "xy-desc",
                      column: 3,
                      size: "small",
                      border: ""
                    }, {
                      default: withCtx(() => [
                        createVNode(_component_el_descriptions_item, { label: "记录编号" }, {
                          default: withCtx(() => [
                            createTextVNode(toDisplayString(detail.value.record_no || '—'), 1)
                          ]),
                          _: 1
                        }),
                        createVNode(_component_el_descriptions_item, { label: "课程类别" }, {
                          default: withCtx(() => [
                            createTextVNode(toDisplayString(detail.value.course_type_name || '未分类'), 1)
                          ]),
                          _: 1
                        }),
                        createVNode(_component_el_descriptions_item, { label: "课程总学时" }, {
                          default: withCtx(() => [
                            createTextVNode(toDisplayString(hours(detail.value.total_hours)), 1)
                          ]),
                          _: 1
                        }),
                        createVNode(_component_el_descriptions_item, { label: "章节序号" }, {
                          default: withCtx(() => [
                            createTextVNode(toDisplayString(num(detail.value.sort_no)), 1)
                          ]),
                          _: 1
                        }),
                        createVNode(_component_el_descriptions_item, {
                          label: "课件名",
                          title: detail.value.courseware_name
                        }, {
                          default: withCtx(() => [
                            createTextVNode(toDisplayString(detail.value.courseware_name || '未挂课件'), 1)
                          ]),
                          _: 1
                        }, 8, ["title"]),
                        createVNode(_component_el_descriptions_item, { label: "课件时长" }, {
                          default: withCtx(() => [
                            createTextVNode(toDisplayString(num(detail.value.courseware_duration)) + " 分钟", 1)
                          ]),
                          _: 1
                        }),
                        createVNode(_component_el_descriptions_item, { label: "学习进度" }, {
                          default: withCtx(() => [
                            createTextVNode(toDisplayString(num(detail.value.study_progress)) + "%", 1)
                          ]),
                          _: 1
                        }),
                        createVNode(_component_el_descriptions_item, { label: "有效学时" }, {
                          default: withCtx(() => [
                            createTextVNode(toDisplayString(hours(detail.value.valid_hours)), 1)
                          ]),
                          _: 1
                        }),
                        createVNode(_component_el_descriptions_item, { label: "上次断点" }, {
                          default: withCtx(() => [
                            createTextVNode(toDisplayString(detail.value.last_position || '章首'), 1)
                          ]),
                          _: 1
                        }),
                        createVNode(_component_el_descriptions_item, { label: "开始学习" }, {
                          default: withCtx(() => [
                            createTextVNode(toDisplayString(fmtTime(detail.value.start_time)), 1)
                          ]),
                          _: 1
                        }),
                        createVNode(_component_el_descriptions_item, { label: "最近学习" }, {
                          default: withCtx(() => [
                            createTextVNode(toDisplayString(fmtTime(detail.value.last_time)), 1)
                          ]),
                          _: 1
                        }),
                        createVNode(_component_el_descriptions_item, { label: "完成时间" }, {
                          default: withCtx(() => [
                            createTextVNode(toDisplayString(detail.value.finish_flag === '1' ? fmtTime(detail.value.finish_time) : '未完成'), 1)
                          ]),
                          _: 1
                        })
                      ]),
                      _: 1
                    }),
                    createElementVNode("div", _hoisted_51, [
                      _cache[43] || (_cache[43] = createElementVNode("div", { class: "xy-block__head" }, [
                        createElementVNode("span", { class: "xy-block__title" }, "学时指标"),
                        createElementVNode("span", { class: "xy-block__hint" }, "有效学时取 valid_hours，挂机与校验失败时段不计")
                      ], -1)),
                      createElementVNode("div", _hoisted_52, [
                        createElementVNode("div", _hoisted_53, [
                          createElementVNode("b", null, toDisplayString(hours(detail.value.valid_hours)), 1),
                          _cache[40] || (_cache[40] = createElementVNode("span", null, "本条有效学时", -1))
                        ]),
                        createElementVNode("div", {
                          class: normalizeClass(["xy-metric", { 'is-warn': hoursGap.value > 0 }])
                        }, [
                          createElementVNode("b", null, toDisplayString(hours(detail.value.course_valid_hours)), 1),
                          _cache[41] || (_cache[41] = createElementVNode("span", null, "该课程有效学时合计", -1))
                        ], 2),
                        createElementVNode("div", _hoisted_54, [
                          createElementVNode("b", null, toDisplayString(hours(detail.value.chapter_hours_total)), 1),
                          _cache[42] || (_cache[42] = createElementVNode("span", null, "该课程章节学时合计", -1))
                        ]),
                        createElementVNode("div", {
                          class: normalizeClass(["xy-metric", { 'is-warn': completeness.value === null }])
                        }, [
                          createElementVNode("b", null, toDisplayString(completeness.value === null ? '—' : completeness.value + '%'), 1),
                          createElementVNode("span", null, "章节完成度 " + toDisplayString(num(detail.value.finished_chapter)) + "/" + toDisplayString(num(detail.value.chapter_count)), 1)
                        ], 2)
                      ]),
                      (hoursGap.value > 0)
                        ? (openBlock(), createElementBlock("p", _hoisted_55, " 距该课程章节学时合计还差 " + toDisplayString(hoursGap.value) + " 学时；完成度＝已完成章节 ÷ 该课程章节数，分母为 0 时显示「—」。 ", 1))
                        : createCommentVNode("", true)
                    ]),
                    createElementVNode("div", _hoisted_56, [
                      createElementVNode("div", _hoisted_57, [
                        _cache[44] || (_cache[44] = createElementVNode("span", { class: "xy-block__title" }, "课程章节完成清单", -1)),
                        createElementVNode("span", _hoisted_58, "只读：已完成 " + toDisplayString(num(detail.value.finished_chapter)) + "/" + toDisplayString(num(detail.value.chapter_count)) + " 章", 1)
                      ]),
                      (chapterLoading.value)
                        ? (openBlock(), createElementBlock("div", _hoisted_59, [
                            (openBlock(), createElementBlock(Fragment, null, renderList(2, (n) => {
                              return createElementVNode("div", {
                                key: 'csk' + n,
                                class: "xy-skeleton__row"
                              })
                            }), 64))
                          ]))
                        : (chapterError.value)
                          ? (openBlock(), createElementBlock("div", _hoisted_60, [
                              createElementVNode("p", null, "章节清单加载失败：" + toDisplayString(chapterError.value), 1),
                              createVNode(_component_el_button, {
                                size: "small",
                                onClick: _cache[6] || (_cache[6] = $event => (loadChapters(selectedId.value)))
                              }, {
                                default: withCtx(() => [...(_cache[45] || (_cache[45] = [
                                  createTextVNode("重试", -1)
                                ]))]),
                                _: 1
                              })
                            ]))
                          : (chapters.value.length)
                            ? (openBlock(), createBlock(_component_el_table, {
                                key: 2,
                                class: "xy-table",
                                data: chapters.value,
                                size: "small",
                                border: "",
                                "row-class-name": chapterRowClass,
                                "empty-text": "该课程还没有挂章节"
                              }, {
                                default: withCtx(() => [
                                  createVNode(_component_el_table_column, {
                                    prop: "sort_no",
                                    label: "序号",
                                    width: "58",
                                    align: "center"
                                  }),
                                  createVNode(_component_el_table_column, {
                                    label: "章节",
                                    "min-width": "180",
                                    "show-overflow-tooltip": ""
                                  }, {
                                    default: withCtx((scope) => [
                                      createElementVNode("button", {
                                        class: "xy-link",
                                        type: "button",
                                        onClick: $event => (openChapter(scope.row.chapter_id))
                                      }, toDisplayString(scope.row.chapter_name), 9, _hoisted_61)
                                    ]),
                                    _: 1
                                  }),
                                  createVNode(_component_el_table_column, {
                                    prop: "courseware_type",
                                    label: "课件",
                                    width: "72",
                                    align: "center"
                                  }),
                                  createVNode(_component_el_table_column, {
                                    label: "学时",
                                    width: "64",
                                    align: "right"
                                  }, {
                                    default: withCtx((scope) => [
                                      createTextVNode(toDisplayString(hours(scope.row.chapter_hours)), 1)
                                    ]),
                                    _: 1
                                  }),
                                  createVNode(_component_el_table_column, {
                                    label: "本人进度",
                                    width: "120"
                                  }, {
                                    default: withCtx((scope) => [
                                      createVNode(_component_el_progress, {
                                        percentage: num(scope.row.study_progress),
                                        "stroke-width": 6,
                                        "show-text": false
                                      }, null, 8, ["percentage"]),
                                      createElementVNode("span", _hoisted_62, toDisplayString(num(scope.row.study_progress)) + "%", 1)
                                    ]),
                                    _: 1
                                  }),
                                  createVNode(_component_el_table_column, {
                                    label: "是否完成",
                                    width: "86",
                                    align: "center"
                                  }, {
                                    default: withCtx((scope) => [
                                      createElementVNode("span", {
                                        class: normalizeClass(["xy-tag", scope.row.finish_flag === '1' || scope.row.finish_flag === 1 ? 'xy-tag--done' : 'xy-tag--todo'])
                                      }, toDisplayString(scope.row.finish_flag === '1' || scope.row.finish_flag === 1 ? '已完成' : '未完成'), 3)
                                    ]),
                                    _: 1
                                  }),
                                  createVNode(_component_el_table_column, {
                                    label: "章节状态",
                                    width: "86",
                                    align: "center"
                                  }, {
                                    default: withCtx((scope) => [
                                      createElementVNode("span", _hoisted_63, toDisplayString(scope.row.chapter_status || '未设置'), 1)
                                    ]),
                                    _: 1
                                  })
                                ]),
                                _: 1
                              }, 8, ["data"]))
                            : (openBlock(), createElementBlock("div", _hoisted_64, [
                                _cache[47] || (_cache[47] = createElementVNode("p", null, "该课程未挂章节", -1)),
                                _cache[48] || (_cache[48] = createElementVNode("span", { class: "xy-state__sub" }, "章节维护在课程资源的「课程章节」页签，本页只读", -1)),
                                createVNode(_component_el_button, {
                                  size: "small",
                                  onClick: _cache[7] || (_cache[7] = $event => (loadChapters(selectedId.value)))
                                }, {
                                  default: withCtx(() => [...(_cache[46] || (_cache[46] = [
                                    createTextVNode("刷新", -1)
                                  ]))]),
                                  _: 1
                                })
                              ]))
                    ])
                  ]))
        ])
      ]),
      createElementVNode("section", _hoisted_65, [
        createElementVNode("div", _hoisted_66, [
          _cache[49] || (_cache[49] = createElementVNode("span", { class: "xy-col__title" }, "动作与学习时间轴", -1)),
          createElementVNode("span", _hoisted_67, toDisplayString(detail.value ? detail.value.study_status : '未选任务'), 1)
        ]),
        createElementVNode("div", _hoisted_68, [
          (!detail.value)
            ? (openBlock(), createElementBlock("div", _hoisted_69, [
                _cache[51] || (_cache[51] = createElementVNode("i", { class: "xy-state__icon" }, "·", -1)),
                _cache[52] || (_cache[52] = createElementVNode("p", null, "未选学习任务", -1)),
                _cache[53] || (_cache[53] = createElementVNode("span", { class: "xy-state__sub" }, "选中左栏任务后可续学、提问并回看学习与校验时间轴", -1)),
                createElementVNode("div", _hoisted_70, [
                  createVNode(_component_el_button, {
                    size: "small",
                    disabled: ""
                  }, {
                    default: withCtx(() => [...(_cache[50] || (_cache[50] = [
                      createTextVNode("一键续学", -1)
                    ]))]),
                    _: 1
                  })
                ])
              ]))
            : (openBlock(), createElementBlock(Fragment, { key: 1 }, [
                createElementVNode("div", {
                  class: normalizeClass(["xy-check", 'xy-check--' + checkTone.value])
                }, [
                  createElementVNode("div", _hoisted_71, [
                    _cache[54] || (_cache[54] = createElementVNode("span", null, "最近校验", -1)),
                    createElementVNode("span", _hoisted_72, toDisplayString(detail.value.last_check_time || '尚无校验记录'), 1)
                  ]),
                  createElementVNode("div", _hoisted_73, [
                    createElementVNode("b", _hoisted_74, toDisplayString(detail.value.last_check_result || '尚未校验'), 1),
                    createElementVNode("span", null, "连续失败 " + toDisplayString(num(detail.value.last_fail_count)) + " 次", 1),
                    createElementVNode("span", null, toDisplayString(lastCountHoursText.value), 1)
                  ]),
                  createVNode(_component_el_button, {
                    class: "xy-check__btn",
                    size: "small",
                    text: "",
                    disabled: !detail.value.last_check_id,
                    onClick: openCheck
                  }, {
                    default: withCtx(() => [...(_cache[55] || (_cache[55] = [
                      createTextVNode(" 查看校验记录 ", -1)
                    ]))]),
                    _: 1
                  }, 8, ["disabled"])
                ], 2),
                createElementVNode("div", _hoisted_75, [
                  createVNode(_component_el_button, {
                    type: "primary",
                    class: "xy-btn xy-btn--primary",
                    loading: acting.value === 'resume',
                    disabled: !canResume.value,
                    onClick: openResume
                  }, {
                    default: withCtx(() => [...(_cache[56] || (_cache[56] = [
                      createTextVNode("一键续学", -1)
                    ]))]),
                    _: 1
                  }, 8, ["loading", "disabled"]),
                  createVNode(_component_el_button, {
                    class: "xy-btn",
                    disabled: !detail.value,
                    onClick: openQuestion
                  }, {
                    default: withCtx(() => [...(_cache[57] || (_cache[57] = [
                      createTextVNode("提问", -1)
                    ]))]),
                    _: 1
                  }, 8, ["disabled"]),
                  createVNode(_component_el_button, {
                    class: "xy-btn",
                    onClick: _cache[8] || (_cache[8] = $event => (showProfile.value = !showProfile.value))
                  }, {
                    default: withCtx(() => [
                      createTextVNode(toDisplayString(showProfile.value ? '收起学习概况' : '查看学习概况'), 1)
                    ]),
                    _: 1
                  }),
                  createVNode(_component_el_button, {
                    class: "xy-btn",
                    disabled: !detail.value.chapter_id,
                    onClick: _cache[9] || (_cache[9] = $event => (openChapter(detail.value.chapter_id)))
                  }, {
                    default: withCtx(() => [...(_cache[58] || (_cache[58] = [
                      createTextVNode("查看章节", -1)
                    ]))]),
                    _: 1
                  }, 8, ["disabled"]),
                  (blockReason.value)
                    ? (openBlock(), createElementBlock("span", _hoisted_76, toDisplayString(blockReason.value), 1))
                    : createCommentVNode("", true)
                ]),
                createVNode(_component_el_collapse_transition, null, {
                  default: withCtx(() => [
                    withDirectives(createElementVNode("div", _hoisted_77, [
                      createElementVNode("div", _hoisted_78, [
                        _cache[59] || (_cache[59] = createElementVNode("span", null, "有效学时口径", -1)),
                        createElementVNode("b", null, toDisplayString(hours(detail.value.valid_hours)) + " 学时", 1)
                      ]),
                      createElementVNode("div", _hoisted_79, [
                        _cache[60] || (_cache[60] = createElementVNode("span", null, "该课程章节学时合计", -1)),
                        createElementVNode("b", null, toDisplayString(hours(detail.value.chapter_hours_total)) + " 学时", 1)
                      ]),
                      createElementVNode("div", _hoisted_80, [
                        _cache[61] || (_cache[61] = createElementVNode("span", null, "章节完成度", -1)),
                        createElementVNode("b", null, toDisplayString(completeness.value === null ? '—' : completeness.value + '%'), 1)
                      ]),
                      createElementVNode("div", _hoisted_81, [
                        _cache[62] || (_cache[62] = createElementVNode("span", null, "本人校验通过率", -1)),
                        createElementVNode("b", null, toDisplayString(rateText.value), 1)
                      ]),
                      createElementVNode("div", _hoisted_82, [
                        _cache[63] || (_cache[63] = createElementVNode("span", null, "待回复提问", -1)),
                        createElementVNode("b", null, toDisplayString(num(stat.pending_question)) + " 条", 1)
                      ]),
                      _cache[64] || (_cache[64] = createElementVNode("p", { class: "xy-profile__note" }, " 学时以 M09 学习记录 `valid_hours` 为准（扣挂机与校验失败时段），不用累计观看时长；完成度＝已完成章节 ÷ 该课程章节数。 ", -1))
                    ], 512), [
                      [vShow, showProfile.value]
                    ])
                  ]),
                  _: 1
                }),
                createElementVNode("div", _hoisted_83, [
                  createElementVNode("div", _hoisted_84, [
                    _cache[65] || (_cache[65] = createElementVNode("span", null, "学习与校验时间轴", -1)),
                    createElementVNode("span", _hoisted_85, "倒序最近 " + toDisplayString(timeline.value.length) + " 条", 1)
                  ]),
                  (timelineLoading.value)
                    ? (openBlock(), createElementBlock("div", _hoisted_86, [
                        (openBlock(), createElementBlock(Fragment, null, renderList(4, (n) => {
                          return createElementVNode("div", {
                            key: 'tsk' + n,
                            class: "xy-skeleton__dot"
                          })
                        }), 64))
                      ]))
                    : (timelineError.value)
                      ? (openBlock(), createElementBlock("div", _hoisted_87, [
                          createElementVNode("p", null, "时间轴加载失败：" + toDisplayString(timelineError.value), 1),
                          createVNode(_component_el_button, {
                            size: "small",
                            onClick: _cache[10] || (_cache[10] = $event => (loadTimeline(selectedId.value)))
                          }, {
                            default: withCtx(() => [...(_cache[66] || (_cache[66] = [
                              createTextVNode("重试", -1)
                            ]))]),
                            _: 1
                          })
                        ]))
                      : (timeline.value.length)
                        ? (openBlock(), createElementBlock("ul", _hoisted_88, [
                            (openBlock(true), createElementBlock(Fragment, null, renderList(timeline.value, (node, idx) => {
                              return (openBlock(), createElementBlock("li", {
                                key: node.event_time + '-' + node.event_type + '-' + idx,
                                class: normalizeClass(["xy-node", 'xy-node--' + node.color_key])
                              }, [
                                _cache[67] || (_cache[67] = createElementVNode("span", { class: "xy-node__dot" }, null, -1)),
                                createElementVNode("div", _hoisted_89, [
                                  createElementVNode("b", {
                                    class: "xy-node__title",
                                    title: node.title
                                  }, toDisplayString(node.title), 9, _hoisted_90),
                                  createElementVNode("span", _hoisted_91, toDisplayString(node.event_time) + " · " + toDisplayString(node.result), 1)
                                ])
                              ], 2))
                            }), 128))
                          ]))
                        : (openBlock(), createElementBlock("div", _hoisted_92, [
                            _cache[69] || (_cache[69] = createElementVNode("p", null, "暂无学习记录", -1)),
                            _cache[70] || (_cache[70] = createElementVNode("span", { class: "xy-state__sub" }, "该记录还没有学习或校验事件", -1)),
                            createVNode(_component_el_button, {
                              size: "small",
                              onClick: _cache[11] || (_cache[11] = $event => (loadTimeline(selectedId.value)))
                            }, {
                              default: withCtx(() => [...(_cache[68] || (_cache[68] = [
                                createTextVNode("刷新", -1)
                              ]))]),
                              _: 1
                            })
                          ]))
                ])
              ], 64))
        ])
      ])
    ]),
    createVNode(_component_el_dialog, {
      modelValue: form.visible,
      "onUpdate:modelValue": _cache[12] || (_cache[12] = $event => ((form.visible) = $event)),
      title: form.title,
      width: "80%",
      top: "5vh",
      "append-to-body": "",
      "destroy-on-close": "",
      class: "xy-dialog"
    }, {
      default: withCtx(() => [
        _cache[71] || (_cache[71] = createElementVNode("p", { class: "xy-modal__tip" }, "内容由平台生成的业务表单承载，本页不写库：提问保存后只刷新待回复角标与时间轴，章节与校验记录只读关闭。", -1)),
        (form.hint)
          ? (openBlock(), createElementBlock("p", _hoisted_93, toDisplayString(form.hint), 1))
          : createCommentVNode("", true),
        (form.visible)
          ? (openBlock(), createBlock(_component_dynamic_renderer, {
              key: 1,
              path: form.path,
              mode: form.mode,
              id: form.id,
              preset: form.preset,
              onSuccess: onFormSaved
            }, null, 8, ["path", "mode", "id", "preset"]))
          : createCommentVNode("", true)
      ]),
      _: 1
    }, 8, ["modelValue", "title"]),
    createVNode(_component_el_dialog, {
      modelValue: resume.visible,
      "onUpdate:modelValue": _cache[14] || (_cache[14] = $event => ((resume.visible) = $event)),
      title: "一键续学",
      width: "80%",
      top: "5vh",
      "append-to-body": "",
      "destroy-on-close": "",
      class: "xy-dialog"
    }, {
      footer: withCtx(() => [
        createElementVNode("span", _hoisted_94, toDisplayString(resume.ready ? '在下方直接续学，关闭后本页按库刷新' : '章节学习页上线后此处直接内嵌打开，不新窗口'), 1),
        createVNode(_component_el_button, {
          onClick: _cache[13] || (_cache[13] = $event => (resume.visible = false))
        }, {
          default: withCtx(() => [...(_cache[72] || (_cache[72] = [
            createTextVNode("关闭", -1)
          ]))]),
          _: 1
        }),
        createVNode(_component_el_button, {
          type: "primary",
          loading: acting.value === 'resume',
          disabled: !resume.ready,
          onClick: finishResume
        }, {
          default: withCtx(() => [...(_cache[73] || (_cache[73] = [
            createTextVNode("已续学，刷新本页", -1)
          ]))]),
          _: 1
        }, 8, ["loading", "disabled"])
      ]),
      default: withCtx(() => [
        createVNode(_component_el_descriptions, {
          class: "xy-desc",
          column: 2,
          size: "small",
          border: ""
        }, {
          default: withCtx(() => [
            createVNode(_component_el_descriptions_item, { label: "课程" }, {
              default: withCtx(() => [
                createTextVNode(toDisplayString(detail.value ? detail.value.course_name : '—'), 1)
              ]),
              _: 1
            }),
            createVNode(_component_el_descriptions_item, { label: "章节" }, {
              default: withCtx(() => [
                createTextVNode(toDisplayString(detail.value ? detail.value.chapter_name : '—'), 1)
              ]),
              _: 1
            }),
            createVNode(_component_el_descriptions_item, { label: "上次断点" }, {
              default: withCtx(() => [
                createTextVNode(toDisplayString(detail.value ? (detail.value.last_position || '章首') : '—'), 1)
              ]),
              _: 1
            }),
            createVNode(_component_el_descriptions_item, { label: "当前进度" }, {
              default: withCtx(() => [
                createTextVNode(toDisplayString(detail.value ? num(detail.value.study_progress) + '%' : '—'), 1)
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
              class: "xy-alert",
              type: "info",
              closable: false,
              "show-icon": "",
              title: "正在核对章节学习页是否已发布"
            }))
          : (!resume.ready)
            ? (openBlock(), createBlock(_component_el_alert, {
                key: 1,
                class: "xy-alert",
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
              id: detail.value ? detail.value.id : ''
            }, null, 8, ["path", "id"]))
          : createCommentVNode("", true)
      ]),
      _: 1
    }, 8, ["modelValue"])
  ]))
}
}

};
const Page = /*#__PURE__*/_export_sfc(_sfc_main, [['__scopeId',"data-v-ec684016"]]);

export { Page, Page as default };
