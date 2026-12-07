const { computed, ref, reactive, onMounted, resolveComponent, resolveDirective, openBlock, createElementBlock, createElementVNode, toDisplayString, createVNode, unref, withCtx, createTextVNode, createBlock, createCommentVNode, normalizeClass, Fragment, renderList, normalizeStyle, createStaticVNode, withDirectives, withModifiers  } = window.__HC_VUE__ || {};
const { useRoute  } = window.__HC_VUE_ROUTER__ || {};

const _export_sfc = (sfc, props) => {
  const target = sfc.__vccOpts || sfc;
  for (const [key, val] of props) {
    target[key] = val;
  }
  return target;
};

const _hoisted_1 = {
  class: "pj-page",
  "data-page-archetype": "A6"
};
const _hoisted_2 = { class: "pj-head" };
const _hoisted_3 = { class: "pj-head__ops" };
const _hoisted_4 = { class: "pj-head__fresh" };
const _hoisted_5 = { class: "pj-error__text" };
const _hoisted_6 = { class: "pj-kpis" };
const _hoisted_7 = { class: "pj-kpi pj-kpi--cur" };
const _hoisted_8 = { class: "pj-kpi__value" };
const _hoisted_9 = { class: "pj-kpi__foot" };
const _hoisted_10 = { class: "pj-kpi pj-kpi--prev" };
const _hoisted_11 = { class: "pj-kpi__value" };
const _hoisted_12 = { class: "pj-kpi__foot" };
const _hoisted_13 = { class: "pj-kpi__foot" };
const _hoisted_14 = { class: "pj-kpi pj-kpi--cnt" };
const _hoisted_15 = { class: "pj-kpi__value" };
const _hoisted_16 = { class: "pj-kpi__foot" };
const _hoisted_17 = { class: "pj-compare" };
const _hoisted_18 = ["onClick"];
const _hoisted_19 = { class: "pj-pane__head" };
const _hoisted_20 = { class: "pj-pane__win" };
const _hoisted_21 = { class: "pj-pane__avg" };
const _hoisted_22 = { class: "pj-pane__delta" };
const _hoisted_23 = { class: "pj-pane__dist" };
const _hoisted_24 = { class: "pj-pane__lvl" };
const _hoisted_25 = { class: "pj-pane__bar" };
const _hoisted_26 = { class: "pj-pane__hint" };
const _hoisted_27 = { class: "pj-bars" };
const _hoisted_28 = {
  class: "pj-bars__svg",
  viewBox: "0 0 640 200",
  role: "img",
  "aria-label": "评分档位两期条数双柱"
};
const _hoisted_29 = ["y1", "x2", "y2"];
const _hoisted_30 = ["x", "y", "width", "height"];
const _hoisted_31 = ["x", "y"];
const _hoisted_32 = ["y"];
const _hoisted_33 = ["y"];
const _hoisted_34 = {
  key: 0,
  class: "pj-bars__empty"
};
const _hoisted_35 = { class: "pj-workbar" };
const _hoisted_36 = { class: "pj-workbar__slider" };
const _hoisted_37 = { class: "pj-workbar__value" };
const _hoisted_38 = { class: "pj-workbar__switch" };
const _hoisted_39 = {
  key: 0,
  class: "pj-workbar__tag-filter"
};
const _hoisted_40 = { class: "pj-main" };
const _hoisted_41 = { class: "pj-table-wrap" };
const _hoisted_42 = { class: "pj-table-head" };
const _hoisted_43 = { class: "pj-table-head__hint" };
const _hoisted_44 = { class: "pj-texts" };
const _hoisted_45 = {
  key: 0,
  class: "pj-skeleton"
};
const _hoisted_46 = {
  key: 1,
  class: "pj-texts__empty"
};
const _hoisted_47 = {
  key: 2,
  class: "pj-texts__list"
};
const _hoisted_48 = { class: "pj-texts__meta" };
const _hoisted_49 = { class: "pj-score" };
const _hoisted_50 = { class: "pj-tag" };
const _hoisted_51 = { class: "pj-texts__anon" };
const _hoisted_52 = { class: "pj-texts__time" };
const _hoisted_53 = { class: "pj-texts__content" };
const _hoisted_54 = { class: "pj-course" };
const _hoisted_55 = ["onClick"];
const _hoisted_56 = { class: "pj-course__code" };
const _hoisted_57 = { class: "pj-num" };
const _hoisted_58 = { class: "pj-num__cnt" };
const _hoisted_59 = { class: "pj-num pj-num--prev" };
const _hoisted_60 = { class: "pj-num__cnt" };
const _hoisted_61 = {
  key: 0,
  class: "pj-diff pj-diff--single"
};
const _hoisted_62 = {
  key: 0,
  class: "pj-tag pj-tag--mark"
};
const _hoisted_63 = {
  key: 1,
  class: "pj-tag pj-tag--none"
};
const _hoisted_64 = { class: "pj-empty" };
const _hoisted_65 = { class: "pj-empty__title" };
const _hoisted_66 = { class: "pj-empty__hint" };
const _hoisted_67 = { class: "pj-empty__ops" };
const _hoisted_68 = { class: "pj-pager" };
const _hoisted_69 = { class: "pj-tags" };
const _hoisted_70 = { class: "pj-tags__head" };
const _hoisted_71 = { class: "pj-tags__scope" };
const _hoisted_72 = {
  key: 0,
  class: "pj-skeleton"
};
const _hoisted_73 = {
  key: 1,
  class: "pj-tags__empty"
};
const _hoisted_74 = {
  key: 2,
  class: "pj-tags__list"
};
const _hoisted_75 = ["onClick"];
const _hoisted_76 = { class: "pj-tags__name" };
const _hoisted_77 = { class: "pj-tags__bar" };
const _hoisted_78 = { class: "pj-tags__cnt" };
const _hoisted_79 = { class: "pj-tags__foot" };
const _hoisted_80 = { class: "pj-foot" };
const PAGE_SIZE = 10;
const COURSE_TABLE = 'lc_kecheng_aqsctrain';
const URL_PERIOD = '/api/lc/data-service/ds_kc_pj_period';
const URL_DIST = '/api/lc/data-service/ds_kc_pj_dist';
const URL_DIFF = '/api/lc/data-service/ds_kc_pj_diff';
const URL_TAGS = '/api/lc/data-service/ds_kc_pj_tags';
const URL_TEXTS = '/api/lc/data-service/ds_kc_pj_texts';
const URL_MARK = '/api/lc/data-service/ds_kc_pj_mark';


const _sfc_main = {
  __name: 'Page',
  setup(__props) {

const ElMessage = new Proxy(function(){}, { apply(_t,_this,args){ const fn=(window.ElementPlus||{})["ElMessage"]; if(typeof fn==='function') return fn(...args); console.error('[lowcode] window.ElementPlus.ElMessage 未注入'); }, get(_t,prop){ const api=(window.ElementPlus||{})["ElMessage"]; const v=api&&api[prop]; return typeof v==='function'?v.bind(api):v; } });
const ElMessageBox = new Proxy(function(){}, { apply(_t,_this,args){ const fn=(window.ElementPlus||{})["ElMessageBox"]; if(typeof fn==='function') return fn(...args); console.error('[lowcode] window.ElementPlus.ElMessageBox 未注入'); }, get(_t,prop){ const api=(window.ElementPlus||{})["ElMessageBox"]; const v=api&&api[prop]; return typeof v==='function'?v.bind(api):v; } });
const { Refresh, Aim, Document  } = window.ElementPlusIconsVue || {};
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


const chart = { x0: 48, y0: 16, w: 556, h: 136 };
const pageSize = PAGE_SIZE;

const route = useRoute();
const appKey = computed(() => {
  const hit = (route.path || '').match(/\/app\/([^/]+)\//);
  if (hit) return hit[1]
  return window.__HC_APP_ID__ || ''
});

const loading = ref(false);
const diffLoading = ref(false);
const errorMsg = ref('');
const seq = ref(0);

const period = reactive({
  anchorDate: '',
  curCnt: 0,
  curAvg: null,
  prevCnt: 0,
  prevAvg: null,
  committedCnt: 0,
  hiddenCnt: 0,
  courseCnt: 0,
  evalCourseCnt: 0,
  bothCnt: 0
});

const dist = ref([]);
const diffRows = ref([]);
const diffTotal = ref(0);
const page = ref(1);
const threshold = ref(0);
const minSample = ref(false);
const sortBy = ref('');
const tagFilter = ref('');
const selectedId = ref('');
const locatedId = ref('');

const tags = reactive({ loading: false, rows: [], site: [] });
const texts = reactive({ loading: false, rows: [] });
const form = reactive({ visible: false, title: '课程信息', mode: 'view', id: null, path: '' });

let thresholdTimer = null;

function num(value) {
  const n = Number(value);
  return Number.isFinite(n) ? n : 0
}

function avgText(value) {
  if (value === null || value === undefined || value === '') return '—'
  const n = Number(value);
  return Number.isFinite(n) ? n.toFixed(2) : '—'
}

function signed(value) {
  if (value > 0) return '+' + value.toFixed(2)
  return value.toFixed(2)
}

function fmt(value) {
  if (!value) return '—'
  return String(value).replace('T', ' ').slice(0, 16)
}

function dayShift(base, days) {
  if (!base) return '—'
  const parts = String(base).slice(0, 10).split('-');
  if (parts.length !== 3) return '—'
  const dt = new Date(Date.UTC(Number(parts[0]), Number(parts[1]) - 1, Number(parts[2])));
  dt.setUTCDate(dt.getUTCDate() + days);
  return dt.toISOString().slice(0, 10)
}

function shortDate(value) {
  if (!value || value === '—') return '—'
  return value.slice(5).replace('-', '/')
}

const curWindow = computed(() => {
  if (!period.anchorDate) return '—'
  return shortDate(dayShift(period.anchorDate, -29)) + '～' + shortDate(period.anchorDate)
});

const prevWindow = computed(() => {
  if (!period.anchorDate) return '—'
  return shortDate(dayShift(period.anchorDate, -59)) + '～' + shortDate(dayShift(period.anchorDate, -30))
});

const freshText = computed(() => (period.anchorDate ? '数据截至 ' + period.anchorDate : '数据截至 —'));

const diffValue = computed(() => {
  if (period.curAvg === null || period.prevAvg === null) return null
  return Number(period.prevAvg) - Number(period.curAvg)
});

const diffText = computed(() => {
  if (diffValue.value === null) return '—'
  if (Math.abs(diffValue.value) < 0.005) return '0.00'
  return signed(Number(diffValue.value.toFixed(2)))
});

const diffTone = computed(() => {
  if (diffValue.value === null) return 'muted'
  if (diffValue.value > 0.005) return 'warn'
  if (diffValue.value < -5e-3) return 'ok'
  return 'muted'
});

function diffToneOf(value) {
  if (value > 0.005) return 'warn'
  if (value < -5e-3) return 'ok'
  return 'muted'
}

const pctText = computed(() => {
  if (period.curAvg === null || period.prevAvg === null) return '—'
  const prev = Number(period.prevAvg);
  if (!prev) return '—'
  const pct = ((Number(period.curAvg) - prev) / prev) * 100;
  return (pct > 0 ? '+' : '') + pct.toFixed(1) + '%'
});

const singleCnt = computed(() => Math.max(0, num(period.evalCourseCnt) - num(period.bothCnt)));
const filteredCnt = computed(() => Math.max(0, num(period.evalCourseCnt) - num(diffTotal)));

const panes = computed(() => [
  {
    key: 'cur',
    label: '本期',
    window: curWindow.value,
    avgText: avgText(period.curAvg),
    cnt: num(period.curCnt),
    otherLabel: '上期',
    deltaText: diffValue.value === null ? '—' : signed(Number(-diffValue.value.toFixed(2)))
  },
  {
    key: 'prev',
    label: '上期',
    window: prevWindow.value,
    avgText: avgText(period.prevAvg),
    cnt: num(period.prevCnt),
    otherLabel: '本期',
    deltaText: diffValue.value === null ? '—' : signed(Number(diffValue.value.toFixed(2)))
  }
]);

const axisMax = computed(() => {
  const values = dist.value.map((row) => Math.max(num(row.curCnt), num(row.prevCnt)));
  return Math.max(1, ...values)
});

const barGeom = computed(() => {
  const rows = dist.value;
  if (!rows.length) return []
  const max = axisMax.value;
  const group = chart.w / rows.length;
  const barW = Math.min(30, Math.max(12, group * 0.3));
  const gap = 6;
  const out = [];
  rows.forEach((row, index) => {
    const center = chart.x0 + group * index + group / 2
    ;[
      { series: 'cur', value: num(row.curCnt), label: '本期' },
      { series: 'prev', value: num(row.prevCnt), label: '上期' }
    ].forEach((item, k) => {
      const h = Math.round((item.value / max) * chart.h);
      out.push({
        key: row.scoreLevel + '-' + item.series,
        series: item.series,
        x: center - barW - gap / 2 + k * (barW + gap),
        y: chart.y0 + chart.h - h,
        w: barW,
        h: h,
        tip: row.scoreLevel + ' 分 · ' + item.label + ' ' + item.value + ' 条'
      });
    });
  });
  return out
});

function barWidth(value) {
  const max = axisMax.value;
  return Math.round((num(value) / max) * 100) + '%'
}

function aggregateTags(rows) {
  const bucket = new Map();
  rows.forEach((row) => {
    const text = String(row.tagText || '').trim();
    if (!text) return
    text.split(/[,，、]/).forEach((piece) => {
      const name = piece.trim();
      if (!name) return
      const current = bucket.get(name) || { tagText: name, tagCnt: 0, curCnt: 0, prevCnt: 0 };
      current.tagCnt += num(row.tagCnt);
      current.curCnt += num(row.curCnt);
      current.prevCnt += num(row.prevCnt);
      bucket.set(name, current);
    });
  });
  const list = Array.from(bucket.values()).sort((a, b) => b.tagCnt - a.tagCnt);
  const total = list.reduce((sum, item) => sum + item.tagCnt, 0);
  return list.map((item) => ({
    tagText: item.tagText,
    tagCnt: item.tagCnt,
    pct: total ? Number(((item.tagCnt / total) * 100).toFixed(1)) : 0
  }))
}

const topTags = computed(() => aggregateTags(tags.rows).slice(0, 3));

const siteTagText = computed(() => {
  const list = aggregateTags(tags.site).slice(0, 3);
  if (!list.length) return '暂无'
  return list.map((item) => item.tagText + ' ' + item.tagCnt + ' 次').join('、')
});

const selectedCourse = computed(() => diffRows.value.find((row) => row.id === selectedId.value) || null);

const emptyTitle = computed(() => {
  if (minSample.value) return '没有样本≥5 的课程'
  if (tagFilter.value) return '该标签下没有达标课程'
  if (threshold.value > 0) return '没有差值达到阈值的课程'
  return '当前没有可对比的评价'
});

const emptyHint = computed(() => {
  if (minSample.value) return '已滤除 ' + filteredCnt.value + ' 门课程，关掉「样本≥5」可看全部'
  if (tagFilter.value) return '清除标签筛选，或把阈值拖回 0.0 再看'
  if (threshold.value > 0) return '把差值阈值拖回 0.0，或关掉「样本≥5」再看全部'
  return '先去课程开发工作台发起课程评价，或补造数后再回来'
});

function call(url, data) {
  return request({ url: url, method: 'post', data: data || {} }).then((res) => {
    if (res && res.code !== undefined && Number(res.code) !== 200) {
      throw new Error(res.msg || '服务返回异常')
    }
    return res && res.data !== undefined ? res.data : res
  })
}

function pickOne(data) {
  if (Array.isArray(data)) return data[0] || {}
  if (data && Array.isArray(data.rows)) return data.rows[0] || {}
  return data || {}
}

function loadPeriod() {
  return call(URL_PERIOD, {}).then((data) => {
    const one = pickOne(data);
    period.anchorDate = one.anchorDate ? String(one.anchorDate).slice(0, 10) : '';
    period.curCnt = num(one.curCnt);
    period.curAvg = one.curAvg === null || one.curAvg === undefined ? null : Number(one.curAvg);
    period.prevCnt = num(one.prevCnt);
    period.prevAvg = one.prevAvg === null || one.prevAvg === undefined ? null : Number(one.prevAvg);
    period.committedCnt = num(one.committedCnt);
    period.hiddenCnt = num(one.hiddenCnt);
    period.courseCnt = num(one.courseCnt);
    period.evalCourseCnt = num(one.evalCourseCnt);
    period.bothCnt = num(one.bothCnt);
  })
}

function loadDist() {
  return call(URL_DIST, {}).then((data) => {
    const list = Array.isArray(data) ? data : (data && data.rows) || [];
    dist.value = list.slice();
  })
}

function loadDiff(resetPage) {
  if (resetPage) page.value = 1;
  diffLoading.value = true;
  const token = seq.value + 1;
  seq.value = token;
  const params = {
    threshold: threshold.value ? String(threshold.value) : '0',
    min_sample: minSample.value ? '1' : '0',
    tag: tagFilter.value || '',
    sort_by: sortBy.value || '',
    page: page.value,
    perPage: PAGE_SIZE
  };
  return call(URL_DIFF, params)
    .then((data) => {
      if (token !== seq.value) return
      const rows = (data && data.rows) || [];
      diffRows.value = rows;
      diffTotal.value = num(data && data.total);
      if (selectedId.value && !rows.some((row) => row.id === selectedId.value)) {
        selectedId.value = '';
      }
    })
    .catch((err) => {
      if (token !== seq.value) return
      errorMsg.value = (err && err.message) || '接口异常';
      diffRows.value = [];
      diffTotal.value = 0;
    })
    .finally(() => {
      if (token === seq.value) diffLoading.value = false;
    })
}

function loadTags() {
  tags.loading = true;
  const params = selectedId.value ? { course_id: selectedId.value } : {};
  return call(URL_TAGS, params)
    .then((data) => {
      const list = Array.isArray(data) ? data : (data && data.rows) || [];
      if (selectedId.value) tags.rows = list;
      else tags.site = list;
      if (selectedId.value) tags.site = tags.site.length ? tags.site : list;
    })
    .catch((err) => {
      tags.rows = [];
      ElMessage.error('标签加载失败：' + ((err && err.message) || '接口异常'));
    })
    .finally(() => {
      tags.loading = false;
    })
}

function loadTexts(courseId) {
  texts.loading = true;
  texts.rows = [];
  return call(URL_TEXTS, { course_id: courseId })
    .then((data) => {
      texts.rows = Array.isArray(data) ? data : (data && data.rows) || [];
    })
    .catch((err) => {
      texts.rows = [];
      ElMessage.error('文字评价加载失败：' + ((err && err.message) || '接口异常'));
    })
    .finally(() => {
      texts.loading = false;
    })
}

function loadAll() {
  loading.value = true;
  errorMsg.value = '';
  page.value = 1;
  return Promise.all([loadPeriod(), loadDist(), loadDiff(false), loadTags()])
    .catch((err) => {
      errorMsg.value = (err && err.message) || '接口异常';
    })
    .finally(() => {
      loading.value = false;
    })
}

function onThresholdInput() {
  if (thresholdTimer) clearTimeout(thresholdTimer);
  thresholdTimer = setTimeout(() => {
    loadDiff(true);
  }, 180);
}

function onSampleSwitch() {
  loadDiff(true);
}

function onPageChange() {
  loadDiff(false);
}

function sortByPane(key) {
  sortBy.value = sortBy.value === key ? '' : key;
  loadDiff(true);
}

function onTagClick(name) {
  tagFilter.value = tagFilter.value === name ? '' : name;
  loadDiff(true);
}

function clearTagFilter() {
  tagFilter.value = '';
  loadDiff(true);
}

function resetWorkbar() {
  threshold.value = 0;
  minSample.value = false;
  sortBy.value = '';
  tagFilter.value = '';
  loadDiff(true);
}

function selectRow(row) {
  selectedId.value = row.id;
  tags.rows = [];
  loadTags();
}

function onExpandChange(row, expanded) {
  const open = Array.isArray(expanded)
    ? expanded.some((item) => item.id === row.id)
    : Boolean(expanded);
  if (open) loadTexts(row.id);
}

function statusTone(status) {
  if (status === '已上架') return 'ok'
  if (status === '待上架') return 'warn'
  if (status === '已下架') return 'danger'
  return 'muted'
}

function isMarked(row) {
  return String(row.courseRemark || '').indexOf('[待改版]') > -1 || String(row.courseRemark || '').indexOf('待改版') > -1
}

function rowClass(payload) {
  const row = payload.row || {};
  const classes = [];
  if (row.id === selectedId.value) classes.push('is-selected');
  if (row.id === locatedId.value) classes.push('is-located');
  return classes.join(' ')
}

function locateFirst() {
  if (!diffRows.value.length) return
  locatedId.value = diffRows.value[0].id;
  setTimeout(() => {
    const el = document.querySelector('.pj-table .is-located');
    if (el && el.scrollIntoView) el.scrollIntoView({ block: 'center' });
  }, 30);
  setTimeout(() => {
    locatedId.value = '';
  }, 1400);
}

function resetAndLocate() {
  resetWorkbar();
  setTimeout(locateFirst, 260);
}

function askMark(row) {
  if (isMarked(row)) {
    ElMessage.info('该课程已标记待改版');
    return
  }
  ElMessageBox.confirm(
    '把「' + row.courseName + '」标记为待改版？标记只写入课程备注（[待改版] 前缀），不改写任何评价记录。',
    '标记待改版确认',
    { type: 'warning', confirmButtonText: '确认标记', cancelButtonText: '取消' }
  )
    .then(() => {
      return call(URL_MARK, { course_id: row.id }).then(() => {
        ElMessage.success('已标记待改版，接下来可打开课程表单调整内容');
        loadDiff(false);
      })
    })
    .catch(() => {});
}

function openForm(row) {
  form.mode = 'edit';
  form.id = row && row.id;
  form.title = row ? '课程 · ' + row.courseName : '课程信息';
  form.path = '/app/' + appKey.value + '/dynamic/' + COURSE_TABLE + '/form';
  form.visible = true;
}

function onFormSaved() {
  form.visible = false;
  loadDiff(false);
  ElMessage.success('课程已保存，差异表已刷新');
}

onMounted(loadAll);

return (_ctx, _cache) => {
  const _component_el_button = resolveComponent("el-button");
  const _component_el_alert = resolveComponent("el-alert");
  const _component_el_slider = resolveComponent("el-slider");
  const _component_el_switch = resolveComponent("el-switch");
  const _component_el_table_column = resolveComponent("el-table-column");
  const _component_el_icon = resolveComponent("el-icon");
  const _component_el_table = resolveComponent("el-table");
  const _component_el_pagination = resolveComponent("el-pagination");
  const _component_dynamic_renderer = resolveComponent("dynamic-renderer");
  const _component_el_dialog = resolveComponent("el-dialog");
  const _directive_loading = resolveDirective("loading");

  return (openBlock(), createElementBlock("div", _hoisted_1, [
    createElementVNode("header", _hoisted_2, [
      _cache[5] || (_cache[5] = createElementVNode("div", { class: "pj-head__main" }, [
        createElementVNode("h1", { class: "pj-head__title" }, "课程评价汇总"),
        createElementVNode("p", { class: "pj-head__sub" }, " 只看已提交评价 · 锚点取最新评价日 · 本期近 30 天／上期前 30 天 · 差值＝上期均值−本期均值（正数＝下滑） ")
      ], -1)),
      createElementVNode("div", _hoisted_3, [
        createElementVNode("span", _hoisted_4, toDisplayString(freshText.value), 1),
        createVNode(_component_el_button, {
          icon: unref(Refresh),
          loading: loading.value,
          disabled: loading.value,
          onClick: loadAll
        }, {
          default: withCtx(() => [...(_cache[4] || (_cache[4] = [
            createTextVNode("刷新", -1)
          ]))]),
          _: 1
        }, 8, ["icon", "loading", "disabled"])
      ])
    ]),
    (errorMsg.value)
      ? (openBlock(), createBlock(_component_el_alert, {
          key: 0,
          class: "pj-error",
          type: "error",
          closable: false,
          "show-icon": ""
        }, {
          title: withCtx(() => [
            createElementVNode("span", _hoisted_5, "数据加载失败：" + toDisplayString(errorMsg.value), 1),
            createVNode(_component_el_button, {
              link: "",
              type: "primary",
              onClick: loadAll
            }, {
              default: withCtx(() => [...(_cache[6] || (_cache[6] = [
                createTextVNode("重试", -1)
              ]))]),
              _: 1
            })
          ]),
          _: 1
        }))
      : createCommentVNode("", true),
    createElementVNode("section", _hoisted_6, [
      createElementVNode("div", _hoisted_7, [
        _cache[7] || (_cache[7] = createElementVNode("span", { class: "pj-kpi__label" }, "本期均值", -1)),
        createElementVNode("b", _hoisted_8, toDisplayString(avgText(period.curAvg)), 1),
        createElementVNode("span", _hoisted_9, toDisplayString(curWindow.value) + " · 已提交 " + toDisplayString(num(period.curCnt)) + " 条", 1)
      ]),
      createElementVNode("div", _hoisted_10, [
        _cache[8] || (_cache[8] = createElementVNode("span", { class: "pj-kpi__label" }, "上期均值", -1)),
        createElementVNode("b", _hoisted_11, toDisplayString(avgText(period.prevAvg)), 1),
        createElementVNode("span", _hoisted_12, toDisplayString(prevWindow.value) + " · 已提交 " + toDisplayString(num(period.prevCnt)) + " 条", 1)
      ]),
      createElementVNode("div", {
        class: "pj-kpi pj-kpi--gap is-clickable",
        onClick: resetAndLocate
      }, [
        _cache[9] || (_cache[9] = createElementVNode("span", { class: "pj-kpi__label" }, "差值（上期−本期）", -1)),
        createElementVNode("b", {
          class: normalizeClass(["pj-kpi__value", 'tone-' + diffTone.value])
        }, toDisplayString(diffText.value), 3),
        createElementVNode("span", _hoisted_13, "差异百分比 " + toDisplayString(pctText.value) + " · 点这里复位阈值并定位首行", 1)
      ]),
      createElementVNode("div", _hoisted_14, [
        _cache[10] || (_cache[10] = createElementVNode("span", { class: "pj-kpi__label" }, "本期评价条数", -1)),
        createElementVNode("b", _hoisted_15, toDisplayString(num(period.curCnt)), 1),
        createElementVNode("span", _hoisted_16, "上期 " + toDisplayString(num(period.prevCnt)) + " 条 · 已隐藏 " + toDisplayString(num(period.hiddenCnt)) + " 条不计入", 1)
      ])
    ]),
    createElementVNode("section", _hoisted_17, [
      (openBlock(true), createElementBlock(Fragment, null, renderList(panes.value, (pane) => {
        return (openBlock(), createElementBlock("article", {
          key: pane.key,
          class: normalizeClass(["pj-pane", ['pj-pane--' + pane.key, { 'is-active': sortBy.value === pane.key }]]),
          onClick: $event => (sortByPane(pane.key))
        }, [
          createElementVNode("div", _hoisted_19, [
            createElementVNode("h2", null, toDisplayString(pane.label), 1),
            createElementVNode("span", _hoisted_20, toDisplayString(pane.window), 1)
          ]),
          createElementVNode("div", _hoisted_21, [
            createElementVNode("b", null, toDisplayString(pane.avgText), 1),
            createElementVNode("span", null, "均值 · 已提交 " + toDisplayString(pane.cnt) + " 条", 1)
          ]),
          createElementVNode("div", _hoisted_22, "与" + toDisplayString(pane.otherLabel) + "相差 " + toDisplayString(pane.deltaText), 1),
          createElementVNode("ul", _hoisted_23, [
            (openBlock(true), createElementBlock(Fragment, null, renderList(dist.value, (row) => {
              return (openBlock(), createElementBlock("li", {
                key: row.scoreLevel
              }, [
                createElementVNode("span", _hoisted_24, toDisplayString(row.scoreLevel) + " 分", 1),
                createElementVNode("span", _hoisted_25, [
                  createElementVNode("i", {
                    style: normalizeStyle({ width: pane.key === 'cur' ? barWidth(row.curCnt) : barWidth(row.prevCnt) })
                  }, null, 4)
                ]),
                createElementVNode("em", null, toDisplayString(pane.key === 'cur' ? num(row.curCnt) : num(row.prevCnt)), 1)
              ]))
            }), 128))
          ]),
          createElementVNode("p", _hoisted_26, "点这一栏 → 差异表按" + toDisplayString(pane.label) + "均值排序", 1)
        ], 10, _hoisted_18))
      }), 128))
    ]),
    createElementVNode("section", _hoisted_27, [
      _cache[11] || (_cache[11] = createStaticVNode("<div class=\"pj-bars__head\" data-v-baa75723><h2 data-v-baa75723>评分档位两期对照</h2><div class=\"pj-legend\" data-v-baa75723><span class=\"pj-legend__item pj-legend__item--cur\" data-v-baa75723>本期</span><span class=\"pj-legend__item pj-legend__item--prev\" data-v-baa75723>上期</span><span class=\"pj-legend__hint\" data-v-baa75723>1～5 分各一档，柱高为该期条数</span></div></div>", 1)),
      (openBlock(), createElementBlock("svg", _hoisted_28, [
        createElementVNode("line", {
          class: "pj-bars__axis",
          x1: "48",
          y1: chart.y0 + chart.h,
          x2: chart.x0 + chart.w,
          y2: chart.y0 + chart.h
        }, null, 8, _hoisted_29),
        (openBlock(true), createElementBlock(Fragment, null, renderList(barGeom.value, (bar) => {
          return (openBlock(), createElementBlock("g", {
            key: bar.key
          }, [
            createElementVNode("rect", {
              x: bar.x,
              y: bar.y,
              width: bar.w,
              height: bar.h,
              class: normalizeClass('pj-bar pj-bar--' + bar.series),
              rx: "3"
            }, [
              createElementVNode("title", null, toDisplayString(bar.tip), 1)
            ], 10, _hoisted_30)
          ]))
        }), 128)),
        (openBlock(true), createElementBlock(Fragment, null, renderList(dist.value, (row) => {
          return (openBlock(), createElementBlock("g", {
            key: 'lvl-' + row.scoreLevel
          }, [
            createElementVNode("text", {
              class: "pj-bars__label",
              x: chart.x0 + (chart.w / Math.max(dist.value.length, 1)) * (Number(row.scoreLevel) - 0.5),
              y: chart.y0 + chart.h + 20,
              "text-anchor": "middle"
            }, toDisplayString(row.scoreLevel) + " 分 ", 9, _hoisted_31)
          ]))
        }), 128)),
        createElementVNode("text", {
          class: "pj-bars__scale",
          x: "42",
          y: chart.y0 + 6,
          "text-anchor": "end"
        }, toDisplayString(axisMax.value), 9, _hoisted_32),
        createElementVNode("text", {
          class: "pj-bars__scale",
          x: "42",
          y: chart.y0 + chart.h + 4,
          "text-anchor": "end"
        }, "0", 8, _hoisted_33)
      ])),
      (!dist.value.length)
        ? (openBlock(), createElementBlock("p", _hoisted_34, "该两期无评价，双柱不显示"))
        : createCommentVNode("", true)
    ]),
    createElementVNode("section", _hoisted_35, [
      createElementVNode("div", _hoisted_36, [
        _cache[12] || (_cache[12] = createElementVNode("span", { class: "pj-workbar__label" }, "差值阈值（上期−本期）", -1)),
        createVNode(_component_el_slider, {
          modelValue: threshold.value,
          "onUpdate:modelValue": _cache[0] || (_cache[0] = $event => ((threshold).value = $event)),
          class: "pj-slider",
          min: 0,
          max: 4,
          step: 0.1,
          "show-tooltip": false,
          disabled: loading.value,
          onInput: onThresholdInput
        }, null, 8, ["modelValue", "disabled"]),
        createElementVNode("b", _hoisted_37, toDisplayString(threshold.value.toFixed(1)), 1)
      ]),
      createElementVNode("div", _hoisted_38, [
        createVNode(_component_el_switch, {
          modelValue: minSample.value,
          "onUpdate:modelValue": _cache[1] || (_cache[1] = $event => ((minSample).value = $event)),
          disabled: loading.value,
          onChange: onSampleSwitch
        }, null, 8, ["modelValue", "disabled"]),
        _cache[13] || (_cache[13] = createElementVNode("span", { class: "pj-workbar__switch-text" }, "样本≥5", -1))
      ]),
      (tagFilter.value)
        ? (openBlock(), createElementBlock("div", _hoisted_39, [
            createTextVNode(" 已筛标签：" + toDisplayString(tagFilter.value) + " ", 1),
            createVNode(_component_el_button, {
              link: "",
              type: "primary",
              onClick: clearTagFilter
            }, {
              default: withCtx(() => [...(_cache[14] || (_cache[14] = [
                createTextVNode("清除", -1)
              ]))]),
              _: 1
            })
          ]))
        : createCommentVNode("", true),
      createElementVNode("span", {
        class: normalizeClass(["pj-workbar__counts", { 'is-warn': !diffTotal.value }])
      }, " 命中 " + toDisplayString(diffTotal.value) + " 门 · 单期 " + toDisplayString(singleCnt.value) + " 门 · 被滤 " + toDisplayString(filteredCnt.value) + " 门 ", 3),
      createVNode(_component_el_button, {
        class: "pj-workbar__locate",
        icon: unref(Aim),
        disabled: !diffRows.value.length,
        onClick: locateFirst
      }, {
        default: withCtx(() => [...(_cache[15] || (_cache[15] = [
          createTextVNode(" 定位首行 ", -1)
        ]))]),
        _: 1
      }, 8, ["icon", "disabled"])
    ]),
    createElementVNode("section", _hoisted_40, [
      createElementVNode("div", _hoisted_41, [
        createElementVNode("div", _hoisted_42, [
          _cache[16] || (_cache[16] = createElementVNode("h2", null, "课程差异表", -1)),
          createElementVNode("span", _hoisted_43, "差值降序 · 单期样本置末 · 每页 " + toDisplayString(unref(pageSize)) + " 条", 1)
        ]),
        withDirectives((openBlock(), createBlock(_component_el_table, {
          data: diffRows.value,
          class: "pj-table",
          size: "small",
          border: "",
          "row-key": "id",
          "row-class-name": rowClass,
          onRowClick: selectRow,
          onExpandChange: onExpandChange
        }, {
          empty: withCtx(() => [
            createElementVNode("div", _hoisted_64, [
              createVNode(_component_el_icon, { class: "pj-empty__icon" }, {
                default: withCtx(() => [
                  createVNode(unref(Document))
                ]),
                _: 1
              }),
              createElementVNode("p", _hoisted_65, toDisplayString(emptyTitle.value), 1),
              createElementVNode("span", _hoisted_66, toDisplayString(emptyHint.value), 1),
              createElementVNode("div", _hoisted_67, [
                createVNode(_component_el_button, {
                  size: "small",
                  onClick: resetWorkbar
                }, {
                  default: withCtx(() => [...(_cache[21] || (_cache[21] = [
                    createTextVNode("复位阈值与筛选", -1)
                  ]))]),
                  _: 1
                }),
                createVNode(_component_el_button, {
                  size: "small",
                  type: "primary",
                  onClick: loadAll
                }, {
                  default: withCtx(() => [...(_cache[22] || (_cache[22] = [
                    createTextVNode("重试", -1)
                  ]))]),
                  _: 1
                })
              ])
            ])
          ]),
          default: withCtx(() => [
            createVNode(_component_el_table_column, {
              type: "expand",
              width: "40"
            }, {
              default: withCtx((scope) => [
                createElementVNode("div", _hoisted_44, [
                  (texts.loading)
                    ? (openBlock(), createElementBlock("div", _hoisted_45, [...(_cache[17] || (_cache[17] = [
                        createElementVNode("i", null, null, -1),
                        createElementVNode("i", null, null, -1),
                        createElementVNode("i", null, null, -1)
                      ]))]))
                    : (!texts.rows.length)
                      ? (openBlock(), createElementBlock("p", _hoisted_46, "该课程暂无文字评价（只看已提交评价）"))
                      : (openBlock(), createElementBlock("ul", _hoisted_47, [
                          (openBlock(true), createElementBlock(Fragment, null, renderList(texts.rows, (item) => {
                            return (openBlock(), createElementBlock("li", {
                              key: item.id,
                              class: "pj-texts__item"
                            }, [
                              createElementVNode("div", _hoisted_48, [
                                createElementVNode("span", _hoisted_49, toDisplayString(item.score) + " 分", 1),
                                createElementVNode("span", _hoisted_50, toDisplayString(item.tagText || '未选标签'), 1),
                                createElementVNode("span", _hoisted_51, toDisplayString(item.isAnon === '1' ? '匿名' : '实名'), 1),
                                createElementVNode("span", _hoisted_52, toDisplayString(fmt(item.evalTime)), 1)
                              ]),
                              createElementVNode("p", _hoisted_53, toDisplayString(item.content), 1)
                            ]))
                          }), 128))
                        ])),
                  _cache[18] || (_cache[18] = createElementVNode("p", { class: "pj-texts__foot" }, "只显示该课程最近 5 条已提交评价；已隐藏评价不出现", -1))
                ])
              ]),
              _: 1
            }),
            createVNode(_component_el_table_column, {
              label: "课程",
              "min-width": "200"
            }, {
              default: withCtx((scope) => [
                createElementVNode("div", _hoisted_54, [
                  createElementVNode("button", {
                    class: "pj-link",
                    onClick: withModifiers($event => (openForm(scope.row)), ["stop"])
                  }, toDisplayString(scope.row.courseName), 9, _hoisted_55),
                  createElementVNode("span", _hoisted_56, toDisplayString(scope.row.courseCode), 1)
                ])
              ]),
              _: 1
            }),
            createVNode(_component_el_table_column, {
              label: "上架状态",
              width: "92",
              align: "center"
            }, {
              default: withCtx((scope) => [
                createElementVNode("span", {
                  class: normalizeClass(["pj-status", 'tone-' + statusTone(scope.row.statusText)])
                }, toDisplayString(scope.row.statusText), 3)
              ]),
              _: 1
            }),
            createVNode(_component_el_table_column, {
              label: "本期均值",
              width: "104",
              align: "center"
            }, {
              default: withCtx((scope) => [
                createElementVNode("span", _hoisted_57, toDisplayString(avgText(scope.row.curAvg)), 1),
                createElementVNode("span", _hoisted_58, toDisplayString(num(scope.row.curCnt)) + " 条", 1)
              ]),
              _: 1
            }),
            createVNode(_component_el_table_column, {
              label: "上期均值",
              width: "104",
              align: "center"
            }, {
              default: withCtx((scope) => [
                createElementVNode("span", _hoisted_59, toDisplayString(avgText(scope.row.prevAvg)), 1),
                createElementVNode("span", _hoisted_60, toDisplayString(num(scope.row.prevCnt)) + " 条", 1)
              ]),
              _: 1
            }),
            createVNode(_component_el_table_column, {
              label: "差值",
              width: "96",
              align: "center"
            }, {
              default: withCtx((scope) => [
                (scope.row.diff === null || scope.row.diff === undefined)
                  ? (openBlock(), createElementBlock("span", _hoisted_61, "单期"))
                  : (openBlock(), createElementBlock("span", {
                      key: 1,
                      class: normalizeClass(["pj-diff", 'tone-' + diffToneOf(Number(scope.row.diff))])
                    }, toDisplayString(signed(Number(scope.row.diff))), 3))
              ]),
              _: 1
            }),
            createVNode(_component_el_table_column, {
              label: "样本",
              width: "76",
              align: "center"
            }, {
              default: withCtx((scope) => [
                createTextVNode(toDisplayString(num(scope.row.sampleCnt)) + " 条", 1)
              ]),
              _: 1
            }),
            createVNode(_component_el_table_column, {
              label: "标记",
              width: "90",
              align: "center"
            }, {
              default: withCtx((scope) => [
                (isMarked(scope.row))
                  ? (openBlock(), createElementBlock("span", _hoisted_62, "待改版"))
                  : (openBlock(), createElementBlock("span", _hoisted_63, "—"))
              ]),
              _: 1
            }),
            createVNode(_component_el_table_column, {
              label: "操作",
              width: "176",
              align: "center"
            }, {
              default: withCtx((scope) => [
                createVNode(_component_el_button, {
                  size: "small",
                  disabled: isMarked(scope.row),
                  onClick: withModifiers($event => (askMark(scope.row)), ["stop"])
                }, {
                  default: withCtx(() => [...(_cache[19] || (_cache[19] = [
                    createTextVNode("标为待改版", -1)
                  ]))]),
                  _: 1
                }, 8, ["disabled", "onClick"]),
                createVNode(_component_el_button, {
                  link: "",
                  type: "primary",
                  size: "small",
                  onClick: withModifiers($event => (openForm(scope.row)), ["stop"])
                }, {
                  default: withCtx(() => [...(_cache[20] || (_cache[20] = [
                    createTextVNode("打开课程", -1)
                  ]))]),
                  _: 1
                }, 8, ["onClick"])
              ]),
              _: 1
            })
          ]),
          _: 1
        }, 8, ["data"])), [
          [_directive_loading, diffLoading.value]
        ]),
        createElementVNode("div", _hoisted_68, [
          createVNode(_component_el_pagination, {
            "current-page": page.value,
            "onUpdate:currentPage": _cache[2] || (_cache[2] = $event => ((page).value = $event)),
            "page-size": unref(pageSize),
            total: diffTotal.value,
            layout: "total, prev, pager, next, jumper",
            background: "",
            onCurrentChange: onPageChange
          }, null, 8, ["current-page", "page-size", "total"])
        ])
      ]),
      createElementVNode("aside", _hoisted_69, [
        createElementVNode("div", _hoisted_70, [
          _cache[23] || (_cache[23] = createElementVNode("h2", null, "标签构成", -1)),
          createElementVNode("span", _hoisted_71, toDisplayString(selectedCourse.value ? selectedCourse.value.courseName : '全站'), 1)
        ]),
        (tags.loading)
          ? (openBlock(), createElementBlock("div", _hoisted_72, [...(_cache[24] || (_cache[24] = [
              createElementVNode("i", null, null, -1),
              createElementVNode("i", null, null, -1),
              createElementVNode("i", null, null, -1)
            ]))]))
          : (!topTags.value.length)
            ? (openBlock(), createElementBlock("p", _hoisted_73, "该课程暂无标签，右侧脚注给全站对照"))
            : (openBlock(), createElementBlock("ul", _hoisted_74, [
                (openBlock(true), createElementBlock(Fragment, null, renderList(topTags.value, (tag) => {
                  return (openBlock(), createElementBlock("li", {
                    key: tag.tagText,
                    class: normalizeClass(["pj-tags__item", { 'is-active': tagFilter.value === tag.tagText }]),
                    onClick: $event => (onTagClick(tag.tagText))
                  }, [
                    createElementVNode("span", _hoisted_76, toDisplayString(tag.tagText), 1),
                    createElementVNode("span", _hoisted_77, [
                      createElementVNode("i", {
                        style: normalizeStyle({ width: tag.pct + '%' })
                      }, null, 4)
                    ]),
                    createElementVNode("em", _hoisted_78, toDisplayString(tag.tagCnt) + " 次 · " + toDisplayString(tag.pct) + "%", 1)
                  ], 10, _hoisted_75))
                }), 128))
              ])),
        createElementVNode("p", _hoisted_79, " 全站已提交标签 Top3：" + toDisplayString(siteTagText.value) + "（占比＝标签命中数÷标签命中总数，Top3 之和不超过 100%） ", 1)
      ])
    ]),
    createElementVNode("footer", _hoisted_80, " 口径：锚点 " + toDisplayString(period.anchorDate || '—') + "；本期 " + toDisplayString(curWindow.value) + "、上期 " + toDisplayString(prevWindow.value) + "；两期只计已提交评价，已隐藏 " + toDisplayString(num(period.hiddenCnt)) + " 条不参与；差值＝上期均值−本期均值；样本≥5 为固定判定阈值；标记待改版只写课程备注，不改任何评价记录。 ", 1),
    createVNode(_component_el_dialog, {
      modelValue: form.visible,
      "onUpdate:modelValue": _cache[3] || (_cache[3] = $event => ((form.visible) = $event)),
      title: form.title,
      width: "80%",
      top: "5vh",
      "append-to-body": "",
      "destroy-on-close": ""
    }, {
      default: withCtx(() => [
        _cache[25] || (_cache[25] = createElementVNode("p", { class: "pj-modal__tip" }, "课程信息在平台生成表单里维护，保存后差异表与 KPI 自动刷新；本页不自写课程表单。", -1)),
        (form.visible)
          ? (openBlock(), createBlock(_component_dynamic_renderer, {
              key: 0,
              path: form.path,
              mode: form.mode,
              id: form.id,
              onSuccess: onFormSaved
            }, null, 8, ["path", "mode", "id"]))
          : createCommentVNode("", true)
      ]),
      _: 1
    }, 8, ["modelValue", "title"])
  ]))
}
}

};
const Page = /*#__PURE__*/_export_sfc(_sfc_main, [['__scopeId',"data-v-baa75723"]]);

export { Page, Page as default };
