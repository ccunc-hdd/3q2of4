const { computed, ref, reactive, onMounted, watch, resolveComponent, openBlock, createElementBlock, createVNode, createSlots, withCtx, createElementVNode, normalizeClass, withDirectives, toDisplayString, createBlock, Fragment, renderList, vShow, createTextVNode, createCommentVNode  } = window.__HC_VUE__ || {};
const { useRoute, useRouter  } = window.__HC_VUE_ROUTER__ || {};

const _export_sfc = (sfc, props) => {
  const target = sfc.__vccOpts || sfc;
  for (const [key, val] of props) {
    target[key] = val;
  }
  return target;
};

const _hoisted_1 = { class: "lc-form-wrapper" };
const _hoisted_2 = { class: "card-header" };
const _hoisted_3 = { class: "header-ops" };
const _hoisted_4 = { class: "lc-form-tab-layout is-horizontal" };
const _hoisted_5 = { class: "lc-form-tab-nav" };
const _hoisted_6 = { class: "lc-form-tab-content" };
const _hoisted_7 = { class: "lc-tab-pane" };
const _hoisted_8 = { key: 0 };
const _hoisted_9 = { key: 0 };
const _hoisted_10 = { key: 0 };
const _hoisted_11 = { key: 0 };
const _hoisted_12 = { key: 0 };
const _hoisted_13 = { key: 0 };
const _hoisted_14 = { key: 0 };
const _hoisted_15 = { key: 0 };
const _hoisted_16 = { key: 0 };
const _hoisted_17 = { key: 0 };
const _hoisted_18 = { key: 0 };
const _hoisted_19 = { key: 0 };
const _hoisted_20 = { key: 0 };
const _hoisted_21 = {
  key: 0,
  style: {"white-space":"pre-wrap"}
};
const _hoisted_22 = { class: "lc-tab-pane" };
const _hoisted_23 = { class: "lc-tab-pane" };
const _hoisted_24 = {
  key: 0,
  class: "form-footer-actions"
};

const _sfc_main = {
  __name: 'Page',
  props: {
  id: { type: [String, Number], default: undefined },
  mode: { type: String, default: undefined } // add, edit, view, audit, copy
},
  emits: ['success', 'cancel', 'switch-mode'],
  setup(__props, { emit: __emit }) {

const ElMessage = new Proxy(function(){}, { apply(_t,_this,args){ const fn=(window.ElementPlus||{})["ElMessage"]; if(typeof fn==='function') return fn(...args); console.error('[lowcode] window.ElementPlus.ElMessage 未注入'); }, get(_t,prop){ const api=(window.ElementPlus||{})["ElMessage"]; const v=api&&api[prop]; return typeof v==='function'?v.bind(api):v; } });
const request = (window.__HC_REQUEST__ || function(){ return Promise.reject(new Error("request not injected")); });
const useMetadataStore = () => (window.__HC_STORES__ && window.__HC_STORES__["metadata"]) || { 
                    actions: {}, 
                    state: () => ({}),
                    getCategoryTree: () => Promise.resolve([]),
                    getDictAsync: () => Promise.resolve([])
                };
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


const metadataStore = useMetadataStore();

const props = __props;

const route = useRoute();
const router = useRouter();
const emit = __emit;

const normalizePageMode = (mode) => {
  const m = (mode ?? '').toString().toLowerCase().trim();
  if (['edit', 'update', 'modify'].includes(m)) return 'edit';
  if (['add', 'create', 'new'].includes(m)) return 'add';
  if (['copy', 'clone'].includes(m)) return 'copy';
  if (['view', 'detail', 'read'].includes(m)) return 'view';
  if (m === 'audit') return 'audit';
  return m || 'add';
};
const currentId = computed(() => {
  // 如果通过 Props 传入了模式，说明它是作为子表单操作，ID 必须来自 Props 或后续提交产生，绝不能读取全局路由
  if (props.mode) return props.id;
  return props.id || (route && route.path && route.path.includes('/dynamic/') ? route.query?.id : undefined);
});
const currentMode = computed(() => {
  const raw = props.mode || (route && route.path && route.path.includes('/dynamic/') ? route.query?.mode : undefined);
  if (raw != null && raw !== '') return normalizePageMode(raw);
  return currentId.value ? 'view' : 'add';
});

const formRef = ref();
const submitLoading = ref(false);
const modelId = ref('383922947301183488');
const tableName = ref('lc_peixunjihua_aqsctrain');
const appId = ref(sessionStorage.getItem('App-Id'));
// 默认无权，权限接口返回后再显示保存和编辑按钮
const modelPerm = reactive({
  loaded: false,
  canView: 0,
  canAdd: 0,
  canEdit: 0
});
const loadModelPermission = async () => {
  try {
    const res = await request({
      url: '/lowCode/modelRole/currentUserInfo/' + modelId.value,
      method: 'get'
    });
    if (res.code === 200 && res.data) {
      modelPerm.canView = Number(res.data.canView) === 1 ? 1 : 0;
      modelPerm.canAdd = Number(res.data.canAdd) === 1 ? 1 : 0;
      modelPerm.canEdit = Number(res.data.canEdit) === 1 ? 1 : 0;
    }
  } catch (e) {
    console.error('加载模块权限失败:', e);
  } finally {
    modelPerm.loaded = true;
  }
};


// === 选项卡状态 ===
const activeTabName = ref("detail");

const train_typeOptions = ref([]);
const train_basisOptions = ref([]);
const plan_plantOptions = ref([]);
const plan_statusOptions = ref([]);

const form = reactive({
  plan_name: undefined,
  plan_code: undefined,
  train_type: undefined,
  train_basis: undefined,
  plan_plant: undefined,
  scope_desc: undefined,
  start_date: undefined,
  end_date: undefined,
  require_hours: undefined,
  plan_finish_date: undefined,
  actual_finish_date: undefined,
  owner_ref: undefined,
  plan_status: undefined,
  issue_time: undefined,
  plan_remark: undefined,
  attachment: undefined,
  trainee_user: undefined,
  plan_courses: undefined,
  trainees: undefined,
});

const rules = computed(() => {
  const r = {};
  r.plan_name = [{ required: true, message: '请输入计划名称', trigger: 'blur' }];
  r.plan_code = [{ required: true, message: '请输入计划编号', trigger: 'blur' }];
  r.train_type = [{ required: true, message: '请输入培训类型', trigger: 'blur' }];
  r.start_date = [{ required: true, message: '请输入开始日期', trigger: 'blur' }];
  r.end_date = [{ required: true, message: '请输入结束日期', trigger: 'blur' }];
  r.require_hours = [{ required: true, message: '请输入要求学时', trigger: 'blur' }];
  r.owner_ref = [{ required: true, message: '请输入责任人', trigger: 'blur' }];
  r.plan_status = [{ required: true, message: '请输入计划状态', trigger: 'blur' }];
  return r;
});

const isReadOnly = computed(() => ['view', 'detail', 'audit'].includes(currentMode.value));
const isHideButtons = computed(() => ['view', 'detail', 'audit'].includes(currentMode.value));
const canSubmit = computed(() => {
  if (!modelPerm.loaded || isHideButtons.value) return false;
  if (currentMode.value === 'edit') return modelPerm.canEdit === 1;
  return modelPerm.canAdd === 1;
});


const loadOptions = async () => {
  metadataStore.getCategoryTree('lc_peixunjihua_aqsctrain_train_type', appId.value).then(data => {
    if (['select', 'radio', 'checkbox', 'checkbox-group', 'transfer'].includes('select')) {
      train_typeOptions.value = (data && data.length > 0 && data[0].children) ? data[0].children : (data || []);
    } else {
      train_typeOptions.value = data || [];
    }
  });
  metadataStore.getCategoryTree('lc_peixunjihua_aqsctrain_train_basis', appId.value).then(data => {
    if (['select', 'radio', 'checkbox', 'checkbox-group', 'transfer'].includes('select')) {
      train_basisOptions.value = (data && data.length > 0 && data[0].children) ? data[0].children : (data || []);
    } else {
      train_basisOptions.value = data || [];
    }
  });
  metadataStore.getCategoryTree('lc_peixunjihua_aqsctrain_plan_plant', appId.value).then(data => {
    if (['select', 'radio', 'checkbox', 'checkbox-group', 'transfer'].includes('select')) {
      plan_plantOptions.value = (data && data.length > 0 && data[0].children) ? data[0].children : (data || []);
    } else {
      plan_plantOptions.value = data || [];
    }
  });
  plan_statusOptions.value = [{"id":"草稿","label":"草稿","name":"草稿"},{"id":"待审批","label":"待审批","name":"待审批"},{"id":"已下达","label":"已下达","name":"已下达"},{"id":"已关闭","label":"已关闭","name":"已关闭"}];
};

const loadDetail = async () => {
  try {
    const res = await request({
      url: `/lowCode/data/${tableName.value}/${currentId.value}`,
      method: 'get'
    });
    if (res.code === 200 && res.data) {
      const row = res.data;
      if (row.attachment && typeof row.attachment === 'string') {
        try { row.attachment = safeJsonParse(row.attachment); } catch (e) { row.attachment = []; }
      } else if (!row.attachment) {
        row.attachment = [];
      }
      Object.assign(form, row);
    }
  } catch (error) {
    // console.error('加载详情失败', error);
  }
};

onMounted(async () => {
  await loadModelPermission();
  loadOptions();
  if (currentId.value && !['add', 'relate'].includes(currentMode.value)) {
    await loadDetail();
  }
});

watch(() => [currentId.value, currentMode.value], async ([newId, newMode]) => {
  if (newId && !['add', 'relate'].includes(newMode)) {
    await loadDetail();
  }
}, { immediate: false });

const onSubmit = async () => {
  if (!formRef.value) return;
  const requiredPerm = currentMode.value === 'edit' ? modelPerm.canEdit : modelPerm.canAdd;
  if (!modelPerm.loaded || requiredPerm !== 1) {
    ElMessage.warning(currentMode.value === 'edit' ? '没有修改权限' : '没有新增权限');
    return;
  }
  await formRef.value.validate(async (valid) => {
    if (valid) {
      submitLoading.value = true;
      try {
        const postData = reactive({ ...form });
        if (Array.isArray(postData.attachment)) {
          postData.attachment = JSON.stringify(postData.attachment);
        }
        const isEdit = currentMode.value === 'edit';
        if (currentMode.value === 'copy') {
          delete postData.id;
        }
        const url = isEdit ? `/lowCode/data/${tableName.value}/${currentId.value}` : `/lowCode/data/${tableName.value}`;
        const method = isEdit ? 'put' : 'post';
        const res = await request({
          url,
          method,
          data: postData
        });

        if (res.code === 200) {
          const successText = isEdit ? '修改' : (currentMode.value === 'copy' ? '复制' : '提交');
          ElMessage.success(`${successText}成功`);
          const entryId = isEdit ? currentId.value : (res.data?.id || res.data || res.id);
          emit('success', entryId);
          // 如果是作为组件子项（有 props.mode）或者是关联新增/复制，则在此终止，防止对主路由产生副作用
          if (props.mode || ['relate', 'copy'].includes(currentMode.value)) return;

          emit('switch-mode', 'view', entryId);

          if (router && route && route.path && route.path.includes('/dynamic/')) {
            router.push({ path: route.path, query: { ...route.query, mode: 'view', id: entryId } });
          }
        } else {
          ElMessage.error(res.msg || '提交失败');
        }
      } catch (error) {
        // console.error('提交失败', error);
      } finally {
        submitLoading.value = false;
      }
    }
  });
};

const onReset = () => {
  formRef.value.resetFields();
};

const handleEdit = () => {
  if (!modelPerm.loaded || modelPerm.canEdit !== 1) {
    ElMessage.warning('没有修改权限');
    return;
  }
  emit('switch-mode', 'edit');
  // 只有非组件形式（无 props.mode）且路由匹配时，才允许修改全局 url
  if (!props.mode && router && route && route.path && route.path.includes('/dynamic/')) {
    router.push({ path: route.path, query: { ...route.query, mode: 'edit', id: currentId.value } });
  }
};

const safeJsonParse = (str) => {
  if (!str) return [];
  try {
    const trimmed = str.trim();
    if (trimmed.startsWith('[') || trimmed.startsWith('{')) {
      const processedStr = trimmed
        .replace(/:\s*(-?\d{15,})(?=\s*[,}\]])/g, ': "$1"')
        .replace(/([\[,]\s*)(-?\d{15,})(?=\s*[,}\]])/g, '$1"$2"');
      return JSON.parse(processedStr);
    }
    return trimmed;
  } catch (e) {
    try {
      return JSON.parse(str);
    } catch (err) {
      return [];
    }
  }
};

const getLabel = (options, value) => {
  if (!options || options.length === 0 || value === undefined || value === null || value === '') return value;
  let valArr = value;
  if (typeof value === 'string' && value.startsWith('[') && value.endsWith(']')) {
    try { valArr = safeJsonParse(value); } catch (e) { valArr = value; }
  }
  const getValueLabel = (val) => {
    const stack = [...options];
    while (stack.length > 0) {
      const node = stack.pop();
      if (String(node.id || node.value) === String(val)) return node.name || node.label;
      if (node.children && node.children.length > 0) stack.push(...node.children);
    }
    return val;
  };
  if (Array.isArray(valArr)) {
    return valArr.map(v => getValueLabel(v)).join(', ');
  }
  return getValueLabel(valArr);
};

const getUploadAction = (tName) => {
  return `/lowCode/file/upload/${tName}`;
};

return (_ctx, _cache) => {
  const _component_el_button = resolveComponent("el-button");
  const _component_el_input = resolveComponent("el-input");
  const _component_el_form_item = resolveComponent("el-form-item");
  const _component_el_col = resolveComponent("el-col");
  const _component_el_option = resolveComponent("el-option");
  const _component_el_select = resolveComponent("el-select");
  const _component_el_date_picker = resolveComponent("el-date-picker");
  const _component_el_input_number = resolveComponent("el-input-number");
  const _component_RelatedField = resolveComponent("RelatedField");
  const _component_file_upload = resolveComponent("file-upload");
  const _component_el_row = resolveComponent("el-row");
  const _component_el_form = resolveComponent("el-form");
  const _component_el_card = resolveComponent("el-card");

  return (openBlock(), createElementBlock("div", _hoisted_1, [
    createVNode(_component_el_card, { shadow: "hover" }, createSlots({
      default: withCtx(() => [
        createVNode(_component_el_form, {
          model: form,
          rules: rules.value,
          ref_key: "formRef",
          ref: formRef,
          "label-width": "160px",
          class: "lc-table-form",
          disabled: isReadOnly.value
        }, {
          default: withCtx(() => [
            createElementVNode("div", _hoisted_4, [
              createElementVNode("div", _hoisted_5, [
                createElementVNode("div", {
                  class: normalizeClass(["lc-nav-item", { active: activeTabName.value === 'detail' }]),
                  onClick: _cache[0] || (_cache[0] = $event => (activeTabName.value = 'detail'))
                }, "内容详情", 2),
                createElementVNode("div", {
                  class: normalizeClass(["lc-nav-item", { active: activeTabName.value === 'plan_courses' }]),
                  onClick: _cache[1] || (_cache[1] = $event => (activeTabName.value = 'plan_courses'))
                }, [...(_cache[23] || (_cache[23] = [
                  createElementVNode("span", null, "计划课程", -1)
                ]))], 2),
                createElementVNode("div", {
                  class: normalizeClass(["lc-nav-item", { active: activeTabName.value === 'trainees' }]),
                  onClick: _cache[2] || (_cache[2] = $event => (activeTabName.value = 'trainees'))
                }, [...(_cache[24] || (_cache[24] = [
                  createElementVNode("span", null, "参训对象", -1)
                ]))], 2)
              ]),
              createElementVNode("div", _hoisted_6, [
                withDirectives(createElementVNode("div", _hoisted_7, [
                  createVNode(_component_el_row, { gutter: 0 }, {
                    default: withCtx(() => [
                      createVNode(_component_el_col, { span: 12 }, {
                        default: withCtx(() => [
                          createVNode(_component_el_form_item, {
                            label: "计划名称",
                            prop: "plan_name"
                          }, {
                            default: withCtx(() => [
                              (isReadOnly.value)
                                ? (openBlock(), createElementBlock("span", _hoisted_8, toDisplayString(form.plan_name), 1))
                                : (openBlock(), createBlock(_component_el_input, {
                                    key: 1,
                                    modelValue: form.plan_name,
                                    "onUpdate:modelValue": _cache[3] || (_cache[3] = $event => ((form.plan_name) = $event)),
                                    placeholder: "请输入计划名称"
                                  }, null, 8, ["modelValue"]))
                            ]),
                            _: 1
                          })
                        ]),
                        _: 1
                      }),
                      createVNode(_component_el_col, { span: 12 }, {
                        default: withCtx(() => [
                          createVNode(_component_el_form_item, {
                            label: "计划编号",
                            prop: "plan_code"
                          }, {
                            default: withCtx(() => [
                              (isReadOnly.value)
                                ? (openBlock(), createElementBlock("span", _hoisted_9, toDisplayString(form.plan_code), 1))
                                : (openBlock(), createBlock(_component_el_input, {
                                    key: 1,
                                    modelValue: form.plan_code,
                                    "onUpdate:modelValue": _cache[4] || (_cache[4] = $event => ((form.plan_code) = $event)),
                                    placeholder: "请输入计划编号"
                                  }, null, 8, ["modelValue"]))
                            ]),
                            _: 1
                          })
                        ]),
                        _: 1
                      }),
                      createVNode(_component_el_col, { span: 12 }, {
                        default: withCtx(() => [
                          createVNode(_component_el_form_item, {
                            label: "培训类型",
                            prop: "train_type"
                          }, {
                            default: withCtx(() => [
                              (isReadOnly.value)
                                ? (openBlock(), createElementBlock("span", _hoisted_10, toDisplayString(getLabel(train_typeOptions.value, form.train_type)), 1))
                                : (openBlock(), createBlock(_component_el_select, {
                                    key: 1,
                                    modelValue: form.train_type,
                                    "onUpdate:modelValue": _cache[5] || (_cache[5] = $event => ((form.train_type) = $event)),
                                    placeholder: "请选择培训类型",
                                    style: {"width":"100%"}
                                  }, {
                                    default: withCtx(() => [
                                      (openBlock(true), createElementBlock(Fragment, null, renderList(train_typeOptions.value, (item) => {
                                        return (openBlock(), createBlock(_component_el_option, {
                                          key: item.id,
                                          label: item.label,
                                          value: item.id
                                        }, null, 8, ["label", "value"]))
                                      }), 128))
                                    ]),
                                    _: 1
                                  }, 8, ["modelValue"]))
                            ]),
                            _: 1
                          })
                        ]),
                        _: 1
                      }),
                      createVNode(_component_el_col, { span: 12 }, {
                        default: withCtx(() => [
                          createVNode(_component_el_form_item, {
                            label: "培训依据",
                            prop: "train_basis"
                          }, {
                            default: withCtx(() => [
                              (isReadOnly.value)
                                ? (openBlock(), createElementBlock("span", _hoisted_11, toDisplayString(getLabel(train_basisOptions.value, form.train_basis)), 1))
                                : (openBlock(), createBlock(_component_el_select, {
                                    key: 1,
                                    modelValue: form.train_basis,
                                    "onUpdate:modelValue": _cache[6] || (_cache[6] = $event => ((form.train_basis) = $event)),
                                    placeholder: "请选择培训依据",
                                    style: {"width":"100%"}
                                  }, {
                                    default: withCtx(() => [
                                      (openBlock(true), createElementBlock(Fragment, null, renderList(train_basisOptions.value, (item) => {
                                        return (openBlock(), createBlock(_component_el_option, {
                                          key: item.id,
                                          label: item.label,
                                          value: item.id
                                        }, null, 8, ["label", "value"]))
                                      }), 128))
                                    ]),
                                    _: 1
                                  }, 8, ["modelValue"]))
                            ]),
                            _: 1
                          })
                        ]),
                        _: 1
                      }),
                      createVNode(_component_el_col, { span: 12 }, {
                        default: withCtx(() => [
                          createVNode(_component_el_form_item, {
                            label: "所属厂区",
                            prop: "plan_plant"
                          }, {
                            default: withCtx(() => [
                              (isReadOnly.value)
                                ? (openBlock(), createElementBlock("span", _hoisted_12, toDisplayString(getLabel(plan_plantOptions.value, form.plan_plant)), 1))
                                : (openBlock(), createBlock(_component_el_select, {
                                    key: 1,
                                    modelValue: form.plan_plant,
                                    "onUpdate:modelValue": _cache[7] || (_cache[7] = $event => ((form.plan_plant) = $event)),
                                    placeholder: "请选择所属厂区",
                                    style: {"width":"100%"}
                                  }, {
                                    default: withCtx(() => [
                                      (openBlock(true), createElementBlock(Fragment, null, renderList(plan_plantOptions.value, (item) => {
                                        return (openBlock(), createBlock(_component_el_option, {
                                          key: item.id,
                                          label: item.label,
                                          value: item.id
                                        }, null, 8, ["label", "value"]))
                                      }), 128))
                                    ]),
                                    _: 1
                                  }, 8, ["modelValue"]))
                            ]),
                            _: 1
                          })
                        ]),
                        _: 1
                      }),
                      createVNode(_component_el_col, { span: 12 }, {
                        default: withCtx(() => [
                          createVNode(_component_el_form_item, {
                            label: "参训范围",
                            prop: "scope_desc"
                          }, {
                            default: withCtx(() => [
                              (isReadOnly.value)
                                ? (openBlock(), createElementBlock("span", _hoisted_13, toDisplayString(form.scope_desc), 1))
                                : (openBlock(), createBlock(_component_el_input, {
                                    key: 1,
                                    modelValue: form.scope_desc,
                                    "onUpdate:modelValue": _cache[8] || (_cache[8] = $event => ((form.scope_desc) = $event)),
                                    placeholder: "请输入参训范围"
                                  }, null, 8, ["modelValue"]))
                            ]),
                            _: 1
                          })
                        ]),
                        _: 1
                      }),
                      createVNode(_component_el_col, { span: 12 }, {
                        default: withCtx(() => [
                          createVNode(_component_el_form_item, {
                            label: "开始日期",
                            prop: "start_date"
                          }, {
                            default: withCtx(() => [
                              (isReadOnly.value)
                                ? (openBlock(), createElementBlock("span", _hoisted_14, toDisplayString(form.start_date), 1))
                                : (openBlock(), createBlock(_component_el_date_picker, {
                                    key: 1,
                                    modelValue: form.start_date,
                                    "onUpdate:modelValue": _cache[9] || (_cache[9] = $event => ((form.start_date) = $event)),
                                    type: "date",
                                    "value-format": "YYYY-MM-DD",
                                    placeholder: "选择日期",
                                    style: {"width":"100%"}
                                  }, null, 8, ["modelValue"]))
                            ]),
                            _: 1
                          })
                        ]),
                        _: 1
                      }),
                      createVNode(_component_el_col, { span: 12 }, {
                        default: withCtx(() => [
                          createVNode(_component_el_form_item, {
                            label: "结束日期",
                            prop: "end_date"
                          }, {
                            default: withCtx(() => [
                              (isReadOnly.value)
                                ? (openBlock(), createElementBlock("span", _hoisted_15, toDisplayString(form.end_date), 1))
                                : (openBlock(), createBlock(_component_el_date_picker, {
                                    key: 1,
                                    modelValue: form.end_date,
                                    "onUpdate:modelValue": _cache[10] || (_cache[10] = $event => ((form.end_date) = $event)),
                                    type: "date",
                                    "value-format": "YYYY-MM-DD",
                                    placeholder: "选择日期",
                                    style: {"width":"100%"}
                                  }, null, 8, ["modelValue"]))
                            ]),
                            _: 1
                          })
                        ]),
                        _: 1
                      }),
                      createVNode(_component_el_col, { span: 12 }, {
                        default: withCtx(() => [
                          createVNode(_component_el_form_item, {
                            label: "要求学时",
                            prop: "require_hours"
                          }, {
                            default: withCtx(() => [
                              (isReadOnly.value)
                                ? (openBlock(), createElementBlock("span", _hoisted_16, toDisplayString(form.require_hours), 1))
                                : (openBlock(), createBlock(_component_el_input_number, {
                                    key: 1,
                                    modelValue: form.require_hours,
                                    "onUpdate:modelValue": _cache[11] || (_cache[11] = $event => ((form.require_hours) = $event)),
                                    placeholder: "请输入要求学时"
                                  }, null, 8, ["modelValue"]))
                            ]),
                            _: 1
                          })
                        ]),
                        _: 1
                      }),
                      createVNode(_component_el_col, { span: 12 }, {
                        default: withCtx(() => [
                          createVNode(_component_el_form_item, {
                            label: "计划完成时间",
                            prop: "plan_finish_date"
                          }, {
                            default: withCtx(() => [
                              (isReadOnly.value)
                                ? (openBlock(), createElementBlock("span", _hoisted_17, toDisplayString(form.plan_finish_date), 1))
                                : (openBlock(), createBlock(_component_el_date_picker, {
                                    key: 1,
                                    modelValue: form.plan_finish_date,
                                    "onUpdate:modelValue": _cache[12] || (_cache[12] = $event => ((form.plan_finish_date) = $event)),
                                    type: "date",
                                    "value-format": "YYYY-MM-DD",
                                    placeholder: "选择日期",
                                    style: {"width":"100%"}
                                  }, null, 8, ["modelValue"]))
                            ]),
                            _: 1
                          })
                        ]),
                        _: 1
                      }),
                      createVNode(_component_el_col, { span: 12 }, {
                        default: withCtx(() => [
                          createVNode(_component_el_form_item, {
                            label: "实际完成时间",
                            prop: "actual_finish_date"
                          }, {
                            default: withCtx(() => [
                              (isReadOnly.value)
                                ? (openBlock(), createElementBlock("span", _hoisted_18, toDisplayString(form.actual_finish_date), 1))
                                : (openBlock(), createBlock(_component_el_date_picker, {
                                    key: 1,
                                    modelValue: form.actual_finish_date,
                                    "onUpdate:modelValue": _cache[13] || (_cache[13] = $event => ((form.actual_finish_date) = $event)),
                                    type: "date",
                                    "value-format": "YYYY-MM-DD",
                                    placeholder: "选择日期",
                                    style: {"width":"100%"}
                                  }, null, 8, ["modelValue"]))
                            ]),
                            _: 1
                          })
                        ]),
                        _: 1
                      }),
                      createVNode(_component_el_col, { span: 24 }, {
                        default: withCtx(() => [
                          createVNode(_component_el_form_item, {
                            label: "责任人",
                            prop: "owner_ref"
                          }, {
                            default: withCtx(() => [
                              createVNode(_component_RelatedField, {
                                modelValue: form.owner_ref,
                                "onUpdate:modelValue": _cache[14] || (_cache[14] = $event => ((form.owner_ref) = $event)),
                                "table-name": "lc_peixunjihua_aqsctrain",
                                "column-name": "owner_ref",
                                "dialog-type": "select",
                                "show-type": "title",
                                placeholder: "请选择责任人",
                                disabled: isReadOnly.value
                              }, null, 8, ["modelValue", "disabled"])
                            ]),
                            _: 1
                          })
                        ]),
                        _: 1
                      }),
                      createVNode(_component_el_col, { span: 12 }, {
                        default: withCtx(() => [
                          createVNode(_component_el_form_item, {
                            label: "计划状态",
                            prop: "plan_status"
                          }, {
                            default: withCtx(() => [
                              (isReadOnly.value)
                                ? (openBlock(), createElementBlock("span", _hoisted_19, toDisplayString(getLabel(plan_statusOptions.value, form.plan_status)), 1))
                                : (openBlock(), createBlock(_component_el_select, {
                                    key: 1,
                                    modelValue: form.plan_status,
                                    "onUpdate:modelValue": _cache[15] || (_cache[15] = $event => ((form.plan_status) = $event)),
                                    placeholder: "请选择计划状态",
                                    style: {"width":"100%"}
                                  }, {
                                    default: withCtx(() => [
                                      (openBlock(true), createElementBlock(Fragment, null, renderList(plan_statusOptions.value, (item) => {
                                        return (openBlock(), createBlock(_component_el_option, {
                                          key: item.id,
                                          label: item.label,
                                          value: item.id
                                        }, null, 8, ["label", "value"]))
                                      }), 128))
                                    ]),
                                    _: 1
                                  }, 8, ["modelValue"]))
                            ]),
                            _: 1
                          })
                        ]),
                        _: 1
                      }),
                      createVNode(_component_el_col, { span: 12 }, {
                        default: withCtx(() => [
                          createVNode(_component_el_form_item, {
                            label: "下达时间",
                            prop: "issue_time"
                          }, {
                            default: withCtx(() => [
                              (isReadOnly.value)
                                ? (openBlock(), createElementBlock("span", _hoisted_20, toDisplayString(form.issue_time), 1))
                                : (openBlock(), createBlock(_component_el_date_picker, {
                                    key: 1,
                                    modelValue: form.issue_time,
                                    "onUpdate:modelValue": _cache[16] || (_cache[16] = $event => ((form.issue_time) = $event)),
                                    type: "datetime",
                                    "value-format": "YYYY-MM-DD HH:mm:ss",
                                    placeholder: "选择日期时间",
                                    style: {"width":"100%"}
                                  }, null, 8, ["modelValue"]))
                            ]),
                            _: 1
                          })
                        ]),
                        _: 1
                      }),
                      createVNode(_component_el_col, { span: 24 }, {
                        default: withCtx(() => [
                          createVNode(_component_el_form_item, {
                            label: "计划说明",
                            prop: "plan_remark"
                          }, {
                            default: withCtx(() => [
                              (isReadOnly.value)
                                ? (openBlock(), createElementBlock("div", _hoisted_21, toDisplayString(form.plan_remark), 1))
                                : (openBlock(), createBlock(_component_el_input, {
                                    key: 1,
                                    type: "textarea",
                                    modelValue: form.plan_remark,
                                    "onUpdate:modelValue": _cache[17] || (_cache[17] = $event => ((form.plan_remark) = $event)),
                                    rows: 3,
                                    placeholder: "请输入计划说明"
                                  }, null, 8, ["modelValue"]))
                            ]),
                            _: 1
                          })
                        ]),
                        _: 1
                      }),
                      createVNode(_component_el_col, { span: 24 }, {
                        default: withCtx(() => [
                          createVNode(_component_el_form_item, {
                            label: "计划附件",
                            prop: "attachment"
                          }, {
                            default: withCtx(() => [
                              createVNode(_component_file_upload, {
                                modelValue: form.attachment,
                                "onUpdate:modelValue": _cache[18] || (_cache[18] = $event => ((form.attachment) = $event)),
                                "file-size": 0,
                                "file-type": [],
                                "file-total-size": 0,
                                action: getUploadAction('lc_peixunjihua_aqsctrain'),
                                disabled: isReadOnly.value
                              }, null, 8, ["modelValue", "action", "disabled"])
                            ]),
                            _: 1
                          })
                        ]),
                        _: 1
                      }),
                      createVNode(_component_el_col, { span: 24 }, {
                        default: withCtx(() => [
                          createVNode(_component_el_form_item, {
                            label: "参训学员",
                            prop: "trainee_user"
                          }, {
                            default: withCtx(() => [
                              createVNode(_component_RelatedField, {
                                modelValue: form.trainee_user,
                                "onUpdate:modelValue": _cache[19] || (_cache[19] = $event => ((form.trainee_user) = $event)),
                                "table-name": "lc_peixunjihua_aqsctrain",
                                "column-name": "trainee_user",
                                "dialog-type": "select",
                                "show-type": "title",
                                placeholder: "请选择参训学员",
                                disabled: isReadOnly.value
                              }, null, 8, ["modelValue", "disabled"])
                            ]),
                            _: 1
                          })
                        ]),
                        _: 1
                      })
                    ]),
                    _: 1
                  })
                ], 512), [
                  [vShow, activeTabName.value === 'detail']
                ]),
                withDirectives(createElementVNode("div", _hoisted_22, [
                  createVNode(_component_el_row, { gutter: 0 }, {
                    default: withCtx(() => [
                      createVNode(_component_el_col, { span: 24 }, {
                        default: withCtx(() => [
                          createVNode(_component_el_form_item, {
                            label: "计划课程",
                            prop: "plan_courses"
                          }, {
                            default: withCtx(() => [
                              createVNode(_component_RelatedField, {
                                modelValue: form.plan_courses,
                                "onUpdate:modelValue": _cache[20] || (_cache[20] = $event => ((form.plan_courses) = $event)),
                                "table-name": "lc_peixunjihua_aqsctrain",
                                "column-name": "plan_courses",
                                "dialog-type": "select",
                                "show-type": "title",
                                placeholder: "请选择计划课程",
                                disabled: isReadOnly.value
                              }, null, 8, ["modelValue", "disabled"])
                            ]),
                            _: 1
                          })
                        ]),
                        _: 1
                      })
                    ]),
                    _: 1
                  })
                ], 512), [
                  [vShow, activeTabName.value === 'plan_courses']
                ]),
                withDirectives(createElementVNode("div", _hoisted_23, [
                  createVNode(_component_el_row, { gutter: 0 }, {
                    default: withCtx(() => [
                      createVNode(_component_el_col, { span: 24 }, {
                        default: withCtx(() => [
                          createVNode(_component_el_form_item, {
                            label: "参训对象",
                            prop: "trainees"
                          }, {
                            default: withCtx(() => [
                              createVNode(_component_RelatedField, {
                                modelValue: form.trainees,
                                "onUpdate:modelValue": _cache[21] || (_cache[21] = $event => ((form.trainees) = $event)),
                                "table-name": "lc_peixunjihua_aqsctrain",
                                "column-name": "trainees",
                                "dialog-type": "insert",
                                "show-type": "table",
                                placeholder: "请选择参训对象",
                                disabled: isReadOnly.value
                              }, null, 8, ["modelValue", "disabled"])
                            ]),
                            _: 1
                          })
                        ]),
                        _: 1
                      })
                    ]),
                    _: 1
                  })
                ], 512), [
                  [vShow, activeTabName.value === 'trainees']
                ])
              ])
            ])
          ]),
          _: 1
        }, 8, ["model", "rules", "disabled"]),
        (canSubmit.value)
          ? (openBlock(), createElementBlock("div", _hoisted_24, [
              createVNode(_component_el_button, {
                type: "primary",
                onClick: onSubmit,
                loading: submitLoading.value
              }, {
                default: withCtx(() => [...(_cache[25] || (_cache[25] = [
                  createTextVNode("提交", -1)
                ]))]),
                _: 1
              }, 8, ["loading"]),
              createVNode(_component_el_button, { onClick: onReset }, {
                default: withCtx(() => [...(_cache[26] || (_cache[26] = [
                  createTextVNode("重置", -1)
                ]))]),
                _: 1
              })
            ]))
          : createCommentVNode("", true)
      ]),
      _: 2
    }, [
      (modelPerm.canEdit === 1 && currentMode.value === 'view' && !['1', '2', 1, 2].includes(form?.audit_status))
        ? {
            name: "header",
            fn: withCtx(() => [
              createElementVNode("div", _hoisted_2, [
                createElementVNode("div", _hoisted_3, [
                  createVNode(_component_el_button, {
                    type: "primary",
                    onClick: handleEdit
                  }, {
                    default: withCtx(() => [...(_cache[22] || (_cache[22] = [
                      createTextVNode("编辑", -1)
                    ]))]),
                    _: 1
                  })
                ])
              ])
            ]),
            key: "0"
          }
        : undefined
    ]), 1024)
  ]))
}
}

};
const Page = /*#__PURE__*/_export_sfc(_sfc_main, [['__scopeId',"data-v-f5d40136"]]);

export { Page, Page as default };
