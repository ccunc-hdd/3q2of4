const { computed, reactive, ref, watch, onMounted, onBeforeUnmount, resolveComponent, resolveDirective, openBlock, createElementBlock, createCommentVNode, createBlock, withCtx, createElementVNode, toDisplayString, createVNode, createTextVNode, Fragment, renderList, unref, normalizeClass, resolveDynamicComponent, withDirectives, normalizeStyle  } = window.__HC_VUE__ || {};
const { useRoute  } = window.__HC_VUE_ROUTER__ || {};

const _export_sfc = (sfc, props) => {
  const target = sfc.__vccOpts || sfc;
  for (const [key, val] of props) {
    target[key] = val;
  }
  return target;
};

const _hoisted_1 = {
  class: "zj-page",
  "data-page-archetype": "A11"
};
const _hoisted_7 = { class: "zj-alert__text" };
const _hoisted_8 = { class: "zj-alert__text" };
const _hoisted_10 = { class: "zj-body" };
const _hoisted_11 = { class: "zj-main" };
const _hoisted_12 = {
  key: 0,
  class: "zj-panel zj-locate"
};
const _hoisted_13 = {
  key: 0,
  class: "zj-skeleton zj-skeleton--locate",
  "aria-label": "课程加载中"
};
const _hoisted_14 = {
  key: 1,
  class: "zj-state zj-state--error"
};
const _hoisted_15 = { class: "zj-state__sub" };
const _hoisted_16 = {
  key: 2,
  class: "zj-state"
};
const _hoisted_17 = {
  key: 3,
  class: "zj-locate__grid"
};
const _hoisted_18 = { class: "zj-locate__col" };
const _hoisted_19 = ["onClick"];
const _hoisted_20 = { class: "zj-locate__name" };
const _hoisted_21 = { class: "zj-locate__meta" };
const _hoisted_22 = { class: "zj-locate__col" };
const _hoisted_23 = {
  key: 0,
  class: "zj-skeleton zj-skeleton--locate",
  "aria-label": "章节加载中"
};
const _hoisted_24 = {
  key: 1,
  class: "zj-state zj-state--error"
};
const _hoisted_25 = {
  key: 2,
  class: "zj-state"
};
const _hoisted_26 = ["onClick"];
const _hoisted_27 = { class: "zj-locate__name" };
const _hoisted_28 = { class: "zj-locate__meta" };
const _hoisted_29 = {
  key: 1,
  class: "zj-panel zj-stage"
};
const _hoisted_30 = { class: "zj-stage__head" };
const _hoisted_31 = { class: "zj-stage__lead" };
const _hoisted_32 = { class: "zj-stage__course" };
const _hoisted_33 = { class: "zj-stage__chapter" };
const _hoisted_34 = { class: "zj-stage__tags" };
const _hoisted_35 = { class: "zj-player__media" };
const _hoisted_36 = ["src"];
const _hoisted_37 = {
  key: 1,
  class: "zj-player__poster"
};
const _hoisted_38 = { class: "zj-player__goal" };
const _hoisted_39 = { class: "zj-player__badge" };
const _hoisted_40 = {
  key: 2,
  class: "zj-player__live"
};
const _hoisted_41 = {
  key: 3,
  class: "zj-player__live zj-player__live--off"
};
const _hoisted_42 = { class: "zj-player__bar" };
const _hoisted_43 = { class: "zj-time" };
const _hoisted_44 = { class: "zj-time" };
const _hoisted_45 = { class: "zj-seg" };
const _hoisted_46 = { class: "zj-stage__foot" };
const _hoisted_47 = {
  key: 0,
  class: "zj-tip"
};
const _hoisted_48 = {
  key: 1,
  class: "zj-tip"
};
const _hoisted_49 = { class: "zj-gate zj-gate--tab" };
const _hoisted_50 = { class: "zj-gate__metrics" };
const _hoisted_51 = { class: "zj-metric" };
const _hoisted_52 = { class: "zj-metric__value" };
const _hoisted_53 = { class: "zj-metric" };
const _hoisted_54 = { class: "zj-metric__value zj-metric__value--ok" };
const _hoisted_55 = { class: "zj-metric" };
const _hoisted_56 = { class: "zj-metric__value" };
const _hoisted_57 = { class: "zj-metric__value" };
const _hoisted_58 = { class: "zj-gate__next" };
const _hoisted_59 = { class: "zj-gate__count" };
const _hoisted_60 = { class: "zj-gate__last" };
const _hoisted_61 = { class: "zj-gate__actions" };
const _hoisted_62 = { class: "zj-info" };
const _hoisted_63 = { class: "zj-info__item" };
const _hoisted_64 = { class: "zj-info__value" };
const _hoisted_65 = { class: "zj-info__item" };
const _hoisted_66 = { class: "zj-info__value" };
const _hoisted_67 = { class: "zj-info__item" };
const _hoisted_68 = { class: "zj-info__value" };
const _hoisted_69 = { class: "zj-info__item" };
const _hoisted_70 = { class: "zj-info__value" };
const _hoisted_71 = { class: "zj-info__item" };
const _hoisted_72 = { class: "zj-info__value" };
const _hoisted_73 = { class: "zj-info__item" };
const _hoisted_74 = { class: "zj-info__value" };
const _hoisted_75 = { class: "zj-info__item zj-info__item--wide" };
const _hoisted_76 = { class: "zj-info__value" };
const _hoisted_77 = { class: "zj-checks" };
const _hoisted_78 = { class: "zj-panel__head" };
const _hoisted_79 = { class: "zj-panel__hint" };
const _hoisted_80 = {
  key: 0,
  class: "zj-state zj-state--error"
};
const _hoisted_81 = { class: "zj-pager" };
const _hoisted_82 = {
  key: 0,
  class: "zj-rail"
};
const _hoisted_83 = { class: "zj-rail__head" };
const _hoisted_84 = { class: "zj-rail__hint" };
const _hoisted_85 = { class: "zj-rail__percent" };
const _hoisted_86 = {
  key: 0,
  class: "zj-skeleton zj-skeleton--steps",
  "aria-label": "章节加载中"
};
const _hoisted_87 = {
  key: 1,
  class: "zj-state zj-state--error"
};
const _hoisted_88 = {
  key: 2,
  class: "zj-state"
};
const _hoisted_89 = {
  key: 3,
  class: "zj-rail__list"
};
const _hoisted_90 = ["aria-current", "aria-disabled", "title", "onClick"];
const _hoisted_91 = { class: "zj-chapcard__idx" };
const _hoisted_92 = { key: 2 };
const _hoisted_93 = { class: "zj-chapcard__main" };
const _hoisted_94 = { class: "zj-chapcard__name" };
const _hoisted_95 = { class: "zj-chapcard__meta" };
const _hoisted_96 = { class: "zj-chapcard__bar" };
const _hoisted_97 = { class: "zj-check" };
const _hoisted_98 = { class: "zj-check__num" };
const _hoisted_99 = { class: "zj-check__title" };
const _hoisted_100 = { class: "zj-check__desc" };
const _hoisted_101 = {
  key: 0,
  class: "zj-check__err"
};
const _hoisted_102 = { class: "zj-dialog__foot" };
const _hoisted_103 = { class: "zj-dialog__tip" };
const TABLE = 'lc_xuexijilu_aqsctrain';
const QUESTION_TABLE = 'lc_xuexiwenda_aqsctrain';
const CHECK_TABLE = 'lc_xuexijiaoyanjilu_aqsctrain';
const CHAPTER_TABLE = 'lc_kechengzhangjie_aqsctrain';

const CHECK_TIMEOUT = 60;
const FAIL_THRESHOLD = 3;
const SEGMENT_SECONDS = 30;
const DEFAULT_DURATION = 300;
const CHECK_PER_PAGE = 5;


const _sfc_main = {
  __name: 'Page',
  props: {
  id: { type: [String, Number], default: null },
  mode: { type: String, default: 'edit' }
},
  setup(__props) {

const ElMessage = new Proxy(function(){}, { apply(_t,_this,args){ const fn=(window.ElementPlus||{})["ElMessage"]; if(typeof fn==='function') return fn(...args); console.error('[lowcode] window.ElementPlus.ElMessage 未注入'); }, get(_t,prop){ const api=(window.ElementPlus||{})["ElMessage"]; const v=api&&api[prop]; return typeof v==='function'?v.bind(api):v; } });
const request = (window.__HC_REQUEST__ || function(){ return Promise.reject(new Error("request not injected")); });
const { Refresh,
  Timer,
  VideoPlay,
  VideoPause,
  FullScreen,
  CircleCheck,
  CircleClose,
  Warning,
  Lock,
  Document,
  Headset,
  Reading,
  Clock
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


const props = __props;

const SERVICE = {
  courses: '/api/lc/data-service/xxzx_chapter_learn_courses',
  resolve: '/api/lc/data-service/xxzx_chapter_learn_resolve',
  steps: '/api/lc/data-service/xxzx_chapter_learn_steps',
  checks: '/api/lc/data-service/xxzx_chapter_learn_check_list',
  save: '/api/lc/data-service/xxzx_chapter_learn_save_progress',
  state: '/api/lc/data-service/xxzx_chapter_learn_check_point',
  finish: '/api/lc/data-service/xxzx_chapter_learn_finish'
};

const route = useRoute();
const appKey = computed(() => {
  const hit = (route.path || '').match(/\/app\/([^/]+)\//);
  if (hit) return hit[1]
  return window.__HC_APP_ID__ || ''
});

const identity = reactive({ userId: '', userName: '', ready: false, error: '' });
const entry = reactive({ entryId: '', recordId: '', chapterId: '', courseId: '', position: '' });

const courses = ref([]);
const coursesLoading = ref(false);
const coursesError = ref('');
const coursePick = ref('');

const matchRow = ref(null);
const steps = ref([]);
const stepsLoading = ref(false);
const stepsError = ref('');
const activeChapterId = ref('');
const stepSeq = ref(0);
const leftTab = ref('player');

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
const playerEl = ref(null);
const videoEl = ref(null);
const videoFailed = ref(false);
const isFullscreen = ref(false);
const videoUrl = computed(() => {
  const step = currentStep.value;
  if (!step) return ''
  if (step.courseware_type && step.courseware_type !== '视频') return ''
  const url = String(step.attachment_url || '').trim();
  return /\.(mp4|webm|ogg|ogv|mov)(\?|$)/i.test(url) ? url : ''
});

const sessionFails = ref(0);
const lostFailCount = ref(0);
const failThreshold = ref(FAIL_THRESHOLD);

const check = reactive({
  visible: false,
  remain: CHECK_TIMEOUT,
  phase: 'ask',
  result: '',
  busy: false,
  error: '',
  startedAt: 0,
  timer: null
});
const interrupt = reactive({ visible: false, busy: false });
const finish = reactive({ visible: false, busy: false });

const checks = ref([]);
const checkTotal = ref(0);
const checkPage = ref(1);
const checkPerPage = ref(CHECK_PER_PAGE);
const checksLoading = ref(false);
const checksError = ref('');

const form = reactive({ visible: false, kind: '', title: '', path: '', mode: 'view', id: '', preset: null, hint: '' });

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
const needLocate = computed(() => !steps.value.length || !activeRecordId.value);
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
    return acc + Math.max(0, Math.min(100, Number(row.study_progress) || 0))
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
computed(() => canInteract.value && player.cursor < player.total);
const canAsk = computed(() => !!currentStep.value && !!coursePick.value);
const canFinish = computed(
  () => !!activeRecordId.value && steps.value.length > 0 && missingMandatory.value === 0 && finishedCount.value < steps.value.length
);
const statusTagType = computed(() => {
  const step = currentStep.value;
  if (!step) return 'info'
  if (step.finish_flag === '1') return 'success'
  if (step.study_status === '已中断') return 'danger'
  return 'primary'
});
const coursewareIcon = computed(() => {
  const type = currentStep.value ? currentStep.value.courseware_type : '';
  if (type === '文档') return Document
  if (type === '音频') return Headset
  return VideoPlay
});
const durationText = computed(() => timeText(player.total));
const positionText = computed(() => {
  const step = currentStep.value;
  if (!step) return '—'
  return step.last_position || '章首'
});
const checkTitle = computed(() => `请确认你正在学习《${currentStep.value ? currentStep.value.chapter_name : '当前章节'}》`);
const checkDesc = computed(() => {
  if (check.phase === 'done') return '本次判定已落库，明细可在页面底部逐条核对。'
  return `限时 ${CHECK_TIMEOUT} 秒响应：点「我在学习」计入本段有效学时并推进进度，点「无法确认」或到点未响应则该时段不计。`
});
const lastCheckText = computed(() => {
  const step = currentStep.value;
  if (!step || !step.last_check_result) return '尚无校验记录'
  return `${step.last_check_result} · ${step.last_check_time || '时间待补'}`
});
const nextCheckText = computed(() => {
  if (interruptFlag.value) return '本次学习已中断，点「继续学习」恢复计时'
  if (chapterLocked.value) return '章节未发布，校验与推进已停用'
  if (player.cursor >= player.total) return '本章已播放到末尾，点「立即校验」完成本段判定'
  const gap = checkGap();
  const left = Math.max(0, gap - player.segment);
  if (player.playing) return `距下次校验 ${timeText(left)}（间隔 ${timeText(gap)}）`
  return `暂停中 · 下次校验还需播放 ${timeText(left)}`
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

function num(value) {
  const n = Number(value);
  return Number.isFinite(n) ? n : 0
}

function timeText(seconds) {
  const total = Math.max(0, Math.round(num(seconds)));
  const m = String(Math.floor(total / 60)).padStart(2, '0');
  const s = String(total % 60).padStart(2, '0');
  return `${m}:${s}`
}

function hoursText(value) {
  const n = Number(value);
  if (!Number.isFinite(n)) return '0'
  return String(Math.round(n * 10) / 10)
}

function resultTone(result) {
  if (result === '已通过') return 'pass'
  if (result === '已失败') return 'fail'
  if (result === '已超时') return 'timeout'
  return 'wait'
}

function resultIcon(result) {
  if (result === '已通过') return CircleCheck
  if (result === '已失败') return CircleClose
  if (result === '已超时') return Warning
  return Clock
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
    (row) => row.study_status === '学习中' || row.study_status === '已中断' || Number(row.study_progress) > 0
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
  return `进入「${step.chapter_name}」并定位本人断点`
}

function stepStatusText(step, idx) {
  if (!step) return '未开始'
  if (step.finish_flag === '1') return '已完成'
  if (String(step.chapter_id) === String(activeChapterId.value)) return '进行中'
  if (step.chapter_status !== '已发布') return '未发布·不可推进'
  if (isLocked(step, idx)) return '待前序完成'
  return '待学'
}

function stepClass(step, idx) {
  return {
    'is-active': String(step.chapter_id) === String(activeChapterId.value),
    'is-done': step.finish_flag === '1',
    'is-locked': isLocked(step, idx)
  }
}

function selectChapter(step, idx) {
  if (!step) return
  if (isLocked(step, idx)) {
    ElMessage.warning(lockText(step, idx));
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
  if (String(step.chapter_id) === String(activeChapterId.value)) return
  saveNow().finally(() => {
    activeChapterId.value = String(step.chapter_id);
    leftTab.value = 'player';
    resetPlayer();
    loadChecks(1);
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
    try { videoEl.value.currentTime = 0; } catch (err) { /* 元素切换中，忽略 */ }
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

function togglePlay() {
  if (!canInteract.value) {
    ElMessage.warning(chapterLocked.value ? '章节未发布，播放已停用' : '本次学习已中断，请先继续学习');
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
      try { videoEl.value.currentTime = 0; } catch (err) { /* noop */ }
    }
    const playing = videoEl.value.play();
    if (playing && playing.catch) playing.catch(() => ElMessage.warning('课件视频无法播放，请刷新后重试'));
    return
  }
  if (player.cursor >= player.total) {
    ElMessage.info('本章已播放到末尾，请完成校验或切到下一章');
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
    try { videoEl.value.pause(); } catch (err) { /* noop */ }
  }
}

watch(leftTab, (name) => {
  if (name !== 'player' && player.playing) pausePlayer();
});

function onSeek(value) {
  player.cursor = Math.max(0, Math.min(player.total, num(value)));
  cursorValue.value = player.cursor;
  if (videoEl.value) {
    try { videoEl.value.currentTime = player.cursor; } catch (err) { /* noop */ }
  }
}

function replaySegment() {
  if (!canInteract.value) return
  player.segment = 0;
  player.cursor = player.progressAnchor;
  cursorValue.value = player.cursor;
  if (videoEl.value) {
    try { videoEl.value.currentTime = player.progressAnchor; } catch (err) { /* noop */ }
  }
}

function tick() {
  if (!player.playing || check.visible) return
  if (typeof document !== 'undefined' && document.visibilityState !== 'visible') return
  if (!videoUrl.value) {
    player.cursor = Math.min(player.total, player.cursor + 1);
    cursorValue.value = player.cursor;
  }
  player.segment += 1;
  player.pendingSave += 1;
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
  try { el.currentTime = player.cursor; } catch (err) { /* noop */ }
}

function onVideoTime() {
  const el = videoEl.value;
  if (!el) return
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
  const target = playerEl.value;
  if (!target) return
  if (typeof document === 'undefined') return
  if (document.fullscreenElement) {
    document.exitFullscreen();
    return
  }
  if (target.requestFullscreen) {
    const req = target.requestFullscreen();
    if (req && req.catch) req.catch(() => ElMessage.warning('当前浏览器不支持全屏'));
  } else {
    ElMessage.warning('当前浏览器不支持全屏');
  }
}

function openCheck(manual) {
  if (!canInteract.value) {
    ElMessage.warning(chapterLocked.value ? '章节未发布，不能校验' : '本次学习已中断，请先继续学习');
    return
  }
  if (check.visible) return
  pausePlayer();
  if (manual && player.segment <= 0) player.segment = 0;
  check.visible = true;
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
    if (step.study_progress >= 100) {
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
    ElMessage.warning('中断标记回写失败，已停计时，请点「刷新」核对状态');
  })
}

function resumeStudy() {
  if (!activeRecordId.value) return
  interrupt.busy = true;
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
      interrupt.visible = false;
      ElMessage.success('已恢复学习：从断点继续，失败计数清零');
      loadSteps(matchRow.value || { course_id: coursePick.value });
    })
    .catch((err) => {
      ElMessage.error((err && err.message) || '恢复学习失败');
    })
    .finally(() => {
      interrupt.busy = false;
    })
}

function closeCheck() {
  check.visible = false;
  if (checkClock) {
    window.clearInterval(checkClock);
    checkClock = null;
  }
  if (sessionFails.value >= failThreshold.value) {
    interrupt.visible = true;
    return
  }
  if (canInteract.value && player.cursor < player.total) player.playing = true;
}

function saveNow(force) {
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
  return callService(SERVICE.save, {
    userId: identity.userId,
    recordId: activeRecordId.value,
    addSeconds,
    passSeconds,
    progress,
    position: `第${Math.min(120, Math.floor(Math.max(0, player.cursor) / SEGMENT_SECONDS) + 1)}段`
  })
    .then(() => {
      step.study_duration = num(step.study_duration) + Math.floor(addSeconds / 60);
      step.valid_hours = Number((num(step.valid_hours) + passSeconds / 3600).toFixed(1));
      step.study_progress = Math.max(num(step.study_progress), progress);
      if (progress >= 100) {
        step.finish_flag = '1';
        step.study_status = '已完成';
      }
      step.last_position = `第${Math.min(120, Math.floor(Math.max(0, player.cursor) / SEGMENT_SECONDS) + 1)}段`;
      stampText.value = nowStamp();
    })
    .catch(() => {
      player.pendingSave += addSeconds;
      player.pendingValid += passSeconds;
      ElMessage.warning('断点保存失败，已学秒数仍记在页面上，可点「刷新」后重试');
    })
}

function askFinish() {
  if (!canFinish.value) {
    ElMessage.warning(finishHint.value);
    return
  }
  finish.visible = true;
}

function confirmFinish() {
  if (!matchRow.value && !coursePick.value) return
  finish.busy = true;
  return callService(SERVICE.finish, {
    userId: identity.userId,
    courseId: matchRow.value ? matchRow.value.course_id : coursePick.value
  })
    .then((payload) => {
      const affected = num(payload && payload.affected !== undefined ? payload.affected : payload);
      if (affected <= 0) {
        ElMessage.warning('还有未完成的必修章节，结课未回写，请按提示补齐');
        return
      }
      finish.visible = false;
      ElMessage.success('课程已完成，完成时间已回写');
      return loadSteps(matchRow.value || { course_id: coursePick.value }).then(() => loadCourses())
    })
    .catch((err) => {
      ElMessage.error((err && err.message) || '结课回写失败');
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
  loadChecks(page);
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

function openAsk() {
  const step = currentStep.value;
  if (!step) {
    ElMessage.warning('先定位到具体章节再提问');
    return
  }
  form.kind = 'question';
  form.mode = 'add';
  form.id = '';
  form.title = '页内提问';
  form.path = `/app/${appKey.value}/dynamic/${QUESTION_TABLE}/form`;
  form.hint = `已按当前章节预填：${courseName.value} / ${step.chapter_name}，可在表单内改选`;
  form.preset = { course_ref: matchRow.value ? matchRow.value.course_id : coursePick.value, chapter_ref: step.chapter_id };
  form.visible = true;
}

function openChapterView(step) {
  if (!step) return
  form.kind = 'chapter';
  form.mode = 'view';
  form.id = step.chapter_id;
  form.title = '章节详情';
  form.path = `/app/${appKey.value}/dynamic/${CHAPTER_TABLE}/form`;
  form.hint = '章节由课程资源管理维护，本页只读关闭';
  form.preset = null;
  form.visible = true;
}

function openCheckView(row) {
  if (!row || !row.check_id) return
  form.kind = 'check';
  form.mode = 'view';
  form.id = row.check_id;
  form.title = '校验记录';
  form.path = `/app/${appKey.value}/dynamic/${CHECK_TABLE}/form`;
  form.hint = '校验记录只读，本页不改写';
  form.preset = null;
  form.visible = true;
}

function onFormSaved() {
  form.visible = false;
  ElMessage.success('已保存，正在刷新本页数据');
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

function nowStamp(withTime) {
  const d = new Date();
  const p = (n) => String(n).padStart(2, '0');
  const date = `${d.getFullYear()}-${p(d.getMonth() + 1)}-${p(d.getDate())}`;
  if (withTime) return `${date} ${p(d.getHours())}:${p(d.getMinutes())}:${p(d.getSeconds())}`
  return `${p(d.getHours())}:${p(d.getMinutes())}:${p(d.getSeconds())}`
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
  resolveComponent("el-option");
  resolveComponent("el-select");
  const _component_el_icon = resolveComponent("el-icon");
  const _component_el_button = resolveComponent("el-button");
  const _component_el_alert = resolveComponent("el-alert");
  const _component_el_tag = resolveComponent("el-tag");
  const _component_el_slider = resolveComponent("el-slider");
  const _component_el_tab_pane = resolveComponent("el-tab-pane");
  const _component_el_table_column = resolveComponent("el-table-column");
  const _component_el_table = resolveComponent("el-table");
  const _component_el_pagination = resolveComponent("el-pagination");
  const _component_el_tabs = resolveComponent("el-tabs");
  const _component_el_progress = resolveComponent("el-progress");
  const _component_el_dialog = resolveComponent("el-dialog");
  const _component_el_descriptions_item = resolveComponent("el-descriptions-item");
  const _component_el_descriptions = resolveComponent("el-descriptions");
  const _component_dynamic_renderer = resolveComponent("dynamic-renderer");
  const _directive_loading = resolveDirective("loading");

  return (openBlock(), createElementBlock("div", _hoisted_1, [
    createCommentVNode("", true),
    (identity.error)
      ? (openBlock(), createBlock(_component_el_alert, {
          key: 1,
          class: "zj-alert",
          type: "warning",
          closable: false,
          "show-icon": ""
        }, {
          title: withCtx(() => [
            createElementVNode("span", _hoisted_7, toDisplayString(identity.error), 1),
            createVNode(_component_el_button, {
              link: "",
              type: "primary",
              onClick: boot
            }, {
              default: withCtx(() => [...(_cache[16] || (_cache[16] = [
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
          key: 2,
          class: "zj-alert",
          type: "error",
          closable: false,
          "show-icon": ""
        }, {
          title: withCtx(() => [
            createElementVNode("span", _hoisted_8, "章节学习数据加载失败：" + toDisplayString(pageError.value), 1),
            createVNode(_component_el_button, {
              link: "",
              type: "primary",
              onClick: reloadAll
            }, {
              default: withCtx(() => [...(_cache[17] || (_cache[17] = [
                createTextVNode("重试", -1)
              ]))]),
              _: 1
            })
          ]),
          _: 1
        }))
      : createCommentVNode("", true),
    createCommentVNode("", true),
    createElementVNode("div", _hoisted_10, [
      createElementVNode("main", _hoisted_11, [
        (needLocate.value)
          ? (openBlock(), createElementBlock("section", _hoisted_12, [
              _cache[28] || (_cache[28] = createElementVNode("div", { class: "zj-panel__head" }, [
                createElementVNode("h2", { class: "zj-panel__title" }, "先定位要学的章节"),
                createElementVNode("span", { class: "zj-panel__hint" }, "没有从工作台/我的课程带参进入时，在这里选课程与章节，落点仍按本人断点")
              ], -1)),
              (coursesLoading.value)
                ? (openBlock(), createElementBlock("div", _hoisted_13, [
                    (openBlock(), createElementBlock(Fragment, null, renderList(4, (n) => {
                      return createElementVNode("i", {
                        key: n,
                        class: "zj-skeleton__row"
                      })
                    }), 64))
                  ]))
                : (coursesError.value)
                  ? (openBlock(), createElementBlock("div", _hoisted_14, [
                      createVNode(_component_el_icon, null, {
                        default: withCtx(() => [
                          createVNode(unref(Warning))
                        ]),
                        _: 1
                      }),
                      _cache[20] || (_cache[20] = createElementVNode("p", { class: "zj-state__main" }, "课程清单没取到", -1)),
                      createElementVNode("p", _hoisted_15, toDisplayString(coursesError.value), 1),
                      createVNode(_component_el_button, {
                        size: "small",
                        onClick: loadCourses
                      }, {
                        default: withCtx(() => [...(_cache[19] || (_cache[19] = [
                          createTextVNode("重试", -1)
                        ]))]),
                        _: 1
                      })
                    ]))
                  : (!courses.value.length)
                    ? (openBlock(), createElementBlock("div", _hoisted_16, [
                        createVNode(_component_el_icon, null, {
                          default: withCtx(() => [
                            createVNode(unref(Reading))
                          ]),
                          _: 1
                        }),
                        _cache[21] || (_cache[21] = createElementVNode("p", { class: "zj-state__main" }, "你名下还没有学习记录", -1)),
                        _cache[22] || (_cache[22] = createElementVNode("p", { class: "zj-state__sub" }, "先到「我的课程」领取课程，再回来按章学习", -1))
                      ]))
                    : (openBlock(), createElementBlock("div", _hoisted_17, [
                        createElementVNode("div", _hoisted_18, [
                          _cache[23] || (_cache[23] = createElementVNode("span", { class: "zj-locate__label" }, "本人课程", -1)),
                          (openBlock(true), createElementBlock(Fragment, null, renderList(courses.value, (item) => {
                            return (openBlock(), createElementBlock("button", {
                              key: item.course_id,
                              type: "button",
                              class: normalizeClass(["zj-locate__card", { 'is-active': String(item.course_id) === String(coursePick.value) }]),
                              onClick: $event => (onCoursePick(String(item.course_id)))
                            }, [
                              createElementVNode("b", _hoisted_20, toDisplayString(item.course_name), 1),
                              createElementVNode("span", _hoisted_21, toDisplayString(item.chapter_count) + " 章 · 已完成 " + toDisplayString(item.finished_num) + " · " + toDisplayString(item.last_time || '未开始'), 1)
                            ], 10, _hoisted_19))
                          }), 128))
                        ]),
                        createElementVNode("div", _hoisted_22, [
                          _cache[27] || (_cache[27] = createElementVNode("span", { class: "zj-locate__label" }, "该课程章节", -1)),
                          (stepsLoading.value)
                            ? (openBlock(), createElementBlock("div", _hoisted_23, [
                                (openBlock(), createElementBlock(Fragment, null, renderList(3, (n) => {
                                  return createElementVNode("i", {
                                    key: n,
                                    class: "zj-skeleton__row"
                                  })
                                }), 64))
                              ]))
                            : (stepsError.value)
                              ? (openBlock(), createElementBlock("div", _hoisted_24, [
                                  _cache[25] || (_cache[25] = createElementVNode("p", { class: "zj-state__main" }, "章节没取到", -1)),
                                  createVNode(_component_el_button, {
                                    size: "small",
                                    onClick: loadSteps
                                  }, {
                                    default: withCtx(() => [...(_cache[24] || (_cache[24] = [
                                      createTextVNode("重试", -1)
                                    ]))]),
                                    _: 1
                                  })
                                ]))
                              : (!steps.value.length)
                                ? (openBlock(), createElementBlock("div", _hoisted_25, [...(_cache[26] || (_cache[26] = [
                                    createElementVNode("p", { class: "zj-state__main" }, "该课程未挂章节", -1),
                                    createElementVNode("p", { class: "zj-state__sub" }, "请联系课程开发员补章节后再学", -1)
                                  ]))]))
                                : (openBlock(true), createElementBlock(Fragment, { key: 3 }, renderList(steps.value, (step, idx) => {
                                    return (openBlock(), createElementBlock("button", {
                                      key: step.chapter_id,
                                      type: "button",
                                      class: normalizeClass(["zj-locate__card", { 'is-active': step.chapter_id === activeChapterId.value }]),
                                      onClick: $event => (selectChapter(step, idx))
                                    }, [
                                      createElementVNode("b", _hoisted_27, toDisplayString(step.chapter_name), 1),
                                      createElementVNode("span", _hoisted_28, toDisplayString(step.study_type) + " · " + toDisplayString(step.chapter_hours) + " 学时 · " + toDisplayString(stepStatusText(step, idx)), 1)
                                    ], 10, _hoisted_26))
                                  }), 128))
                        ])
                      ]))
            ]))
          : (openBlock(), createElementBlock("section", _hoisted_29, [
              createElementVNode("div", _hoisted_30, [
                createElementVNode("div", _hoisted_31, [
                  createElementVNode("h2", _hoisted_32, toDisplayString(courseName.value), 1),
                  createElementVNode("p", _hoisted_33, toDisplayString(currentStep.value.chapter_name) + " · " + toDisplayString(currentStep.value.courseware_name || '课件待挂') + " · " + toDisplayString(currentStep.value.courseware_type || '未标类型'), 1)
                ]),
                createElementVNode("div", _hoisted_34, [
                  createVNode(_component_el_tag, {
                    class: "zj-tag",
                    size: "small",
                    effect: "plain"
                  }, {
                    default: withCtx(() => [
                      createTextVNode(toDisplayString(currentStep.value.study_type || '未标'), 1)
                    ]),
                    _: 1
                  }),
                  createVNode(_component_el_tag, {
                    class: "zj-tag",
                    size: "small",
                    type: statusTagType.value,
                    effect: "light"
                  }, {
                    default: withCtx(() => [
                      createTextVNode(toDisplayString(currentStep.value.study_status || '未开始'), 1)
                    ]),
                    _: 1
                  }, 8, ["type"]),
                  (chapterLocked.value)
                    ? (openBlock(), createBlock(_component_el_tag, {
                        key: 0,
                        class: "zj-tag",
                        size: "small",
                        type: "info",
                        effect: "plain"
                      }, {
                        default: withCtx(() => [...(_cache[29] || (_cache[29] = [
                          createTextVNode(" 未发布·不可推进 ", -1)
                        ]))]),
                        _: 1
                      }))
                    : createCommentVNode("", true),
                  createVNode(_component_el_button, {
                    link: "",
                    type: "primary",
                    class: "zj-chapter-link",
                    onClick: _cache[1] || (_cache[1] = $event => (openChapterView(currentStep.value)))
                  }, {
                    default: withCtx(() => [...(_cache[30] || (_cache[30] = [
                      createTextVNode("章节详情", -1)
                    ]))]),
                    _: 1
                  })
                ])
              ]),
              createVNode(_component_el_tabs, {
                modelValue: leftTab.value,
                "onUpdate:modelValue": _cache[5] || (_cache[5] = $event => ((leftTab).value = $event)),
                class: "zj-tabs"
              }, {
                default: withCtx(() => [
                  createVNode(_component_el_tab_pane, {
                    label: "视频播放",
                    name: "player"
                  }, {
                    default: withCtx(() => [
                      createElementVNode("div", {
                        ref_key: "playerEl",
                        ref: playerEl,
                        class: normalizeClass(["zj-player", { 'is-playing': player.playing, 'is-locked': chapterLocked.value }])
                      }, [
                        createElementVNode("div", _hoisted_35, [
                          (videoUrl.value && !videoFailed.value)
                            ? (openBlock(), createElementBlock("video", {
                                key: 0,
                                ref_key: "videoEl",
                                ref: videoEl,
                                class: "zj-video",
                                src: videoUrl.value,
                                playsinline: "",
                                preload: "metadata",
                                onLoadedmetadata: onVideoMeta,
                                onTimeupdate: onVideoTime,
                                onPlay: onVideoPlay,
                                onPause: onVideoPause,
                                onEnded: onVideoEnded,
                                onError: onVideoError
                              }, null, 40, _hoisted_36))
                            : (openBlock(), createElementBlock("div", _hoisted_37, [
                                createVNode(_component_el_icon, { class: "zj-player__icon" }, {
                                  default: withCtx(() => [
                                    (openBlock(), createBlock(resolveDynamicComponent(coursewareIcon.value)))
                                  ]),
                                  _: 1
                                }),
                                createElementVNode("p", _hoisted_38, toDisplayString(currentStep.value.chapter_goal || '本章学习目标待补，按课件顺序学完即可'), 1)
                              ])),
                          createElementVNode("span", _hoisted_39, toDisplayString(currentStep.value.courseware_type || '课件') + " · " + toDisplayString(durationText.value), 1),
                          (player.playing)
                            ? (openBlock(), createElementBlock("span", _hoisted_40, "正在计时"))
                            : (chapterLocked.value)
                              ? (openBlock(), createElementBlock("span", _hoisted_41, "已停用"))
                              : createCommentVNode("", true)
                        ]),
                        createElementVNode("div", _hoisted_42, [
                          createVNode(_component_el_button, {
                            circle: "",
                            class: "zj-play",
                            disabled: chapterLocked.value,
                            onClick: togglePlay
                          }, {
                            default: withCtx(() => [
                              createVNode(_component_el_icon, null, {
                                default: withCtx(() => [
                                  (openBlock(), createBlock(resolveDynamicComponent(player.playing ? unref(VideoPause) : unref(VideoPlay))))
                                ]),
                                _: 1
                              })
                            ]),
                            _: 1
                          }, 8, ["disabled"]),
                          createElementVNode("span", _hoisted_43, toDisplayString(timeText(player.cursor)), 1),
                          createVNode(_component_el_slider, {
                            modelValue: cursorValue.value,
                            "onUpdate:modelValue": _cache[2] || (_cache[2] = $event => ((cursorValue).value = $event)),
                            class: "zj-slider",
                            max: player.total,
                            "show-tooltip": false,
                            disabled: chapterLocked.value,
                            onChange: onSeek
                          }, null, 8, ["modelValue", "max", "disabled"]),
                          createElementVNode("span", _hoisted_44, toDisplayString(durationText.value), 1),
                          createElementVNode("span", _hoisted_45, "断点 " + toDisplayString(positionText.value), 1),
                          createVNode(_component_el_button, {
                            link: "",
                            class: "zj-replay",
                            disabled: chapterLocked.value,
                            onClick: replaySegment
                          }, {
                            default: withCtx(() => [...(_cache[31] || (_cache[31] = [
                              createTextVNode("重播本段", -1)
                            ]))]),
                            _: 1
                          }, 8, ["disabled"]),
                          createVNode(_component_el_button, {
                            link: "",
                            class: "zj-full",
                            disabled: !videoUrl.value,
                            onClick: toggleFullscreen
                          }, {
                            default: withCtx(() => [
                              createVNode(_component_el_icon, null, {
                                default: withCtx(() => [
                                  createVNode(unref(FullScreen))
                                ]),
                                _: 1
                              }),
                              createElementVNode("span", null, toDisplayString(isFullscreen.value ? '退出全屏' : '全屏'), 1)
                            ]),
                            _: 1
                          }, 8, ["disabled"])
                        ])
                      ], 2),
                      createElementVNode("p", _hoisted_46, [
                        (chapterLocked.value)
                          ? (openBlock(), createElementBlock("span", _hoisted_47, "章节「" + toDisplayString(currentStep.value.chapter_status) + "」：只可回看既有记录，播放与计时已停用，推进需章节发布后重新进入。", 1))
                          : (openBlock(), createElementBlock("span", _hoisted_48, "只在页面可见且播放中累计时长；拖拽时间轴只改播放头，不计入观看与学时；切到「章节内容」页签会自动暂停。"))
                      ]),
                      createElementVNode("div", _hoisted_49, [
                        createElementVNode("div", _hoisted_50, [
                          createElementVNode("div", _hoisted_51, [
                            _cache[32] || (_cache[32] = createElementVNode("span", { class: "zj-metric__label" }, "本段观看", -1)),
                            createElementVNode("b", _hoisted_52, toDisplayString(timeText(player.segment)), 1)
                          ]),
                          createElementVNode("div", _hoisted_53, [
                            _cache[33] || (_cache[33] = createElementVNode("span", { class: "zj-metric__label" }, "本次有效", -1)),
                            createElementVNode("b", _hoisted_54, toDisplayString(timeText(player.validSeconds)), 1)
                          ]),
                          createElementVNode("div", _hoisted_55, [
                            _cache[34] || (_cache[34] = createElementVNode("span", { class: "zj-metric__label" }, "本章有效学时", -1)),
                            createElementVNode("b", _hoisted_56, toDisplayString(hoursText(currentStep.value.valid_hours)), 1)
                          ]),
                          createElementVNode("div", {
                            class: normalizeClass(["zj-metric", { 'is-risk': sessionFails.value > 0 }])
                          }, [
                            _cache[35] || (_cache[35] = createElementVNode("span", { class: "zj-metric__label" }, "连续失败", -1)),
                            createElementVNode("b", _hoisted_57, toDisplayString(sessionFails.value) + " / " + toDisplayString(failThreshold.value), 1)
                          ], 2)
                        ]),
                        createElementVNode("div", _hoisted_58, [
                          createVNode(_component_el_icon, { class: "zj-gate__icon" }, {
                            default: withCtx(() => [
                              createVNode(unref(Timer))
                            ]),
                            _: 1
                          }),
                          createElementVNode("span", _hoisted_59, toDisplayString(nextCheckText.value), 1),
                          createElementVNode("span", _hoisted_60, "最近校验：" + toDisplayString(lastCheckText.value), 1)
                        ]),
                        createElementVNode("div", _hoisted_61, [
                          (interruptFlag.value)
                            ? (openBlock(), createBlock(_component_el_button, {
                                key: 0,
                                type: "danger",
                                plain: "",
                                loading: interrupt.busy,
                                onClick: resumeStudy
                              }, {
                                default: withCtx(() => [...(_cache[36] || (_cache[36] = [
                                  createTextVNode("继续学习", -1)
                                ]))]),
                                _: 1
                              }, 8, ["loading"]))
                            : createCommentVNode("", true),
                          createVNode(_component_el_button, {
                            disabled: !canInteract.value,
                            onClick: _cache[3] || (_cache[3] = $event => (openCheck(true)))
                          }, {
                            default: withCtx(() => [...(_cache[37] || (_cache[37] = [
                              createTextVNode("立即校验", -1)
                            ]))]),
                            _: 1
                          }, 8, ["disabled"]),
                          createVNode(_component_el_button, {
                            disabled: !canAsk.value,
                            onClick: openAsk
                          }, {
                            default: withCtx(() => [...(_cache[38] || (_cache[38] = [
                              createTextVNode("提问", -1)
                            ]))]),
                            _: 1
                          }, 8, ["disabled"]),
                          createVNode(_component_el_button, {
                            type: "primary",
                            class: "zj-finish",
                            disabled: !canFinish.value,
                            onClick: askFinish
                          }, {
                            default: withCtx(() => [...(_cache[39] || (_cache[39] = [
                              createTextVNode("完成课程", -1)
                            ]))]),
                            _: 1
                          }, 8, ["disabled"])
                        ]),
                        createElementVNode("p", {
                          class: normalizeClass(["zj-gate__hint", { 'is-risk': !canFinish.value && sessionFails.value > 0 }])
                        }, toDisplayString(finishHint.value), 3)
                      ])
                    ]),
                    _: 1
                  }),
                  createVNode(_component_el_tab_pane, {
                    label: "章节内容",
                    name: "content"
                  }, {
                    default: withCtx(() => [
                      createElementVNode("div", _hoisted_62, [
                        createElementVNode("div", _hoisted_63, [
                          _cache[40] || (_cache[40] = createElementVNode("span", { class: "zj-info__label" }, "章节名称", -1)),
                          createElementVNode("b", _hoisted_64, toDisplayString(currentStep.value.chapter_name), 1)
                        ]),
                        createElementVNode("div", _hoisted_65, [
                          _cache[41] || (_cache[41] = createElementVNode("span", { class: "zj-info__label" }, "结构", -1)),
                          createElementVNode("b", _hoisted_66, toDisplayString(currentStep.value.study_type || '未标'), 1)
                        ]),
                        createElementVNode("div", _hoisted_67, [
                          _cache[42] || (_cache[42] = createElementVNode("span", { class: "zj-info__label" }, "章节学时", -1)),
                          createElementVNode("b", _hoisted_68, toDisplayString(currentStep.value.chapter_hours) + " 学时", 1)
                        ]),
                        createElementVNode("div", _hoisted_69, [
                          _cache[43] || (_cache[43] = createElementVNode("span", { class: "zj-info__label" }, "章节状态", -1)),
                          createElementVNode("b", _hoisted_70, toDisplayString(currentStep.value.chapter_status || '—'), 1)
                        ]),
                        createElementVNode("div", _hoisted_71, [
                          _cache[44] || (_cache[44] = createElementVNode("span", { class: "zj-info__label" }, "课件", -1)),
                          createElementVNode("b", _hoisted_72, toDisplayString(currentStep.value.courseware_name || '课件待挂') + " · " + toDisplayString(currentStep.value.courseware_type || '未标类型'), 1)
                        ]),
                        createElementVNode("div", _hoisted_73, [
                          _cache[45] || (_cache[45] = createElementVNode("span", { class: "zj-info__label" }, "最近断点 / 进度", -1)),
                          createElementVNode("b", _hoisted_74, toDisplayString(positionText.value) + " · " + toDisplayString(Math.max(0, Number(currentStep.value.study_progress) || 0)) + "%", 1)
                        ]),
                        createElementVNode("div", _hoisted_75, [
                          _cache[46] || (_cache[46] = createElementVNode("span", { class: "zj-info__label" }, "学习目标", -1)),
                          createElementVNode("b", _hoisted_76, toDisplayString(currentStep.value.chapter_goal || '本章学习目标待补，按课件顺序学完即可'), 1)
                        ])
                      ]),
                      createElementVNode("div", _hoisted_77, [
                        createElementVNode("div", _hoisted_78, [
                          _cache[47] || (_cache[47] = createElementVNode("h2", { class: "zj-panel__title" }, "校验明细", -1)),
                          createElementVNode("span", _hoisted_79, "每次弹层都会在这里留一条记录，共 " + toDisplayString(checkTotal.value) + " 条", 1)
                        ]),
                        withDirectives((openBlock(), createBlock(_component_el_table, {
                          data: checks.value,
                          class: "zj-table",
                          "empty-text": "本记录还没有校验事件",
                          size: "small"
                        }, {
                          default: withCtx(() => [
                            createVNode(_component_el_table_column, {
                              prop: "check_time",
                              label: "校验时间",
                              width: "168"
                            }),
                            createVNode(_component_el_table_column, {
                              prop: "check_type",
                              label: "方式",
                              width: "96"
                            }),
                            createVNode(_component_el_table_column, {
                              label: "结果",
                              width: "96"
                            }, {
                              default: withCtx(({ row }) => [
                                createElementVNode("span", {
                                  class: normalizeClass(["zj-res", 'zj-res--' + resultTone(row.check_result)])
                                }, [
                                  createVNode(_component_el_icon, null, {
                                    default: withCtx(() => [
                                      (openBlock(), createBlock(resolveDynamicComponent(resultIcon(row.check_result))))
                                    ]),
                                    _: 2
                                  }, 1024),
                                  createTextVNode(" " + toDisplayString(row.check_result || '待校验'), 1)
                                ], 2)
                              ]),
                              _: 1
                            }),
                            createVNode(_component_el_table_column, {
                              prop: "response_seconds",
                              label: "响应(秒)",
                              width: "96",
                              align: "right"
                            }),
                            createVNode(_component_el_table_column, {
                              prop: "timeout_seconds",
                              label: "超时(秒)",
                              width: "96",
                              align: "right"
                            }),
                            createVNode(_component_el_table_column, {
                              prop: "fail_count",
                              label: "连续失败",
                              width: "92",
                              align: "right"
                            }),
                            createVNode(_component_el_table_column, {
                              label: "计学时",
                              width: "92"
                            }, {
                              default: withCtx(({ row }) => [
                                createElementVNode("span", {
                                  class: normalizeClass(row.count_hours_flag === '1' ? 'zj-count' : 'zj-count zj-count--off')
                                }, toDisplayString(row.count_hours_flag === '1' ? '计入' : '不计'), 3)
                              ]),
                              _: 1
                            }),
                            createVNode(_component_el_table_column, {
                              prop: "handle_note",
                              label: "处置说明",
                              "min-width": "150",
                              "show-overflow-tooltip": ""
                            }),
                            createVNode(_component_el_table_column, {
                              label: "操作",
                              width: "104",
                              fixed: "right"
                            }, {
                              default: withCtx(({ row }) => [
                                createVNode(_component_el_button, {
                                  link: "",
                                  type: "primary",
                                  onClick: $event => (openCheckView(row))
                                }, {
                                  default: withCtx(() => [...(_cache[48] || (_cache[48] = [
                                    createTextVNode("查看记录", -1)
                                  ]))]),
                                  _: 1
                                }, 8, ["onClick"])
                              ]),
                              _: 1
                            })
                          ]),
                          _: 1
                        }, 8, ["data"])), [
                          [_directive_loading, checksLoading.value]
                        ]),
                        (checksError.value)
                          ? (openBlock(), createElementBlock("div", _hoisted_80, [
                              _cache[50] || (_cache[50] = createElementVNode("p", { class: "zj-state__main" }, "校验明细没取到", -1)),
                              createVNode(_component_el_button, {
                                size: "small",
                                onClick: _cache[4] || (_cache[4] = $event => (loadChecks(checkPage.value)))
                              }, {
                                default: withCtx(() => [...(_cache[49] || (_cache[49] = [
                                  createTextVNode("重试", -1)
                                ]))]),
                                _: 1
                              })
                            ]))
                          : createCommentVNode("", true),
                        createElementVNode("div", _hoisted_81, [
                          createVNode(_component_el_pagination, {
                            background: "",
                            layout: "total, prev, pager, next",
                            total: checkTotal.value,
                            "page-size": checkPerPage.value,
                            "current-page": checkPage.value,
                            onCurrentChange: onCheckPage
                          }, null, 8, ["total", "page-size", "current-page"])
                        ])
                      ])
                    ]),
                    _: 1
                  })
                ]),
                _: 1
              }, 8, ["modelValue"])
            ]))
      ]),
      (!needLocate.value)
        ? (openBlock(), createElementBlock("aside", _hoisted_82, [
            createElementVNode("div", _hoisted_83, [
              createElementVNode("div", null, [
                _cache[51] || (_cache[51] = createElementVNode("h2", { class: "zj-rail__title" }, "章节列表", -1)),
                createElementVNode("p", _hoisted_84, "第 " + toDisplayString(currentIndex.value + 1) + " / " + toDisplayString(steps.value.length) + " 步 · 已完成 " + toDisplayString(finishedCount.value) + " 章", 1)
              ]),
              createElementVNode("span", _hoisted_85, toDisplayString(coursePercent.value) + "%", 1)
            ]),
            createVNode(_component_el_progress, {
              class: "zj-rail__bar",
              percentage: coursePercent.value,
              "stroke-width": 6,
              "show-text": false
            }, null, 8, ["percentage"]),
            (stepsLoading.value)
              ? (openBlock(), createElementBlock("div", _hoisted_86, [
                  (openBlock(), createElementBlock(Fragment, null, renderList(3, (n) => {
                    return createElementVNode("i", {
                      key: n,
                      class: "zj-skeleton__card"
                    })
                  }), 64))
                ]))
              : (stepsError.value)
                ? (openBlock(), createElementBlock("div", _hoisted_87, [
                    _cache[53] || (_cache[53] = createElementVNode("p", { class: "zj-state__main" }, "章节列表没取到", -1)),
                    createVNode(_component_el_button, {
                      size: "small",
                      onClick: loadSteps
                    }, {
                      default: withCtx(() => [...(_cache[52] || (_cache[52] = [
                        createTextVNode("重试", -1)
                      ]))]),
                      _: 1
                    })
                  ]))
                : (!steps.value.length)
                  ? (openBlock(), createElementBlock("div", _hoisted_88, [...(_cache[54] || (_cache[54] = [
                      createElementVNode("p", { class: "zj-state__main" }, "该课程未挂章节", -1),
                      createElementVNode("p", { class: "zj-state__sub" }, "章节由课程开发员补齐后按顺序出现", -1)
                    ]))]))
                  : (openBlock(), createElementBlock("div", _hoisted_89, [
                      (openBlock(true), createElementBlock(Fragment, null, renderList(steps.value, (step, idx) => {
                        return (openBlock(), createElementBlock("button", {
                          key: step.chapter_id,
                          type: "button",
                          class: normalizeClass(["zj-chapcard", stepClass(step, idx)]),
                          "aria-current": step.chapter_id === activeChapterId.value ? 'step' : 'false',
                          "aria-disabled": isLocked(step, idx) ? 'true' : 'false',
                          title: lockText(step, idx),
                          onClick: $event => (selectChapter(step, idx))
                        }, [
                          createElementVNode("span", _hoisted_91, [
                            (step.finish_flag === '1')
                              ? (openBlock(), createBlock(_component_el_icon, { key: 0 }, {
                                  default: withCtx(() => [
                                    createVNode(unref(CircleCheck))
                                  ]),
                                  _: 1
                                }))
                              : (isLocked(step, idx))
                                ? (openBlock(), createBlock(_component_el_icon, { key: 1 }, {
                                    default: withCtx(() => [
                                      createVNode(unref(Lock))
                                    ]),
                                    _: 1
                                  }))
                                : (openBlock(), createElementBlock("span", _hoisted_92, toDisplayString(idx + 1), 1))
                          ]),
                          createElementVNode("span", _hoisted_93, [
                            createElementVNode("b", _hoisted_94, toDisplayString(step.chapter_name), 1),
                            createElementVNode("span", _hoisted_95, toDisplayString(step.study_type) + " · " + toDisplayString(step.chapter_hours) + " 学时 · " + toDisplayString(stepStatusText(step, idx)), 1),
                            createElementVNode("span", _hoisted_96, [
                              createElementVNode("i", {
                                style: normalizeStyle({ width: (step.finish_flag === '1' ? 100 : Math.max(0, Number(step.study_progress) || 0)) + '%' })
                              }, null, 4)
                            ])
                          ])
                        ], 10, _hoisted_90))
                      }), 128))
                    ]))
          ]))
        : createCommentVNode("", true)
    ]),
    createVNode(_component_el_dialog, {
      modelValue: check.visible,
      "onUpdate:modelValue": _cache[8] || (_cache[8] = $event => ((check.visible) = $event)),
      class: "zj-dialog zj-dialog--check",
      width: "480px",
      "close-on-click-modal": false,
      "close-on-press-escape": false,
      "show-close": check.phase === 'done',
      "append-to-body": "",
      "destroy-on-close": "",
      title: "学习校验"
    }, {
      footer: withCtx(() => [
        createElementVNode("span", _hoisted_102, [
          (check.phase === 'done')
            ? (openBlock(), createElementBlock(Fragment, { key: 0 }, [
                createTextVNode(toDisplayString(check.result === '已通过' ? '通过后播放继续，断点已回写' : (sessionFails.value >= failThreshold.value ? '已连续失败达阈值，本次学习将中断' : '可继续学习，下次间隔仍会校验')), 1)
              ], 64))
            : (openBlock(), createElementBlock(Fragment, { key: 1 }, [
                createTextVNode("校验必须响应，倒计时到点按已超时处理并计入连续失败")
              ], 64))
        ]),
        (check.phase !== 'done')
          ? (openBlock(), createElementBlock(Fragment, { key: 0 }, [
              createVNode(_component_el_button, {
                disabled: check.busy,
                onClick: _cache[6] || (_cache[6] = $event => (settle('已失败')))
              }, {
                default: withCtx(() => [...(_cache[56] || (_cache[56] = [
                  createTextVNode("无法确认", -1)
                ]))]),
                _: 1
              }, 8, ["disabled"]),
              createVNode(_component_el_button, {
                type: "primary",
                disabled: check.busy,
                loading: check.busy,
                onClick: _cache[7] || (_cache[7] = $event => (settle('已通过')))
              }, {
                default: withCtx(() => [...(_cache[57] || (_cache[57] = [
                  createTextVNode("我在学习", -1)
                ]))]),
                _: 1
              }, 8, ["disabled", "loading"])
            ], 64))
          : (openBlock(), createBlock(_component_el_button, {
              key: 1,
              type: "primary",
              disabled: check.busy,
              onClick: closeCheck
            }, {
              default: withCtx(() => [
                createTextVNode(toDisplayString(sessionFails.value >= failThreshold.value ? '查看中断说明' : '继续学习'), 1)
              ]),
              _: 1
            }, 8, ["disabled"]))
      ]),
      default: withCtx(() => [
        createElementVNode("div", _hoisted_97, [
          createElementVNode("div", {
            class: normalizeClass(["zj-check__ring", { 'is-risk': check.remain <= 10 && check.phase !== 'done' }])
          }, [
            createElementVNode("span", _hoisted_98, toDisplayString(check.phase === 'done' ? '—' : check.remain), 1),
            _cache[55] || (_cache[55] = createElementVNode("span", { class: "zj-check__unit" }, "秒", -1))
          ], 2),
          createElementVNode("p", _hoisted_99, toDisplayString(checkTitle.value), 1),
          createElementVNode("p", _hoisted_100, toDisplayString(checkDesc.value), 1),
          (check.error)
            ? (openBlock(), createElementBlock("p", _hoisted_101, "落库失败：" + toDisplayString(check.error) + "（可重试，本次判定不会丢）", 1))
            : createCommentVNode("", true),
          (check.phase === 'done')
            ? (openBlock(), createElementBlock("div", {
                key: 1,
                class: normalizeClass(["zj-check__result", 'zj-check__result--' + resultTone(check.result)])
              }, [
                createVNode(_component_el_icon, null, {
                  default: withCtx(() => [
                    (openBlock(), createBlock(resolveDynamicComponent(resultIcon(check.result))))
                  ]),
                  _: 1
                }),
                createElementVNode("span", null, toDisplayString(check.result) + toDisplayString(check.result === '已通过' ? '：本段计入有效学时并推进进度' : '：本段观看不计学时，进度不推进'), 1)
              ], 2))
            : createCommentVNode("", true)
        ])
      ]),
      _: 1
    }, 8, ["modelValue", "show-close"]),
    createVNode(_component_el_dialog, {
      modelValue: interrupt.visible,
      "onUpdate:modelValue": _cache[10] || (_cache[10] = $event => ((interrupt.visible) = $event)),
      class: "zj-dialog",
      width: "520px",
      "append-to-body": "",
      "destroy-on-close": "",
      title: "本次学习已中断"
    }, {
      footer: withCtx(() => [
        createVNode(_component_el_button, {
          onClick: _cache[9] || (_cache[9] = $event => (interrupt.visible = false))
        }, {
          default: withCtx(() => [...(_cache[58] || (_cache[58] = [
            createTextVNode("关闭", -1)
          ]))]),
          _: 1
        }),
        createVNode(_component_el_button, {
          type: "primary",
          loading: interrupt.busy,
          disabled: interrupt.busy,
          onClick: resumeStudy
        }, {
          default: withCtx(() => [...(_cache[59] || (_cache[59] = [
            createTextVNode("继续学习", -1)
          ]))]),
          _: 1
        }, 8, ["loading", "disabled"])
      ]),
      default: withCtx(() => [
        createVNode(_component_el_descriptions, {
          class: "zj-desc",
          column: 2,
          size: "small",
          border: ""
        }, {
          default: withCtx(() => [
            createVNode(_component_el_descriptions_item, { label: "连续失败" }, {
              default: withCtx(() => [
                createTextVNode(toDisplayString(lostFailCount.value) + " 次（阈值 " + toDisplayString(failThreshold.value) + " 次）", 1)
              ]),
              _: 1
            }),
            createVNode(_component_el_descriptions_item, { label: "课程" }, {
              default: withCtx(() => [
                createTextVNode(toDisplayString(courseName.value), 1)
              ]),
              _: 1
            }),
            createVNode(_component_el_descriptions_item, { label: "章节" }, {
              default: withCtx(() => [
                createTextVNode(toDisplayString(currentStep.value ? currentStep.value.chapter_name : '—'), 1)
              ]),
              _: 1
            }),
            createVNode(_component_el_descriptions_item, { label: "断点" }, {
              default: withCtx(() => [
                createTextVNode(toDisplayString(positionText.value), 1)
              ]),
              _: 1
            }),
            createVNode(_component_el_descriptions_item, {
              label: "已计学时",
              span: 2
            }, {
              default: withCtx(() => [
                createTextVNode(toDisplayString(currentStep.value ? hoursText(currentStep.value.valid_hours) : '0') + "（失败与超时时段不计）", 1)
              ]),
              _: 1
            })
          ]),
          _: 1
        }),
        _cache[60] || (_cache[60] = createElementVNode("p", { class: "zj-dialog__tip" }, "中断只停本次计时并置中断标记，已学进度与断点保留；继续学习会从断点接着看，失败计数清零。", -1))
      ]),
      _: 1
    }, 8, ["modelValue"]),
    createVNode(_component_el_dialog, {
      modelValue: finish.visible,
      "onUpdate:modelValue": _cache[12] || (_cache[12] = $event => ((finish.visible) = $event)),
      class: "zj-dialog",
      width: "520px",
      "append-to-body": "",
      "destroy-on-close": "",
      title: "完成课程"
    }, {
      footer: withCtx(() => [
        createVNode(_component_el_button, {
          onClick: _cache[11] || (_cache[11] = $event => (finish.visible = false))
        }, {
          default: withCtx(() => [...(_cache[61] || (_cache[61] = [
            createTextVNode("再看看", -1)
          ]))]),
          _: 1
        }),
        createVNode(_component_el_button, {
          type: "primary",
          loading: finish.busy,
          disabled: finish.busy || missingMandatory.value > 0,
          onClick: confirmFinish
        }, {
          default: withCtx(() => [...(_cache[62] || (_cache[62] = [
            createTextVNode(" 确认完成 ", -1)
          ]))]),
          _: 1
        }, 8, ["loading", "disabled"])
      ]),
      default: withCtx(() => [
        createVNode(_component_el_descriptions, {
          class: "zj-desc",
          column: 2,
          size: "small",
          border: ""
        }, {
          default: withCtx(() => [
            createVNode(_component_el_descriptions_item, { label: "课程" }, {
              default: withCtx(() => [
                createTextVNode(toDisplayString(courseName.value), 1)
              ]),
              _: 1
            }),
            createVNode(_component_el_descriptions_item, { label: "必修完成" }, {
              default: withCtx(() => [
                createTextVNode(toDisplayString(mandatoryDone.value) + " / " + toDisplayString(mandatoryTotal.value) + " 章", 1)
              ]),
              _: 1
            }),
            createVNode(_component_el_descriptions_item, { label: "章节进度" }, {
              default: withCtx(() => [
                createTextVNode(toDisplayString(coursePercent.value) + "%", 1)
              ]),
              _: 1
            }),
            createVNode(_component_el_descriptions_item, { label: "未完成必修" }, {
              default: withCtx(() => [
                createTextVNode(toDisplayString(missingMandatory.value) + " 章", 1)
              ]),
              _: 1
            })
          ]),
          _: 1
        }),
        _cache[63] || (_cache[63] = createElementVNode("p", { class: "zj-dialog__tip" }, "完成课程会把该课程本人全部章节记录置为已完成并回写完成时间，不可撤销；之后仍可回看，但不再推进进度。", -1))
      ]),
      _: 1
    }, 8, ["modelValue"]),
    createVNode(_component_el_dialog, {
      modelValue: form.visible,
      "onUpdate:modelValue": _cache[13] || (_cache[13] = $event => ((form.visible) = $event)),
      class: "zj-dialog",
      title: form.title,
      width: "80%",
      top: "5vh",
      "append-to-body": "",
      "destroy-on-close": ""
    }, {
      default: withCtx(() => [
        createElementVNode("p", _hoisted_103, "页面内提问：" + toDisplayString(form.hint), 1),
        _cache[64] || (_cache[64] = createElementVNode("p", { class: "zj-dialog__tip" }, "内容由平台生成的业务表单承载，本页不写库；保存后只刷新章节步骤与校验明细。", -1)),
        (form.visible)
          ? (openBlock(), createBlock(_component_dynamic_renderer, {
              key: 0,
              path: form.path,
              mode: form.mode,
              id: form.id,
              preset: form.preset,
              onSuccess: onFormSaved
            }, null, 8, ["path", "mode", "id", "preset"]))
          : createCommentVNode("", true)
      ]),
      _: 1
    }, 8, ["modelValue", "title"])
  ]))
}
}

};
const Page = /*#__PURE__*/_export_sfc(_sfc_main, [['__scopeId',"data-v-86906081"]]);

export { Page, Page as default };
