const { computed, ref, reactive, onMounted, onActivated, resolveComponent, openBlock, createElementBlock, createElementVNode, toDisplayString, createVNode, withCtx, Fragment, renderList, createBlock, createTextVNode, withKeys, withModifiers, normalizeClass, createCommentVNode  } = window.__HC_VUE__ || {};
const { useRoute  } = window.__HC_VUE_ROUTER__ || {};

const _export_sfc = (sfc, props) => {
  const target = sfc.__vccOpts || sfc;
  for (const [key, val] of props) {
    target[key] = val;
  }
  return target;
};

const _hoisted_1 = {
  class: "dg-desk",
  "data-page-archetype": "A14"
};
const _hoisted_2 = { class: "dg-head" };
const _hoisted_3 = { class: "dg-head__main" };
const _hoisted_4 = { class: "dg-head__meta" };
const _hoisted_5 = { class: "dg-head__at" };
const _hoisted_6 = { class: "dg-chip" };
const _hoisted_7 = { class: "dg-chip" };
const _hoisted_8 = { class: "dg-head__sum" };
const _hoisted_9 = { class: "dg-head__filters" };
const _hoisted_10 = { class: "dg-field" };
const _hoisted_11 = { class: "dg-field" };
const _hoisted_12 = { class: "dg-head__actions" };
const _hoisted_13 = { class: "dg-body" };
const _hoisted_14 = {
  class: "dg-groups",
  "aria-label": "档案状态分组"
};
const _hoisted_15 = { class: "dg-groups__head" };
const _hoisted_16 = { class: "dg-groups__sum" };
const _hoisted_17 = { class: "dg-groups__list" };
const _hoisted_18 = ["aria-selected", "title", "onClick", "onKeydown"];
const _hoisted_19 = { class: "dg-group__body" };
const _hoisted_20 = { class: "dg-group__row" };
const _hoisted_21 = { class: "dg-group__name" };
const _hoisted_22 = { class: "dg-group__count" };
const _hoisted_23 = { class: "dg-group__row dg-group__row--sub" };
const _hoisted_24 = {
  key: 0,
  class: "dg-group__from"
};
const _hoisted_25 = {
  key: 1,
  class: "dg-group__share"
};
const _hoisted_26 = { class: "dg-group__hint" };
const _hoisted_27 = {
  class: "dg-list",
  "aria-label": "档案清单"
};
const _hoisted_28 = { class: "dg-list__head" };
const _hoisted_29 = { class: "dg-list__title" };
const _hoisted_30 = { class: "dg-list__name" };
const _hoisted_31 = { class: "dg-list__total" };
const _hoisted_32 = { class: "dg-list__ops" };
const _hoisted_33 = {
  key: 0,
  class: "dg-list__note"
};
const _hoisted_34 = {
  key: 1,
  class: "dg-list__note"
};
const _hoisted_35 = { class: "dg-list__body" };
const _hoisted_36 = {
  key: 0,
  class: "dg-skeleton",
  "aria-busy": "true"
};
const _hoisted_37 = {
  key: 1,
  class: "dg-error"
};
const _hoisted_38 = { class: "dg-error__text" };
const _hoisted_39 = { class: "dg-check" };
const _hoisted_40 = { class: "dg-check" };
const _hoisted_41 = { class: "dg-cell__name" };
const _hoisted_42 = { class: "dg-cell__sub" };
const _hoisted_43 = {
  key: 0,
  class: "dg-proof__why"
};
const _hoisted_44 = ["onClick"];
const _hoisted_45 = { class: "dg-empty" };
const _hoisted_46 = { class: "dg-empty__title" };
const _hoisted_47 = { class: "dg-empty__sub" };
const _hoisted_48 = { class: "dg-empty__ops" };
const _hoisted_49 = { class: "dg-list__pager" };
const _hoisted_50 = { class: "dg-bulk" };
const _hoisted_51 = { class: "dg-bulk__counts" };
const _hoisted_52 = { class: "dg-bulk__item" };
const _hoisted_53 = { class: "dg-bulk__item" };
const _hoisted_54 = {
  key: 0,
  class: "dg-bulk__warn"
};
const _hoisted_55 = { class: "dg-bulk__actions" };
const _hoisted_56 = { class: "dg-preview" };
const _hoisted_57 = { class: "dg-preview__grid" };
const _hoisted_58 = { class: "dg-metric is-archive" };
const _hoisted_59 = { class: "dg-metric__value" };
const _hoisted_60 = { class: "dg-metric is-gap" };
const _hoisted_61 = { class: "dg-metric__value" };
const _hoisted_62 = { class: "dg-metric is-gap" };
const _hoisted_63 = { class: "dg-metric__value" };
const _hoisted_64 = {
  key: 0,
  class: "dg-skeleton dg-skeleton--rows"
};
const _hoisted_65 = {
  key: 1,
  class: "dg-error"
};
const _hoisted_66 = { class: "dg-error__text" };
const _hoisted_67 = {
  key: 2,
  class: "dg-table"
};
const _hoisted_68 = { class: "dg-table__reason" };
const _hoisted_69 = { key: 0 };
const _hoisted_70 = { class: "dg-gen" };
const _hoisted_71 = { class: "dg-gen__filters" };
const _hoisted_72 = { class: "dg-field" };
const _hoisted_73 = { class: "dg-field" };
const _hoisted_74 = { class: "dg-gen__hint" };
const _hoisted_75 = {
  key: 0,
  class: "dg-skeleton dg-skeleton--rows"
};
const _hoisted_76 = {
  key: 1,
  class: "dg-error"
};
const _hoisted_77 = { class: "dg-error__text" };
const _hoisted_78 = {
  key: 2,
  class: "dg-empty dg-empty--inline"
};
const _hoisted_79 = {
  key: 3,
  class: "dg-table"
};
const _hoisted_80 = { class: "dg-table__reason" };
const _hoisted_81 = {
  key: 0,
  class: "dg-gen__exists"
};
const _hoisted_82 = { key: 1 };
const _hoisted_83 = { class: "dg-panel" };
const _hoisted_84 = { class: "dg-panel__head" };
const _hoisted_85 = { class: "dg-panel__name" };
const _hoisted_86 = { class: "dg-panel__no" };
const _hoisted_87 = { class: "dg-form__readonly" };
const _hoisted_88 = {
  key: 0,
  class: "dg-panel__error"
};
const TABLE = 'lc_yuangongdangan_aqsctrain';
const PER_PAGE = 10;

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
  lane: '/api/lc/data-service/dagl_archive_desk_lane_rows',
  summary: '/api/lc/data-service/dagl_archive_desk_summary',
  filters: '/api/lc/data-service/dagl_archive_desk_filters',
  preview: '/api/lc/data-service/dagl_archive_desk_preview',
  card: '/api/lc/data-service/dagl_archive_desk_card',
  gen: '/api/lc/data-service/dagl_archive_desk_gen'
};
const LANES = [
  {
    key: 'building',
    name: '建档中',
    hint: '待补材料后归档',
    empty: '本年度无建档中档案',
    emptySub: '档案由「生成档案」建档，材料齐备后落在本组'
  },
  {
    key: 'updated',
    name: '已更新',
    hint: '可直接勾选归档',
    empty: '本年度无已更新档案',
    emptySub: '学习记录回写且材料齐备的档案落在本组'
  },
  {
    key: 'gap',
    name: '缺项待补',
    hint: '补齐前不可归档',
    empty: '没有缺项档案，可直接批量归档',
    emptySub: '证明材料与最近培训时间齐备时不会落本组'
  },
  {
    key: 'archived',
    name: '已归档',
    hint: '只可增补',
    empty: '本年度还没有已归档档案',
    emptySub: '归档后只可增补证明材料与备注'
  }
];
const LANE_NAMES = { building: '建档中', updated: '已更新', gap: '缺项待补', archived: '已归档' };

const route = useRoute();
const appKey = computed(() => {
  const hit = (route.path || '').match(/\/app\/([^/]+)\//);
  if (hit) return hit[1]
  return window.__HC_APP_ID__ || ''
});

const year = ref('');
const plant = ref('');
const years = ref([]);
const plants = ref([]);
const activeLane = ref('gap');
const laneRowsData = ref([]);
const laneTotalCnt = ref(0);
const page = ref(1);
const summary = reactive({
  archiveYear: '',
  totalCnt: 0,
  buildingCnt: 0,
  updatedCnt: 0,
  gapCnt: 0,
  archivedCnt: 0,
  gapFromBuilding: 0,
  gapFromUpdated: 0,
  missAttachCnt: 0,
  missTrainCnt: 0,
  archivedMissAttach: 0,
  loadedAt: ''
});
const operator = ref('当前账号');
const selected = reactive(new Map());
const archiving = ref(false);

const load = reactive({ filters: false, summary: false, lane: false });
const err = reactive({ filters: '', summary: '', lane: '' });
let seq = 0;

const preview = reactive({ visible: false, loading: false, error: '', rows: [], n: 0, m: 0, k: 0, thenArchive: false });
const gen = reactive({ visible: false, loading: false, error: '', busy: false, year: '', plant: '', rows: [], raw: [], exists: 0 });
const panel = reactive({
  visible: false,
  mode: 'supplement',
  saving: false,
  error: '',
  row: {},
  attachment: '',
  lastTrainTime: '',
  remark: ''
});
const formView = reactive({ visible: false, path: '', mode: 'view', id: '' });

const yearOptions = computed(() => years.value.slice());
const plantOptions = computed(() => plants.value.slice());
const plantLabel = computed(() => {
  if (!plant.value) return '全部厂区'
  const hit = plants.value.find((item) => item.value === plant.value);
  return hit ? hit.label : plant.value
});
const pendingCnt = computed(() => num(summary.buildingCnt) + num(summary.updatedCnt) + num(summary.gapCnt));
const activeGroup = computed(() => LANES.find((item) => item.key === activeLane.value) || LANES[2]);
const selectedIds = computed(() => Array.from(selected.keys()));
const archivableSel = computed(() =>
  Array.from(selected.values()).filter((item) => item.lane === 'building' || item.lane === 'updated')
);
const blockedSel = computed(() =>
  Array.from(selected.values()).filter((item) => item.lane === 'gap' || item.lane === 'archived')
);
const pageSelectable = computed(() => laneRowsData.value.filter((row) => isArchivable(row)));
const pageAllChecked = computed(
  () => pageSelectable.value.length > 0 && pageSelectable.value.every((row) => selected.has(String(row.id)))
);
const pageIndeterminate = computed(() => {
  const hit = pageSelectable.value.filter((row) => selected.has(String(row.id))).length;
  return hit > 0 && hit < pageSelectable.value.length
});
const laneHint = computed(() => {
  if (err.lane) return '本组取数失败，内容为空；点「刷新本组」重取'
  if (!archivableSel.value.length && blockedSel.value.length) return '所选全部缺项，请先补缺'
  return ''
});

function num(value) {
  const n = Number(value);
  return Number.isFinite(n) ? n : 0
}

function laneName(key) {
  return LANE_NAMES[key] || key
}

function laneCount(key) {
  if (key === 'building') return num(summary.buildingCnt)
  if (key === 'updated') return num(summary.updatedCnt)
  if (key === 'gap') return num(summary.gapCnt)
  return num(summary.archivedCnt)
}

function shareOf(key) {
  const total = num(summary.totalCnt);
  if (!total) return 0
  return Math.round((laneCount(key) * 100) / total)
}

function isArchivable(row) {
  return !!row && (row.lane === 'building' || row.lane === 'updated')
}

function isChecked(row) {
  return selected.has(String(row.id))
}

function blockTip(row) {
  if (!row) return ''
  if (row.lane === 'gap') return (row.gapReason || '缺证明材料') + '，补后才能归档'
  if (row.lane === 'archived') return '已归档，只能增补证明材料与备注'
  return ''
}

function rowClassName({ row }) {
  return 'dg-row is-' + (row && row.lane ? row.lane : 'building')
}

function actionLabel(row) {
  if (!row) return ''
  if (row.lane === 'archived') return '增补'
  if (row.lane === 'gap') return '去补缺'
  return '看字段'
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

function writeRow(id, body) {
  return request({ url: '/lowCode/data/' + TABLE + '/' + id, method: 'put', data: body }).then((res) => {
    if (res && res.code !== undefined && Number(res.code) !== 200) {
      throw new Error(res.msg || '写库失败')
    }
    return res && res.data !== undefined ? res.data : res
  })
}

function createRow(body) {
  return request({ url: '/lowCode/data/' + TABLE, method: 'post', data: body }).then((res) => {
    if (res && res.code !== undefined && Number(res.code) !== 200) {
      throw new Error(res.msg || '建档失败')
    }
    return res && res.data !== undefined ? res.data : res
  })
}

function stamp() {
  const now = new Date();
  const pad = (v) => String(v).padStart(2, '0');
  return (
    now.getFullYear() +
    '-' +
    pad(now.getMonth() + 1) +
    '-' +
    pad(now.getDate()) +
    ' ' +
    pad(now.getHours()) +
    ':' +
    pad(now.getMinutes())
  )
}

function remarkWithTrace(action, text, origin) {
  const head = '【' + action + '·' + operator.value + '·' + stamp() + '】';
  const body = text ? head + text : head;
  const old = String(origin || '').trim();
  return old ? body + ' ｜ ' + old : body
}

function baseBody(card) {
  return {
    id: card.id,
    archive_no: card.archiveNo,
    employee_name: card.employeeName,
    employee_no: card.employeeNo,
    employee_ref: 0,
    archive_year: card.archiveYear,
    plant_name: card.plantId,
    archive_status: card.archiveStatus
  }
}

function loadIdentity() {
  return request({ url: '/getInfo', method: 'get' })
    .then((res) => {
      const body = res && res.data && res.data.user ? res.data : res;
      const user = (body && body.user) || {};
      const name = user.nickName || user.userName || '';
      if (name) operator.value = name;
      return name
    })
    .catch(() => '')
}

function loadFilters() {
  load.filters = true;
  err.filters = '';
  return callService(SVC.filters, {})
    .then((data) => {
      const list = pickRows(data);
      const yearRows = list.filter((row) => row.rowType === 'year');
      const plantRows = list.filter((row) => row.rowType === 'plant');
      years.value = yearRows
        .map((row) => ({ value: String(row.value), label: String(row.label), rowCnt: row.rowCnt }))
        .sort((a, b) => (a.value < b.value ? 1 : -1));
      plants.value = plantRows
        .map((row) => ({ value: String(row.value), label: String(row.label), rowCnt: row.rowCnt }))
        .sort((a, b) => num(b.rowCnt) - num(a.rowCnt));
      if (!year.value && years.value.length) {
        const routeYear = String((route.query && route.query.archive_year) || '');
        const routePlant = String((route.query && route.query.plant) || '');
        const exists = years.value.some((item) => item.value === routeYear);
        year.value = exists ? routeYear : years.value[0].value;
        if (routePlant && plants.value.some((item) => item.value === routePlant)) plant.value = routePlant;
      }
      return true
    })
    .catch((e) => {
      err.filters = (e && e.message) || '年度与厂区选项加载失败';
      return false
    })
    .finally(() => {
      load.filters = false;
    })
}

function loadSummary(mySeq) {
  load.summary = true;
  err.summary = '';
  return callService(SVC.summary, { archive_year: year.value || '', plant_name: plant.value || '' })
    .then((data) => {
      if (mySeq !== seq) return
      const row = pickRows(data)[0] || {};
      Object.keys(summary).forEach((key) => {
        if (key === 'loadedAt' || key === 'archiveYear') return
        summary[key] = num(row[key]);
      });
      summary.archiveYear = row.archiveYear || '';
      summary.loadedAt = row.loadedAt || '';
    })
    .catch((e) => {
      if (mySeq !== seq) return
      err.summary = (e && e.message) || '组卡计数服务失败';
    })
    .finally(() => {
      if (mySeq !== seq) return
      load.summary = false;
    })
}

function syncSelectedLanes(rows) {
  rows.forEach((row) => {
    const hit = selected.get(String(row.id));
    if (hit) hit.lane = row.lane;
  });
}

function loadLane(mySeq) {
  load.lane = true;
  err.lane = '';
  return callService(SVC.lane, {
    archive_year: year.value || '',
    plant_name: plant.value || '',
    lane: activeLane.value,
    page: page.value,
    perPage: PER_PAGE
  })
    .then((data) => {
      if (mySeq !== seq) return
      const list = pickRows(data).filter((row) => row && row.id);
      laneRowsData.value = list;
      laneTotalCnt.value = data && data.total !== undefined ? num(data.total) : list.length;
      syncSelectedLanes(list);
      if (!list.length && page.value > 1) {
        page.value = 1;
        return loadLane(mySeq)
      }
      return null
    })
    .catch((e) => {
      if (mySeq !== seq) return
      err.lane = (e && e.message) || '档案清单取数失败';
      laneRowsData.value = [];
      laneTotalCnt.value = 0;
    })
    .finally(() => {
      if (mySeq !== seq) return
      load.lane = false;
    })
}

function pickDefaultLane() {
  if (laneCount('gap') > 0) return 'gap'
  const hit = LANES.find((item) => laneCount(item.key) > 0);
  return hit ? hit.key : 'building'
}

function pickFirstNonEmpty() {
  const hit = LANES.find((item) => laneCount(item.key) > 0);
  if (!hit) {
    ElMessage.info('本年度该厂区四组都没有档案');
    return
  }
  selectLane(hit.key);
}

function reloadAll() {
  const mySeq = ++seq;
  return loadSummary(mySeq).then(() => {
    if (mySeq !== seq) return null
    if (!laneCount(activeLane.value)) {
      const next = pickDefaultLane();
      if (next !== activeLane.value) activeLane.value = next;
    }
    page.value = 1;
    return loadLane(mySeq)
  })
}

function reloadLane() {
  return loadLane(++seq)
}

function onFilterChange() {
  selected.clear();
  reloadAll();
}

function refreshAll() {
  selected.clear();
  const mySeq = ++seq;
  loadFilters().then(() => {
    loadSummary(mySeq);
    loadLane(mySeq);
  });
}

function selectLane(key) {
  if (key === activeLane.value) return
  activeLane.value = key;
  page.value = 1;
  loadLane(++seq);
}

function onPageChange(next) {
  page.value = next;
  loadLane(++seq);
}

function toggleRow(row) {
  if (!isArchivable(row)) return
  const id = String(row.id);
  if (selected.has(id)) selected.delete(id);
  else selected.set(id, { id, employeeName: row.employeeName, lane: row.lane });
}

function togglePageAll(value) {
  if (value) {
    pageSelectable.value.forEach((row) => {
      const id = String(row.id);
      if (!selected.has(id)) selected.set(id, { id, employeeName: row.employeeName, lane: row.lane });
    });
    return
  }
  pageSelectable.value.forEach((row) => selected.delete(String(row.id)));
}

function clearSelection() {
  selected.clear();
}

function onRowAction(row) {
  if (row.lane === 'archived') {
    openSupplement(row);
    return
  }
  if (row.lane === 'gap') {
    openFill(row);
    return
  }
  formView.mode = 'view';
  formView.id = row.id;
  formView.path = '/app/' + appKey.value + '/dynamic/' + TABLE + '/form';
  formView.visible = true;
}

function readCard(id) {
  return callService(SVC.card, { id: String(id) }).then((data) => {
    const row = pickRows(data).find((item) => item && item.id);
    if (!row) throw new Error('档案已不存在或已被删除')
    return row
  })
}

function openPreview(thenArchive) {
  if (!selectedIds.value.length) {
    ElMessage.warning('先勾选要归档的档案');
    return
  }
  preview.visible = true;
  preview.thenArchive = thenArchive === true;
  runPreview(preview.thenArchive);
}

function runPreview(thenArchive) {
  preview.loading = true;
  preview.error = '';
  preview.thenArchive = thenArchive === true;
  return callService(SVC.preview, { ids: selectedIds.value.join(',') })
    .then((data) => {
      const list = pickRows(data).filter((row) => row && row.id);
      preview.rows = list;
      preview.n = list.filter((row) => num(row.canArchive) === 1).length;
      preview.m = list.filter((row) => num(row.missAttachment) === 1).length;
      preview.k = list.filter((row) => num(row.missTrainTime) === 1).length;
    })
    .catch((e) => {
      preview.error = (e && e.message) || '预演服务失败';
    })
    .finally(() => {
      preview.loading = false;
    })
}

function confirmArchive() {
  if (archiving.value || !preview.n) return
  archiving.value = true;
  const targets = preview.rows.filter((row) => num(row.canArchive) === 1).map((row) => String(row.id));
  let written = 0;
  let skipped = 0;
  let failed = 0;
  let chain = Promise.resolve();
  targets.forEach((id) => {
    chain = chain
      .then(() => readCard(id))
      .then((card) => {
        if (card.archiveStatus === '已归档') {
          skipped += 1;
          return null
        }
        const body = baseBody(card);
        body.archive_status = '已归档';
        body.archive_remark = remarkWithTrace('归档', '批量归档', card.archiveRemark);
        return writeRow(card.id, body)
      })
      .then((res) => {
        if (res === null) return null
        return readCard(id).then((after) => {
          if (after.archiveStatus === '已归档' && after.archiveYear === year.value) written += 1;
          else failed += 1;
          return after
        })
      })
      .catch(() => {
        failed += 1;
      });
  });
  chain
    .then(() => {
      preview.visible = false;
      selected.clear();
      archiving.value = false;
      const parts = ['已归档 ' + written + ' 条'];
      if (skipped) parts.push('跳过 ' + skipped + ' 条（均已归档）');
      if (failed) parts.push('失败 ' + failed + ' 条');
      if (failed) ElMessage.error(parts.join('，'));
      else ElMessage.success(parts.join('，'));
      return reloadAll()
    })
    .catch(() => {
      archiving.value = false;
      ElMessage.error('批量归档中断，请刷新后核对已归档数');
    });
}

function openSupplement(row) {
  panel.mode = 'supplement';
  panel.row = row;
  panel.attachment = row.attachment || '';
  panel.lastTrainTime = row.lastTrainTime || '';
  panel.remark = '';
  panel.error = '';
  panel.visible = true;
}

function openFill(row) {
  panel.mode = 'fill';
  panel.row = row;
  panel.attachment = row.attachment || '';
  panel.lastTrainTime = row.lastTrainTime ? String(row.lastTrainTime).replace(' ', 'T') + ':00' : '';
  panel.remark = '';
  panel.error = '';
  panel.visible = true;
}

function savePanel() {
  if (panel.saving) return
  const id = panel.row.id;
  panel.error = '';
  if (panel.mode === 'fill' && !String(panel.attachment || '').trim() && !panel.lastTrainTime) {
    panel.error = '缺项至少要补一项：最近培训时间或证明材料';
    return
  }
  if (panel.mode === 'supplement' && !String(panel.attachment || '').trim() && !String(panel.remark || '').trim()) {
    panel.error = '增补至少要填证明材料或增补说明';
    return
  }
  panel.saving = true;
  readCard(id)
    .then((card) => {
      const body = baseBody(card);
      if (panel.mode === 'supplement') {
        if (card.archiveStatus !== '已归档') throw new Error('该档案已不是归档状态，请刷新后重试')
        if (String(card.archiveYear) !== String(panel.row.archiveYear) || card.employeeName !== panel.row.employeeName) {
          throw new Error('归档后只增补：年度与姓名不可改')
        }
        if (panel.attachment) body.attachment = panel.attachment;
        body.archive_remark = remarkWithTrace('补记', panel.remark, card.archiveRemark);
      } else {
        if (panel.lastTrainTime) body.last_train_time = String(panel.lastTrainTime).replace('T', ' ');
        if (panel.attachment) body.attachment = panel.attachment;
      }
      return writeRow(card.id, body)
    })
    .then((res) => readCard(id).then((after) => ({ res, after })))
    .then(() => {
      panel.saving = false;
      panel.visible = false;
      ElMessage.success(panel.mode === 'supplement' ? '已增补，档案备注已记录操作人与时间' : '已补齐，档案已按当前状态归组');
      return reloadAll()
    })
    .catch((e) => {
      panel.saving = false;
      panel.error = (e && e.message) || '保存失败，请重试';
    });
}

function openGen() {
  gen.visible = true;
  gen.year = year.value || (years.value[0] && years.value[0].value) || '';
  gen.plant = plant.value || '';
  gen.error = '';
  gen.rows = [];
  gen.raw = [];
  gen.exists = 0;
  loadGen();
}

function loadGen() {
  if (!gen.year) return
  gen.loading = true;
  gen.error = '';
  return callService(SVC.gen, { archive_year: gen.year })
    .then((data) => {
      const list = pickRows(data).filter((row) => row && row.userId);
      gen.raw = list;
      gen.rows = list.filter((row) => num(row.existsCnt) === 0);
      gen.exists = list.length - gen.rows.length;
    })
    .catch((e) => {
      gen.error = (e && e.message) || '生成候选服务失败';
    })
    .finally(() => {
      gen.loading = false;
    })
}

function genPayload(row) {
  return {
    archive_no: 'AUTO-DA-' + gen.year + '-' + row.employeeNo,
    employee_name: row.employeeName,
    employee_no: row.employeeNo,
    employee_ref: num(row.userId),
    archive_year: gen.year,
    plant_name: gen.plant,
    archive_status: '建档中',
    total_hours: num(row.totalHours),
    finish_course_num: num(row.finishCourseNum),
    last_train_time: row.lastTrainTime ? String(row.lastTrainTime) + ':00' : null,
    archive_remark: remarkWithTrace('生成', '按学习记录汇总生成', '')
  }
}

function doGenerate() {
  if (gen.busy || !gen.plant) return
  const todo = gen.rows.filter((row) => num(row.existsCnt) === 0);
  const exists = gen.exists + (gen.rows.length - todo.length);
  if (!todo.length) {
    ElMessage.info('已存在 ' + exists + ' 条（同年度同账号不重复生成），本年度没有新增对象');
    return
  }
  gen.busy = true;
  let done = 0;
  let failed = 0;
  let chain = Promise.resolve();
  todo.forEach((row) => {
    chain = chain
      .then(() => createRow(genPayload(row)))
      .then((id) => {
        if (!id) throw new Error('未返回主键')
        done += 1;
      })
      .catch(() => {
        failed += 1;
      });
  });
  chain
    .then(() => {
      gen.busy = false;
      const parts = ['新建 ' + done + ' 条（状态建档中）'];
      if (exists) parts.push('已存在 ' + exists + ' 条，未新增');
      if (failed) parts.push('失败 ' + failed + ' 条');
      if (failed) ElMessage.error(parts.join('，'));
      else ElMessage.success(parts.join('，'));
      return Promise.all([reloadAll(), loadGen()])
    })
    .catch(() => {
      gen.busy = false;
      ElMessage.error('生成中断，请重新打开生成窗口核对');
    });
}

let entered = false;

onMounted(() => {
  loadIdentity();
  const mySeq = ++seq;
  activeLane.value = 'gap';
  loadFilters().then((ok) => {
    if (!ok) return
    loadSummary(mySeq).then(() => {
      if (mySeq !== seq) return
      const next = pickDefaultLane();
      activeLane.value = next;
      page.value = 1;
      loadLane(mySeq);
    });
  });
});

onActivated(() => {
  if (!entered) {
    entered = true;
    return
  }
  reloadAll();
});

return (_ctx, _cache) => {
  const _component_el_option = resolveComponent("el-option");
  const _component_el_select = resolveComponent("el-select");
  const _component_el_button = resolveComponent("el-button");
  const _component_el_checkbox = resolveComponent("el-checkbox");
  const _component_el_tooltip = resolveComponent("el-tooltip");
  const _component_el_table_column = resolveComponent("el-table-column");
  const _component_el_table = resolveComponent("el-table");
  const _component_el_pagination = resolveComponent("el-pagination");
  const _component_el_dialog = resolveComponent("el-dialog");
  const _component_el_input = resolveComponent("el-input");
  const _component_el_form_item = resolveComponent("el-form-item");
  const _component_el_date_picker = resolveComponent("el-date-picker");
  const _component_el_form = resolveComponent("el-form");
  const _component_dynamic_renderer = resolveComponent("dynamic-renderer");

  return (openBlock(), createElementBlock("div", _hoisted_1, [
    createElementVNode("header", _hoisted_2, [
      createElementVNode("div", _hoisted_3, [
        _cache[20] || (_cache[20] = createElementVNode("h1", { class: "dg-head__title" }, "员工档案归档工作台", -1)),
        _cache[21] || (_cache[21] = createElementVNode("p", { class: "dg-head__sub" }, " 按年度 + 厂区把员工档案分四组推进：左侧状态组卡先看「先办哪组」，右侧清单勾选跨组批量归档、归档前预演缺项、缺项行拦截、归档后只增补； 本页是本子系统唯一写库现场，字段级增删改仍回生成台账 ", -1)),
        createElementVNode("div", _hoisted_4, [
          createElementVNode("span", _hoisted_5, "数据截至 " + toDisplayString(summary.loadedAt || '—'), 1),
          createElementVNode("span", _hoisted_6, toDisplayString(year.value || '—') + " 年度", 1),
          createElementVNode("span", _hoisted_7, toDisplayString(plantLabel.value), 1),
          createElementVNode("span", _hoisted_8, " 四组合计 " + toDisplayString(num(summary.totalCnt)) + " 份 · 已归档 " + toDisplayString(num(summary.archivedCnt)) + " · 待归档 " + toDisplayString(pendingCnt.value) + " · 操作人 " + toDisplayString(operator.value), 1)
        ])
      ]),
      createElementVNode("div", _hoisted_9, [
        createElementVNode("label", _hoisted_10, [
          _cache[22] || (_cache[22] = createElementVNode("span", { class: "dg-field__label" }, "年度", -1)),
          createVNode(_component_el_select, {
            modelValue: year.value,
            "onUpdate:modelValue": _cache[0] || (_cache[0] = $event => ((year).value = $event)),
            size: "small",
            class: "dg-field__select",
            placeholder: "选择年度",
            onChange: onFilterChange
          }, {
            default: withCtx(() => [
              (openBlock(true), createElementBlock(Fragment, null, renderList(yearOptions.value, (item) => {
                return (openBlock(), createBlock(_component_el_option, {
                  key: item.value,
                  label: item.label + '（' + num(item.rowCnt) + ' 份）',
                  value: item.value
                }, null, 8, ["label", "value"]))
              }), 128))
            ]),
            _: 1
          }, 8, ["modelValue"])
        ]),
        createElementVNode("label", _hoisted_11, [
          _cache[23] || (_cache[23] = createElementVNode("span", { class: "dg-field__label" }, "厂区", -1)),
          createVNode(_component_el_select, {
            modelValue: plant.value,
            "onUpdate:modelValue": _cache[1] || (_cache[1] = $event => ((plant).value = $event)),
            size: "small",
            class: "dg-field__select",
            placeholder: "全部厂区",
            onChange: onFilterChange
          }, {
            default: withCtx(() => [
              createVNode(_component_el_option, {
                label: "全部厂区",
                value: ""
              }),
              (openBlock(true), createElementBlock(Fragment, null, renderList(plantOptions.value, (item) => {
                return (openBlock(), createBlock(_component_el_option, {
                  key: item.value,
                  label: item.label + '（' + num(item.rowCnt) + ' 份）',
                  value: item.value
                }, null, 8, ["label", "value"]))
              }), 128))
            ]),
            _: 1
          }, 8, ["modelValue"])
        ])
      ]),
      createElementVNode("div", _hoisted_12, [
        createVNode(_component_el_button, {
          class: "dg-btn-ghost",
          size: "small",
          loading: load.summary || load.lane,
          onClick: refreshAll
        }, {
          default: withCtx(() => [...(_cache[24] || (_cache[24] = [
            createTextVNode("刷新", -1)
          ]))]),
          _: 1
        }, 8, ["loading"]),
        createVNode(_component_el_button, {
          class: "dg-btn-ghost",
          size: "small",
          disabled: !selectedIds.value.length,
          onClick: _cache[2] || (_cache[2] = $event => (openPreview(false)))
        }, {
          default: withCtx(() => [...(_cache[25] || (_cache[25] = [
            createTextVNode("预演", -1)
          ]))]),
          _: 1
        }, 8, ["disabled"]),
        createVNode(_component_el_button, {
          class: "dg-btn-main",
          size: "small",
          type: "primary",
          loading: archiving.value,
          disabled: !archivableSel.value.length,
          onClick: _cache[3] || (_cache[3] = $event => (openPreview(true)))
        }, {
          default: withCtx(() => [...(_cache[26] || (_cache[26] = [
            createTextVNode(" 批量归档 ", -1)
          ]))]),
          _: 1
        }, 8, ["loading", "disabled"]),
        createVNode(_component_el_button, {
          class: "dg-btn-ghost",
          size: "small",
          onClick: openGen
        }, {
          default: withCtx(() => [...(_cache[27] || (_cache[27] = [
            createTextVNode("生成档案", -1)
          ]))]),
          _: 1
        })
      ])
    ]),
    createElementVNode("div", _hoisted_13, [
      createElementVNode("aside", _hoisted_14, [
        createElementVNode("div", _hoisted_15, [
          _cache[28] || (_cache[28] = createElementVNode("span", { class: "dg-groups__title" }, "状态分组", -1)),
          createElementVNode("span", _hoisted_16, toDisplayString(num(summary.totalCnt)) + " 条", 1)
        ]),
        createElementVNode("div", _hoisted_17, [
          (openBlock(), createElementBlock(Fragment, null, renderList(LANES, (lane) => {
            return createElementVNode("button", {
              key: lane.key,
              type: "button",
              class: normalizeClass(["dg-group", ['is-' + lane.key, { 'is-active': activeLane.value === lane.key, 'is-zero': !laneCount(lane.key) }]]),
              "aria-selected": activeLane.value === lane.key ? 'true' : 'false',
              title: lane.name + ' · ' + laneCount(lane.key) + ' 条 · ' + lane.hint,
              onClick: $event => (selectLane(lane.key)),
              onKeydown: [
                withKeys(withModifiers($event => (selectLane(lane.key)), ["prevent"]), ["enter"]),
                withKeys(withModifiers($event => (selectLane(lane.key)), ["prevent"]), ["space"])
              ]
            }, [
              _cache[29] || (_cache[29] = createElementVNode("span", {
                class: "dg-group__bar",
                "aria-hidden": "true"
              }, null, -1)),
              createElementVNode("span", _hoisted_19, [
                createElementVNode("span", _hoisted_20, [
                  createElementVNode("span", _hoisted_21, toDisplayString(lane.name), 1),
                  createElementVNode("span", _hoisted_22, toDisplayString(laneCount(lane.key)), 1)
                ]),
                createElementVNode("span", _hoisted_23, [
                  (lane.key === 'gap')
                    ? (openBlock(), createElementBlock("span", _hoisted_24, " 来源：建档中 " + toDisplayString(num(summary.gapFromBuilding)) + " · 已更新 " + toDisplayString(num(summary.gapFromUpdated)), 1))
                    : (openBlock(), createElementBlock("span", _hoisted_25, "占比 " + toDisplayString(shareOf(lane.key)) + "%", 1)),
                  createElementVNode("span", _hoisted_26, toDisplayString(lane.hint), 1)
                ])
              ])
            ], 42, _hoisted_18)
          }), 64))
        ]),
        _cache[30] || (_cache[30] = createElementVNode("p", { class: "dg-groups__note" }, "四组互斥：已归档优先；未归档且缺证明材料或缺最近培训时间落「缺项待补」。", -1))
      ]),
      createElementVNode("section", _hoisted_27, [
        createElementVNode("header", _hoisted_28, [
          createElementVNode("div", _hoisted_29, [
            createElementVNode("span", _hoisted_30, toDisplayString(activeGroup.value.name), 1),
            createElementVNode("span", _hoisted_31, "共 " + toDisplayString(laneTotalCnt.value) + " 条", 1),
            createElementVNode("span", { class: "dg-list__sort" }, "按最近培训时间倒序 · 每页 " + toDisplayString(PER_PAGE) + " 条")
          ]),
          createElementVNode("div", _hoisted_32, [
            (activeLane.value === 'gap')
              ? (openBlock(), createElementBlock("span", _hoisted_33, "缺项行不可勾选，先补缺才能归档"))
              : (activeLane.value === 'archived')
                ? (openBlock(), createElementBlock("span", _hoisted_34, "已归档只可增补证明材料与备注"))
                : createCommentVNode("", true),
            createVNode(_component_el_button, {
              class: "dg-btn-ghost dg-btn-ghost--plain",
              size: "small",
              loading: load.lane,
              onClick: reloadLane
            }, {
              default: withCtx(() => [...(_cache[31] || (_cache[31] = [
                createTextVNode("刷新本组", -1)
              ]))]),
              _: 1
            }, 8, ["loading"])
          ])
        ]),
        createElementVNode("div", _hoisted_35, [
          (load.lane)
            ? (openBlock(), createElementBlock("div", _hoisted_36, [...(_cache[32] || (_cache[32] = [
                createElementVNode("span", { class: "dg-skeleton__row" }, null, -1),
                createElementVNode("span", { class: "dg-skeleton__row" }, null, -1),
                createElementVNode("span", { class: "dg-skeleton__row" }, null, -1)
              ]))]))
            : (err.lane)
              ? (openBlock(), createElementBlock("div", _hoisted_37, [
                  _cache[34] || (_cache[34] = createElementVNode("span", {
                    class: "dg-error__icon",
                    "aria-hidden": "true"
                  }, "!", -1)),
                  createElementVNode("p", _hoisted_38, toDisplayString(err.lane), 1),
                  createVNode(_component_el_button, {
                    class: "dg-error__btn",
                    size: "small",
                    onClick: reloadLane
                  }, {
                    default: withCtx(() => [...(_cache[33] || (_cache[33] = [
                      createTextVNode("重试", -1)
                    ]))]),
                    _: 1
                  })
                ]))
              : (openBlock(), createBlock(_component_el_table, {
                  key: 2,
                  class: "dg-grid",
                  data: laneRowsData.value,
                  "row-key": "id",
                  "row-class-name": rowClassName,
                  size: "small"
                }, {
                  empty: withCtx(() => [
                    createElementVNode("div", _hoisted_45, [
                      _cache[37] || (_cache[37] = createElementVNode("span", {
                        class: "dg-empty__icon",
                        "aria-hidden": "true"
                      }, "◇", -1)),
                      createElementVNode("p", _hoisted_46, toDisplayString(activeGroup.value.empty), 1),
                      createElementVNode("p", _hoisted_47, toDisplayString(activeGroup.value.emptySub), 1),
                      createElementVNode("div", _hoisted_48, [
                        createVNode(_component_el_button, {
                          class: "dg-btn-ghost dg-btn-ghost--plain",
                          size: "small",
                          onClick: pickFirstNonEmpty
                        }, {
                          default: withCtx(() => [...(_cache[35] || (_cache[35] = [
                            createTextVNode("换一组", -1)
                          ]))]),
                          _: 1
                        }),
                        createVNode(_component_el_button, {
                          class: "dg-btn-ghost dg-btn-ghost--plain",
                          size: "small",
                          onClick: reloadLane
                        }, {
                          default: withCtx(() => [...(_cache[36] || (_cache[36] = [
                            createTextVNode("刷新", -1)
                          ]))]),
                          _: 1
                        })
                      ])
                    ])
                  ]),
                  default: withCtx(() => [
                    createVNode(_component_el_table_column, {
                      width: "46",
                      align: "center"
                    }, {
                      header: withCtx(() => [
                        createVNode(_component_el_tooltip, {
                          content: "全选本页可归档档案（缺项与已归档不参与）",
                          placement: "top"
                        }, {
                          default: withCtx(() => [
                            createElementVNode("span", _hoisted_39, [
                              createVNode(_component_el_checkbox, {
                                "model-value": pageAllChecked.value,
                                indeterminate: pageIndeterminate.value,
                                disabled: !pageSelectable.value.length,
                                "aria-label": "全选本页可归档档案",
                                onChange: togglePageAll
                              }, null, 8, ["model-value", "indeterminate", "disabled"])
                            ])
                          ]),
                          _: 1
                        })
                      ]),
                      default: withCtx(({ row }) => [
                        createVNode(_component_el_tooltip, {
                          disabled: isArchivable(row),
                          content: blockTip(row),
                          placement: "top"
                        }, {
                          default: withCtx(() => [
                            createElementVNode("span", _hoisted_40, [
                              createVNode(_component_el_checkbox, {
                                "model-value": isChecked(row),
                                disabled: !isArchivable(row),
                                "aria-label": '选择 ' + row.employeeName,
                                onChange: $event => (toggleRow(row))
                              }, null, 8, ["model-value", "disabled", "aria-label", "onChange"])
                            ])
                          ]),
                          _: 2
                        }, 1032, ["disabled", "content"])
                      ]),
                      _: 1
                    }),
                    createVNode(_component_el_table_column, {
                      label: "姓名 / 档案号",
                      "min-width": "150"
                    }, {
                      default: withCtx(({ row }) => [
                        createElementVNode("span", _hoisted_41, toDisplayString(row.employeeName), 1),
                        createElementVNode("span", _hoisted_42, toDisplayString(row.archiveNo), 1)
                      ]),
                      _: 1
                    }),
                    createVNode(_component_el_table_column, {
                      label: "工号",
                      prop: "employeeNo",
                      width: "118",
                      "show-overflow-tooltip": ""
                    }),
                    createVNode(_component_el_table_column, {
                      label: "班组",
                      width: "118",
                      "show-overflow-tooltip": ""
                    }, {
                      default: withCtx(({ row }) => [
                        createTextVNode(toDisplayString(row.teamName || '未填'), 1)
                      ]),
                      _: 1
                    }),
                    createVNode(_component_el_table_column, {
                      label: "累计学时",
                      width: "96",
                      align: "right"
                    }, {
                      default: withCtx(({ row }) => [
                        createTextVNode(toDisplayString(num(row.totalHours)) + " h", 1)
                      ]),
                      _: 1
                    }),
                    createVNode(_component_el_table_column, {
                      label: "最近培训时间",
                      width: "148"
                    }, {
                      default: withCtx(({ row }) => [
                        createTextVNode(toDisplayString(row.lastTrainTime || '—'), 1)
                      ]),
                      _: 1
                    }),
                    createVNode(_component_el_table_column, {
                      label: "证明材料",
                      width: "118"
                    }, {
                      default: withCtx(({ row }) => [
                        createElementVNode("span", {
                          class: normalizeClass(["dg-proof", { 'is-miss': !num(row.hasAttachment) }])
                        }, toDisplayString(num(row.hasAttachment) ? '已补' : '缺'), 3),
                        (row.lane === 'gap')
                          ? (openBlock(), createElementBlock("span", _hoisted_43, toDisplayString(row.gapReason), 1))
                          : createCommentVNode("", true)
                      ]),
                      _: 1
                    }),
                    createVNode(_component_el_table_column, {
                      label: "状态",
                      width: "100"
                    }, {
                      default: withCtx(({ row }) => [
                        createElementVNode("span", {
                          class: normalizeClass(["dg-tag", 'is-' + row.lane])
                        }, toDisplayString(laneName(row.lane)), 3)
                      ]),
                      _: 1
                    }),
                    createVNode(_component_el_table_column, {
                      label: "操作",
                      width: "104",
                      fixed: "right"
                    }, {
                      default: withCtx(({ row }) => [
                        createElementVNode("button", {
                          class: "dg-link",
                          type: "button",
                          onClick: withModifiers($event => (onRowAction(row)), ["stop"])
                        }, toDisplayString(actionLabel(row)), 9, _hoisted_44)
                      ]),
                      _: 1
                    })
                  ]),
                  _: 1
                }, 8, ["data"]))
        ]),
        createElementVNode("footer", _hoisted_49, [
          createVNode(_component_el_pagination, {
            "current-page": page.value,
            "page-size": PER_PAGE,
            total: laneTotalCnt.value,
            layout: "total, prev, pager, next",
            small: "",
            background: "",
            onCurrentChange: onPageChange
          }, null, 8, ["current-page", "total"])
        ])
      ])
    ]),
    createElementVNode("footer", _hoisted_50, [
      createElementVNode("div", _hoisted_51, [
        createElementVNode("span", _hoisted_52, [
          _cache[38] || (_cache[38] = createElementVNode("i", null, "已选", -1)),
          createTextVNode(toDisplayString(selectedIds.value.length) + " 条", 1)
        ]),
        createElementVNode("span", _hoisted_53, [
          _cache[39] || (_cache[39] = createElementVNode("i", null, "可归档", -1)),
          createTextVNode(toDisplayString(archivableSel.value.length) + " 条", 1)
        ]),
        createElementVNode("span", {
          class: normalizeClass(["dg-bulk__item", { 'is-blocked': blockedSel.value.length }])
        }, [
          _cache[40] || (_cache[40] = createElementVNode("i", null, "被拦截", -1)),
          createTextVNode(toDisplayString(blockedSel.value.length) + " 条", 1)
        ], 2),
        _cache[41] || (_cache[41] = createElementVNode("span", { class: "dg-bulk__hint" }, "跨组选择集：切组/翻页不清空", -1)),
        (laneHint.value)
          ? (openBlock(), createElementBlock("span", _hoisted_54, toDisplayString(laneHint.value), 1))
          : createCommentVNode("", true)
      ]),
      createElementVNode("div", _hoisted_55, [
        createVNode(_component_el_button, {
          class: "dg-btn-ghost",
          size: "small",
          disabled: !selectedIds.value.length,
          onClick: clearSelection
        }, {
          default: withCtx(() => [...(_cache[42] || (_cache[42] = [
            createTextVNode("清空选择", -1)
          ]))]),
          _: 1
        }, 8, ["disabled"]),
        createVNode(_component_el_button, {
          class: "dg-btn-ghost",
          size: "small",
          disabled: !selectedIds.value.length,
          onClick: _cache[4] || (_cache[4] = $event => (openPreview(false)))
        }, {
          default: withCtx(() => [...(_cache[43] || (_cache[43] = [
            createTextVNode("预演", -1)
          ]))]),
          _: 1
        }, 8, ["disabled"]),
        createVNode(_component_el_button, {
          class: "dg-btn-main",
          size: "small",
          type: "primary",
          loading: archiving.value,
          disabled: !archivableSel.value.length,
          onClick: _cache[5] || (_cache[5] = $event => (openPreview(true)))
        }, {
          default: withCtx(() => [...(_cache[44] || (_cache[44] = [
            createTextVNode(" 批量归档 ", -1)
          ]))]),
          _: 1
        }, 8, ["loading", "disabled"])
      ])
    ]),
    createVNode(_component_el_dialog, {
      modelValue: preview.visible,
      "onUpdate:modelValue": _cache[8] || (_cache[8] = $event => ((preview.visible) = $event)),
      title: "归档预演（只读）",
      width: "640px",
      top: "8vh",
      "append-to-body": "",
      "destroy-on-close": ""
    }, {
      footer: withCtx(() => [
        _cache[58] || (_cache[58] = createElementVNode("p", { class: "dg-modal__warn" }, "写入后不可撤销，只能增补（年度与姓名不可改）。", -1)),
        createVNode(_component_el_button, {
          class: "dg-btn-ghost",
          size: "small",
          onClick: _cache[7] || (_cache[7] = $event => (preview.visible = false))
        }, {
          default: withCtx(() => [...(_cache[57] || (_cache[57] = [
            createTextVNode("取消", -1)
          ]))]),
          _: 1
        }),
        createVNode(_component_el_button, {
          class: "dg-btn-main",
          size: "small",
          type: "primary",
          loading: archiving.value,
          disabled: !preview.n || archiving.value,
          onClick: confirmArchive
        }, {
          default: withCtx(() => [
            createTextVNode(" 确认归档 " + toDisplayString(preview.n) + " 条 ", 1)
          ]),
          _: 1
        }, 8, ["loading", "disabled"])
      ]),
      default: withCtx(() => [
        createElementVNode("div", _hoisted_56, [
          createElementVNode("div", _hoisted_57, [
            createElementVNode("div", _hoisted_58, [
              _cache[45] || (_cache[45] = createElementVNode("span", { class: "dg-metric__label" }, "将归档", -1)),
              createElementVNode("strong", _hoisted_59, toDisplayString(preview.n), 1),
              _cache[46] || (_cache[46] = createElementVNode("span", { class: "dg-metric__unit" }, "条", -1))
            ]),
            createElementVNode("div", _hoisted_60, [
              _cache[47] || (_cache[47] = createElementVNode("span", { class: "dg-metric__label" }, "缺证明材料", -1)),
              createElementVNode("strong", _hoisted_61, toDisplayString(preview.m), 1),
              _cache[48] || (_cache[48] = createElementVNode("span", { class: "dg-metric__unit" }, "条", -1))
            ]),
            createElementVNode("div", _hoisted_62, [
              _cache[49] || (_cache[49] = createElementVNode("span", { class: "dg-metric__label" }, "缺最近培训时间", -1)),
              createElementVNode("strong", _hoisted_63, toDisplayString(preview.k), 1),
              _cache[50] || (_cache[50] = createElementVNode("span", { class: "dg-metric__unit" }, "条", -1))
            ])
          ]),
          _cache[56] || (_cache[56] = createElementVNode("p", { class: "dg-preview__tip" }, "口径：n 为可写入条数，m/k 为勾选行里缺材料/缺时间的条数（同一条可两项都缺，故 m+k 可能大于 n）；跨组勾选一并计入。", -1)),
          (preview.loading)
            ? (openBlock(), createElementBlock("div", _hoisted_64, [...(_cache[51] || (_cache[51] = [
                createElementVNode("span", { class: "dg-skeleton__row" }, null, -1),
                createElementVNode("span", { class: "dg-skeleton__row" }, null, -1)
              ]))]))
            : (preview.error)
              ? (openBlock(), createElementBlock("div", _hoisted_65, [
                  _cache[53] || (_cache[53] = createElementVNode("span", { class: "dg-error__icon" }, "!", -1)),
                  createElementVNode("p", _hoisted_66, toDisplayString(preview.error), 1),
                  createVNode(_component_el_button, {
                    class: "dg-error__btn",
                    size: "small",
                    onClick: _cache[6] || (_cache[6] = $event => (runPreview(preview.thenArchive)))
                  }, {
                    default: withCtx(() => [...(_cache[52] || (_cache[52] = [
                      createTextVNode("重试", -1)
                    ]))]),
                    _: 1
                  })
                ]))
              : (openBlock(), createElementBlock("table", _hoisted_67, [
                  _cache[55] || (_cache[55] = createElementVNode("thead", null, [
                    createElementVNode("tr", null, [
                      createElementVNode("th", null, "档案"),
                      createElementVNode("th", null, "当前状态"),
                      createElementVNode("th", null, "证明材料"),
                      createElementVNode("th", null, "最近培训时间"),
                      createElementVNode("th", null, "结论")
                    ])
                  ], -1)),
                  createElementVNode("tbody", null, [
                    (openBlock(true), createElementBlock(Fragment, null, renderList(preview.rows, (row) => {
                      return (openBlock(), createElementBlock("tr", {
                        key: row.id,
                        class: normalizeClass({ 'is-blocked': num(row.canArchive) !== 1 })
                      }, [
                        createElementVNode("td", null, toDisplayString(row.employeeName), 1),
                        createElementVNode("td", null, toDisplayString(row.archiveStatus), 1),
                        createElementVNode("td", null, toDisplayString(num(row.missAttachment) === 1 ? '缺' : '有'), 1),
                        createElementVNode("td", null, toDisplayString(num(row.missTrainTime) === 1 ? '缺' : '有'), 1),
                        createElementVNode("td", _hoisted_68, toDisplayString(num(row.canArchive) === 1 ? '可归档' : row.blockReason), 1)
                      ], 2))
                    }), 128)),
                    (!preview.rows.length)
                      ? (openBlock(), createElementBlock("tr", _hoisted_69, [...(_cache[54] || (_cache[54] = [
                          createElementVNode("td", {
                            colspan: "5",
                            class: "dg-table__empty"
                          }, "勾选的档案已被他人处理或不存在，请刷新后重选。", -1)
                        ]))]))
                      : createCommentVNode("", true)
                  ])
                ]))
        ])
      ]),
      _: 1
    }, 8, ["modelValue"]),
    createVNode(_component_el_dialog, {
      modelValue: gen.visible,
      "onUpdate:modelValue": _cache[12] || (_cache[12] = $event => ((gen.visible) = $event)),
      title: "生成员工档案（按学习记录汇总，一人一档）",
      width: "720px",
      top: "8vh",
      "append-to-body": "",
      "destroy-on-close": ""
    }, {
      footer: withCtx(() => [
        _cache[68] || (_cache[68] = createElementVNode("p", { class: "dg-modal__warn" }, "生成后状态为「建档中」；补齐材料后才能批量归档。", -1)),
        createVNode(_component_el_button, {
          class: "dg-btn-ghost",
          size: "small",
          onClick: _cache[11] || (_cache[11] = $event => (gen.visible = false))
        }, {
          default: withCtx(() => [...(_cache[66] || (_cache[66] = [
            createTextVNode("取消", -1)
          ]))]),
          _: 1
        }),
        createVNode(_component_el_button, {
          class: "dg-btn-main",
          size: "small",
          type: "primary",
          loading: gen.busy,
          disabled: !gen.plant || !gen.rows.length || gen.busy,
          onClick: doGenerate
        }, {
          default: withCtx(() => [...(_cache[67] || (_cache[67] = [
            createTextVNode(" 生成档案 ", -1)
          ]))]),
          _: 1
        }, 8, ["loading", "disabled"])
      ]),
      default: withCtx(() => [
        createElementVNode("div", _hoisted_70, [
          createElementVNode("div", _hoisted_71, [
            createElementVNode("label", _hoisted_72, [
              _cache[59] || (_cache[59] = createElementVNode("span", { class: "dg-field__label" }, "年度", -1)),
              createVNode(_component_el_select, {
                modelValue: gen.year,
                "onUpdate:modelValue": _cache[9] || (_cache[9] = $event => ((gen.year) = $event)),
                size: "small",
                class: "dg-field__select",
                onChange: loadGen
              }, {
                default: withCtx(() => [
                  (openBlock(true), createElementBlock(Fragment, null, renderList(yearOptions.value, (item) => {
                    return (openBlock(), createBlock(_component_el_option, {
                      key: item.value,
                      label: item.label,
                      value: item.value
                    }, null, 8, ["label", "value"]))
                  }), 128))
                ]),
                _: 1
              }, 8, ["modelValue"])
            ]),
            createElementVNode("label", _hoisted_73, [
              _cache[60] || (_cache[60] = createElementVNode("span", { class: "dg-field__label" }, "归属厂区", -1)),
              createVNode(_component_el_select, {
                modelValue: gen.plant,
                "onUpdate:modelValue": _cache[10] || (_cache[10] = $event => ((gen.plant) = $event)),
                size: "small",
                class: "dg-field__select",
                placeholder: "必选，写入档案厂区"
              }, {
                default: withCtx(() => [
                  (openBlock(true), createElementBlock(Fragment, null, renderList(plantOptions.value, (item) => {
                    return (openBlock(), createBlock(_component_el_option, {
                      key: item.value,
                      label: item.label,
                      value: item.value
                    }, null, 8, ["label", "value"]))
                  }), 128))
                ]),
                _: 1
              }, 8, ["modelValue"])
            ]),
            createElementVNode("span", _hoisted_74, "已存在 " + toDisplayString(gen.exists) + " 条；同年度同账号不重复生成", 1)
          ]),
          (gen.loading)
            ? (openBlock(), createElementBlock("div", _hoisted_75, [...(_cache[61] || (_cache[61] = [
                createElementVNode("span", { class: "dg-skeleton__row" }, null, -1),
                createElementVNode("span", { class: "dg-skeleton__row" }, null, -1)
              ]))]))
            : (gen.error)
              ? (openBlock(), createElementBlock("div", _hoisted_76, [
                  _cache[63] || (_cache[63] = createElementVNode("span", { class: "dg-error__icon" }, "!", -1)),
                  createElementVNode("p", _hoisted_77, toDisplayString(gen.error), 1),
                  createVNode(_component_el_button, {
                    class: "dg-error__btn",
                    size: "small",
                    onClick: loadGen
                  }, {
                    default: withCtx(() => [...(_cache[62] || (_cache[62] = [
                      createTextVNode("重试", -1)
                    ]))]),
                    _: 1
                  })
                ]))
              : (!gen.rows.length)
                ? (openBlock(), createElementBlock("div", _hoisted_78, [...(_cache[64] || (_cache[64] = [
                    createElementVNode("span", { class: "dg-empty__icon" }, "◇", -1),
                    createElementVNode("p", { class: "dg-empty__title" }, "本年度没有待建档对象", -1),
                    createElementVNode("p", { class: "dg-empty__sub" }, "有学习记录但未建档的账号为 0 条，重复生成不会新增第二条", -1)
                  ]))]))
                : (openBlock(), createElementBlock("table", _hoisted_79, [
                    _cache[65] || (_cache[65] = createElementVNode("thead", null, [
                      createElementVNode("tr", null, [
                        createElementVNode("th", null, "账号"),
                        createElementVNode("th", null, "工号"),
                        createElementVNode("th", null, "累计学时"),
                        createElementVNode("th", null, "已完成课程"),
                        createElementVNode("th", null, "最近学习"),
                        createElementVNode("th", null, "处理")
                      ])
                    ], -1)),
                    createElementVNode("tbody", null, [
                      (openBlock(true), createElementBlock(Fragment, null, renderList(gen.rows, (row) => {
                        return (openBlock(), createElementBlock("tr", {
                          key: row.userId
                        }, [
                          createElementVNode("td", null, toDisplayString(row.employeeName), 1),
                          createElementVNode("td", null, toDisplayString(row.employeeNo), 1),
                          createElementVNode("td", null, toDisplayString(num(row.totalHours)), 1),
                          createElementVNode("td", null, toDisplayString(num(row.finishCourseNum)), 1),
                          createElementVNode("td", null, toDisplayString(row.lastTrainTime || '—'), 1),
                          createElementVNode("td", _hoisted_80, [
                            (num(row.existsCnt) > 0)
                              ? (openBlock(), createElementBlock("span", _hoisted_81, "已存在，跳过"))
                              : (openBlock(), createElementBlock("span", _hoisted_82, "待生成（状态建中）"))
                          ])
                        ]))
                      }), 128))
                    ])
                  ]))
        ])
      ]),
      _: 1
    }, 8, ["modelValue"]),
    createVNode(_component_el_dialog, {
      modelValue: panel.visible,
      "onUpdate:modelValue": _cache[17] || (_cache[17] = $event => ((panel.visible) = $event)),
      title: panel.mode === 'supplement' ? '增补已归档档案（只增补）' : '补齐缺项（补齐后可归档）',
      width: "560px",
      top: "10vh",
      "append-to-body": "",
      "destroy-on-close": ""
    }, {
      footer: withCtx(() => [
        createVNode(_component_el_button, {
          class: "dg-btn-ghost",
          size: "small",
          onClick: _cache[16] || (_cache[16] = $event => (panel.visible = false))
        }, {
          default: withCtx(() => [...(_cache[70] || (_cache[70] = [
            createTextVNode("取消", -1)
          ]))]),
          _: 1
        }),
        createVNode(_component_el_button, {
          class: "dg-btn-main",
          size: "small",
          type: "primary",
          loading: panel.saving,
          onClick: savePanel
        }, {
          default: withCtx(() => [...(_cache[71] || (_cache[71] = [
            createTextVNode(" 保存 ", -1)
          ]))]),
          _: 1
        }, 8, ["loading"])
      ]),
      default: withCtx(() => [
        createElementVNode("div", _hoisted_83, [
          createElementVNode("div", _hoisted_84, [
            createElementVNode("span", _hoisted_85, toDisplayString(panel.row.employeeName), 1),
            createElementVNode("span", _hoisted_86, toDisplayString(panel.row.employeeNo), 1),
            createElementVNode("span", {
              class: normalizeClass(["dg-tag", 'is-' + panel.row.lane])
            }, toDisplayString(laneName(panel.row.lane)), 3)
          ]),
          createVNode(_component_el_form, {
            "label-width": "96px",
            class: "dg-form"
          }, {
            default: withCtx(() => [
              createVNode(_component_el_form_item, { label: "归档年度" }, {
                default: withCtx(() => [
                  createVNode(_component_el_input, {
                    "model-value": panel.row.archiveYear,
                    disabled: ""
                  }, null, 8, ["model-value"]),
                  _cache[69] || (_cache[69] = createElementVNode("p", { class: "dg-form__tip" }, "归档后只增补：年度与姓名不可改", -1))
                ]),
                _: 1
              }),
              createVNode(_component_el_form_item, { label: "员工姓名" }, {
                default: withCtx(() => [
                  createVNode(_component_el_input, {
                    "model-value": panel.row.employeeName,
                    disabled: ""
                  }, null, 8, ["model-value"])
                ]),
                _: 1
              }),
              (panel.mode === 'fill')
                ? (openBlock(), createBlock(_component_el_form_item, {
                    key: 0,
                    label: "最近培训时间"
                  }, {
                    default: withCtx(() => [
                      createVNode(_component_el_date_picker, {
                        modelValue: panel.lastTrainTime,
                        "onUpdate:modelValue": _cache[13] || (_cache[13] = $event => ((panel.lastTrainTime) = $event)),
                        type: "datetime",
                        size: "small",
                        class: "dg-form__picker",
                        "value-format": "YYYY-MM-DD HH:mm:ss",
                        placeholder: "选择最近一次培训时间"
                      }, null, 8, ["modelValue"])
                    ]),
                    _: 1
                  }))
                : createCommentVNode("", true),
              createVNode(_component_el_form_item, { label: "证明材料" }, {
                default: withCtx(() => [
                  createVNode(_component_el_input, {
                    modelValue: panel.attachment,
                    "onUpdate:modelValue": _cache[14] || (_cache[14] = $event => ((panel.attachment) = $event)),
                    size: "small",
                    maxlength: "255",
                    "show-word-limit": "",
                    placeholder: "证明材料名称或归档地址，例如 2026-年度培训记录.pdf"
                  }, null, 8, ["modelValue"])
                ]),
                _: 1
              }),
              (panel.mode === 'supplement')
                ? (openBlock(), createBlock(_component_el_form_item, {
                    key: 1,
                    label: "增补说明"
                  }, {
                    default: withCtx(() => [
                      createVNode(_component_el_input, {
                        modelValue: panel.remark,
                        "onUpdate:modelValue": _cache[15] || (_cache[15] = $event => ((panel.remark) = $event)),
                        type: "textarea",
                        rows: 3,
                        maxlength: "200",
                        "show-word-limit": "",
                        placeholder: "写清本次补了什么，会与操作人、时间一起写进档案备注"
                      }, null, 8, ["modelValue"])
                    ]),
                    _: 1
                  }))
                : createCommentVNode("", true),
              createVNode(_component_el_form_item, { label: "原档案备注" }, {
                default: withCtx(() => [
                  createElementVNode("p", _hoisted_87, toDisplayString(panel.row.archiveRemark || '（空）'), 1)
                ]),
                _: 1
              })
            ]),
            _: 1
          }),
          (panel.error)
            ? (openBlock(), createElementBlock("p", _hoisted_88, toDisplayString(panel.error), 1))
            : createCommentVNode("", true)
        ])
      ]),
      _: 1
    }, 8, ["modelValue", "title"]),
    createVNode(_component_el_dialog, {
      modelValue: formView.visible,
      "onUpdate:modelValue": _cache[19] || (_cache[19] = $event => ((formView.visible) = $event)),
      title: "档案字段（生成台账只读）",
      width: "80%",
      top: "5vh",
      "append-to-body": "",
      "destroy-on-close": ""
    }, {
      default: withCtx(() => [
        _cache[72] || (_cache[72] = createElementVNode("p", { class: "dg-modal__tip" }, "字段明细以生成台账为准，本页只做状态推进与增补；关闭后不重取本页数据。", -1)),
        (formView.visible)
          ? (openBlock(), createBlock(_component_dynamic_renderer, {
              key: 0,
              path: formView.path,
              mode: formView.mode,
              id: formView.id,
              onSuccess: _cache[18] || (_cache[18] = $event => (formView.visible = false))
            }, null, 8, ["path", "mode", "id"]))
          : createCommentVNode("", true)
      ]),
      _: 1
    }, 8, ["modelValue"])
  ]))
}
}

};
const Page = /*#__PURE__*/_export_sfc(_sfc_main, [['__scopeId',"data-v-e03c5ec5"]]);

export { Page, Page as default };
