const { ref, reactive, computed, onMounted, resolveComponent, resolveDirective, openBlock, createElementBlock, createElementVNode, toDisplayString, unref, Fragment, renderList, createVNode, withCtx, withDirectives, createTextVNode, createBlock, createCommentVNode  } = window.__HC_VUE__ || {};
const { useRoute, useRouter  } = window.__HC_VUE_ROUTER__ || {};

const _export_sfc = (sfc, props) => {
  const target = sfc.__vccOpts || sfc;
  for (const [key, val] of props) {
    target[key] = val;
  }
  return target;
};

const _hoisted_1 = { class: "ra-m" };
const _hoisted_2 = { class: "ra-m-header" };
const _hoisted_3 = { class: "ra-m-title" };
const _hoisted_4 = { class: "ra-m-meta" };
const _hoisted_5 = { class: "ra-m-stats" };
const _hoisted_6 = { class: "ra-m-stat" };
const _hoisted_7 = { class: "ra-m-stat-v" };
const _hoisted_8 = { class: "ra-m-stat" };
const _hoisted_9 = { class: "ra-m-stat-v ra-m-stat-cancel" };
const _hoisted_10 = { class: "ra-m-list" };
const _hoisted_11 = { class: "ra-m-item-main" };
const _hoisted_12 = { class: "ra-m-item-name" };
const _hoisted_13 = { class: "ra-m-item-sub" };
const _hoisted_14 = { class: "ra-m-item-sub" };
const _hoisted_15 = { class: "ra-m-actions" };
const MAIN_INFO_CODE = 'api_ra_384158467570667520_main_info';
const STAT_CODE = 'api_ra_384158467570667520_stat';
const USER_LIST_CODE = 'api_ra_384158467570667520_user_list';
const JOIN_CODE = 'api_ra_384158467570667520_join';
const CANCEL_CODE = 'api_ra_384158467570667520_cancel';

const pageSize = 10;

const _sfc_main = {
  __name: 'Page',
  setup(__props) {

const { showToast, showSuccessToast, showConfirmDialog  } = window.vant || {};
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


const infoFields = [{"name":"title","label":"标题","componentType":"input"},{"name":"train_type","label":"培训类型","componentType":"select"},{"name":"train_basis","label":"培训依据","componentType":"select"},{"name":"plan_name","label":"计划名称","componentType":"input"},{"name":"plan_code","label":"计划编号","componentType":"input"},{"name":"category_id","label":"类别","componentType":"cascader"},{"name":"plan_plant","label":"所属厂区","componentType":"select"},{"name":"scope_desc","label":"参训范围","componentType":"input"}];
const simpleFields = [{"name":"plan_name","label":"计划名称","componentType":"input"},{"name":"plan_code","label":"计划编号","componentType":"input"},{"name":"category_id","label":"类别","componentType":"cascader"},{"name":"plan_plant","label":"所属厂区","componentType":"select"},{"name":"scope_desc","label":"参训范围","componentType":"input"}];
const route = useRoute();
useRouter();
const resourceId = ref(route.query.id || route.query.resourceId || null);
const userId = ref(null);

const mainInfo = ref({});
const stat = ref({});
const userList = ref([]);
const total = ref(0);
const page = ref(1);
const loading = ref(false);
const submitting = ref(false);
const activeStatus = ref('all');
const selectedIds = ref([]);
const query = reactive({ nickName: '' });

const titleField = infoFields.length > 0 ? infoFields[0].name : 'title';
const selectedCount = computed(() => selectedIds.value.length);

function unwrap(res) {
  if (!res || res.code !== 200) return []
  if (Array.isArray(res.data)) return res.data
  if (res.data && Array.isArray(res.data.rows)) return res.data.rows
  if (Array.isArray(res.rows)) return res.rows
  return []
}

function formatValue(v) {
  return (v === null || v === undefined || v === '') ? '—' : v
}

function statusTagType(code) {
  if (code === 'allocated') return 'success'
  if (code === 'cancelled') return 'default'
  return 'warning'
}

function call(code, params) {
  return request({ url: '/api/lc/data-service/' + code, method: 'post', data: params || {} })
}

async function loadMain() {
  const rows = unwrap(await call(MAIN_INFO_CODE, { resourceId: resourceId.value }));
  mainInfo.value = rows[0] || {};
}

async function loadStat() {
  const rows = unwrap(await call(STAT_CODE, { resourceId: resourceId.value }));
  stat.value = rows[0] || {};
}

async function loadUserList(append) {
  if (!resourceId.value) return
  loading.value = true;
  try {
    const res = await call(USER_LIST_CODE, {
      resourceId: resourceId.value,
      page: page.value,
      perPage: pageSize,
      nickName: query.nickName,
      allocStatus: activeStatus.value
    });
    const rows = unwrap(res);
    userList.value = append ? userList.value.concat(rows) : rows;
    if (res && res.data && typeof res.data.total !== 'undefined') {
      total.value = Number(res.data.total || 0);
    } else {
      total.value = userList.value.length;
    }
  } finally {
    loading.value = false;
  }
}

function handleQuery() {
  page.value = 1;
  selectedIds.value = [];
  loadUserList(false);
}

function loadMore() {
  page.value += 1;
  loadUserList(true);
}

async function submitAll(code, ids, tip) {
  if (!ids.length) {
    showToast('请先勾选用户');
    return
  }
  submitting.value = true;
  try {
    for (const id of ids) {
      await call(code, { resourceId: resourceId.value, userId: id });
    }
    showSuccessToast(tip);
    selectedIds.value = [];
    await Promise.all([loadStat(), loadUserList(false)]);
  } finally {
    submitting.value = false;
  }
}

async function handleJoin() {
  if (!selectedCount.value) {
    showToast('请先勾选要加入分配的用户');
    return
  }
  await submitAll(JOIN_CODE, selectedIds.value, '加入分配成功');
}

async function handleCancel() {
  const targets = userList.value.filter(u => selectedIds.value.indexOf(String(u.userId)) >= 0 && u.allocStatusCode === 'allocated');
  if (!targets.length) {
    showToast('请勾选状态为已分配的用户');
    return
  }
  await submitAll(CANCEL_CODE, targets.map(u => u.userId), '取消分配成功');
}

onMounted(async () => {
  if (!resourceId.value) {
    showToast('未获取到资源数据ID');
    return
  }
  const info = await request({ url: '/getInfo', method: 'get' });
  userId.value = info && info.user ? (info.user.id ?? info.user.userId) : null;
  await Promise.all([loadMain(), loadStat()]);
  await loadUserList(false);
});

return (_ctx, _cache) => {
  const _component_van_tab = resolveComponent("van-tab");
  const _component_van_tabs = resolveComponent("van-tabs");
  const _component_van_search = resolveComponent("van-search");
  const _component_van_checkbox = resolveComponent("van-checkbox");
  const _component_van_tag = resolveComponent("van-tag");
  const _component_van_checkbox_group = resolveComponent("van-checkbox-group");
  const _component_van_empty = resolveComponent("van-empty");
  const _component_van_button = resolveComponent("van-button");
  const _directive_loading = resolveDirective("loading");

  return (openBlock(), createElementBlock("div", _hoisted_1, [
    createElementVNode("div", _hoisted_2, [
      createElementVNode("div", _hoisted_3, toDisplayString(mainInfo.value[unref(titleField)] || '—'), 1),
      createElementVNode("div", _hoisted_4, [
        (openBlock(), createElementBlock(Fragment, null, renderList(simpleFields, (f) => {
          return createElementVNode("span", {
            key: f.name
          }, toDisplayString(f.label) + "：" + toDisplayString(formatValue(mainInfo.value[f.name])), 1)
        }), 64))
      ]),
      createElementVNode("div", _hoisted_5, [
        createElementVNode("div", _hoisted_6, [
          createElementVNode("div", _hoisted_7, toDisplayString(stat.value.allocatedCount || 0), 1),
          _cache[3] || (_cache[3] = createElementVNode("div", { class: "ra-m-stat-l" }, "已分配", -1))
        ]),
        createElementVNode("div", _hoisted_8, [
          createElementVNode("div", _hoisted_9, toDisplayString(stat.value.cancelledCount || 0), 1),
          _cache[4] || (_cache[4] = createElementVNode("div", { class: "ra-m-stat-l" }, "已取消分配", -1))
        ])
      ])
    ]),
    createVNode(_component_van_tabs, {
      active: activeStatus.value,
      "onUpdate:active": _cache[0] || (_cache[0] = $event => ((activeStatus).value = $event)),
      onChange: handleQuery
    }, {
      default: withCtx(() => [
        createVNode(_component_van_tab, {
          title: "全部",
          name: "all"
        }),
        createVNode(_component_van_tab, {
          title: "已分配",
          name: "allocated"
        }),
        createVNode(_component_van_tab, {
          title: "未分配",
          name: "unallocated"
        }),
        createVNode(_component_van_tab, {
          title: "已取消分配",
          name: "cancelled"
        })
      ]),
      _: 1
    }, 8, ["active"]),
    createVNode(_component_van_search, {
      modelValue: query.nickName,
      "onUpdate:modelValue": _cache[1] || (_cache[1] = $event => ((query.nickName) = $event)),
      placeholder: "请输入用户姓名",
      onSearch: handleQuery,
      onClear: handleQuery
    }, null, 8, ["modelValue"]),
    withDirectives((openBlock(), createElementBlock("div", _hoisted_10, [
      createVNode(_component_van_checkbox_group, {
        modelValue: selectedIds.value,
        "onUpdate:modelValue": _cache[2] || (_cache[2] = $event => ((selectedIds).value = $event))
      }, {
        default: withCtx(() => [
          (openBlock(true), createElementBlock(Fragment, null, renderList(userList.value, (u) => {
            return (openBlock(), createElementBlock("div", {
              key: u.userId,
              class: "ra-m-item"
            }, [
              createVNode(_component_van_checkbox, {
                name: String(u.userId),
                class: "ra-m-check"
              }, null, 8, ["name"]),
              createElementVNode("div", _hoisted_11, [
                createElementVNode("div", _hoisted_12, toDisplayString(u.nickName || '—'), 1),
                createElementVNode("div", _hoisted_13, toDisplayString(u.userName) + " · " + toDisplayString(u.phonenumber || '无电话'), 1),
                createElementVNode("div", _hoisted_14, toDisplayString(u.deptName || '—') + " · " + toDisplayString(u.roleName || '—'), 1)
              ]),
              createVNode(_component_van_tag, {
                type: statusTagType(u.allocStatusCode)
              }, {
                default: withCtx(() => [
                  createTextVNode(toDisplayString(u.allocStatus), 1)
                ]),
                _: 2
              }, 1032, ["type"])
            ]))
          }), 128))
        ]),
        _: 1
      }, 8, ["modelValue"]),
      (!loading.value && userList.value.length === 0)
        ? (openBlock(), createBlock(_component_van_empty, {
            key: 0,
            description: "暂无用户数据"
          }))
        : createCommentVNode("", true),
      (total.value > userList.value.length)
        ? (openBlock(), createElementBlock("div", {
            key: 1,
            class: "ra-m-more",
            onClick: loadMore
          }, "加载更多（" + toDisplayString(userList.value.length) + "/" + toDisplayString(total.value) + "）", 1))
        : createCommentVNode("", true)
    ])), [
      [_directive_loading, loading.value]
    ]),
    createElementVNode("div", _hoisted_15, [
      createVNode(_component_van_button, {
        type: "primary",
        size: "small",
        block: "",
        loading: submitting.value,
        onClick: handleJoin
      }, {
        default: withCtx(() => [...(_cache[5] || (_cache[5] = [
          createTextVNode("加入分配", -1)
        ]))]),
        _: 1
      }, 8, ["loading"]),
      createVNode(_component_van_button, {
        type: "danger",
        size: "small",
        block: "",
        plain: "",
        loading: submitting.value,
        onClick: handleCancel
      }, {
        default: withCtx(() => [...(_cache[6] || (_cache[6] = [
          createTextVNode("取消分配", -1)
        ]))]),
        _: 1
      }, 8, ["loading"])
    ])
  ]))
}
}

};
const Page = /*#__PURE__*/_export_sfc(_sfc_main, [['__scopeId',"data-v-8f3fa921"]]);

export { Page, Page as default };
