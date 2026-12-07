const { computed, ref, reactive, onMounted, onActivated, nextTick, resolveComponent, openBlock, createElementBlock, createElementVNode, toDisplayString, createVNode, withCtx, Fragment, renderList, createBlock, createTextVNode, normalizeClass, createCommentVNode, withModifiers  } = window.__HC_VUE__ || {};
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
  "data-page-archetype": "A5"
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
const _hoisted_13 = {
  class: "dg-board",
  "aria-label": "档案状态泳道"
};
const _hoisted_14 = ["aria-label"];
const _hoisted_15 = { class: "dg-lane__head" };
const _hoisted_16 = { class: "dg-lane__name" };
const _hoisted_17 = { class: "dg-lane__count" };
const _hoisted_18 = ["title", "onClick"];
const _hoisted_19 = {
  key: 1,
  class: "dg-lane__hint"
};
const _hoisted_20 = {
  key: 2,
  class: "dg-lane__sub"
};
const _hoisted_21 = { class: "dg-lane__body" };
const _hoisted_22 = {
  key: 0,
  class: "dg-skeleton"
};
const _hoisted_23 = {
  key: 1,
  class: "dg-error"
};
const _hoisted_24 = { class: "dg-error__text" };
const _hoisted_25 = {
  key: 2,
  class: "dg-empty"
};
const _hoisted_26 = { class: "dg-empty__title" };
const _hoisted_27 = { class: "dg-empty__sub" };
const _hoisted_28 = {
  key: 3,
  class: "dg-cards"
};
const _hoisted_29 = ["title", "onClick"];
const _hoisted_30 = { class: "dg-card__top" };
const _hoisted_31 = { class: "dg-card__name" };
const _hoisted_32 = { class: "dg-card__no" };
const _hoisted_33 = { class: "dg-card__meta" };
const _hoisted_34 = { class: "dg-card__cell" };
const _hoisted_35 = { class: "dg-card__cell" };
const _hoisted_36 = { class: "dg-card__cell" };
const _hoisted_37 = { class: "dg-card__cell" };
const _hoisted_38 = { class: "dg-card__foot" };
const _hoisted_39 = {
  key: 0,
  class: "dg-card__gap"
};
const _hoisted_40 = {
  key: 1,
  class: "dg-card__remark"
};
const _hoisted_41 = {
  key: 2,
  class: "dg-card__flag"
};
const _hoisted_42 = ["onClick"];
const _hoisted_43 = { class: "dg-bubble__text" };
const _hoisted_44 = ["onClick"];
const _hoisted_45 = {
  key: 0,
  class: "dg-lane__pager"
};
const _hoisted_46 = { class: "dg-bulk" };
const _hoisted_47 = { class: "dg-bulk__counts" };
const _hoisted_48 = { class: "dg-bulk__item" };
const _hoisted_49 = { class: "dg-bulk__item" };
const _hoisted_50 = {
  key: 0,
  class: "dg-bulk__hint"
};
const _hoisted_51 = { class: "dg-bulk__actions" };
const _hoisted_52 = { class: "dg-preview" };
const _hoisted_53 = { class: "dg-preview__grid" };
const _hoisted_54 = { class: "dg-metric is-archive" };
const _hoisted_55 = { class: "dg-metric__value" };
const _hoisted_56 = { class: "dg-metric is-gap" };
const _hoisted_57 = { class: "dg-metric__value" };
const _hoisted_58 = { class: "dg-metric is-gap" };
const _hoisted_59 = { class: "dg-metric__value" };
const _hoisted_60 = {
  key: 0,
  class: "dg-skeleton dg-skeleton--rows"
};
const _hoisted_61 = {
  key: 1,
  class: "dg-error"
};
const _hoisted_62 = { class: "dg-error__text" };
const _hoisted_63 = {
  key: 2,
  class: "dg-table"
};
const _hoisted_64 = { class: "dg-table__reason" };
const _hoisted_65 = { key: 0 };
const _hoisted_66 = { class: "dg-gen" };
const _hoisted_67 = { class: "dg-gen__filters" };
const _hoisted_68 = { class: "dg-field" };
const _hoisted_69 = { class: "dg-field" };
const _hoisted_70 = { class: "dg-gen__hint" };
const _hoisted_71 = {
  key: 0,
  class: "dg-skeleton dg-skeleton--rows"
};
const _hoisted_72 = {
  key: 1,
  class: "dg-error"
};
const _hoisted_73 = { class: "dg-error__text" };
const _hoisted_74 = {
  key: 2,
  class: "dg-empty dg-empty--inline"
};
const _hoisted_75 = {
  key: 3,
  class: "dg-table"
};
const _hoisted_76 = { class: "dg-table__reason" };
const _hoisted_77 = {
  key: 0,
  class: "dg-gen__exists"
};
const _hoisted_78 = { key: 1 };
const _hoisted_79 = { class: "dg-panel" };
const _hoisted_80 = { class: "dg-panel__head" };
const _hoisted_81 = { class: "dg-panel__name" };
const _hoisted_82 = { class: "dg-panel__no" };
const _hoisted_83 = { class: "dg-form__readonly" };
const _hoisted_84 = {
  key: 0,
  class: "dg-panel__error"
};
const TABLE = 'lc_yuangongdangan_aqsctrain';
const PER_PAGE = 10;
const BOARD_PER_PAGE = 200;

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
  board: '/api/lc/data-service/dagl_archive_desk_board',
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
    empty: '本年度无建档中档案',
    emptySub: '档案由「生成档案」建档，生成后落在本列'
  },
  {
    key: 'updated',
    name: '已更新',
    empty: '本年度无已更新档案',
    emptySub: '学习记录回写后的档案落在本列'
  },
  {
    key: 'gap',
    name: '缺项待补',
    empty: '没有缺项档案，可直接批量归档',
    emptySub: '证明材料与最近培训时间齐备时不会落本列'
  },
  {
    key: 'archived',
    name: '已归档',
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
const rows = ref([]);
const summary = reactive({
  archiveYear: '',
  totalCnt: 0,
  buildingCnt: 0,
  updatedCnt: 0,
  gapCnt: 0,
  archivedCnt: 0,
  buildingAllCnt: 0,
  updatedAllCnt: 0,
  gapFromBuilding: 0,
  gapFromUpdated: 0,
  missAttachCnt: 0,
  missTrainCnt: 0,
  archivedMissAttach: 0,
  loadedAt: ''
});
const operator = ref('当前账号');
const identityDone = ref(false);
const selected = ref([]);
const lanePage = reactive({ building: 1, updated: 1, gap: 1, archived: 1 });
const gapBubbleId = ref('');
const archiving = ref(false);

const load = reactive({ filters: false, summary: false, board: false });
const err = reactive({ filters: '', summary: '', board: '' });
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

computed(() => load.filters || load.summary || load.board);
const yearOptions = computed(() => years.value.slice());
const plantOptions = computed(() => plants.value.slice());
const plantLabel = computed(() => {
  if (!plant.value) return '全部厂区'
  const hit = plants.value.find((item) => item.value === plant.value);
  return hit ? hit.label : plant.value
});
const pendingCnt = computed(() => num(summary.buildingCnt) + num(summary.updatedCnt) + num(summary.gapCnt));
const boardHint = computed(() => {
  if (err.board) return '本页取数失败，列内容为空；点列内「重试」重取'
  if (num(summary.totalCnt) > rows.value.length) {
    return '共 ' + num(summary.totalCnt) + ' 份，超过单页上限 ' + BOARD_PER_PAGE + '，请缩到单个厂区'
  }
  return ''
});
const selectedRows = computed(() => rows.value.filter((row) => isChecked(row)));
const archivableRows = computed(() => selectedRows.value.filter((row) => laneOfRow(row) !== 'gap' && row.lane !== 'archived'));
const blockedRows = computed(() => selectedRows.value.filter((row) => laneOfRow(row) === 'gap'));

function num(value) {
  const n = Number(value);
  return Number.isFinite(n) ? n : 0
}

function clip(text, size) {
  const body = String(text || '');
  return body.length > size ? body.slice(0, size) + '…' : body || '—'
}

function laneName(key) {
  return LANE_NAMES[key] || key
}

function laneOfRow(row) {
  if (!row) return ''
  if (row.lane) return row.lane
  return laneOfCard({ archiveStatus: row.archiveStatus, attachment: row.attachment, lastTrainTime: row.lastTrainTime })
}

function laneOfCard(card) {
  const status = String((card && card.archiveStatus) || '');
  const missAttach = !card || !card.attachment;
  const missTrain = !card || !card.lastTrainTime;
  if (status === '已归档') return 'archived'
  if (missAttach || missTrain) return 'gap'
  if (status === '已更新') return 'updated'
  return 'building'
}

function gapReasonOf(card) {
  const missAttach = !card || !card.attachment;
  const missTrain = !card || !card.lastTrainTime;
  if (missAttach && missTrain) return '缺证明材料；缺最近培训时间'
  if (missAttach) return '缺证明材料'
  if (missTrain) return '缺最近培训时间'
  return ''
}

function laneRows(key) {
  return rows.value.filter((row) => laneOfRow(row) === key)
}

function laneTotal(key) {
  return laneRows(key).length
}

function laneArchivable(key) {
  return laneRows(key).filter((row) => laneOfRow(row) !== 'gap' && row.lane !== 'archived').length
}

function pagedLane(key) {
  const list = laneRows(key);
  const current = num(lanePage[key]) || 1;
  const start = (current - 1) * PER_PAGE;
  return list.slice(start, start + PER_PAGE)
}

function isChecked(row) {
  return selected.value.indexOf(String(row.id)) >= 0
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
      identityDone.value = true;
      return name
    })
    .catch(() => {
      identityDone.value = true;
      return ''
    })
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
      err.summary = (e && e.message) || '列合计服务失败';
    })
    .finally(() => {
      if (mySeq !== seq) return
      load.summary = false;
    })
}

function loadBoard(mySeq) {
  load.board = true;
  err.board = '';
  return callService(SVC.board, {
    archive_year: year.value || '',
    plant_name: plant.value || '',
    page: 1,
    perPage: BOARD_PER_PAGE
  })
    .then((data) => {
      if (mySeq !== seq) return
      rows.value = pickRows(data).filter((row) => row && row.id);
      Object.keys(lanePage).forEach((key) => {
        lanePage[key] = 1;
      });
      gapBubbleId.value = '';
    })
    .catch((e) => {
      if (mySeq !== seq) return
      err.board = (e && e.message) || '档案列取数失败';
    })
    .finally(() => {
      if (mySeq !== seq) return
      load.board = false;
    })
}

function reloadAll() {
  const mySeq = ++seq;
  return Promise.all([loadSummary(mySeq), loadBoard(mySeq)])
}

function onFilterChange() {
  selected.value = [];
  reloadAll();
}

function refreshAll() {
  selected.value = [];
  const mySeq = ++seq;
  loadFilters().then(() => {
    loadSummary(mySeq);
    loadBoard(mySeq);
  });
}

function toggleSelect(row) {
  if (row.lane === 'gap' || row.lane === 'archived') {
    gapBubbleId.value = row.id;
    return
  }
  const id = String(row.id);
  const index = selected.value.indexOf(id);
  const next = selected.value.slice();
  if (index >= 0) next.splice(index, 1);
  else next.push(id);
  selected.value = next;
}

function selectLane(key) {
  const target = laneRows(key).filter((row) => laneOfRow(row) !== 'gap' && row.lane !== 'archived');
  const ids = target.map((row) => String(row.id));
  const allIn = ids.length > 0 && ids.every((id) => selected.value.indexOf(id) >= 0);
  if (allIn) {
    selected.value = selected.value.filter((id) => ids.indexOf(id) < 0);
    return
  }
  const next = selected.value.slice();
  ids.forEach((id) => {
    if (next.indexOf(id) < 0) next.push(id);
  });
  selected.value = next;
}

function clearSelection() {
  selected.value = [];
  gapBubbleId.value = '';
}

function onCardClick(row) {
  if (row.lane === 'gap') {
    gapBubbleId.value = gapBubbleId.value === row.id ? '' : row.id;
  }
}

function onCardAction(row) {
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
  if (!selected.value.length) {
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
  return callService(SVC.preview, { ids: selected.value.join(',') })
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
      selected.value = [];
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

function patchRow(card) {
  const lane = laneOfCard(card);
  const next = rows.value.map((row) => {
    if (String(row.id) !== String(card.id)) return row
    return Object.assign({}, row, {
      archiveStatus: card.archiveStatus,
      lane,
      gapReason: gapReasonOf(card),
      hasAttachment: card.attachment ? 1 : 0,
      hasTrainTime: card.lastTrainTime ? 1 : 0,
      attachment: card.attachment,
      archiveRemark: card.archiveRemark,
      lastTrainTime: card.lastTrainTime
    })
  });
  rows.value = next;
  const page = num(lanePage[lane]) || 1;
  const count = next.filter((row) => laneOfCard(row) === lane).length;
  const maxPage = Math.max(1, Math.ceil(count / PER_PAGE));
  if (page > maxPage) lanePage[lane] = maxPage;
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
  panel.lastTrainTime = row.lastTrainTime || '';
  panel.remark = '';
  panel.error = '';
  panel.visible = true;
  gapBubbleId.value = '';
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
        if (panel.lastTrainTime) body.last_train_time = panel.lastTrainTime;
        if (panel.attachment) body.attachment = panel.attachment;
      }
      return writeRow(card.id, body)
    })
    .then((res) => readCard(id).then((after) => ({ res, after })))
    .then(({ after }) => {
      patchRow(after);
      panel.saving = false;
      panel.visible = false;
      const mySeq = ++seq;
      loadSummary(mySeq);
      ElMessage.success(panel.mode === 'supplement' ? '已增补，档案备注已记录操作人与时间' : '已补齐，卡片已按当前状态入列');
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
  loadFilters().then(() => {
    loadSummary(mySeq);
    loadBoard(mySeq);
  });
});

onActivated(() => {
  if (!entered) {
    entered = true;
    return
  }
  const mySeq = ++seq;
  loadSummary(mySeq);
  loadBoard(mySeq);
});

nextTick(() => {
  entered = true;
});

return (_ctx, _cache) => {
  const _component_el_option = resolveComponent("el-option");
  const _component_el_select = resolveComponent("el-select");
  const _component_el_button = resolveComponent("el-button");
  const _component_el_checkbox = resolveComponent("el-checkbox");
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
        _cache[22] || (_cache[22] = createElementVNode("h1", { class: "dg-head__title" }, "员工档案归档工作台", -1)),
        _cache[23] || (_cache[23] = createElementVNode("p", { class: "dg-head__sub" }, " 按年度 + 厂区把员工档案分四列推进：勾选跨列批量归档、归档前预演缺项、缺项卡拦截、归档后只增补； 本页是本子系统唯一写库现场，字段级增删改仍回生成台账 ", -1)),
        createElementVNode("div", _hoisted_4, [
          createElementVNode("span", _hoisted_5, "数据截至 " + toDisplayString(summary.loadedAt || '—'), 1),
          createElementVNode("span", _hoisted_6, toDisplayString(year.value || '—') + " 年度", 1),
          createElementVNode("span", _hoisted_7, toDisplayString(plantLabel.value), 1),
          createElementVNode("span", _hoisted_8, " 四列合计 " + toDisplayString(num(summary.totalCnt)) + " 份 · 已归档 " + toDisplayString(num(summary.archivedCnt)) + " · 待归档 " + toDisplayString(pendingCnt.value) + " · 操作人 " + toDisplayString(operator.value), 1)
        ])
      ]),
      createElementVNode("div", _hoisted_9, [
        createElementVNode("label", _hoisted_10, [
          _cache[24] || (_cache[24] = createElementVNode("span", { class: "dg-field__label" }, "年度", -1)),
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
          _cache[25] || (_cache[25] = createElementVNode("span", { class: "dg-field__label" }, "厂区", -1)),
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
          loading: load.summary || load.board,
          onClick: refreshAll
        }, {
          default: withCtx(() => [...(_cache[26] || (_cache[26] = [
            createTextVNode("刷新", -1)
          ]))]),
          _: 1
        }, 8, ["loading"]),
        createVNode(_component_el_button, {
          class: "dg-btn-ghost",
          size: "small",
          disabled: !selected.value.length,
          onClick: _cache[2] || (_cache[2] = $event => (openPreview(false)))
        }, {
          default: withCtx(() => [...(_cache[27] || (_cache[27] = [
            createTextVNode("预演", -1)
          ]))]),
          _: 1
        }, 8, ["disabled"]),
        createVNode(_component_el_button, {
          class: "dg-btn-main",
          size: "small",
          type: "primary",
          loading: archiving.value,
          disabled: !archivableRows.value.length,
          onClick: _cache[3] || (_cache[3] = $event => (openPreview(true)))
        }, {
          default: withCtx(() => [...(_cache[28] || (_cache[28] = [
            createTextVNode(" 批量归档 ", -1)
          ]))]),
          _: 1
        }, 8, ["loading", "disabled"]),
        createVNode(_component_el_button, {
          class: "dg-btn-ghost",
          size: "small",
          onClick: openGen
        }, {
          default: withCtx(() => [...(_cache[29] || (_cache[29] = [
            createTextVNode("生成档案", -1)
          ]))]),
          _: 1
        })
      ])
    ]),
    createElementVNode("section", _hoisted_13, [
      (openBlock(), createElementBlock(Fragment, null, renderList(LANES, (lane) => {
        return createElementVNode("article", {
          key: lane.key,
          class: normalizeClass(["dg-lane", 'is-' + lane.key]),
          "aria-label": lane.name + ' 列'
        }, [
          createElementVNode("header", _hoisted_15, [
            _cache[30] || (_cache[30] = createElementVNode("span", {
              class: "dg-lane__dot",
              "aria-hidden": "true"
            }, null, -1)),
            createElementVNode("h2", _hoisted_16, toDisplayString(lane.name), 1),
            createElementVNode("span", _hoisted_17, toDisplayString(laneTotal(lane.key)), 1),
            (lane.key !== 'archived' && laneArchivable(lane.key))
              ? (openBlock(), createElementBlock("button", {
                  key: 0,
                  class: "dg-lane__all",
                  type: "button",
                  title: '全选本列 ' + laneArchivable(lane.key) + ' 张可归档卡',
                  onClick: $event => (selectLane(lane.key))
                }, " 全选 ", 8, _hoisted_18))
              : (lane.key === 'gap')
                ? (openBlock(), createElementBlock("span", _hoisted_19, "缺项不可勾"))
                : createCommentVNode("", true),
            (lane.key === 'gap')
              ? (openBlock(), createElementBlock("p", _hoisted_20, " 来源：建档中 " + toDisplayString(num(summary.gapFromBuilding)) + " · 已更新 " + toDisplayString(num(summary.gapFromUpdated)), 1))
              : createCommentVNode("", true)
          ]),
          createElementVNode("div", _hoisted_21, [
            (load.board)
              ? (openBlock(), createElementBlock("div", _hoisted_22, [...(_cache[31] || (_cache[31] = [
                  createElementVNode("span", { class: "dg-skeleton__card" }, null, -1),
                  createElementVNode("span", { class: "dg-skeleton__card" }, null, -1),
                  createElementVNode("span", { class: "dg-skeleton__card" }, null, -1)
                ]))]))
              : (err.board)
                ? (openBlock(), createElementBlock("div", _hoisted_23, [
                    _cache[33] || (_cache[33] = createElementVNode("span", {
                      class: "dg-error__icon",
                      "aria-hidden": "true"
                    }, "!", -1)),
                    createElementVNode("p", _hoisted_24, toDisplayString(err.board), 1),
                    createVNode(_component_el_button, {
                      class: "dg-error__btn",
                      size: "small",
                      onClick: reloadAll
                    }, {
                      default: withCtx(() => [...(_cache[32] || (_cache[32] = [
                        createTextVNode("重试", -1)
                      ]))]),
                      _: 1
                    })
                  ]))
                : (!laneRows(lane.key).length)
                  ? (openBlock(), createElementBlock("div", _hoisted_25, [
                      _cache[34] || (_cache[34] = createElementVNode("span", {
                        class: "dg-empty__icon",
                        "aria-hidden": "true"
                      }, "◇", -1)),
                      createElementVNode("p", _hoisted_26, toDisplayString(lane.empty), 1),
                      createElementVNode("p", _hoisted_27, toDisplayString(lane.emptySub), 1)
                    ]))
                  : (openBlock(), createElementBlock("div", _hoisted_28, [
                      (openBlock(true), createElementBlock(Fragment, null, renderList(pagedLane(lane.key), (row) => {
                        return (openBlock(), createElementBlock("div", {
                          key: row.id,
                          class: normalizeClass(["dg-card", {
                'is-checked': isChecked(row),
                'is-gap': row.lane === 'gap',
                'is-archived': row.lane === 'archived'
              }]),
                          title: row.employeeName + ' · ' + row.archiveNo + ' · ' + row.plantName,
                          onClick: $event => (onCardClick(row))
                        }, [
                          createElementVNode("div", _hoisted_30, [
                            (row.lane !== 'archived')
                              ? (openBlock(), createBlock(_component_el_checkbox, {
                                  key: 0,
                                  class: "dg-card__check",
                                  "model-value": isChecked(row),
                                  disabled: row.lane === 'gap',
                                  "aria-label": '选择 ' + row.employeeName,
                                  onChange: $event => (toggleSelect(row)),
                                  onClick: _cache[4] || (_cache[4] = withModifiers(() => {}, ["stop"]))
                                }, null, 8, ["model-value", "disabled", "aria-label", "onChange"]))
                              : createCommentVNode("", true),
                            createElementVNode("span", _hoisted_31, toDisplayString(row.employeeName), 1),
                            createElementVNode("span", _hoisted_32, toDisplayString(row.employeeNo), 1),
                            createElementVNode("span", {
                              class: normalizeClass(["dg-tag", 'is-' + row.lane])
                            }, toDisplayString(laneName(row.lane)), 3)
                          ]),
                          createElementVNode("div", _hoisted_33, [
                            createElementVNode("span", _hoisted_34, [
                              _cache[35] || (_cache[35] = createElementVNode("i", null, "档案号", -1)),
                              createTextVNode(toDisplayString(row.archiveNo), 1)
                            ]),
                            createElementVNode("span", _hoisted_35, [
                              _cache[36] || (_cache[36] = createElementVNode("i", null, "班组", -1)),
                              createTextVNode(toDisplayString(row.teamName || '未填'), 1)
                            ]),
                            createElementVNode("span", _hoisted_36, [
                              _cache[37] || (_cache[37] = createElementVNode("i", null, "学时", -1)),
                              createTextVNode(toDisplayString(num(row.totalHours)) + " h / " + toDisplayString(num(row.finishCourseNum)) + " 门", 1)
                            ]),
                            createElementVNode("span", _hoisted_37, [
                              _cache[38] || (_cache[38] = createElementVNode("i", null, "最近培训", -1)),
                              createTextVNode(toDisplayString(row.lastTrainTime || '—'), 1)
                            ])
                          ]),
                          createElementVNode("div", _hoisted_38, [
                            (row.lane === 'gap')
                              ? (openBlock(), createElementBlock("span", _hoisted_39, toDisplayString(row.gapReason), 1))
                              : (row.lane === 'archived')
                                ? (openBlock(), createElementBlock("span", _hoisted_40, toDisplayString(clip(row.archiveRemark, 24)), 1))
                                : (openBlock(), createElementBlock("span", _hoisted_41, toDisplayString(row.hasAttachment ? '材料已齐' : '待补材料'), 1)),
                            createElementVNode("button", {
                              class: "dg-link",
                              type: "button",
                              onClick: withModifiers($event => (onCardAction(row)), ["stop"])
                            }, toDisplayString(row.lane === 'archived' ? '增补' : row.lane === 'gap' ? '去补缺' : '看字段'), 9, _hoisted_42)
                          ]),
                          (row.lane === 'gap' && gapBubbleId.value === row.id)
                            ? (openBlock(), createElementBlock("div", {
                                key: 0,
                                class: "dg-bubble",
                                onClick: _cache[5] || (_cache[5] = withModifiers(() => {}, ["stop"]))
                              }, [
                                createElementVNode("p", _hoisted_43, toDisplayString(row.gapReason) + "，补后才能归档；归档后只可增补。", 1),
                                createElementVNode("button", {
                                  class: "dg-bubble__btn",
                                  type: "button",
                                  onClick: $event => (openFill(row))
                                }, "去补缺", 8, _hoisted_44)
                              ]))
                            : createCommentVNode("", true)
                        ], 10, _hoisted_29))
                      }), 128))
                    ]))
          ]),
          (laneRows(lane.key).length > PER_PAGE)
            ? (openBlock(), createElementBlock("footer", _hoisted_45, [
                createVNode(_component_el_pagination, {
                  "current-page": lanePage[lane.key],
                  "onUpdate:currentPage": $event => ((lanePage[lane.key]) = $event),
                  "page-size": PER_PAGE,
                  total: laneRows(lane.key).length,
                  layout: "prev, pager, next",
                  small: "",
                  background: ""
                }, null, 8, ["current-page", "onUpdate:currentPage", "total"])
              ]))
            : createCommentVNode("", true)
        ], 10, _hoisted_14)
      }), 64))
    ]),
    createElementVNode("footer", _hoisted_46, [
      createElementVNode("div", _hoisted_47, [
        createElementVNode("span", _hoisted_48, [
          _cache[39] || (_cache[39] = createElementVNode("i", null, "已选", -1)),
          createTextVNode(toDisplayString(selected.value.length) + " 条", 1)
        ]),
        createElementVNode("span", _hoisted_49, [
          _cache[40] || (_cache[40] = createElementVNode("i", null, "可归档", -1)),
          createTextVNode(toDisplayString(archivableRows.value.length) + " 条", 1)
        ]),
        createElementVNode("span", {
          class: normalizeClass(["dg-bulk__item", { 'is-blocked': blockedRows.value.length }])
        }, [
          _cache[41] || (_cache[41] = createElementVNode("i", null, "被拦截", -1)),
          createTextVNode(toDisplayString(blockedRows.value.length) + " 条", 1)
        ], 2),
        (boardHint.value)
          ? (openBlock(), createElementBlock("span", _hoisted_50, toDisplayString(boardHint.value), 1))
          : createCommentVNode("", true)
      ]),
      createElementVNode("div", _hoisted_51, [
        createVNode(_component_el_button, {
          class: "dg-btn-ghost",
          size: "small",
          disabled: !selected.value.length,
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
          disabled: !selected.value.length,
          onClick: _cache[6] || (_cache[6] = $event => (openPreview(false)))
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
          disabled: !archivableRows.value.length,
          onClick: _cache[7] || (_cache[7] = $event => (openPreview(true)))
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
      "onUpdate:modelValue": _cache[10] || (_cache[10] = $event => ((preview.visible) = $event)),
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
          onClick: _cache[9] || (_cache[9] = $event => (preview.visible = false))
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
        createElementVNode("div", _hoisted_52, [
          createElementVNode("div", _hoisted_53, [
            createElementVNode("div", _hoisted_54, [
              _cache[45] || (_cache[45] = createElementVNode("span", { class: "dg-metric__label" }, "将归档", -1)),
              createElementVNode("strong", _hoisted_55, toDisplayString(preview.n), 1),
              _cache[46] || (_cache[46] = createElementVNode("span", { class: "dg-metric__unit" }, "条", -1))
            ]),
            createElementVNode("div", _hoisted_56, [
              _cache[47] || (_cache[47] = createElementVNode("span", { class: "dg-metric__label" }, "缺证明材料", -1)),
              createElementVNode("strong", _hoisted_57, toDisplayString(preview.m), 1),
              _cache[48] || (_cache[48] = createElementVNode("span", { class: "dg-metric__unit" }, "条", -1))
            ]),
            createElementVNode("div", _hoisted_58, [
              _cache[49] || (_cache[49] = createElementVNode("span", { class: "dg-metric__label" }, "缺最近培训时间", -1)),
              createElementVNode("strong", _hoisted_59, toDisplayString(preview.k), 1),
              _cache[50] || (_cache[50] = createElementVNode("span", { class: "dg-metric__unit" }, "条", -1))
            ])
          ]),
          _cache[56] || (_cache[56] = createElementVNode("p", { class: "dg-preview__tip" }, "口径：n 为可写入条数，m/k 为勾选行里缺材料/缺时间的条数（同一条可两项都缺，故 m+k 可能大于 n）。", -1)),
          (preview.loading)
            ? (openBlock(), createElementBlock("div", _hoisted_60, [...(_cache[51] || (_cache[51] = [
                createElementVNode("span", { class: "dg-skeleton__row" }, null, -1),
                createElementVNode("span", { class: "dg-skeleton__row" }, null, -1)
              ]))]))
            : (preview.error)
              ? (openBlock(), createElementBlock("div", _hoisted_61, [
                  _cache[53] || (_cache[53] = createElementVNode("span", { class: "dg-error__icon" }, "!", -1)),
                  createElementVNode("p", _hoisted_62, toDisplayString(preview.error), 1),
                  createVNode(_component_el_button, {
                    class: "dg-error__btn",
                    size: "small",
                    onClick: _cache[8] || (_cache[8] = $event => (runPreview(preview.thenArchive)))
                  }, {
                    default: withCtx(() => [...(_cache[52] || (_cache[52] = [
                      createTextVNode("重试", -1)
                    ]))]),
                    _: 1
                  })
                ]))
              : (openBlock(), createElementBlock("table", _hoisted_63, [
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
                        createElementVNode("td", _hoisted_64, toDisplayString(num(row.canArchive) === 1 ? '可归档' : row.blockReason), 1)
                      ], 2))
                    }), 128)),
                    (!preview.rows.length)
                      ? (openBlock(), createElementBlock("tr", _hoisted_65, [...(_cache[54] || (_cache[54] = [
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
      "onUpdate:modelValue": _cache[14] || (_cache[14] = $event => ((gen.visible) = $event)),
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
          onClick: _cache[13] || (_cache[13] = $event => (gen.visible = false))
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
        createElementVNode("div", _hoisted_66, [
          createElementVNode("div", _hoisted_67, [
            createElementVNode("label", _hoisted_68, [
              _cache[59] || (_cache[59] = createElementVNode("span", { class: "dg-field__label" }, "年度", -1)),
              createVNode(_component_el_select, {
                modelValue: gen.year,
                "onUpdate:modelValue": _cache[11] || (_cache[11] = $event => ((gen.year) = $event)),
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
            createElementVNode("label", _hoisted_69, [
              _cache[60] || (_cache[60] = createElementVNode("span", { class: "dg-field__label" }, "归属厂区", -1)),
              createVNode(_component_el_select, {
                modelValue: gen.plant,
                "onUpdate:modelValue": _cache[12] || (_cache[12] = $event => ((gen.plant) = $event)),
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
            createElementVNode("span", _hoisted_70, "已存在 " + toDisplayString(gen.exists) + " 条；同年度同账号不重复生成", 1)
          ]),
          (gen.loading)
            ? (openBlock(), createElementBlock("div", _hoisted_71, [...(_cache[61] || (_cache[61] = [
                createElementVNode("span", { class: "dg-skeleton__row" }, null, -1),
                createElementVNode("span", { class: "dg-skeleton__row" }, null, -1)
              ]))]))
            : (gen.error)
              ? (openBlock(), createElementBlock("div", _hoisted_72, [
                  _cache[63] || (_cache[63] = createElementVNode("span", { class: "dg-error__icon" }, "!", -1)),
                  createElementVNode("p", _hoisted_73, toDisplayString(gen.error), 1),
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
                ? (openBlock(), createElementBlock("div", _hoisted_74, [...(_cache[64] || (_cache[64] = [
                    createElementVNode("span", { class: "dg-empty__icon" }, "◇", -1),
                    createElementVNode("p", { class: "dg-empty__title" }, "本年度没有待建档对象", -1),
                    createElementVNode("p", { class: "dg-empty__sub" }, "有学习记录但未建档的账号为 0 条，重复生成不会新增第二条", -1)
                  ]))]))
                : (openBlock(), createElementBlock("table", _hoisted_75, [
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
                          createElementVNode("td", _hoisted_76, [
                            (num(row.existsCnt) > 0)
                              ? (openBlock(), createElementBlock("span", _hoisted_77, "已存在，跳过"))
                              : (openBlock(), createElementBlock("span", _hoisted_78, "待生成（状态建中）"))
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
      "onUpdate:modelValue": _cache[19] || (_cache[19] = $event => ((panel.visible) = $event)),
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
          onClick: _cache[18] || (_cache[18] = $event => (panel.visible = false))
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
        createElementVNode("div", _hoisted_79, [
          createElementVNode("div", _hoisted_80, [
            createElementVNode("span", _hoisted_81, toDisplayString(panel.row.employeeName), 1),
            createElementVNode("span", _hoisted_82, toDisplayString(panel.row.employeeNo), 1),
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
                        "onUpdate:modelValue": _cache[15] || (_cache[15] = $event => ((panel.lastTrainTime) = $event)),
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
                    "onUpdate:modelValue": _cache[16] || (_cache[16] = $event => ((panel.attachment) = $event)),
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
                        "onUpdate:modelValue": _cache[17] || (_cache[17] = $event => ((panel.remark) = $event)),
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
                  createElementVNode("p", _hoisted_83, toDisplayString(panel.row.archiveRemark || '（空）'), 1)
                ]),
                _: 1
              })
            ]),
            _: 1
          }),
          (panel.error)
            ? (openBlock(), createElementBlock("p", _hoisted_84, toDisplayString(panel.error), 1))
            : createCommentVNode("", true)
        ])
      ]),
      _: 1
    }, 8, ["modelValue", "title"]),
    createVNode(_component_el_dialog, {
      modelValue: formView.visible,
      "onUpdate:modelValue": _cache[21] || (_cache[21] = $event => ((formView.visible) = $event)),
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
              onSuccess: _cache[20] || (_cache[20] = $event => (formView.visible = false))
            }, null, 8, ["path", "mode", "id"]))
          : createCommentVNode("", true)
      ]),
      _: 1
    }, 8, ["modelValue"])
  ]))
}
}

};
const Page = /*#__PURE__*/_export_sfc(_sfc_main, [['__scopeId',"data-v-f9150a52"]]);

export { Page, Page as default };
