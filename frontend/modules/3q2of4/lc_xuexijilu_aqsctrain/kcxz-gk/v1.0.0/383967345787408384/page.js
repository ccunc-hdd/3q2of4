const { computed, reactive, ref, onMounted, resolveComponent, openBlock, createElementBlock, createElementVNode, createVNode, withCtx, Fragment, renderList, createBlock, toDisplayString, createTextVNode, unref, createCommentVNode, normalizeClass, resolveDynamicComponent, withKeys, withModifiers, normalizeStyle, nextTick  } = window.__HC_VUE__ || {};
const { useRoute  } = window.__HC_VUE_ROUTER__ || {};

const _export_sfc = (sfc, props) => {
  const target = sfc.__vccOpts || sfc;
  for (const [key, val] of props) {
    target[key] = val;
  }
  return target;
};

const _hoisted_1 = {
  class: "gk-page",
  "data-page-archetype": "A2"
};
const _hoisted_2 = { class: "gk-head" };
const _hoisted_3 = { class: "gk-head__tools" };
const _hoisted_4 = { class: "gk-opt__name" };
const _hoisted_5 = { class: "gk-opt__tag" };
const _hoisted_6 = { class: "gk-head__stamp" };
const _hoisted_7 = { class: "gk-alert__text" };
const _hoisted_8 = { class: "gk-alert__text" };
const _hoisted_9 = { class: "gk-body" };
const _hoisted_10 = {
  class: "gk-kpi",
  "aria-label": "本课 KPI 带"
};
const _hoisted_11 = { class: "gk-card__label" };
const _hoisted_12 = { class: "gk-card__value" };
const _hoisted_13 = { class: "gk-card__foot" };
const _hoisted_14 = ["disabled", "aria-pressed", "onKeydown"];
const _hoisted_15 = { class: "gk-fail__label" };
const _hoisted_16 = {
  key: 0,
  class: "gk-fail__badge"
};
const _hoisted_17 = { class: "gk-fail__value" };
const _hoisted_18 = { class: "gk-fail__foot" };
const _hoisted_19 = { class: "gk-panel gk-trend" };
const _hoisted_20 = { class: "gk-panel__head" };
const _hoisted_21 = { class: "gk-legend" };
const _hoisted_22 = {
  key: 0,
  class: "gk-legend__warn"
};
const _hoisted_23 = {
  key: 0,
  class: "gk-skeleton gk-skeleton--chart",
  "aria-label": "趋势加载中"
};
const _hoisted_24 = {
  key: 1,
  class: "gk-state gk-state--error"
};
const _hoisted_25 = { class: "gk-state__sub" };
const _hoisted_26 = {
  key: 2,
  class: "gk-state"
};
const _hoisted_27 = {
  key: 3,
  class: "gk-chart"
};
const _hoisted_28 = ["viewBox"];
const _hoisted_29 = { class: "gk-chart__grid" };
const _hoisted_30 = ["x1", "x2", "y1", "y2"];
const _hoisted_31 = ["x", "y"];
const _hoisted_32 = ["d"];
const _hoisted_33 = ["points"];
const _hoisted_34 = ["points"];
const _hoisted_35 = ["cx", "cy", "aria-label", "onMouseenter", "onFocus"];
const _hoisted_36 = ["cx", "cy"];
const _hoisted_37 = ["x", "y"];
const _hoisted_38 = { class: "gk-tip__title" };
const _hoisted_39 = { class: "gk-tip__row" };
const _hoisted_40 = { class: "gk-tip__row" };
const _hoisted_41 = { class: "gk-tip__row" };
const _hoisted_42 = {
  key: 0,
  class: "gk-tip__warn"
};
const _hoisted_43 = { class: "gk-panel gk-struct" };
const _hoisted_44 = { class: "gk-panel__head" };
const _hoisted_45 = {
  key: 0,
  class: "gk-skeleton gk-skeleton--struct",
  "aria-label": "结构加载中"
};
const _hoisted_46 = {
  key: 1,
  class: "gk-state gk-state--error"
};
const _hoisted_47 = { class: "gk-state__sub" };
const _hoisted_48 = {
  key: 2,
  class: "gk-state"
};
const _hoisted_49 = {
  key: 3,
  class: "gk-struct__body"
};
const _hoisted_50 = { class: "gk-donut" };
const _hoisted_51 = {
  class: "gk-donut__svg",
  viewBox: "0 0 180 180",
  role: "img",
  "aria-label": "必修选修章节学时构成环图"
};
const _hoisted_52 = ["stroke", "stroke-dasharray", "stroke-dashoffset", "aria-label", "onClick", "onKeydown"];
const _hoisted_53 = { class: "gk-donut__center" };
const _hoisted_54 = { class: "gk-donut__value" };
const _hoisted_55 = { class: "gk-donut__meta" };
const _hoisted_56 = { class: "gk-struct__legend" };
const _hoisted_57 = ["disabled", "onClick"];
const _hoisted_58 = { class: "gk-legend-btn__name" };
const _hoisted_59 = { class: "gk-legend-btn__meta" };
const _hoisted_60 = { class: "gk-legend-btn__vh" };
const _hoisted_61 = ["disabled"];
const _hoisted_62 = { class: "gk-panel gk-detail" };
const _hoisted_63 = { class: "gk-panel__head" };
const _hoisted_64 = { class: "gk-panel__hint" };
const _hoisted_65 = {
  key: 0,
  class: "gk-skeleton gk-skeleton--table",
  "aria-label": "明细加载中"
};
const _hoisted_66 = {
  key: 1,
  class: "gk-state gk-state--error"
};
const _hoisted_67 = { class: "gk-state__sub" };
const _hoisted_68 = {
  key: 2,
  class: "gk-state"
};
const _hoisted_69 = { class: "gk-row__no" };
const _hoisted_70 = { class: "gk-progress" };
const _hoisted_71 = { class: "gk-progress__bar" };
const _hoisted_72 = { class: "gk-progress__text" };
const _hoisted_73 = {
  key: 0,
  class: "gk-tag gk-tag--ok"
};
const _hoisted_74 = {
  key: 1,
  class: "gk-tag gk-tag--todo"
};
const _hoisted_75 = {
  key: 1,
  class: "gk-muted"
};
const _hoisted_76 = {
  key: 0,
  class: "gk-tag gk-tag--info"
};
const _hoisted_77 = {
  key: 1,
  class: "gk-tag gk-tag--warn"
};
const _hoisted_78 = { class: "gk-detail__foot" };
const _hoisted_79 = { class: "gk-detail__foot-text" };
const _hoisted_80 = {
  key: 0,
  class: "gk-modal__hint"
};
const _hoisted_81 = { class: "gk-modal__foot" };
const TABLE = 'lc_xuexijilu_aqsctrain';
const COURSE_TABLE = 'lc_kecheng_aqsctrain';
const CHAPTER_TABLE = 'lc_kechengzhangjie_aqsctrain';
const CHECK_TABLE = 'lc_xuexijiaoyanjilu_aqsctrain';
const LEARN_PAGE = 'kczj-xx';
const WEEK_COUNT = 8;
const PER_PAGE = 10;
const BADGE_THRESHOLD = 3;

const _sfc_main = {
  __name: 'Page',
  setup(__props) {

const ElMessage = new Proxy(function(){}, { apply(_t,_this,args){ const fn=(window.ElementPlus||{})["ElMessage"]; if(typeof fn==='function') return fn(...args); console.error('[lowcode] window.ElementPlus.ElMessage 未注入'); }, get(_t,prop){ const api=(window.ElementPlus||{})["ElMessage"]; const v=api&&api[prop]; return typeof v==='function'?v.bind(api):v; } });
const request = (window.__HC_REQUEST__ || function(){ return Promise.reject(new Error("request not injected")); });
const { Refresh,
  Timer,
  TrendCharts,
  CircleCheck,
  CircleClose,
  Warning,
  Lock,
  Right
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


const CHART_BOX = { width: 720, height: 210, padL: 46, padR: 18, padT: 16, padB: 28, radius: 64 };

const SERVICE = {
  courses: '/api/lc/data-service/xxzx_study_overview_courses',
  kpi: '/api/lc/data-service/xxzx_study_overview_kpi',
  trend: '/api/lc/data-service/xxzx_study_overview_trend',
  structure: '/api/lc/data-service/xxzx_study_overview_structure',
  chapters: '/api/lc/data-service/xxzx_study_overview_chapters'
};

const STRUCT_TYPES = [
  { key: '必修', color: '#1B5FA8' },
  { key: '选修', color: '#2E9E5B' }
];

const route = useRoute();
const appKey = computed(() => {
  const hit = (route.path || '').match(/\/app\/([^/]+)\//);
  if (hit) return hit[1]
  return window.__HC_APP_ID__ || ''
});

const identity = reactive({ userId: '', userName: '', ready: false, error: '' });
const courses = ref([]);
const courseId = ref('');
const courseListLoading = ref(false);
const courseListError = ref('');

const kpi = ref({});
const kpiLoading = ref(false);
const kpiError = ref('');

const trendList = ref([]);
const trendLoading = ref(false);
const trendError = ref('');

const structureList = ref([]);
const structureLoading = ref(false);
const structureError = ref('');

const chapterList = ref([]);
const chaptersLoading = ref(false);
const chaptersError = ref('');

const studyType = ref('');
const locateMode = ref(false);
const page = ref(1);
const seqAll = ref(0);
const stampText = ref('—');
const pageError = ref('');
const busy = ref(false);
const tip = ref(null);

const form = reactive({ visible: false, title: '', path: '', mode: 'view', id: '', hint: '' });
const learn = reactive({
  visible: false,
  ready: false,
  checking: false,
  tip: '',
  path: '',
  target: '',
  row: null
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

function fmtTime(text) {
  if (!text) return '—'
  return String(text).replace('T', ' ').slice(0, 16)
}

function pad2(n) {
  return String(n).padStart(2, '0')
}

function dateKey(date) {
  return `${date.getFullYear()}-${pad2(date.getMonth() + 1)}-${pad2(date.getDate())}`
}

function nowStamp() {
  const d = new Date();
  return `${dateKey(d)} ${pad2(d.getHours())}:${pad2(d.getMinutes())}:${pad2(d.getSeconds())}`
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

const currentCourse = computed(() => courses.value.find((item) => String(item.course_id) === String(courseId.value)) || null);

const kpiCards = computed(() => [
  {
    key: 'hours',
    label: '累计有效学时',
    value: hoursText(kpi.value.valid_hours),
    foot: '本人该课全部有效学时合计',
    icon: Timer
  },
  {
    key: 'required',
    label: '应学学时',
    value: hoursText(kpi.value.required_hours),
    foot: `章节 ${num(kpi.value.chapter_count)} 章合计`,
    icon: TrendCharts
  },
  {
    key: 'finished',
    label: '已完成章节',
    value: `${num(kpi.value.finished_chapter)} / ${num(kpi.value.chapter_count)}`,
    foot: '任一记录完成即计完成',
    icon: CircleCheck
  },
  {
    key: 'progress',
    label: '平均进度',
    value: `${num(kpi.value.avg_progress)}%`,
    foot: '按章最高进度取平均',
    icon: TrendCharts
  }
]);

const failCount = computed(() => num(kpi.value.check_fail));
const checkTotal = computed(() => num(kpi.value.check_total));
const failText = computed(() => `${failCount.value} / ${checkTotal.value}`);
const failRate = computed(() => {
  if (!checkTotal.value) return 0
  return Math.round((failCount.value * 1000) / checkTotal.value) / 10
});
const failFoot = computed(() => {
  if (!checkTotal.value) return '本课暂无校验记录'
  return `失败占比 ${failRate.value}%（已失败 + 已超时）`
});
const interruptedFlag = computed(() => failCount.value >= BADGE_THRESHOLD || num(kpi.value.interrupted) === 1);
const canLocate = computed(() => chapterList.value.some((row) => num(row.fail_count) > 0));

const weekBuckets = computed(() => {
  const now = new Date();
  const today = new Date(now.getFullYear(), now.getMonth(), now.getDate());
  const weekday = (today.getDay() + 6) % 7;
  const monday = new Date(today.getFullYear(), today.getMonth(), today.getDate() - weekday);
  const list = [];
  for (let i = WEEK_COUNT - 1; i >= 0; i--) {
    const day = new Date(monday.getFullYear(), monday.getMonth(), monday.getDate() - i * 7);
    list.push({ key: dateKey(day), label: `${day.getMonth() + 1}/${day.getDate()}` });
  }
  return list
});

const trendRows = computed(() => {
  const map = {};
  trendList.value.forEach((row) => {
    const key = String(row.week_start || '').slice(0, 10);
    if (key) map[key] = row;
  });
  return weekBuckets.value.map((bucket) => {
    const row = map[bucket.key] || {};
    const valid = num(row.valid_hours);
    const watch = num(row.watch_hours);
    return {
      key: bucket.key,
      label: bucket.label,
      valid,
      watch,
      count: num(row.record_count),
      abnormal: valid > 0 && valid - watch > 0.05
    }
  })
});

const trendHasData = computed(() => trendRows.value.some((row) => row.valid > 0 || row.watch > 0 || row.count > 0));
const abnormalCount = computed(() => trendRows.value.filter((row) => row.abnormal).length);

const chart = computed(() => {
  const rows = trendRows.value;
  const peak = Math.max(1, ...rows.map((row) => Math.max(row.valid, row.watch)));
  const step = peak <= 2 ? 0.5 : peak <= 5 ? 1 : Math.ceil(peak / 4);
  const axisMax = Math.max(step, Math.ceil(peak / step) * step);
  const innerW = CHART_BOX.width - CHART_BOX.padL - CHART_BOX.padR;
  const innerH = CHART_BOX.height - CHART_BOX.padT - CHART_BOX.padB;
  const xOf = (index) => CHART_BOX.padL + (rows.length <= 1 ? innerW / 2 : (innerW * index) / (rows.length - 1));
  const yOf = (value) => CHART_BOX.padT + innerH - (Math.min(Math.max(value, 0), axisMax) / axisMax) * innerH;
  const points = rows.map((row, index) => ({
    ...row,
    x: Number(xOf(index).toFixed(2)),
    yv: Number(yOf(row.valid).toFixed(2)),
    yw: Number(yOf(row.watch).toFixed(2)),
    left: Number(((xOf(index) / CHART_BOX.width) * 100).toFixed(2))
  }));
  const grid = [0, 1, 2, 3, 4].map((k) => {
    const value = (axisMax * k) / 4;
    return { y: Number(yOf(value).toFixed(2)), label: String(Math.round(value * 10) / 10) }
  });
  const validLine = points.map((p) => `${p.x},${p.yv}`).join(' ');
  const watchLine = points.map((p) => `${p.x},${p.yw}`).join(' ');
  const baseline = CHART_BOX.height - CHART_BOX.padB;
  const area = points.length
    ? `M ${points[0].x} ${baseline} L ` + points.map((p) => `${p.x} ${p.yv}`).join(' L ') + ` L ${points[points.length - 1].x} ${baseline} Z`
    : '';
  return {
    width: CHART_BOX.width,
    height: CHART_BOX.height,
    padL: CHART_BOX.padL,
    padR: CHART_BOX.padR,
    points,
    grid,
    validLine,
    watchLine,
    area
  }
});

const structureRows = computed(() => {
  const map = {};
  structureList.value.forEach((row) => {
    map[String(row.study_type || '未分类')] = row;
  });
  return STRUCT_TYPES.map((type) => {
    const row = map[type.key] || {};
    return {
      key: type.key,
      label: type.key,
      color: type.color,
      chapter_count: num(row.chapter_count),
      chapter_hours: num(row.chapter_hours),
      finished_chapter: num(row.finished_chapter),
      valid_hours: num(row.valid_hours)
    }
  })
});

const structureTotal = computed(() => structureRows.value.reduce((sum, row) => sum + row.chapter_hours, 0));
const finishedTotal = computed(() => structureRows.value.reduce((sum, row) => sum + row.finished_chapter, 0));
const chapterCountTotal = computed(() => structureRows.value.reduce((sum, row) => sum + row.chapter_count, 0));

const donut = computed(() => {
  const circumference = 2 * Math.PI * CHART_BOX.radius;
  const total = structureTotal.value;
  let acc = 0;
  const segments = structureRows.value.map((row) => {
    const ratio = total > 0 ? row.chapter_hours / total : 0;
    const dash = `${(ratio * circumference).toFixed(2)} ${(circumference - ratio * circumference).toFixed(2)}`;
    const segment = { ...row, dash, offset: Number((-acc * circumference).toFixed(2)) };
    acc += ratio;
    return segment
  });
  return { segments, totalHours: total }
});

const sortedChapters = computed(() => {
  const rows = chapterList.value.slice();
  if (locateMode.value) {
    rows.sort((a, b) => num(b.fail_count) - num(a.fail_count) || num(a.sort_no) - num(b.sort_no));
  } else {
    rows.sort((a, b) => num(a.finish_flag) - num(b.finish_flag) || num(a.sort_no) - num(b.sort_no));
  }
  return rows
});
const chapterTotal = computed(() => sortedChapters.value.length);
const pagedChapters = computed(() => sortedChapters.value.slice((page.value - 1) * PER_PAGE, page.value * PER_PAGE));
const locatedId = computed(() => {
  if (!locateMode.value) return ''
  const hit = sortedChapters.value.find((row) => num(row.fail_count) > 0);
  return hit ? String(hit.chapter_id) : ''
});

function rowClass({ row }) {
  const marks = [];
  if (String(row.chapter_id) === locatedId.value) marks.push('is-located');
  if (num(row.fail_count) > 0) marks.push('is-failed');
  return marks.join(' ')
}

function showTip(point) {
  tip.value = { label: point.label, valid: point.valid, watch: point.watch, count: point.count, abnormal: point.abnormal, left: point.left };
}

function hideTip() {
  tip.value = null;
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
        identity.error = '无法识别登录用户（userId 为空），本页不展示任何学习数据，请重新登录或联系管理员';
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

function loadCourses() {
  if (!identity.userId) return Promise.resolve([])
  courseListLoading.value = true;
  courseListError.value = '';
  return callService(SERVICE.courses, { userId: identity.userId })
    .then((data) => {
      courses.value = pickRows(data);
      return courses.value
    })
    .catch((err) => {
      courseListError.value = err && err.message ? err.message : '课程清单读取失败';
      pageError.value = courseListError.value;
      return []
    })
    .finally(() => {
      courseListLoading.value = false;
    })
}

function loadKpi(seq) {
  kpiLoading.value = true;
  kpiError.value = '';
  return callService(SERVICE.kpi, { userId: identity.userId, courseId: courseId.value })
    .then((data) => {
      if (seq !== seqAll.value) return
      kpi.value = pickRow(data) || {};
    })
    .catch((err) => {
      if (seq !== seqAll.value) return
      kpiError.value = err && err.message ? err.message : 'KPI 读取失败';
    })
    .finally(() => {
      if (seq === seqAll.value) kpiLoading.value = false;
    })
}

function loadTrend(seq) {
  trendLoading.value = true;
  trendError.value = '';
  return callService(SERVICE.trend, { userId: identity.userId, courseId: courseId.value, studyType: studyType.value })
    .then((data) => {
      if (seq !== seqAll.value) return
      trendList.value = pickRows(data);
    })
    .catch((err) => {
      if (seq !== seqAll.value) return
      trendError.value = err && err.message ? err.message : '趋势读取失败';
    })
    .finally(() => {
      if (seq === seqAll.value) trendLoading.value = false;
    })
}

function loadStructure(seq) {
  structureLoading.value = true;
  structureError.value = '';
  return callService(SERVICE.structure, { userId: identity.userId, courseId: courseId.value, studyType: studyType.value })
    .then((data) => {
      if (seq !== seqAll.value) return
      structureList.value = pickRows(data);
    })
    .catch((err) => {
      if (seq !== seqAll.value) return
      structureError.value = err && err.message ? err.message : '结构读取失败';
    })
    .finally(() => {
      if (seq === seqAll.value) structureLoading.value = false;
    })
}

function loadChapters(seq) {
  chaptersLoading.value = true;
  chaptersError.value = '';
  return callService(SERVICE.chapters, { userId: identity.userId, courseId: courseId.value, studyType: studyType.value })
    .then((data) => {
      if (seq !== seqAll.value) return
      chapterList.value = pickRows(data);
      if ((page.value - 1) * PER_PAGE >= chapterList.value.length) page.value = 1;
    })
    .catch((err) => {
      if (seq !== seqAll.value) return
      chaptersError.value = err && err.message ? err.message : '章节明细读取失败';
    })
    .finally(() => {
      if (seq === seqAll.value) chaptersLoading.value = false;
    })
}

function loadBlocks() {
  if (!identity.userId || !courseId.value) return Promise.resolve()
  const seq = ++seqAll.value;
  pageError.value = '';
  return Promise.all([loadKpi(seq), loadTrend(seq), loadStructure(seq), loadChapters(seq)]).then(() => {
    if (seq !== seqAll.value) return
    if (kpiError.value || trendError.value || structureError.value || chaptersError.value) {
      pageError.value = kpiError.value || trendError.value || structureError.value || chaptersError.value;
      return
    }
    stampText.value = nowStamp();
  })
}

function pickCourse() {
  const wanted = String((route.query && route.query.courseId) || '');
  if (wanted && courses.value.some((item) => String(item.course_id) === wanted)) return wanted
  return courses.value.length ? String(courses.value[0].course_id) : ''
}

function boot() {
  pageError.value = '';
  return loadIdentity().then((ok) => {
    if (!ok) return
    return loadCourses().then(() => {
      if (!courses.value.length) {
        courseId.value = '';
        pageError.value = '本人还没有学习记录，先从「我的课程」开始学习';
        return
      }
      courseId.value = pickCourse();
      return loadBlocks()
    })
  })
}

function syncQuery() {
  if (!courseId.value) return
  Object.assign({}, route.query, { courseId: courseId.value });
  nextTick(() => {
    if (String(route.query.courseId || '') === String(courseId.value)) return
    // 只改查询串，不换路由、不重载页面
    window.history.replaceState(window.history.state, '', `${route.path}?courseId=${encodeURIComponent(courseId.value)}`);
  });
}

function onCourseChange() {
  studyType.value = '';
  locateMode.value = false;
  page.value = 1;
  syncQuery();
  loadBlocks();
}

function reloadAll() {
  if (!identity.ready) {
    boot();
    return
  }
  busy.value = true;
  return loadCourses()
    .then(() => {
      if (!courseId.value) courseId.value = pickCourse();
      return loadBlocks()
    })
    .finally(() => {
      busy.value = false;
    })
}

function toggleStructure(type) {
  if (!type || studyType.value === type) {
    clearStructure();
    return
  }
  studyType.value = type;
  locateMode.value = false;
  page.value = 1;
  const seq = ++seqAll.value;
  loadTrend(seq);
  loadChapters(seq);
}

function clearStructure() {
  if (!studyType.value) return
  studyType.value = '';
  page.value = 1;
  const seq = ++seqAll.value;
  loadTrend(seq);
  loadChapters(seq);
}

function toggleLocate() {
  if (!canLocate.value) return
  locateMode.value = !locateMode.value;
  page.value = 1;
  if (!locateMode.value) return
  nextTick(() => {
    const cell = document.querySelector('.gk-table .is-located');
    if (cell && cell.scrollIntoView) cell.scrollIntoView({ block: 'nearest' });
  });
}

function onPageChange(next) {
  page.value = next;
  nextTick(() => {
    const panel = document.querySelector('.gk-detail');
    if (panel && panel.scrollIntoView) panel.scrollIntoView({ block: 'nearest' });
  });
}

function retryTrend() {
  const seq = ++seqAll.value;
  loadTrend(seq);
}

function retryStructure() {
  const seq = ++seqAll.value;
  loadStructure(seq);
}

function retryChapters() {
  const seq = ++seqAll.value;
  loadChapters(seq);
}

function openFormModal(options) {
  form.title = options.title;
  form.path = options.path;
  form.mode = options.mode || 'view';
  form.id = options.id || '';
  form.hint = options.hint || '';
  form.visible = true;
}

function openCourseForm() {
  const row = currentCourse.value;
  if (!row) return
  openFormModal({
    title: '查看课程',
    path: `/app/${appKey.value}/dynamic/${COURSE_TABLE}/form`,
    mode: 'view',
    id: row.course_id,
    hint: `课程状态：${row.course_status || '未设置'} · 章节 ${num(row.chapter_count)} 章`
  });
}

function openChapterForm(row) {
  if (!row) return
  openFormModal({
    title: '查看章节',
    path: `/app/${appKey.value}/dynamic/${CHAPTER_TABLE}/form`,
    mode: 'view',
    id: row.chapter_id,
    hint: `章节状态：${row.chapter_status || '未设置'} · ${row.study_type || '未分类'}`
  });
}

function openCheckForm(row) {
  if (!row || !num(row.last_check_id)) return
  openFormModal({
    title: '查看校验记录',
    path: `/app/${appKey.value}/dynamic/${CHECK_TABLE}/form`,
    mode: 'view',
    id: row.last_check_id,
    hint: `该章节失败 ${num(row.fail_count)} 次 / 共 ${num(row.check_total)} 次校验`
  });
}

function openLearn(row) {
  const hit = row || sortedChapters.value[0];
  if (!hit) return
  const query = [
    `courseId=${encodeURIComponent(courseId.value)}`,
    `recordId=${encodeURIComponent(hit.record_id || '')}`,
    `chapterRef=${encodeURIComponent(hit.chapter_id || '')}`
  ].join('&');
  learn.row = hit;
  learn.target = `/app/${appKey.value}/dynamic/${TABLE}/${LEARN_PAGE}?${query}`;
  learn.path = `/app/${appKey.value}/dynamic/${TABLE}/${LEARN_PAGE}`;
  learn.ready = false;
  learn.checking = true;
  learn.tip = `章节学习页 ${LEARN_PAGE} 未发布或未授权访问：已记录目标与章节参数，该页上线后此处内嵌打开，不新窗口、不无效跳转。`;
  learn.visible = true;
  probeLearnPage();
}

function openLearnFirst() {
  const hit = sortedChapters.value.find((row) => num(row.finish_flag) !== 1) || sortedChapters.value[0];
  openLearn(hit);
}

function probeLearnPage() {
  learn.checking = true;
  return request({
    url: '/api/lowcode/page/registry',
    method: 'get',
    params: { route: `/dynamic/${TABLE}/${LEARN_PAGE}` }
  })
    .then((res) => {
      const ok = res && Number(res.code) === 200 && res.data && (res.data.remoteUrl || res.data.currentVersion);
      learn.ready = !!ok;
      return learn.ready
    })
    .catch(() => {
      learn.ready = false;
      return false
    })
    .finally(() => {
      learn.checking = false;
    })
}

function finishLearn() {
  learn.visible = false;
  ElMessage.success('已返回本页，正在按库刷新学时与进度');
  loadBlocks();
}

function onFormSaved() {
  form.visible = false;
  ElMessage.success('已保存，正在刷新本页数据');
  loadBlocks();
}

onMounted(() => {
  boot();
});

return (_ctx, _cache) => {
  const _component_el_option = resolveComponent("el-option");
  const _component_el_select = resolveComponent("el-select");
  const _component_el_button = resolveComponent("el-button");
  const _component_el_icon = resolveComponent("el-icon");
  const _component_el_alert = resolveComponent("el-alert");
  const _component_el_table_column = resolveComponent("el-table-column");
  const _component_el_table = resolveComponent("el-table");
  const _component_el_pagination = resolveComponent("el-pagination");
  const _component_el_descriptions_item = resolveComponent("el-descriptions-item");
  const _component_el_descriptions = resolveComponent("el-descriptions");
  const _component_dynamic_renderer = resolveComponent("dynamic-renderer");
  const _component_el_dialog = resolveComponent("el-dialog");

  return (openBlock(), createElementBlock("div", _hoisted_1, [
    createElementVNode("header", _hoisted_2, [
      _cache[7] || (_cache[7] = createElementVNode("div", { class: "gk-head__main" }, [
        createElementVNode("h1", { class: "gk-head__title" }, "课程学习概况"),
        createElementVNode("p", { class: "gk-head__sub" }, "本人单门课的学习成效复盘：学时够不够、节奏断在哪周、章节偏在哪、校验为什么失败")
      ], -1)),
      createElementVNode("div", _hoisted_3, [
        createVNode(_component_el_select, {
          modelValue: courseId.value,
          "onUpdate:modelValue": _cache[0] || (_cache[0] = $event => ((courseId).value = $event)),
          class: "gk-select",
          filterable: "",
          placeholder: "选择课程",
          loading: courseListLoading.value,
          disabled: !identity.ready,
          onChange: onCourseChange
        }, {
          default: withCtx(() => [
            (openBlock(true), createElementBlock(Fragment, null, renderList(courses.value, (item) => {
              return (openBlock(), createBlock(_component_el_option, {
                key: item.course_id,
                value: String(item.course_id),
                label: item.course_name
              }, {
                default: withCtx(() => [
                  createElementVNode("span", _hoisted_4, toDisplayString(item.course_name), 1),
                  createElementVNode("span", _hoisted_5, toDisplayString(item.course_status || '未设置'), 1)
                ]),
                _: 2
              }, 1032, ["value", "label"]))
            }), 128))
          ]),
          _: 1
        }, 8, ["modelValue", "loading", "disabled"]),
        createVNode(_component_el_button, {
          class: "gk-course-link",
          link: "",
          type: "primary",
          disabled: !currentCourse.value,
          onClick: openCourseForm
        }, {
          default: withCtx(() => [...(_cache[5] || (_cache[5] = [
            createTextVNode(" 查看课程 ", -1)
          ]))]),
          _: 1
        }, 8, ["disabled"]),
        createElementVNode("span", _hoisted_6, "数据截至 " + toDisplayString(stampText.value), 1),
        createVNode(_component_el_button, {
          class: "gk-refresh",
          loading: busy.value,
          onClick: reloadAll
        }, {
          default: withCtx(() => [
            createVNode(_component_el_icon, null, {
              default: withCtx(() => [
                createVNode(unref(Refresh))
              ]),
              _: 1
            }),
            _cache[6] || (_cache[6] = createElementVNode("span", null, "刷新", -1))
          ]),
          _: 1
        }, 8, ["loading"])
      ])
    ]),
    (identity.error)
      ? (openBlock(), createBlock(_component_el_alert, {
          key: 0,
          class: "gk-alert",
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
              default: withCtx(() => [...(_cache[8] || (_cache[8] = [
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
          class: "gk-alert",
          type: "error",
          closable: false,
          "show-icon": ""
        }, {
          title: withCtx(() => [
            createElementVNode("span", _hoisted_8, "数据加载失败：" + toDisplayString(pageError.value), 1),
            createVNode(_component_el_button, {
              link: "",
              type: "primary",
              onClick: reloadAll
            }, {
              default: withCtx(() => [...(_cache[9] || (_cache[9] = [
                createTextVNode("重试", -1)
              ]))]),
              _: 1
            })
          ]),
          _: 1
        }))
      : createCommentVNode("", true),
    createElementVNode("div", _hoisted_9, [
      createElementVNode("section", _hoisted_10, [
        (openBlock(true), createElementBlock(Fragment, null, renderList(kpiCards.value, (card) => {
          return (openBlock(), createElementBlock("article", {
            key: card.key,
            class: normalizeClass(["gk-card", 'gk-card--' + card.key])
          }, [
            createElementVNode("span", _hoisted_11, toDisplayString(card.label), 1),
            createElementVNode("b", _hoisted_12, toDisplayString(card.value), 1),
            createElementVNode("span", _hoisted_13, toDisplayString(card.foot), 1),
            createVNode(_component_el_icon, { class: "gk-card__icon" }, {
              default: withCtx(() => [
                (openBlock(), createBlock(resolveDynamicComponent(card.icon)))
              ]),
              _: 2
            }, 1024)
          ], 2))
        }), 128)),
        createElementVNode("button", {
          type: "button",
          class: normalizeClass(["gk-fail", { 'is-located': locateMode.value, 'is-off': !canLocate.value }]),
          disabled: !canLocate.value,
          "aria-pressed": locateMode.value ? 'true' : 'false',
          "aria-label": "校验失败红块：点选定位章节行",
          onClick: toggleLocate,
          onKeydown: [
            withKeys(withModifiers(toggleLocate, ["prevent"]), ["enter"]),
            withKeys(withModifiers(toggleLocate, ["prevent"]), ["space"])
          ]
        }, [
          createElementVNode("span", _hoisted_15, [
            _cache[10] || (_cache[10] = createTextVNode(" 校验失败 ", -1)),
            (interruptedFlag.value)
              ? (openBlock(), createElementBlock("span", _hoisted_16, "已中断"))
              : createCommentVNode("", true)
          ]),
          createElementVNode("b", _hoisted_17, toDisplayString(failText.value), 1),
          createElementVNode("span", _hoisted_18, toDisplayString(failFoot.value), 1)
        ], 42, _hoisted_14)
      ]),
      createElementVNode("section", _hoisted_19, [
        createElementVNode("div", _hoisted_20, [
          _cache[13] || (_cache[13] = createElementVNode("h2", { class: "gk-panel__title" }, "近 8 周学时节奏", -1)),
          createElementVNode("div", _hoisted_21, [
            _cache[11] || (_cache[11] = createElementVNode("span", { class: "gk-legend__item" }, [
              createElementVNode("i", { class: "gk-legend__line gk-legend__line--valid" }),
              createTextVNode("有效学时")
            ], -1)),
            _cache[12] || (_cache[12] = createElementVNode("span", { class: "gk-legend__item" }, [
              createElementVNode("i", { class: "gk-legend__line gk-legend__line--watch" }),
              createTextVNode("观看时长")
            ], -1)),
            (abnormalCount.value)
              ? (openBlock(), createElementBlock("span", _hoisted_22, [
                  createVNode(_component_el_icon, null, {
                    default: withCtx(() => [
                      createVNode(unref(Warning))
                    ]),
                    _: 1
                  }),
                  createTextVNode(toDisplayString(abnormalCount.value) + " 周口径异常 ", 1)
                ]))
              : createCommentVNode("", true)
          ])
        ]),
        (trendLoading.value)
          ? (openBlock(), createElementBlock("div", _hoisted_23, [
              (openBlock(), createElementBlock(Fragment, null, renderList(5, (n) => {
                return createElementVNode("i", {
                  key: n,
                  class: "gk-skeleton__bar",
                  style: normalizeStyle({ height: 18 + n * 12 + 'px' })
                }, null, 4)
              }), 64))
            ]))
          : (trendError.value)
            ? (openBlock(), createElementBlock("div", _hoisted_24, [
                createVNode(_component_el_icon, null, {
                  default: withCtx(() => [
                    createVNode(unref(Warning))
                  ]),
                  _: 1
                }),
                _cache[15] || (_cache[15] = createElementVNode("p", { class: "gk-state__main" }, "趋势数据没取到", -1)),
                createElementVNode("p", _hoisted_25, toDisplayString(trendError.value), 1),
                createVNode(_component_el_button, {
                  size: "small",
                  onClick: retryTrend
                }, {
                  default: withCtx(() => [...(_cache[14] || (_cache[14] = [
                    createTextVNode("重试", -1)
                  ]))]),
                  _: 1
                })
              ]))
            : (!trendHasData.value)
              ? (openBlock(), createElementBlock("div", _hoisted_26, [
                  createVNode(_component_el_icon, null, {
                    default: withCtx(() => [
                      createVNode(unref(Timer))
                    ]),
                    _: 1
                  }),
                  _cache[17] || (_cache[17] = createElementVNode("p", { class: "gk-state__main" }, "近 8 周没有学习记录", -1)),
                  _cache[18] || (_cache[18] = createElementVNode("p", { class: "gk-state__sub" }, "先打开章节学习页听一段课件，这里就会出现周节奏", -1)),
                  createVNode(_component_el_button, {
                    size: "small",
                    type: "primary",
                    disabled: !currentCourse.value,
                    onClick: openLearnFirst
                  }, {
                    default: withCtx(() => [...(_cache[16] || (_cache[16] = [
                      createTextVNode("去学习", -1)
                    ]))]),
                    _: 1
                  }, 8, ["disabled"])
                ]))
              : (openBlock(), createElementBlock("div", _hoisted_27, [
                  (openBlock(), createElementBlock("svg", {
                    class: "gk-chart__svg",
                    viewBox: `0 0 ${chart.value.width} ${chart.value.height}`,
                    role: "img",
                    "aria-label": "近 8 周有效学时与观看时长双折线"
                  }, [
                    _cache[19] || (_cache[19] = createElementVNode("defs", null, [
                      createElementVNode("linearGradient", {
                        id: "gkAreaFill",
                        x1: "0",
                        y1: "0",
                        x2: "0",
                        y2: "1"
                      }, [
                        createElementVNode("stop", {
                          offset: "0%",
                          "stop-color": "#7FB6E8",
                          "stop-opacity": "0.55"
                        }),
                        createElementVNode("stop", {
                          offset: "100%",
                          "stop-color": "#7FB6E8",
                          "stop-opacity": "0.02"
                        })
                      ])
                    ], -1)),
                    createElementVNode("g", _hoisted_29, [
                      (openBlock(true), createElementBlock(Fragment, null, renderList(chart.value.grid, (line) => {
                        return (openBlock(), createElementBlock(Fragment, {
                          key: 'g' + line.y
                        }, [
                          createElementVNode("line", {
                            x1: chart.value.padL,
                            x2: chart.value.width - chart.value.padR,
                            y1: line.y,
                            y2: line.y
                          }, null, 8, _hoisted_30),
                          createElementVNode("text", {
                            x: chart.value.padL - 10,
                            y: line.y + 4,
                            "text-anchor": "end"
                          }, toDisplayString(line.label), 9, _hoisted_31)
                        ], 64))
                      }), 128))
                    ]),
                    (chart.value.area)
                      ? (openBlock(), createElementBlock("path", {
                          key: 0,
                          class: "gk-chart__area",
                          d: chart.value.area
                        }, null, 8, _hoisted_32))
                      : createCommentVNode("", true),
                    createElementVNode("polyline", {
                      class: "gk-line gk-line--valid",
                      points: chart.value.validLine
                    }, null, 8, _hoisted_33),
                    createElementVNode("polyline", {
                      class: "gk-line gk-line--watch",
                      points: chart.value.watchLine
                    }, null, 8, _hoisted_34),
                    (openBlock(true), createElementBlock(Fragment, null, renderList(chart.value.points, (point) => {
                      return (openBlock(), createElementBlock("g", {
                        key: point.key
                      }, [
                        createElementVNode("circle", {
                          class: normalizeClass(["gk-dot gk-dot--valid", { 'is-abnormal': point.abnormal }]),
                          cx: point.x,
                          cy: point.yv,
                          r: "4",
                          tabindex: "0",
                          role: "button",
                          "aria-label": `${point.label} 当周有效学时 ${point.valid} 小时`,
                          onMouseenter: $event => (showTip(point)),
                          onMouseleave: hideTip,
                          onFocus: $event => (showTip(point)),
                          onBlur: hideTip
                        }, null, 42, _hoisted_35),
                        createElementVNode("circle", {
                          class: "gk-dot gk-dot--watch",
                          cx: point.x,
                          cy: point.yw,
                          r: "3.5"
                        }, null, 8, _hoisted_36),
                        createElementVNode("text", {
                          class: "gk-axis",
                          x: point.x,
                          y: chart.value.height - 8,
                          "text-anchor": "middle"
                        }, toDisplayString(point.label), 9, _hoisted_37)
                      ]))
                    }), 128))
                  ], 8, _hoisted_28)),
                  (tip.value)
                    ? (openBlock(), createElementBlock("div", {
                        key: 0,
                        class: "gk-tip",
                        style: normalizeStyle({ left: tip.value.left + '%' })
                      }, [
                        createElementVNode("b", _hoisted_38, toDisplayString(tip.value.label) + " 起当周", 1),
                        createElementVNode("span", _hoisted_39, "有效学时 " + toDisplayString(tip.value.valid) + " h", 1),
                        createElementVNode("span", _hoisted_40, "观看时长 " + toDisplayString(tip.value.watch) + " h", 1),
                        createElementVNode("span", _hoisted_41, "学习记录 " + toDisplayString(tip.value.count) + " 条", 1),
                        (tip.value.abnormal)
                          ? (openBlock(), createElementBlock("em", _hoisted_42, "口径异常：有效学时大于观看时长"))
                          : createCommentVNode("", true)
                      ], 4))
                    : createCommentVNode("", true)
                ]))
      ]),
      createElementVNode("section", _hoisted_43, [
        createElementVNode("div", _hoisted_44, [
          _cache[20] || (_cache[20] = createElementVNode("h2", { class: "gk-panel__title" }, "必修 / 选修结构", -1)),
          _cache[21] || (_cache[21] = createElementVNode("span", { class: "gk-panel__hint" }, "点弧块或图例按结构下钻，趋势与明细同步过滤", -1)),
          (studyType.value)
            ? (openBlock(), createElementBlock("button", {
                key: 0,
                type: "button",
                class: "gk-chip",
                onClick: clearStructure
              }, " 已筛：" + toDisplayString(studyType.value) + " × ", 1))
            : createCommentVNode("", true)
        ]),
        (structureLoading.value)
          ? (openBlock(), createElementBlock("div", _hoisted_45))
          : (structureError.value)
            ? (openBlock(), createElementBlock("div", _hoisted_46, [
                createVNode(_component_el_icon, null, {
                  default: withCtx(() => [
                    createVNode(unref(Warning))
                  ]),
                  _: 1
                }),
                _cache[23] || (_cache[23] = createElementVNode("p", { class: "gk-state__main" }, "结构数据没取到", -1)),
                createElementVNode("p", _hoisted_47, toDisplayString(structureError.value), 1),
                createVNode(_component_el_button, {
                  size: "small",
                  onClick: retryStructure
                }, {
                  default: withCtx(() => [...(_cache[22] || (_cache[22] = [
                    createTextVNode("重试", -1)
                  ]))]),
                  _: 1
                })
              ]))
            : (!structureTotal.value)
              ? (openBlock(), createElementBlock("div", _hoisted_48, [
                  createVNode(_component_el_icon, null, {
                    default: withCtx(() => [
                      createVNode(unref(CircleClose))
                    ]),
                    _: 1
                  }),
                  _cache[25] || (_cache[25] = createElementVNode("p", { class: "gk-state__main" }, "该课程还没有可分析的章节", -1)),
                  _cache[26] || (_cache[26] = createElementVNode("p", { class: "gk-state__sub" }, "章节与必修选修属性来自课程资源管理，未挂章节时无法算结构", -1)),
                  createVNode(_component_el_button, {
                    size: "small",
                    onClick: reloadAll
                  }, {
                    default: withCtx(() => [...(_cache[24] || (_cache[24] = [
                      createTextVNode("刷新", -1)
                    ]))]),
                    _: 1
                  })
                ]))
              : (openBlock(), createElementBlock("div", _hoisted_49, [
                  createElementVNode("div", _hoisted_50, [
                    (openBlock(), createElementBlock("svg", _hoisted_51, [
                      _cache[27] || (_cache[27] = createElementVNode("circle", {
                        class: "gk-donut__track",
                        cx: "90",
                        cy: "90",
                        r: "64"
                      }, null, -1)),
                      (openBlock(true), createElementBlock(Fragment, null, renderList(donut.value.segments, (seg) => {
                        return (openBlock(), createElementBlock("circle", {
                          key: seg.key,
                          class: normalizeClass(["gk-donut__seg", { 'is-active': studyType.value === seg.key, 'is-dim': !!studyType.value && studyType.value !== seg.key }]),
                          cx: "90",
                          cy: "90",
                          r: "64",
                          stroke: seg.color,
                          "stroke-dasharray": seg.dash,
                          "stroke-dashoffset": seg.offset,
                          tabindex: "0",
                          role: "button",
                          "aria-label": `${seg.label}：${seg.chapter_count} 章，${seg.chapter_hours} 学时`,
                          onClick: $event => (toggleStructure(seg.key)),
                          onKeydown: [
                            withKeys(withModifiers($event => (toggleStructure(seg.key)), ["prevent"]), ["enter"]),
                            withKeys(withModifiers($event => (toggleStructure(seg.key)), ["prevent"]), ["space"])
                          ]
                        }, null, 42, _hoisted_52))
                      }), 128))
                    ])),
                    createElementVNode("div", _hoisted_53, [
                      createElementVNode("b", _hoisted_54, toDisplayString(hoursText(donut.value.totalHours)), 1),
                      _cache[28] || (_cache[28] = createElementVNode("span", { class: "gk-donut__label" }, "章节学时合计", -1)),
                      createElementVNode("span", _hoisted_55, "已完成 " + toDisplayString(finishedTotal.value) + " / " + toDisplayString(chapterCountTotal.value), 1)
                    ])
                  ]),
                  createElementVNode("ul", _hoisted_56, [
                    (openBlock(true), createElementBlock(Fragment, null, renderList(structureRows.value, (row) => {
                      return (openBlock(), createElementBlock("li", {
                        key: row.key
                      }, [
                        createElementVNode("button", {
                          type: "button",
                          class: normalizeClass(["gk-legend-btn", { 'is-active': studyType.value === row.key }]),
                          disabled: !row.chapter_count,
                          onClick: $event => (toggleStructure(row.key))
                        }, [
                          createElementVNode("i", {
                            class: "gk-legend-btn__dot",
                            style: normalizeStyle({ background: row.color })
                          }, null, 4),
                          createElementVNode("span", _hoisted_58, toDisplayString(row.label), 1),
                          createElementVNode("span", _hoisted_59, toDisplayString(row.chapter_count) + " 章 · " + toDisplayString(hoursText(row.chapter_hours)) + " 学时", 1),
                          createElementVNode("span", _hoisted_60, "已完成 " + toDisplayString(row.finished_chapter) + " · 有效 " + toDisplayString(hoursText(row.valid_hours)) + " h", 1)
                        ], 10, _hoisted_57)
                      ]))
                    }), 128)),
                    createElementVNode("li", null, [
                      createElementVNode("button", {
                        type: "button",
                        class: "gk-legend-btn gk-legend-btn--all",
                        disabled: !studyType.value,
                        onClick: clearStructure
                      }, [...(_cache[29] || (_cache[29] = [
                        createElementVNode("i", { class: "gk-legend-btn__dot gk-legend-btn__dot--all" }, null, -1),
                        createElementVNode("span", { class: "gk-legend-btn__name" }, "全部", -1),
                        createElementVNode("span", { class: "gk-legend-btn__meta" }, "不按结构过滤", -1)
                      ]))], 8, _hoisted_61)
                    ])
                  ])
                ]))
      ]),
      createElementVNode("section", _hoisted_62, [
        createElementVNode("div", _hoisted_63, [
          _cache[30] || (_cache[30] = createElementVNode("h2", { class: "gk-panel__title" }, "章节明细", -1)),
          createElementVNode("span", _hoisted_64, toDisplayString(locateMode.value ? '定位中：按失败次数降序，首行已高亮' : '默认未完成优先；失败次数可点开校验记录'), 1),
          (locateMode.value)
            ? (openBlock(), createElementBlock("button", {
                key: 0,
                type: "button",
                class: "gk-chip",
                onClick: toggleLocate
              }, "已定位：校验失败 ×"))
            : createCommentVNode("", true)
        ]),
        (chaptersLoading.value)
          ? (openBlock(), createElementBlock("div", _hoisted_65, [
              (openBlock(), createElementBlock(Fragment, null, renderList(3, (n) => {
                return createElementVNode("i", {
                  key: n,
                  class: "gk-skeleton__row"
                })
              }), 64))
            ]))
          : (chaptersError.value)
            ? (openBlock(), createElementBlock("div", _hoisted_66, [
                createVNode(_component_el_icon, null, {
                  default: withCtx(() => [
                    createVNode(unref(Warning))
                  ]),
                  _: 1
                }),
                _cache[32] || (_cache[32] = createElementVNode("p", { class: "gk-state__main" }, "章节明细没取到", -1)),
                createElementVNode("p", _hoisted_67, toDisplayString(chaptersError.value), 1),
                createVNode(_component_el_button, {
                  size: "small",
                  onClick: retryChapters
                }, {
                  default: withCtx(() => [...(_cache[31] || (_cache[31] = [
                    createTextVNode("重试", -1)
                  ]))]),
                  _: 1
                })
              ]))
            : (!chapterTotal.value)
              ? (openBlock(), createElementBlock("div", _hoisted_68, [
                  createVNode(_component_el_icon, null, {
                    default: withCtx(() => [
                      createVNode(unref(CircleClose))
                    ]),
                    _: 1
                  }),
                  _cache[34] || (_cache[34] = createElementVNode("p", { class: "gk-state__main" }, "该课程还没有章节", -1)),
                  _cache[35] || (_cache[35] = createElementVNode("p", { class: "gk-state__sub" }, "章节由课程资源管理维护，挂章后这里会逐条列出进度与校验", -1)),
                  createVNode(_component_el_button, {
                    size: "small",
                    onClick: clearStructure
                  }, {
                    default: withCtx(() => [...(_cache[33] || (_cache[33] = [
                      createTextVNode("清除结构筛选", -1)
                    ]))]),
                    _: 1
                  })
                ]))
              : (openBlock(), createElementBlock(Fragment, { key: 3 }, [
                  createVNode(_component_el_table, {
                    class: "gk-table",
                    data: pagedChapters.value,
                    size: "small",
                    "row-class-name": rowClass,
                    "row-key": (row) => String(row.chapter_id)
                  }, {
                    default: withCtx(() => [
                      createVNode(_component_el_table_column, {
                        label: "章节",
                        "min-width": "190",
                        "show-overflow-tooltip": ""
                      }, {
                        default: withCtx((scope) => [
                          createElementVNode("span", _hoisted_69, toDisplayString(scope.row.sort_no), 1),
                          createVNode(_component_el_button, {
                            link: "",
                            type: "primary",
                            class: "gk-row__link",
                            onClick: $event => (openChapterForm(scope.row))
                          }, {
                            default: withCtx(() => [
                              createTextVNode(toDisplayString(scope.row.chapter_name), 1)
                            ]),
                            _: 2
                          }, 1032, ["onClick"])
                        ]),
                        _: 1
                      }),
                      createVNode(_component_el_table_column, {
                        label: "结构",
                        width: "86"
                      }, {
                        default: withCtx((scope) => [
                          createElementVNode("span", {
                            class: normalizeClass(["gk-tag", scope.row.study_type === '必修' ? 'gk-tag--info' : 'gk-tag--ok'])
                          }, toDisplayString(scope.row.study_type || '未分类'), 3)
                        ]),
                        _: 1
                      }),
                      createVNode(_component_el_table_column, {
                        label: "学时",
                        width: "72"
                      }, {
                        default: withCtx((scope) => [
                          createTextVNode(toDisplayString(hoursText(scope.row.chapter_hours)), 1)
                        ]),
                        _: 1
                      }),
                      createVNode(_component_el_table_column, {
                        label: "进度",
                        "min-width": "132"
                      }, {
                        default: withCtx((scope) => [
                          createElementVNode("div", _hoisted_70, [
                            createElementVNode("div", _hoisted_71, [
                              createElementVNode("i", {
                                style: normalizeStyle({ width: Math.min(100, num(scope.row.study_progress)) + '%' })
                              }, null, 4)
                            ]),
                            createElementVNode("span", _hoisted_72, toDisplayString(num(scope.row.study_progress)) + "%", 1)
                          ])
                        ]),
                        _: 1
                      }),
                      createVNode(_component_el_table_column, {
                        label: "完成",
                        width: "82"
                      }, {
                        default: withCtx((scope) => [
                          (String(scope.row.finish_flag) === '1')
                            ? (openBlock(), createElementBlock("span", _hoisted_73, [
                                createVNode(_component_el_icon, null, {
                                  default: withCtx(() => [
                                    createVNode(unref(CircleCheck))
                                  ]),
                                  _: 1
                                }),
                                _cache[36] || (_cache[36] = createTextVNode("已完成 ", -1))
                              ]))
                            : (openBlock(), createElementBlock("span", _hoisted_74, [
                                createVNode(_component_el_icon, null, {
                                  default: withCtx(() => [
                                    createVNode(unref(Lock))
                                  ]),
                                  _: 1
                                }),
                                _cache[37] || (_cache[37] = createTextVNode("未完成 ", -1))
                              ]))
                        ]),
                        _: 1
                      }),
                      createVNode(_component_el_table_column, {
                        label: "最近学习",
                        width: "140"
                      }, {
                        default: withCtx((scope) => [
                          createTextVNode(toDisplayString(fmtTime(scope.row.last_time)), 1)
                        ]),
                        _: 1
                      }),
                      createVNode(_component_el_table_column, {
                        label: "校验失败",
                        width: "100"
                      }, {
                        default: withCtx((scope) => [
                          (num(scope.row.last_check_id))
                            ? (openBlock(), createBlock(_component_el_button, {
                                key: 0,
                                link: "",
                                class: "gk-fail-link",
                                onClick: $event => (openCheckForm(scope.row))
                              }, {
                                default: withCtx(() => [
                                  createTextVNode(toDisplayString(num(scope.row.fail_count)) + " / " + toDisplayString(num(scope.row.check_total)), 1)
                                ]),
                                _: 2
                              }, 1032, ["onClick"]))
                            : (openBlock(), createElementBlock("span", _hoisted_75, "无校验"))
                        ]),
                        _: 1
                      }),
                      createVNode(_component_el_table_column, {
                        label: "超时",
                        width: "72"
                      }, {
                        default: withCtx((scope) => [
                          createTextVNode(toDisplayString(num(scope.row.timeout_seconds) ? num(scope.row.timeout_seconds) + ' 秒' : '—'), 1)
                        ]),
                        _: 1
                      }),
                      createVNode(_component_el_table_column, {
                        label: "计学时",
                        width: "96"
                      }, {
                        default: withCtx((scope) => [
                          (String(scope.row.count_hours_flag) === '1')
                            ? (openBlock(), createElementBlock("span", _hoisted_76, "计入"))
                            : (openBlock(), createElementBlock("span", _hoisted_77, "不计学时"))
                        ]),
                        _: 1
                      }),
                      createVNode(_component_el_table_column, {
                        label: "续学",
                        width: "92",
                        fixed: "right"
                      }, {
                        default: withCtx((scope) => [
                          createVNode(_component_el_button, {
                            size: "small",
                            type: "primary",
                            text: "",
                            onClick: $event => (openLearn(scope.row))
                          }, {
                            default: withCtx(() => [
                              _cache[38] || (_cache[38] = createTextVNode(" 去学习 ", -1)),
                              createVNode(_component_el_icon, null, {
                                default: withCtx(() => [
                                  createVNode(unref(Right))
                                ]),
                                _: 1
                              })
                            ]),
                            _: 1
                          }, 8, ["onClick"])
                        ]),
                        _: 1
                      })
                    ]),
                    _: 1
                  }, 8, ["data", "row-key"]),
                  createElementVNode("div", _hoisted_78, [
                    createElementVNode("span", _hoisted_79, toDisplayString(locateMode.value ? '失败次数已降序' : '未完成优先') + " · 每页 " + toDisplayString(PER_PAGE) + " 条 · 共 " + toDisplayString(chapterTotal.value) + " 条 ", 1),
                    createVNode(_component_el_pagination, {
                      "current-page": page.value,
                      "onUpdate:currentPage": _cache[1] || (_cache[1] = $event => ((page).value = $event)),
                      "page-size": PER_PAGE,
                      total: chapterTotal.value,
                      layout: "total, prev, pager, next",
                      small: "",
                      background: "",
                      onCurrentChange: onPageChange
                    }, null, 8, ["current-page", "total"])
                  ])
                ], 64))
      ])
    ]),
    createVNode(_component_el_dialog, {
      modelValue: form.visible,
      "onUpdate:modelValue": _cache[2] || (_cache[2] = $event => ((form.visible) = $event)),
      title: form.title,
      width: "80%",
      top: "5vh",
      "append-to-body": "",
      "destroy-on-close": "",
      class: "gk-dialog"
    }, {
      default: withCtx(() => [
        createVNode(_component_el_descriptions, {
          class: "gk-desc",
          column: 2,
          size: "small",
          border: ""
        }, {
          default: withCtx(() => [
            createVNode(_component_el_descriptions_item, { label: "课程" }, {
              default: withCtx(() => [
                createTextVNode(toDisplayString(currentCourse.value ? currentCourse.value.course_name : '—'), 1)
              ]),
              _: 1
            }),
            createVNode(_component_el_descriptions_item, { label: "目标页" }, {
              default: withCtx(() => [
                createTextVNode(toDisplayString(form.path), 1)
              ]),
              _: 1
            })
          ]),
          _: 1
        }),
        _cache[39] || (_cache[39] = createElementVNode("p", { class: "gk-modal__tip" }, "内容由平台生成的业务表单承载，本页只读：关闭不写库，保存成功才重取本页数据。", -1)),
        (form.hint)
          ? (openBlock(), createElementBlock("p", _hoisted_80, toDisplayString(form.hint), 1))
          : createCommentVNode("", true),
        (form.visible)
          ? (openBlock(), createBlock(_component_dynamic_renderer, {
              key: 1,
              path: form.path,
              mode: form.mode,
              id: form.id,
              onSuccess: onFormSaved
            }, null, 8, ["path", "mode", "id"]))
          : createCommentVNode("", true)
      ]),
      _: 1
    }, 8, ["modelValue", "title"]),
    createVNode(_component_el_dialog, {
      modelValue: learn.visible,
      "onUpdate:modelValue": _cache[4] || (_cache[4] = $event => ((learn.visible) = $event)),
      title: "去学习（章节学习页）",
      width: "80%",
      top: "5vh",
      "append-to-body": "",
      "destroy-on-close": "",
      class: "gk-dialog"
    }, {
      footer: withCtx(() => [
        createElementVNode("span", _hoisted_81, toDisplayString(learn.ready ? '在下方直接续学，关闭后本页按库刷新' : '章节学习页上线后此处内嵌打开，不新窗口'), 1),
        createVNode(_component_el_button, {
          onClick: _cache[3] || (_cache[3] = $event => (learn.visible = false))
        }, {
          default: withCtx(() => [...(_cache[40] || (_cache[40] = [
            createTextVNode("关闭", -1)
          ]))]),
          _: 1
        }),
        createVNode(_component_el_button, {
          type: "primary",
          disabled: !learn.ready,
          onClick: finishLearn
        }, {
          default: withCtx(() => [...(_cache[41] || (_cache[41] = [
            createTextVNode("已学完一段，刷新本页", -1)
          ]))]),
          _: 1
        }, 8, ["disabled"])
      ]),
      default: withCtx(() => [
        createVNode(_component_el_descriptions, {
          class: "gk-desc",
          column: 2,
          size: "small",
          border: ""
        }, {
          default: withCtx(() => [
            createVNode(_component_el_descriptions_item, { label: "章节" }, {
              default: withCtx(() => [
                createTextVNode(toDisplayString(learn.row ? learn.row.chapter_name : '—'), 1)
              ]),
              _: 1
            }),
            createVNode(_component_el_descriptions_item, { label: "结构" }, {
              default: withCtx(() => [
                createTextVNode(toDisplayString(learn.row ? learn.row.study_type || '未分类' : '—'), 1)
              ]),
              _: 1
            }),
            createVNode(_component_el_descriptions_item, { label: "当前进度" }, {
              default: withCtx(() => [
                createTextVNode(toDisplayString(learn.row ? num(learn.row.study_progress) + '%' : '—'), 1)
              ]),
              _: 1
            }),
            createVNode(_component_el_descriptions_item, { label: "最近学习" }, {
              default: withCtx(() => [
                createTextVNode(toDisplayString(learn.row ? fmtTime(learn.row.last_time) : '—'), 1)
              ]),
              _: 1
            }),
            createVNode(_component_el_descriptions_item, {
              label: "目标页",
              span: 2
            }, {
              default: withCtx(() => [
                createTextVNode(toDisplayString(learn.target), 1)
              ]),
              _: 1
            })
          ]),
          _: 1
        }),
        (learn.checking)
          ? (openBlock(), createBlock(_component_el_alert, {
              key: 0,
              class: "gk-alert",
              type: "info",
              closable: false,
              "show-icon": "",
              title: "正在核对章节学习页是否已发布"
            }))
          : (!learn.ready)
            ? (openBlock(), createBlock(_component_el_alert, {
                key: 1,
                class: "gk-alert",
                type: "warning",
                closable: false,
                "show-icon": "",
                title: learn.tip
              }, null, 8, ["title"]))
            : createCommentVNode("", true),
        (learn.ready && learn.visible)
          ? (openBlock(), createBlock(_component_dynamic_renderer, {
              key: 2,
              path: learn.path,
              mode: "edit",
              id: learn.row ? learn.row.chapter_id : ''
            }, null, 8, ["path", "id"]))
          : createCommentVNode("", true)
      ]),
      _: 1
    }, 8, ["modelValue"])
  ]))
}
}

};
const Page = /*#__PURE__*/_export_sfc(_sfc_main, [['__scopeId',"data-v-aa40706c"]]);

export { Page, Page as default };
