const { computed, reactive, ref, watch, onMounted, onBeforeUnmount, resolveComponent, openBlock, createElementBlock, createVNode, withCtx, createElementVNode, toDisplayString, createCommentVNode, Fragment, renderList, createTextVNode, normalizeClass, normalizeStyle, withKeys, withModifiers, createBlock  } = window.__HC_VUE__ || {};
const { useRoute  } = window.__HC_VUE_ROUTER__ || {};

const _export_sfc = (sfc, props) => {
  const target = sfc.__vccOpts || sfc;
  for (const [key, val] of props) {
    target[key] = val;
  }
  return target;
};

const _hoisted_1 = {
  class: "zjx-page",
  "data-page-archetype": "A11"
};
const _hoisted_2 = ["disabled"];
const _hoisted_3 = {
  key: 0,
  class: "zjx-errbar",
  role: "alert"
};
const _hoisted_4 = { class: "zjx-errbar__text" };
const _hoisted_5 = {
  key: 1,
  class: "zjx-errbar",
  role: "alert"
};
const _hoisted_6 = { class: "zjx-errbar__text" };
const _hoisted_7 = {
  key: 0,
  class: "zjx-locator"
};
const _hoisted_8 = {
  key: 0,
  class: "zjx-skel",
  "aria-label": "课程加载中"
};
const _hoisted_9 = {
  key: 1,
  class: "zjx-state"
};
const _hoisted_10 = { class: "zjx-state__desc" };
const _hoisted_11 = {
  key: 2,
  class: "zjx-state"
};
const _hoisted_12 = { class: "zjx-locator__label" };
const _hoisted_13 = { class: "zjx-locator__list" };
const _hoisted_14 = ["onClick"];
const _hoisted_15 = { class: "zjx-locard__name" };
const _hoisted_16 = { class: "zjx-locard__meta" };
const _hoisted_17 = { class: "zjx-locard__time" };
const _hoisted_18 = {
  key: 0,
  class: "zjx-skel",
  "aria-label": "章节加载中"
};
const _hoisted_19 = {
  key: 1,
  class: "zjx-state"
};
const _hoisted_20 = { class: "zjx-state__desc" };
const _hoisted_21 = {
  key: 2,
  class: "zjx-state"
};
const _hoisted_22 = {
  key: 3,
  class: "zjx-locator__list"
};
const _hoisted_23 = ["onClick"];
const _hoisted_24 = { class: "zjx-locard__name" };
const _hoisted_25 = { class: "zjx-locard__meta" };
const _hoisted_26 = { class: "zjx-course" };
const _hoisted_27 = ["disabled"];
const _hoisted_28 = { class: "zjx-course__name" };
const _hoisted_29 = { class: "zjx-course__meta" };
const _hoisted_30 = { class: "zjx-course__bar" };
const _hoisted_31 = { class: "zjx-course__pct" };
const _hoisted_32 = { class: "zjx-bar" };
const _hoisted_33 = { class: "zjx-stage__head" };
const _hoisted_34 = { class: "zjx-stage__lead" };
const _hoisted_35 = { class: "zjx-stage__chapter" };
const _hoisted_36 = { class: "zjx-stage__sub" };
const _hoisted_37 = ["src"];
const _hoisted_38 = {
  key: 1,
  class: "zjx-poster"
};
const _hoisted_39 = { class: "zjx-poster__goal" };
const _hoisted_40 = { class: "zjx-poster__tip" };
const _hoisted_41 = { class: "zjx-media__badge" };
const _hoisted_42 = {
  key: 2,
  class: "zjx-media__live"
};
const _hoisted_43 = {
  key: 3,
  class: "zjx-media__live is-off"
};
const _hoisted_44 = { class: "zjx-seek" };
const _hoisted_45 = ["disabled", "aria-label"];
const _hoisted_46 = { class: "zjx-seek__time" };
const _hoisted_47 = ["aria-valuemax", "aria-valuenow"];
const _hoisted_48 = { class: "zjx-seek__time" };
const _hoisted_49 = { class: "zjx-stage__ops" };
const _hoisted_50 = ["disabled"];
const _hoisted_51 = ["disabled"];
const _hoisted_52 = { class: "zjx-stage__seg" };
const _hoisted_53 = {
  key: 0,
  class: "zjx-stage__foot is-warn"
};
const _hoisted_54 = {
  key: 1,
  class: "zjx-stage__foot"
};
const _hoisted_55 = { class: "zjx-gate" };
const _hoisted_56 = { class: "zjx-gate__metrics" };
const _hoisted_57 = { class: "zjx-metric" };
const _hoisted_58 = { class: "zjx-metric__v" };
const _hoisted_59 = { class: "zjx-metric" };
const _hoisted_60 = { class: "zjx-metric__v is-ok" };
const _hoisted_61 = { class: "zjx-metric" };
const _hoisted_62 = { class: "zjx-metric__v" };
const _hoisted_63 = { class: "zjx-metric__v" };
const _hoisted_64 = { class: "zjx-gate__next" };
const _hoisted_65 = { class: "zjx-gate__last" };
const _hoisted_66 = { class: "zjx-gate__acts" };
const _hoisted_67 = ["disabled"];
const _hoisted_68 = ["disabled"];
const _hoisted_69 = ["disabled"];
const _hoisted_70 = ["aria-disabled"];
const _hoisted_71 = ["aria-disabled"];
const _hoisted_72 = {
  key: 0,
  class: "zjx-gate__hint is-warn"
};
const _hoisted_73 = { class: "zjx-info" };
const _hoisted_74 = { class: "zjx-info__row" };
const _hoisted_75 = { class: "zjx-info__v" };
const _hoisted_76 = { class: "zjx-info__row" };
const _hoisted_77 = { class: "zjx-info__v" };
const _hoisted_78 = { class: "zjx-info__row" };
const _hoisted_79 = { class: "zjx-info__v" };
const _hoisted_80 = { class: "zjx-info__row" };
const _hoisted_81 = { class: "zjx-info__row" };
const _hoisted_82 = { class: "zjx-info__v" };
const _hoisted_83 = { class: "zjx-info__row" };
const _hoisted_84 = { class: "zjx-info__v" };
const _hoisted_85 = { class: "zjx-info__row is-wide" };
const _hoisted_86 = { class: "zjx-info__v" };
const _hoisted_87 = { class: "zjx-checks" };
const _hoisted_88 = { class: "zjx-checks__head" };
const _hoisted_89 = {
  key: 0,
  class: "zjx-skel",
  "aria-label": "校验明细加载中"
};
const _hoisted_90 = {
  key: 1,
  class: "zjx-state"
};
const _hoisted_91 = { class: "zjx-state__desc" };
const _hoisted_92 = {
  key: 2,
  class: "zjx-state"
};
const _hoisted_93 = { class: "zjx-checkcard__head" };
const _hoisted_94 = { class: "zjx-checkcard__time" };
const _hoisted_95 = { class: "zjx-checkcard__meta" };
const _hoisted_96 = { key: 0 };
const _hoisted_97 = { class: "zjx-checkcard__note" };
const _hoisted_98 = ["onClick"];
const _hoisted_99 = { class: "zjx-pager" };
const _hoisted_100 = ["disabled"];
const _hoisted_101 = { class: "zjx-pager__info" };
const _hoisted_102 = ["disabled"];
const _hoisted_103 = { class: "zjx-sheet__head" };
const _hoisted_104 = { class: "zjx-sheet__body" };
const _hoisted_105 = { class: "zjx-bar is-thin" };
const _hoisted_106 = {
  key: 0,
  class: "zjx-skel",
  "aria-label": "章节加载中"
};
const _hoisted_107 = {
  key: 1,
  class: "zjx-state"
};
const _hoisted_108 = { class: "zjx-state__desc" };
const _hoisted_109 = {
  key: 2,
  class: "zjx-state"
};
const _hoisted_110 = ["aria-current", "aria-disabled", "onClick"];
const _hoisted_111 = { class: "zjx-stepcard__idx" };
const _hoisted_112 = { key: 2 };
const _hoisted_113 = { class: "zjx-stepcard__main" };
const _hoisted_114 = { class: "zjx-stepcard__name" };
const _hoisted_115 = { class: "zjx-stepcard__meta" };
const _hoisted_116 = { class: "zjx-stepcard__bar" };
const _hoisted_117 = {
  key: 0,
  class: "zjx-stepcard__lock"
};
const _hoisted_118 = { class: "zjx-sheet__head" };
const _hoisted_119 = { class: "zjx-picksearch" };
const _hoisted_120 = { class: "zjx-sheet__body" };
const _hoisted_121 = ["onClick"];
const _hoisted_122 = { class: "zjx-prow__name" };
const _hoisted_123 = { class: "zjx-prow__meta" };
const _hoisted_124 = { class: "zjx-prow__time" };
const _hoisted_125 = {
  key: 0,
  class: "zjx-sheet__empty"
};
const _hoisted_126 = { class: "zjx-sheet__head" };
const _hoisted_127 = { class: "zjx-sheet__body" };
const _hoisted_128 = {
  key: 0,
  class: "zjx-sheet__probe"
};
const _hoisted_129 = { key: 0 };
const _hoisted_130 = { class: "zjx-note" };
const _hoisted_131 = { class: "zjx-sheet__ops" };
const _hoisted_132 = { class: "zjx-check" };
const _hoisted_133 = { class: "zjx-check__num" };
const _hoisted_134 = { class: "zjx-check__title" };
const _hoisted_135 = { class: "zjx-check__desc" };
const _hoisted_136 = {
  key: 0,
  class: "zjx-check__err"
};
const _hoisted_137 = { class: "zjx-dlg__acts" };
const _hoisted_138 = ["disabled"];
const _hoisted_139 = ["disabled"];
const _hoisted_140 = ["disabled"];
const _hoisted_141 = { class: "zjx-dlg__foot" };
const _hoisted_142 = { class: "zjx-dlg__acts" };
const _hoisted_143 = ["disabled"];
const _hoisted_144 = { class: "zjx-dlg__acts" };
const _hoisted_145 = ["disabled"];
const _hoisted_146 = { class: "zjx-dlg__acts" };
const _hoisted_147 = ["disabled"];
const _hoisted_148 = { class: "zjx-tip__text" };
const _hoisted_149 = { class: "zjx-dlg__acts" };
const TABLE = 'lc_xuexijilu_aqsctrain';
const QUESTION_TABLE = 'lc_xuexiwenda_aqsctrain';
const CHECK_TABLE = 'lc_xuexijiaoyanjilu_aqsctrain';
const CHAPTER_TABLE = 'lc_kechengzhangjie_aqsctrain';

const CHECK_TIMEOUT = 60;
const FAIL_THRESHOLD = 3;
const SEGMENT_SECONDS = 30;
const DEFAULT_DURATION = 300;
const CHECK_PER_PAGE = 5;
const SAVE_EVERY_SECONDS = 30;


const _sfc_main = {
  __name: 'Page',
  props: {
  id: { type: [String, Number], default: null },
  mode: { type: String, default: 'edit' }
},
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


// 从 PC 版（A11 步骤向导）派生：同一 pageCode、复用 PC 版同一批 7 个服务，不新建服务、不改绑、不建菜单。
const MODEL = {
  question: '383956391871778816',
  chapter: '383892288385978368',
  check: '383956393377533952'
};

const SERVICE = {
  courses: '/api/lc/data-service/xxzx_chapter_learn_courses',
  resolve: '/api/lc/data-service/xxzx_chapter_learn_resolve',
  steps: '/api/lc/data-service/xxzx_chapter_learn_steps',
  checks: '/api/lc/data-service/xxzx_chapter_learn_check_list',
  save: '/api/lc/data-service/xxzx_chapter_learn_save_progress',
  state: '/api/lc/data-service/xxzx_chapter_learn_check_point',
  finish: '/api/lc/data-service/xxzx_chapter_learn_finish'
};

const props = __props;

const route = useRoute();
const appKey = computed(() => {
  const hit = (route.path || '').match(/\/app\/([^/]+)\//);
  return hit ? hit[1] : (window.__HC_APP_ID__ || '')
});

const identity = reactive({ userId: '', userName: '', ready: false, error: '' });
const entry = reactive({ entryId: '', recordId: '', chapterId: '', courseId: '', position: '' });

const courses = ref([]);
const coursesLoading = ref(false);
const coursesError = ref('');
const coursePick = reactive({ value: '', show: false, keyword: '' });

const matchRow = ref(null);
const steps = ref([]);
const stepsLoading = ref(false);
const stepsError = ref('');
const activeChapterId = ref('');
const stepSeq = ref(0);
const leftTab = ref('player');
const stepsSheet = reactive({ show: false });
const highlightChapterId = ref('');

const player = reactive({
  playing: false,
  cursor: 0,
  total: DEFAULT_DURATION,
  segment: 0,
  validSeconds: 0,
  pendingSave: 0,
  pendingValid: 0,
  progressAnchor: 0
});
const cursorValue = ref(0);
const videoEl = ref(null);
const stageEl = ref(null);
const seekEl = ref(null);
const videoFailed = ref(false);
const isFullscreen = ref(false);
const scrubbing = ref(false);
const scrollRef = ref(null);

const sessionFails = ref(0);
const lostFailCount = ref(0);
const failThreshold = ref(FAIL_THRESHOLD);

const check = reactive({
  show: false,
  remain: CHECK_TIMEOUT,
  phase: 'ask',
  result: '',
  busy: false,
  error: '',
  startedAt: 0
});
const interrupt = reactive({ show: false });
const resume = reactive({ show: false, busy: false });
const finish = reactive({ show: false, busy: false });
const tip = reactive({ show: false, title: '', text: '' });

const checks = ref([]);
const checkTotal = ref(0);
const checkPage = ref(1);
const checkPerPage = ref(CHECK_PER_PAGE);
const checksLoading = ref(false);
const checksError = ref('');

const sheet = reactive({
  show: false,
  kind: '',
  title: '',
  sub: '',
  row: null,
  ready: false,
  probing: false,
  formPath: '',
  formMode: 'view',
  formId: '',
  preset: null,
  fallback: ''
});
const sheetSeq = ref(0);

const toast = reactive({ show: false, text: '' });
const pageError = ref('');
const stampText = ref('—');
const busy = ref(false);
let clock = null;
let checkClock = null;

const currentStep = computed(() => {
  if (!activeChapterId.value) return null
  return steps.value.find((row) => String(row.chapter_id) === String(activeChapterId.value)) || null
});
const activeRecordId = computed(() => {
  if (currentStep.value && currentStep.value.record_id) return String(currentStep.value.record_id)
  if (matchRow.value && matchRow.value.record_id) return String(matchRow.value.record_id)
  return ''
});
// 缺 currentStep 判断时，解析返回的章节不在步骤里会被误判成「已定位」，模板取 currentStep.chapter_name 会白屏
const needLocate = computed(() => !steps.value.length || !activeRecordId.value || !currentStep.value);
const currentIndex = computed(() => {
  const idx = steps.value.findIndex((row) => String(row.chapter_id) === String(activeChapterId.value));
  return idx < 0 ? 0 : idx
});
const courseName = computed(() => {
  if (matchRow.value && matchRow.value.course_name) return matchRow.value.course_name
  const hit = courses.value.find((row) => String(row.course_id) === String(coursePick.value));
  return hit ? hit.course_name : '待挂课程'
});
const finishedCount = computed(() => steps.value.filter((row) => row.finish_flag === '1').length);
const coursePercent = computed(() => {
  if (!steps.value.length) return 0
  const sum = steps.value.reduce((acc, row) => {
    if (row.finish_flag === '1') return acc + 100
    return acc + Math.max(0, Math.min(100, num(row.study_progress)))
  }, 0);
  return Math.round(sum / steps.value.length)
});
const mandatoryTotal = computed(() => steps.value.filter((row) => row.study_type === '必修').length);
const mandatoryDone = computed(
  () => steps.value.filter((row) => row.study_type === '必修' && row.finish_flag === '1').length
);
const missingMandatory = computed(() => Math.max(0, mandatoryTotal.value - mandatoryDone.value));
const chapterLocked = computed(() => {
  const step = currentStep.value;
  return !!step && step.chapter_status !== '已发布'
});
const interruptFlag = computed(() => !!currentStep.value && currentStep.value.interrupt_flag === '1');
const canInteract = computed(() => !!currentStep.value && !chapterLocked.value && !interruptFlag.value);
const canAsk = computed(() => !!currentStep.value && !!coursePick.value);
const canFinish = computed(
  () =>
    !!activeRecordId.value &&
    steps.value.length > 0 &&
    missingMandatory.value === 0 &&
    finishedCount.value < steps.value.length
);
const chapterDoneReady = computed(() => {
  const step = currentStep.value;
  if (!step) return false
  return step.finish_flag === '1' || num(step.study_progress) >= 100
});
const videoUrl = computed(() => {
  const step = currentStep.value;
  if (!step) return ''
  if (step.courseware_type && step.courseware_type !== '视频') return ''
  const url = String(step.attachment_url || '').trim();
  return /\.(mp4|webm|ogg|ogv|mov)(\?|$)/i.test(url) ? url : ''
});
const durationText = computed(() => timeText(player.total));
const positionText = computed(() => {
  const step = currentStep.value;
  if (!step) return '—'
  return step.last_position || '章首'
});
const seekPercent = computed(() => {
  if (!player.total) return 0
  return Math.max(0, Math.min(100, (player.cursor / player.total) * 100))
});
const checkTitle = computed(
  () => `请确认你正在学习《${currentStep.value ? currentStep.value.chapter_name : '当前章节'}》`
);
const checkDesc = computed(() => {
  if (check.phase === 'done') return '本次判定已落库，明细可在「章节内容」页签逐条核对。'
  return `限时 ${CHECK_TIMEOUT} 秒响应：点「我在学习」计入本段有效学时并推进进度，点「无法确认」或到点未响应则该时段不计。`
});
const lastCheckText = computed(() => {
  const step = currentStep.value;
  if (!step || !step.last_check_result) return '尚无校验记录'
  return `${step.last_check_result} · ${fmtTime(step.last_check_time) || '时间待补'}`
});
const nextCheckText = computed(() => {
  if (interruptFlag.value) return '本次学习已中断，点「继续学习」恢复计时'
  if (chapterLocked.value) return '章节未发布，校验与推进已停用'
  if (player.cursor >= player.total) return '本章已播放到末尾，点「立即校验」完成本段判定'
  const gap = checkGap();
  const left = Math.max(0, gap - player.segment);
  if (player.playing) return `距下次校验 ${timeText(left)}（间隔 ${timeText(gap)}）`
  return `暂停中 · 下次校验还需计时 ${timeText(left)}`
});
const finishHint = computed(() => {
  if (!activeRecordId.value) return '先定位课程与章节，再判断能不能结课。'
  if (chapterLocked.value) return '当前章节未发布，不能推进也不能结课。'
  if (!steps.value.length) return '该课程未挂章节，无法结课。'
  if (missingMandatory.value > 0) {
    return `必修章节还差 ${missingMandatory.value} 章（${mandatoryDone.value}/${mandatoryTotal.value} 已完成），学完才可完成课程。`
  }
  if (finishedCount.value >= steps.value.length) return '该课程全部章节已完成，无需重复结课。'
  return '必修章节已全部完成，可点「完成课程」回写完成时间。'
});
const filteredCourses = computed(() => {
  const word = String(coursePick.keyword || '').trim();
  if (!word) return courses.value
  return courses.value.filter((row) => {
    const text = `${row.course_name || ''} ${row.course_status || ''}`;
    return text.indexOf(word) >= 0
  })
});
const checkPageCount = computed(() => Math.max(1, Math.ceil(Math.max(0, checkTotal.value) / checkPerPage.value)));
const sheetRows = computed(() => {
  const row = sheet.row || {};
  if (sheet.kind === 'question') {
    return [
      { k: '课程', v: courseName.value },
      { k: '章节', v: currentStep.value ? currentStep.value.chapter_name : '—' },
      { k: '本次课程引用', v: String(matchRow.value ? matchRow.value.course_id : coursePick.value || '—') },
      { k: '本次章节引用', v: String(row.chapter_id || '—') }
    ]
  }
  if (sheet.kind === 'chapter') {
    return [
      { k: '章节名称', v: row.chapter_name || '—' },
      { k: '结构 / 学时', v: `${row.study_type || '未标'} · ${hoursText(row.chapter_hours)} 学时` },
      { k: '章节状态', v: row.chapter_status || '—' },
      { k: '课件', v: `${row.courseware_name || '课件待挂'} · ${row.courseware_type || '未标类型'}` },
      { k: '学习目标', v: row.chapter_goal || '待补' }
    ]
  }
  return [
    { k: '校验时间', v: fmtTime(row.check_time) },
    { k: '校验方式 / 结果', v: `${row.check_type || '弹窗确认'} · ${row.check_result || '待校验'}` },
    { k: '响应 / 超时', v: `${num(row.response_seconds)} 秒 / ${num(row.timeout_seconds)} 秒` },
    { k: '连续失败 / 计学时', v: `${num(row.fail_count)} 次 · ${row.count_hours_flag === '1' ? '计入' : '不计'}` },
    { k: '处置说明', v: row.handle_note || '—' },
    { k: '记录编号', v: String(row.check_id || '—') }
  ]
});

function num(value) {
  const n = Number(value);
  return Number.isFinite(n) ? n : 0
}

function hoursText(value) {
  const n = Number(value);
  if (!Number.isFinite(n)) return '0'
  return String(Math.round(n * 10) / 10)
}

function barWidth(value) {
  const n = Math.max(0, Math.min(100, num(value)));
  return `${Math.round(n)}%`
}

function timeText(seconds) {
  const total = Math.max(0, Math.round(num(seconds)));
  const m = String(Math.floor(total / 60)).padStart(2, '0');
  const s = String(total % 60).padStart(2, '0');
  return `${m}:${s}`
}

function fmtTime(text) {
  if (!text) return ''
  return String(text).replace('T', ' ').slice(0, 16)
}

function pad2(n) {
  return String(n).padStart(2, '0')
}

function nowStamp(withTime) {
  const d = new Date();
  const date = `${d.getFullYear()}-${pad2(d.getMonth() + 1)}-${pad2(d.getDate())}`;
  const day = `${date} ${pad2(d.getHours())}:${pad2(d.getMinutes())}:${pad2(d.getSeconds())}`;
  if (withTime) return day
  return `${pad2(d.getHours())}:${pad2(d.getMinutes())}`
}

function statusTone(status) {
  if (status === '已完成') return 'ok'
  if (status === '已中断') return 'danger'
  if (status === '学习中') return 'primary'
  return 'plain'
}

function resultTone(result) {
  if (result === '已通过') return 'pass'
  if (result === '已失败') return 'fail'
  if (result === '已超时') return 'timeout'
  return 'wait'
}

function notify(text) {
  toast.text = text;
  toast.show = true;
}

function openTip(title, text) {
  tip.title = title;
  tip.text = text;
  tip.show = true;
}

function pickRows(payload) {
  if (Array.isArray(payload)) return payload
  const data = payload && payload.data !== undefined ? payload.data : payload;
  if (Array.isArray(data)) return data
  if (data && Array.isArray(data.rows)) return data.rows
  return []
}

function pickTotal(payload, fallback) {
  const data = payload && payload.data !== undefined ? payload.data : payload;
  if (data && data.total !== undefined && data.total !== null) return num(data.total)
  return fallback
}

function callService(url, body) {
  return request({ url, method: 'post', data: body || {} }).then((res) => {
    if (res && res.code !== undefined && Number(res.code) !== 200) {
      throw new Error(res.msg || '服务返回异常')
    }
    return res && res.data !== undefined ? res.data : res
  })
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
        identity.error = '无法识别登录用户（userId 为空），本页不展示任何学习数据，请重新登录或联系管理员';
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

function readEntry() {
  const query = (route && route.query) || {};
  entry.entryId = props.id !== null && props.id !== undefined && props.id !== '' ? String(props.id) : '';
  entry.recordId = String(query.recordId || query.record_id || '');
  entry.chapterId = String(query.chapterId || query.chapterRef || query.chapter_id || '');
  entry.courseId = String(query.courseId || query.course_id || '');
  entry.position = String(query.position || query.last_position || '');
}

function boot() {
  pageError.value = '';
  return readIdentity().then((ready) => {
    if (!ready) return false
    readEntry();
    return loadCourses().then(() => {
      const hasEntry = !!(entry.entryId || entry.recordId || entry.chapterId || entry.courseId);
      if (!hasEntry) {
        matchRow.value = null;
        return loadSteps({ course_id: coursePick.value })
      }
      return resolveEntry()
    })
  })
}

function loadCourses() {
  if (!identity.ready) return Promise.resolve([])
  coursesLoading.value = true;
  coursesError.value = '';
  return callService(SERVICE.courses, { userId: identity.userId })
    .then((payload) => {
      const rows = pickRows(payload);
      courses.value = rows;
      if (rows.length && !coursePick.value) coursePick.value = String(rows[0].course_id);
      stampText.value = nowStamp();
      return rows
    })
    .catch((err) => {
      coursesError.value = (err && err.message) || '课程清单读取失败';
      return []
    })
    .finally(() => {
      coursesLoading.value = false;
    })
}

function resolveEntry() {
  if (!identity.ready) return Promise.resolve(null)
  const seq = stepSeq.value + 1;
  stepSeq.value = seq;
  return callService(SERVICE.resolve, {
    userId: identity.userId,
    entryId: entry.entryId || entry.recordId,
    recordId: entry.recordId,
    chapterId: entry.chapterId,
    courseId: entry.courseId || coursePick.value,
    position: entry.position
  })
    .then((payload) => {
      if (seq !== stepSeq.value) return null
      const rows = pickRows(payload);
      const hit = rows[0] || null;
      if (!hit) {
        matchRow.value = null;
        return loadSteps({ course_id: entry.courseId || coursePick.value })
      }
      matchRow.value = hit;
      coursePick.value = String(hit.course_id || coursePick.value);
      activeChapterId.value = String(hit.chapter_id);
      return loadSteps(hit)
    })
    .catch((err) => {
      if (seq !== stepSeq.value) return null
      pageError.value = (err && err.message) || '章节学习数据读取失败';
      return null
    })
}

function loadSteps(hit) {
  const courseId = (hit && hit.course_id) || coursePick.value;
  if (!identity.ready || !courseId) return Promise.resolve([])
  const seq = stepSeq.value + 1;
  stepSeq.value = seq;
  stepsLoading.value = true;
  stepsError.value = '';
  return callService(SERVICE.steps, { userId: identity.userId, courseId })
    .then((payload) => {
      if (seq !== stepSeq.value) return []
      const rows = pickRows(payload);
      steps.value = rows;
      if (!rows.length) {
        activeChapterId.value = '';
        return rows
      }
      const keep = rows.find((row) => String(row.chapter_id) === String(activeChapterId.value));
      if (!keep) activeChapterId.value = String(pickResume(rows).chapter_id);
      resetPlayer();
      loadChecks(1);
      stampText.value = nowStamp();
      return rows
    })
    .catch((err) => {
      if (seq !== stepSeq.value) return []
      stepsError.value = (err && err.message) || '章节步骤读取失败';
      return []
    })
    .finally(() => {
      if (seq === stepSeq.value) stepsLoading.value = false;
    })
}

function pickResume(rows) {
  const unfinished = rows.filter((row) => row.finish_flag !== '1');
  const published = unfinished.filter((row) => row.chapter_status === '已发布');
  const pool = published.length ? published : unfinished;
  const inProgress = pool.find(
    (row) => row.study_status === '学习中' || row.study_status === '已中断' || num(row.study_progress) > 0
  );
  return inProgress || pool[0] || rows[rows.length - 1]
}

function isLocked(step, idx) {
  if (!step) return true
  if (String(step.chapter_id) === String(activeChapterId.value)) return false
  if (step.finish_flag === '1') return false
  if (step.chapter_status !== '已发布') return true
  const firstUnfinished = steps.value.findIndex((row) => row.finish_flag !== '1');
  return firstUnfinished >= 0 && idx > firstUnfinished
}

function lockText(step, idx) {
  if (!step) return '章节不可学'
  if (step.chapter_status !== '已发布' && String(step.chapter_id) !== String(activeChapterId.value)) {
    return `章节${step.chapter_status}，不进入学习链`
  }
  if (isLocked(step, idx)) return '前序章节未完成，按顺序放行不可跳章'
  return ''
}

function stepStatusText(step, idx) {
  if (!step) return '未开始'
  if (step.finish_flag === '1') return '已完成'
  if (String(step.chapter_id) === String(activeChapterId.value)) return '进行中'
  if (step.chapter_status !== '已发布') return '未发布·不可推进'
  if (isLocked(step, idx)) return '待前序完成'
  return '待学'
}

function openSteps() {
  highlightChapterId.value = '';
  stepsSheet.show = true;
}

function selectChapter(step, idx) {
  if (!step) return
  if (isLocked(step, idx)) {
    openTip('章节未放行', lockText(step, idx) || '前序章节未完成，按顺序放行不可跳章');
    return
  }
  if (!matchRow.value) {
    matchRow.value = {
      course_id: coursePick.value,
      course_name: courseName.value,
      chapter_id: step.chapter_id,
      record_id: step.record_id,
      match_kind: 'course'
    };
  }
  if (String(step.chapter_id) === String(activeChapterId.value)) {
    stepsSheet.show = false;
    return
  }
  saveNow().finally(() => {
    activeChapterId.value = String(step.chapter_id);
    leftTab.value = 'player';
    resetPlayer();
    loadChecks(1);
    stepsSheet.show = false;
  });
}

function resetPlayer() {
  const step = currentStep.value;
  pausePlayer();
  videoFailed.value = false;
  player.total = Math.max(30, num(step && step.courseware_duration) || DEFAULT_DURATION);
  player.progressAnchor = resumeCursor(step, entry.position);
  player.cursor = player.progressAnchor;
  cursorValue.value = player.cursor;
  player.segment = 0;
  player.validSeconds = 0;
  player.pendingSave = 0;
  player.pendingValid = 0;
  if (videoEl.value) {
    try {
      videoEl.value.currentTime = 0;
    } catch (err) {
      /* 元素切换中，忽略 */
    }
  }
}

function resumeCursor(step, positionText) {
  const total = player.total;
  const progress = num(step && step.study_progress);
  if (progress > 0) return Math.max(0, Math.min(total, Math.round((total * progress) / 100)))
  const raw = String((step && step.last_position) || positionText || '');
  const hit = raw.match(/(\d+)/);
  if (!hit) return 0
  const n = Number(hit[1]);
  if (!Number.isFinite(n) || n <= 0) return 0
  if (/段/.test(raw)) return Math.max(0, Math.min(total, n * SEGMENT_SECONDS))
  return n <= total ? Math.max(0, Math.min(total, n)) : Math.max(0, Math.min(total, n * SEGMENT_SECONDS))
}

function checkGap() {
  return Math.max(30, Math.min(600, player.total))
}

function positionLabel() {
  return `第${Math.min(120, Math.floor(Math.max(0, player.cursor) / SEGMENT_SECONDS) + 1)}段`
}

function togglePlay() {
  if (!canInteract.value) {
    openTip(
      chapterLocked.value ? '章节不可播放' : '本次学习已中断',
      chapterLocked.value ? '当前章节未发布或已停用，播放与计时已停用，仅可回看既有记录。' : '请先点「继续学习」恢复计时，再开始播放。'
    );
    return
  }
  if (videoUrl.value && videoEl.value) {
    if (!videoEl.value.paused) {
      videoEl.value.pause();
      saveNow();
      return
    }
    if (player.cursor >= player.total - 0.2) {
      player.cursor = 0;
      cursorValue.value = 0;
      try {
        videoEl.value.currentTime = 0;
      } catch (err) {
        /* noop */
      }
    }
    const playing = videoEl.value.play();
    if (playing && playing.catch) playing.catch(() => notify('课件视频无法播放，请刷新后重试'));
    return
  }
  if (player.cursor >= player.total) {
    notify('本章已计时到末尾，请完成校验或切到下一章');
    openCheck(false);
    return
  }
  if (player.playing) {
    pausePlayer();
    saveNow();
    return
  }
  player.playing = true;
}

function pausePlayer() {
  player.playing = false;
  if (videoEl.value && !videoEl.value.paused) {
    try {
      videoEl.value.pause();
    } catch (err) {
      /* noop */
    }
  }
}

watch(leftTab, (name) => {
  if (name !== 'player' && player.playing) {
    pausePlayer();
    saveNow();
  }
});

function seekRatioFromEvent(event) {
  const el = seekEl.value;
  if (!el) return 0
  const rect = el.getBoundingClientRect();
  if (!rect.width) return 0
  return Math.max(0, Math.min(1, (event.clientX - rect.left) / rect.width))
}

function applySeek(ratio) {
  if (!currentStep.value) return
  player.cursor = Math.max(0, Math.min(player.total, ratio * player.total));
  cursorValue.value = player.cursor;
  if (videoEl.value) {
    try {
      videoEl.value.currentTime = player.cursor;
    } catch (err) {
      /* noop */
    }
  }
}

function onSeekStart(event) {
  if (!currentStep.value) return
  scrubbing.value = true;
  if (event.target && event.target.setPointerCapture) {
    try {
      event.target.setPointerCapture(event.pointerId);
    } catch (err) {
      /* noop */
    }
  }
  applySeek(seekRatioFromEvent(event));
}

function onSeekMove(event) {
  if (!scrubbing.value) return
  applySeek(seekRatioFromEvent(event));
}

function onSeekEnd() {
  if (!scrubbing.value) return
  scrubbing.value = false;
  saveNow();
}

function seekBy(delta) {
  if (!currentStep.value) return
  applySeek(Math.max(0, Math.min(player.total, player.cursor + delta)) / (player.total || 1));
}

function replaySegment() {
  if (!canInteract.value) {
    openTip('现在不能重播', chapterLocked.value ? '当前章节未发布，播放已停用。' : '本次学习已中断，请先继续学习。');
    return
  }
  player.segment = 0;
  player.cursor = player.progressAnchor;
  cursorValue.value = player.cursor;
  if (videoEl.value) {
    try {
      videoEl.value.currentTime = player.progressAnchor;
    } catch (err) {
      /* noop */
    }
  }
}

function tick() {
  if (!player.playing || check.show) return
  if (typeof document !== 'undefined' && document.visibilityState !== 'visible') return
  if (!videoUrl.value) {
    player.cursor = Math.min(player.total, player.cursor + 1);
    cursorValue.value = player.cursor;
  }
  player.segment += 1;
  player.pendingSave += 1;
  if (player.pendingSave >= SAVE_EVERY_SECONDS) saveNow();
  if (!videoUrl.value && player.cursor >= player.total) {
    pausePlayer();
    openCheck(false);
    return
  }
  if (player.segment >= checkGap()) {
    pausePlayer();
    openCheck(false);
  }
}

function onVideoMeta() {
  const el = videoEl.value;
  if (!el) return
  const duration = Number(el.duration);
  if (Number.isFinite(duration) && duration > 0) player.total = Math.max(1, Math.round(duration));
  const target = resumeCursor(currentStep.value, entry.position);
  player.progressAnchor = target;
  player.cursor = Math.max(0, Math.min(Math.max(0.1, player.total - 0.1), target));
  cursorValue.value = player.cursor;
  try {
    el.currentTime = player.cursor;
  } catch (err) {
    /* noop */
  }
}

function onVideoTime() {
  const el = videoEl.value;
  if (!el || scrubbing.value) return
  player.cursor = Math.max(0, Math.min(player.total, Number(el.currentTime) || 0));
  cursorValue.value = player.cursor;
}

function onVideoPlay() {
  player.playing = true;
}

function onVideoPause() {
  player.playing = false;
}

function onVideoEnded() {
  player.playing = false;
  saveNow();
  openCheck(false);
}

function onVideoError() {
  videoFailed.value = true;
  player.playing = false;
}

function onFsChange() {
  isFullscreen.value = typeof document !== 'undefined' && !!document.fullscreenElement;
}

function toggleFullscreen() {
  const target = stageEl.value;
  if (!target) return
  if (typeof document === 'undefined') return
  if (document.fullscreenElement) {
    document.exitFullscreen();
    return
  }
  if (target.requestFullscreen) {
    const req = target.requestFullscreen();
    if (req && req.catch) {
      req.catch(() => openTip('无法进入全屏', '当前浏览器不支持页面全屏，可用系统播放器的全屏按钮横屏观看。'));
    }
  } else {
    openTip('无法进入全屏', '当前浏览器不支持页面全屏，可用系统播放器的全屏按钮横屏观看。');
  }
}

function openCheck(manual) {
  if (!canInteract.value) {
    openTip(
      chapterLocked.value ? '现在不能校验' : '本次学习已中断',
      chapterLocked.value ? '当前章节未发布或已停用，校验与推进已停用。' : '请先点「继续学习」恢复计时，再发起校验。'
    );
    return
  }
  if (check.show) return
  pausePlayer();
  check.show = true;
  check.phase = 'ask';
  check.result = '';
  check.error = '';
  check.busy = false;
  check.remain = CHECK_TIMEOUT;
  check.startedAt = Date.now();
  if (checkClock) window.clearInterval(checkClock);
  checkClock = window.setInterval(() => {
    if (check.phase !== 'ask') return
    check.remain -= 1;
    if (check.remain <= 0) {
      check.remain = 0;
      settle('已超时');
    }
  }, 1000);
  if (manual) player.segment = Math.max(0, player.segment);
}

function settle(result) {
  if (check.phase === 'done' || check.busy) return
  if (checkClock) {
    window.clearInterval(checkClock);
    checkClock = null;
  }
  check.busy = true;
  check.error = '';
  const elapsed = Math.max(1, Math.round((Date.now() - check.startedAt) / 1000));
  const nextFails = result === '已通过' ? 0 : sessionFails.value + 1;
  const earned = result === '已通过' ? player.segment : 0;
  const step = currentStep.value;
  const body = {
    title: `章节学习校验·${step ? step.chapter_name : ''}`,
    check_no: `JC${Date.now()}${Math.floor(Math.random() * 90 + 10)}`,
    check_type: '弹窗确认',
    check_time: nowStamp(true),
    check_result: result,
    response_seconds: result === '已超时' ? 0 : elapsed,
    timeout_seconds: result === '已超时' ? CHECK_TIMEOUT : 0,
    fail_count: nextFails,
    count_hours_flag: result === '已通过' ? '1' : '0',
    handle_note:
      result === '已通过'
        ? `通过，本段 ${timeText(player.segment)} 计入有效学时`
        : result === '已超时'
          ? `超过 ${CHECK_TIMEOUT} 秒未响应，该时段不计学时`
          : '点了无法确认，该时段不计学时'
  };
  request({ url: `/lowCode/data/${CHECK_TABLE}`, method: 'post', data: body })
    .then((res) => {
      if (!res || Number(res.code) !== 200) throw new Error((res && res.msg) || '校验记录写入失败')
      const checkId = res.data;
      return request({
        url: '/lowCode/data/relations/bind',
        method: 'post',
        data: {
          mainTable: CHECK_TABLE,
          mainId: checkId,
          fieldName: 'record_ref',
          relateTable: TABLE,
          relateIds: [activeRecordId.value]
        }
      })
    })
    .then(() => {
      sessionFails.value = nextFails;
      if (result === '已通过') {
        player.validSeconds += earned;
        player.pendingValid += earned;
        player.progressAnchor = player.cursor;
      }
      player.segment = 0;
      check.result = result;
      check.phase = 'done';
      check.busy = false;
      patchCurrentStep(result);
      saveNow();
      loadChecks(1);
      if (nextFails >= failThreshold.value) {
        lostFailCount.value = nextFails;
        doInterrupt();
      }
    })
    .catch((err) => {
      check.error = (err && err.message) || '校验记录写入失败';
      check.busy = false;
    });
}

function patchCurrentStep(result) {
  const step = currentStep.value;
  if (!step) return
  step.last_check_result = result;
  step.last_check_time = nowStamp(true);
  step.last_fail_count = sessionFails.value;
  if (result === '已通过') {
    const progress = Math.max(0, Math.min(100, Math.floor((player.progressAnchor / player.total) * 100)));
    step.study_progress = Math.max(num(step.study_progress), progress);
    if (num(step.study_progress) >= 100) {
      step.finish_flag = '1';
      step.study_status = '已完成';
    }
  }
}

function doInterrupt() {
  pausePlayer();
  if (currentStep.value) {
    currentStep.value.interrupt_flag = '1';
    currentStep.value.study_status = '已中断';
  }
  return callService(SERVICE.state, {
    userId: identity.userId,
    recordId: activeRecordId.value,
    action: 'interrupt'
  }).catch(() => {
    notify('中断标记回写失败，已停计时，请点刷新核对状态');
  })
}

function openResume() {
  if (!activeRecordId.value) return
  interrupt.show = false;
  resume.show = true;
}

function confirmResume() {
  if (!activeRecordId.value || resume.busy) return
  resume.busy = true;
  return callService(SERVICE.state, {
    userId: identity.userId,
    recordId: activeRecordId.value,
    action: 'resume'
  })
    .then(() => {
      sessionFails.value = 0;
      lostFailCount.value = 0;
      if (currentStep.value) {
        currentStep.value.interrupt_flag = '0';
        currentStep.value.study_status = '学习中';
      }
      resume.show = false;
      interrupt.show = false;
      notify('已恢复学习：从断点继续，失败计数清零');
      return loadSteps(matchRow.value || { course_id: coursePick.value })
    })
    .catch((err) => {
      notify((err && err.message) || '恢复学习失败');
    })
    .finally(() => {
      resume.busy = false;
    })
}

function closeCheck() {
  check.show = false;
  if (checkClock) {
    window.clearInterval(checkClock);
    checkClock = null;
  }
  if (sessionFails.value >= failThreshold.value) {
    interrupt.show = true;
    return
  }
  if (canInteract.value && player.cursor < player.total) resumePlayback();
}

// 校验弹层弹出时会 pausePlayer()；恢复计时必须真的让 <video> 继续播，否则「计时中」而画面停着会虚计时长
function resumePlayback() {
  if (videoUrl.value && videoEl.value) {
    const playing = videoEl.value.play();
    if (playing && playing.catch) playing.catch(() => { player.playing = false; });
    return
  }
  player.playing = true;
}

function saveNow() {
  const step = currentStep.value;
  if (!step || !activeRecordId.value || !identity.ready) return Promise.resolve()
  if (step.chapter_status !== '已发布') return Promise.resolve()
  const addSeconds = Math.max(0, player.pendingSave);
  const passSeconds = Math.max(0, player.pendingValid);
  if (addSeconds <= 0 && passSeconds <= 0) return Promise.resolve()
  player.pendingSave = 0;
  player.pendingValid = 0;
  const progress = Math.max(
    Math.max(0, Math.min(100, Math.floor((player.progressAnchor / player.total) * 100))),
    num(step.study_progress)
  );
  const position = positionLabel();
  return callService(SERVICE.save, {
    userId: identity.userId,
    recordId: activeRecordId.value,
    addSeconds,
    passSeconds,
    progress,
    position
  })
    .then(() => {
      step.study_duration = num(step.study_duration) + Math.floor(addSeconds / 60);
      step.valid_hours = Number((num(step.valid_hours) + passSeconds / 3600).toFixed(1));
      step.study_progress = Math.max(num(step.study_progress), progress);
      if (progress >= 100) {
        step.finish_flag = '1';
        step.study_status = '已完成';
      }
      step.last_position = position;
      stampText.value = nowStamp();
    })
    .catch(() => {
      player.pendingSave += addSeconds;
      player.pendingValid += passSeconds;
      notify('断点保存失败，已学秒数仍记在页面上，可点刷新后重试');
    })
}

function askChapterDone() {
  const step = currentStep.value;
  if (!step) return
  if (step.finish_flag === '1') {
    openTip('本章已完成', '该章节记录已置为已完成，可回看但不重复计时与推进。');
    return
  }
  if (!canInteract.value) {
    openTip(
      chapterLocked.value ? '现在不能推进本章' : '本次学习已中断',
      chapterLocked.value ? '当前章节未发布或已停用，不能推进。' : '请先点「继续学习」恢复计时。'
    );
    return
  }
  if (!chapterDoneReady.value) {
    openTip(
      '本章还没学完',
      `本章有效进度 ${Math.max(0, num(step.study_progress))}%，只有校验通过后累计的有效学时才会推进进度；请继续计时并在校验弹层点「我在学习」。`
    );
    return
  }
  openTip('本章进度已满', '本章有效进度已到 100%，服务会在下次保存时置为已完成；点刷新可立即核对。');
}

function askFinish() {
  if (!canFinish.value) {
    const miss = firstMissingMandatory();
    if (miss) {
      highlightChapterId.value = String(miss.chapter_id);
      stepsSheet.show = true;
    }
    openTip('还差必修章节', finishHint.value);
    return
  }
  finish.show = true;
}

function firstMissingMandatory() {
  return steps.value.find((row) => row.study_type === '必修' && row.finish_flag !== '1') || null
}

function confirmFinish() {
  if (finish.busy) return
  if (!matchRow.value && !coursePick.value) return
  finish.busy = true;
  return callService(SERVICE.finish, {
    userId: identity.userId,
    courseId: matchRow.value ? matchRow.value.course_id : coursePick.value
  })
    .then((payload) => {
      const affected = num(payload && payload.affected !== undefined ? payload.affected : payload);
      if (affected <= 0) {
        openTip('结课未回写', '还有未完成的必修章节，服务未命中任何记录；请按「顺序」把必修章节学完再结课。');
        return
      }
      finish.show = false;
      notify('课程已完成，完成时间已回写');
      return loadSteps(matchRow.value || { course_id: coursePick.value }).then(() => loadCourses())
    })
    .catch((err) => {
      notify((err && err.message) || '结课回写失败');
    })
    .finally(() => {
      finish.busy = false;
    })
}

function loadChecks(page) {
  if (!identity.ready || !activeRecordId.value) return Promise.resolve()
  const target = Math.max(1, num(page) || 1);
  checksLoading.value = true;
  checksError.value = '';
  return callService(SERVICE.checks, {
    userId: identity.userId,
    recordId: activeRecordId.value,
    page: target,
    perPage: checkPerPage.value
  })
    .then((payload) => {
      const rows = pickRows(payload);
      checks.value = rows;
      checkTotal.value = pickTotal(payload, rows.length);
      checkPage.value = target;
    })
    .catch((err) => {
      checksError.value = (err && err.message) || '校验明细读取失败';
    })
    .finally(() => {
      checksLoading.value = false;
    })
}

function onCheckPage(page) {
  const target = Math.max(1, Math.min(checkPageCount.value, num(page) || 1));
  if (target === checkPage.value) return
  loadChecks(target);
}

function onCoursePick(courseId) {
  coursePick.value = String(courseId || '');
  const hit = courses.value.find((row) => String(row.course_id) === String(coursePick.value));
  if (!hit) return
  matchRow.value = { course_id: hit.course_id, course_name: hit.course_name, chapter_id: '', record_id: '' };
  activeChapterId.value = '';
  leftTab.value = 'player';
  steps.value = [];
  loadSteps({ course_id: hit.course_id });
}

function chooseCourse(row) {
  coursePick.show = false;
  coursePick.keyword = '';
  onCoursePick(String(row.course_id));
}

function openCoursePick() {
  coursePick.keyword = '';
  coursePick.show = true;
}

// 目标页探测只用 page/source/list：registry 在未注册时后端 500 会弹全局错误 Toast
function probeMobile(code, modelId) {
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

function beginSheet(kind, title, sub) {
  sheetSeq.value += 1;
  sheet.kind = kind;
  sheet.title = title;
  sheet.sub = sub;
  sheet.ready = false;
  sheet.probing = true;
  sheet.formPath = '';
  sheet.formMode = 'view';
  sheet.formId = '';
  sheet.preset = null;
  sheet.fallback = '';
  sheet.show = true;
  return sheetSeq.value
}

function openAsk() {
  const step = currentStep.value;
  if (!step) {
    openTip('先定位章节', '请先选课程与章节，再发起提问。');
    return
  }
  const token = beginSheet('question', '页内提问', `${courseName.value} / ${step.chapter_name}`);
  sheet.row = step;
  sheet.formPath = `/app/${appKey.value}/mobile/dynamic/${QUESTION_TABLE}/form`;
  sheet.formMode = 'add';
  sheet.formId = '';
  sheet.preset = {
    course_ref: matchRow.value ? matchRow.value.course_id : coursePick.value,
    chapter_ref: step.chapter_id
  };
  sheet.fallback = '手机版学习问答表单页在本部署尚未发布：上面按「课程 / 章节 / 引用」只读给出预填内容，表单发布后同一浮层内直接打开，不跳页、不伪造提交动作。';
  probeMobile('form', MODEL.question).then((ok) => {
    if (token !== sheetSeq.value) return
    sheet.ready = ok;
    sheet.probing = false;
  });
}

function openChapterView(step) {
  if (!step) return
  const token = beginSheet('chapter', '章节详情', `${step.study_type || '未标'} · ${hoursText(step.chapter_hours)} 学时`);
  sheet.row = step;
  sheet.formPath = `/app/${appKey.value}/mobile/dynamic/${CHAPTER_TABLE}/form`;
  sheet.formMode = 'view';
  sheet.formId = String(step.chapter_id || '');
  sheet.fallback = '手机版章节表单页在本部署尚未发布：上面按章节字段只读展示，字段与电脑端同源，本页不改写。';
  probeMobile('form', MODEL.chapter).then((ok) => {
    if (token !== sheetSeq.value) return
    sheet.ready = ok;
    sheet.probing = false;
  });
}

function openCheckView(row) {
  if (!row || !row.check_id) return
  const token = beginSheet('check', '校验记录', `${row.check_result || '待校验'} · ${fmtTime(row.check_time)}`);
  sheet.row = row;
  sheet.formPath = `/app/${appKey.value}/mobile/dynamic/${CHECK_TABLE}/form`;
  sheet.formMode = 'view';
  sheet.formId = String(row.check_id || '');
  sheet.fallback = '手机版校验记录表单页在本部署尚未发布：上面按校验明细字段只读展示，明细与 M14 同源，本页不改写校验结果。';
  probeMobile('form', MODEL.check).then((ok) => {
    if (token !== sheetSeq.value) return
    sheet.ready = ok;
    sheet.probing = false;
  });
}

function afterFormSaved() {
  sheet.show = false;
  notify('已保存，正在按库刷新本页数据');
  loadSteps(matchRow.value || { course_id: coursePick.value });
  loadChecks(checkPage.value);
}

function afterFallback() {
  sheet.show = false;
  notify('已回到本页，正在按库刷新');
  loadSteps(matchRow.value || { course_id: coursePick.value });
  loadChecks(checkPage.value);
}

function reloadAll() {
  busy.value = true;
  pageError.value = '';
  boot().finally(() => {
    busy.value = false;
  });
}

function onVisibility() {
  if (typeof document !== 'undefined' && document.visibilityState !== 'visible' && player.playing) {
    pausePlayer();
    saveNow();
  }
}

function onPageHide() {
  pausePlayer();
  saveNow();
}

onMounted(() => {
  boot();
  clock = window.setInterval(tick, 1000);
  if (typeof document !== 'undefined') document.addEventListener('visibilitychange', onVisibility);
  if (typeof document !== 'undefined') document.addEventListener('fullscreenchange', onFsChange);
  window.addEventListener('pagehide', onPageHide);
});

onBeforeUnmount(() => {
  if (clock) window.clearInterval(clock);
  if (checkClock) window.clearInterval(checkClock);
  if (typeof document !== 'undefined') document.removeEventListener('visibilitychange', onVisibility);
  if (typeof document !== 'undefined') document.removeEventListener('fullscreenchange', onFsChange);
  window.removeEventListener('pagehide', onPageHide);
  saveNow();
});

return (_ctx, _cache) => {
  const _component_van_icon = resolveComponent("van-icon");
  const _component_van_nav_bar = resolveComponent("van-nav-bar");
  const _component_van_button = resolveComponent("van-button");
  const _component_van_tab = resolveComponent("van-tab");
  const _component_van_tabs = resolveComponent("van-tabs");
  const _component_van_popup = resolveComponent("van-popup");
  const _component_van_search = resolveComponent("van-search");
  const _component_dynamic_renderer = resolveComponent("dynamic-renderer");
  const _component_van_cell = resolveComponent("van-cell");
  const _component_van_cell_group = resolveComponent("van-cell-group");
  const _component_van_dialog = resolveComponent("van-dialog");
  const _component_van_toast = resolveComponent("van-toast");

  return (openBlock(), createElementBlock("div", _hoisted_1, [
    createVNode(_component_van_nav_bar, {
      class: "zjx-nav",
      title: "课程章节学习",
      border: false
    }, {
      left: withCtx(() => [...(_cache[26] || (_cache[26] = [
        createElementVNode("span", { class: "zjx-nav__tag" }, "按章放行", -1)
      ]))]),
      right: withCtx(() => [
        createElementVNode("button", {
          type: "button",
          class: "zjx-navbtn",
          "aria-label": "切换课程",
          onClick: openCoursePick
        }, [
          createVNode(_component_van_icon, {
            name: "exchange",
            size: "20"
          })
        ]),
        createElementVNode("button", {
          type: "button",
          class: "zjx-navbtn",
          "aria-label": "刷新本页数据",
          disabled: busy.value,
          onClick: reloadAll
        }, [
          createVNode(_component_van_icon, {
            name: "replay",
            size: "20"
          })
        ], 8, _hoisted_2)
      ]),
      _: 1
    }),
    (identity.error)
      ? (openBlock(), createElementBlock("div", _hoisted_3, [
          createVNode(_component_van_icon, {
            name: "warning-o",
            size: "16"
          }),
          createElementVNode("span", _hoisted_4, toDisplayString(identity.error), 1),
          createElementVNode("button", {
            type: "button",
            class: "zjx-errbar__btn",
            onClick: reloadAll
          }, "重试")
        ]))
      : (pageError.value)
        ? (openBlock(), createElementBlock("div", _hoisted_5, [
            createVNode(_component_van_icon, {
              name: "warning-o",
              size: "16"
            }),
            createElementVNode("span", _hoisted_6, "章节学习数据加载失败：" + toDisplayString(pageError.value), 1),
            createElementVNode("button", {
              type: "button",
              class: "zjx-errbar__btn",
              onClick: reloadAll
            }, "重试")
          ]))
        : createCommentVNode("", true),
    createElementVNode("div", {
      ref_key: "scrollRef",
      ref: scrollRef,
      class: "zjx-scroll"
    }, [
      (needLocate.value)
        ? (openBlock(), createElementBlock("section", _hoisted_7, [
            _cache[37] || (_cache[37] = createElementVNode("div", { class: "zjx-locator__head" }, [
              createElementVNode("h2", null, "先定位要学的章节"),
              createElementVNode("p", null, "没有从「我的课程 / 学员工作台」带参进入时，在这里选课程与章节，落点仍按本人断点")
            ], -1)),
            (coursesLoading.value)
              ? (openBlock(), createElementBlock("div", _hoisted_8, [
                  (openBlock(), createElementBlock(Fragment, null, renderList(4, (n) => {
                    return createElementVNode("i", {
                      key: 'lcsk' + n
                    })
                  }), 64))
                ]))
              : (coursesError.value)
                ? (openBlock(), createElementBlock("div", _hoisted_9, [
                    createVNode(_component_van_icon, {
                      name: "warning-o",
                      size: "30",
                      color: "#C24B4B"
                    }),
                    _cache[28] || (_cache[28] = createElementVNode("p", { class: "zjx-state__title" }, "课程清单没取到", -1)),
                    createElementVNode("p", _hoisted_10, toDisplayString(coursesError.value), 1),
                    createVNode(_component_van_button, {
                      class: "zjx-state__btn",
                      round: "",
                      type: "primary",
                      size: "small",
                      onClick: loadCourses
                    }, {
                      default: withCtx(() => [...(_cache[27] || (_cache[27] = [
                        createTextVNode("重试", -1)
                      ]))]),
                      _: 1
                    })
                  ]))
                : (!courses.value.length)
                  ? (openBlock(), createElementBlock("div", _hoisted_11, [
                      createVNode(_component_van_icon, {
                        name: "notes-o",
                        size: "30",
                        color: "#B9C4D4"
                      }),
                      _cache[30] || (_cache[30] = createElementVNode("p", { class: "zjx-state__title" }, "你名下还没有学习记录", -1)),
                      _cache[31] || (_cache[31] = createElementVNode("p", { class: "zjx-state__desc" }, "先到「我的课程」领取课程，再回来按章学习", -1)),
                      createVNode(_component_van_button, {
                        class: "zjx-state__btn",
                        round: "",
                        size: "small",
                        onClick: loadCourses
                      }, {
                        default: withCtx(() => [...(_cache[29] || (_cache[29] = [
                          createTextVNode("刷新本人课程", -1)
                        ]))]),
                        _: 1
                      })
                    ]))
                  : (openBlock(), createElementBlock(Fragment, { key: 3 }, [
                      createElementVNode("div", _hoisted_12, "本人课程（" + toDisplayString(courses.value.length) + " 门）", 1),
                      createElementVNode("div", _hoisted_13, [
                        (openBlock(true), createElementBlock(Fragment, null, renderList(courses.value, (item) => {
                          return (openBlock(), createElementBlock("button", {
                            key: 'lcc' + item.course_id,
                            type: "button",
                            class: normalizeClass(["zjx-locard", { 'is-on': String(item.course_id) === String(coursePick) }]),
                            onClick: $event => (onCoursePick(String(item.course_id)))
                          }, [
                            createElementVNode("b", _hoisted_15, toDisplayString(item.course_name), 1),
                            createElementVNode("span", _hoisted_16, toDisplayString(item.course_status || '未设置') + " · " + toDisplayString(num(item.chapter_count)) + " 章 · 已完成 " + toDisplayString(num(item.finished_num)) + " 章 ", 1),
                            createElementVNode("span", _hoisted_17, "最近学习 " + toDisplayString(fmtTime(item.last_time)), 1)
                          ], 10, _hoisted_14))
                        }), 128))
                      ]),
                      _cache[36] || (_cache[36] = createElementVNode("div", { class: "zjx-locator__label" }, "该课程章节", -1)),
                      (stepsLoading.value)
                        ? (openBlock(), createElementBlock("div", _hoisted_18, [
                            (openBlock(), createElementBlock(Fragment, null, renderList(3, (n) => {
                              return createElementVNode("i", {
                                key: 'lcsk2' + n
                              })
                            }), 64))
                          ]))
                        : (stepsError.value)
                          ? (openBlock(), createElementBlock("div", _hoisted_19, [
                              createVNode(_component_van_icon, {
                                name: "warning-o",
                                size: "26",
                                color: "#C24B4B"
                              }),
                              _cache[33] || (_cache[33] = createElementVNode("p", { class: "zjx-state__title" }, "章节没取到", -1)),
                              createElementVNode("p", _hoisted_20, toDisplayString(stepsError.value), 1),
                              createVNode(_component_van_button, {
                                class: "zjx-state__btn",
                                round: "",
                                type: "primary",
                                size: "small",
                                onClick: _cache[0] || (_cache[0] = $event => (loadSteps({ course_id: coursePick })))
                              }, {
                                default: withCtx(() => [...(_cache[32] || (_cache[32] = [
                                  createTextVNode("重试", -1)
                                ]))]),
                                _: 1
                              })
                            ]))
                          : (!steps.value.length)
                            ? (openBlock(), createElementBlock("div", _hoisted_21, [
                                createVNode(_component_van_icon, {
                                  name: "warning-o",
                                  size: "26",
                                  color: "#B9C4D4"
                                }),
                                _cache[34] || (_cache[34] = createElementVNode("p", { class: "zjx-state__title" }, "该课程未挂章节", -1)),
                                _cache[35] || (_cache[35] = createElementVNode("p", { class: "zjx-state__desc" }, "章节由课程开发员补齐后按顺序出现", -1))
                              ]))
                            : (openBlock(), createElementBlock("div", _hoisted_22, [
                                (openBlock(true), createElementBlock(Fragment, null, renderList(steps.value, (step, idx) => {
                                  return (openBlock(), createElementBlock("button", {
                                    key: 'lcs' + step.chapter_id,
                                    type: "button",
                                    class: normalizeClass(["zjx-locard", { 'is-on': String(step.chapter_id) === String(activeChapterId.value) }]),
                                    onClick: $event => (selectChapter(step, idx))
                                  }, [
                                    createElementVNode("b", _hoisted_24, toDisplayString(step.chapter_name), 1),
                                    createElementVNode("span", _hoisted_25, toDisplayString(step.study_type || '未标') + " · " + toDisplayString(hoursText(step.chapter_hours)) + " 学时 · " + toDisplayString(stepStatusText(step, idx)), 1)
                                  ], 10, _hoisted_23))
                                }), 128))
                              ]))
                    ], 64))
          ]))
        : (openBlock(), createElementBlock(Fragment, { key: 1 }, [
            createElementVNode("section", _hoisted_26, [
              createElementVNode("button", {
                type: "button",
                class: "zjx-course__pick",
                disabled: !identity.ready || !courses.value.length,
                "aria-label": "切换课程",
                onClick: openCoursePick
              }, [
                _cache[38] || (_cache[38] = createElementVNode("span", { class: "zjx-course__k" }, "当前课程", -1)),
                createElementVNode("b", _hoisted_28, toDisplayString(courseName.value), 1),
                createElementVNode("span", _hoisted_29, [
                  createElementVNode("i", {
                    class: normalizeClass(["zjx-dot", 'is-' + statusTone(currentStep.value.study_status)])
                  }, null, 2),
                  createTextVNode(" " + toDisplayString(currentStep.value.study_status || '未开始') + " · 第 " + toDisplayString(currentIndex.value + 1) + " / " + toDisplayString(steps.value.length) + " 章 · 已完成 " + toDisplayString(finishedCount.value) + " 章 ", 1)
                ]),
                createVNode(_component_van_icon, {
                  class: "zjx-course__arrow",
                  name: "arrow",
                  size: "16"
                })
              ], 8, _hoisted_27),
              createElementVNode("div", _hoisted_30, [
                createElementVNode("span", _hoisted_31, "课程进度 " + toDisplayString(coursePercent.value) + "%", 1),
                createElementVNode("button", {
                  type: "button",
                  class: "zjx-chip",
                  onClick: openSteps
                }, [
                  createVNode(_component_van_icon, {
                    name: "bars",
                    size: "14"
                  }),
                  _cache[39] || (_cache[39] = createElementVNode("span", null, "章节切换", -1))
                ])
              ]),
              createElementVNode("div", _hoisted_32, [
                createElementVNode("i", {
                  style: normalizeStyle({ width: barWidth(coursePercent.value) })
                }, null, 4)
              ])
            ]),
            createVNode(_component_van_tabs, {
              active: leftTab.value,
              "onUpdate:active": _cache[8] || (_cache[8] = $event => ((leftTab).value = $event)),
              class: "zjx-tabs",
              shrink: "",
              color: "#1B5FA8",
              "title-active-color": "#1B5FA8",
              "title-inactive-color": "#5B6B82"
            }, {
              default: withCtx(() => [
                createVNode(_component_van_tab, {
                  name: "player",
                  title: "视频播放"
                }, {
                  default: withCtx(() => [
                    createElementVNode("section", {
                      class: normalizeClass(["zjx-stage", { 'is-locked': chapterLocked.value }])
                    }, [
                      createElementVNode("div", _hoisted_33, [
                        createElementVNode("div", _hoisted_34, [
                          createElementVNode("b", _hoisted_35, toDisplayString(currentStep.value.chapter_name), 1),
                          createElementVNode("span", _hoisted_36, toDisplayString(currentStep.value.courseware_name || '课件待挂') + " · " + toDisplayString(currentStep.value.courseware_type || '未标类型'), 1)
                        ]),
                        createElementVNode("button", {
                          type: "button",
                          class: "zjx-link",
                          onClick: _cache[1] || (_cache[1] = $event => (openChapterView(currentStep.value)))
                        }, "章节详情")
                      ]),
                      createElementVNode("div", {
                        ref_key: "stageEl",
                        ref: stageEl,
                        class: "zjx-media"
                      }, [
                        (videoUrl.value && !videoFailed.value)
                          ? (openBlock(), createElementBlock("video", {
                              key: 0,
                              ref_key: "videoEl",
                              ref: videoEl,
                              class: "zjx-video",
                              src: videoUrl.value,
                              playsinline: "",
                              "webkit-playsinline": "",
                              "x5-playsinline": "",
                              preload: "metadata",
                              onLoadedmetadata: onVideoMeta,
                              onTimeupdate: onVideoTime,
                              onPlay: onVideoPlay,
                              onPause: onVideoPause,
                              onEnded: onVideoEnded,
                              onError: onVideoError
                            }, null, 40, _hoisted_37))
                          : (openBlock(), createElementBlock("div", _hoisted_38, [
                              createVNode(_component_van_icon, {
                                name: "video-o",
                                size: "34"
                              }),
                              createElementVNode("p", _hoisted_39, toDisplayString(currentStep.value.chapter_goal || '本章学习目标待补，按课件顺序学完即可'), 1),
                              createElementVNode("span", _hoisted_40, toDisplayString(videoFailed.value ? '课件视频加载失败，可刷新本页或联系课程开发员' : '课件待挂：暂无视频画面，仍可按「开始计时」累计时长'), 1)
                            ])),
                        createElementVNode("span", _hoisted_41, toDisplayString(currentStep.value.courseware_type || '课件') + " · " + toDisplayString(durationText.value), 1),
                        (player.playing)
                          ? (openBlock(), createElementBlock("span", _hoisted_42, "正在计时"))
                          : (chapterLocked.value)
                            ? (openBlock(), createElementBlock("span", _hoisted_43, "已停用"))
                            : createCommentVNode("", true)
                      ], 512),
                      createElementVNode("div", _hoisted_44, [
                        createElementVNode("button", {
                          type: "button",
                          class: "zjx-seek__play",
                          disabled: !canInteract.value,
                          "aria-label": player.playing ? '暂停计时' : '开始计时',
                          onClick: togglePlay
                        }, [
                          createVNode(_component_van_icon, {
                            name: player.playing ? 'pause' : 'play',
                            size: "18"
                          }, null, 8, ["name"])
                        ], 8, _hoisted_45),
                        createElementVNode("span", _hoisted_46, toDisplayString(timeText(player.cursor)), 1),
                        createElementVNode("div", {
                          ref_key: "seekEl",
                          ref: seekEl,
                          class: "zjx-seek__track",
                          role: "slider",
                          tabindex: "0",
                          "aria-label": "播放进度，可拖动或点按定位，只定位不计时",
                          "aria-valuemin": 0,
                          "aria-valuemax": Math.round(player.total),
                          "aria-valuenow": Math.round(player.cursor),
                          onPointerdown: onSeekStart,
                          onPointermove: onSeekMove,
                          onPointerup: onSeekEnd,
                          onPointercancel: onSeekEnd,
                          onKeydown: [
                            _cache[2] || (_cache[2] = withKeys(withModifiers($event => (seekBy(-30)), ["prevent"]), ["left"])),
                            _cache[3] || (_cache[3] = withKeys(withModifiers($event => (seekBy(30)), ["prevent"]), ["right"]))
                          ]
                        }, [
                          createElementVNode("span", {
                            class: "zjx-seek__fill",
                            style: normalizeStyle({ width: seekPercent.value + '%' })
                          }, null, 4),
                          createElementVNode("span", {
                            class: "zjx-seek__dot",
                            style: normalizeStyle({ left: seekPercent.value + '%' })
                          }, null, 4)
                        ], 40, _hoisted_47),
                        createElementVNode("span", _hoisted_48, toDisplayString(durationText.value), 1)
                      ]),
                      createElementVNode("div", _hoisted_49, [
                        createElementVNode("button", {
                          type: "button",
                          class: "zjx-mini",
                          disabled: !canInteract.value,
                          onClick: replaySegment
                        }, "重播本段", 8, _hoisted_50),
                        createElementVNode("button", {
                          type: "button",
                          class: "zjx-mini",
                          disabled: !videoUrl.value,
                          onClick: toggleFullscreen
                        }, toDisplayString(isFullscreen.value ? '退出全屏' : '全屏'), 9, _hoisted_51),
                        createElementVNode("span", _hoisted_52, "断点 " + toDisplayString(positionText.value), 1)
                      ]),
                      (chapterLocked.value)
                        ? (openBlock(), createElementBlock("p", _hoisted_53, " 章节「" + toDisplayString(currentStep.value.chapter_status) + "」：只可回看既有记录，播放与计时已停用，推进需章节发布后重新进入。 ", 1))
                        : (openBlock(), createElementBlock("p", _hoisted_54, " 只在页面可见且计时中累计时长；拖拽时间轴只改播放头、不计入观看与学时；切到「章节内容」页签会自动暂停。 "))
                    ], 2),
                    createElementVNode("section", _hoisted_55, [
                      createElementVNode("div", _hoisted_56, [
                        createElementVNode("div", _hoisted_57, [
                          _cache[40] || (_cache[40] = createElementVNode("span", { class: "zjx-metric__k" }, "本段观看", -1)),
                          createElementVNode("b", _hoisted_58, toDisplayString(timeText(player.segment)), 1)
                        ]),
                        createElementVNode("div", _hoisted_59, [
                          _cache[41] || (_cache[41] = createElementVNode("span", { class: "zjx-metric__k" }, "本次有效", -1)),
                          createElementVNode("b", _hoisted_60, toDisplayString(timeText(player.validSeconds)), 1)
                        ]),
                        createElementVNode("div", _hoisted_61, [
                          _cache[42] || (_cache[42] = createElementVNode("span", { class: "zjx-metric__k" }, "本章有效学时", -1)),
                          createElementVNode("b", _hoisted_62, toDisplayString(hoursText(currentStep.value.valid_hours)), 1)
                        ]),
                        createElementVNode("div", {
                          class: normalizeClass(["zjx-metric", { 'is-risk': sessionFails.value > 0 }])
                        }, [
                          _cache[43] || (_cache[43] = createElementVNode("span", { class: "zjx-metric__k" }, "连续失败", -1)),
                          createElementVNode("b", _hoisted_63, toDisplayString(sessionFails.value) + " / " + toDisplayString(failThreshold.value), 1)
                        ], 2)
                      ]),
                      createElementVNode("div", _hoisted_64, [
                        createVNode(_component_van_icon, {
                          name: "clock-o",
                          size: "14"
                        }),
                        createElementVNode("span", null, toDisplayString(nextCheckText.value), 1)
                      ]),
                      createElementVNode("p", _hoisted_65, "最近校验：" + toDisplayString(lastCheckText.value), 1),
                      createElementVNode("div", _hoisted_66, [
                        (interruptFlag.value)
                          ? (openBlock(), createElementBlock("button", {
                              key: 0,
                              type: "button",
                              class: "zjx-btn is-danger",
                              disabled: resume.busy,
                              onClick: openResume
                            }, " 继续学习 ", 8, _hoisted_67))
                          : createCommentVNode("", true),
                        createElementVNode("button", {
                          type: "button",
                          class: "zjx-btn",
                          disabled: !canInteract.value,
                          onClick: _cache[4] || (_cache[4] = $event => (openCheck(true)))
                        }, "立即校验", 8, _hoisted_68),
                        createElementVNode("button", {
                          type: "button",
                          class: "zjx-btn",
                          disabled: !canAsk.value,
                          onClick: openAsk
                        }, "提问", 8, _hoisted_69),
                        createElementVNode("button", {
                          type: "button",
                          class: normalizeClass(["zjx-btn is-primary", { 'is-off': !chapterDoneReady.value }]),
                          "aria-disabled": chapterDoneReady.value ? 'false' : 'true',
                          onClick: askChapterDone
                        }, toDisplayString(currentStep.value.finish_flag === '1' ? '本章已完成' : '完成本章'), 11, _hoisted_70),
                        createElementVNode("button", {
                          type: "button",
                          class: normalizeClass(["zjx-btn is-primary", { 'is-off': !canFinish.value }]),
                          "aria-disabled": canFinish.value ? 'false' : 'true',
                          onClick: askFinish
                        }, " 完成课程 ", 10, _hoisted_71)
                      ]),
                      createElementVNode("p", {
                        class: normalizeClass(["zjx-gate__hint", { 'is-risk': !canFinish.value && sessionFails.value > 0 }])
                      }, toDisplayString(finishHint.value), 3),
                      (!canInteract.value && !interruptFlag.value)
                        ? (openBlock(), createElementBlock("p", _hoisted_72, toDisplayString(chapterLocked.value ? '当前章节未发布或已停用：播放、校验与推进已停用，仅可回看既有记录。' : '先定位到具体章节再操作。'), 1))
                        : createCommentVNode("", true)
                    ])
                  ]),
                  _: 1
                }),
                createVNode(_component_van_tab, {
                  name: "content",
                  title: "章节内容"
                }, {
                  default: withCtx(() => [
                    createElementVNode("section", _hoisted_73, [
                      createElementVNode("div", _hoisted_74, [
                        _cache[44] || (_cache[44] = createElementVNode("span", { class: "zjx-info__k" }, "章节名称", -1)),
                        createElementVNode("b", _hoisted_75, toDisplayString(currentStep.value.chapter_name), 1)
                      ]),
                      createElementVNode("div", _hoisted_76, [
                        _cache[45] || (_cache[45] = createElementVNode("span", { class: "zjx-info__k" }, "结构", -1)),
                        createElementVNode("b", _hoisted_77, toDisplayString(currentStep.value.study_type || '未标'), 1)
                      ]),
                      createElementVNode("div", _hoisted_78, [
                        _cache[46] || (_cache[46] = createElementVNode("span", { class: "zjx-info__k" }, "章节学时", -1)),
                        createElementVNode("b", _hoisted_79, toDisplayString(hoursText(currentStep.value.chapter_hours)) + " 学时", 1)
                      ]),
                      createElementVNode("div", _hoisted_80, [
                        _cache[47] || (_cache[47] = createElementVNode("span", { class: "zjx-info__k" }, "章节状态", -1)),
                        createElementVNode("b", {
                          class: normalizeClass(["zjx-info__v", { 'is-warn': chapterLocked.value }])
                        }, toDisplayString(currentStep.value.chapter_status || '—'), 3)
                      ]),
                      createElementVNode("div", _hoisted_81, [
                        _cache[48] || (_cache[48] = createElementVNode("span", { class: "zjx-info__k" }, "课件", -1)),
                        createElementVNode("b", _hoisted_82, toDisplayString(currentStep.value.courseware_name || '课件待挂') + " · " + toDisplayString(currentStep.value.courseware_type || '未标类型'), 1)
                      ]),
                      createElementVNode("div", _hoisted_83, [
                        _cache[49] || (_cache[49] = createElementVNode("span", { class: "zjx-info__k" }, "最近断点 / 进度", -1)),
                        createElementVNode("b", _hoisted_84, toDisplayString(positionText.value) + " · " + toDisplayString(Math.max(0, num(currentStep.value.study_progress))) + "%", 1)
                      ]),
                      createElementVNode("div", _hoisted_85, [
                        _cache[50] || (_cache[50] = createElementVNode("span", { class: "zjx-info__k" }, "学习目标", -1)),
                        createElementVNode("b", _hoisted_86, toDisplayString(currentStep.value.chapter_goal || '本章学习目标待补，按课件顺序学完即可'), 1)
                      ])
                    ]),
                    createElementVNode("section", _hoisted_87, [
                      createElementVNode("div", _hoisted_88, [
                        _cache[51] || (_cache[51] = createElementVNode("h2", null, "校验明细", -1)),
                        createElementVNode("span", null, "每次弹层都会在这里留一条，共 " + toDisplayString(checkTotal.value) + " 条", 1)
                      ]),
                      (checksLoading.value && !checks.value.length)
                        ? (openBlock(), createElementBlock("div", _hoisted_89, [
                            (openBlock(), createElementBlock(Fragment, null, renderList(3, (n) => {
                              return createElementVNode("i", {
                                key: 'csk' + n
                              })
                            }), 64))
                          ]))
                        : (checksError.value && !checks.value.length)
                          ? (openBlock(), createElementBlock("div", _hoisted_90, [
                              createVNode(_component_van_icon, {
                                name: "warning-o",
                                size: "26",
                                color: "#C24B4B"
                              }),
                              _cache[53] || (_cache[53] = createElementVNode("p", { class: "zjx-state__title" }, "校验明细没取到", -1)),
                              createElementVNode("p", _hoisted_91, toDisplayString(checksError.value), 1),
                              createVNode(_component_van_button, {
                                class: "zjx-state__btn",
                                round: "",
                                type: "primary",
                                size: "small",
                                onClick: _cache[5] || (_cache[5] = $event => (loadChecks(checkPage.value)))
                              }, {
                                default: withCtx(() => [...(_cache[52] || (_cache[52] = [
                                  createTextVNode("重试", -1)
                                ]))]),
                                _: 1
                              })
                            ]))
                          : (!checks.value.length)
                            ? (openBlock(), createElementBlock("div", _hoisted_92, [
                                createVNode(_component_van_icon, {
                                  name: "clock-o",
                                  size: "26",
                                  color: "#B9C4D4"
                                }),
                                _cache[54] || (_cache[54] = createElementVNode("p", { class: "zjx-state__title" }, "本记录还没有校验事件", -1)),
                                _cache[55] || (_cache[55] = createElementVNode("p", { class: "zjx-state__desc" }, "播放到校验间隔或点「立即校验」后，这里会出现第一条", -1))
                              ]))
                            : (openBlock(), createElementBlock(Fragment, { key: 3 }, [
                                (openBlock(true), createElementBlock(Fragment, null, renderList(checks.value, (row) => {
                                  return (openBlock(), createElementBlock("article", {
                                    key: 'ck' + row.check_id,
                                    class: normalizeClass(["zjx-checkcard", 'is-' + resultTone(row.check_result)])
                                  }, [
                                    createElementVNode("header", _hoisted_93, [
                                      createElementVNode("span", {
                                        class: normalizeClass(["zjx-res", 'is-' + resultTone(row.check_result)])
                                      }, toDisplayString(row.check_result || '待校验'), 3),
                                      createElementVNode("span", _hoisted_94, toDisplayString(fmtTime(row.check_time)), 1)
                                    ]),
                                    createElementVNode("div", _hoisted_95, [
                                      createElementVNode("span", null, toDisplayString(row.check_type || '弹窗确认'), 1),
                                      createElementVNode("span", null, "响应 " + toDisplayString(num(row.response_seconds)) + "s", 1),
                                      (num(row.timeout_seconds))
                                        ? (openBlock(), createElementBlock("span", _hoisted_96, "超时 " + toDisplayString(num(row.timeout_seconds)) + "s", 1))
                                        : createCommentVNode("", true),
                                      createElementVNode("span", null, "连续失败 " + toDisplayString(num(row.fail_count)), 1),
                                      createElementVNode("span", {
                                        class: normalizeClass(row.count_hours_flag === '1' ? 'is-ok' : 'is-off')
                                      }, toDisplayString(row.count_hours_flag === '1' ? '计入学时' : '不计学时'), 3)
                                    ]),
                                    createElementVNode("p", _hoisted_97, toDisplayString(row.handle_note || '—'), 1),
                                    createElementVNode("button", {
                                      type: "button",
                                      class: "zjx-link",
                                      onClick: $event => (openCheckView(row))
                                    }, "查看记录", 8, _hoisted_98)
                                  ], 2))
                                }), 128)),
                                createElementVNode("div", _hoisted_99, [
                                  createElementVNode("button", {
                                    type: "button",
                                    class: "zjx-pagebtn",
                                    disabled: checkPage.value <= 1 || checksLoading.value,
                                    onClick: _cache[6] || (_cache[6] = $event => (onCheckPage(checkPage.value - 1)))
                                  }, " 上一页 ", 8, _hoisted_100),
                                  createElementVNode("span", _hoisted_101, "第 " + toDisplayString(checkPage.value) + " / " + toDisplayString(checkPageCount.value) + " 页 · 共 " + toDisplayString(checkTotal.value) + " 条", 1),
                                  createElementVNode("button", {
                                    type: "button",
                                    class: "zjx-pagebtn",
                                    disabled: checkPage.value >= checkPageCount.value || checksLoading.value,
                                    onClick: _cache[7] || (_cache[7] = $event => (onCheckPage(checkPage.value + 1)))
                                  }, " 下一页 ", 8, _hoisted_102)
                                ])
                              ], 64))
                    ])
                  ]),
                  _: 1
                })
              ]),
              _: 1
            }, 8, ["active"])
          ], 64)),
      _cache[56] || (_cache[56] = createElementVNode("p", { class: "zjx-foot" }, " 口径：有效学时取学习记录的 valid_hours，进度单调不减；校验通过才计入有效学时并推进，失败与超时时段整段丢弃； 必修章节全完成才可「完成课程」。 ", -1))
    ], 512),
    createVNode(_component_van_popup, {
      show: stepsSheet.show,
      "onUpdate:show": _cache[10] || (_cache[10] = $event => ((stepsSheet.show) = $event)),
      class: "zjx-sheet",
      position: "bottom",
      round: "",
      closeable: "",
      style: { height: '78%' },
      "safe-area-inset-bottom": true
    }, {
      default: withCtx(() => [
        createElementVNode("div", _hoisted_103, [
          _cache[57] || (_cache[57] = createElementVNode("h2", null, "章节切换", -1)),
          createElementVNode("p", null, "第 " + toDisplayString(currentIndex.value + 1) + " / " + toDisplayString(steps.value.length) + " 步 · 已完成 " + toDisplayString(finishedCount.value) + " 章 · 课程进度 " + toDisplayString(coursePercent.value) + "%", 1)
        ]),
        createElementVNode("div", _hoisted_104, [
          createElementVNode("div", _hoisted_105, [
            createElementVNode("i", {
              style: normalizeStyle({ width: barWidth(coursePercent.value) })
            }, null, 4)
          ]),
          (stepsLoading.value)
            ? (openBlock(), createElementBlock("div", _hoisted_106, [
                (openBlock(), createElementBlock(Fragment, null, renderList(3, (n) => {
                  return createElementVNode("i", {
                    key: 'ssk' + n
                  })
                }), 64))
              ]))
            : (stepsError.value)
              ? (openBlock(), createElementBlock("div", _hoisted_107, [
                  createVNode(_component_van_icon, {
                    name: "warning-o",
                    size: "26",
                    color: "#C24B4B"
                  }),
                  _cache[59] || (_cache[59] = createElementVNode("p", { class: "zjx-state__title" }, "章节列表没取到", -1)),
                  createElementVNode("p", _hoisted_108, toDisplayString(stepsError.value), 1),
                  createVNode(_component_van_button, {
                    class: "zjx-state__btn",
                    round: "",
                    type: "primary",
                    size: "small",
                    onClick: _cache[9] || (_cache[9] = $event => (loadSteps({ course_id: coursePick })))
                  }, {
                    default: withCtx(() => [...(_cache[58] || (_cache[58] = [
                      createTextVNode("重试", -1)
                    ]))]),
                    _: 1
                  })
                ]))
              : (!steps.value.length)
                ? (openBlock(), createElementBlock("div", _hoisted_109, [
                    createVNode(_component_van_icon, {
                      name: "warning-o",
                      size: "26",
                      color: "#B9C4D4"
                    }),
                    _cache[60] || (_cache[60] = createElementVNode("p", { class: "zjx-state__title" }, "该课程未挂章节", -1)),
                    _cache[61] || (_cache[61] = createElementVNode("p", { class: "zjx-state__desc" }, "章节由课程开发员补齐后按顺序出现", -1))
                  ]))
                : (openBlock(true), createElementBlock(Fragment, { key: 3 }, renderList(steps.value, (step, idx) => {
                    return (openBlock(), createElementBlock("button", {
                      key: 'st' + step.chapter_id,
                      type: "button",
                      class: normalizeClass(["zjx-stepcard", {
              'is-on': String(step.chapter_id) === String(activeChapterId.value),
              'is-done': step.finish_flag === '1',
              'is-locked': isLocked(step, idx),
              'is-hint': highlightChapterId.value && String(step.chapter_id) === String(highlightChapterId.value)
            }]),
                      "aria-current": String(step.chapter_id) === String(activeChapterId.value) ? 'step' : 'false',
                      "aria-disabled": isLocked(step, idx) ? 'true' : 'false',
                      onClick: $event => (selectChapter(step, idx))
                    }, [
                      createElementVNode("span", _hoisted_111, [
                        (step.finish_flag === '1')
                          ? (openBlock(), createBlock(_component_van_icon, {
                              key: 0,
                              name: "success",
                              size: "16"
                            }))
                          : (isLocked(step, idx))
                            ? (openBlock(), createBlock(_component_van_icon, {
                                key: 1,
                                name: "lock",
                                size: "14"
                              }))
                            : (openBlock(), createElementBlock("span", _hoisted_112, toDisplayString(idx + 1), 1))
                      ]),
                      createElementVNode("span", _hoisted_113, [
                        createElementVNode("b", _hoisted_114, toDisplayString(step.chapter_name), 1),
                        createElementVNode("span", _hoisted_115, toDisplayString(step.study_type || '未标') + " · " + toDisplayString(hoursText(step.chapter_hours)) + " 学时 · " + toDisplayString(stepStatusText(step, idx)), 1),
                        createElementVNode("span", _hoisted_116, [
                          createElementVNode("i", {
                            style: normalizeStyle({ width: barWidth(step.finish_flag === '1' ? 100 : num(step.study_progress)) })
                          }, null, 4)
                        ]),
                        (lockText(step, idx) && isLocked(step, idx))
                          ? (openBlock(), createElementBlock("span", _hoisted_117, toDisplayString(lockText(step, idx)), 1))
                          : createCommentVNode("", true)
                      ])
                    ], 10, _hoisted_110))
                  }), 128))
        ])
      ]),
      _: 1
    }, 8, ["show"]),
    createVNode(_component_van_popup, {
      show: coursePick.show,
      "onUpdate:show": _cache[12] || (_cache[12] = $event => ((coursePick.show) = $event)),
      class: "zjx-sheet",
      position: "bottom",
      round: "",
      closeable: "",
      style: { height: '82%' },
      "safe-area-inset-bottom": true
    }, {
      default: withCtx(() => [
        createElementVNode("div", _hoisted_118, [
          _cache[62] || (_cache[62] = createElementVNode("h2", null, "选择课程", -1)),
          createElementVNode("p", null, "共 " + toDisplayString(courses.value.length) + " 门本人课程，按最近学习倒序", 1)
        ]),
        createElementVNode("div", _hoisted_119, [
          createVNode(_component_van_search, {
            modelValue: coursePick.keyword,
            "onUpdate:modelValue": _cache[11] || (_cache[11] = $event => ((coursePick.keyword) = $event)),
            shape: "round",
            placeholder: "搜课程名 / 状态",
            clearable: true
          }, null, 8, ["modelValue"])
        ]),
        createElementVNode("div", _hoisted_120, [
          (openBlock(true), createElementBlock(Fragment, null, renderList(filteredCourses.value, (c) => {
            return (openBlock(), createElementBlock("button", {
              key: 'pc' + c.course_id,
              type: "button",
              class: normalizeClass(["zjx-prow", { 'is-on': String(c.course_id) === String(coursePick.value) }]),
              onClick: $event => (chooseCourse(c))
            }, [
              createElementVNode("span", _hoisted_122, toDisplayString(c.course_name), 1),
              createElementVNode("span", _hoisted_123, toDisplayString(c.course_status || '未设置') + " · " + toDisplayString(num(c.chapter_count)) + " 章 · 已完成 " + toDisplayString(num(c.finished_num)) + " 章 ", 1),
              createElementVNode("span", _hoisted_124, "最近学习 " + toDisplayString(fmtTime(c.last_time)), 1)
            ], 10, _hoisted_121))
          }), 128)),
          (!filteredCourses.value.length)
            ? (openBlock(), createElementBlock("p", _hoisted_125, "没有匹配的课程，换个关键词或清空检索"))
            : createCommentVNode("", true)
        ])
      ]),
      _: 1
    }, 8, ["show"]),
    createVNode(_component_van_popup, {
      show: sheet.show,
      "onUpdate:show": _cache[13] || (_cache[13] = $event => ((sheet.show) = $event)),
      class: "zjx-sheet",
      position: "bottom",
      round: "",
      closeable: "",
      style: { height: '90%' },
      "safe-area-inset-bottom": true
    }, {
      default: withCtx(() => [
        createElementVNode("div", _hoisted_126, [
          createElementVNode("h2", null, toDisplayString(sheet.title), 1),
          createElementVNode("p", null, toDisplayString(sheet.sub), 1)
        ]),
        createElementVNode("div", _hoisted_127, [
          (sheet.probing)
            ? (openBlock(), createElementBlock("div", _hoisted_128, "正在核对手机版目标页是否已发布…"))
            : (openBlock(), createElementBlock(Fragment, { key: 1 }, [
                (sheet.ready)
                  ? (openBlock(), createElementBlock("div", _hoisted_129, [
                      _cache[63] || (_cache[63] = createElementVNode("p", { class: "zjx-note" }, "目标页已在浮层内打开，关闭后回到本页；保存成功会按库重取本页数据，不跳页、不新窗口。", -1)),
                      (sheet.show)
                        ? (openBlock(), createBlock(_component_dynamic_renderer, {
                            key: 0,
                            path: sheet.formPath,
                            mode: sheet.formMode,
                            id: sheet.formId,
                            preset: sheet.preset,
                            onSuccess: afterFormSaved
                          }, null, 8, ["path", "mode", "id", "preset"]))
                        : createCommentVNode("", true)
                    ]))
                  : (openBlock(), createElementBlock(Fragment, { key: 1 }, [
                      createVNode(_component_van_cell_group, {
                        class: "zjx-cells",
                        border: false
                      }, {
                        default: withCtx(() => [
                          (openBlock(true), createElementBlock(Fragment, null, renderList(sheetRows.value, (r) => {
                            return (openBlock(), createBlock(_component_van_cell, {
                              key: r.k,
                              title: r.k,
                              value: r.v
                            }, null, 8, ["title", "value"]))
                          }), 128))
                        ]),
                        _: 1
                      }),
                      createElementVNode("p", _hoisted_130, toDisplayString(sheet.fallback), 1),
                      createElementVNode("div", _hoisted_131, [
                        createVNode(_component_van_button, {
                          round: "",
                          size: "small",
                          onClick: afterFallback
                        }, {
                          default: withCtx(() => [...(_cache[64] || (_cache[64] = [
                            createTextVNode("刷新本页数据", -1)
                          ]))]),
                          _: 1
                        })
                      ])
                    ], 64))
              ], 64))
        ])
      ]),
      _: 1
    }, 8, ["show"]),
    createVNode(_component_van_dialog, {
      show: check.show,
      "onUpdate:show": _cache[16] || (_cache[16] = $event => ((check.show) = $event)),
      class: "zjx-dlg zjx-dlg--check",
      "show-confirm-button": false,
      "show-cancel-button": false,
      "close-on-click-overlay": false,
      "close-on-popstate": false,
      style: { width: '86%' }
    }, {
      default: withCtx(() => [
        createElementVNode("div", _hoisted_132, [
          createElementVNode("div", {
            class: normalizeClass(["zjx-check__ring", { 'is-risk': check.remain <= 10 && check.phase !== 'done' }])
          }, [
            createElementVNode("span", _hoisted_133, toDisplayString(check.phase === 'done' ? '—' : check.remain), 1),
            _cache[65] || (_cache[65] = createElementVNode("span", { class: "zjx-check__unit" }, "秒", -1))
          ], 2),
          createElementVNode("p", _hoisted_134, toDisplayString(checkTitle.value), 1),
          createElementVNode("p", _hoisted_135, toDisplayString(checkDesc.value), 1),
          (check.error)
            ? (openBlock(), createElementBlock("p", _hoisted_136, "落库失败：" + toDisplayString(check.error) + "（可重试，本次判定不会丢）", 1))
            : createCommentVNode("", true),
          (check.phase === 'done')
            ? (openBlock(), createElementBlock("div", {
                key: 1,
                class: normalizeClass(["zjx-check__result", 'is-' + resultTone(check.result)])
              }, toDisplayString(check.result) + toDisplayString(check.result === '已通过' ? '：本段计入有效学时并推进进度' : '：本段观看不计学时、进度不推进'), 3))
            : createCommentVNode("", true),
          createElementVNode("div", _hoisted_137, [
            (check.phase !== 'done')
              ? (openBlock(), createElementBlock(Fragment, { key: 0 }, [
                  createElementVNode("button", {
                    type: "button",
                    class: "zjx-btn",
                    disabled: check.busy,
                    onClick: _cache[14] || (_cache[14] = $event => (settle('已失败')))
                  }, "无法确认", 8, _hoisted_138),
                  createElementVNode("button", {
                    type: "button",
                    class: "zjx-btn is-primary",
                    disabled: check.busy,
                    onClick: _cache[15] || (_cache[15] = $event => (settle('已通过')))
                  }, toDisplayString(check.busy ? '落库中…' : '我在学习'), 9, _hoisted_139)
                ], 64))
              : (openBlock(), createElementBlock("button", {
                  key: 1,
                  type: "button",
                  class: "zjx-btn is-primary",
                  disabled: check.busy,
                  onClick: closeCheck
                }, toDisplayString(sessionFails.value >= failThreshold.value ? '查看中断说明' : '继续学习'), 9, _hoisted_140))
          ]),
          createElementVNode("p", _hoisted_141, toDisplayString(check.phase === 'done'
            ? (sessionFails.value >= failThreshold.value ? '已连续失败达阈值，本次学习将中断' : '通过后计时继续，断点已回写')
            : '校验必须响应，倒计时到点按已超时处理并计入连续失败'), 1)
        ])
      ]),
      _: 1
    }, 8, ["show"]),
    createVNode(_component_van_dialog, {
      show: interrupt.show,
      "onUpdate:show": _cache[18] || (_cache[18] = $event => ((interrupt.show) = $event)),
      class: "zjx-dlg",
      title: "本次学习已中断",
      "show-confirm-button": false,
      "show-cancel-button": false,
      style: { width: '88%' }
    }, {
      default: withCtx(() => [
        createVNode(_component_van_cell_group, {
          class: "zjx-cells",
          border: false
        }, {
          default: withCtx(() => [
            createVNode(_component_van_cell, {
              title: "连续失败",
              value: lostFailCount.value + ' 次（阈值 ' + failThreshold.value + ' 次）'
            }, null, 8, ["value"]),
            createVNode(_component_van_cell, {
              title: "课程",
              value: courseName.value
            }, null, 8, ["value"]),
            createVNode(_component_van_cell, {
              title: "章节",
              value: currentStep.value ? currentStep.value.chapter_name : '—'
            }, null, 8, ["value"]),
            createVNode(_component_van_cell, {
              title: "断点",
              value: positionText.value
            }, null, 8, ["value"]),
            createVNode(_component_van_cell, {
              title: "已计学时",
              value: hoursText(currentStep.value ? currentStep.value.valid_hours : 0) + '（失败与超时时段不计）'
            }, null, 8, ["value"])
          ]),
          _: 1
        }),
        _cache[66] || (_cache[66] = createElementVNode("p", { class: "zjx-note" }, "中断只停本次计时并置中断标记，已学进度与断点保留；继续学习会从断点接着看，失败计数清零。", -1)),
        createElementVNode("div", _hoisted_142, [
          createElementVNode("button", {
            type: "button",
            class: "zjx-btn",
            onClick: _cache[17] || (_cache[17] = $event => (interrupt.show = false))
          }, "关闭"),
          createElementVNode("button", {
            type: "button",
            class: "zjx-btn is-primary",
            disabled: resume.busy,
            onClick: confirmResume
          }, toDisplayString(resume.busy ? '恢复中…' : '继续学习'), 9, _hoisted_143)
        ])
      ]),
      _: 1
    }, 8, ["show"]),
    createVNode(_component_van_dialog, {
      show: resume.show,
      "onUpdate:show": _cache[20] || (_cache[20] = $event => ((resume.show) = $event)),
      class: "zjx-dlg",
      title: "继续学习",
      "show-confirm-button": false,
      "show-cancel-button": false,
      style: { width: '86%' }
    }, {
      default: withCtx(() => [
        createVNode(_component_van_cell_group, {
          class: "zjx-cells",
          border: false
        }, {
          default: withCtx(() => [
            createVNode(_component_van_cell, {
              title: "章节",
              value: currentStep.value ? currentStep.value.chapter_name : '—'
            }, null, 8, ["value"]),
            createVNode(_component_van_cell, {
              title: "断点",
              value: positionText.value
            }, null, 8, ["value"]),
            createVNode(_component_van_cell, {
              title: "将回写",
              value: "interrupt_flag=0、study_status=学习中；失败计数清零"
            })
          ]),
          _: 1
        }),
        _cache[67] || (_cache[67] = createElementVNode("p", { class: "zjx-note" }, "确认后从断点接着看，本次中断的失败计数清零；已学进度与学时不变。", -1)),
        createElementVNode("div", _hoisted_144, [
          createElementVNode("button", {
            type: "button",
            class: "zjx-btn",
            onClick: _cache[19] || (_cache[19] = $event => (resume.show = false))
          }, "取消"),
          createElementVNode("button", {
            type: "button",
            class: "zjx-btn is-primary",
            disabled: resume.busy,
            onClick: confirmResume
          }, toDisplayString(resume.busy ? '恢复中…' : '确认继续'), 9, _hoisted_145)
        ])
      ]),
      _: 1
    }, 8, ["show"]),
    createVNode(_component_van_dialog, {
      show: finish.show,
      "onUpdate:show": _cache[22] || (_cache[22] = $event => ((finish.show) = $event)),
      class: "zjx-dlg",
      title: "完成课程",
      "show-confirm-button": false,
      "show-cancel-button": false,
      style: { width: '88%' }
    }, {
      default: withCtx(() => [
        createVNode(_component_van_cell_group, {
          class: "zjx-cells",
          border: false
        }, {
          default: withCtx(() => [
            createVNode(_component_van_cell, {
              title: "课程",
              value: courseName.value
            }, null, 8, ["value"]),
            createVNode(_component_van_cell, {
              title: "必修完成",
              value: mandatoryDone.value + ' / ' + mandatoryTotal.value + ' 章'
            }, null, 8, ["value"]),
            createVNode(_component_van_cell, {
              title: "章节进度",
              value: coursePercent.value + '%'
            }, null, 8, ["value"]),
            createVNode(_component_van_cell, {
              title: "未完成必修",
              value: missingMandatory.value + ' 章'
            }, null, 8, ["value"])
          ]),
          _: 1
        }),
        _cache[68] || (_cache[68] = createElementVNode("p", { class: "zjx-note" }, "完成课程会把该课程本人全部章节记录置为已完成并回写完成时间，不可撤销；之后仍可回看，但不再推进进度。", -1)),
        createElementVNode("div", _hoisted_146, [
          createElementVNode("button", {
            type: "button",
            class: "zjx-btn",
            onClick: _cache[21] || (_cache[21] = $event => (finish.show = false))
          }, "再看看"),
          createElementVNode("button", {
            type: "button",
            class: "zjx-btn is-primary",
            disabled: finish.busy || missingMandatory.value > 0,
            onClick: confirmFinish
          }, toDisplayString(finish.busy ? '回写中…' : '确认完成'), 9, _hoisted_147)
        ])
      ]),
      _: 1
    }, 8, ["show"]),
    createVNode(_component_van_dialog, {
      show: tip.show,
      "onUpdate:show": _cache[24] || (_cache[24] = $event => ((tip.show) = $event)),
      class: "zjx-dlg",
      title: tip.title,
      "show-confirm-button": false,
      "show-cancel-button": false,
      style: { width: '84%' }
    }, {
      default: withCtx(() => [
        createElementVNode("p", _hoisted_148, toDisplayString(tip.text), 1),
        createElementVNode("div", _hoisted_149, [
          createElementVNode("button", {
            type: "button",
            class: "zjx-btn is-primary",
            onClick: _cache[23] || (_cache[23] = $event => (tip.show = false))
          }, "知道了")
        ])
      ]),
      _: 1
    }, 8, ["show", "title"]),
    createVNode(_component_van_toast, {
      show: toast.show,
      "onUpdate:show": _cache[25] || (_cache[25] = $event => ((toast.show) = $event)),
      message: toast.text
    }, null, 8, ["show", "message"])
  ]))
}
}

};
const Page = /*#__PURE__*/_export_sfc(_sfc_main, [['__scopeId',"data-v-8622d2ac"]]);

export { Page, Page as default };
