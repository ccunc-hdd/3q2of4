const { ref, reactive, watch, onMounted, resolveComponent, openBlock, createElementBlock, createElementVNode, normalizeClass, createTextVNode, Fragment, renderList, toDisplayString, createCommentVNode, createVNode, withCtx, normalizeStyle  } = window.__HC_VUE__ || {};
const { useRoute, useRouter  } = window.__HC_VUE_ROUTER__ || {};

const _export_sfc = (sfc, props) => {
  const target = sfc.__vccOpts || sfc;
  for (const [key, val] of props) {
    target[key] = val;
  }
  return target;
};

const _hoisted_1 = { class: "vmlm-page" };
const _hoisted_2 = { class: "vmlm-cats" };
const _hoisted_3 = ["onClick"];
const _hoisted_4 = { class: "vmlm-cat-name" };
const _hoisted_5 = {
  key: 0,
  class: "vmlm-cat-count"
};
const _hoisted_6 = {
  key: 0,
  class: "vmlm-cat"
};
const _hoisted_7 = {
  key: 0,
  class: "vmlm-empty"
};
const _hoisted_8 = ["onClick"];
const _hoisted_9 = { class: "vmlm-thumb" };
const _hoisted_10 = ["src"];
const _hoisted_12 = {
  key: 3,
  class: "vmlm-thumb-tag"
};
const _hoisted_13 = { class: "vmlm-main" };
const _hoisted_14 = { class: "vmlm-title" };
const _hoisted_15 = {
  key: 0,
  class: "vmlm-summary"
};
const _hoisted_16 = { class: "vmlm-meta" };
const appId = '3q2of4';
const MODULE_NAME = '内容发布';
const LIST_SERVICE = 'visitor_lc_nrfb_list';
// 分类字段为文本选项：栏目条直接使用字段静态 options（无需树数据服务）
const TITLE_FIELD = 'title';
const SUMMARY_FIELD = 'summary';
const THUMB_FIELD = 'cover_image';
const CAT_FIELD = 'category_id';
const CAT_NAME_FIELD = 'category_idName';
const SEARCH_FIELD = 'title';
const pageSize = 10;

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

const TREE_OPTIONS = [{"label":"通知公告","value":"通知公告"},{"label":"政策文件","value":"政策文件"},{"label":"学习资源","value":"学习资源"},{"label":"培训动态","value":"培训动态"},{"label":"考试信息","value":"考试信息"},{"label":"其他","value":"其他"}];
const META_FIELDS = [{"columnName":"category_id","columnComment":"所属栏目","componentType":"radio"},{"columnName":"content_type","columnComment":"内容类型","componentType":"select"},{"columnName":"source","columnComment":"来源","componentType":"input"},{"columnName":"author","columnComment":"作者","componentType":"input"},{"columnName":"publish_date","columnComment":"发布日期","componentType":"date-picker"},{"columnName":"view_count","columnComment":"浏览量","componentType":"input-number"},{"columnName":"audit_state","columnComment":"审核状态","componentType":"select"},{"columnName":"link_url","columnComment":"外链地址","componentType":"input"},{"columnName":"resource_url","columnComment":"资源链接","componentType":"input"},{"columnName":"attachment","columnComment":"附件资料","componentType":"upload"}];
const GRADIENTS = [
  'linear-gradient(135deg, #1a3a6c, #2d5fa8)', 'linear-gradient(135deg, #0f766e, #14b8a6)', 'linear-gradient(135deg, #9a3412, #ea580c)',
  'linear-gradient(135deg, #6b21a8, #9333ea)', 'linear-gradient(135deg, #166534, #22c55e)', 'linear-gradient(135deg, #831843, #ec4899)',
  'linear-gradient(135deg, #1e3a5f, #0ea5e9)', 'linear-gradient(135deg, #713f12, #f59e0b)'
];
const DATE_COMPONENTS = ["date-picker","time-picker","time-select","datetime"];

const rows = ref([]);
const total = ref(0);
const listLoading = ref(false);
const finished = ref(false);
const refreshing = ref(false);
const currentPage = ref(1);
const currentCatId = ref('0');
const treeData = ref([]);
const treeLoading = ref(false);

/* ---------- 查询表单 ---------- */
const queryForm = reactive({
  title: ''
});
function toMediaUrl(id) {
  return '/lowCode/file/preview?id=' + id + '&appId=' + appId;
}
function parseMediaUrls(val) {
  if (val == null || val === '') return [];
  const s = String(val).trim();
  const looksUrl = (u) => /^(https?:)?\/\//.test(u) || /^data:/.test(u) || /^\/profile\//.test(u) || /^\/common\//.test(u) || /^\/lowCode\//.test(u);
  if (looksUrl(s)) return [s];
  // 纯文件 ID（业务表存 sys_file 雪花 ID）：映射为流接口地址
  if (/^\d+$/.test(s)) return [toMediaUrl(s)];
  if (s.startsWith('[')) {
    try {
      const arr = JSON.parse(s);
      if (Array.isArray(arr)) return arr.map(it => {
        if (it == null) return '';
        if (typeof it === 'string') {
          const t = it.trim();
          return looksUrl(t) ? t : (/^\d+$/.test(t) ? toMediaUrl(t) : '');
        }
        if (typeof it === 'number') return toMediaUrl(String(it));
        return it.url || it.src || it.fileUrl || '';
      }).filter(Boolean);
      return [];
    } catch (e) { return []; }
  }
  if (s.startsWith('{')) {
    try { const o = JSON.parse(s); return [o.url || o.src || o.fileUrl || ''].filter(Boolean); } catch (e) { return []; }
  }
  return [];
}
function hasMediaVal(val) {
  if (val == null) return false;
  const s = String(val).trim();
  if (s === '' || s === '[]' || s === '{}' || s === 'null' || s === 'undefined') return false;
  return true;
}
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
const MEDIA_TYPES = ['upload', 'upload-file', 'file', 'upload-image', 'image', 'image-upload', 'audio', 'video'];
const SELECT_TYPES = ['select', 'radio', 'cascader', 'tree-select', 'transfer', 'checkbox', 'checkbox-group', 'dept'];
function fmtCell(mf, row) {
  if (MEDIA_TYPES.includes(mf.componentType)) return hasMediaVal(row[mf.columnName]) ? '有' : '-';
  if (mf.componentType === 'switch') return fmtSwitch(row[mf.columnName]);
  const raw = row[mf.columnName];
  if (raw == null || raw === '') {
    const nv = row[mf.columnName + 'Name'];
    return nv != null && nv !== '' ? nv : '-';
  }
  if (SELECT_TYPES.includes(mf.componentType)) {
    const nv = row[mf.columnName + 'Name'];
    return nv != null && nv !== '' ? nv : raw;
  }
  if (DATE_COMPONENTS.indexOf(mf.componentType) >= 0) return fmtDate(raw);
  return raw;
}
function hashIdx(str) {
  let h = 0;
  const s = String(str == null ? '' : str);
  for (let i = 0; i < s.length; i++) h = (h * 31 + s.charCodeAt(i)) >>> 0;
  return h % GRADIENTS.length;
}
function thumbGradient(row) { return GRADIENTS[hashIdx(row[TITLE_FIELD] || row.id)]; }

/* ---------- 行数据归一 ---------- */
function normalizeRow(row) {
  if (row == null) return row;
  let summary = (row[SUMMARY_FIELD] || '') ;
  row._summary = summary;
  row._thumbUrl = (parseMediaUrls(row[THUMB_FIELD])[0] || '') ;
  row._catLabel = (row[CAT_NAME_FIELD] || row[CAT_FIELD] || '') ;
  return row;
}

/* ---------- 数据加载 ---------- */
function collectParams() {
  const body = { pageNum: currentPage.value, pageSize: pageSize };
  if (currentCatId.value !== '0') body[CAT_FIELD] = currentCatId.value;
  {
    const v = queryForm[SEARCH_FIELD];
    if (v !== null && v !== undefined && v !== '') body[SEARCH_FIELD] = v;
  }
  return body;
}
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
// van-list 触发的加载：pageNum=1 为新一轮（刷新/查询/切栏目），否则追加下一页
const onLoad = async () => {
  try {
    const data = await requestService(LIST_SERVICE, collectParams());
    const list = (data && (data.rows || data.records)) || (Array.isArray(data) ? data : []);
    const normalized = (Array.isArray(list) ? list : []).map(normalizeRow);
    rows.value = currentPage.value === 1 ? normalized : rows.value.concat(normalized);
    total.value = data && data.total != null ? Number(data.total) : rows.value.length;
    if (rows.value.length >= total.value || list.length === 0) finished.value = true;
    currentPage.value += 1;
  } catch (e) {
    console.error('游客端列表加载失败:', e);
    if (showToast) showToast('数据加载失败，请稍后重试');
    finished.value = true;
  } finally {
    listLoading.value = false;
    refreshing.value = false;
  }
};
// 下拉刷新
const onRefresh = () => {
  currentPage.value = 1;
  finished.value = false;
  listLoading.value = true;
  onLoad();
};
// 搜索/重置：回到第一页重新加载
const handleQuery = () => {
  currentPage.value = 1;
  finished.value = false;
  listLoading.value = true;
  onLoad();
};
const fetchTree = () => {
  treeData.value = TREE_OPTIONS.map(o => ({ id: String(o.value), name: o.label, item_count: null }));
};
// 栏目切换后同步 URL 栏目参数：保证后续头部/首页跳转同一栏目时仍能触发响应
const syncUrlCat = (id) => {
  const next = String(id) === '0' ? undefined : String(id);
  const cur = route.query.category_id === undefined ? undefined : String(route.query.category_id);
  if (cur === next) return;
  const query = { ...route.query };
  if (next === undefined) delete query.category_id;
  else query.category_id = next;
  router.replace({ path: route.path, query });
};
const selectCat = (id) => {
  if (String(currentCatId.value) === String(id)) return;
  currentCatId.value = String(id);
  syncUrlCat(id);
  currentPage.value = 1;
  finished.value = false;
  rows.value = [];
  listLoading.value = true;
  onLoad();
};
// 读取 URL 栏目参数（头部/首页跳转携带 ?category_id=栏目名或ID）：同步栏目选中态
const applyRouteCat = () => {
  const q = route.query.category_id;
  if (q === undefined || q === null || q === '') return;
  const val = String(q);
  const hit = treeData.value.find(c => String(c.id) === val || String(c.name) === val);
  currentCatId.value = hit ? String(hit.id) : val;
};
// URL 栏目参数变化（已在本页时被再次点击）：同步选中并刷新列表
watch(() => route.query.category_id, (nv) => {
  if (nv === undefined || nv === null || nv === '') return;
  const val = String(nv);
  const hit = treeData.value.find(c => String(c.id) === val || String(c.name) === val);
  const nextCat = hit ? String(hit.id) : val;
  if (nextCat === String(currentCatId.value)) return;
  currentCatId.value = nextCat;
  currentPage.value = 1;
  finished.value = false;
  rows.value = [];
  listLoading.value = true;
  onLoad();
});
const goDetail = (row) => {
  if (row == null || row.id == null) return;
  // 移动端与电脑端路径规则一致：同层级将 visitor-list 替换为 visitor-form
  const p = route.path.replace(/\/visitor-list(\/|\?.*)?$/, '/visitor-form');
  router.push({ path: p, query: { id: row.id } });
};
onMounted(() => {
  document.title = MODULE_NAME + ('');
  fetchTree();
  applyRouteCat();
});

return (_ctx, _cache) => {
  const _component_van_search = resolveComponent("van-search");
  const _component_van_list = resolveComponent("van-list");
  const _component_van_pull_refresh = resolveComponent("van-pull-refresh");

  return (openBlock(), createElementBlock("div", _hoisted_1, [
    createElementVNode("div", _hoisted_2, [
      createElementVNode("div", {
        class: normalizeClass(["vmlm-cat", { 'vmlm-cat-active': currentCatId.value === '0' }]),
        onClick: _cache[0] || (_cache[0] = $event => (selectCat('0')))
      }, [...(_cache[4] || (_cache[4] = [
        createElementVNode("i", { class: "fa-solid fa-list-ul" }, null, -1),
        createTextVNode(" 全部 ", -1)
      ]))], 2),
      (openBlock(true), createElementBlock(Fragment, null, renderList(treeData.value, (cat) => {
        return (openBlock(), createElementBlock("div", {
          key: cat.id,
          class: normalizeClass(["vmlm-cat", { 'vmlm-cat-active': String(currentCatId.value) === String(cat.id) }]),
          onClick: $event => (selectCat(cat.id))
        }, [
          createElementVNode("span", _hoisted_4, toDisplayString(cat.name), 1),
          (cat.item_count != null)
            ? (openBlock(), createElementBlock("span", _hoisted_5, toDisplayString(cat.item_count), 1))
            : createCommentVNode("", true)
        ], 10, _hoisted_3))
      }), 128)),
      (treeLoading.value)
        ? (openBlock(), createElementBlock("div", _hoisted_6, [...(_cache[5] || (_cache[5] = [
            createElementVNode("i", { class: "fa-solid fa-spinner fa-spin" }, null, -1)
          ]))]))
        : createCommentVNode("", true)
    ]),
    createVNode(_component_van_search, {
      modelValue: queryForm.title,
      "onUpdate:modelValue": _cache[1] || (_cache[1] = $event => ((queryForm.title) = $event)),
      placeholder: "请输入内容标题",
      onSearch: handleQuery,
      onClear: handleQuery
    }, null, 8, ["modelValue"]),
    createVNode(_component_van_pull_refresh, {
      modelValue: refreshing.value,
      "onUpdate:modelValue": _cache[3] || (_cache[3] = $event => ((refreshing).value = $event)),
      class: "vmlm-body",
      onRefresh: onRefresh
    }, {
      default: withCtx(() => [
        createVNode(_component_van_list, {
          loading: listLoading.value,
          "onUpdate:loading": _cache[2] || (_cache[2] = $event => ((listLoading).value = $event)),
          finished: finished.value,
          "finished-text": "没有更多了",
          onLoad: onLoad
        }, {
          default: withCtx(() => [
            (finished.value && rows.value.length === 0)
              ? (openBlock(), createElementBlock("div", _hoisted_7, [...(_cache[6] || (_cache[6] = [
                  createElementVNode("i", { class: "fa-regular fa-folder-open" }, null, -1),
                  createElementVNode("p", null, "暂无数据", -1)
                ]))]))
              : createCommentVNode("", true),
            (openBlock(true), createElementBlock(Fragment, null, renderList(rows.value, (row, idx) => {
              return (openBlock(), createElementBlock("div", {
                key: row.id != null ? row.id : idx,
                class: "vmlm-item",
                onClick: $event => (goDetail(row))
              }, [
                createElementVNode("div", _hoisted_9, [
                  (row._thumbUrl)
                    ? (openBlock(), createElementBlock("img", {
                        key: 0,
                        src: row._thumbUrl,
                        alt: "",
                        loading: "lazy"
                      }, null, 8, _hoisted_10))
                    : (openBlock(), createElementBlock("div", {
                          key: 2,
                          class: "vmlm-thumb-ph",
                          style: normalizeStyle({ background: thumbGradient(row) })
                        }, [...(_cache[8] || (_cache[8] = [
                          createElementVNode("i", { class: "fa-solid fa-newspaper" }, null, -1)
                        ]))], 4)),
                  (row._catLabel)
                    ? (openBlock(), createElementBlock("span", _hoisted_12, toDisplayString(row._catLabel), 1))
                    : createCommentVNode("", true)
                ]),
                createElementVNode("div", _hoisted_13, [
                  createElementVNode("h3", _hoisted_14, toDisplayString(row['title']), 1),
                  (row._summary)
                    ? (openBlock(), createElementBlock("p", _hoisted_15, toDisplayString(row._summary), 1))
                    : createCommentVNode("", true),
                  createElementVNode("div", _hoisted_16, [
                    (openBlock(), createElementBlock(Fragment, null, renderList(META_FIELDS, (mf) => {
                      return createElementVNode("span", {
                        key: mf.columnName,
                        class: "vmlm-meta-item"
                      }, toDisplayString(mf.columnComment) + "：" + toDisplayString(fmtCell(mf, row)), 1)
                    }), 64))
                  ])
                ])
              ], 8, _hoisted_8))
            }), 128))
          ]),
          _: 1
        }, 8, ["loading", "finished"])
      ]),
      _: 1
    }, 8, ["modelValue"])
  ]))
}
}

};
const Page = /*#__PURE__*/_export_sfc(_sfc_main, [['__scopeId',"data-v-d3e123e7"]]);

export { Page, Page as default };
