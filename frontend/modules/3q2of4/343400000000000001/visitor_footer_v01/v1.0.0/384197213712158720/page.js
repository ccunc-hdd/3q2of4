const { openBlock, createElementBlock, createElementVNode, createTextVNode, Fragment, renderList, normalizeClass, toDisplayString, createStaticVNode  } = window.__HC_VUE__ || {};

const _export_sfc = (sfc, props) => {
  const target = sfc.__vccOpts || sfc;
  for (const [key, val] of props) {
    target[key] = val;
  }
  return target;
};

const _hoisted_1 = { class: "public-footer" };
const _hoisted_2 = { class: "footer-inner" };
const _hoisted_3 = { class: "footer-col" };
const _hoisted_4 = ["onClick"];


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


// 静态快速链接（对应宿主页面内容区块）
const quickLinks = [
  { label: '网络课程', icon: 'fa-solid fa-video', section: 'course-section' },
  { label: '网上培训班', icon: 'fa-solid fa-users', section: 'train-section' },
  { label: '在线考试', icon: 'fa-solid fa-file-pen', section: 'exam-section' },
  { label: '新闻资讯', icon: 'fa-solid fa-newspaper', section: 'news-section' }
];

// 快速链接点击：宿主页面存在对应区块则平滑滚动，否则提示
const scrollToSection = (id) => {
  const el = document.getElementById(id);
  if (el) {
    el.scrollIntoView({ behavior: 'smooth' });
  } else {
    ElMessage.info('功能建设中，敬请期待');
  }
};

return (_ctx, _cache) => {
  return (openBlock(), createElementBlock("footer", _hoisted_1, [
    createElementVNode("div", _hoisted_2, [
      _cache[1] || (_cache[1] = createElementVNode("div", { class: "footer-col footer-about" }, [
        createElementVNode("h4", { class: "footer-title" }, [
          createElementVNode("i", { class: "fa-solid fa-graduation-cap" }),
          createTextVNode(" 智学云平台")
        ]),
        createElementVNode("p", null, "一站式在线学习与考试解决方案，为企业培训赋能。")
      ], -1)),
      createElementVNode("div", _hoisted_3, [
        _cache[0] || (_cache[0] = createElementVNode("h4", { class: "footer-title" }, "快速链接", -1)),
        createElementVNode("ul", null, [
          (openBlock(), createElementBlock(Fragment, null, renderList(quickLinks, (lk) => {
            return createElementVNode("li", {
              key: lk.section,
              onClick: $event => (scrollToSection(lk.section))
            }, [
              createElementVNode("i", {
                class: normalizeClass(lk.icon)
              }, null, 2),
              createTextVNode(" " + toDisplayString(lk.label), 1)
            ], 8, _hoisted_4)
          }), 64))
        ])
      ]),
      _cache[2] || (_cache[2] = createStaticVNode("<div class=\"footer-col\" data-v-070140b2><h4 class=\"footer-title\" data-v-070140b2>联系方式</h4><ul data-v-070140b2><li data-v-070140b2><i class=\"fa-solid fa-phone\" data-v-070140b2></i> 400-888-6666</li><li data-v-070140b2><i class=\"fa-solid fa-envelope\" data-v-070140b2></i> support@zhixue.com</li><li data-v-070140b2><i class=\"fa-solid fa-location-dot\" data-v-070140b2></i> 北京市海淀区科技园区</li></ul></div><div class=\"footer-col\" data-v-070140b2><h4 class=\"footer-title\" data-v-070140b2>关于我们</h4><ul data-v-070140b2><li data-v-070140b2>公司简介</li><li data-v-070140b2>加入我们</li><li data-v-070140b2>隐私政策</li><li data-v-070140b2>服务条款</li></ul></div>", 2))
    ]),
    _cache[3] || (_cache[3] = createElementVNode("div", { class: "footer-copyright" }, [
      createElementVNode("span", null, "© 2026 智学云平台 - 在线学习考试系统 | 版权所有")
    ], -1))
  ]))
}
}

};
const Page = /*#__PURE__*/_export_sfc(_sfc_main, [['__scopeId',"data-v-070140b2"]]);

export { Page, Page as default };
