const { reactive, onMounted, openBlock, createElementBlock, createElementVNode, toDisplayString, createTextVNode  } = window.__HC_VUE__ || {};
const { useRoute  } = window.__HC_VUE_ROUTER__ || {};

const _export_sfc = (sfc, props) => {
  const target = sfc.__vccOpts || sfc;
  for (const [key, val] of props) {
    target[key] = val;
  }
  return target;
};

const _hoisted_1 = { class: "m-footer" };
const _hoisted_2 = { class: "m-footer-main" };
const _hoisted_3 = { class: "m-footer-brand" };
const _hoisted_4 = { class: "m-footer-slogan" };
const _hoisted_5 = { class: "m-footer-links" };
const _hoisted_6 = { class: "m-footer-copyright" };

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

// 站点配置（sys.visitor.*，由管理端「基础配置」页维护）
const siteConf = reactive({ siteName: '', logo: '', bannerTitle: '', bannerSubtitle: '' });

const apiUrl = (path) => (window.__HC_API_URL__ ? window.__HC_API_URL__(path) : path);

// 应用标识：优先读取登录态绑定的 App-Id，缺省从路由 /app/{appKey} 提取
const appId = (() => {
  const bound = sessionStorage.getItem('App-Id');
  if (bound) return bound
  const m = route.path.match(/^\/app\/([^/]+)/);
  return (m && m[1]) || null
})();

// 底部链接：无独立页面，点击统一提示
const handleLink = (name) => {
  ElMessage.info(name + '：功能建设中，敬请期待');
};

// 读 sys.visitor.* 配置（匿名 config 接口，须带 X-App-Id）
const loadSiteConfig = async () => {
  const keys = [
    ['sys.visitor.siteName', 'siteName'],
    ['sys.visitor.logo', 'logo'],
    ['sys.visitor.bannerTitle', 'bannerTitle'],
    ['sys.visitor.bannerSubtitle', 'bannerSubtitle']
  ];
  const tasks = keys.map(async ([key, field]) => {
    try {
      const resp = await fetch(apiUrl('/system/config/configKey/' + key), { headers: { 'X-App-Id': appId } });
      const json = await resp.json();
      if (json.code === 200 && json.msg && json.msg !== 'false') siteConf[field] = json.msg;
    } catch (e) { /* 配置缺失时使用默认文案 */ }
  });
  await Promise.all(tasks);
};

onMounted(() => {
  loadSiteConfig();
});

return (_ctx, _cache) => {
  return (openBlock(), createElementBlock("footer", _hoisted_1, [
    createElementVNode("div", _hoisted_2, [
      createElementVNode("div", _hoisted_3, [
        _cache[3] || (_cache[3] = createElementVNode("i", { class: "fa-solid fa-graduation-cap" }, null, -1)),
        createElementVNode("span", null, toDisplayString(siteConf.siteName || '在线学习'), 1)
      ]),
      createElementVNode("p", _hoisted_4, toDisplayString(siteConf.bannerSubtitle || '一站式在线学习与考试解决方案'), 1),
      _cache[4] || (_cache[4] = createElementVNode("div", { class: "m-footer-contact" }, [
        createElementVNode("span", null, [
          createElementVNode("i", { class: "fa-solid fa-phone" }),
          createTextVNode(" 400-888-6666")
        ]),
        createElementVNode("span", null, [
          createElementVNode("i", { class: "fa-solid fa-envelope" }),
          createTextVNode(" support@zhixue.com")
        ])
      ], -1)),
      createElementVNode("div", _hoisted_5, [
        createElementVNode("span", {
          onClick: _cache[0] || (_cache[0] = $event => (handleLink('隐私政策')))
        }, "隐私政策"),
        createElementVNode("span", {
          onClick: _cache[1] || (_cache[1] = $event => (handleLink('服务条款')))
        }, "服务条款"),
        createElementVNode("span", {
          onClick: _cache[2] || (_cache[2] = $event => (handleLink('联系我们')))
        }, "联系我们")
      ])
    ]),
    createElementVNode("div", _hoisted_6, "© 2026 " + toDisplayString(siteConf.siteName || '智学云平台') + " · 版权所有", 1)
  ]))
}
}

};
const Page = /*#__PURE__*/_export_sfc(_sfc_main, [['__scopeId',"data-v-476af71b"]]);

export { Page, Page as default };
