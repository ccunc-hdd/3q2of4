const { computed, reactive, ref, onMounted, resolveComponent, openBlock, createElementBlock, createVNode, withCtx, createElementVNode, toDisplayString, createTextVNode, normalizeClass, createBlock, createCommentVNode, Fragment, renderList, normalizeStyle, nextTick  } = window.__HC_VUE__ || {};
const { useRoute  } = window.__HC_VUE_ROUTER__ || {};

const _export_sfc = (sfc, props) => {
  const target = sfc.__vccOpts || sfc;
  for (const [key, val] of props) {
    target[key] = val;
  }
  return target;
};

const _hoisted_1 = {
  class: "xym-desk",
  "data-page-archetype": "A4"
};
const _hoisted_2 = ["disabled"];
const _hoisted_3 = { class: "xym-summary" };
const _hoisted_4 = { class: "xym-summary__tiles" };
const _hoisted_5 = { class: "xym-tile" };
const _hoisted_6 = { class: "xym-tile__v" };
const _hoisted_7 = { class: "xym-tile xym-tile--run" };
const _hoisted_8 = { class: "xym-tile__v" };
const _hoisted_9 = { class: "xym-tile xym-tile--stop" };
const _hoisted_10 = { class: "xym-tile__v" };
const _hoisted_11 = { class: "xym-tile xym-tile--hour" };
const _hoisted_12 = { class: "xym-tile__v" };
const _hoisted_13 = { class: "xym-summary__meta" };
const _hoisted_14 = { class: "xym-chip xym-chip--plain" };
const _hoisted_15 = { class: "xym-stamp" };
const _hoisted_16 = { class: "xym-tabbar" };
const _hoisted_17 = { class: "xym-list" };
const _hoisted_18 = {
  key: 0,
  class: "xym-skel"
};
const _hoisted_19 = {
  key: 1,
  class: "xym-state"
};
const _hoisted_20 = { class: "xym-state__desc" };
const _hoisted_21 = {
  key: 2,
  class: "xym-state"
};
const _hoisted_22 = { class: "xym-state__title" };
const _hoisted_23 = { class: "xym-state__desc" };
const _hoisted_24 = { class: "xym-state__ops" };
const _hoisted_25 = ["aria-pressed", "onClick"];
const _hoisted_26 = { class: "xym-card__row" };
const _hoisted_27 = { class: "xym-card__name" };
const _hoisted_28 = { class: "xym-card__chapter" };
const _hoisted_29 = { class: "xym-card__bar" };
const _hoisted_30 = { class: "xym-card__foot" };
const _hoisted_31 = { class: "xym-card__pct" };
const _hoisted_32 = { class: "xym-card__hour" };
const _hoisted_33 = { class: "xym-card__time" };
const _hoisted_34 = { class: "xym-card__stop" };
const _hoisted_35 = { class: "xym-list__count" };
const _hoisted_36 = { class: "xym-foot" };
const _hoisted_37 = { class: "xym-foot__pick" };
const _hoisted_38 = { class: "xym-foot__name" };
const _hoisted_39 = { class: "xym-foot__ops" };
const _hoisted_40 = { class: "xym-sheet__head" };
const _hoisted_41 = { class: "xym-sheet__title" };
const _hoisted_42 = { class: "xym-sheet__sub" };
const _hoisted_43 = { class: "xym-sheet__body" };
const _hoisted_44 = {
  key: 0,
  class: "xym-skel"
};
const _hoisted_45 = {
  key: 1,
  class: "xym-state"
};
const _hoisted_46 = { class: "xym-state__desc" };
const _hoisted_47 = {
  key: 2,
  class: "xym-state"
};
const _hoisted_48 = { class: "xym-headcard__row" };
const _hoisted_49 = { class: "xym-headcard__name" };
const _hoisted_50 = { class: "xym-headcard__chapter" };
const _hoisted_51 = { class: "xym-headcard__no" };
const _hoisted_52 = { class: "xym-block" };
const _hoisted_53 = { class: "xym-block" };
const _hoisted_54 = { class: "xym-metrics" };
const _hoisted_55 = { class: "xym-metric xym-metric--main" };
const _hoisted_56 = { class: "xym-metric" };
const _hoisted_57 = {
  key: 0,
  class: "xym-note"
};
const _hoisted_58 = { class: "xym-block" };
const _hoisted_59 = { class: "xym-block__title" };
const _hoisted_60 = { class: "xym-block__tag" };
const _hoisted_61 = {
  key: 0,
  class: "xym-skel"
};
const _hoisted_62 = {
  key: 1,
  class: "xym-state xym-state--inline"
};
const _hoisted_63 = { class: "xym-state__desc" };
const _hoisted_64 = {
  key: 2,
  class: "xym-state xym-state--inline"
};
const _hoisted_65 = {
  key: 3,
  class: "xym-chapters"
};
const _hoisted_66 = ["onClick"];
const _hoisted_67 = { class: "xym-chapter__no" };
const _hoisted_68 = { class: "xym-chapter__main" };
const _hoisted_69 = { class: "xym-chapter__name" };
const _hoisted_70 = { class: "xym-chapter__meta" };
const _hoisted_71 = { class: "xym-chapter__bar" };
const _hoisted_72 = { class: "xym-block" };
const _hoisted_73 = { class: "xym-check__top" };
const _hoisted_74 = { class: "xym-check__res" };
const _hoisted_75 = { class: "xym-check__time" };
const _hoisted_76 = { class: "xym-check__meta" };
const _hoisted_77 = { class: "xym-block" };
const _hoisted_78 = { class: "xym-acts" };
const _hoisted_79 = {
  key: 0,
  class: "xym-note xym-note--warn"
};
const _hoisted_80 = {
  key: 1,
  class: "xym-profile"
};
const _hoisted_81 = { class: "xym-block" };
const _hoisted_82 = { class: "xym-block__title" };
const _hoisted_83 = { class: "xym-block__tag" };
const _hoisted_84 = {
  key: 0,
  class: "xym-skel"
};
const _hoisted_85 = {
  key: 1,
  class: "xym-state xym-state--inline"
};
const _hoisted_86 = { class: "xym-state__desc" };
const _hoisted_87 = {
  key: 2,
  class: "xym-state xym-state--inline"
};
const _hoisted_88 = {
  key: 3,
  class: "xym-line"
};
const _hoisted_89 = { class: "xym-line__main" };
const _hoisted_90 = { class: "xym-line__title" };
const _hoisted_91 = { class: "xym-line__meta" };
const _hoisted_92 = { class: "xym-sheet__head" };
const _hoisted_93 = { class: "xym-sheet__title" };
const _hoisted_94 = { class: "xym-sheet__sub" };
const _hoisted_95 = { class: "xym-sheet__body" };
const _hoisted_96 = { class: "xym-preset" };
const _hoisted_97 = { class: "xym-preset__row" };
const _hoisted_98 = { class: "xym-preset__row" };
const _hoisted_99 = { class: "xym-preset__row" };
const _hoisted_100 = { class: "xym-preset__path" };
const _hoisted_101 = { key: 0 };
const _hoisted_102 = {
  key: 1,
  class: "xym-state xym-state--inline"
};
const _hoisted_103 = { class: "xym-preset" };
const _hoisted_104 = { class: "xym-preset__row" };
const _hoisted_105 = { class: "xym-preset__row" };
const _hoisted_106 = { class: "xym-preset__row" };
const _hoisted_107 = { class: "xym-preset__row" };
const _hoisted_108 = { class: "xym-preset__path" };
const _hoisted_109 = { key: 0 };
const STUDY_TABLE = 'lc_xuexijilu_aqsctrain';
const QUIZ_MODEL = 'lc_xuexiwenda_aqsctrain';
const QUIZ_MODEL_ID = '383956391871778816';
const TARGET_LEARN = 'kczj-xx';
const PAGE_SIZE = 10;
const EVENT_LIMIT = 8;

// 服务编码在源码里各留一条可检索的请求地址：手机版复用 PC 版同一批服务，不新增、不改绑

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


const API = {
  summary: '/api/lc/data-service/xxzx_learn_desk_stat',
  tasks: '/api/lc/data-service/xxzx_learn_desk_queue',
  info: '/api/lc/data-service/xxzx_learn_desk_detail',
  chapters: '/api/lc/data-service/xxzx_learn_desk_chapters',
  events: '/api/lc/data-service/xxzx_learn_desk_timeline'
};

const GROUPS = [
  { key: 'all', label: '全部', countKey: 'task_total' },
  { key: 'learning', label: '学习中', countKey: 'learning_num' },
  { key: 'interrupted', label: '已中断', countKey: 'interrupted_num' },
  { key: 'finished', label: '已完成', countKey: 'finished_num' }
];

const TONE = {
  学习中: 'run',
  已完成: 'done',
  已中断: 'stop',
  已通过: 'done',
  已失败: 'danger',
  已超时: 'danger',
  待校验: 'pending'
};

const route = useRoute();
const appKey = computed(() => {
  const hit = (route.path || '').match(/\/app\/([^/]+)\//);
  return hit ? hit[1] : (window.__HC_APP_ID__ || '')
});

function num(v) {
  const n = Number(v);
  return Number.isFinite(n) ? n : 0
}

function hours(v) {
  const n = Number(v);
  return Number.isFinite(n) ? String(Math.round(n * 10) / 10) : '0'
}

function clampPct(v) {
  const n = num(v);
  return Math.max(0, Math.min(100, Math.round(n)))
}

function isDone(flag) {
  return String(flag) === '1'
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

function fmtMoment(v) {
  if (!v) return ''
  return String(v).replace('T', ' ').slice(0, 16)
}

function toneOf(status) {
  return TONE[status] || 'todo'
}

function nowText() {
  const d = new Date();
  const two = (n) => String(n).padStart(2, '0');
  return `更新 ${two(d.getHours())}:${two(d.getMinutes())}`
}

const identity = reactive({ userId: '', ready: false, error: '' });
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
  pending_question: 0
});

const refreshing = ref(false);
const summaryError = ref(false);
const stampText = ref('');
const searchOpen = ref(false);
const keyword = ref('');
const activeGroup = ref('learning');
const cards = ref([]);
const total = ref(0);
const page = ref(1);
const listLoading = ref(false);
const listFinished = ref(false);
const queueError = ref('');
const selectedId = ref('');
const scrollRef = ref(null);

const detail = ref(null);
const detailLoading = ref(false);
const detailError = ref('');
const chapters = ref([]);
const chapterLoading = ref(false);
const chapterError = ref('');
const events = ref([]);
const eventsLoading = ref(false);
const eventsError = ref('');
const detailOpen = ref(false);
const profileOpen = ref(false);
const acting = ref('');

const summarySeq = ref(0);
const queueSeq = ref(0);
const detailSeq = ref(0);
const chapterSeq = ref(0);
const eventSeq = ref(0);

const panel = reactive({
  show: false,
  kind: '',
  title: '',
  sub: '',
  height: '62%',
  target: '',
  preset: null,
  ready: false
});

const confirm = reactive({ show: false, title: '一键续学', message: '' });
const toast = reactive({ show: false, text: '' });

function notify(text) {
  toast.text = text;
  toast.show = true;
}

const showSkeleton = computed(() => listLoading.value && !cards.value.length);
const selectedCard = computed(() => cards.value.find((c) => String(c.id) === String(selectedId.value)) || null);
const sheetTitle = computed(() => (detail.value ? (detail.value.course_name || '待挂课程') : '学习任务详情'));
const sheetSub = computed(() => (detail.value ? (detail.value.record_no || '记录编号待补') : '按记录号取详情'));

const relationMissing = computed(() => {
  const d = detail.value;
  if (!d) return false
  return d.course_name === '待挂课程' || d.chapter_name === '待挂章节' || !d.chapter_id
});

const canResume = computed(() => {
  const d = detail.value;
  if (!d || acting.value) return false
  return !!d.chapter_id && !relationMissing.value
});

const blockReason = computed(() => {
  const d = detail.value;
  if (!d) return '先选一条任务，续学才会亮'
  if (relationMissing.value) return '课程或章节没挂上，续学已锁'
  if (num(d.interrupt_flag) === 1) return '这条已标中断，续学从断点接着走'
  return ''
});

const completeness = computed(() => {
  const d = detail.value;
  if (!d) return null
  const n = num(d.chapter_count);
  if (!n) return null
  return Math.round((num(d.finished_chapter) / n) * 100)
});

const hoursGap = computed(() => {
  const d = detail.value;
  if (!d) return 0
  const gap = num(d.chapter_hours_total) - num(d.course_valid_hours);
  return gap > 0 ? Math.round(gap * 10) / 10 : 0
});

const checkTone = computed(() => toneOf(detail.value && detail.value.last_check_result));

const countHoursText = computed(() => {
  const d = detail.value;
  if (!d) return '尚无校验'
  const flag = String(d.last_count_hours);
  if (flag === '1') return '该时段计入有效学时'
  if (flag === '0') return '该时段不计有效学时'
  return '计学时口径待校验'
});

const pointRows = computed(() => {
  const d = detail.value;
  if (!d) return []
  return [
    { k: '章节', v: d.chapter_name || '待挂章节' },
    { k: '课件', v: (d.courseware_name || '未挂课件') + (d.courseware_type ? '（' + d.courseware_type + '）' : '') },
    { k: '课件时长', v: num(d.courseware_duration) + ' 分钟' },
    { k: '课程类别', v: d.course_type_name || '未分类' },
    { k: '课程总学时', v: hours(d.total_hours) },
    { k: '章节序号', v: String(num(d.sort_no)) },
    { k: '学习进度', v: num(d.study_progress) + '%' },
    { k: '有效学时', v: hours(d.valid_hours) },
    { k: '上次断点', v: d.last_position || '章首' },
    { k: '开始学习', v: fmtMoment(d.start_time) || '—' },
    { k: '最近学习', v: fmtMoment(d.last_time) || '—' },
    { k: '完成时间', v: isDone(d.finish_flag) ? (fmtMoment(d.finish_time) || '已完成') : '未完成' }
  ]
});

const profileRows = computed(() => {
  const d = detail.value;
  const rate = num(stat.check_total)
    ? `${num(stat.check_pass_rate)}%（${num(stat.check_pass)}/${num(stat.check_total)}）`
    : '暂无校验';
  return [
    { k: '本条有效学时', v: (d ? hours(d.valid_hours) : '0') + ' 学时' },
    { k: '课程章节学时合计', v: (d ? hours(d.chapter_hours_total) : '0') + ' 学时' },
    { k: '章节完成度', v: completeness.value === null ? '—' : completeness.value + '%' },
    { k: '本人校验通过率', v: rate },
    { k: '待回复提问', v: num(stat.pending_question) + ' 条' }
  ]
});

const chapterRows = computed(() => {
  const d = detail.value;
  const hit = chapters.value.find((c) => String(c.chapter_id) === String(panel.preset)) || null;
  const src = hit || chapters.value[0];
  if (!src) return [{ k: '章节', v: '未取到章节信息' }]
  return [
    { k: '章节名', v: src.chapter_name || '待挂章节' },
    { k: '章节序号', v: String(num(src.sort_no)) },
    { k: '课件', v: (src.courseware_name || '未挂课件') + (src.courseware_type ? '（' + src.courseware_type + '）' : '') },
    { k: '章节学时', v: hours(src.chapter_hours) + ' 学时' },
    { k: '学习方式', v: src.study_type || '未设置' },
    { k: '本人进度', v: num(src.study_progress) + '%' },
    { k: '是否完成', v: isDone(src.finish_flag) ? '已完成' : '未完成' },
    { k: '章节状态', v: src.chapter_status || '未设置' },
    { k: '最近学习', v: fmtMoment(src.last_time) || '—' },
    { k: '所属课程', v: d ? (d.course_name || '待挂课程') : '—' }
  ]
});

const checkRows = computed(() => {
  const d = detail.value;
  if (!d) return [{ k: '校验', v: '未取到校验信息' }]
  return [
    { k: '校验结果', v: d.last_check_result || '尚未校验' },
    { k: '校验时间', v: fmtMoment(d.last_check_time) || '尚无记录' },
    { k: '连续失败', v: num(d.last_fail_count) + ' 次' },
    { k: '计学时', v: countHoursText.value },
    { k: '所属课程', v: d.course_name || '待挂课程' },
    { k: '所属章节', v: d.chapter_name || '待挂章节' },
    { k: '记录编号', v: d.record_no || '—' }
  ]
});

const emptyTitle = computed(() => {
  if (keyword.value) return `没有匹配「${keyword.value}」的任务`
  if (activeGroup.value === 'learning') return '这一组暂时没有任务'
  if (activeGroup.value === 'interrupted') return '这一组没有中断的任务'
  if (activeGroup.value === 'finished') return '这一组没有完成的任务'
  return '名下还没有学习任务'
});

const emptyDesc = computed(() => {
  if (keyword.value) return '换个课程名、章节名或记录编号再搜'
  if (activeGroup.value === 'learning') return '切到「全部」能看到已完成与已中断'
  return '任务由课程分配产生，课程维度去「我的课程」看'
});

function readIdentity() {
  identity.error = '';
  return request({ url: '/getInfo', method: 'get' })
    .then((res) => {
      const body = res && res.data && res.data.user ? res.data : res;
      const user = (body && body.user) || {};
      identity.userId = user.id || user.userId || '';
      if (!identity.userId) {
        identity.ready = false;
        identity.error = '没识别到登录用户，本页不展示任何学习任务，请重新登录';
        return false
      }
      identity.ready = true;
      return true
    })
    .catch((err) => {
      identity.ready = false;
      identity.error = (err && err.message) || '登录信息读取失败';
      return false
    })
}

function fetchSummary() {
  if (!identity.userId) return Promise.resolve()
  const seq = ++summarySeq.value;
  summaryError.value = false;
  return callService(API.summary, { userId: identity.userId })
    .then((data) => {
      if (seq !== summarySeq.value) return
      const row = pickRow(data);
      if (!row) return
      stat.task_total = num(row.task_total);
      stat.learning_num = num(row.learning_num);
      stat.interrupted_num = num(row.interrupted_num);
      stat.finished_num = num(row.finished_num);
      stat.valid_hours_total = num(row.valid_hours_total);
      stat.check_total = num(row.check_total);
      stat.check_pass = num(row.check_pass);
      stat.check_pass_rate = num(row.check_pass_rate);
      stat.check_abnormal = num(row.check_abnormal);
      stat.pending_question = num(row.pending_question);
    })
    .catch(() => {
      if (seq === summarySeq.value) summaryError.value = true;
    })
}

function fetchTaskPage(seq, pageNo) {
  if (!identity.userId) {
    listFinished.value = true;
    return Promise.resolve()
  }
  return callService(API.tasks, {
    userId: identity.userId,
    group: activeGroup.value === 'all' ? '' : activeGroup.value,
    keyword: keyword.value,
    page: pageNo,
    perPage: PAGE_SIZE
  })
    .then((data) => {
      if (seq !== queueSeq.value) return
      const rows = pickRows(data);
      total.value = num(data && data.total !== undefined ? data.total : rows.length);
      cards.value = pageNo === 1 ? rows : cards.value.concat(rows);
      page.value = pageNo + 1;
      listFinished.value = rows.length === 0 || cards.value.length >= total.value;
      queueError.value = '';
      if (pageNo === 1) autoPick();
    })
    .catch((err) => {
      if (seq !== queueSeq.value) return
      listFinished.value = true;
      queueError.value = (err && err.message) || '待办队列加载失败';
      if (pageNo === 1) {
        cards.value = [];
        total.value = 0;
        resetTaskPanel();
      }
    })
}

function reloadQueue() {
  const seq = ++queueSeq.value;
  page.value = 1;
  cards.value = [];
  total.value = 0;
  queueError.value = '';
  listFinished.value = false;
  listLoading.value = true;
  return fetchTaskPage(seq, 1).finally(() => {
    if (seq === queueSeq.value) listLoading.value = false;
  })
}

function loadMore() {
  if (listLoading.value || listFinished.value) {
    listLoading.value = false;
    return
  }
  const seq = queueSeq.value;
  listLoading.value = true;
  fetchTaskPage(seq, page.value).finally(() => {
    if (seq === queueSeq.value) listLoading.value = false;
  });
}

function autoPick() {
  if (!cards.value.length) {
    selectedId.value = '';
    resetTaskPanel();
    return
  }
  const keep = cards.value.find((c) => String(c.id) === String(selectedId.value));
  chooseTask(keep || cards.value[0]);
}

function chooseTask(card) {
  if (!card) return
  selectedId.value = String(card.id);
  profileOpen.value = false;
  detail.value = null;
  detailError.value = '';
  chapters.value = [];
  chapterError.value = '';
  events.value = [];
  eventsError.value = '';
  fetchTaskInfo(card.id);
  fetchEvents(card.id);
}

function resetTaskPanel() {
  detail.value = null;
  detailError.value = '';
  chapters.value = [];
  chapterError.value = '';
  events.value = [];
  eventsError.value = '';
  profileOpen.value = false;
}

function fetchTaskInfo(recordId) {
  if (!identity.userId) return Promise.resolve()
  const seq = ++detailSeq.value;
  detailLoading.value = true;
  detailError.value = '';
  chapters.value = [];
  chapterError.value = '';
  return callService(API.info, { userId: identity.userId, recordId })
    .then((data) => {
      if (seq !== detailSeq.value) return
      detail.value = pickRow(data);
      if (!detail.value) return
      fetchChapters(recordId);
    })
    .catch((err) => {
      if (seq !== detailSeq.value) return
      detail.value = null;
      detailError.value = (err && err.message) || '任务详情加载失败';
    })
    .finally(() => {
      if (seq === detailSeq.value) detailLoading.value = false;
    })
}

function fetchChapters(recordId) {
  if (!identity.userId) return Promise.resolve()
  const seq = ++chapterSeq.value;
  chapterLoading.value = true;
  chapterError.value = '';
  return callService(API.chapters, { userId: identity.userId, recordId })
    .then((data) => {
      if (seq !== chapterSeq.value) return
      chapters.value = pickRows(data);
    })
    .catch((err) => {
      if (seq !== chapterSeq.value) return
      chapters.value = [];
      chapterError.value = (err && err.message) || '章节清单加载失败';
    })
    .finally(() => {
      if (seq === chapterSeq.value) chapterLoading.value = false;
    })
}

function fetchEvents(recordId) {
  if (!identity.userId) return Promise.resolve()
  const seq = ++eventSeq.value;
  eventsLoading.value = true;
  eventsError.value = '';
  return callService(API.events, { userId: identity.userId, recordId })
    .then((data) => {
      if (seq !== eventSeq.value) return
      events.value = pickRows(data).slice(0, EVENT_LIMIT);
    })
    .catch((err) => {
      if (seq !== eventSeq.value) return
      events.value = [];
      eventsError.value = (err && err.message) || '时间轴加载失败';
    })
    .finally(() => {
      if (seq === eventSeq.value) eventsLoading.value = false;
    })
}

function reloadDetail() {
  if (selectedId.value) fetchTaskInfo(selectedId.value);
}

function reloadChapters() {
  if (selectedId.value) fetchChapters(selectedId.value);
}

function reloadEvents() {
  if (selectedId.value) fetchEvents(selectedId.value);
}

let lastGroup = 'learning';

function onGroupChange(name) {
  if (name === lastGroup) return
  lastGroup = name;
  page.value = 1;
  listFinished.value = false;
  reloadQueue();
}

function switchGroup(key) {
  activeGroup.value = key;
  lastGroup = key;
  page.value = 1;
  listFinished.value = false;
  reloadQueue();
}

function applySearch() {
  page.value = 1;
  reloadQueue();
}

function clearKeyword() {
  keyword.value = '';
  applySearch();
}

function toggleSearch() {
  searchOpen.value = !searchOpen.value;
  if (searchOpen.value) {
    nextTick(() => {
      const box = scrollRef.value && scrollRef.value.querySelector('input');
      if (box) box.focus();
    });
  }
}

function openDetail() {
  if (!selectedCard.value) return
  detailOpen.value = true;
  if (!detail.value && !detailLoading.value) fetchTaskInfo(selectedCard.value.id);
}

function openChapter(chapterId) {
  if (!chapterId) return
  panel.kind = 'chapter';
  panel.title = '章节信息';
  panel.sub = '只读，字段取自学习记录里的章节';
  panel.height = '66%';
  panel.preset = String(chapterId);
  panel.ready = false;
  panel.show = true;
}

function openCheck() {
  const d = detail.value;
  if (!d || !d.last_check_id) return
  panel.kind = 'check';
  panel.title = '最近一次校验';
  panel.sub = (d.last_check_result || '尚未校验') + ' · ' + (fmtMoment(d.last_check_time) || '时间待补');
  panel.height = '62%';
  panel.preset = String(d.last_check_id);
  panel.ready = false;
  panel.show = true;
}

function openQuestion() {
  const d = detail.value;
  if (!d) return
  panel.kind = 'question';
  panel.title = '我要提问';
  panel.sub = '课程与章节已按当前任务预填';
  panel.height = '60%';
  panel.target = `/app/${appKey.value}/mobile/dynamic/${QUIZ_MODEL}/form`;
  panel.preset = { course_ref: d.course_id, chapter_ref: d.chapter_id, expect_answerer: '' };
  panel.ready = false;
  panel.show = true;
  probeForm().then((ok) => {
    panel.ready = ok;
    if (ok) panel.height = '86%';
  });
}

// 目标页是否已发布：用 page/source/list 探（命中=有手机版记录），不走 registry 的 500 + 全局错误提示
function probePage(code, modelId) {
  const params = { pageCode: code, terminalType: 'mobile' };
  if (modelId) params.modelId = modelId;
  return request({ url: '/api/lowcode/page/source/list', method: 'get', params })
    .then((res) => {
      if (!res) return false
      // 该接口直接返回 {total, rows}（不像多数接口包 code/data），两种形态都兼容
      const data = res.data && typeof res.data === 'object' ? res.data : res;
      const total = data.total !== undefined ? data.total : (Array.isArray(data) ? data.length : 0);
      return Number(total) > 0
    })
    .catch(() => false)
}

function probeForm() {
  return probePage('form', QUIZ_MODEL_ID)
}

function afterQuestion() {
  panel.show = false;
  notify('提问已提交');
  fetchSummary();
  if (selectedId.value) fetchEvents(selectedId.value);
}

function askResume() {
  const d = detail.value;
  if (!d) return
  const query = `recordId=${encodeURIComponent(d.id || '')}&chapterRef=${encodeURIComponent(d.chapter_id || '')}&position=${encodeURIComponent(d.last_position || '')}`;
  panel.target = `/app/${appKey.value}/mobile/dynamic/${STUDY_TABLE}/${TARGET_LEARN}?${query}`;
  confirm.title = '一键续学';
  confirm.message = `从断点「${d.last_position || '章首'}」接着学；回来本页按库重新取进度。`;
  confirm.show = true;
}

function doResumeConfirm() {
  acting.value = 'resume';
  panel.kind = 'resume';
  panel.title = '续学目标';
  panel.sub = '断点参数已按当前记录备好';
  panel.height = '58%';
  panel.ready = false;
  panel.show = true;
  probePage(TARGET_LEARN).then((ok) => {
    panel.ready = ok;
    panel.height = ok ? '92%' : '58%';
    acting.value = '';
  });
}

function afterResume() {
  panel.show = false;
  notify('已按库刷新');
  if (selectedId.value) {
    fetchTaskInfo(selectedId.value);
    fetchEvents(selectedId.value);
  }
  fetchSummary();
  reloadQueue();
}

function refreshAll() {
  if (refreshing.value) return
  refreshing.value = true;
  const ready = identity.userId ? Promise.resolve(true) : readIdentity();
  ready
    .then((ok) => {
      if (!ok) return null
      return fetchSummary().then(() => reloadQueue())
    })
    .finally(() => {
      refreshing.value = false;
      stampText.value = nowText();
    });
}

onMounted(() => {
  stampText.value = nowText();
  refreshing.value = true;
  readIdentity()
    .then((ok) => {
      if (!ok) return null
      return fetchSummary().then(() => reloadQueue())
    })
    .finally(() => {
      refreshing.value = false;
    });
});

return (_ctx, _cache) => {
  const _component_van_icon = resolveComponent("van-icon");
  const _component_van_nav_bar = resolveComponent("van-nav-bar");
  const _component_van_notice_bar = resolveComponent("van-notice-bar");
  const _component_van_search = resolveComponent("van-search");
  const _component_van_tab = resolveComponent("van-tab");
  const _component_van_tabs = resolveComponent("van-tabs");
  const _component_van_button = resolveComponent("van-button");
  const _component_van_list = resolveComponent("van-list");
  const _component_van_cell = resolveComponent("van-cell");
  const _component_van_cell_group = resolveComponent("van-cell-group");
  const _component_van_popup = resolveComponent("van-popup");
  const _component_dynamic_renderer = resolveComponent("dynamic-renderer");
  const _component_van_dialog = resolveComponent("van-dialog");
  const _component_van_toast = resolveComponent("van-toast");

  return (openBlock(), createElementBlock("div", _hoisted_1, [
    createVNode(_component_van_nav_bar, {
      class: "xym-nav",
      title: "学员学习",
      border: false
    }, {
      left: withCtx(() => [...(_cache[11] || (_cache[11] = [
        createElementVNode("span", { class: "xym-nav__sub" }, "我的待办", -1)
      ]))]),
      right: withCtx(() => [
        createElementVNode("button", {
          class: "xym-icon",
          type: "button",
          "aria-label": "搜索任务",
          onClick: toggleSearch
        }, [
          createVNode(_component_van_icon, {
            name: "search",
            size: "20"
          })
        ]),
        createElementVNode("button", {
          class: "xym-icon",
          type: "button",
          "aria-label": "刷新数据",
          disabled: refreshing.value,
          onClick: refreshAll
        }, [
          createVNode(_component_van_icon, {
            name: "replay",
            size: "20"
          })
        ], 8, _hoisted_2)
      ]),
      _: 1
    }),
    createElementVNode("div", {
      ref_key: "scrollRef",
      ref: scrollRef,
      class: "xym-scroll"
    }, [
      createElementVNode("section", _hoisted_3, [
        createElementVNode("div", _hoisted_4, [
          createElementVNode("div", _hoisted_5, [
            _cache[12] || (_cache[12] = createElementVNode("span", { class: "xym-tile__k" }, "待办任务", -1)),
            createElementVNode("b", _hoisted_6, toDisplayString(num(stat.task_total)), 1)
          ]),
          createElementVNode("div", _hoisted_7, [
            _cache[13] || (_cache[13] = createElementVNode("span", { class: "xym-tile__k" }, "学习中", -1)),
            createElementVNode("b", _hoisted_8, toDisplayString(num(stat.learning_num)), 1)
          ]),
          createElementVNode("div", _hoisted_9, [
            _cache[14] || (_cache[14] = createElementVNode("span", { class: "xym-tile__k" }, "已中断", -1)),
            createElementVNode("b", _hoisted_10, toDisplayString(num(stat.interrupted_num)), 1)
          ]),
          createElementVNode("div", _hoisted_11, [
            _cache[16] || (_cache[16] = createElementVNode("span", { class: "xym-tile__k" }, "有效学时", -1)),
            createElementVNode("b", _hoisted_12, [
              createTextVNode(toDisplayString(hours(stat.valid_hours_total)), 1),
              _cache[15] || (_cache[15] = createElementVNode("i", null, "h", -1))
            ])
          ])
        ]),
        createElementVNode("div", _hoisted_13, [
          createElementVNode("span", {
            class: normalizeClass(["xym-chip", { 'is-warn': num(stat.pending_question) > 0 }])
          }, [
            createVNode(_component_van_icon, {
              name: "comment-o",
              size: "12"
            }),
            createTextVNode(" 待回复 " + toDisplayString(num(stat.pending_question)), 1)
          ], 2),
          createElementVNode("span", _hoisted_14, "校验通过 " + toDisplayString(num(stat.check_pass)) + "/" + toDisplayString(num(stat.check_total)), 1),
          createElementVNode("span", _hoisted_15, toDisplayString(stampText.value), 1)
        ])
      ]),
      (identity.error)
        ? (openBlock(), createBlock(_component_van_notice_bar, {
            key: 0,
            class: "xym-notice",
            color: "#8a4b12",
            background: "#fdf1e3",
            "left-icon": "warning-o",
            scrollable: false,
            text: identity.error
          }, null, 8, ["text"]))
        : createCommentVNode("", true),
      (summaryError.value)
        ? (openBlock(), createBlock(_component_van_notice_bar, {
            key: 1,
            class: "xym-notice",
            color: "#9b2c2c",
            background: "#fdecec",
            "left-icon": "warning-o",
            scrollable: false,
            text: "概览数字未能更新，列表仍按上一次结果展示；可点右上刷新重试"
          }))
        : createCommentVNode("", true),
      (searchOpen.value)
        ? (openBlock(), createBlock(_component_van_search, {
            key: 2,
            modelValue: keyword.value,
            "onUpdate:modelValue": _cache[0] || (_cache[0] = $event => ((keyword).value = $event)),
            class: "xym-search",
            shape: "round",
            placeholder: "课程 / 章节 / 记录编号",
            "show-action": "",
            onSearch: applySearch,
            onClear: applySearch
          }, {
            action: withCtx(() => [
              createElementVNode("button", {
                class: "xym-search__btn",
                type: "button",
                onClick: applySearch
              }, "检索")
            ]),
            _: 1
          }, 8, ["modelValue"]))
        : createCommentVNode("", true),
      createElementVNode("div", _hoisted_16, [
        createVNode(_component_van_tabs, {
          active: activeGroup.value,
          "onUpdate:active": _cache[1] || (_cache[1] = $event => ((activeGroup).value = $event)),
          class: "xym-tabs",
          shrink: "",
          color: "#1B5FA8",
          "title-active-color": "#1B5FA8",
          onChange: onGroupChange
        }, {
          default: withCtx(() => [
            (openBlock(), createElementBlock(Fragment, null, renderList(GROUPS, (tab) => {
              return createVNode(_component_van_tab, {
                key: tab.key,
                name: tab.key,
                title: tab.label + ' ' + num(stat[tab.countKey])
              }, null, 8, ["name", "title"])
            }), 64))
          ]),
          _: 1
        }, 8, ["active"])
      ]),
      createElementVNode("div", _hoisted_17, [
        (showSkeleton.value)
          ? (openBlock(), createElementBlock("div", _hoisted_18, [
              (openBlock(), createElementBlock(Fragment, null, renderList(3, (n) => {
                return createElementVNode("div", {
                  key: 'sk' + n,
                  class: "xym-skel__card"
                })
              }), 64))
            ]))
          : (queueError.value && !cards.value.length)
            ? (openBlock(), createElementBlock("div", _hoisted_19, [
                createVNode(_component_van_icon, {
                  name: "warning-o",
                  size: "30",
                  color: "#C24B4B"
                }),
                _cache[18] || (_cache[18] = createElementVNode("p", { class: "xym-state__title" }, "待办没取到", -1)),
                createElementVNode("p", _hoisted_20, toDisplayString(queueError.value), 1),
                createVNode(_component_van_button, {
                  class: "xym-state__btn",
                  round: "",
                  type: "primary",
                  size: "small",
                  onClick: reloadQueue
                }, {
                  default: withCtx(() => [...(_cache[17] || (_cache[17] = [
                    createTextVNode("重试", -1)
                  ]))]),
                  _: 1
                })
              ]))
            : (!cards.value.length)
              ? (openBlock(), createElementBlock("div", _hoisted_21, [
                  createVNode(_component_van_icon, {
                    name: "notes-o",
                    size: "30",
                    color: "#B9C4D4"
                  }),
                  createElementVNode("p", _hoisted_22, toDisplayString(emptyTitle.value), 1),
                  createElementVNode("p", _hoisted_23, toDisplayString(emptyDesc.value), 1),
                  createElementVNode("div", _hoisted_24, [
                    createVNode(_component_van_button, {
                      class: "xym-state__btn",
                      round: "",
                      size: "small",
                      onClick: reloadQueue
                    }, {
                      default: withCtx(() => [...(_cache[19] || (_cache[19] = [
                        createTextVNode("刷新", -1)
                      ]))]),
                      _: 1
                    }),
                    (activeGroup.value !== 'all')
                      ? (openBlock(), createBlock(_component_van_button, {
                          key: 0,
                          class: "xym-state__btn",
                          round: "",
                          size: "small",
                          type: "primary",
                          plain: "",
                          onClick: _cache[2] || (_cache[2] = $event => (switchGroup('all')))
                        }, {
                          default: withCtx(() => [...(_cache[20] || (_cache[20] = [
                            createTextVNode("切到全部", -1)
                          ]))]),
                          _: 1
                        }))
                      : (keyword.value)
                        ? (openBlock(), createBlock(_component_van_button, {
                            key: 1,
                            class: "xym-state__btn",
                            round: "",
                            size: "small",
                            plain: "",
                            onClick: clearKeyword
                          }, {
                            default: withCtx(() => [...(_cache[21] || (_cache[21] = [
                              createTextVNode("清除检索", -1)
                            ]))]),
                            _: 1
                          }))
                        : createCommentVNode("", true)
                  ])
                ]))
              : (openBlock(), createElementBlock(Fragment, { key: 3 }, [
                  (openBlock(true), createElementBlock(Fragment, null, renderList(cards.value, (card) => {
                    return (openBlock(), createElementBlock("div", {
                      key: card.id,
                      class: normalizeClass(["xym-card", { 'is-on': String(card.id) === String(selectedId.value) }]),
                      role: "button",
                      "aria-pressed": String(card.id) === String(selectedId.value),
                      onClick: $event => (chooseTask(card))
                    }, [
                      createElementVNode("div", _hoisted_26, [
                        createElementVNode("span", _hoisted_27, toDisplayString(card.course_name || '待挂课程'), 1),
                        createElementVNode("span", {
                          class: normalizeClass(["xym-tag", 'xym-tag--' + toneOf(card.study_status)])
                        }, toDisplayString(card.study_status || '未设置'), 3)
                      ]),
                      createElementVNode("p", _hoisted_28, toDisplayString(card.chapter_name || '待挂章节'), 1),
                      createElementVNode("div", _hoisted_29, [
                        createElementVNode("i", {
                          style: normalizeStyle({ width: clampPct(card.study_progress) + '%' })
                        }, null, 4)
                      ]),
                      createElementVNode("div", _hoisted_30, [
                        createElementVNode("span", _hoisted_31, toDisplayString(num(card.study_progress)) + "%", 1),
                        createElementVNode("span", _hoisted_32, toDisplayString(hours(card.valid_hours)) + " 学时", 1),
                        createElementVNode("span", _hoisted_33, toDisplayString(fmtMoment(card.last_time)), 1)
                      ]),
                      createElementVNode("div", _hoisted_34, [
                        _cache[22] || (_cache[22] = createTextVNode(" 断点 ", -1)),
                        createElementVNode("b", null, toDisplayString(card.last_position || '章首'), 1)
                      ])
                    ], 10, _hoisted_25))
                  }), 128)),
                  createVNode(_component_van_list, {
                    loading: listLoading.value,
                    "onUpdate:loading": _cache[3] || (_cache[3] = $event => ((listLoading).value = $event)),
                    finished: listFinished.value,
                    "immediate-check": false,
                    offset: 120,
                    "finished-text": "没有更多了",
                    "loading-text": "正在加载…",
                    onLoad: loadMore
                  }, null, 8, ["loading", "finished"]),
                  createElementVNode("p", _hoisted_35, "已加载 " + toDisplayString(cards.value.length) + " / 共 " + toDisplayString(total.value) + " 条", 1)
                ], 64))
      ])
    ], 512),
    createElementVNode("footer", _hoisted_36, [
      createElementVNode("div", _hoisted_37, [
        _cache[23] || (_cache[23] = createElementVNode("span", { class: "xym-foot__label" }, "当前任务", -1)),
        createElementVNode("b", _hoisted_38, toDisplayString(selectedCard.value ? (selectedCard.value.course_name || '待挂课程') : '未选择'), 1)
      ]),
      createElementVNode("div", _hoisted_39, [
        createVNode(_component_van_button, {
          class: "xym-foot__btn",
          round: "",
          size: "small",
          disabled: !selectedCard.value,
          onClick: openDetail
        }, {
          default: withCtx(() => [...(_cache[24] || (_cache[24] = [
            createTextVNode("任务详情", -1)
          ]))]),
          _: 1
        }, 8, ["disabled"]),
        createVNode(_component_van_button, {
          class: "xym-foot__btn xym-foot__btn--main",
          round: "",
          size: "small",
          type: "primary",
          loading: acting.value === 'resume',
          disabled: !canResume.value,
          onClick: askResume
        }, {
          default: withCtx(() => [...(_cache[25] || (_cache[25] = [
            createTextVNode("一键续学", -1)
          ]))]),
          _: 1
        }, 8, ["loading", "disabled"])
      ])
    ]),
    createVNode(_component_van_popup, {
      show: detailOpen.value,
      "onUpdate:show": _cache[7] || (_cache[7] = $event => ((detailOpen).value = $event)),
      class: "xym-sheet",
      position: "bottom",
      round: "",
      closeable: "",
      style: { height: '92%' },
      "safe-area-inset-bottom": true
    }, {
      default: withCtx(() => [
        createElementVNode("div", _hoisted_40, [
          createElementVNode("h2", _hoisted_41, toDisplayString(sheetTitle.value), 1),
          createElementVNode("p", _hoisted_42, toDisplayString(sheetSub.value), 1)
        ]),
        createElementVNode("div", _hoisted_43, [
          (detailLoading.value && !detail.value)
            ? (openBlock(), createElementBlock("div", _hoisted_44, [
                (openBlock(), createElementBlock(Fragment, null, renderList(4, (n) => {
                  return createElementVNode("div", {
                    key: 'ds' + n,
                    class: "xym-skel__card"
                  })
                }), 64))
              ]))
            : (detailError.value)
              ? (openBlock(), createElementBlock("div", _hoisted_45, [
                  createVNode(_component_van_icon, {
                    name: "warning-o",
                    size: "28",
                    color: "#C24B4B"
                  }),
                  _cache[27] || (_cache[27] = createElementVNode("p", { class: "xym-state__title" }, "任务详情没取到", -1)),
                  createElementVNode("p", _hoisted_46, toDisplayString(detailError.value), 1),
                  createVNode(_component_van_button, {
                    class: "xym-state__btn",
                    round: "",
                    size: "small",
                    onClick: reloadDetail
                  }, {
                    default: withCtx(() => [...(_cache[26] || (_cache[26] = [
                      createTextVNode("重试", -1)
                    ]))]),
                    _: 1
                  })
                ]))
              : (!detail.value)
                ? (openBlock(), createElementBlock("div", _hoisted_47, [
                    createVNode(_component_van_icon, {
                      name: "point-gift-o",
                      size: "28",
                      color: "#B9C4D4"
                    }),
                    _cache[28] || (_cache[28] = createElementVNode("p", { class: "xym-state__title" }, "先选一条任务", -1)),
                    _cache[29] || (_cache[29] = createElementVNode("p", { class: "xym-state__desc" }, "回到列表点任意一张待办卡，这里显示章节进度、学时与断点", -1))
                  ]))
                : (openBlock(), createElementBlock(Fragment, { key: 3 }, [
                    createElementVNode("div", {
                      class: normalizeClass(["xym-headcard", 'xym-headcard--' + toneOf(detail.value.study_status)])
                    }, [
                      createElementVNode("div", _hoisted_48, [
                        createElementVNode("h3", _hoisted_49, toDisplayString(detail.value.course_name || '待挂课程'), 1),
                        createElementVNode("span", {
                          class: normalizeClass(["xym-tag", 'xym-tag--' + toneOf(detail.value.study_status)])
                        }, toDisplayString(detail.value.study_status || '未设置'), 3)
                      ]),
                      createElementVNode("p", _hoisted_50, toDisplayString(detail.value.chapter_name || '待挂章节'), 1),
                      createElementVNode("p", _hoisted_51, "记录 " + toDisplayString(detail.value.record_no || '—'), 1)
                    ], 2),
                    (relationMissing.value)
                      ? (openBlock(), createBlock(_component_van_notice_bar, {
                          key: 0,
                          class: "xym-notice",
                          color: "#8a4b12",
                          background: "#fdf1e3",
                          "left-icon": "warning-o",
                          scrollable: false,
                          text: "课程或章节未挂上，续学已锁定；关系补齐后自动可用"
                        }))
                      : createCommentVNode("", true),
                    createElementVNode("section", _hoisted_52, [
                      _cache[31] || (_cache[31] = createElementVNode("h4", { class: "xym-block__title" }, "任务要点", -1)),
                      createVNode(_component_van_cell_group, {
                        class: "xym-cells",
                        border: false
                      }, {
                        default: withCtx(() => [
                          (openBlock(true), createElementBlock(Fragment, null, renderList(pointRows.value, (row) => {
                            return (openBlock(), createBlock(_component_van_cell, {
                              key: row.k,
                              title: row.k,
                              value: row.v,
                              "value-class": row.warn ? 'xym-cellv--warn' : ''
                            }, null, 8, ["title", "value", "value-class"]))
                          }), 128))
                        ]),
                        _: 1
                      }),
                      createVNode(_component_van_button, {
                        class: "xym-inline-btn",
                        round: "",
                        size: "small",
                        disabled: !detail.value.chapter_id,
                        onClick: _cache[4] || (_cache[4] = $event => (openChapter(detail.value.chapter_id)))
                      }, {
                        default: withCtx(() => [...(_cache[30] || (_cache[30] = [
                          createTextVNode(" 查看章节 ", -1)
                        ]))]),
                        _: 1
                      }, 8, ["disabled"])
                    ]),
                    createElementVNode("section", _hoisted_53, [
                      _cache[35] || (_cache[35] = createElementVNode("h4", { class: "xym-block__title" }, "学时与完成度", -1)),
                      createElementVNode("div", _hoisted_54, [
                        createElementVNode("div", _hoisted_55, [
                          createElementVNode("b", null, toDisplayString(hours(detail.value.valid_hours)), 1),
                          _cache[32] || (_cache[32] = createElementVNode("span", null, "本条有效学时", -1))
                        ]),
                        createElementVNode("div", {
                          class: normalizeClass(["xym-metric", { 'is-warn': hoursGap.value > 0 }])
                        }, [
                          createElementVNode("b", null, toDisplayString(hours(detail.value.course_valid_hours)), 1),
                          _cache[33] || (_cache[33] = createElementVNode("span", null, "课程合计", -1))
                        ], 2),
                        createElementVNode("div", _hoisted_56, [
                          createElementVNode("b", null, toDisplayString(hours(detail.value.chapter_hours_total)), 1),
                          _cache[34] || (_cache[34] = createElementVNode("span", null, "章节学时合计", -1))
                        ]),
                        createElementVNode("div", {
                          class: normalizeClass(["xym-metric", { 'is-warn': completeness.value === null }])
                        }, [
                          createElementVNode("b", null, toDisplayString(completeness.value === null ? '—' : completeness.value + '%'), 1),
                          createElementVNode("span", null, "完成 " + toDisplayString(num(detail.value.finished_chapter)) + "/" + toDisplayString(num(detail.value.chapter_count)) + " 章", 1)
                        ], 2)
                      ]),
                      (hoursGap.value > 0)
                        ? (openBlock(), createElementBlock("p", _hoisted_57, " 距章节学时合计还差 " + toDisplayString(hoursGap.value) + " 学时；完成度按已完成章节数换算，没有章节时分母记 0 显示「—」。 ", 1))
                        : createCommentVNode("", true)
                    ]),
                    createElementVNode("section", _hoisted_58, [
                      createElementVNode("h4", _hoisted_59, [
                        _cache[36] || (_cache[36] = createTextVNode(" 章节进度 ", -1)),
                        createElementVNode("span", _hoisted_60, "已完成 " + toDisplayString(num(detail.value.finished_chapter)) + "/" + toDisplayString(num(detail.value.chapter_count)), 1)
                      ]),
                      (chapterLoading.value)
                        ? (openBlock(), createElementBlock("div", _hoisted_61, [
                            (openBlock(), createElementBlock(Fragment, null, renderList(2, (n) => {
                              return createElementVNode("div", {
                                key: 'cs' + n,
                                class: "xym-skel__row"
                              })
                            }), 64))
                          ]))
                        : (chapterError.value)
                          ? (openBlock(), createElementBlock("div", _hoisted_62, [
                              createElementVNode("p", _hoisted_63, "章节没取到：" + toDisplayString(chapterError.value), 1),
                              createVNode(_component_van_button, {
                                class: "xym-state__btn",
                                round: "",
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
                            ? (openBlock(), createElementBlock("div", _hoisted_64, [...(_cache[38] || (_cache[38] = [
                                createElementVNode("p", { class: "xym-state__desc" }, "这门课还没挂章节", -1)
                              ]))]))
                            : (openBlock(), createElementBlock("ul", _hoisted_65, [
                                (openBlock(true), createElementBlock(Fragment, null, renderList(chapters.value, (item) => {
                                  return (openBlock(), createElementBlock("li", {
                                    key: item.chapter_id,
                                    class: normalizeClass(["xym-chapter", { 'is-here': String(item.chapter_id) === String(detail.value.chapter_id) }]),
                                    onClick: $event => (openChapter(item.chapter_id))
                                  }, [
                                    createElementVNode("span", _hoisted_67, toDisplayString(num(item.sort_no)), 1),
                                    createElementVNode("div", _hoisted_68, [
                                      createElementVNode("p", _hoisted_69, toDisplayString(item.chapter_name || '待挂章节'), 1),
                                      createElementVNode("p", _hoisted_70, toDisplayString(item.courseware_type || '课件') + " · " + toDisplayString(hours(item.chapter_hours)) + " 学时 · 进度 " + toDisplayString(num(item.study_progress)) + "% ", 1),
                                      createElementVNode("div", _hoisted_71, [
                                        createElementVNode("i", {
                                          style: normalizeStyle({ width: clampPct(item.study_progress) + '%' })
                                        }, null, 4)
                                      ])
                                    ]),
                                    createElementVNode("span", {
                                      class: normalizeClass(["xym-tag xym-tag--mini", isDone(item.finish_flag) ? 'xym-tag--done' : 'xym-tag--todo'])
                                    }, toDisplayString(isDone(item.finish_flag) ? '已完成' : '未完成'), 3)
                                  ], 10, _hoisted_66))
                                }), 128))
                              ]))
                    ]),
                    createElementVNode("section", _hoisted_72, [
                      _cache[40] || (_cache[40] = createElementVNode("h4", { class: "xym-block__title" }, "校验情况", -1)),
                      createElementVNode("div", {
                        class: normalizeClass(["xym-check", 'xym-check--' + checkTone.value])
                      }, [
                        createElementVNode("div", _hoisted_73, [
                          createElementVNode("b", _hoisted_74, toDisplayString(detail.value.last_check_result || '尚未校验'), 1),
                          createElementVNode("span", _hoisted_75, toDisplayString(fmtMoment(detail.value.last_check_time) || '无记录'), 1)
                        ]),
                        createElementVNode("p", _hoisted_76, "连挂 " + toDisplayString(num(detail.value.last_fail_count)) + " 次 · " + toDisplayString(countHoursText.value), 1),
                        createVNode(_component_van_button, {
                          class: "xym-inline-btn",
                          round: "",
                          size: "small",
                          disabled: !detail.value.last_check_id,
                          onClick: openCheck
                        }, {
                          default: withCtx(() => [...(_cache[39] || (_cache[39] = [
                            createTextVNode(" 查看校验 ", -1)
                          ]))]),
                          _: 1
                        }, 8, ["disabled"])
                      ], 2)
                    ]),
                    createElementVNode("section", _hoisted_77, [
                      _cache[45] || (_cache[45] = createElementVNode("h4", { class: "xym-block__title" }, "下一步", -1)),
                      createElementVNode("div", _hoisted_78, [
                        createVNode(_component_van_button, {
                          class: "xym-act xym-act--main",
                          round: "",
                          type: "primary",
                          loading: acting.value === 'resume',
                          disabled: !canResume.value,
                          onClick: askResume
                        }, {
                          default: withCtx(() => [...(_cache[41] || (_cache[41] = [
                            createTextVNode("一键续学", -1)
                          ]))]),
                          _: 1
                        }, 8, ["loading", "disabled"]),
                        createVNode(_component_van_button, {
                          class: "xym-act",
                          round: "",
                          disabled: !detail.value,
                          onClick: openQuestion
                        }, {
                          default: withCtx(() => [...(_cache[42] || (_cache[42] = [
                            createTextVNode("提问", -1)
                          ]))]),
                          _: 1
                        }, 8, ["disabled"]),
                        createVNode(_component_van_button, {
                          class: "xym-act",
                          round: "",
                          onClick: _cache[5] || (_cache[5] = $event => (profileOpen.value = !profileOpen.value))
                        }, {
                          default: withCtx(() => [
                            createTextVNode(toDisplayString(profileOpen.value ? '收起口径' : '学时口径'), 1)
                          ]),
                          _: 1
                        }),
                        createVNode(_component_van_button, {
                          class: "xym-act",
                          round: "",
                          disabled: !detail.value.chapter_id,
                          onClick: _cache[6] || (_cache[6] = $event => (openChapter(detail.value.chapter_id)))
                        }, {
                          default: withCtx(() => [...(_cache[43] || (_cache[43] = [
                            createTextVNode("查看章节", -1)
                          ]))]),
                          _: 1
                        }, 8, ["disabled"])
                      ]),
                      (blockReason.value)
                        ? (openBlock(), createElementBlock("p", _hoisted_79, toDisplayString(blockReason.value), 1))
                        : createCommentVNode("", true),
                      (profileOpen.value)
                        ? (openBlock(), createElementBlock("div", _hoisted_80, [
                            (openBlock(true), createElementBlock(Fragment, null, renderList(profileRows.value, (row) => {
                              return (openBlock(), createElementBlock("div", {
                                key: row.k,
                                class: "xym-profile__row"
                              }, [
                                createElementVNode("span", null, toDisplayString(row.k), 1),
                                createElementVNode("b", null, toDisplayString(row.v), 1)
                              ]))
                            }), 128)),
                            _cache[44] || (_cache[44] = createElementVNode("p", { class: "xym-note" }, "学时只认学习记录里的有效学时（扣掉挂机与校验失败时段），不用观看时长；完成度按已完成章节数换算。", -1))
                          ]))
                        : createCommentVNode("", true)
                    ]),
                    createElementVNode("section", _hoisted_81, [
                      createElementVNode("h4", _hoisted_82, [
                        _cache[46] || (_cache[46] = createTextVNode(" 最近动态 ", -1)),
                        createElementVNode("span", _hoisted_83, "近 " + toDisplayString(events.value.length) + " 条", 1)
                      ]),
                      (eventsLoading.value)
                        ? (openBlock(), createElementBlock("div", _hoisted_84, [
                            (openBlock(), createElementBlock(Fragment, null, renderList(3, (n) => {
                              return createElementVNode("div", {
                                key: 'es' + n,
                                class: "xym-skel__row"
                              })
                            }), 64))
                          ]))
                        : (eventsError.value)
                          ? (openBlock(), createElementBlock("div", _hoisted_85, [
                              createElementVNode("p", _hoisted_86, "动态没取到：" + toDisplayString(eventsError.value), 1),
                              createVNode(_component_van_button, {
                                class: "xym-state__btn",
                                round: "",
                                size: "small",
                                onClick: reloadEvents
                              }, {
                                default: withCtx(() => [...(_cache[47] || (_cache[47] = [
                                  createTextVNode("重试", -1)
                                ]))]),
                                _: 1
                              })
                            ]))
                          : (!events.value.length)
                            ? (openBlock(), createElementBlock("div", _hoisted_87, [...(_cache[48] || (_cache[48] = [
                                createElementVNode("p", { class: "xym-state__desc" }, "这条记录还没有学习或校验事件", -1)
                              ]))]))
                            : (openBlock(), createElementBlock("ul", _hoisted_88, [
                                (openBlock(true), createElementBlock(Fragment, null, renderList(events.value, (node, idx) => {
                                  return (openBlock(), createElementBlock("li", {
                                    key: idx,
                                    class: normalizeClass(["xym-line__item", 'xym-line__item--' + (node.color_key || 'info')])
                                  }, [
                                    _cache[49] || (_cache[49] = createElementVNode("i", { class: "xym-line__dot" }, null, -1)),
                                    createElementVNode("div", _hoisted_89, [
                                      createElementVNode("p", _hoisted_90, toDisplayString(node.title), 1),
                                      createElementVNode("p", _hoisted_91, toDisplayString(fmtMoment(node.event_time)) + " · " + toDisplayString(node.result), 1)
                                    ])
                                  ], 2))
                                }), 128))
                              ]))
                    ])
                  ], 64))
        ])
      ]),
      _: 1
    }, 8, ["show"]),
    createVNode(_component_van_popup, {
      show: panel.show,
      "onUpdate:show": _cache[8] || (_cache[8] = $event => ((panel.show) = $event)),
      class: "xym-sheet xym-sheet--small",
      position: "bottom",
      round: "",
      closeable: "",
      style: normalizeStyle({ height: panel.height }),
      "safe-area-inset-bottom": true
    }, {
      default: withCtx(() => [
        createElementVNode("div", _hoisted_92, [
          createElementVNode("h2", _hoisted_93, toDisplayString(panel.title), 1),
          createElementVNode("p", _hoisted_94, toDisplayString(panel.sub), 1)
        ]),
        createElementVNode("div", _hoisted_95, [
          (panel.kind === 'question')
            ? (openBlock(), createElementBlock(Fragment, { key: 0 }, [
                createElementVNode("div", _hoisted_96, [
                  createElementVNode("p", _hoisted_97, [
                    _cache[50] || (_cache[50] = createElementVNode("span", null, "课程", -1)),
                    createElementVNode("b", null, toDisplayString(detail.value ? detail.value.course_name : '—'), 1)
                  ]),
                  createElementVNode("p", _hoisted_98, [
                    _cache[51] || (_cache[51] = createElementVNode("span", null, "章节", -1)),
                    createElementVNode("b", null, toDisplayString(detail.value ? (detail.value.chapter_name || '待挂章节') : '—'), 1)
                  ]),
                  createElementVNode("p", _hoisted_99, [
                    _cache[52] || (_cache[52] = createElementVNode("span", null, "目标表单", -1)),
                    createElementVNode("b", _hoisted_100, toDisplayString(panel.target), 1)
                  ])
                ]),
                (panel.ready)
                  ? (openBlock(), createElementBlock("div", _hoisted_101, [
                      _cache[53] || (_cache[53] = createElementVNode("p", { class: "xym-note" }, "表单在页内浮层打开，保存后只刷新待回复角标和最近动态。", -1)),
                      (panel.show)
                        ? (openBlock(), createBlock(_component_dynamic_renderer, {
                            key: 0,
                            path: panel.target,
                            mode: "add",
                            preset: panel.preset,
                            onSuccess: afterQuestion
                          }, null, 8, ["path", "preset"]))
                        : createCommentVNode("", true)
                    ]))
                  : (openBlock(), createElementBlock("div", _hoisted_102, [
                      createVNode(_component_van_icon, {
                        name: "warning-o",
                        size: "24",
                        color: "#D98A1F"
                      }),
                      _cache[55] || (_cache[55] = createElementVNode("p", { class: "xym-state__title" }, "提问表单暂未开放", -1)),
                      _cache[56] || (_cache[56] = createElementVNode("p", { class: "xym-state__desc" }, " 这门课的提问走平台的手机版学习提问表单，该表单页在本部署还没发布；上面的课程与章节已备好， 页面不会伪造提交入口，发布后这里直接内嵌打开、不跳页。 ", -1)),
                      createVNode(_component_van_button, {
                        class: "xym-state__btn",
                        round: "",
                        size: "small",
                        disabled: true
                      }, {
                        default: withCtx(() => [...(_cache[54] || (_cache[54] = [
                          createTextVNode("提交（表单未发布）", -1)
                        ]))]),
                        _: 1
                      })
                    ]))
              ], 64))
            : (panel.kind === 'chapter')
              ? (openBlock(), createElementBlock(Fragment, { key: 1 }, [
                  createVNode(_component_van_cell_group, {
                    class: "xym-cells",
                    border: false
                  }, {
                    default: withCtx(() => [
                      (openBlock(true), createElementBlock(Fragment, null, renderList(chapterRows.value, (row) => {
                        return (openBlock(), createBlock(_component_van_cell, {
                          key: row.k,
                          title: row.k,
                          value: row.v
                        }, null, 8, ["title", "value"]))
                      }), 128))
                    ]),
                    _: 1
                  }),
                  _cache[57] || (_cache[57] = createElementVNode("p", { class: "xym-note" }, " 手机版章节表单页在本部署尚未发布，这里按学习记录带出的章节字段只读展示，字段与电脑端同源。 ", -1))
                ], 64))
              : (panel.kind === 'check')
                ? (openBlock(), createElementBlock(Fragment, { key: 2 }, [
                    createVNode(_component_van_cell_group, {
                      class: "xym-cells",
                      border: false
                    }, {
                      default: withCtx(() => [
                        (openBlock(true), createElementBlock(Fragment, null, renderList(checkRows.value, (row) => {
                          return (openBlock(), createBlock(_component_van_cell, {
                            key: row.k,
                            title: row.k,
                            value: row.v
                          }, null, 8, ["title", "value"]))
                        }), 128))
                      ]),
                      _: 1
                    }),
                    _cache[58] || (_cache[58] = createElementVNode("p", { class: "xym-note" }, " 手机版校验记录表单页尚未发布，这里按学习记录带出的最近一条校验字段只读展示，不写成二次校验。 ", -1))
                  ], 64))
                : (panel.kind === 'resume')
                  ? (openBlock(), createElementBlock(Fragment, { key: 3 }, [
                      createElementVNode("div", _hoisted_103, [
                        createElementVNode("p", _hoisted_104, [
                          _cache[59] || (_cache[59] = createElementVNode("span", null, "课程", -1)),
                          createElementVNode("b", null, toDisplayString(detail.value ? detail.value.course_name : '—'), 1)
                        ]),
                        createElementVNode("p", _hoisted_105, [
                          _cache[60] || (_cache[60] = createElementVNode("span", null, "章节", -1)),
                          createElementVNode("b", null, toDisplayString(detail.value ? (detail.value.chapter_name || '待挂章节') : '—'), 1)
                        ]),
                        createElementVNode("p", _hoisted_106, [
                          _cache[61] || (_cache[61] = createElementVNode("span", null, "断点", -1)),
                          createElementVNode("b", null, toDisplayString(detail.value ? (detail.value.last_position || '章首') : '—'), 1)
                        ]),
                        createElementVNode("p", _hoisted_107, [
                          _cache[62] || (_cache[62] = createElementVNode("span", null, "目标页", -1)),
                          createElementVNode("b", _hoisted_108, toDisplayString(panel.target), 1)
                        ])
                      ]),
                      (panel.ready)
                        ? (openBlock(), createElementBlock("div", _hoisted_109, [
                            _cache[63] || (_cache[63] = createElementVNode("p", { class: "xym-note" }, "章节学习页已在浮层内打开，从上面的断点接着学；关闭后本页按库重取进度与最近学习时间。", -1)),
                            (panel.show && panel.ready)
                              ? (openBlock(), createBlock(_component_dynamic_renderer, {
                                  key: 0,
                                  path: panel.target,
                                  mode: "edit",
                                  id: detail.value ? detail.value.id : '',
                                  onSuccess: afterResume
                                }, null, 8, ["path", "id"]))
                              : createCommentVNode("", true)
                          ]))
                        : (openBlock(), createElementBlock(Fragment, { key: 1 }, [
                            _cache[65] || (_cache[65] = createElementVNode("p", { class: "xym-note" }, " 手机版章节学习页未发布时先给断点参数，发布后此处直接内嵌学习页，不新窗口、不跳页。 ", -1)),
                            createVNode(_component_van_button, {
                              class: "xym-inline-btn",
                              round: "",
                              size: "small",
                              onClick: afterResume
                            }, {
                              default: withCtx(() => [...(_cache[64] || (_cache[64] = [
                                createTextVNode("刷新本页数据", -1)
                              ]))]),
                              _: 1
                            })
                          ], 64))
                    ], 64))
                  : createCommentVNode("", true)
        ])
      ]),
      _: 1
    }, 8, ["show", "style"]),
    createVNode(_component_van_dialog, {
      show: confirm.show,
      "onUpdate:show": _cache[9] || (_cache[9] = $event => ((confirm.show) = $event)),
      title: confirm.title,
      message: confirm.message,
      "show-cancel-button": "",
      "confirm-button-text": "继续学习",
      "cancel-button-text": "再想想",
      onConfirm: doResumeConfirm
    }, null, 8, ["show", "title", "message"]),
    createVNode(_component_van_toast, {
      show: toast.show,
      "onUpdate:show": _cache[10] || (_cache[10] = $event => ((toast.show) = $event)),
      message: toast.text
    }, null, 8, ["show", "message"])
  ]))
}
}

};
const Page = /*#__PURE__*/_export_sfc(_sfc_main, [['__scopeId',"data-v-b8fa5533"]]);

export { Page, Page as default };
