const { computed, reactive, ref, onMounted, resolveComponent, openBlock, createElementBlock, createVNode, withCtx, createElementVNode, createBlock, createCommentVNode, toDisplayString, normalizeClass, createTextVNode, Fragment, renderList, createStaticVNode, normalizeStyle, withKeys, withModifiers, nextTick  } = window.__HC_VUE__ || {};
const { useRoute  } = window.__HC_VUE_ROUTER__ || {};

const _export_sfc = (sfc, props) => {
  const target = sfc.__vccOpts || sfc;
  for (const [key, val] of props) {
    target[key] = val;
  }
  return target;
};

const _hoisted_1 = {
  class: "gkm-page",
  "data-page-archetype": "A2"
};
const _hoisted_2 = ["disabled"];
const _hoisted_3 = { class: "gkm-course" };
const _hoisted_4 = ["disabled"];
const _hoisted_5 = { class: "gkm-course__name" };
const _hoisted_6 = {
  key: 0,
  class: "gkm-course__meta"
};
const _hoisted_7 = {
  key: 1,
  class: "gkm-course__meta"
};
const _hoisted_8 = { class: "gkm-course__bar" };
const _hoisted_9 = ["disabled"];
const _hoisted_10 = { class: "gkm-stamp" };
const _hoisted_11 = {
  class: "gkm-kpi",
  "aria-label": "本课四个指标与校验失败"
};
const _hoisted_12 = {
  key: 0,
  class: "gkm-skel gkm-skel--kpi",
  "aria-label": "指标加载中"
};
const _hoisted_13 = {
  key: 1,
  class: "gkm-kpi__grid"
};
const _hoisted_14 = { class: "gkm-tile__k" };
const _hoisted_15 = { class: "gkm-tile__v" };
const _hoisted_16 = { key: 0 };
const _hoisted_17 = { class: "gkm-tile__f" };
const _hoisted_18 = ["disabled", "aria-pressed"];
const _hoisted_19 = { class: "gkm-fail__k" };
const _hoisted_20 = {
  key: 0,
  class: "gkm-fail__badge"
};
const _hoisted_21 = { class: "gkm-fail__v" };
const _hoisted_22 = { class: "gkm-fail__f" };
const _hoisted_23 = { class: "gkm-fail__hint" };
const _hoisted_24 = {
  key: 2,
  class: "gkm-inline-err"
};
const _hoisted_25 = { class: "gkm-panel gkm-trend" };
const _hoisted_26 = { class: "gkm-panel__head" };
const _hoisted_27 = { class: "gkm-panel__hint" };
const _hoisted_28 = {
  key: 0,
  class: "gkm-skel gkm-skel--chart",
  "aria-label": "趋势加载中"
};
const _hoisted_29 = {
  key: 1,
  class: "gkm-state"
};
const _hoisted_30 = { class: "gkm-state__d" };
const _hoisted_31 = {
  key: 2,
  class: "gkm-state"
};
const _hoisted_32 = { class: "gkm-chart" };
const _hoisted_33 = ["viewBox"];
const _hoisted_34 = { class: "gkm-chart__grid" };
const _hoisted_35 = ["x1", "x2", "y1", "y2"];
const _hoisted_36 = ["x", "y"];
const _hoisted_37 = ["d"];
const _hoisted_38 = ["points"];
const _hoisted_39 = ["points"];
const _hoisted_40 = ["cx", "cy"];
const _hoisted_41 = ["cx", "cy"];
const _hoisted_42 = ["cx", "cy", "aria-label", "onClick", "onKeydown"];
const _hoisted_43 = ["x", "y"];
const _hoisted_44 = {
  key: 0,
  class: "gkm-tip"
};
const _hoisted_45 = { class: "gkm-tip__t" };
const _hoisted_46 = { class: "gkm-tip__c" };
const _hoisted_47 = { class: "gkm-tip__c" };
const _hoisted_48 = { class: "gkm-tip__c" };
const _hoisted_49 = {
  key: 0,
  class: "gkm-tip__warn"
};
const _hoisted_50 = { class: "gkm-panel gkm-struct" };
const _hoisted_51 = { class: "gkm-panel__head" };
const _hoisted_52 = {
  key: 0,
  class: "gkm-skel gkm-skel--donut",
  "aria-label": "结构加载中"
};
const _hoisted_53 = {
  key: 1,
  class: "gkm-state"
};
const _hoisted_54 = { class: "gkm-state__d" };
const _hoisted_55 = {
  key: 2,
  class: "gkm-state"
};
const _hoisted_56 = { class: "gkm-donut" };
const _hoisted_57 = {
  class: "gkm-donut__svg",
  viewBox: "0 0 160 160",
  role: "img",
  "aria-label": "必修选修章节学时构成环图"
};
const _hoisted_58 = ["stroke", "stroke-dasharray", "stroke-dashoffset", "aria-label", "onClick", "onKeydown"];
const _hoisted_59 = { class: "gkm-donut__center" };
const _hoisted_60 = { class: "gkm-struct__list" };
const _hoisted_61 = ["disabled", "onClick"];
const _hoisted_62 = { class: "gkm-srow__name" };
const _hoisted_63 = { class: "gkm-srow__meta" };
const _hoisted_64 = { class: "gkm-srow__sub" };
const _hoisted_65 = ["disabled"];
const _hoisted_66 = { class: "gkm-panel__head" };
const _hoisted_67 = { class: "gkm-panel__hint" };
const _hoisted_68 = {
  key: 0,
  class: "gkm-skel gkm-skel--cards",
  "aria-label": "明细加载中"
};
const _hoisted_69 = {
  key: 1,
  class: "gkm-state"
};
const _hoisted_70 = { class: "gkm-state__d" };
const _hoisted_71 = {
  key: 2,
  class: "gkm-state"
};
const _hoisted_72 = { class: "gkm-chs" };
const _hoisted_73 = ["onClick"];
const _hoisted_74 = { class: "gkm-ch__no" };
const _hoisted_75 = { class: "gkm-ch__name" };
const _hoisted_76 = { class: "gkm-ch__row" };
const _hoisted_77 = { class: "gkm-ch__cell" };
const _hoisted_78 = { class: "gkm-ch__cell" };
const _hoisted_79 = { class: "gkm-ch__cell" };
const _hoisted_80 = { class: "gkm-ch__progress" };
const _hoisted_81 = { class: "gkm-ch__bar" };
const _hoisted_82 = { class: "gkm-ch__ops" };
const _hoisted_83 = ["disabled", "onClick"];
const _hoisted_84 = { class: "gkm-ch__timeout" };
const _hoisted_85 = { class: "gkm-pager" };
const _hoisted_86 = { class: "gkm-pager__text" };
const _hoisted_87 = { class: "gkm-pick__head" };
const _hoisted_88 = { class: "gkm-pick__search" };
const _hoisted_89 = { class: "gkm-pick__list" };
const _hoisted_90 = ["onClick"];
const _hoisted_91 = { class: "gkm-prow__name" };
const _hoisted_92 = { class: "gkm-prow__meta" };
const _hoisted_93 = { class: "gkm-prow__time" };
const _hoisted_94 = {
  key: 0,
  class: "gkm-pick__empty"
};
const _hoisted_95 = { class: "gkm-pick__foot" };
const _hoisted_96 = { class: "gkm-sheet__head" };
const _hoisted_97 = { class: "gkm-sheet__body" };
const _hoisted_98 = {
  key: 0,
  class: "gkm-preset"
};
const _hoisted_99 = { class: "gkm-preset__row" };
const _hoisted_100 = { class: "gkm-preset__row" };
const _hoisted_101 = { class: "gkm-preset__row" };
const _hoisted_102 = { class: "gkm-preset__row" };
const _hoisted_103 = { class: "gkm-preset__path" };
const _hoisted_104 = {
  key: 1,
  class: "gkm-sheet__probe"
};
const _hoisted_105 = { key: 0 };
const _hoisted_106 = { class: "gkm-note" };
const _hoisted_107 = {
  key: 0,
  class: "gkm-sheet__ops"
};
const RECORD_TABLE = 'lc_xuexijilu_aqsctrain';
const COURSE_TABLE = 'lc_kecheng_aqsctrain';
const CHAPTER_TABLE = 'lc_kechengzhangjie_aqsctrain';
const CHECK_TABLE = 'lc_xuexijiaoyanjilu_aqsctrain';
const LEARN_PAGE = 'kczj-xx';
const WEEK_COUNT = 8;
const PER_PAGE = 10;
const BADGE_THRESHOLD = 3;
// padR 留 32 用户单位：最后一个周刻度文字居中于末点，右缘仍距 viewBox 右边 ≥16，避免被卡片裁半截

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


// 手机版从 PC 版（A2 驾驶舱）派生：同一 pageCode、复用同一批只读服务，不新建服务、不建菜单
const MODEL = {
  record: '383956392907771904',
  course: '383892287844913152',
  chapter: '383892288385978368',
  check: '383956393377533952'
};
const CHART_BOX = { width: 340, height: 200, padL: 36, padR: 32, padT: 14, padB: 30, radius: 56 };

const API = {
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
  return hit ? hit[1] : (window.__HC_APP_ID__ || '')
});

const identity = reactive({ userId: '', ready: false, error: '' });
const courses = ref([]);
const courseId = ref('');
const courseLoading = ref(false);
const courseError = ref('');

const kpi = ref({});
const kpiLoading = ref(false);
const kpiError = ref('');

const trendRaw = ref([]);
const trendLoading = ref(false);
const trendError = ref('');

const structRaw = ref([]);
const structLoading = ref(false);
const structError = ref('');

const chapterRows = ref([]);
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
const scrollRef = ref(null);
const detailAnchor = ref(null);

const coursePick = reactive({ show: false, keyword: '' });
const toast = reactive({ show: false, text: '' });
const sheetSeq = ref(0);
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
  target: '',
  fallback: ''
});

const sheetHeight = computed(() => (sheet.kind === 'learn' ? '90%' : '74%'));

function num(value) {
  const n = Number(value);
  return Number.isFinite(n) ? n : 0
}

function hoursText(value) {
  const n = Number(value);
  if (!Number.isFinite(n)) return '0'
  return String(Math.round(n * 10) / 10)
}

function pctOf(value) {
  const n = num(value);
  return Math.max(0, Math.min(100, Math.round(n)))
}

function fmtTime(text) {
  if (!text) return '—'
  return String(text).replace('T', ' ').slice(0, 16)
}

function statusTone(status) {
  if (status === '已上架') return 'ok'
  if (status === '草稿') return 'warn'
  if (status === '已下架') return 'off'
  return 'plain'
}

function pad2(n) {
  return String(n).padStart(2, '0')
}

function dateKey(date) {
  return `${date.getFullYear()}-${pad2(date.getMonth() + 1)}-${pad2(date.getDate())}`
}

function nowStamp() {
  const d = new Date();
  return `${dateKey(d)} ${pad2(d.getHours())}:${pad2(d.getMinutes())}`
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

function notify(text) {
  toast.text = text;
  toast.show = true;
}

const currentCourse = computed(
  () => courses.value.find((item) => String(item.course_id) === String(courseId.value)) || null
);

const kpiReady = computed(() => Object.keys(kpi.value || {}).length > 0);

const kpiTiles = computed(() => [
  {
    key: 'hours',
    label: '累计有效学时',
    value: hoursText(kpi.value.valid_hours),
    unit: 'h',
    foot: '本人该课全部有效学时'
  },
  {
    key: 'required',
    label: '应学学时',
    value: hoursText(kpi.value.required_hours),
    unit: 'h',
    foot: `${num(kpi.value.chapter_count)} 章合计`
  },
  {
    key: 'finished',
    label: '已完成章节',
    value: `${num(kpi.value.finished_chapter)}/${num(kpi.value.chapter_count)}`,
    unit: '',
    foot: '任一记录完成即计完成'
  },
  {
    key: 'progress',
    label: '平均进度',
    value: `${num(kpi.value.avg_progress)}`,
    unit: '%',
    foot: '按章最高进度取平均'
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
const canLocate = computed(() => chapterRows.value.some((row) => num(row.fail_count) > 0));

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

const trendSeries = computed(() => {
  const map = {};
  trendRaw.value.forEach((row) => {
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

const trendReady = computed(() => trendRaw.value.length > 0);
const trendHasData = computed(() => trendSeries.value.some((row) => row.valid > 0 || row.watch > 0 || row.count > 0));
const abnormalWeeks = computed(() => trendSeries.value.filter((row) => row.abnormal).length);

const chart = computed(() => {
  const rows = trendSeries.value;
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
    yw: Number(yOf(row.watch).toFixed(2))
  }));
  const grid = [0, 1, 2, 3, 4].map((k) => {
    const value = (axisMax * k) / 4;
    return { y: Number(yOf(value).toFixed(2)), label: String(Math.round(value * 10) / 10) }
  });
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
    validLine: points.map((p) => `${p.x},${p.yv}`).join(' '),
    watchLine: points.map((p) => `${p.x},${p.yw}`).join(' '),
    area
  }
});

const structRows = computed(() => {
  const map = {};
  structRaw.value.forEach((row) => {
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

const structTotal = computed(() => structRows.value.reduce((sum, row) => sum + row.chapter_hours, 0));
const structReady = computed(() => structRaw.value.length > 0);
const structFinished = computed(() => structRows.value.reduce((sum, row) => sum + row.finished_chapter, 0));
const structChapters = computed(() => structRows.value.reduce((sum, row) => sum + row.chapter_count, 0));

const donut = computed(() => {
  const circumference = 2 * Math.PI * CHART_BOX.radius;
  const total = structTotal.value;
  let acc = 0;
  const segments = structRows.value.map((row) => {
    const ratio = total > 0 ? row.chapter_hours / total : 0;
    const dash = `${(ratio * circumference).toFixed(2)} ${(circumference - ratio * circumference).toFixed(2)}`;
    const segment = { ...row, dash, offset: Number((-acc * circumference).toFixed(2)) };
    acc += ratio;
    return segment
  });
  return { segments, totalHours: total }
});

const sortedChapters = computed(() => {
  const rows = chapterRows.value.slice();
  if (locateMode.value) {
    rows.sort((a, b) => num(b.fail_count) - num(a.fail_count) || num(a.sort_no) - num(b.sort_no));
  } else {
    rows.sort((a, b) => num(a.finish_flag) - num(b.finish_flag) || num(a.sort_no) - num(b.sort_no));
  }
  return rows
});
const chapterTotal = computed(() => sortedChapters.value.length);
const chaptersReady = computed(() => chapterRows.value.length > 0);
const pagedChapters = computed(() =>
  sortedChapters.value.slice((page.value - 1) * PER_PAGE, page.value * PER_PAGE)
);
const locatedId = computed(() => {
  if (!locateMode.value) return ''
  const hit = sortedChapters.value.find((row) => num(row.fail_count) > 0);
  return hit ? String(hit.chapter_id) : ''
});

const filteredCourses = computed(() => {
  const word = String(coursePick.keyword || '').trim().toLowerCase();
  if (!word) return courses.value
  return courses.value.filter((item) => {
    const text = `${item.course_name || ''} ${item.course_status || ''}`.toLowerCase();
    return text.indexOf(word) >= 0
  })
});

const sheetRows = computed(() => {
  const row = sheet.row || {};
  if (sheet.kind === 'course') {
    return [
      { k: '课程名', v: row.course_name || '—' },
      { k: '课程状态', v: row.course_status || '未设置' },
      { k: '章节数', v: `${num(row.chapter_count)} 章` },
      { k: '本人有效学时', v: `${hoursText(row.valid_hours)} h` },
      { k: '已完成章节', v: `${num(row.finished_chapter)} / ${num(row.chapter_count)}` },
      { k: '平均进度', v: `${num(row.avg_progress)}%` },
      { k: '最近学习', v: fmtTime(row.last_time) }
    ]
  }
  if (sheet.kind === 'chapter') {
    return [
      { k: '章节名', v: row.chapter_name || '待挂章节' },
      { k: '章节序号', v: String(num(row.sort_no)) },
      { k: '结构', v: row.study_type || '未分类' },
      { k: '章节学时', v: `${hoursText(row.chapter_hours)} h` },
      { k: '章节状态', v: row.chapter_status || '未设置' },
      { k: '课件', v: `${row.courseware_name || '未挂课件'}${row.courseware_type ? '（' + row.courseware_type + '）' : ''}` },
      { k: '本人进度', v: `${pctOf(row.study_progress)}%` },
      { k: '是否完成', v: String(row.finish_flag) === '1' ? '已完成' : '未完成' },
      { k: '最近学习', v: fmtTime(row.last_time) }
    ]
  }
  if (sheet.kind === 'check') {
    return [
      { k: '所属章节', v: row.chapter_name || '待挂章节' },
      { k: '失败次数', v: `${num(row.fail_count)} 次 / 共 ${num(row.check_total)} 次校验` },
      { k: '最近记录编号', v: String(row.last_check_id || '—') },
      { k: '超时秒数', v: num(row.timeout_seconds) ? `${num(row.timeout_seconds)} 秒` : '—' },
      { k: '计学时', v: String(row.count_hours_flag) === '1' ? '该时段计入学时' : '该时段不计学时' },
      { k: '最近学习', v: fmtTime(row.last_time) }
    ]
  }
  return [
    { k: '课程', v: currentCourse.value ? currentCourse.value.course_name : '—' },
    { k: '章节', v: row.chapter_name || '待挂章节' },
    { k: '记录编号', v: String(row.record_id || '—') },
    { k: '章节引用', v: String(row.chapter_id || '—') },
    { k: '当前进度', v: `${pctOf(row.study_progress)}%` }
  ]
});

function tapTip(point) {
  if (tip.value && tip.value.key === point.key) {
    tip.value = null;
    return
  }
  tip.value = {
    key: point.key,
    label: point.label,
    valid: point.valid,
    watch: point.watch,
    count: point.count,
    abnormal: point.abnormal
  };
}

function loadIdentity() {
  identity.error = '';
  return request({ url: '/getInfo', method: 'get' })
    .then((res) => {
      const body = res && res.data && res.data.user ? res.data : res;
      const user = (body && body.user) || {};
      identity.userId = user.id || user.userId || '';
      if (!identity.userId) {
        identity.ready = false;
        identity.error = '没识别到登录用户，本页不展示任何学习数据，请重新登录';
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

function loadCourses() {
  if (!identity.userId) return Promise.resolve([])
  courseLoading.value = true;
  courseError.value = '';
  return callService(API.courses, { userId: identity.userId })
    .then((data) => {
      courses.value = pickRows(data);
      return courses.value
    })
    .catch((err) => {
      courseError.value = (err && err.message) || '课程清单读取失败';
      pageError.value = courseError.value;
      return []
    })
    .finally(() => {
      courseLoading.value = false;
    })
}

function loadKpi(seq) {
  kpiLoading.value = true;
  kpiError.value = '';
  return callService(API.kpi, { userId: identity.userId, courseId: courseId.value })
    .then((data) => {
      if (seq !== seqAll.value) return
      kpi.value = pickRow(data) || {};
    })
    .catch((err) => {
      if (seq !== seqAll.value) return
      kpiError.value = (err && err.message) || 'KPI 读取失败';
    })
    .finally(() => {
      if (seq === seqAll.value) kpiLoading.value = false;
    })
}

function loadTrend(seq) {
  trendLoading.value = true;
  trendError.value = '';
  return callService(API.trend, { userId: identity.userId, courseId: courseId.value, studyType: studyType.value })
    .then((data) => {
      if (seq !== seqAll.value) return
      trendRaw.value = pickRows(data);
    })
    .catch((err) => {
      if (seq !== seqAll.value) return
      trendError.value = (err && err.message) || '趋势读取失败';
    })
    .finally(() => {
      if (seq === seqAll.value) trendLoading.value = false;
    })
}

function loadStructure(seq) {
  structLoading.value = true;
  structError.value = '';
  return callService(API.structure, { userId: identity.userId, courseId: courseId.value, studyType: studyType.value })
    .then((data) => {
      if (seq !== seqAll.value) return
      structRaw.value = pickRows(data);
    })
    .catch((err) => {
      if (seq !== seqAll.value) return
      structError.value = (err && err.message) || '结构读取失败';
    })
    .finally(() => {
      if (seq === seqAll.value) structLoading.value = false;
    })
}

function loadChapters(seq) {
  chaptersLoading.value = true;
  chaptersError.value = '';
  return callService(API.chapters, { userId: identity.userId, courseId: courseId.value, studyType: studyType.value })
    .then((data) => {
      if (seq !== seqAll.value) return
      chapterRows.value = pickRows(data);
      if ((page.value - 1) * PER_PAGE >= chapterRows.value.length) page.value = 1;
    })
    .catch((err) => {
      if (seq !== seqAll.value) return
      chaptersError.value = (err && err.message) || '章节明细读取失败';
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
    if (kpiError.value || trendError.value || structError.value || chaptersError.value) {
      pageError.value = kpiError.value || trendError.value || structError.value || chaptersError.value;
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

function resetBlocks() {
  kpi.value = {};
  trendRaw.value = [];
  structRaw.value = [];
  chapterRows.value = [];
  tip.value = null;
}

function boot() {
  pageError.value = '';
  return loadIdentity().then((ok) => {
    if (!ok) return
    return loadCourses().then(() => {
      if (!courses.value.length) {
        courseId.value = '';
        pageError.value = '本人还没有学习记录，先去「我的课程」开始学习';
        return
      }
      courseId.value = pickCourse();
      return loadBlocks()
    })
  })
}

function syncQuery() {
  if (!courseId.value) return
  if (String((route.query && route.query.courseId) || '') === String(courseId.value)) return
  try {
    const path = String(route.path || '');
    window.history.replaceState(window.history.state, '', `${path}?courseId=${encodeURIComponent(courseId.value)}`);
  } catch (err) {
    // 宿主若不支持改写历史记录，仅保留内存态，不影响数据
  }
}

function chooseCourse(item) {
  const id = String(item.course_id || '');
  if (!id) return
  coursePick.show = false;
  if (id === String(courseId.value)) return
  courseId.value = id;
  studyType.value = '';
  locateMode.value = false;
  page.value = 1;
  resetBlocks();
  syncQuery();
  if (scrollRef.value) scrollRef.value.scrollTop = 0;
  loadBlocks();
}

function openCoursePick() {
  if (!identity.ready) return
  coursePick.keyword = '';
  coursePick.show = true;
}

function reloadAll() {
  if (!identity.ready) {
    boot();
    return
  }
  if (busy.value) return
  busy.value = true;
  studyType.value = '';
  locateMode.value = false;
  page.value = 1;
  return loadCourses()
    .then(() => {
      if (!courseId.value) courseId.value = pickCourse();
      return loadBlocks()
    })
    .then(() => {
      notify('已按库刷新');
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
  tip.value = null;
  const seq = ++seqAll.value;
  loadTrend(seq);
  loadChapters(seq);
}

function clearStructure() {
  if (!studyType.value) return
  studyType.value = '';
  page.value = 1;
  tip.value = null;
  const seq = ++seqAll.value;
  loadTrend(seq);
  loadChapters(seq);
}

function toggleLocate() {
  if (!canLocate.value) return
  locateMode.value = !locateMode.value;
  page.value = 1;
  if (!locateMode.value) return
  notify('已按失败次数定位章节');
  nextTick(() => {
    const anchor = detailAnchor.value;
    if (anchor && anchor.scrollIntoView) anchor.scrollIntoView({ block: 'start', behavior: 'smooth' });
  });
}

function onPageChange(next) {
  page.value = next;
  nextTick(() => {
    const anchor = detailAnchor.value;
    if (anchor && anchor.scrollIntoView) anchor.scrollIntoView({ block: 'start' });
  });
}

function retryKpi() {
  const seq = ++seqAll.value;
  loadKpi(seq);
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
  sheet.target = '';
  sheet.fallback = '';
  sheet.show = true;
  return sheetSeq.value
}

function openCourseForm() {
  const row = currentCourse.value;
  if (!row) return
  const token = beginSheet('course', '查看课程', `${row.course_status || '未设置'} · ${num(row.chapter_count)} 章`);
  sheet.row = row;
  sheet.formPath = `/app/${appKey.value}/mobile/dynamic/${COURSE_TABLE}/form`;
  sheet.formMode = 'view';
  sheet.formId = String(row.course_id || '');
  sheet.fallback = '手机版课程表单页在本部署尚未发布：上面按课程清单字段只读展示，字段与电脑端同源，不伪造编辑入口。';
  probeMobile('form', MODEL.course).then((ok) => {
    if (token !== sheetSeq.value) return
    sheet.ready = ok;
    sheet.probing = false;
  });
}

function openChapterForm(row) {
  if (!row) return
  const token = beginSheet(
    'chapter',
    '查看章节',
    `${row.study_type || '未分类'} · ${row.chapter_status || '未设置'} · ${hoursText(row.chapter_hours)} 学时`
  );
  sheet.row = row;
  sheet.formPath = `/app/${appKey.value}/mobile/dynamic/${CHAPTER_TABLE}/form`;
  sheet.formMode = 'view';
  sheet.formId = String(row.chapter_id || '');
  sheet.fallback = '手机版章节表单页尚未发布：上面按章节明细字段只读展示，进度与完成判定与电脑端同源。';
  probeMobile('form', MODEL.chapter).then((ok) => {
    if (token !== sheetSeq.value) return
    sheet.ready = ok;
    sheet.probing = false;
  });
}

function openCheckForm(row) {
  if (!row || !num(row.last_check_id)) return
  const token = beginSheet('check', '查看校验记录', `失败 ${num(row.fail_count)} 次 / 共 ${num(row.check_total)} 次`);
  sheet.row = row;
  sheet.formPath = `/app/${appKey.value}/mobile/dynamic/${CHECK_TABLE}/form`;
  sheet.formMode = 'view';
  sheet.formId = String(row.last_check_id || '');
  sheet.fallback = '手机版校验记录表单页尚未发布：这里只给该章的失败汇总与最近记录编号，不写成二次校验，也不伪造校验结果。';
  probeMobile('form', MODEL.check).then((ok) => {
    if (token !== sheetSeq.value) return
    sheet.ready = ok;
    sheet.probing = false;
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
  const token = beginSheet(
    'learn',
    '去学习',
    `第 ${num(hit.sort_no)} 章 · 当前进度 ${pctOf(hit.study_progress)}%`
  );
  sheet.row = hit;
  sheet.formPath = `/app/${appKey.value}/mobile/dynamic/${RECORD_TABLE}/${LEARN_PAGE}`;
  sheet.formMode = 'edit';
  sheet.formId = String(hit.chapter_id || '');
  sheet.target = `${sheet.formPath}?${query}`;
  sheet.fallback = '手机版章节学习页（kczj-xx）未发布：上面的目标与断点参数已备好，发布后此处直接内嵌打开，不跳页、不新窗口。';
  probeMobile(LEARN_PAGE, MODEL.record).then((ok) => {
    if (token !== sheetSeq.value) return
    sheet.ready = ok;
    sheet.probing = false;
  });
}

function openLearnFirst() {
  const hit = sortedChapters.value.find((row) => num(row.finish_flag) !== 1) || sortedChapters.value[0];
  openLearn(hit);
}

function afterLearn() {
  sheet.show = false;
  notify('已回到本页，正在按库刷新学时与进度');
  loadBlocks();
}

function afterFormSaved() {
  sheet.show = false;
  notify('已保存，正在按库刷新本页数据');
  loadBlocks();
}

onMounted(() => {
  boot();
});

return (_ctx, _cache) => {
  const _component_van_icon = resolveComponent("van-icon");
  const _component_van_nav_bar = resolveComponent("van-nav-bar");
  const _component_van_notice_bar = resolveComponent("van-notice-bar");
  const _component_van_button = resolveComponent("van-button");
  const _component_van_pagination = resolveComponent("van-pagination");
  const _component_van_search = resolveComponent("van-search");
  const _component_van_popup = resolveComponent("van-popup");
  const _component_dynamic_renderer = resolveComponent("dynamic-renderer");
  const _component_van_cell = resolveComponent("van-cell");
  const _component_van_cell_group = resolveComponent("van-cell-group");
  const _component_van_toast = resolveComponent("van-toast");

  return (openBlock(), createElementBlock("div", _hoisted_1, [
    createVNode(_component_van_nav_bar, {
      class: "gkm-nav",
      title: "课程学习概况",
      border: false
    }, {
      left: withCtx(() => [...(_cache[6] || (_cache[6] = [
        createElementVNode("span", { class: "gkm-nav__tag" }, "单课复盘", -1)
      ]))]),
      right: withCtx(() => [
        createElementVNode("button", {
          type: "button",
          class: "gkm-navbtn",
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
          class: "gkm-navbtn",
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
      ? (openBlock(), createBlock(_component_van_notice_bar, {
          key: 0,
          class: "gkm-notice",
          color: "#9b2c2c",
          background: "#fdecec",
          "left-icon": "warning-o",
          scrollable: false,
          text: identity.error
        }, null, 8, ["text"]))
      : createCommentVNode("", true),
    (pageError.value)
      ? (openBlock(), createBlock(_component_van_notice_bar, {
          key: 1,
          class: "gkm-notice",
          color: "#9b2c2c",
          background: "#fdecec",
          "left-icon": "warning-o",
          scrollable: false,
          text: '数据加载失败：' + pageError.value
        }, null, 8, ["text"]))
      : createCommentVNode("", true),
    createElementVNode("div", {
      ref_key: "scrollRef",
      ref: scrollRef,
      class: "gkm-scroll"
    }, [
      createElementVNode("section", _hoisted_3, [
        createElementVNode("button", {
          type: "button",
          class: "gkm-course__pick",
          disabled: !identity.ready || !courses.value.length,
          "aria-label": "切换课程",
          onClick: openCoursePick
        }, [
          _cache[7] || (_cache[7] = createElementVNode("span", { class: "gkm-course__k" }, "当前课程", -1)),
          createElementVNode("b", _hoisted_5, toDisplayString(currentCourse.value ? currentCourse.value.course_name : '本人还没有学习记录'), 1),
          (currentCourse.value)
            ? (openBlock(), createElementBlock("span", _hoisted_6, [
                createElementVNode("i", {
                  class: normalizeClass(["gkm-dot", 'is-' + statusTone(currentCourse.value.course_status)])
                }, null, 2),
                createTextVNode(" " + toDisplayString(currentCourse.value.course_status || '未设置') + " · 章节 " + toDisplayString(num(currentCourse.value.chapter_count)) + " 章 · 平均进度 " + toDisplayString(num(currentCourse.value.avg_progress)) + "% ", 1)
              ]))
            : (openBlock(), createElementBlock("span", _hoisted_7, "先去「我的课程」开始学习，这里才有单课复盘")),
          createVNode(_component_van_icon, {
            class: "gkm-course__arrow",
            name: "arrow",
            size: "16"
          })
        ], 8, _hoisted_4),
        createElementVNode("div", _hoisted_8, [
          createElementVNode("button", {
            type: "button",
            class: "gkm-mini",
            disabled: !currentCourse.value,
            onClick: openCourseForm
          }, "查看课程", 8, _hoisted_9),
          createElementVNode("span", _hoisted_10, "数据截至 " + toDisplayString(stampText.value), 1)
        ])
      ]),
      createElementVNode("section", _hoisted_11, [
        (kpiLoading.value && !kpiReady.value)
          ? (openBlock(), createElementBlock("div", _hoisted_12, [
              (openBlock(), createElementBlock(Fragment, null, renderList(4, (n) => {
                return createElementVNode("i", {
                  key: 'ksi' + n
                })
              }), 64))
            ]))
          : (openBlock(), createElementBlock("div", _hoisted_13, [
              (openBlock(true), createElementBlock(Fragment, null, renderList(kpiTiles.value, (tile) => {
                return (openBlock(), createElementBlock("div", {
                  key: tile.key,
                  class: normalizeClass(["gkm-tile", 'gkm-tile--' + tile.key])
                }, [
                  createElementVNode("span", _hoisted_14, toDisplayString(tile.label), 1),
                  createElementVNode("b", _hoisted_15, [
                    createTextVNode(toDisplayString(tile.value), 1),
                    (tile.unit)
                      ? (openBlock(), createElementBlock("em", _hoisted_16, toDisplayString(tile.unit), 1))
                      : createCommentVNode("", true)
                  ]),
                  createElementVNode("span", _hoisted_17, toDisplayString(tile.foot), 1)
                ], 2))
              }), 128))
            ])),
        createElementVNode("button", {
          type: "button",
          class: normalizeClass(["gkm-fail", { 'is-on': locateMode.value, 'is-off': !canLocate.value }]),
          disabled: !canLocate.value,
          "aria-pressed": locateMode.value ? 'true' : 'false',
          "aria-label": "校验失败红块：点选定位章节行",
          onClick: toggleLocate
        }, [
          createElementVNode("span", _hoisted_19, [
            _cache[8] || (_cache[8] = createTextVNode(" 校验失败 ", -1)),
            (interruptedFlag.value)
              ? (openBlock(), createElementBlock("i", _hoisted_20, "已中断"))
              : createCommentVNode("", true)
          ]),
          createElementVNode("b", _hoisted_21, toDisplayString(failText.value), 1),
          createElementVNode("span", _hoisted_22, toDisplayString(failFoot.value), 1),
          createElementVNode("span", _hoisted_23, toDisplayString(locateMode.value ? '再点一次退出定位' : (canLocate.value ? '点此处按失败次数定位章节行' : '本课暂无校验失败章节')), 1)
        ], 10, _hoisted_18),
        (kpiError.value)
          ? (openBlock(), createElementBlock("p", _hoisted_24, [
              createElementVNode("span", null, "指标没取到：" + toDisplayString(kpiError.value), 1),
              createElementVNode("button", {
                type: "button",
                onClick: retryKpi
              }, "重试")
            ]))
          : createCommentVNode("", true)
      ]),
      createElementVNode("section", _hoisted_25, [
        createElementVNode("header", _hoisted_26, [
          _cache[9] || (_cache[9] = createElementVNode("h2", { class: "gkm-panel__title" }, "近 8 周学时节奏", -1)),
          createElementVNode("span", _hoisted_27, toDisplayString(abnormalWeeks.value ? abnormalWeeks.value + ' 周口径异常' : '有效学时 / 观看时长'), 1)
        ]),
        _cache[17] || (_cache[17] = createStaticVNode("<div class=\"gkm-legend\" data-v-2286f2da><span class=\"gkm-legend__i\" data-v-2286f2da><i class=\"gkm-legend__s gkm-legend__s--valid\" data-v-2286f2da></i>有效学时</span><span class=\"gkm-legend__i\" data-v-2286f2da><i class=\"gkm-legend__s gkm-legend__s--watch\" data-v-2286f2da></i>观看时长</span><span class=\"gkm-legend__i\" data-v-2286f2da><i class=\"gkm-legend__s gkm-legend__s--abn\" data-v-2286f2da></i>口径异常周</span></div>", 1)),
        (trendLoading.value && !trendReady.value)
          ? (openBlock(), createElementBlock("div", _hoisted_28, [
              (openBlock(), createElementBlock(Fragment, null, renderList(5, (n) => {
                return createElementVNode("i", {
                  key: 'tsi' + n,
                  style: normalizeStyle({ height: 26 + n * 16 + 'px' })
                }, null, 4)
              }), 64))
            ]))
          : (trendError.value)
            ? (openBlock(), createElementBlock("div", _hoisted_29, [
                createVNode(_component_van_icon, {
                  name: "warning-o",
                  size: "28",
                  color: "#C24B4B"
                }),
                _cache[11] || (_cache[11] = createElementVNode("p", { class: "gkm-state__t" }, "趋势数据没取到", -1)),
                createElementVNode("p", _hoisted_30, toDisplayString(trendError.value), 1),
                createVNode(_component_van_button, {
                  class: "gkm-state__btn",
                  round: "",
                  size: "small",
                  onClick: retryTrend
                }, {
                  default: withCtx(() => [...(_cache[10] || (_cache[10] = [
                    createTextVNode("重试", -1)
                  ]))]),
                  _: 1
                })
              ]))
            : (!trendHasData.value)
              ? (openBlock(), createElementBlock("div", _hoisted_31, [
                  createVNode(_component_van_icon, {
                    name: "clock-o",
                    size: "28",
                    color: "#B9C4D4"
                  }),
                  _cache[13] || (_cache[13] = createElementVNode("p", { class: "gkm-state__t" }, "近 8 周没有学习记录", -1)),
                  _cache[14] || (_cache[14] = createElementVNode("p", { class: "gkm-state__d" }, "先打开章节学习页听一段课件，这里就会出现周节奏", -1)),
                  createVNode(_component_van_button, {
                    class: "gkm-state__btn",
                    round: "",
                    size: "small",
                    type: "primary",
                    disabled: !currentCourse.value,
                    onClick: openLearnFirst
                  }, {
                    default: withCtx(() => [...(_cache[12] || (_cache[12] = [
                      createTextVNode("去学习", -1)
                    ]))]),
                    _: 1
                  }, 8, ["disabled"])
                ]))
              : (openBlock(), createElementBlock(Fragment, { key: 3 }, [
                  createElementVNode("div", _hoisted_32, [
                    (openBlock(), createElementBlock("svg", {
                      class: "gkm-chart__svg",
                      viewBox: `0 0 ${chart.value.width} ${chart.value.height}`,
                      role: "img",
                      "aria-label": "近 8 周有效学时与观看时长双折线"
                    }, [
                      _cache[15] || (_cache[15] = createElementVNode("defs", null, [
                        createElementVNode("linearGradient", {
                          id: "gkmAreaFill",
                          x1: "0",
                          y1: "0",
                          x2: "0",
                          y2: "1"
                        }, [
                          createElementVNode("stop", {
                            offset: "0%",
                            "stop-color": "#7FB6E8",
                            "stop-opacity": "0.5"
                          }),
                          createElementVNode("stop", {
                            offset: "100%",
                            "stop-color": "#7FB6E8",
                            "stop-opacity": "0.02"
                          })
                        ])
                      ], -1)),
                      createElementVNode("g", _hoisted_34, [
                        (openBlock(true), createElementBlock(Fragment, null, renderList(chart.value.grid, (line) => {
                          return (openBlock(), createElementBlock(Fragment, {
                            key: 'gg' + line.y
                          }, [
                            createElementVNode("line", {
                              x1: chart.value.padL,
                              x2: chart.value.width - chart.value.padR,
                              y1: line.y,
                              y2: line.y
                            }, null, 8, _hoisted_35),
                            createElementVNode("text", {
                              x: chart.value.padL - 8,
                              y: line.y + 3,
                              "text-anchor": "end"
                            }, toDisplayString(line.label), 9, _hoisted_36)
                          ], 64))
                        }), 128))
                      ]),
                      (chart.value.area)
                        ? (openBlock(), createElementBlock("path", {
                            key: 0,
                            class: "gkm-chart__area",
                            d: chart.value.area
                          }, null, 8, _hoisted_37))
                        : createCommentVNode("", true),
                      createElementVNode("polyline", {
                        class: "gkm-line gkm-line--valid",
                        points: chart.value.validLine
                      }, null, 8, _hoisted_38),
                      createElementVNode("polyline", {
                        class: "gkm-line gkm-line--watch",
                        points: chart.value.watchLine
                      }, null, 8, _hoisted_39),
                      (openBlock(true), createElementBlock(Fragment, null, renderList(chart.value.points, (point) => {
                        return (openBlock(), createElementBlock("g", {
                          key: point.key
                        }, [
                          createElementVNode("circle", {
                            class: "gkm-dot--watch",
                            cx: point.x,
                            cy: point.yw,
                            r: "4"
                          }, null, 8, _hoisted_40),
                          createElementVNode("circle", {
                            class: normalizeClass(["gkm-dot--valid", { 'is-abnormal': point.abnormal, 'is-tip': tip.value && tip.value.key === point.key }]),
                            cx: point.x,
                            cy: point.yv,
                            r: "6"
                          }, null, 10, _hoisted_41),
                          createElementVNode("circle", {
                            class: "gkm-dot-hit",
                            cx: point.x,
                            cy: point.yv,
                            r: "26",
                            fill: "transparent",
                            role: "button",
                            tabindex: "0",
                            "aria-label": `${point.label} 起当周有效学时 ${point.valid} 小时`,
                            onClick: $event => (tapTip(point)),
                            onKeydown: withKeys(withModifiers($event => (tapTip(point)), ["prevent"]), ["enter"])
                          }, null, 40, _hoisted_42),
                          createElementVNode("text", {
                            class: "gkm-axis",
                            x: point.x,
                            y: chart.value.height - 8,
                            "text-anchor": "middle"
                          }, toDisplayString(point.label), 9, _hoisted_43)
                        ]))
                      }), 128))
                    ], 8, _hoisted_33)),
                    (tip.value)
                      ? (openBlock(), createElementBlock("div", _hoisted_44, [
                          createElementVNode("b", _hoisted_45, toDisplayString(tip.value.label) + " 起当周", 1),
                          createElementVNode("span", _hoisted_46, "有效学时 " + toDisplayString(tip.value.valid) + " h", 1),
                          createElementVNode("span", _hoisted_47, "观看时长 " + toDisplayString(tip.value.watch) + " h", 1),
                          createElementVNode("span", _hoisted_48, "学习记录 " + toDisplayString(tip.value.count) + " 条", 1),
                          (tip.value.abnormal)
                            ? (openBlock(), createElementBlock("em", _hoisted_49, "口径异常：有效学时大于观看时长"))
                            : createCommentVNode("", true)
                        ]))
                      : createCommentVNode("", true)
                  ]),
                  _cache[16] || (_cache[16] = createElementVNode("p", { class: "gkm-panel__hint" }, "点折线上的圆点看该周明细，再点一次收起", -1))
                ], 64))
      ]),
      createElementVNode("section", _hoisted_50, [
        createElementVNode("header", _hoisted_51, [
          _cache[18] || (_cache[18] = createElementVNode("h2", { class: "gkm-panel__title" }, "必修 / 选修结构", -1)),
          (studyType.value)
            ? (openBlock(), createElementBlock("button", {
                key: 0,
                type: "button",
                class: "gkm-chip",
                onClick: clearStructure
              }, "已筛：" + toDisplayString(studyType.value) + " ×", 1))
            : createCommentVNode("", true)
        ]),
        _cache[26] || (_cache[26] = createElementVNode("p", { class: "gkm-panel__hint" }, "点环块或结构行按结构下钻，趋势与章节明细同步过滤", -1)),
        (structLoading.value && !structReady.value)
          ? (openBlock(), createElementBlock("div", _hoisted_52))
          : (structError.value)
            ? (openBlock(), createElementBlock("div", _hoisted_53, [
                createVNode(_component_van_icon, {
                  name: "warning-o",
                  size: "28",
                  color: "#C24B4B"
                }),
                _cache[20] || (_cache[20] = createElementVNode("p", { class: "gkm-state__t" }, "结构数据没取到", -1)),
                createElementVNode("p", _hoisted_54, toDisplayString(structError.value), 1),
                createVNode(_component_van_button, {
                  class: "gkm-state__btn",
                  round: "",
                  size: "small",
                  onClick: retryStructure
                }, {
                  default: withCtx(() => [...(_cache[19] || (_cache[19] = [
                    createTextVNode("重试", -1)
                  ]))]),
                  _: 1
                })
              ]))
            : (!structTotal.value)
              ? (openBlock(), createElementBlock("div", _hoisted_55, [
                  createVNode(_component_van_icon, {
                    name: "close",
                    size: "28",
                    color: "#B9C4D4"
                  }),
                  _cache[22] || (_cache[22] = createElementVNode("p", { class: "gkm-state__t" }, "该课程还没有可分析的章节", -1)),
                  _cache[23] || (_cache[23] = createElementVNode("p", { class: "gkm-state__d" }, "章节与必修选修属性来自课程资源管理，未挂章节时无法算结构", -1)),
                  createVNode(_component_van_button, {
                    class: "gkm-state__btn",
                    round: "",
                    size: "small",
                    onClick: reloadAll
                  }, {
                    default: withCtx(() => [...(_cache[21] || (_cache[21] = [
                      createTextVNode("刷新", -1)
                    ]))]),
                    _: 1
                  })
                ]))
              : (openBlock(), createElementBlock(Fragment, { key: 3 }, [
                  createElementVNode("div", _hoisted_56, [
                    (openBlock(), createElementBlock("svg", _hoisted_57, [
                      _cache[24] || (_cache[24] = createElementVNode("circle", {
                        class: "gkm-donut__track",
                        cx: "80",
                        cy: "80",
                        r: "56"
                      }, null, -1)),
                      (openBlock(true), createElementBlock(Fragment, null, renderList(donut.value.segments, (seg) => {
                        return (openBlock(), createElementBlock("circle", {
                          key: seg.key,
                          class: normalizeClass(["gkm-donut__seg", { 'is-on': studyType.value === seg.key, 'is-dim': !!studyType.value && studyType.value !== seg.key }]),
                          cx: "80",
                          cy: "80",
                          r: "56",
                          stroke: seg.color,
                          "stroke-dasharray": seg.dash,
                          "stroke-dashoffset": seg.offset,
                          role: "button",
                          tabindex: "0",
                          "aria-label": `${seg.label}：${seg.chapter_count} 章，${seg.chapter_hours} 学时`,
                          onClick: $event => (toggleStructure(seg.key)),
                          onKeydown: withKeys(withModifiers($event => (toggleStructure(seg.key)), ["prevent"]), ["enter"])
                        }, null, 42, _hoisted_58))
                      }), 128))
                    ])),
                    createElementVNode("div", _hoisted_59, [
                      createElementVNode("b", null, toDisplayString(hoursText(donut.value.totalHours)), 1),
                      _cache[25] || (_cache[25] = createElementVNode("span", null, "章节学时合计", -1)),
                      createElementVNode("span", null, "已完成 " + toDisplayString(structFinished.value) + " / " + toDisplayString(structChapters.value), 1)
                    ])
                  ]),
                  createElementVNode("ul", _hoisted_60, [
                    (openBlock(true), createElementBlock(Fragment, null, renderList(structRows.value, (row) => {
                      return (openBlock(), createElementBlock("li", {
                        key: row.key
                      }, [
                        createElementVNode("button", {
                          type: "button",
                          class: normalizeClass(["gkm-srow", { 'is-on': studyType.value === row.key }]),
                          disabled: !row.chapter_count,
                          onClick: $event => (toggleStructure(row.key))
                        }, [
                          createElementVNode("i", {
                            class: "gkm-srow__dot",
                            style: normalizeStyle({ background: row.color })
                          }, null, 4),
                          createElementVNode("span", _hoisted_62, toDisplayString(row.label), 1),
                          createElementVNode("span", _hoisted_63, toDisplayString(row.chapter_count) + " 章 · " + toDisplayString(hoursText(row.chapter_hours)) + " 学时", 1),
                          createElementVNode("span", _hoisted_64, "已完成 " + toDisplayString(row.finished_chapter) + " · 有效 " + toDisplayString(hoursText(row.valid_hours)) + " h", 1)
                        ], 10, _hoisted_61)
                      ]))
                    }), 128)),
                    createElementVNode("li", null, [
                      createElementVNode("button", {
                        type: "button",
                        class: "gkm-srow gkm-srow--all",
                        disabled: !studyType.value,
                        onClick: clearStructure
                      }, " 全部 · 不按结构过滤 ", 8, _hoisted_65)
                    ])
                  ])
                ], 64))
      ]),
      createElementVNode("section", {
        ref_key: "detailAnchor",
        ref: detailAnchor,
        class: "gkm-panel gkm-detail"
      }, [
        createElementVNode("header", _hoisted_66, [
          _cache[27] || (_cache[27] = createElementVNode("h2", { class: "gkm-panel__title" }, "章节明细", -1)),
          (locateMode.value)
            ? (openBlock(), createElementBlock("button", {
                key: 0,
                type: "button",
                class: "gkm-chip gkm-chip--danger",
                onClick: toggleLocate
              }, "已定位：校验失败 ×"))
            : createCommentVNode("", true)
        ]),
        createElementVNode("p", _hoisted_67, toDisplayString(locateMode.value ? '按失败次数降序，首行已高亮' : '默认未完成优先，点失败次数看该章校验'), 1),
        (chaptersLoading.value && !chaptersReady.value)
          ? (openBlock(), createElementBlock("div", _hoisted_68, [
              (openBlock(), createElementBlock(Fragment, null, renderList(3, (n) => {
                return createElementVNode("i", {
                  key: 'csi' + n
                })
              }), 64))
            ]))
          : (chaptersError.value)
            ? (openBlock(), createElementBlock("div", _hoisted_69, [
                createVNode(_component_van_icon, {
                  name: "warning-o",
                  size: "28",
                  color: "#C24B4B"
                }),
                _cache[29] || (_cache[29] = createElementVNode("p", { class: "gkm-state__t" }, "章节明细没取到", -1)),
                createElementVNode("p", _hoisted_70, toDisplayString(chaptersError.value), 1),
                createVNode(_component_van_button, {
                  class: "gkm-state__btn",
                  round: "",
                  size: "small",
                  onClick: retryChapters
                }, {
                  default: withCtx(() => [...(_cache[28] || (_cache[28] = [
                    createTextVNode("重试", -1)
                  ]))]),
                  _: 1
                })
              ]))
            : (!chapterTotal.value)
              ? (openBlock(), createElementBlock("div", _hoisted_71, [
                  createVNode(_component_van_icon, {
                    name: "notes-o",
                    size: "28",
                    color: "#B9C4D4"
                  }),
                  _cache[31] || (_cache[31] = createElementVNode("p", { class: "gkm-state__t" }, "该课程还没有章节", -1)),
                  _cache[32] || (_cache[32] = createElementVNode("p", { class: "gkm-state__d" }, "章节由课程资源管理维护，挂章后这里逐条列出进度与校验", -1)),
                  createVNode(_component_van_button, {
                    class: "gkm-state__btn",
                    round: "",
                    size: "small",
                    onClick: clearStructure
                  }, {
                    default: withCtx(() => [...(_cache[30] || (_cache[30] = [
                      createTextVNode("清除结构筛选", -1)
                    ]))]),
                    _: 1
                  })
                ]))
              : (openBlock(), createElementBlock(Fragment, { key: 3 }, [
                  createElementVNode("ul", _hoisted_72, [
                    (openBlock(true), createElementBlock(Fragment, null, renderList(pagedChapters.value, (row) => {
                      return (openBlock(), createElementBlock("li", {
                        key: row.chapter_id,
                        class: normalizeClass(["gkm-ch", {
                'is-located': String(row.chapter_id) === locatedId.value,
                'is-done': String(row.finish_flag) === '1',
                'is-failed': num(row.fail_count) > 0
              }])
                      }, [
                        createElementVNode("button", {
                          type: "button",
                          class: "gkm-ch__title",
                          onClick: $event => (openChapterForm(row))
                        }, [
                          createElementVNode("span", _hoisted_74, toDisplayString(num(row.sort_no)), 1),
                          createElementVNode("span", _hoisted_75, toDisplayString(row.chapter_name || '待挂章节'), 1),
                          createElementVNode("span", {
                            class: normalizeClass(["gkm-tag", row.study_type === '必修' ? 'gkm-tag--info' : 'gkm-tag--ok'])
                          }, toDisplayString(row.study_type || '未分类'), 3)
                        ], 8, _hoisted_73),
                        createElementVNode("div", _hoisted_76, [
                          createElementVNode("span", _hoisted_77, [
                            _cache[33] || (_cache[33] = createElementVNode("i", null, "学时", -1)),
                            createTextVNode(toDisplayString(hoursText(row.chapter_hours)) + " h", 1)
                          ]),
                          createElementVNode("span", _hoisted_78, [
                            _cache[34] || (_cache[34] = createElementVNode("i", null, "最近学习", -1)),
                            createTextVNode(toDisplayString(fmtTime(row.last_time)), 1)
                          ]),
                          createElementVNode("span", _hoisted_79, [
                            _cache[35] || (_cache[35] = createElementVNode("i", null, "计学时", -1)),
                            createTextVNode(toDisplayString(String(row.count_hours_flag) === '1' ? '计入' : '不计学时'), 1)
                          ])
                        ]),
                        createElementVNode("div", _hoisted_80, [
                          createElementVNode("div", _hoisted_81, [
                            createElementVNode("i", {
                              style: normalizeStyle({ width: pctOf(row.study_progress) + '%' })
                            }, null, 4)
                          ]),
                          createElementVNode("b", null, toDisplayString(pctOf(row.study_progress)) + "%", 1),
                          createElementVNode("span", {
                            class: normalizeClass(["gkm-tag", String(row.finish_flag) === '1' ? 'gkm-tag--ok' : 'gkm-tag--todo'])
                          }, toDisplayString(String(row.finish_flag) === '1' ? '已完成' : '未完成'), 3)
                        ]),
                        createElementVNode("div", _hoisted_82, [
                          createElementVNode("button", {
                            type: "button",
                            class: "gkm-ch__failbtn",
                            disabled: !num(row.last_check_id),
                            onClick: $event => (openCheckForm(row))
                          }, " 校验失败 " + toDisplayString(num(row.fail_count)) + " / " + toDisplayString(num(row.check_total)), 9, _hoisted_83),
                          createElementVNode("span", _hoisted_84, "超时 " + toDisplayString(num(row.timeout_seconds) ? num(row.timeout_seconds) + ' 秒' : '—'), 1),
                          createVNode(_component_van_button, {
                            class: "gkm-go",
                            round: "",
                            size: "small",
                            type: "primary",
                            onClick: $event => (openLearn(row))
                          }, {
                            default: withCtx(() => [...(_cache[36] || (_cache[36] = [
                              createTextVNode("去学习", -1)
                            ]))]),
                            _: 1
                          }, 8, ["onClick"])
                        ])
                      ], 2))
                    }), 128))
                  ]),
                  createElementVNode("div", _hoisted_85, [
                    createElementVNode("span", _hoisted_86, toDisplayString(locateMode.value ? '失败次数已降序' : '未完成优先') + " · 共 " + toDisplayString(chapterTotal.value) + " 条 · 每页 " + toDisplayString(PER_PAGE) + " 条", 1),
                    createVNode(_component_van_pagination, {
                      modelValue: page.value,
                      "onUpdate:modelValue": _cache[0] || (_cache[0] = $event => ((page).value = $event)),
                      "total-items": chapterTotal.value,
                      "items-per-page": PER_PAGE,
                      "show-page-size": 3,
                      "force-ellipses": "",
                      onChange: onPageChange
                    }, null, 8, ["modelValue", "total-items"])
                  ])
                ], 64))
      ], 512),
      _cache[37] || (_cache[37] = createElementVNode("p", { class: "gkm-foot" }, " 口径：有效学时取学习记录的 valid_hours；应学学时取章节课时合计；校验失败＝本人该课校验中「已失败 + 已超时」条数。 本页全程只读，学时与进度回写发生在章节学习页。 ", -1))
    ], 512),
    createVNode(_component_van_popup, {
      show: coursePick.show,
      "onUpdate:show": _cache[3] || (_cache[3] = $event => ((coursePick.show) = $event)),
      class: "gkm-pick",
      position: "bottom",
      round: "",
      closeable: "",
      style: { height: '82%' },
      "safe-area-inset-bottom": true
    }, {
      default: withCtx(() => [
        createElementVNode("div", _hoisted_87, [
          _cache[38] || (_cache[38] = createElementVNode("h2", null, "选择课程", -1)),
          createElementVNode("p", null, "共 " + toDisplayString(courses.value.length) + " 门本人课程，按最近学习倒序", 1)
        ]),
        createElementVNode("div", _hoisted_88, [
          createVNode(_component_van_search, {
            modelValue: coursePick.keyword,
            "onUpdate:modelValue": _cache[1] || (_cache[1] = $event => ((coursePick.keyword) = $event)),
            shape: "round",
            placeholder: "搜课程名 / 状态",
            clearable: true
          }, null, 8, ["modelValue"])
        ]),
        createElementVNode("div", _hoisted_89, [
          (openBlock(true), createElementBlock(Fragment, null, renderList(filteredCourses.value, (c) => {
            return (openBlock(), createElementBlock("button", {
              key: c.course_id,
              type: "button",
              class: normalizeClass(["gkm-prow", { 'is-on': String(c.course_id) === String(courseId.value) }]),
              onClick: $event => (chooseCourse(c))
            }, [
              createElementVNode("span", _hoisted_91, toDisplayString(c.course_name), 1),
              createElementVNode("span", _hoisted_92, toDisplayString(c.course_status || '未设置') + " · " + toDisplayString(num(c.chapter_count)) + " 章 · 进度 " + toDisplayString(num(c.avg_progress)) + "%", 1),
              createElementVNode("span", _hoisted_93, "最近学习 " + toDisplayString(fmtTime(c.last_time)), 1)
            ], 10, _hoisted_90))
          }), 128)),
          (!filteredCourses.value.length)
            ? (openBlock(), createElementBlock("p", _hoisted_94, "没有匹配的课程，换个关键词或清空检索"))
            : createCommentVNode("", true)
        ]),
        createElementVNode("div", _hoisted_95, [
          createVNode(_component_van_button, {
            round: "",
            block: "",
            onClick: _cache[2] || (_cache[2] = $event => (coursePick.show = false))
          }, {
            default: withCtx(() => [...(_cache[39] || (_cache[39] = [
              createTextVNode("关闭", -1)
            ]))]),
            _: 1
          })
        ])
      ]),
      _: 1
    }, 8, ["show"]),
    createVNode(_component_van_popup, {
      show: sheet.show,
      "onUpdate:show": _cache[4] || (_cache[4] = $event => ((sheet.show) = $event)),
      class: "gkm-sheet",
      position: "bottom",
      round: "",
      closeable: "",
      style: normalizeStyle({ height: sheetHeight.value }),
      "safe-area-inset-bottom": true
    }, {
      default: withCtx(() => [
        createElementVNode("div", _hoisted_96, [
          createElementVNode("h2", null, toDisplayString(sheet.title), 1),
          createElementVNode("p", null, toDisplayString(sheet.sub), 1)
        ]),
        createElementVNode("div", _hoisted_97, [
          (sheet.kind === 'learn')
            ? (openBlock(), createElementBlock("div", _hoisted_98, [
                createElementVNode("p", _hoisted_99, [
                  _cache[40] || (_cache[40] = createElementVNode("span", null, "课程", -1)),
                  createElementVNode("b", null, toDisplayString(currentCourse.value ? currentCourse.value.course_name : '—'), 1)
                ]),
                createElementVNode("p", _hoisted_100, [
                  _cache[41] || (_cache[41] = createElementVNode("span", null, "章节", -1)),
                  createElementVNode("b", null, toDisplayString(sheet.row ? (sheet.row.chapter_name || '待挂章节') : '—'), 1)
                ]),
                createElementVNode("p", _hoisted_101, [
                  _cache[42] || (_cache[42] = createElementVNode("span", null, "记录编号", -1)),
                  createElementVNode("b", null, toDisplayString(sheet.row ? (sheet.row.record_id || '—') : '—'), 1)
                ]),
                createElementVNode("p", _hoisted_102, [
                  _cache[43] || (_cache[43] = createElementVNode("span", null, "目标页", -1)),
                  createElementVNode("b", _hoisted_103, toDisplayString(sheet.target), 1)
                ])
              ]))
            : createCommentVNode("", true),
          (sheet.probing)
            ? (openBlock(), createElementBlock("div", _hoisted_104, "正在核对手机版目标页是否已发布…"))
            : (openBlock(), createElementBlock(Fragment, { key: 2 }, [
                (sheet.ready)
                  ? (openBlock(), createElementBlock("div", _hoisted_105, [
                      _cache[44] || (_cache[44] = createElementVNode("p", { class: "gkm-note" }, "目标页已在浮层内打开，关闭后回到本页；保存成功会按库重取本页数据，不跳页、不新窗口。", -1)),
                      (sheet.show)
                        ? (openBlock(), createBlock(_component_dynamic_renderer, {
                            key: 0,
                            path: sheet.formPath,
                            mode: sheet.formMode,
                            id: sheet.formId,
                            onSuccess: afterFormSaved
                          }, null, 8, ["path", "mode", "id"]))
                        : createCommentVNode("", true)
                    ]))
                  : (openBlock(), createElementBlock(Fragment, { key: 1 }, [
                      createVNode(_component_van_cell_group, {
                        class: "gkm-cells",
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
                      createElementVNode("p", _hoisted_106, toDisplayString(sheet.fallback), 1),
                      (sheet.kind === 'learn')
                        ? (openBlock(), createElementBlock("div", _hoisted_107, [
                            createVNode(_component_van_button, {
                              round: "",
                              size: "small",
                              onClick: afterLearn
                            }, {
                              default: withCtx(() => [...(_cache[45] || (_cache[45] = [
                                createTextVNode("刷新本页数据", -1)
                              ]))]),
                              _: 1
                            })
                          ]))
                        : createCommentVNode("", true)
                    ], 64))
              ], 64))
        ])
      ]),
      _: 1
    }, 8, ["show", "style"]),
    createVNode(_component_van_toast, {
      show: toast.show,
      "onUpdate:show": _cache[5] || (_cache[5] = $event => ((toast.show) = $event)),
      message: toast.text
    }, null, 8, ["show", "message"])
  ]))
}
}

};
const Page = /*#__PURE__*/_export_sfc(_sfc_main, [['__scopeId',"data-v-2286f2da"]]);

export { Page, Page as default };
