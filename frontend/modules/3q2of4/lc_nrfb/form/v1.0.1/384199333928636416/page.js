const { computed, ref, reactive, onMounted, watch, resolveComponent, openBlock, createElementBlock, createVNode, createSlots, withCtx, createElementVNode, toDisplayString, createBlock, Fragment, renderList, createTextVNode, createCommentVNode  } = window.__HC_VUE__ || {};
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
const _hoisted_4 = { key: 0 };
const _hoisted_5 = { key: 0 };
const _hoisted_6 = {
  key: 0,
  style: {"white-space":"pre-wrap"}
};
const _hoisted_7 = { key: 0 };
const _hoisted_8 = { key: 0 };
const _hoisted_9 = { key: 0 };
const _hoisted_10 = { key: 0 };
const _hoisted_11 = { key: 0 };
const _hoisted_12 = { key: 0 };
const _hoisted_13 = { key: 0 };
const _hoisted_14 = { key: 0 };
const _hoisted_15 = { key: 0 };
const _hoisted_16 = ["innerHTML"];
const _hoisted_17 = {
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


useMetadataStore();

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
const modelId = ref('349110370654359552');
const tableName = ref('lc_nrfb');
ref(sessionStorage.getItem('App-Id'));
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



const category_idOptions = ref([]);
const content_typeOptions = ref([]);
const audit_stateOptions = ref([]);

const form = reactive({
  title: undefined,
  subtitle: undefined,
  summary: undefined,
  category_id: undefined,
  content_type: undefined,
  source: undefined,
  author: undefined,
  is_top: undefined,
  is_recommend: undefined,
  publish_date: undefined,
  view_count: undefined,
  audit_state: undefined,
  link_url: undefined,
  resource_url: undefined,
  attachment: undefined,
  cover_image: undefined,
  video_file: undefined,
  audio_file: undefined,
  content: undefined,
});

const rules = computed(() => {
  const r = {};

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
  category_idOptions.value = [{"id":"通知公告","label":"通知公告","name":"通知公告"},{"id":"政策文件","label":"政策文件","name":"政策文件"},{"id":"学习资源","label":"学习资源","name":"学习资源"},{"id":"培训动态","label":"培训动态","name":"培训动态"},{"id":"考试信息","label":"考试信息","name":"考试信息"},{"id":"其他","label":"其他","name":"其他"}];
  content_typeOptions.value = [{"id":"网络课程","label":"网络课程","name":"网络课程"},{"id":"网络培训班","label":"网络培训班","name":"网络培训班"},{"id":"在线试卷","label":"在线试卷","name":"在线试卷"},{"id":"在线考场","label":"在线考场","name":"在线考场"},{"id":"图文资讯","label":"图文资讯","name":"图文资讯"},{"id":"通知公告","label":"通知公告","name":"通知公告"}];
  audit_stateOptions.value = [{"id":"待审核","label":"待审核","name":"待审核"},{"id":"审核通过","label":"审核通过","name":"审核通过"},{"id":"审核不通过","label":"审核不通过","name":"审核不通过"}];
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
      if (row.cover_image && typeof row.cover_image === 'string') {
        try { row.cover_image = safeJsonParse(row.cover_image); } catch (e) { row.cover_image = []; }
      } else if (!row.cover_image) {
        row.cover_image = [];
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
        if (Array.isArray(postData.cover_image)) {
          postData.cover_image = JSON.stringify(postData.cover_image);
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
  const _component_el_col = resolveComponent("el-col");
  const _component_el_input = resolveComponent("el-input");
  const _component_el_form_item = resolveComponent("el-form-item");
  const _component_el_radio = resolveComponent("el-radio");
  const _component_el_radio_group = resolveComponent("el-radio-group");
  const _component_el_option = resolveComponent("el-option");
  const _component_el_select = resolveComponent("el-select");
  const _component_el_switch = resolveComponent("el-switch");
  const _component_el_date_picker = resolveComponent("el-date-picker");
  const _component_el_input_number = resolveComponent("el-input-number");
  const _component_file_upload = resolveComponent("file-upload");
  const _component_image_upload = resolveComponent("image-upload");
  const _component_video_upload = resolveComponent("video-upload");
  const _component_audio_upload = resolveComponent("audio-upload");
  const _component_Editor = resolveComponent("Editor");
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
            createVNode(_component_el_row, { gutter: 0 }, {
              default: withCtx(() => [
                createVNode(_component_el_col, {
                  span: 24,
                  class: "form-group-col"
                }, {
                  default: withCtx(() => [...(_cache[20] || (_cache[20] = [
                    createElementVNode("div", { class: "form-group-header" }, [
                      createElementVNode("div", { class: "form-group-bar" }),
                      createElementVNode("div", { class: "form-group-icon" }, [
                        createElementVNode("i", { class: "fa fa-clipboard" })
                      ]),
                      createElementVNode("span", { class: "form-group-title" }, "基本信息")
                    ], -1)
                  ]))]),
                  _: 1
                }),
                createVNode(_component_el_col, { span: 12 }, {
                  default: withCtx(() => [
                    createVNode(_component_el_form_item, {
                      label: "内容标题",
                      prop: "title"
                    }, {
                      default: withCtx(() => [
                        (isReadOnly.value)
                          ? (openBlock(), createElementBlock("span", _hoisted_4, toDisplayString(form.title), 1))
                          : (openBlock(), createBlock(_component_el_input, {
                              key: 1,
                              modelValue: form.title,
                              "onUpdate:modelValue": _cache[0] || (_cache[0] = $event => ((form.title) = $event)),
                              placeholder: "请输入内容标题"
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
                      label: "副标题",
                      prop: "subtitle"
                    }, {
                      default: withCtx(() => [
                        (isReadOnly.value)
                          ? (openBlock(), createElementBlock("span", _hoisted_5, toDisplayString(form.subtitle), 1))
                          : (openBlock(), createBlock(_component_el_input, {
                              key: 1,
                              modelValue: form.subtitle,
                              "onUpdate:modelValue": _cache[1] || (_cache[1] = $event => ((form.subtitle) = $event)),
                              placeholder: "请输入副标题"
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
                      label: "内容摘要",
                      prop: "summary"
                    }, {
                      default: withCtx(() => [
                        (isReadOnly.value)
                          ? (openBlock(), createElementBlock("div", _hoisted_6, toDisplayString(form.summary), 1))
                          : (openBlock(), createBlock(_component_el_input, {
                              key: 1,
                              type: "textarea",
                              modelValue: form.summary,
                              "onUpdate:modelValue": _cache[2] || (_cache[2] = $event => ((form.summary) = $event)),
                              rows: 3,
                              placeholder: "请输入内容摘要"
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
                      label: "所属栏目",
                      prop: "category_id"
                    }, {
                      default: withCtx(() => [
                        (isReadOnly.value)
                          ? (openBlock(), createElementBlock("span", _hoisted_7, toDisplayString(getLabel(category_idOptions.value, form.category_id)), 1))
                          : (openBlock(), createBlock(_component_el_radio_group, {
                              key: 1,
                              modelValue: form.category_id,
                              "onUpdate:modelValue": _cache[3] || (_cache[3] = $event => ((form.category_id) = $event))
                            }, {
                              default: withCtx(() => [
                                (openBlock(true), createElementBlock(Fragment, null, renderList(category_idOptions.value, (item) => {
                                  return (openBlock(), createBlock(_component_el_radio, {
                                    key: item.id,
                                    label: item.id
                                  }, {
                                    default: withCtx(() => [
                                      createTextVNode(toDisplayString(item.label), 1)
                                    ]),
                                    _: 2
                                  }, 1032, ["label"]))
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
                      label: "内容类型",
                      prop: "content_type"
                    }, {
                      default: withCtx(() => [
                        (isReadOnly.value)
                          ? (openBlock(), createElementBlock("span", _hoisted_8, toDisplayString(getLabel(content_typeOptions.value, form.content_type)), 1))
                          : (openBlock(), createBlock(_component_el_select, {
                              key: 1,
                              modelValue: form.content_type,
                              "onUpdate:modelValue": _cache[4] || (_cache[4] = $event => ((form.content_type) = $event)),
                              placeholder: "请选择内容类型",
                              style: {"width":"100%"}
                            }, {
                              default: withCtx(() => [
                                (openBlock(true), createElementBlock(Fragment, null, renderList(content_typeOptions.value, (item) => {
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
                      label: "来源",
                      prop: "source"
                    }, {
                      default: withCtx(() => [
                        (isReadOnly.value)
                          ? (openBlock(), createElementBlock("span", _hoisted_9, toDisplayString(form.source), 1))
                          : (openBlock(), createBlock(_component_el_input, {
                              key: 1,
                              modelValue: form.source,
                              "onUpdate:modelValue": _cache[5] || (_cache[5] = $event => ((form.source) = $event)),
                              placeholder: "请输入来源"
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
                      label: "作者",
                      prop: "author"
                    }, {
                      default: withCtx(() => [
                        (isReadOnly.value)
                          ? (openBlock(), createElementBlock("span", _hoisted_10, toDisplayString(form.author), 1))
                          : (openBlock(), createBlock(_component_el_input, {
                              key: 1,
                              modelValue: form.author,
                              "onUpdate:modelValue": _cache[6] || (_cache[6] = $event => ((form.author) = $event)),
                              placeholder: "请输入作者"
                            }, null, 8, ["modelValue"]))
                      ]),
                      _: 1
                    })
                  ]),
                  _: 1
                }),
                createVNode(_component_el_col, {
                  span: 24,
                  class: "form-group-col"
                }, {
                  default: withCtx(() => [...(_cache[21] || (_cache[21] = [
                    createElementVNode("div", { class: "form-group-header" }, [
                      createElementVNode("div", { class: "form-group-bar" }),
                      createElementVNode("div", { class: "form-group-icon" }, [
                        createElementVNode("i", { class: "fa fa-clipboard" })
                      ]),
                      createElementVNode("span", { class: "form-group-title" }, "发布设置")
                    ], -1)
                  ]))]),
                  _: 1
                }),
                createVNode(_component_el_col, { span: 12 }, {
                  default: withCtx(() => [
                    createVNode(_component_el_form_item, {
                      label: "是否置顶",
                      prop: "is_top"
                    }, {
                      default: withCtx(() => [
                        createVNode(_component_el_switch, {
                          modelValue: form.is_top,
                          "onUpdate:modelValue": _cache[7] || (_cache[7] = $event => ((form.is_top) = $event)),
                          "active-value": "1",
                          "inactive-value": "0",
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
                      label: "是否推荐",
                      prop: "is_recommend"
                    }, {
                      default: withCtx(() => [
                        createVNode(_component_el_switch, {
                          modelValue: form.is_recommend,
                          "onUpdate:modelValue": _cache[8] || (_cache[8] = $event => ((form.is_recommend) = $event)),
                          "active-value": "1",
                          "inactive-value": "0",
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
                      label: "发布日期",
                      prop: "publish_date"
                    }, {
                      default: withCtx(() => [
                        (isReadOnly.value)
                          ? (openBlock(), createElementBlock("span", _hoisted_11, toDisplayString(form.publish_date), 1))
                          : (openBlock(), createBlock(_component_el_date_picker, {
                              key: 1,
                              modelValue: form.publish_date,
                              "onUpdate:modelValue": _cache[9] || (_cache[9] = $event => ((form.publish_date) = $event)),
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
                      label: "浏览量",
                      prop: "view_count"
                    }, {
                      default: withCtx(() => [
                        (isReadOnly.value)
                          ? (openBlock(), createElementBlock("span", _hoisted_12, toDisplayString(form.view_count), 1))
                          : (openBlock(), createBlock(_component_el_input_number, {
                              key: 1,
                              modelValue: form.view_count,
                              "onUpdate:modelValue": _cache[10] || (_cache[10] = $event => ((form.view_count) = $event)),
                              placeholder: "请输入浏览量"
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
                      label: "审核状态",
                      prop: "audit_state"
                    }, {
                      default: withCtx(() => [
                        (isReadOnly.value)
                          ? (openBlock(), createElementBlock("span", _hoisted_13, toDisplayString(getLabel(audit_stateOptions.value, form.audit_state)), 1))
                          : (openBlock(), createBlock(_component_el_select, {
                              key: 1,
                              modelValue: form.audit_state,
                              "onUpdate:modelValue": _cache[11] || (_cache[11] = $event => ((form.audit_state) = $event)),
                              placeholder: "请选择审核状态",
                              style: {"width":"100%"}
                            }, {
                              default: withCtx(() => [
                                (openBlock(true), createElementBlock(Fragment, null, renderList(audit_stateOptions.value, (item) => {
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
                createVNode(_component_el_col, {
                  span: 24,
                  class: "form-group-col"
                }, {
                  default: withCtx(() => [...(_cache[22] || (_cache[22] = [
                    createElementVNode("div", { class: "form-group-header" }, [
                      createElementVNode("div", { class: "form-group-bar" }),
                      createElementVNode("div", { class: "form-group-icon" }, [
                        createElementVNode("i", { class: "fa fa-clipboard" })
                      ]),
                      createElementVNode("span", { class: "form-group-title" }, "媒体资源")
                    ], -1)
                  ]))]),
                  _: 1
                }),
                createVNode(_component_el_col, { span: 12 }, {
                  default: withCtx(() => [
                    createVNode(_component_el_form_item, {
                      label: "外链地址",
                      prop: "link_url"
                    }, {
                      default: withCtx(() => [
                        (isReadOnly.value)
                          ? (openBlock(), createElementBlock("span", _hoisted_14, toDisplayString(form.link_url), 1))
                          : (openBlock(), createBlock(_component_el_input, {
                              key: 1,
                              modelValue: form.link_url,
                              "onUpdate:modelValue": _cache[12] || (_cache[12] = $event => ((form.link_url) = $event)),
                              placeholder: "请输入外链地址"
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
                      label: "资源链接",
                      prop: "resource_url"
                    }, {
                      default: withCtx(() => [
                        (isReadOnly.value)
                          ? (openBlock(), createElementBlock("span", _hoisted_15, toDisplayString(form.resource_url), 1))
                          : (openBlock(), createBlock(_component_el_input, {
                              key: 1,
                              modelValue: form.resource_url,
                              "onUpdate:modelValue": _cache[13] || (_cache[13] = $event => ((form.resource_url) = $event)),
                              placeholder: "请输入资源链接"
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
                      label: "附件资料",
                      prop: "attachment"
                    }, {
                      default: withCtx(() => [
                        createVNode(_component_file_upload, {
                          modelValue: form.attachment,
                          "onUpdate:modelValue": _cache[14] || (_cache[14] = $event => ((form.attachment) = $event)),
                          "file-size": 0,
                          "file-type": [],
                          "file-total-size": 0,
                          action: getUploadAction('lc_nrfb'),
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
                      label: "封面图片",
                      prop: "cover_image"
                    }, {
                      default: withCtx(() => [
                        createVNode(_component_image_upload, {
                          modelValue: form.cover_image,
                          "onUpdate:modelValue": _cache[15] || (_cache[15] = $event => ((form.cover_image) = $event)),
                          "file-size": 0,
                          "file-type": [],
                          "file-total-size": 0,
                          action: getUploadAction('lc_nrfb'),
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
                      label: "视频文件",
                      prop: "video_file"
                    }, {
                      default: withCtx(() => [
                        createVNode(_component_video_upload, {
                          modelValue: form.video_file,
                          "onUpdate:modelValue": _cache[16] || (_cache[16] = $event => ((form.video_file) = $event)),
                          "file-size": 0,
                          "file-type": [],
                          "file-total-size": 0,
                          action: getUploadAction('lc_nrfb'),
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
                      label: "音频文件",
                      prop: "audio_file"
                    }, {
                      default: withCtx(() => [
                        createVNode(_component_audio_upload, {
                          modelValue: form.audio_file,
                          "onUpdate:modelValue": _cache[17] || (_cache[17] = $event => ((form.audio_file) = $event)),
                          "file-size": 0,
                          "file-type": [],
                          "file-total-size": 0,
                          action: getUploadAction('lc_nrfb'),
                          disabled: isReadOnly.value
                        }, null, 8, ["modelValue", "action", "disabled"])
                      ]),
                      _: 1
                    })
                  ]),
                  _: 1
                }),
                createVNode(_component_el_col, {
                  span: 24,
                  class: "form-group-col"
                }, {
                  default: withCtx(() => [...(_cache[23] || (_cache[23] = [
                    createElementVNode("div", { class: "form-group-header" }, [
                      createElementVNode("div", { class: "form-group-bar" }),
                      createElementVNode("div", { class: "form-group-icon" }, [
                        createElementVNode("i", { class: "fa fa-clipboard" })
                      ]),
                      createElementVNode("span", { class: "form-group-title" }, "其他信息")
                    ], -1)
                  ]))]),
                  _: 1
                }),
                createVNode(_component_el_col, { span: 24 }, {
                  default: withCtx(() => [
                    createVNode(_component_el_form_item, {
                      label: "正文内容",
                      prop: "content",
                      class: "is-vertical"
                    }, {
                      default: withCtx(() => [
                        (isReadOnly.value)
                          ? (openBlock(), createElementBlock("div", {
                              key: 0,
                              innerHTML: form.content,
                              class: "editor-content-view"
                            }, null, 8, _hoisted_16))
                          : (openBlock(), createBlock(_component_Editor, {
                              key: 1,
                              modelValue: form.content,
                              "onUpdate:modelValue": _cache[18] || (_cache[18] = $event => ((form.content) = $event)),
                              "min-height": 500
                            }, null, 8, ["modelValue"]))
                      ]),
                      _: 1
                    })
                  ]),
                  _: 1
                })
              ]),
              _: 1
            })
          ]),
          _: 1
        }, 8, ["model", "rules", "disabled"]),
        (canSubmit.value)
          ? (openBlock(), createElementBlock("div", _hoisted_17, [
              createVNode(_component_el_button, {
                type: "primary",
                onClick: onSubmit,
                loading: submitLoading.value
              }, {
                default: withCtx(() => [...(_cache[24] || (_cache[24] = [
                  createTextVNode("提交", -1)
                ]))]),
                _: 1
              }, 8, ["loading"]),
              createVNode(_component_el_button, { onClick: onReset }, {
                default: withCtx(() => [...(_cache[25] || (_cache[25] = [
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
                    default: withCtx(() => [...(_cache[19] || (_cache[19] = [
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
const Page = /*#__PURE__*/_export_sfc(_sfc_main, [['__scopeId',"data-v-62327667"]]);

export { Page, Page as default };
