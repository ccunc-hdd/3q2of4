const { computed, ref, reactive, onMounted, resolveComponent, openBlock, createElementBlock, createVNode, withCtx, createBlock, createTextVNode, createCommentVNode, createElementVNode, Fragment, renderList, toDisplayString  } = window.__HC_VUE__ || {};
const { useRouter, useRoute  } = window.__HC_VUE_ROUTER__ || {};
import * as vant from '/vant-proxy.js';

const _export_sfc = (sfc, props) => {
  const target = sfc.__vccOpts || sfc;
  for (const [key, val] of props) {
    target[key] = val;
  }
  return target;
};

const _hoisted_1 = { class: "mobile-form-container form-single-plain" };
const _hoisted_2 = { class: "form-remark-header" };
const _hoisted_3 = { class: "form-remark-header" };
const _hoisted_4 = { class: "form-remark-header" };
const _hoisted_5 = { style: {"width":"100%"} };
const _hoisted_6 = {
  key: 0,
  class: "mobile-file-list"
};
const _hoisted_7 = { class: "file-name" };
const _hoisted_8 = { style: {"width":"100%"} };
const _hoisted_9 = {
  key: 0,
  class: "mobile-file-list",
  style: {"margin-top":"8px"}
};
const _hoisted_10 = { style: {"display":"flex","align-items":"center","justify-content":"space-between"} };
const _hoisted_11 = { style: {"display":"flex","align-items":"center","overflow":"hidden","flex":"1","margin-right":"8px"} };
const _hoisted_12 = { style: {"font-size":"13px","color":"#323233","white-space":"nowrap","overflow":"hidden","text-overflow":"ellipsis"} };
const _hoisted_13 = ["src"];
const _hoisted_14 = { style: {"width":"100%"} };
const _hoisted_15 = {
  key: 0,
  class: "mobile-file-list",
  style: {"margin-top":"8px"}
};
const _hoisted_16 = { style: {"display":"flex","align-items":"center","flex":"1","overflow":"hidden","margin-right":"8px"} };
const _hoisted_17 = { style: {"font-size":"13px","color":"#323233","white-space":"nowrap","overflow":"hidden","text-overflow":"ellipsis"} };
const _hoisted_18 = { style: {"display":"flex","align-items":"center","gap":"6px"} };
const _hoisted_19 = ["src"];
const _hoisted_20 = { class: "form-remark-header" };
const _hoisted_21 = { class: "form-editor-field" };
const _hoisted_22 = ["innerHTML"];
const _hoisted_23 = {
  key: 0,
  style: {"margin":"16px"}
};
const modelId = '349110370654359552';
const tableName = 'lc_nrfb';

const _sfc_main = {
  __name: 'Page',
  props: {
  id: { type: [String, Number], default: undefined },
  mode: { type: String, default: undefined }
},
  emits: ['success', 'cancel', 'switch-mode'],
  setup(__props, { emit: __emit }) {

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


const props = __props;

const router = useRouter();
const route = useRoute();
const emit = __emit;

const currentMode = computed(() => props.mode || route.query?.mode || 'add');
const currentId = computed(() => props.id || route.query?.id);
const isReadOnly = computed(() => ['view', 'audit'].includes(currentMode.value));
const modeText = computed(() => {
  const map = { add: '新增', edit: '修改', view: '详情', audit: '审核' };
  return map[currentMode.value] || '表单';
});

useMetadataStore();
const submitLoading = ref(false);
sessionStorage.getItem('App-Id');
// 默认无权，权限加载完成后再显示提交按钮
const modelPerm = reactive({
  loaded: false,
  canView: 0,
  canAdd: 0,
  canEdit: 0
});
const loadModelPermission = async () => {
  try {
    const res = await request({
      url: '/lowCode/modelRole/currentUserInfo/' + modelId,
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
const canSubmit = computed(() => {
  if (!modelPerm.loaded || isReadOnly.value) return false;
  if (currentMode.value === 'edit') return modelPerm.canEdit === 1;
  return modelPerm.canAdd === 1;
});
const refreshing = ref(false);
const showPreview = ref(false);
const previewImages = ref([]);
const errorVisible = ref(false);
const errorMsg = ref('');

const category_idOptions = ref([]);
const showcategory_idPicker = ref(false);
const content_typeOptions = ref([]);
const showcontent_typePicker = ref(false);
const showpublish_datePicker = ref(false);
const audit_stateOptions = ref([]);
const showaudit_statePicker = ref(false);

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
  attachment: [],
  cover_image: [],
  video_file: [],
  audio_file: [],
  content: undefined,
});


onMounted(async () => {
  await loadModelPermission();
  loadOptions();
  if (currentId.value && currentMode.value !== 'add') {
    loadDetail();
  }
});


const loadOptions = async () => {
  const promises = [];
  category_idOptions.value = [{"id":"通知公告","label":"通知公告","name":"通知公告"},{"id":"政策文件","label":"政策文件","name":"政策文件"},{"id":"学习资源","label":"学习资源","name":"学习资源"},{"id":"培训动态","label":"培训动态","name":"培训动态"},{"id":"考试信息","label":"考试信息","name":"考试信息"},{"id":"其他","label":"其他","name":"其他"}];
  content_typeOptions.value = [{"id":"网络课程","label":"网络课程","name":"网络课程"},{"id":"网络培训班","label":"网络培训班","name":"网络培训班"},{"id":"在线试卷","label":"在线试卷","name":"在线试卷"},{"id":"在线考场","label":"在线考场","name":"在线考场"},{"id":"图文资讯","label":"图文资讯","name":"图文资讯"},{"id":"通知公告","label":"通知公告","name":"通知公告"}];
  audit_stateOptions.value = [{"id":"待审核","label":"待审核","name":"待审核"},{"id":"审核通过","label":"审核通过","name":"审核通过"},{"id":"审核不通过","label":"审核不通过","name":"审核不通过"}];
  await Promise.all(promises);
};

const onRefresh = async () => {
  await loadOptions();
  if (currentId.value && currentMode.value !== 'add') {
    await loadDetail();
  }
  refreshing.value = false;
  // `showToast` handled correctly internally by project framework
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

const parseFiles = (val) => {
  if (!val) return [];
  let list = [];
  if (typeof val === 'string') {
    if (val.startsWith('[')) {
      try { list = safeJsonParse(val); } catch (e) { list = []; }
    } else {
      list = val.split(',').filter(Boolean).map(i => ({ id: i }));
    }
  } else {
    list = Array.isArray(val) ? val : [val];
  }
  return list.map(i => {
    const obj = typeof i === 'object' ? { ...i } : { id: i };
    return obj;
  });
};

const loadDetail = async () => {
  const res = await request({ url: `/lowCode/data/${tableName}/${currentId.value}`, method: 'get' });
  if (res.code === 200 && res.data) {
    const row = res.data;
    const attachmentFiles = parseFiles(row.attachment);
    for (const f of attachmentFiles) {
      if (f.id) {
        f.url = ((window.__HC_BASE_API__ || '') || '') + '/lowCode/file/preview?id=' + f.id;
      }
      f.status = 'done';
    }
    row.attachment = attachmentFiles;
    const cover_imageFiles = parseFiles(row.cover_image);
    for (const f of cover_imageFiles) {
      if (f.id) {
        f.url = ((window.__HC_BASE_API__ || '') || '') + '/lowCode/file/preview?id=' + f.id;
      }
      f.isImage = true;
      f.status = 'done';
    }
    row.cover_image = cover_imageFiles;
    const video_fileFiles = parseFiles(row.video_file);
    for (const f of video_fileFiles) {
      if (f.id && /^\d+$/.test(String(f.id))) {
        f.url = ((window.__HC_BASE_API__ || '') || '') + '/lowCode/file/preview?id=' + f.id;
      } else if (f.id) {
        f.name = f.name || String(f.id);
      }
      f.status = 'done';
    }
    row.video_file = video_fileFiles;
    const audio_fileFiles = parseFiles(row.audio_file);
    for (const f of audio_fileFiles) {
      if (f.id && /^\d+$/.test(String(f.id))) {
        f.url = ((window.__HC_BASE_API__ || '') || '') + '/lowCode/file/preview?id=' + f.id;
      } else if (f.id) {
        f.name = f.name || String(f.id);
      }
      f.status = 'done';
    }
    row.audio_file = audio_fileFiles;
    Object.assign(form, row);
  }
};

const onSubmit = async () => {
  const requiredPerm = currentMode.value === 'edit' ? modelPerm.canEdit : modelPerm.canAdd;
  if (!modelPerm.loaded || requiredPerm !== 1) {
    vant.showToast(currentMode.value === 'edit' ? '没有修改权限' : '没有新增权限');
    return;
  }
  submitLoading.value = true;
  try {
    const isEdit = currentMode.value === 'edit';
    const postData = reactive({ ...form });
    if (Array.isArray(postData.attachment)) {
      postData.attachment = postData.attachment.map(f => f.id || f).filter(Boolean).join(',');
    }
    if (Array.isArray(postData.cover_image)) {
      postData.cover_image = postData.cover_image.map(f => f.id || f).filter(Boolean).join(',');
    }
    if (Array.isArray(postData.video_file)) {
      postData.video_file = postData.video_file.map(f => f.id || f).filter(Boolean).join(',');
    }
    if (Array.isArray(postData.audio_file)) {
      postData.audio_file = postData.audio_file.map(f => f.id || f).filter(Boolean).join(',');
    }
    const res = await request({
      url: isEdit ? `/lowCode/data/${tableName}/${currentId.value}` : `/lowCode/data/${tableName}`,
      method: isEdit ? 'put' : 'post',
      data: postData
    });
    if (res.code === 200) {
      const success = vant.showSuccessToast || vant.showToast || (vant.Toast ? vant.Toast.success : null);
      if (success) success('保存成功');
      emit('success');
      if (!props.mode) router.back();
    }
  } catch (error) {
    console.error(error);
    errorMsg.value = error.message || '保存失败';
    errorVisible.value = true;
  } finally {
    submitLoading.value = false;
  }
};

const onBack = () => {
  if (props.mode) emit('cancel');
  else router.back();
};

const handleEdit = () => {
  if (!modelPerm.loaded || modelPerm.canEdit !== 1) {
    vant.showToast('没有修改权限');
    return;
  }
  emit('switch-mode', 'edit');
};

const getLabel = (options, value) => {
  if (!options || !Array.isArray(options) || value === undefined || value === null) return value;
  const findItem = (list, val) => {
    for (const item of list) {
      if (String(item.id) === String(val)) return item;
      if (item.children && item.children.length > 0) {
        const found = findItem(item.children, val);
        if (found) return found;
      }
    }
    return null;
  };
  const item = findItem(options, value);
  return item ? item.name : value;
};

const onClickPreview = async (file) => {
  let url = file.url || getPreviewUrl(file);
  previewImages.value = [url];
  showPreview.value = true;
};

const getPreviewUrl = (file) => {
  if (!file) return '';
  const id = file.id || (typeof file === 'string' ? file : null);
  if (file.url && file.url.startsWith('http')) return file.url;
  let url = file.url || (id ? `/lowCode/file/preview?id=${id}` : '');
  if (url.startsWith('/')) {
    url = ((window.__HC_BASE_API__ || '') || '') + url;
  }
  return url;
};

const onAfterRead = async (file, columnName, isImageField) => {
  const files = Array.isArray(file) ? file : [file];
  for (const f of files) {
    f.status = 'uploading';
    f.message = '上传中...';
    const formData = new FormData();
    formData.append('file', f.file);
    try {
      const res = await request({
        url: `/lowCode/file/upload/${tableName}`,
        method: 'post',
        data: formData,
        headers: { 'Content-Type': 'multipart/form-data' }
      });
      if (res.code === 200) {
        const serverFile = res.data;
        if (serverFile.id) {
          serverFile.url = ((window.__HC_BASE_API__ || '') || '') + '/lowCode/file/preview?id=' + serverFile.id;
        }
        Object.assign(f, serverFile);
        if (isImageField) {
          f.isImage = true;
        }
        f.status = 'done';
      } else {
        f.status = 'failed';
        f.message = res.msg || '上传失败';
      }
    } catch (error) {
      f.status = 'failed';
      f.message = '上传出错';
    }
  }
};

return (_ctx, _cache) => {
  const _component_van_button = resolveComponent("van-button");
  const _component_van_nav_bar = resolveComponent("van-nav-bar");
  const _component_van_icon = resolveComponent("van-icon");
  const _component_van_field = resolveComponent("van-field");
  const _component_van_picker = resolveComponent("van-picker");
  const _component_van_popup = resolveComponent("van-popup");
  const _component_van_cell_group = resolveComponent("van-cell-group");
  const _component_van_switch = resolveComponent("van-switch");
  const _component_van_date_picker = resolveComponent("van-date-picker");
  const _component_van_uploader = resolveComponent("van-uploader");
  const _component_Editor = resolveComponent("Editor");
  const _component_van_form = resolveComponent("van-form");
  const _component_van_pull_refresh = resolveComponent("van-pull-refresh");
  const _component_van_image_preview = resolveComponent("van-image-preview");
  const _component_van_dialog = resolveComponent("van-dialog");

  return (openBlock(), createElementBlock("div", _hoisted_1, [
    createVNode(_component_van_nav_bar, {
      title: modeText.value,
      "left-arrow": "",
      onClickLeft: onBack
    }, {
      right: withCtx(() => [
        (currentMode.value === 'view' && modelPerm.canEdit === 1)
          ? (openBlock(), createBlock(_component_van_button, {
              key: 0,
              size: "small",
              type: "primary",
              plain: "",
              onClick: handleEdit
            }, {
              default: withCtx(() => [...(_cache[35] || (_cache[35] = [
                createTextVNode("编辑", -1)
              ]))]),
              _: 1
            }))
          : createCommentVNode("", true)
      ]),
      _: 1
    }, 8, ["title"]),
    createVNode(_component_van_pull_refresh, {
      modelValue: refreshing.value,
      "onUpdate:modelValue": _cache[32] || (_cache[32] = $event => ((refreshing).value = $event)),
      onRefresh: onRefresh,
      style: {"min-height":"calc(100vh - 46px)"}
    }, {
      default: withCtx(() => [
        createVNode(_component_van_form, {
          onSubmit: onSubmit,
          class: "custom-form"
        }, {
          default: withCtx(() => [
            createElementVNode("div", _hoisted_2, [
              _cache[36] || (_cache[36] = createElementVNode("span", { class: "form-remark-bar" }, null, -1)),
              createVNode(_component_van_icon, {
                name: "notes-o",
                class: "form-remark-icon"
              }),
              _cache[37] || (_cache[37] = createElementVNode("span", { class: "form-remark-title" }, "基本信息", -1))
            ]),
            createVNode(_component_van_cell_group, {
              inset: "",
              class: "form-group"
            }, {
              default: withCtx(() => [
                createVNode(_component_van_field, {
                  modelValue: form.title,
                  "onUpdate:modelValue": _cache[0] || (_cache[0] = $event => ((form.title) = $event)),
                  label: "内容标题",
                  placeholder: "请输入内容标题",
                  readonly: isReadOnly.value
                }, null, 8, ["modelValue", "readonly"]),
                createVNode(_component_van_field, {
                  modelValue: form.subtitle,
                  "onUpdate:modelValue": _cache[1] || (_cache[1] = $event => ((form.subtitle) = $event)),
                  label: "副标题",
                  placeholder: "请输入副标题",
                  readonly: isReadOnly.value
                }, null, 8, ["modelValue", "readonly"]),
                createVNode(_component_van_field, {
                  modelValue: form.summary,
                  "onUpdate:modelValue": _cache[2] || (_cache[2] = $event => ((form.summary) = $event)),
                  label: "内容摘要",
                  type: "textarea",
                  rows: "3",
                  autosize: "",
                  "show-word-limit": "",
                  maxlength: "200",
                  placeholder: "请输入内容摘要",
                  readonly: isReadOnly.value
                }, null, 8, ["modelValue", "readonly"]),
                createVNode(_component_van_field, {
                  readonly: "",
                  "is-link": "",
                  label: "所属栏目",
                  "model-value": getLabel(category_idOptions.value, form.category_id),
                  placeholder: "请选择所属栏目",
                  onClick: _cache[3] || (_cache[3] = $event => (!isReadOnly.value && (showcategory_idPicker.value = true)))
                }, null, 8, ["model-value"]),
                createVNode(_component_van_popup, {
                  show: showcategory_idPicker.value,
                  "onUpdate:show": _cache[6] || (_cache[6] = $event => ((showcategory_idPicker).value = $event)),
                  position: "bottom",
                  teleport: "body"
                }, {
                  default: withCtx(() => [
                    createVNode(_component_van_picker, {
                      columns: category_idOptions.value,
                      "columns-field-names": { text: 'name', value: 'id' },
                      onConfirm: _cache[4] || (_cache[4] = (val) => { form.category_id = val.selectedValues[0]; showcategory_idPicker.value = false; }),
                      onCancel: _cache[5] || (_cache[5] = $event => (showcategory_idPicker.value = false))
                    }, null, 8, ["columns"])
                  ]),
                  _: 1
                }, 8, ["show"]),
                createVNode(_component_van_field, {
                  readonly: "",
                  "is-link": "",
                  label: "内容类型",
                  "model-value": getLabel(content_typeOptions.value, form.content_type),
                  placeholder: "请选择内容类型",
                  onClick: _cache[7] || (_cache[7] = $event => (!isReadOnly.value && (showcontent_typePicker.value = true)))
                }, null, 8, ["model-value"]),
                createVNode(_component_van_popup, {
                  show: showcontent_typePicker.value,
                  "onUpdate:show": _cache[10] || (_cache[10] = $event => ((showcontent_typePicker).value = $event)),
                  position: "bottom",
                  teleport: "body"
                }, {
                  default: withCtx(() => [
                    createVNode(_component_van_picker, {
                      columns: content_typeOptions.value,
                      "columns-field-names": { text: 'name', value: 'id' },
                      onConfirm: _cache[8] || (_cache[8] = (val) => { form.content_type = val.selectedValues[0]; showcontent_typePicker.value = false; }),
                      onCancel: _cache[9] || (_cache[9] = $event => (showcontent_typePicker.value = false))
                    }, null, 8, ["columns"])
                  ]),
                  _: 1
                }, 8, ["show"]),
                createVNode(_component_van_field, {
                  modelValue: form.source,
                  "onUpdate:modelValue": _cache[11] || (_cache[11] = $event => ((form.source) = $event)),
                  label: "来源",
                  placeholder: "请输入来源",
                  readonly: isReadOnly.value
                }, null, 8, ["modelValue", "readonly"]),
                createVNode(_component_van_field, {
                  modelValue: form.author,
                  "onUpdate:modelValue": _cache[12] || (_cache[12] = $event => ((form.author) = $event)),
                  label: "作者",
                  placeholder: "请输入作者",
                  readonly: isReadOnly.value
                }, null, 8, ["modelValue", "readonly"])
              ]),
              _: 1
            }),
            createElementVNode("div", _hoisted_3, [
              _cache[38] || (_cache[38] = createElementVNode("span", { class: "form-remark-bar" }, null, -1)),
              createVNode(_component_van_icon, {
                name: "notes-o",
                class: "form-remark-icon"
              }),
              _cache[39] || (_cache[39] = createElementVNode("span", { class: "form-remark-title" }, "发布设置", -1))
            ]),
            createVNode(_component_van_cell_group, {
              inset: "",
              class: "form-group"
            }, {
              default: withCtx(() => [
                createVNode(_component_van_field, {
                  label: "是否置顶",
                  readonly: isReadOnly.value
                }, {
                  input: withCtx(() => [
                    createVNode(_component_van_switch, {
                      modelValue: form.is_top,
                      "onUpdate:modelValue": _cache[13] || (_cache[13] = $event => ((form.is_top) = $event)),
                      size: "20",
                      disabled: isReadOnly.value
                    }, null, 8, ["modelValue", "disabled"])
                  ]),
                  _: 1
                }, 8, ["readonly"]),
                createVNode(_component_van_field, {
                  label: "是否推荐",
                  readonly: isReadOnly.value
                }, {
                  input: withCtx(() => [
                    createVNode(_component_van_switch, {
                      modelValue: form.is_recommend,
                      "onUpdate:modelValue": _cache[14] || (_cache[14] = $event => ((form.is_recommend) = $event)),
                      size: "20",
                      disabled: isReadOnly.value
                    }, null, 8, ["modelValue", "disabled"])
                  ]),
                  _: 1
                }, 8, ["readonly"]),
                createVNode(_component_van_field, {
                  readonly: "",
                  "is-link": "",
                  label: "发布日期",
                  "model-value": form.publish_date,
                  placeholder: "请选择发布日期",
                  onClick: _cache[15] || (_cache[15] = $event => (!isReadOnly.value && (showpublish_datePicker.value = true)))
                }, null, 8, ["model-value"]),
                createVNode(_component_van_popup, {
                  show: showpublish_datePicker.value,
                  "onUpdate:show": _cache[18] || (_cache[18] = $event => ((showpublish_datePicker).value = $event)),
                  position: "bottom",
                  teleport: "body"
                }, {
                  default: withCtx(() => [
                    createVNode(_component_van_date_picker, {
                      type: "date",
                      title: "选择日期",
                      "model-value": form.publish_date ? String(form.publish_date).substring(0, 10).split('-') : undefined,
                      onConfirm: _cache[16] || (_cache[16] = (val) => { form.publish_date = val.selectedValues.join('-'); showpublish_datePicker.value = false; }),
                      onCancel: _cache[17] || (_cache[17] = $event => (showpublish_datePicker.value = false))
                    }, null, 8, ["model-value"])
                  ]),
                  _: 1
                }, 8, ["show"]),
                createVNode(_component_van_field, {
                  modelValue: form.view_count,
                  "onUpdate:modelValue": _cache[19] || (_cache[19] = $event => ((form.view_count) = $event)),
                  label: "浏览量",
                  placeholder: "请输入浏览量",
                  readonly: isReadOnly.value
                }, null, 8, ["modelValue", "readonly"]),
                createVNode(_component_van_field, {
                  readonly: "",
                  "is-link": "",
                  label: "审核状态",
                  "model-value": getLabel(audit_stateOptions.value, form.audit_state),
                  placeholder: "请选择审核状态",
                  onClick: _cache[20] || (_cache[20] = $event => (!isReadOnly.value && (showaudit_statePicker.value = true)))
                }, null, 8, ["model-value"]),
                createVNode(_component_van_popup, {
                  show: showaudit_statePicker.value,
                  "onUpdate:show": _cache[23] || (_cache[23] = $event => ((showaudit_statePicker).value = $event)),
                  position: "bottom",
                  teleport: "body"
                }, {
                  default: withCtx(() => [
                    createVNode(_component_van_picker, {
                      columns: audit_stateOptions.value,
                      "columns-field-names": { text: 'name', value: 'id' },
                      onConfirm: _cache[21] || (_cache[21] = (val) => { form.audit_state = val.selectedValues[0]; showaudit_statePicker.value = false; }),
                      onCancel: _cache[22] || (_cache[22] = $event => (showaudit_statePicker.value = false))
                    }, null, 8, ["columns"])
                  ]),
                  _: 1
                }, 8, ["show"])
              ]),
              _: 1
            }),
            createElementVNode("div", _hoisted_4, [
              _cache[40] || (_cache[40] = createElementVNode("span", { class: "form-remark-bar" }, null, -1)),
              createVNode(_component_van_icon, {
                name: "notes-o",
                class: "form-remark-icon"
              }),
              _cache[41] || (_cache[41] = createElementVNode("span", { class: "form-remark-title" }, "媒体资源", -1))
            ]),
            createVNode(_component_van_cell_group, {
              inset: "",
              class: "form-group"
            }, {
              default: withCtx(() => [
                createVNode(_component_van_field, {
                  modelValue: form.link_url,
                  "onUpdate:modelValue": _cache[24] || (_cache[24] = $event => ((form.link_url) = $event)),
                  label: "外链地址",
                  placeholder: "请输入外链地址",
                  readonly: isReadOnly.value
                }, null, 8, ["modelValue", "readonly"]),
                createVNode(_component_van_field, {
                  modelValue: form.resource_url,
                  "onUpdate:modelValue": _cache[25] || (_cache[25] = $event => ((form.resource_url) = $event)),
                  label: "资源链接",
                  placeholder: "请输入资源链接",
                  readonly: isReadOnly.value
                }, null, 8, ["modelValue", "readonly"]),
                createVNode(_component_van_field, { label: "附件资料" }, {
                  input: withCtx(() => [
                    createElementVNode("div", _hoisted_5, [
                      createVNode(_component_van_uploader, {
                        modelValue: form.attachment,
                        "onUpdate:modelValue": _cache[26] || (_cache[26] = $event => ((form.attachment) = $event)),
                        accept: ".doc,.docx,.pdf,.xls,.xlsx,.txt,.zip",
                        disabled: isReadOnly.value,
                        deletable: !isReadOnly.value,
                        multiple: "",
                        "max-count": 9,
                        "after-read": (file) => onAfterRead(file, 'attachment', false),
                        "preview-image": false
                      }, {
                        default: withCtx(() => [
                          (!isReadOnly.value)
                            ? (openBlock(), createBlock(_component_van_button, {
                                key: 0,
                                icon: "plus",
                                type: "primary",
                                size: "small",
                                plain: ""
                              }, {
                                default: withCtx(() => [...(_cache[42] || (_cache[42] = [
                                  createTextVNode("上传文档", -1)
                                ]))]),
                                _: 1
                              }))
                            : createCommentVNode("", true)
                        ]),
                        _: 1
                      }, 8, ["modelValue", "disabled", "deletable", "after-read"]),
                      (form.attachment && form.attachment.length > 0)
                        ? (openBlock(), createElementBlock("div", _hoisted_6, [
                            (openBlock(true), createElementBlock(Fragment, null, renderList(form.attachment, (f, idx) => {
                              return (openBlock(), createElementBlock("div", {
                                key: idx,
                                class: "mobile-file-item"
                              }, [
                                createVNode(_component_van_icon, {
                                  name: "description",
                                  class: "file-icon"
                                }),
                                createElementVNode("span", _hoisted_7, toDisplayString(f.name || '附件' + (idx+1)), 1),
                                (!isReadOnly.value)
                                  ? (openBlock(), createBlock(_component_van_icon, {
                                      key: 0,
                                      name: "clear",
                                      class: "file-delete",
                                      onClick: $event => (form.attachment.splice(idx, 1))
                                    }, null, 8, ["onClick"]))
                                  : createCommentVNode("", true)
                              ]))
                            }), 128))
                          ]))
                        : createCommentVNode("", true)
                    ])
                  ]),
                  _: 1
                }),
                createVNode(_component_van_field, { label: "封面图片" }, {
                  input: withCtx(() => [
                    createVNode(_component_van_uploader, {
                      modelValue: form.cover_image,
                      "onUpdate:modelValue": _cache[27] || (_cache[27] = $event => ((form.cover_image) = $event)),
                      accept: "image/*",
                      "upload-icon": "photograph",
                      disabled: isReadOnly.value,
                      deletable: !isReadOnly.value,
                      multiple: "",
                      "max-count": 9,
                      "after-read": (file) => onAfterRead(file, 'cover_image', true),
                      onClickPreview: _cache[28] || (_cache[28] = (file) => onClickPreview(file)),
                      "preview-full-image": false
                    }, null, 8, ["modelValue", "disabled", "deletable", "after-read"])
                  ]),
                  _: 1
                }),
                createVNode(_component_van_field, { label: "视频文件" }, {
                  input: withCtx(() => [
                    createElementVNode("div", _hoisted_8, [
                      createVNode(_component_van_uploader, {
                        modelValue: form.video_file,
                        "onUpdate:modelValue": _cache[29] || (_cache[29] = $event => ((form.video_file) = $event)),
                        accept: "video/*",
                        disabled: isReadOnly.value,
                        deletable: !isReadOnly.value,
                        multiple: "",
                        "max-count": 9,
                        "after-read": (file) => onAfterRead(file, 'video_file', false),
                        "preview-image": false
                      }, {
                        default: withCtx(() => [
                          (!isReadOnly.value)
                            ? (openBlock(), createBlock(_component_van_button, {
                                key: 0,
                                icon: "video-o",
                                type: "primary",
                                size: "small",
                                plain: ""
                              }, {
                                default: withCtx(() => [...(_cache[43] || (_cache[43] = [
                                  createTextVNode("上传视频", -1)
                                ]))]),
                                _: 1
                              }))
                            : createCommentVNode("", true)
                        ]),
                        _: 1
                      }, 8, ["modelValue", "disabled", "deletable", "after-read"]),
                      (form.video_file && form.video_file.length > 0)
                        ? (openBlock(), createElementBlock("div", _hoisted_9, [
                            (openBlock(true), createElementBlock(Fragment, null, renderList(form.video_file, (f, idx) => {
                              return (openBlock(), createElementBlock("div", {
                                key: idx,
                                class: "mobile-file-item",
                                style: {"display":"flex","flex-direction":"column","gap":"8px","padding":"10px 0","border-bottom":"1px solid #f2f3f5"}
                              }, [
                                createElementVNode("div", _hoisted_10, [
                                  createElementVNode("div", _hoisted_11, [
                                    createVNode(_component_van_icon, {
                                      name: "video-o",
                                      style: {"font-size":"16px","color":"#1989fa","margin-right":"6px"}
                                    }),
                                    createElementVNode("span", _hoisted_12, toDisplayString(f.name || '视频附件'), 1)
                                  ]),
                                  (!isReadOnly.value)
                                    ? (openBlock(), createBlock(_component_van_icon, {
                                        key: 0,
                                        name: "clear",
                                        style: {"font-size":"16px","color":"#969799"},
                                        onClick: $event => (form.video_file.splice(idx, 1))
                                      }, null, 8, ["onClick"]))
                                    : createCommentVNode("", true)
                                ]),
                                (f.url)
                                  ? (openBlock(), createElementBlock("video", {
                                      key: 0,
                                      src: f.url,
                                      controls: "",
                                      style: {"width":"100%","max-height":"140px","border-radius":"4px","background":"#000"}
                                    }, null, 8, _hoisted_13))
                                  : createCommentVNode("", true)
                              ]))
                            }), 128))
                          ]))
                        : createCommentVNode("", true)
                    ])
                  ]),
                  _: 1
                }),
                createVNode(_component_van_field, { label: "音频文件" }, {
                  input: withCtx(() => [
                    createElementVNode("div", _hoisted_14, [
                      createVNode(_component_van_uploader, {
                        modelValue: form.audio_file,
                        "onUpdate:modelValue": _cache[30] || (_cache[30] = $event => ((form.audio_file) = $event)),
                        accept: "audio/*",
                        disabled: isReadOnly.value,
                        deletable: !isReadOnly.value,
                        multiple: "",
                        "max-count": 9,
                        "after-read": (file) => onAfterRead(file, 'audio_file', false),
                        "preview-image": false
                      }, {
                        default: withCtx(() => [
                          (!isReadOnly.value)
                            ? (openBlock(), createBlock(_component_van_button, {
                                key: 0,
                                icon: "music-o",
                                type: "primary",
                                size: "small",
                                plain: ""
                              }, {
                                default: withCtx(() => [...(_cache[44] || (_cache[44] = [
                                  createTextVNode("上传音频", -1)
                                ]))]),
                                _: 1
                              }))
                            : createCommentVNode("", true)
                        ]),
                        _: 1
                      }, 8, ["modelValue", "disabled", "deletable", "after-read"]),
                      (form.audio_file && form.audio_file.length > 0)
                        ? (openBlock(), createElementBlock("div", _hoisted_15, [
                            (openBlock(true), createElementBlock(Fragment, null, renderList(form.audio_file, (f, idx) => {
                              return (openBlock(), createElementBlock("div", {
                                key: idx,
                                class: "mobile-file-item",
                                style: {"display":"flex","align-items":"center","justify-content":"space-between","padding":"6px 0","border-bottom":"1px solid #f2f3f5"}
                              }, [
                                createElementVNode("div", _hoisted_16, [
                                  createVNode(_component_van_icon, {
                                    name: "music-o",
                                    style: {"font-size":"16px","color":"#1989fa","margin-right":"6px"}
                                  }),
                                  createElementVNode("span", _hoisted_17, toDisplayString(f.name || '音频附件'), 1)
                                ]),
                                createElementVNode("div", _hoisted_18, [
                                  (f.url)
                                    ? (openBlock(), createElementBlock("audio", {
                                        key: 0,
                                        src: f.url,
                                        controls: "",
                                        style: {"height":"30px","width":"140px"}
                                      }, null, 8, _hoisted_19))
                                    : createCommentVNode("", true),
                                  (!isReadOnly.value)
                                    ? (openBlock(), createBlock(_component_van_icon, {
                                        key: 1,
                                        name: "clear",
                                        style: {"font-size":"16px","color":"#969799"},
                                        onClick: $event => (form.audio_file.splice(idx, 1))
                                      }, null, 8, ["onClick"]))
                                    : createCommentVNode("", true)
                                ])
                              ]))
                            }), 128))
                          ]))
                        : createCommentVNode("", true)
                    ])
                  ]),
                  _: 1
                })
              ]),
              _: 1
            }),
            createElementVNode("div", _hoisted_20, [
              _cache[45] || (_cache[45] = createElementVNode("span", { class: "form-remark-bar" }, null, -1)),
              createVNode(_component_van_icon, {
                name: "notes-o",
                class: "form-remark-icon"
              }),
              _cache[46] || (_cache[46] = createElementVNode("span", { class: "form-remark-title" }, "其他信息", -1))
            ]),
            createElementVNode("div", _hoisted_21, [
              _cache[47] || (_cache[47] = createElementVNode("div", { class: "form-editor-label" }, "正文内容", -1)),
              (isReadOnly.value)
                ? (openBlock(), createElementBlock("div", {
                    key: 0,
                    class: "editor-content-view",
                    innerHTML: form.content
                  }, null, 8, _hoisted_22))
                : (openBlock(), createBlock(_component_Editor, {
                    key: 1,
                    modelValue: form.content,
                    "onUpdate:modelValue": _cache[31] || (_cache[31] = $event => ((form.content) = $event)),
                    "min-height": 200
                  }, null, 8, ["modelValue"]))
            ]),
            (canSubmit.value)
              ? (openBlock(), createElementBlock("div", _hoisted_23, [
                  createVNode(_component_van_button, {
                    round: "",
                    block: "",
                    type: "primary",
                    "native-type": "submit",
                    loading: submitLoading.value
                  }, {
                    default: withCtx(() => [...(_cache[48] || (_cache[48] = [
                      createTextVNode("提交", -1)
                    ]))]),
                    _: 1
                  }, 8, ["loading"])
                ]))
              : createCommentVNode("", true)
          ]),
          _: 1
        })
      ]),
      _: 1
    }, 8, ["modelValue"]),
    createVNode(_component_van_image_preview, {
      show: showPreview.value,
      "onUpdate:show": _cache[33] || (_cache[33] = $event => ((showPreview).value = $event)),
      images: previewImages.value,
      teleport: "body"
    }, null, 8, ["show", "images"]),
    createVNode(_component_van_dialog, {
      show: errorVisible.value,
      "onUpdate:show": _cache[34] || (_cache[34] = $event => ((errorVisible).value = $event)),
      title: "提示",
      message: errorMsg.value,
      theme: "round-button"
    }, null, 8, ["show", "message"])
  ]))
}
}

};
const Page = /*#__PURE__*/_export_sfc(_sfc_main, [['__scopeId',"data-v-842e0468"]]);

export { Page, Page as default };
