const { ref, reactive, onMounted, resolveComponent, openBlock, createElementBlock, createElementVNode, normalizeClass, createTextVNode, Fragment, renderList, toDisplayString, createCommentVNode, createVNode, withCtx, createBlock, withModifiers  } = window.__HC_VUE__ || {};
const { useRoute, useRouter  } = window.__HC_VUE_ROUTER__ || {};

const _hoisted_1 = { class: "vfm-page" };
const _hoisted_2 = { class: "vfm-main" };
const _hoisted_3 = {
  key: 0,
  class: "vfm-left"
};
const _hoisted_4 = ["onClick"];
const _hoisted_5 = { class: "vfm-cat-name" };
const _hoisted_6 = {
  key: 0,
  class: "vfm-cat-count"
};
const _hoisted_7 = {
  key: 0,
  class: "vfm-tree-loading"
};
const _hoisted_8 = { class: "vfm-content" };
const _hoisted_9 = { class: "vfm-back-row" };
const _hoisted_10 = {
  key: 0,
  class: "vfm-breadcrumb"
};
const _hoisted_11 = { class: "vfm-detail-card" };
const _hoisted_12 = {
  key: 0,
  class: "vfm-empty-tip"
};
const _hoisted_13 = {
  key: 1,
  class: "vfm-empty-tip"
};
const _hoisted_14 = { class: "vfm-empty-action" };
const _hoisted_15 = { class: "vfm-title" };
const _hoisted_16 = {
  key: 0,
  class: "vfm-subtitle"
};
const _hoisted_17 = { class: "vfm-meta-row" };
const _hoisted_18 = { key: 0 };
const _hoisted_19 = { class: "vfm-sec-text" };
const _hoisted_20 = { class: "vfm-sec" };
const _hoisted_21 = { class: "vfm-info-grid" };
const _hoisted_22 = { class: "vfm-info-label" };
const _hoisted_23 = { class: "vfm-info-value" };
const _hoisted_24 = {
  key: 1,
  class: "vfm-sec"
};
const _hoisted_25 = ["src"];
const _hoisted_26 = {
  key: 1,
  class: "vfm-sec-text"
};
const _hoisted_27 = {
  key: 2,
  class: "vfm-sec"
};
const _hoisted_28 = ["src"];
const _hoisted_29 = {
  key: 1,
  class: "vfm-sec-text"
};
const _hoisted_30 = {
  key: 3,
  class: "vfm-carousel-wrap"
};
const _hoisted_31 = {
  key: 4,
  class: "vfm-sec"
};
const _hoisted_32 = ["innerHTML"];
const _hoisted_33 = {
  key: 5,
  class: "vfm-sec vfm-attach-sec"
};
const _hoisted_34 = { class: "vfm-file-list" };
const _hoisted_35 = { class: "vfm-file-icon" };
const _hoisted_36 = { class: "vfm-file-info" };
const _hoisted_37 = { class: "vfm-file-name" };
const _hoisted_38 = {
  key: 0,
  class: "vfm-file-size"
};
const _hoisted_39 = ["onClick"];
const _hoisted_40 = ["onClick"];
const _hoisted_41 = ["href"];
const _hoisted_42 = ["src"];
const _hoisted_43 = ["src"];
const _hoisted_44 = ["src"];
const _hoisted_45 = ["src"];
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

const ElMessage = new Proxy(function(){}, { apply(_t,_this,args){ const fn=(window.ElementPlus||{})["ElMessage"]; if(typeof fn==='function') return fn(...args); console.error('[lowcode] window.ElementPlus.ElMessage 未注入'); }, get(_t,prop){ const api=(window.ElementPlus||{})["ElMessage"]; const v=api&&api[prop]; return typeof v==='function'?v.bind(api):v; } });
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
// 分类字段为文本选项：左树直接使用字段静态 options（无需树数据服务）
const TREE_OPTIONS = [{"label":"通知公告","value":"通知公告"},{"label":"政策文件","value":"政策文件"},{"label":"学习资源","value":"学习资源"},{"label":"培训动态","value":"培训动态"},{"label":"考试信息","value":"考试信息"},{"label":"其他","value":"其他"}];
const GRID_COLS = [{"columnName":"content_type","label":"内容类型","componentType":"select"},{"columnName":"source","label":"来源","componentType":"input"},{"columnName":"author","label":"作者","componentType":"input"},{"columnName":"publish_date","label":"发布日期","componentType":"date-picker"},{"columnName":"view_count","label":"浏览量","componentType":"input-number"},{"columnName":"audit_state","label":"审核状态","componentType":"select"},{"columnName":"link_url","label":"外链地址","componentType":"input"},{"columnName":"resource_url","label":"资源链接","componentType":"input"}];
const TEXTAREA_COLS = [{"columnName":"summary","label":"内容摘要","componentType":"textarea"}];
const SIMPLE_COLS = [{"columnName":"is_top","label":"是否置顶","componentType":"switch"},{"columnName":"is_recommend","label":"是否推荐","componentType":"switch"}];
const TABS = [];

const detail = ref(null);
const loading = ref(false);
const treeData = ref([]);
const treeLoading = ref(false);
const showSidebar = ref(true);
ref('');
const tabRows = reactive({});
const tabLoading = reactive({});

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
    ElMessage.info('该文件类型暂不支持在线预览，请使用下载');
    return;
  }
  try {
    // 游客下载接口被权限拦截，改用匿名 preview 流 + Blob 前端组装
    const resp = await fetch(toMediaUrl(fl.id));
    if (!resp.ok) {
      ElMessage.error('文件读取失败，请稍后重试');
      return;
    }
    const buf = await resp.arrayBuffer();
    if (previewState.value.url) URL.revokeObjectURL(previewState.value.url);
    const blob = new Blob([buf], { type: mimeOf(String(fl.name).split('.').pop()) });
    previewState.value = { name: fl.name || '', url: URL.createObjectURL(blob), kind: kind };
    previewVisible.value = true;
  } catch (e) {
    console.error('预览加载失败:', e);
    ElMessage.error('预览加载失败，请稍后重试');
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
      ElMessage.error('文件获取失败，请稍后重试');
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
    ElMessage.error('下载失败，请稍后重试');
  }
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
    ElMessage.warning('缺少记录 ID');
    return;
  }
  loading.value = true;
  try {
    const data = await requestService(DETAIL_SERVICE, { id: id });
    const row = Array.isArray(data) ? data[0] : (data && (data.id != null || data.rows) ? data : null);
    detail.value = (Array.isArray(data) ? data[0] : (data && data.rows ? data.rows[0] : (data && data.id != null ? data : null))) || null;
    if (detail.value) {
      document.title = (detail.value[TITLE_FIELD] || MODULE_NAME) + (portalName ? ' - ' + portalName : '');
      loadAttachNames();
      TABS.forEach(tb => { loadTab(tb); });
    }
  } catch (e) {
    console.error('详情加载失败:', e);
    ElMessage.error('数据加载失败，请稍后重试');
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
const fetchTree = () => {
  treeData.value = TREE_OPTIONS.map(o => ({ id: String(o.value), name: o.label, item_count: null }));
};
const goListWithCat = (id) => {
  const p = route.path.replace(/\/visitor-form(\/|\?.*)?$/, '/visitor-list');
  router.push({ path: p, query: { cat: id } });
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
  fetchTree();
  fetchDetail();
});

return (_ctx, _cache) => {
  const _component_el_button = resolveComponent("el-button");
  const _component_el_image = resolveComponent("el-image");
  const _component_el_carousel_item = resolveComponent("el-carousel-item");
  const _component_el_carousel = resolveComponent("el-carousel");
  const _component_el_dialog = resolveComponent("el-dialog");

  return (openBlock(), createElementBlock("div", _hoisted_1, [
    createElementVNode("main", _hoisted_2, [
      createElementVNode("div", {
        class: normalizeClass(["vfm-container", { 'vfm-no-side': !showSidebar.value }])
      }, [
        (showSidebar.value)
          ? (openBlock(), createElementBlock("aside", _hoisted_3, [
              _cache[5] || (_cache[5] = createElementVNode("div", { class: "vfm-left-title" }, [
                createElementVNode("i", { class: "fa-solid fa-layer-group" }),
                createTextVNode(" 分类筛选")
              ], -1)),
              createElementVNode("div", {
                class: "vfm-cat-card",
                onClick: _cache[0] || (_cache[0] = $event => (goListWithCat('0')))
              }, [...(_cache[2] || (_cache[2] = [
                createElementVNode("i", { class: "fa-solid fa-list-ul vfm-cat-icon" }, null, -1),
                createElementVNode("span", null, "全部内容发布", -1),
                createElementVNode("i", { class: "fa-solid fa-arrow-right vfm-cat-arrow" }, null, -1)
              ]))]),
              (openBlock(true), createElementBlock(Fragment, null, renderList(treeData.value, (cat) => {
                return (openBlock(), createElementBlock("div", {
                  key: cat.id,
                  class: "vfm-cat-card",
                  onClick: $event => (goListWithCat(cat.id))
                }, [
                  _cache[3] || (_cache[3] = createElementVNode("i", { class: "fa-solid fa-folder-open vfm-cat-icon" }, null, -1)),
                  createElementVNode("span", _hoisted_5, toDisplayString(cat.name), 1),
                  (cat.item_count != null)
                    ? (openBlock(), createElementBlock("span", _hoisted_6, toDisplayString(cat.item_count), 1))
                    : createCommentVNode("", true)
                ], 8, _hoisted_4))
              }), 128)),
              (treeLoading.value)
                ? (openBlock(), createElementBlock("div", _hoisted_7, [...(_cache[4] || (_cache[4] = [
                    createElementVNode("i", { class: "fa-solid fa-spinner fa-spin" }, null, -1),
                    createTextVNode(" 加载中...", -1)
                  ]))]))
                : createCommentVNode("", true)
            ]))
          : createCommentVNode("", true),
        createElementVNode("div", _hoisted_8, [
          createElementVNode("div", _hoisted_9, [
            createVNode(_component_el_button, {
              text: "",
              class: "vfm-back-btn",
              onClick: goBack
            }, {
              default: withCtx(() => [...(_cache[6] || (_cache[6] = [
                createElementVNode("i", { class: "fa-solid fa-arrow-left" }, null, -1),
                createTextVNode(" 返回列表 ", -1)
              ]))]),
              _: 1
            }),
            (detail.value)
              ? (openBlock(), createElementBlock("span", _hoisted_10, [
                  _cache[7] || (_cache[7] = createElementVNode("i", { class: "fa-solid fa-folder-open" }, null, -1)),
                  createTextVNode(" " + toDisplayString(detail.value[CAT_NAME_FIELD] || detail.value[CAT_FIELD] || '全部'), 1)
                ]))
              : createCommentVNode("", true)
          ]),
          createElementVNode("div", _hoisted_11, [
            (loading.value)
              ? (openBlock(), createElementBlock("div", _hoisted_12, [...(_cache[8] || (_cache[8] = [
                  createElementVNode("i", { class: "fa-solid fa-spinner fa-spin" }, null, -1),
                  createTextVNode(" 数据加载中... ", -1)
                ]))]))
              : (!detail.value)
                ? (openBlock(), createElementBlock("div", _hoisted_13, [
                    _cache[10] || (_cache[10] = createElementVNode("i", { class: "fa-solid fa-circle-exclamation" }, null, -1)),
                    _cache[11] || (_cache[11] = createTextVNode(" 未找到相关数据 ", -1)),
                    createElementVNode("div", _hoisted_14, [
                      createVNode(_component_el_button, {
                        type: "primary",
                        onClick: goBack
                      }, {
                        default: withCtx(() => [...(_cache[9] || (_cache[9] = [
                          createTextVNode("返回列表", -1)
                        ]))]),
                        _: 1
                      })
                    ])
                  ]))
                : (openBlock(), createElementBlock(Fragment, { key: 2 }, [
                    createElementVNode("h1", _hoisted_15, toDisplayString(detail.value['title'] || '内容发布'), 1),
                    (detail.value['subtitle'])
                      ? (openBlock(), createElementBlock("p", _hoisted_16, toDisplayString(detail.value['subtitle']), 1))
                      : createCommentVNode("", true),
                    createElementVNode("div", _hoisted_17, [
                      (openBlock(), createElementBlock("span", _hoisted_18, [
                            _cache[12] || (_cache[12] = createElementVNode("i", { class: "fa-solid fa-folder-open" }, null, -1)),
                            createTextVNode(" " + toDisplayString(detail.value[CAT_NAME_FIELD] || detail.value[CAT_FIELD] || '-'), 1)
                          ]))
                        ,
                      createElementVNode("span", null, [
                        _cache[13] || (_cache[13] = createElementVNode("i", { class: "fa-regular fa-clock" }, null, -1)),
                        createTextVNode(" " + toDisplayString(fmtDate(detail.value.create_time)), 1)
                      ]),
                      (openBlock(), createElementBlock(Fragment, null, renderList(GRID_COLS, (c, gi) => {
                        return createElementVNode("span", { key: gi }, [
                          createElementVNode("i", {
                            class: normalizeClass(infoIconOf(c))
                          }, null, 2),
                          createTextVNode(" " + toDisplayString(fmtCell(c, detail.value)), 1)
                        ])
                      }), 64))
                    ]),
                    _cache[17] || (_cache[17] = createElementVNode("div", { class: "vfm-rule" }, null, -1)),
                    (openBlock(), createElementBlock(Fragment, null, renderList(TEXTAREA_COLS, (c, si) => {
                      return createElementVNode("div", {
                        key: 'ta' + si,
                        class: "vfm-sec"
                      }, [
                        createElementVNode("div", _hoisted_19, toDisplayString(detail.value[c.columnName] || '-'), 1)
                      ])
                    }), 64)),
                    createElementVNode("div", _hoisted_20, [
                      createElementVNode("div", _hoisted_21, [
                        (openBlock(), createElementBlock(Fragment, null, renderList(SIMPLE_COLS, (c, gi) => {
                          return createElementVNode("div", {
                            key: 's' + gi,
                            class: "vfm-info-item"
                          }, [
                            createElementVNode("span", _hoisted_22, toDisplayString(c.label), 1),
                            createElementVNode("span", _hoisted_23, toDisplayString(fmtCell(c, detail.value)), 1)
                          ])
                        }), 64))
                      ])
                    ]),
                    (hasMediaVal(detail.value['video_file']))
                      ? (openBlock(), createElementBlock("div", _hoisted_24, [
                          (mediaUrlOf(detail.value['video_file']))
                            ? (openBlock(), createElementBlock("video", {
                                key: 0,
                                src: mediaUrlOf(detail.value['video_file']),
                                controls: "",
                                class: "vfm-player"
                              }, null, 8, _hoisted_25))
                            : (openBlock(), createElementBlock("div", _hoisted_26, toDisplayString(detail.value['video_file']), 1))
                        ]))
                      : createCommentVNode("", true),
                    (hasMediaVal(detail.value['audio_file']))
                      ? (openBlock(), createElementBlock("div", _hoisted_27, [
                          (mediaUrlOf(detail.value['audio_file']))
                            ? (openBlock(), createElementBlock("audio", {
                                key: 0,
                                src: mediaUrlOf(detail.value['audio_file']),
                                controls: "",
                                class: "vfm-player vfm-audio"
                              }, null, 8, _hoisted_28))
                            : (openBlock(), createElementBlock("div", _hoisted_29, toDisplayString(detail.value['audio_file']), 1))
                        ]))
                      : createCommentVNode("", true),
                    (urlsOf(detail.value['cover_image']).length > 0)
                      ? (openBlock(), createElementBlock("div", _hoisted_30, [
                          createVNode(_component_el_carousel, {
                            interval: 4000,
                            arrow: "hover",
                            "indicator-position": "outside",
                            height: "280px"
                          }, {
                            default: withCtx(() => [
                              (openBlock(true), createElementBlock(Fragment, null, renderList(urlsOf(detail.value['cover_image']), (u, ui) => {
                                return (openBlock(), createBlock(_component_el_carousel_item, { key: ui }, {
                                  default: withCtx(() => [
                                    createVNode(_component_el_image, {
                                      src: u,
                                      fit: "cover",
                                      "preview-src-list": urlsOf(detail.value['cover_image']),
                                      "initial-index": ui,
                                      "preview-teleported": "",
                                      class: "vfm-carousel-img"
                                    }, null, 8, ["src", "preview-src-list", "initial-index"])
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
                      ? (openBlock(), createElementBlock("div", _hoisted_31, [
                          createElementVNode("div", {
                            class: "vfm-rich",
                            innerHTML: detail.value['content']
                          }, null, 8, _hoisted_32)
                        ]))
                      : createCommentVNode("", true),
                    (hasMediaVal(detail.value['attachment']))
                      ? (openBlock(), createElementBlock("div", _hoisted_33, [
                          _cache[16] || (_cache[16] = createElementVNode("h3", { class: "vfm-sec-title" }, [
                            createElementVNode("i", { class: "fa-solid fa-paperclip" }),
                            createTextVNode(" 附件资料")
                          ], -1)),
                          createElementVNode("div", _hoisted_34, [
                            (openBlock(true), createElementBlock(Fragment, null, renderList(filesOf(detail.value, 'attachment'), (fl, fi) => {
                              return (openBlock(), createElementBlock("div", {
                                key: fi,
                                class: "vfm-file-item"
                              }, [
                                createElementVNode("div", _hoisted_35, [
                                  createElementVNode("i", {
                                    class: normalizeClass(fileIconOf(fl.name))
                                  }, null, 2)
                                ]),
                                createElementVNode("div", _hoisted_36, [
                                  createElementVNode("span", _hoisted_37, toDisplayString(fl.name), 1),
                                  (fmtSize(fl.size))
                                    ? (openBlock(), createElementBlock("span", _hoisted_38, toDisplayString(fmtSize(fl.size)), 1))
                                    : createCommentVNode("", true)
                                ]),
                                (fl.id && fileKindOf(fl.name))
                                  ? (openBlock(), createElementBlock("button", {
                                      key: 0,
                                      type: "button",
                                      class: "vfm-file-preview",
                                      onClick: withModifiers($event => (previewFile(fl)), ["stop"])
                                    }, "预览", 8, _hoisted_39))
                                  : createCommentVNode("", true),
                                (fl.id)
                                  ? (openBlock(), createElementBlock("button", {
                                      key: 1,
                                      type: "button",
                                      class: "vfm-file-download",
                                      onClick: withModifiers($event => (downloadFile(fl)), ["stop"])
                                    }, [...(_cache[14] || (_cache[14] = [
                                      createElementVNode("i", { class: "fa-solid fa-download" }, null, -1),
                                      createTextVNode(" 下载", -1)
                                    ]))], 8, _hoisted_40))
                                  : (fl.url)
                                    ? (openBlock(), createElementBlock("a", {
                                        key: 2,
                                        href: fl.url,
                                        target: "_blank",
                                        rel: "noopener",
                                        class: "vfm-file-download"
                                      }, [...(_cache[15] || (_cache[15] = [
                                        createElementVNode("i", { class: "fa-solid fa-download" }, null, -1),
                                        createTextVNode(" 下载", -1)
                                      ]))], 8, _hoisted_41))
                                    : createCommentVNode("", true)
                              ]))
                            }), 128))
                          ])
                        ]))
                      : createCommentVNode("", true)
                  ], 64))
          ])
        ])
      ], 2)
    ]),
    createVNode(_component_el_dialog, {
      modelValue: previewVisible.value,
      "onUpdate:modelValue": _cache[1] || (_cache[1] = $event => ((previewVisible).value = $event)),
      title: previewState.value.name || '文件预览',
      width: "90%",
      top: "6vh",
      "append-to-body": "",
      class: "vfm-preview-dialog",
      onClosed: closePreview
    }, {
      default: withCtx(() => [
        (previewState.value.kind === 'image')
          ? (openBlock(), createElementBlock("img", {
              key: 0,
              src: previewState.value.url,
              class: "vfm-preview-media",
              alt: ""
            }, null, 8, _hoisted_42))
          : (previewState.value.kind === 'video')
            ? (openBlock(), createElementBlock("video", {
                key: 1,
                src: previewState.value.url,
                controls: "",
                class: "vfm-preview-media"
              }, null, 8, _hoisted_43))
            : (previewState.value.kind === 'audio')
              ? (openBlock(), createElementBlock("audio", {
                  key: 2,
                  src: previewState.value.url,
                  controls: "",
                  class: "vfm-preview-audio"
                }, null, 8, _hoisted_44))
              : (previewState.value.kind === 'iframe')
                ? (openBlock(), createElementBlock("iframe", {
                    key: 3,
                    src: previewState.value.url,
                    class: "vfm-preview-frame",
                    title: "文件预览"
                  }, null, 8, _hoisted_45))
                : createCommentVNode("", true)
      ]),
      _: 1
    }, 8, ["modelValue", "title"])
  ]))
}
}

};

export { _sfc_main as Page, _sfc_main as default };
