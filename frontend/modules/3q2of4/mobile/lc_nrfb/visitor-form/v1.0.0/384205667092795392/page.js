const { ref, reactive, onMounted, resolveComponent, openBlock, createElementBlock, createElementVNode, createTextVNode, toDisplayString, createCommentVNode, createVNode, withCtx, Fragment, renderList, normalizeClass, createBlock, withModifiers  } = window.__HC_VUE__ || {};
const { useRoute, useRouter  } = window.__HC_VUE_ROUTER__ || {};

const _export_sfc = (sfc, props) => {
  const target = sfc.__vccOpts || sfc;
  for (const [key, val] of props) {
    target[key] = val;
  }
  return target;
};

const _hoisted_1 = { class: "vmlf-page" };
const _hoisted_2 = { class: "vmlf-back-row" };
const _hoisted_3 = {
  key: 0,
  class: "vmlf-breadcrumb"
};
const _hoisted_4 = {
  key: 0,
  class: "vmlf-tip"
};
const _hoisted_5 = {
  key: 1,
  class: "vmlf-tip"
};
const _hoisted_6 = { class: "vmlf-card" };
const _hoisted_7 = { class: "vmlf-title" };
const _hoisted_8 = {
  key: 0,
  class: "vmlf-subtitle"
};
const _hoisted_9 = { class: "vmlf-meta-row" };
const _hoisted_10 = { key: 0 };
const _hoisted_11 = { class: "vmlf-card" };
const _hoisted_12 = { class: "vmlf-text" };
const _hoisted_13 = { class: "vmlf-sec" };
const _hoisted_14 = { class: "vmlf-info-grid" };
const _hoisted_15 = { class: "vmlf-info-label" };
const _hoisted_16 = { class: "vmlf-info-value" };
const _hoisted_17 = {
  key: 0,
  class: "vmlf-sec"
};
const _hoisted_18 = ["src"];
const _hoisted_19 = {
  key: 1,
  class: "vmlf-text"
};
const _hoisted_20 = {
  key: 1,
  class: "vmlf-sec"
};
const _hoisted_21 = ["src"];
const _hoisted_22 = {
  key: 1,
  class: "vmlf-text"
};
const _hoisted_23 = {
  key: 2,
  class: "vmlf-sec vmlf-swipe-wrap"
};
const _hoisted_24 = ["src", "onClick"];
const _hoisted_25 = {
  key: 3,
  class: "vmlf-sec"
};
const _hoisted_26 = ["innerHTML"];
const _hoisted_27 = {
  key: 4,
  class: "vmlf-sec vmlf-attach-sec"
};
const _hoisted_28 = { class: "vmlf-file-list" };
const _hoisted_29 = { class: "vmlf-file-icon" };
const _hoisted_30 = { class: "vmlf-file-info" };
const _hoisted_31 = { class: "vmlf-file-name" };
const _hoisted_32 = {
  key: 0,
  class: "vmlf-file-size"
};
const _hoisted_33 = ["onClick"];
const _hoisted_34 = ["onClick"];
const _hoisted_35 = ["href"];
const _hoisted_36 = { class: "vmlf-preview" };
const _hoisted_37 = { class: "vmlf-preview-head" };
const _hoisted_38 = { class: "vmlf-preview-name" };
const _hoisted_39 = { class: "vmlf-preview-body" };
const _hoisted_40 = ["src"];
const _hoisted_41 = ["src"];
const _hoisted_42 = ["src"];
const _hoisted_43 = ["src"];
const appId = '3q2of4';
const portalName = '';
const MODULE_NAME = '内容发布';
const DETAIL_SERVICE = 'visitor_lc_nrfb_detail';
const FILES_SERVICE = 'visitor_lc_nrfb_files';
// 需要展示文件名/大小的附件列（值非空时异步联查 sys_file 回填 <col>Names / <col>Sizes）
const TITLE_FIELD = 'title';
const CAT_FIELD = 'category_id';
const CAT_NAME_FIELD = 'category_idName';

const _sfc_main = {
  __name: 'Page',
  setup(__props) {

const { showToast  } = window.vant || {};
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


const route = useRoute();
const router = useRouter();

const apiUrl = (path) => (window.__HC_API_URL__ ? window.__HC_API_URL__(path) : path);
const FILE_COLS = ["attachment"];
const GRID_COLS = [{"columnName":"content_type","label":"内容类型","componentType":"select"},{"columnName":"source","label":"来源","componentType":"input"},{"columnName":"author","label":"作者","componentType":"input"},{"columnName":"publish_date","label":"发布日期","componentType":"date-picker"},{"columnName":"view_count","label":"浏览量","componentType":"input-number"},{"columnName":"audit_state","label":"审核状态","componentType":"select"},{"columnName":"link_url","label":"外链地址","componentType":"input"},{"columnName":"resource_url","label":"资源链接","componentType":"input"}];
const TEXTAREA_COLS = [{"columnName":"summary","label":"内容摘要","componentType":"textarea"}];
const SIMPLE_COLS = [{"columnName":"is_top","label":"是否置顶","componentType":"switch"},{"columnName":"is_recommend","label":"是否推荐","componentType":"switch"}];
const TABS = [];

const detail = ref(null);
const loading = ref(false);
const tabRows = reactive({});
const tabLoading = reactive({});
const imgPreviewVisible = ref(false);
const imgPreviewList = ref([]);
const imgPreviewIndex = ref(0);

/* ---------- 通用工具 ---------- */
function fmtDate(v) {
  if (v == null || v === '') return '--';
  const s = String(v);
  return s.length > 10 ? s.slice(0, 10) : s;
}
function fmtSwitch(v) {
  const sv = String(v == null ? '' : v).toLowerCase();
  if (sv === '1' || sv === 'true') return '是';
  if (sv === '0' || sv === 'false' || sv === '') return '否';
  return String(v);
}
function fmtSize(bytes) {
  const n = Number(bytes);
  if (bytes == null || bytes === '' || isNaN(n) || n <= 0) return '';
  if (n < 1024) return n + ' B';
  if (n < 1024 * 1024) return (n / 1024).toFixed(1) + ' KB';
  if (n < 1024 * 1024 * 1024) return (n / (1024 * 1024)).toFixed(1) + ' MB';
  return (n / (1024 * 1024 * 1024)).toFixed(2) + ' GB';
}
const MEDIA_TYPES = ['upload', 'upload-file', 'file', 'upload-image', 'image', 'image-upload', 'audio', 'video'];
const SELECT_TYPES = ['select', 'radio', 'cascader', 'tree-select', 'transfer', 'checkbox', 'checkbox-group', 'dept'];
const DATE_TYPES = ['date-picker', 'time-picker', 'time-select', 'datetime'];
function fmtCell(c, row) {
  const raw = row[c.columnName];
  if (MEDIA_TYPES.indexOf(c.componentType) >= 0) return hasMediaVal(raw) ? '有' : '-';
  if (c.componentType === 'switch') return fmtSwitch(raw);
  if (raw == null || raw === '') {
    const nv = row[c.columnName + 'Name'];
    return nv != null && nv !== '' ? nv : '-';
  }
  if (SELECT_TYPES.indexOf(c.componentType) >= 0) {
    const nv = row[c.columnName + 'Name'];
    return nv != null && nv !== '' ? nv : raw;
  }
  if (DATE_TYPES.indexOf(c.componentType) >= 0) return fmtDate(raw);
  return raw;
}
function infoIconOf(c) {
  const t = c && c.componentType ? String(c.componentType) : '';
  if (DATE_TYPES.indexOf(t) >= 0) return 'fa-solid fa-calendar-days';
  if (SELECT_TYPES.indexOf(t) >= 0) return 'fa-solid fa-tag';
  if (t === 'switch') return 'fa-solid fa-toggle-on';
  return 'fa-solid fa-circle-info';
}
function hasMediaVal(val) {
  if (val == null) return false;
  const s = String(val).trim();
  if (s === '' || s === '[]' || s === '{}' || s === 'null' || s === 'undefined') return false;
  return true;
}
function looksUrl(u) {
  return /^(https?:)?\/\//.test(u) || /^data:/.test(u) || /^\/profile\//.test(u) || /^\/common\//.test(u) || /^\/lowCode\//.test(u);
}
function parseItems(val) {
  if (val == null || val === '') return [];
  const s = String(val).trim();
  if (s.startsWith('[')) {
    try {
      const arr = JSON.parse(s);
      if (Array.isArray(arr)) return arr;
      return [];
    } catch (e) { return []; }
  }
  if (s.startsWith('{')) {
    try { return [JSON.parse(s)]; } catch (e) { return []; }
  }
  return [];
}
function toMediaUrl(id) {
  return '/lowCode/file/preview?id=' + id + '&appId=' + appId;
}
function urlsOf(val) {
  if (val == null) return [];
  const s = String(val).trim();
  if (looksUrl(s)) return [s];
  // 纯文件 ID（业务表存 sys_file 雪花 ID）：映射为流接口地址
  if (/^\d+$/.test(s)) return [toMediaUrl(s)];
  // 平台上传组件多值格式：逗号分隔的 ID/URL 串（多图）
  if (s.indexOf(',') > -1) return s.split(',').map(t => t.trim()).filter(Boolean).map(t => (looksUrl(t) ? t : (/^\d+$/.test(t) ? toMediaUrl(t) : ''))).filter(Boolean);
  const arr = parseItems(val);
  return arr.map(it => {
    if (it == null) return '';
    if (typeof it === 'string') {
      const t = it.trim();
      return looksUrl(t) ? t : (/^\d+$/.test(t) ? toMediaUrl(t) : '');
    }
    if (typeof it === 'number') return toMediaUrl(String(it));
    return it.url || it.src || it.fileUrl || '';
  }).filter(Boolean);
}
function mediaUrlOf(val) {
  const arr = urlsOf(val);
  return arr.length > 0 ? arr[0] : '';
}
function filesOf(detail, col) {
  if (detail == null) return [];
  const val = detail[col];
  // 附件 ID/文件名/大小由 loadAttachNames 异步回填（|| 分隔、与业务存储同序）
  const idsArr = (detail[col + 'Ids'] ? String(detail[col + 'Ids']).split('||') : []).map(s => s.trim()).filter(Boolean);
  const names = (detail[col + 'Names'] ? String(detail[col + 'Names']).split('||') : []).map(n => n.trim()).filter(Boolean);
  const sizesArr = (detail[col + 'Sizes'] != null && detail[col + 'Sizes'] !== '' ? String(detail[col + 'Sizes']).split('||') : []);
  const sizeOf = (i) => {
    const t = sizesArr[i];
    return t != null && t !== '' && !isNaN(Number(t)) ? Number(t) : null;
  };
  const fallback = (i) => ({ id: idsArr[i] || '', name: names[i] || ('附件' + (i + 1)), size: sizeOf(i) });
  const arr = parseItems(val);
  if (arr.length === 0) {
    const s = String(val == null ? '' : val).trim();
    if (!s) return [];
    if (looksUrl(s)) {
      return [{ name: decodeURIComponent(s.split('/').pop() || s), url: s }];
    }
    // 纯文件 ID 或逗号分隔多 ID（平台上传组件保存格式）：与联表文件名配对展示（避免页面直接暴露 ID）
    if (/^\d+(\s*,\s*\d+)*$/.test(s)) {
      const parts = s.split(',').map(t => t.trim()).filter(Boolean);
      return parts.map((id, i) => ({ id: id, name: names[i] || '附件' + (i + 1), size: sizeOf(i) }));
    }
    return [{ name: s }];
  }
  return arr.map((it, i) => {
    if (it == null) return fallback(i);
    if (typeof it === 'string') {
      const t = it.trim();
      if (/^\d+$/.test(t)) return { id: t, name: fallback(i).name, size: sizeOf(i) };
      const u = looksUrl(t) ? t : '';
      return { name: u ? decodeURIComponent(u.split('/').pop() || u) : t, url: u, size: sizeOf(i) };
    }
    if (typeof it === 'number') return { id: String(it), name: fallback(i).name, size: sizeOf(i) };
    const u = it.url || it.src || it.fileUrl || '';
    const fid = it.id != null ? String(it.id) : '';
    return { name: it.name || it.fileName || (u ? decodeURIComponent(u.split('/').pop() || u) : fallback(i).name), url: u, ...(fid ? { id: fid } : {}), size: sizeOf(i) };
  });
}
/* ---------- 附件预览 / 下载 ---------- */
const MIME_MAP = {
  png: 'image/png', jpg: 'image/jpeg', jpeg: 'image/jpeg', gif: 'image/gif', bmp: 'image/bmp', webp: 'image/webp', svg: 'image/svg+xml', ico: 'image/x-icon',
  mp3: 'audio/mpeg', wav: 'audio/wav', ogg: 'audio/ogg', m4a: 'audio/mp4', aac: 'audio/aac', flac: 'audio/flac',
  mp4: 'video/mp4', webm: 'video/webm', mov: 'video/quicktime', m4v: 'video/mp4', avi: 'video/x-msvideo', mkv: 'video/x-matroska',
  pdf: 'application/pdf', txt: 'text/plain', md: 'text/markdown', log: 'text/plain', json: 'application/json', xml: 'application/xml', csv: 'text/csv', html: 'text/html', htm: 'text/html',
  doc: 'application/msword', docx: 'application/vnd.openxmlformats-officedocument.wordprocessingml.document',
  xls: 'application/vnd.ms-excel', xlsx: 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet',
  ppt: 'application/vnd.ms-powerpoint', pptx: 'application/vnd.openxmlformats-officedocument.presentationml.presentation',
  zip: 'application/zip', rar: 'application/x-rar-compressed', '7z': 'application/x-7z-compressed', gz: 'application/gzip'
};
function mimeOf(ext) {
  return MIME_MAP[String(ext || '').toLowerCase()] || 'application/octet-stream';
}
// 支持在线预览的扩展名 → 渲染方式（不在表内仅可下载）
const PREVIEW_KINDS = {
  image: ['png', 'jpg', 'jpeg', 'gif', 'bmp', 'webp', 'svg', 'ico'],
  video: ['mp4', 'webm', 'mov', 'm4v', 'avi', 'mkv'],
  audio: ['mp3', 'wav', 'ogg', 'm4a', 'aac', 'flac'],
  iframe: ['pdf', 'txt', 'md', 'log', 'json', 'xml', 'csv', 'html', 'htm']
};
function fileKindOf(name) {
  const ext = String((name || '').split('.').pop() || '').toLowerCase();
  const kinds = Object.keys(PREVIEW_KINDS);
  for (let i = 0; i < kinds.length; i++) {
    if (PREVIEW_KINDS[kinds[i]].indexOf(ext) >= 0) return kinds[i];
  }
  return '';
}
function fileIconOf(name) {
  const ext = String((name || '').split('.').pop() || '').toLowerCase();
  if (ext === 'pdf') return 'fa-solid fa-file-pdf';
  if (['doc', 'docx'].indexOf(ext) >= 0) return 'fa-solid fa-file-word';
  if (['xls', 'xlsx', 'csv'].indexOf(ext) >= 0) return 'fa-solid fa-file-excel';
  if (['ppt', 'pptx'].indexOf(ext) >= 0) return 'fa-solid fa-file-powerpoint';
  if (['png', 'jpg', 'jpeg', 'gif', 'bmp', 'webp', 'svg', 'ico'].indexOf(ext) >= 0) return 'fa-solid fa-file-image';
  if (['mp4', 'webm', 'mov', 'm4v', 'avi', 'mkv'].indexOf(ext) >= 0) return 'fa-solid fa-file-video';
  if (['mp3', 'wav', 'ogg', 'm4a', 'aac', 'flac'].indexOf(ext) >= 0) return 'fa-solid fa-file-audio';
  if (['zip', 'rar', '7z', 'gz'].indexOf(ext) >= 0) return 'fa-solid fa-file-zipper';
  return 'fa-solid fa-file';
}
const previewVisible = ref(false);
const previewState = ref({ name: '', url: '', kind: '' });
const previewFile = async (fl) => {
  if (!fl || !fl.id) return;
  const kind = fileKindOf(fl.name);
  if (!kind) {
    if (showToast) showToast('该文件类型暂不支持在线预览，请使用下载');
    return;
  }
  try {
    // 游客下载接口被权限拦截，改用匿名 preview 流 + Blob 前端组装
    const resp = await fetch(toMediaUrl(fl.id));
    if (!resp.ok) {
      if (showToast) showToast('文件读取失败，请稍后重试');
      return;
    }
    const buf = await resp.arrayBuffer();
    if (previewState.value.url) URL.revokeObjectURL(previewState.value.url);
    const blob = new Blob([buf], { type: mimeOf(String(fl.name).split('.').pop()) });
    previewState.value = { name: fl.name || '', url: URL.createObjectURL(blob), kind: kind };
    previewVisible.value = true;
  } catch (e) {
    console.error('预览加载失败:', e);
    if (showToast) showToast('预览加载失败，请稍后重试');
  }
};
const closePreview = () => {
  previewVisible.value = false;
  if (previewState.value.url) {
    URL.revokeObjectURL(previewState.value.url);
    previewState.value.url = '';
  }
};
const downloadFile = async (fl) => {
  if (!fl || !fl.id) return;
  const name = fl.name || ('附件_' + fl.id);
  try {
    // 匿名 preview 流转 Blob 触发浏览器下载（download 接口对游客 403）
    const resp = await fetch(toMediaUrl(fl.id));
    if (!resp.ok) {
      if (showToast) showToast('文件获取失败，请稍后重试');
      return;
    }
    const blob = new Blob([await resp.arrayBuffer()], { type: mimeOf(String(name).split('.').pop()) });
    const objUrl = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = objUrl;
    a.download = name;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    setTimeout(() => URL.revokeObjectURL(objUrl), 2000);
  } catch (e) {
    console.error('下载失败:', e);
    if (showToast) showToast('下载失败，请稍后重试');
  }
};
const openImgPreview = (urls, idx) => {
  imgPreviewList.value = Array.isArray(urls) ? urls : [];
  imgPreviewIndex.value = idx || 0;
  imgPreviewVisible.value = true;
};

/* ---------- 数据加载 ---------- */
async function requestService(code, body) {
  const resp = await fetch(apiUrl('/api/lc/data-service/' + code), {
    method: 'POST',
    headers: { 'Content-Type': 'application/json', 'X-App-Id': appId },
    body: JSON.stringify(body || {})
  });
  const json = await resp.json();
  if (json && json.code !== 200) throw new Error((json && json.msg) || '接口异常');
  return json && (json.data !== undefined ? json.data : json);
}
const fetchDetail = async () => {
  const id = route.query.id;
  if (id == null || id === '') {
    if (showToast) showToast('缺少记录 ID');
    return;
  }
  loading.value = true;
  try {
    const data = await requestService(DETAIL_SERVICE, { id: id });
    detail.value = (Array.isArray(data) ? data[0] : (data && data.rows ? data.rows[0] : (data && data.id != null ? data : null))) || null;
    if (detail.value) {
      document.title = (detail.value[TITLE_FIELD] || MODULE_NAME) + (portalName ? ' - ' + portalName : '');
      loadAttachNames();
      TABS.forEach(tb => { loadTab(tb); });
    }
  } catch (e) {
    console.error('详情加载失败:', e);
    if (showToast) showToast('数据加载失败，请稍后重试');
  } finally {
    loading.value = false;
  }
};
const loadAttachNames = async () => {
  const row = detail.value;
  if (!row) return;
  try {
    for (const col of FILE_COLS) {
      const raw = row[col];
      if (raw == null || raw === '') continue;
      // 附件可能是单 ID、逗号串或 JSON 数组串，统一拆出 ID 列表
      const ids = String(raw).replace(/[\[\]"]/g, '').split(',').map(s => s.trim()).filter(Boolean);
      if (!ids.length) continue;
      const fileData = await requestService(FILES_SERVICE, { ids: ids.join(',') });
      const list = Array.isArray(fileData) ? fileData : ((fileData && fileData.rows) || []);
      const byId = {};
      (Array.isArray(list) ? list : []).forEach(f => { if (f && f.id != null) byId[String(f.id)] = { name: f.original_name || '', size: f.file_size != null ? f.file_size : '' }; });
      // 按业务存储顺序回填文件 ID / 文件名 / 文件大小（filesOf 依赖 detail.<col>Ids / <col>Names / <col>Sizes）
      const pairs = ids.map(id => (byId[id] ? { id: id, name: byId[id].name, size: byId[id].size } : null)).filter(Boolean);
      if (pairs.length && detail.value) {
        detail.value[col + 'Ids'] = pairs.map(p => p.id).join('||');
        detail.value[col + 'Names'] = pairs.map(p => p.name).join('||');
        detail.value[col + 'Sizes'] = pairs.map(p => (p.size == null ? '' : String(p.size))).join('||');
      }
    }
  } catch (e) {
    console.error('附件名加载失败:', e);
  }
};
const loadTab = async (tb) => {
  if (!detail.value) return;
  tabRows[tb.columnName] = [];
  tabLoading[tb.columnName] = true;
  try {
    const ids = detail.value[tb.columnName];
    if (ids == null || ids === '') return;
    const data = await requestService(tb.service, { ids: String(ids) });
    const list = Array.isArray(data) ? data : ((data && data.rows) || []);
    tabRows[tb.columnName] = Array.isArray(list) ? list : [];
  } catch (e) {
    console.error('选项卡加载失败:', tb.columnName, e);
    tabRows[tb.columnName] = [];
  } finally {
    tabLoading[tb.columnName] = false;
  }
};
const goBack = () => {
  const p = route.path.replace(/\/visitor-form(\/|\?.*)?$/, '/visitor-list');
  if (window.history.length > 1) {
    router.back();
  } else {
    router.push({ path: p });
  }
};
onMounted(() => {
  if (!document.title || document.title.indexOf(MODULE_NAME) < 0) document.title = MODULE_NAME + ('');
  fetchDetail();
});

return (_ctx, _cache) => {
  const _component_van_button = resolveComponent("van-button");
  const _component_van_swipe_item = resolveComponent("van-swipe-item");
  const _component_van_swipe = resolveComponent("van-swipe");
  const _component_van_image_preview = resolveComponent("van-image-preview");
  const _component_van_popup = resolveComponent("van-popup");

  return (openBlock(), createElementBlock("div", _hoisted_1, [
    createElementVNode("div", _hoisted_2, [
      createElementVNode("span", {
        class: "vmlf-back",
        onClick: goBack
      }, [...(_cache[3] || (_cache[3] = [
        createElementVNode("i", { class: "fa-solid fa-arrow-left" }, null, -1),
        createTextVNode(" 返回列表", -1)
      ]))]),
      (detail.value)
        ? (openBlock(), createElementBlock("span", _hoisted_3, [
            _cache[4] || (_cache[4] = createElementVNode("i", { class: "fa-solid fa-folder-open" }, null, -1)),
            createTextVNode(" " + toDisplayString(detail.value[CAT_NAME_FIELD] || detail.value[CAT_FIELD] || '全部'), 1)
          ]))
        : createCommentVNode("", true)
    ]),
    (loading.value)
      ? (openBlock(), createElementBlock("div", _hoisted_4, [...(_cache[5] || (_cache[5] = [
          createElementVNode("i", { class: "fa-solid fa-spinner fa-spin" }, null, -1),
          createTextVNode(" 数据加载中...", -1)
        ]))]))
      : (!detail.value)
        ? (openBlock(), createElementBlock("div", _hoisted_5, [
            _cache[7] || (_cache[7] = createElementVNode("i", { class: "fa-solid fa-circle-exclamation" }, null, -1)),
            _cache[8] || (_cache[8] = createTextVNode(" 未找到相关数据 ", -1)),
            createVNode(_component_van_button, {
              type: "primary",
              size: "small",
              round: "",
              onClick: goBack
            }, {
              default: withCtx(() => [...(_cache[6] || (_cache[6] = [
                createTextVNode("返回列表", -1)
              ]))]),
              _: 1
            })
          ]))
        : (openBlock(), createElementBlock(Fragment, { key: 2 }, [
            createElementVNode("div", _hoisted_6, [
              createElementVNode("h1", _hoisted_7, toDisplayString(detail.value['title'] || '内容发布'), 1),
              (detail.value['subtitle'])
                ? (openBlock(), createElementBlock("p", _hoisted_8, toDisplayString(detail.value['subtitle']), 1))
                : createCommentVNode("", true),
              createElementVNode("div", _hoisted_9, [
                (openBlock(), createElementBlock("span", _hoisted_10, [
                      _cache[9] || (_cache[9] = createElementVNode("i", { class: "fa-solid fa-folder-open" }, null, -1)),
                      createTextVNode(" " + toDisplayString(detail.value[CAT_NAME_FIELD] || detail.value[CAT_FIELD] || '-'), 1)
                    ]))
                  ,
                createElementVNode("span", null, [
                  _cache[10] || (_cache[10] = createElementVNode("i", { class: "fa-regular fa-clock" }, null, -1)),
                  createTextVNode(" " + toDisplayString(fmtDate(detail.value.create_time)), 1)
                ]),
                (openBlock(), createElementBlock(Fragment, null, renderList(GRID_COLS, (c, gi) => {
                  return createElementVNode("span", {
                    key: gi,
                    class: "vmlf-meta-item"
                  }, [
                    createElementVNode("i", {
                      class: normalizeClass(infoIconOf(c))
                    }, null, 2),
                    createTextVNode(" " + toDisplayString(fmtCell(c, detail.value)), 1)
                  ])
                }), 64))
              ])
            ]),
            createElementVNode("div", _hoisted_11, [
              (openBlock(), createElementBlock(Fragment, null, renderList(TEXTAREA_COLS, (c, si) => {
                return createElementVNode("div", {
                  key: 'ta' + si,
                  class: "vmlf-sec"
                }, [
                  createElementVNode("div", _hoisted_12, toDisplayString(detail.value[c.columnName] || '-'), 1)
                ])
              }), 64)),
              createElementVNode("div", _hoisted_13, [
                createElementVNode("div", _hoisted_14, [
                  (openBlock(), createElementBlock(Fragment, null, renderList(SIMPLE_COLS, (c, gi) => {
                    return createElementVNode("div", {
                      key: 's' + gi,
                      class: "vmlf-info-item"
                    }, [
                      createElementVNode("span", _hoisted_15, toDisplayString(c.label), 1),
                      createElementVNode("span", _hoisted_16, toDisplayString(fmtCell(c, detail.value)), 1)
                    ])
                  }), 64))
                ])
              ]),
              (hasMediaVal(detail.value['video_file']))
                ? (openBlock(), createElementBlock("div", _hoisted_17, [
                    (mediaUrlOf(detail.value['video_file']))
                      ? (openBlock(), createElementBlock("video", {
                          key: 0,
                          src: mediaUrlOf(detail.value['video_file']),
                          controls: "",
                          class: "vmlf-player"
                        }, null, 8, _hoisted_18))
                      : (openBlock(), createElementBlock("div", _hoisted_19, toDisplayString(detail.value['video_file']), 1))
                  ]))
                : createCommentVNode("", true),
              (hasMediaVal(detail.value['audio_file']))
                ? (openBlock(), createElementBlock("div", _hoisted_20, [
                    (mediaUrlOf(detail.value['audio_file']))
                      ? (openBlock(), createElementBlock("audio", {
                          key: 0,
                          src: mediaUrlOf(detail.value['audio_file']),
                          controls: "",
                          class: "vmlf-player vmlf-audio"
                        }, null, 8, _hoisted_21))
                      : (openBlock(), createElementBlock("div", _hoisted_22, toDisplayString(detail.value['audio_file']), 1))
                  ]))
                : createCommentVNode("", true),
              (urlsOf(detail.value['cover_image']).length > 0)
                ? (openBlock(), createElementBlock("div", _hoisted_23, [
                    createVNode(_component_van_swipe, {
                      autoplay: 4000,
                      "indicator-color": "#ffffff",
                      class: "vmlf-swipe"
                    }, {
                      default: withCtx(() => [
                        (openBlock(true), createElementBlock(Fragment, null, renderList(urlsOf(detail.value['cover_image']), (u, ui) => {
                          return (openBlock(), createBlock(_component_van_swipe_item, { key: ui }, {
                            default: withCtx(() => [
                              createElementVNode("img", {
                                src: u,
                                class: "vmlf-swipe-img",
                                alt: "",
                                onClick: $event => (openImgPreview(urlsOf(detail.value['cover_image']), ui))
                              }, null, 8, _hoisted_24)
                            ]),
                            _: 2
                          }, 1024))
                        }), 128))
                      ]),
                      _: 1
                    })
                  ]))
                : createCommentVNode("", true),
              (hasMediaVal(detail.value['content']))
                ? (openBlock(), createElementBlock("div", _hoisted_25, [
                    createElementVNode("div", {
                      class: "vmlf-rich",
                      innerHTML: detail.value['content']
                    }, null, 8, _hoisted_26)
                  ]))
                : createCommentVNode("", true),
              (hasMediaVal(detail.value['attachment']))
                ? (openBlock(), createElementBlock("div", _hoisted_27, [
                    _cache[13] || (_cache[13] = createElementVNode("h3", { class: "vmlf-sec-title" }, [
                      createElementVNode("i", { class: "fa-solid fa-paperclip" }),
                      createTextVNode(" 附件资料")
                    ], -1)),
                    createElementVNode("div", _hoisted_28, [
                      (openBlock(true), createElementBlock(Fragment, null, renderList(filesOf(detail.value, 'attachment'), (fl, fi) => {
                        return (openBlock(), createElementBlock("div", {
                          key: fi,
                          class: "vmlf-file-item"
                        }, [
                          createElementVNode("div", _hoisted_29, [
                            createElementVNode("i", {
                              class: normalizeClass(fileIconOf(fl.name))
                            }, null, 2)
                          ]),
                          createElementVNode("div", _hoisted_30, [
                            createElementVNode("span", _hoisted_31, toDisplayString(fl.name), 1),
                            (fmtSize(fl.size))
                              ? (openBlock(), createElementBlock("span", _hoisted_32, toDisplayString(fmtSize(fl.size)), 1))
                              : createCommentVNode("", true)
                          ]),
                          (fl.id && fileKindOf(fl.name))
                            ? (openBlock(), createElementBlock("button", {
                                key: 0,
                                type: "button",
                                class: "vmlf-file-btn",
                                onClick: withModifiers($event => (previewFile(fl)), ["stop"])
                              }, "预览", 8, _hoisted_33))
                            : createCommentVNode("", true),
                          (fl.id)
                            ? (openBlock(), createElementBlock("button", {
                                key: 1,
                                type: "button",
                                class: "vmlf-file-btn vmlf-file-download",
                                onClick: withModifiers($event => (downloadFile(fl)), ["stop"])
                              }, [...(_cache[11] || (_cache[11] = [
                                createElementVNode("i", { class: "fa-solid fa-download" }, null, -1)
                              ]))], 8, _hoisted_34))
                            : (fl.url)
                              ? (openBlock(), createElementBlock("a", {
                                  key: 2,
                                  href: fl.url,
                                  target: "_blank",
                                  rel: "noopener",
                                  class: "vmlf-file-btn vmlf-file-download"
                                }, [...(_cache[12] || (_cache[12] = [
                                  createElementVNode("i", { class: "fa-solid fa-download" }, null, -1)
                                ]))], 8, _hoisted_35))
                              : createCommentVNode("", true)
                        ]))
                      }), 128))
                    ])
                  ]))
                : createCommentVNode("", true)
            ])
          ], 64)),
    createVNode(_component_van_image_preview, {
      show: imgPreviewVisible.value,
      "onUpdate:show": _cache[0] || (_cache[0] = $event => ((imgPreviewVisible).value = $event)),
      images: imgPreviewList.value,
      "start-position": imgPreviewIndex.value
    }, null, 8, ["show", "images", "start-position"]),
    createVNode(_component_van_popup, {
      show: previewVisible.value,
      "onUpdate:show": _cache[2] || (_cache[2] = $event => ((previewVisible).value = $event)),
      position: "bottom",
      round: "",
      style: { height: '88%' },
      onClosed: closePreview
    }, {
      default: withCtx(() => [
        createElementVNode("div", _hoisted_36, [
          createElementVNode("div", _hoisted_37, [
            createElementVNode("span", _hoisted_38, toDisplayString(previewState.value.name || '文件预览'), 1),
            createElementVNode("span", {
              class: "vmlf-preview-close",
              onClick: _cache[1] || (_cache[1] = $event => (previewVisible.value = false))
            }, [...(_cache[14] || (_cache[14] = [
              createElementVNode("i", { class: "fa-solid fa-xmark" }, null, -1)
            ]))])
          ]),
          createElementVNode("div", _hoisted_39, [
            (previewState.value.kind === 'image')
              ? (openBlock(), createElementBlock("img", {
                  key: 0,
                  src: previewState.value.url,
                  class: "vmlf-preview-media",
                  alt: ""
                }, null, 8, _hoisted_40))
              : (previewState.value.kind === 'video')
                ? (openBlock(), createElementBlock("video", {
                    key: 1,
                    src: previewState.value.url,
                    controls: "",
                    class: "vmlf-preview-media"
                  }, null, 8, _hoisted_41))
                : (previewState.value.kind === 'audio')
                  ? (openBlock(), createElementBlock("audio", {
                      key: 2,
                      src: previewState.value.url,
                      controls: "",
                      class: "vmlf-preview-audio"
                    }, null, 8, _hoisted_42))
                  : (previewState.value.kind === 'iframe')
                    ? (openBlock(), createElementBlock("iframe", {
                        key: 3,
                        src: previewState.value.url,
                        class: "vmlf-preview-frame",
                        title: "文件预览"
                      }, null, 8, _hoisted_43))
                    : createCommentVNode("", true)
          ])
        ])
      ]),
      _: 1
    }, 8, ["show"])
  ]))
}
}

};
const Page = /*#__PURE__*/_export_sfc(_sfc_main, [['__scopeId',"data-v-ed68f2dd"]]);

export { Page, Page as default };
