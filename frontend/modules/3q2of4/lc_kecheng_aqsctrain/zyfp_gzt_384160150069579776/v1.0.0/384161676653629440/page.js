const { ref, reactive, computed, onMounted, resolveComponent, resolveDirective, openBlock, createElementBlock, createElementVNode, toDisplayString, unref, Fragment, renderList, normalizeStyle, createBlock, withCtx, createVNode, createTextVNode, normalizeClass, withKeys, withDirectives  } = window.__HC_VUE__ || {};
const { useRoute, useRouter  } = window.__HC_VUE_ROUTER__ || {};

const _export_sfc = (sfc, props) => {
  const target = sfc.__vccOpts || sfc;
  for (const [key, val] of props) {
    target[key] = val;
  }
  return target;
};

const _hoisted_1 = { class: "ra-workbench" };
const _hoisted_2 = { class: "ra-banner" };
const _hoisted_3 = { class: "ra-banner-left" };
const _hoisted_4 = { class: "ra-title" };
const _hoisted_5 = { class: "ra-meta" };
const _hoisted_6 = { class: "ra-meta-label" };
const _hoisted_7 = {
  key: 0,
  class: "ra-slider"
};
const _hoisted_8 = { class: "ra-slider-bar" };
const _hoisted_9 = { class: "ra-slider-text" };
const _hoisted_10 = { class: "ra-meta-value" };
const _hoisted_11 = {
  key: 3,
  class: "ra-meta-value"
};
const _hoisted_12 = { class: "ra-banner-right" };
const _hoisted_13 = {
  key: 0,
  class: "ra-select-value"
};
const _hoisted_14 = { class: "ra-slider" };
const _hoisted_15 = { class: "ra-slider-bar" };
const _hoisted_16 = { class: "ra-slider-text" };
const _hoisted_17 = {
  key: 1,
  class: "ra-select-value"
};
const _hoisted_18 = {
  key: 2,
  class: "ra-select-value"
};
const _hoisted_19 = { class: "ra-select-label" };
const _hoisted_20 = { class: "ra-body" };
const _hoisted_21 = { class: "ra-left" };
const _hoisted_22 = { class: "ra-op-buttons" };
const _hoisted_23 = { class: "ra-status-cards" };
const _hoisted_24 = { class: "ra-status-count" };
const _hoisted_25 = { class: "ra-status-count" };
const _hoisted_26 = { class: "ra-status-count" };
const _hoisted_27 = { class: "ra-right" };
const _hoisted_28 = { class: "ra-query-bar" };
const _hoisted_29 = { class: "ra-table-wrap" };
const _hoisted_30 = { class: "ra-pagination" };

// --- Browser Console & Prototype Safeguards ---
const MAIN_INFO_CODE = 'api_ra_384160150069579776_main_info';
const STAT_CODE = 'api_ra_384160150069579776_stat';
const USER_LIST_CODE = 'api_ra_384160150069579776_user_list';
const JOIN_CODE = 'api_ra_384160150069579776_join';
const CANCEL_CODE = 'api_ra_384160150069579776_cancel';

const TEXT_TRUNCATE_LIMIT = 12;

/** 内容是否超过截断长度（超出时悬停以气泡展示完整内容） */

const _sfc_main = {
  __name: 'Page',
  setup(__props) {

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

const ElMessage = new Proxy(function(){}, { apply(_t,_this,args){ const fn=(window.ElementPlus||{})["ElMessage"]; if(typeof fn==='function') return fn(...args); console.error('[lowcode] window.ElementPlus.ElMessage 未注入'); }, get(_t,prop){ const api=(window.ElementPlus||{})["ElMessage"]; const v=api&&api[prop]; return typeof v==='function'?v.bind(api):v; } });
new Proxy(function(){}, { apply(_t,_this,args){ const fn=(window.ElementPlus||{})["ElMessageBox"]; if(typeof fn==='function') return fn(...args); console.error('[lowcode] window.ElementPlus.ElMessageBox 未注入'); }, get(_t,prop){ const api=(window.ElementPlus||{})["ElMessageBox"]; const v=api&&api[prop]; return typeof v==='function'?v.bind(api):v; } });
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


/** 数据接口编码 */
const infoFields = [{"name": "title", "label": "标题", "componentType": "input"}, {"name": "course_type", "label": "课程类别", "componentType": "select"}, {"name": "apply_plant", "label": "适用厂区", "componentType": "select"}, {"name": "course_name", "label": "课程名称", "componentType": "input"}, {"name": "course_code", "label": "课程编码", "componentType": "input"}, {"name": "category_id", "label": "类别", "componentType": "cascader"}, {"name": "apply_post", "label": "适用岗位", "componentType": "input"}, {"name": "total_hours", "label": "总学时", "componentType": "input-number"}];
const selectFields = [{"name": "course_type", "label": "课程类别", "componentType": "select"}, {"name": "apply_plant", "label": "适用厂区", "componentType": "select"}];
const simpleFields = [{"name": "course_name", "label": "课程名称", "componentType": "input"}, {"name": "course_code", "label": "课程编码", "componentType": "input"}, {"name": "category_id", "label": "类别", "componentType": "cascader"}, {"name": "apply_post", "label": "适用岗位", "componentType": "input"}, {"name": "total_hours", "label": "总学时", "componentType": "input-number"}];
const route = useRoute();
const router = useRouter();

/** 当前操作的主模块数据ID */
const resourceId = ref(route.query.id || route.query.resourceId || route.query.courseId || null);
/** 标题字段：优先使用主模块第一个展示字段 */
const titleField = infoFields.length > 0 ? infoFields[0].name : 'title';

const mainInfo = ref({});
const stat = ref({});
const userList = ref([]);
const total = ref(0);
const loading = ref(false);
const submitting = ref(false);
const activeStatus = ref('all');
const selectedRows = ref([]);
const query = reactive({ page: 1, perPage: 10, nickName: '', userName: '', phonenumber: '', deptName: '', roleName: '' });

const unallocatedCount = computed(() => {
  const allocated = Number(stat.value.allocatedCount || 0);
  const cancelled = Number(stat.value.cancelledCount || 0);
  const all = Number(stat.value.totalCount || 0);
  if (all > 0) {
    return Math.max(all - allocated, 0)
  }
  return cancelled
});

function callService(code, params) {
  return request({ url: '/api/lc/data-service/' + code, method: 'post', data: params || {} })
}

function unwrap(res) {
  if (!res) {
    return []
  }
  if (res.code === 200) {
    if (Array.isArray(res.data)) {
      return res.data
    }
    if (res.data && Array.isArray(res.data.rows)) {
      return res.data.rows
    }
    if (Array.isArray(res.rows)) {
      return res.rows
    }
    if (res.data && typeof res.data === 'object') {
      return [res.data]
    }
  }
  return []
}

/** 按组件类型格式化字段值：开关类显示「是/否」 */
function formatFieldValue(field, value) {
  if (value === null || value === undefined || value === '') {
    return '—'
  }
  const component = field && field.componentType ? String(field.componentType) : '';
  if (component === 'switch') {
    const text = String(value).trim().toLowerCase();
    return (text === '1' || text === 'true' || text === 'y' || text === 'yes') ? '是' : '否'
  }
  return value
}

/** 滑块字段（显示为进度条） */
function isSliderField(field) {
  return !!field && field.componentType === 'slider'
}

/** 评分字段（显示为星标） */
function isRateField(field) {
  return !!field && field.componentType === 'rate'
}

/** 滑块百分比：0-100，非法值按 0 处理 */
function sliderPercent(value) {
  const num = Number(value);
  if (isNaN(num)) {
    return 0
  }
  return Math.max(0, Math.min(100, Math.round(num)))
}

/** 评分星标数：0-5，非法值按 0 处理 */
function rateValue(value) {
  const num = Number(value);
  if (isNaN(num)) {
    return 0
  }
  return Math.max(0, Math.min(5, num))
}

/** 简易内容字段的截断长度（字符） */
function isLongText(value) {
  return value !== null && value !== undefined && String(value).length > TEXT_TRUNCATE_LIMIT
}

/** 截断内容：超过部分以省略号隐藏 */
function truncateText(value) {
  const text = value === null || value === undefined ? '' : String(value);
  return text.length > TEXT_TRUNCATE_LIMIT ? text.slice(0, TEXT_TRUNCATE_LIMIT) + '…' : text
}

function statusTagType(code) {
  if (code === 'allocated') {
    return 'success'
  }
  if (code === 'cancelled') {
    return 'info'
  }
  return 'warning'
}

async function loadMainInfo() {
  if (!resourceId.value) {
    return
  }
  const rows = unwrap(await callService(MAIN_INFO_CODE, { resourceId: resourceId.value }));
  mainInfo.value = rows[0] || {};
}

async function loadStat() {
  if (!resourceId.value) {
    return
  }
  const rows = unwrap(await callService(STAT_CODE, { resourceId: resourceId.value }));
  stat.value = rows[0] || {};
}

async function loadUserList() {
  if (!resourceId.value) {
    return
  }
  loading.value = true;
  try {
    const params = {
      resourceId: resourceId.value,
      page: query.page,
      perPage: query.perPage,
      nickName: query.nickName,
      userName: query.userName,
      phonenumber: query.phonenumber,
      deptName: query.deptName,
      roleName: query.roleName,
      allocStatus: activeStatus.value
    };
    const res = await callService(USER_LIST_CODE, params);
    const rows = unwrap(res);
    userList.value = rows;
    if (res && res.data && typeof res.data.total !== 'undefined') {
      total.value = Number(res.data.total || 0);
    } else if (res && typeof res.total !== 'undefined') {
      total.value = Number(res.total || 0);
    } else {
      total.value = rows.length;
    }
  } finally {
    loading.value = false;
  }
}

function handleQuery() {
  query.page = 1;
  loadUserList();
}

function handleReset() {
  query.nickName = '';
  query.userName = '';
  query.phonenumber = '';
  query.deptName = '';
  query.roleName = '';
  activeStatus.value = 'all';
  handleQuery();
}

function setStatus(status) {
  activeStatus.value = status;
  handleQuery();
}

function handleSelectionChange(selection) {
  selectedRows.value = selection;
}

async function submitAll(code, rows, tip) {
  submitting.value = true;
  try {
    for (const row of rows) {
      await callService(code, { resourceId: resourceId.value, userId: row.userId });
    }
    ElMessage.success(tip);
    await Promise.all([loadStat(), loadUserList()]);
  } finally {
    submitting.value = false;
  }
}

async function handleJoin() {
  if (selectedRows.value.length === 0) {
    ElMessage.warning('请先勾选要加入分配的用户');
    return
  }
  await submitAll(JOIN_CODE, selectedRows.value, '加入分配成功');
}

async function handleCancel() {
  const targets = selectedRows.value.filter(r => r.allocStatusCode === 'allocated');
  if (targets.length === 0) {
    ElMessage.warning('请勾选状态为已分配的用户');
    return
  }
  await submitAll(CANCEL_CODE, targets, '取消分配成功');
}

async function handleJoinOne(row) {
  await submitAll(JOIN_CODE, [row], '加入分配成功');
}

async function handleCancelOne(row) {
  await submitAll(CANCEL_CODE, [row], '取消分配成功');
}

function goUserDetail(row) {
  router.push({ path: '/system/user', query: { userName: row.userName } });
}

onMounted(async () => {
  if (!resourceId.value) {
    ElMessage.warning('未获取到资源数据ID，请在资源数据列表中打开本页面');
    return
  }
  await Promise.all([loadMainInfo(), loadStat()]);
  await loadUserList();
});

return (_ctx, _cache) => {
  const _component_el_rate = resolveComponent("el-rate");
  const _component_el_tooltip = resolveComponent("el-tooltip");
  const _component_el_button = resolveComponent("el-button");
  const _component_el_input = resolveComponent("el-input");
  const _component_el_option = resolveComponent("el-option");
  const _component_el_select = resolveComponent("el-select");
  const _component_el_table_column = resolveComponent("el-table-column");
  const _component_el_link = resolveComponent("el-link");
  const _component_el_tag = resolveComponent("el-tag");
  const _component_el_table = resolveComponent("el-table");
  const _component_el_pagination = resolveComponent("el-pagination");
  const _directive_loading = resolveDirective("loading");

  return (openBlock(), createElementBlock("div", _hoisted_1, [
    createElementVNode("div", _hoisted_2, [
      createElementVNode("div", _hoisted_3, [
        createElementVNode("div", _hoisted_4, toDisplayString(mainInfo.value[unref(titleField)] || '—'), 1),
        createElementVNode("div", _hoisted_5, [
          (openBlock(), createElementBlock(Fragment, null, renderList(simpleFields, (f) => {
            return createElementVNode("span", {
              key: f.name,
              class: "ra-meta-item"
            }, [
              createElementVNode("span", _hoisted_6, toDisplayString(f.label), 1),
              (isSliderField(f))
                ? (openBlock(), createElementBlock("span", _hoisted_7, [
                    createElementVNode("span", _hoisted_8, [
                      createElementVNode("span", {
                        class: "ra-slider-fill",
                        style: normalizeStyle({ width: sliderPercent(mainInfo.value[f.name]) + '%' })
                      }, null, 4)
                    ]),
                    createElementVNode("span", _hoisted_9, toDisplayString(sliderPercent(mainInfo.value[f.name])) + "%", 1)
                  ]))
                : (isRateField(f))
                  ? (openBlock(), createBlock(_component_el_rate, {
                      key: 1,
                      "model-value": rateValue(mainInfo.value[f.name]),
                      disabled: "",
                      size: "small"
                    }, null, 8, ["model-value"]))
                  : (isLongText(formatFieldValue(f, mainInfo.value[f.name])))
                    ? (openBlock(), createBlock(_component_el_tooltip, {
                        key: 2,
                        content: String(formatFieldValue(f, mainInfo.value[f.name])),
                        placement: "top",
                        effect: "dark"
                      }, {
                        default: withCtx(() => [
                          createElementVNode("span", _hoisted_10, toDisplayString(truncateText(formatFieldValue(f, mainInfo.value[f.name]))), 1)
                        ]),
                        _: 2
                      }, 1032, ["content"]))
                    : (openBlock(), createElementBlock("span", _hoisted_11, toDisplayString(formatFieldValue(f, mainInfo.value[f.name])), 1))
            ])
          }), 64))
        ])
      ]),
      createElementVNode("div", _hoisted_12, [
        (openBlock(), createElementBlock(Fragment, null, renderList(selectFields, (f) => {
          return createElementVNode("div", {
            key: f.name,
            class: "ra-select-item"
          }, [
            (isSliderField(f))
              ? (openBlock(), createElementBlock("div", _hoisted_13, [
                  createElementVNode("span", _hoisted_14, [
                    createElementVNode("span", _hoisted_15, [
                      createElementVNode("span", {
                        class: "ra-slider-fill",
                        style: normalizeStyle({ width: sliderPercent(mainInfo.value[f.name]) + '%' })
                      }, null, 4)
                    ]),
                    createElementVNode("span", _hoisted_16, toDisplayString(sliderPercent(mainInfo.value[f.name])) + "%", 1)
                  ])
                ]))
              : (isRateField(f))
                ? (openBlock(), createElementBlock("div", _hoisted_17, [
                    createVNode(_component_el_rate, {
                      "model-value": rateValue(mainInfo.value[f.name]),
                      disabled: "",
                      size: "small"
                    }, null, 8, ["model-value"])
                  ]))
                : (openBlock(), createElementBlock("div", _hoisted_18, toDisplayString(formatFieldValue(f, mainInfo.value[f.name])), 1)),
            createElementVNode("div", _hoisted_19, toDisplayString(f.label), 1)
          ])
        }), 64))
      ])
    ]),
    createElementVNode("div", _hoisted_20, [
      createElementVNode("div", _hoisted_21, [
        createElementVNode("div", _hoisted_22, [
          createVNode(_component_el_button, {
            type: "primary",
            icon: "Plus",
            loading: submitting.value,
            onClick: handleJoin
          }, {
            default: withCtx(() => [...(_cache[11] || (_cache[11] = [
              createTextVNode("加入分配", -1)
            ]))]),
            _: 1
          }, 8, ["loading"]),
          createVNode(_component_el_button, {
            type: "danger",
            plain: "",
            icon: "Minus",
            loading: submitting.value,
            onClick: handleCancel
          }, {
            default: withCtx(() => [...(_cache[12] || (_cache[12] = [
              createTextVNode("取消分配", -1)
            ]))]),
            _: 1
          }, 8, ["loading"])
        ]),
        createElementVNode("div", _hoisted_23, [
          createElementVNode("div", {
            class: normalizeClass(["ra-status-card", { active: activeStatus.value === 'allocated' }]),
            onClick: _cache[0] || (_cache[0] = $event => (setStatus('allocated')))
          }, [
            createElementVNode("div", _hoisted_24, toDisplayString(stat.value.allocatedCount || 0), 1),
            _cache[13] || (_cache[13] = createElementVNode("div", { class: "ra-status-label" }, "已分配", -1))
          ], 2),
          createElementVNode("div", {
            class: normalizeClass(["ra-status-card", { active: activeStatus.value === 'unallocated' }]),
            onClick: _cache[1] || (_cache[1] = $event => (setStatus('unallocated')))
          }, [
            createElementVNode("div", _hoisted_25, toDisplayString(unallocatedCount.value), 1),
            _cache[14] || (_cache[14] = createElementVNode("div", { class: "ra-status-label" }, "未分配", -1))
          ], 2),
          createElementVNode("div", {
            class: normalizeClass(["ra-status-card", { active: activeStatus.value === 'cancelled' }]),
            onClick: _cache[2] || (_cache[2] = $event => (setStatus('cancelled')))
          }, [
            createElementVNode("div", _hoisted_26, toDisplayString(stat.value.cancelledCount || 0), 1),
            _cache[15] || (_cache[15] = createElementVNode("div", { class: "ra-status-label" }, "已取消分配", -1))
          ], 2)
        ])
      ]),
      createElementVNode("div", _hoisted_27, [
        createElementVNode("div", _hoisted_28, [
          createVNode(_component_el_input, {
            modelValue: query.nickName,
            "onUpdate:modelValue": _cache[3] || (_cache[3] = $event => ((query.nickName) = $event)),
            placeholder: "请输入用户姓名",
            clearable: "",
            class: "ra-query-item",
            onKeyup: withKeys(handleQuery, ["enter"])
          }, null, 8, ["modelValue"]),
          createVNode(_component_el_input, {
            modelValue: query.userName,
            "onUpdate:modelValue": _cache[4] || (_cache[4] = $event => ((query.userName) = $event)),
            placeholder: "请输入用户名",
            clearable: "",
            class: "ra-query-item",
            onKeyup: withKeys(handleQuery, ["enter"])
          }, null, 8, ["modelValue"]),
          createVNode(_component_el_input, {
            modelValue: query.phonenumber,
            "onUpdate:modelValue": _cache[5] || (_cache[5] = $event => ((query.phonenumber) = $event)),
            placeholder: "请输入联系电话",
            clearable: "",
            class: "ra-query-item",
            onKeyup: withKeys(handleQuery, ["enter"])
          }, null, 8, ["modelValue"]),
          createVNode(_component_el_input, {
            modelValue: query.deptName,
            "onUpdate:modelValue": _cache[6] || (_cache[6] = $event => ((query.deptName) = $event)),
            placeholder: "请选择部门名称",
            clearable: "",
            class: "ra-query-item",
            onKeyup: withKeys(handleQuery, ["enter"])
          }, null, 8, ["modelValue"]),
          createVNode(_component_el_input, {
            modelValue: query.roleName,
            "onUpdate:modelValue": _cache[7] || (_cache[7] = $event => ((query.roleName) = $event)),
            placeholder: "请选择角色名称",
            clearable: "",
            class: "ra-query-item",
            onKeyup: withKeys(handleQuery, ["enter"])
          }, null, 8, ["modelValue"]),
          createVNode(_component_el_select, {
            modelValue: activeStatus.value,
            "onUpdate:modelValue": _cache[8] || (_cache[8] = $event => ((activeStatus).value = $event)),
            placeholder: "请选择分配状态",
            class: "ra-query-item"
          }, {
            default: withCtx(() => [
              createVNode(_component_el_option, {
                label: "全部",
                value: "all"
              }),
              createVNode(_component_el_option, {
                label: "已分配",
                value: "allocated"
              }),
              createVNode(_component_el_option, {
                label: "未分配",
                value: "unallocated"
              }),
              createVNode(_component_el_option, {
                label: "已取消分配",
                value: "cancelled"
              })
            ]),
            _: 1
          }, 8, ["modelValue"]),
          createVNode(_component_el_button, {
            type: "primary",
            icon: "Search",
            onClick: handleQuery
          }, {
            default: withCtx(() => [...(_cache[16] || (_cache[16] = [
              createTextVNode("查询", -1)
            ]))]),
            _: 1
          }),
          createVNode(_component_el_button, {
            icon: "Refresh",
            onClick: handleReset
          }, {
            default: withCtx(() => [...(_cache[17] || (_cache[17] = [
              createTextVNode("重置", -1)
            ]))]),
            _: 1
          })
        ]),
        createElementVNode("div", _hoisted_29, [
          withDirectives((openBlock(), createBlock(_component_el_table, {
            data: userList.value,
            height: "100%",
            border: "",
            stripe: "",
            onSelectionChange: handleSelectionChange
          }, {
            default: withCtx(() => [
              createVNode(_component_el_table_column, {
                type: "selection",
                width: "50",
                align: "center"
              }),
              createVNode(_component_el_table_column, {
                label: "用户姓名",
                prop: "nickName",
                "min-width": "110",
                "show-overflow-tooltip": ""
              }, {
                default: withCtx((scope) => [
                  createVNode(_component_el_link, {
                    type: "primary",
                    onClick: $event => (goUserDetail(scope.row))
                  }, {
                    default: withCtx(() => [
                      createTextVNode(toDisplayString(scope.row.nickName), 1)
                    ]),
                    _: 2
                  }, 1032, ["onClick"])
                ]),
                _: 1
              }),
              createVNode(_component_el_table_column, {
                label: "用户名",
                prop: "userName",
                "min-width": "110",
                "show-overflow-tooltip": ""
              }),
              createVNode(_component_el_table_column, {
                label: "联系电话",
                prop: "phonenumber",
                "min-width": "120"
              }),
              createVNode(_component_el_table_column, {
                label: "所属部门",
                prop: "deptName",
                "min-width": "120",
                "show-overflow-tooltip": ""
              }),
              createVNode(_component_el_table_column, {
                label: "角色名称",
                prop: "roleName",
                "min-width": "120",
                "show-overflow-tooltip": ""
              }),
              createVNode(_component_el_table_column, {
                label: "分配状态",
                prop: "allocStatus",
                width: "110",
                align: "center"
              }, {
                default: withCtx((scope) => [
                  createVNode(_component_el_tag, {
                    type: statusTagType(scope.row.allocStatusCode),
                    size: "small"
                  }, {
                    default: withCtx(() => [
                      createTextVNode(toDisplayString(scope.row.allocStatus), 1)
                    ]),
                    _: 2
                  }, 1032, ["type"])
                ]),
                _: 1
              }),
              createVNode(_component_el_table_column, {
                label: "操作",
                width: "110",
                align: "center",
                fixed: "right"
              }, {
                default: withCtx((scope) => [
                  (scope.row.allocStatusCode === 'allocated')
                    ? (openBlock(), createBlock(_component_el_link, {
                        key: 0,
                        type: "danger",
                        onClick: $event => (handleCancelOne(scope.row))
                      }, {
                        default: withCtx(() => [...(_cache[18] || (_cache[18] = [
                          createTextVNode("取消分配", -1)
                        ]))]),
                        _: 1
                      }, 8, ["onClick"]))
                    : (openBlock(), createBlock(_component_el_link, {
                        key: 1,
                        type: "primary",
                        onClick: $event => (handleJoinOne(scope.row))
                      }, {
                        default: withCtx(() => [...(_cache[19] || (_cache[19] = [
                          createTextVNode("加入分配", -1)
                        ]))]),
                        _: 1
                      }, 8, ["onClick"]))
                ]),
                _: 1
              })
            ]),
            _: 1
          }, 8, ["data"])), [
            [_directive_loading, loading.value]
          ])
        ]),
        createElementVNode("div", _hoisted_30, [
          createVNode(_component_el_pagination, {
            "current-page": query.page,
            "onUpdate:currentPage": _cache[9] || (_cache[9] = $event => ((query.page) = $event)),
            "page-size": query.perPage,
            "onUpdate:pageSize": _cache[10] || (_cache[10] = $event => ((query.perPage) = $event)),
            "page-sizes": [10, 20, 50],
            total: total.value,
            layout: "total, sizes, prev, pager, next",
            onSizeChange: handleQuery,
            onCurrentChange: loadUserList
          }, null, 8, ["current-page", "page-size", "total"])
        ])
      ])
    ])
  ]))
}
}

};
const Page = /*#__PURE__*/_export_sfc(_sfc_main, [['__scopeId',"data-v-a19308c6"]]);

export { Page, Page as default };
