// Architecture content from ARCHITECTURE / ARCH_NODES.
const ARCH = {"principles": [{"title": {"en": "Task-Centered Runtime", "zh": "任务中心运行时"}, "description": {"en": "Every user request becomes an explicit RTDL plan that can be observed, streamed, cancelled, and broken into concurrent capability calls.", "zh": "每个用户请求都会变成显式 RTDL 计划，可以被观察、流式返回、取消，并拆分为并发能力调用。"}}, {"title": {"en": "Capability Contracts", "zh": "能力合约"}, "description": {"en": "Users build hardware-specific primitives. Services and skills consume stable interfaces, independent of hardware. Contracts remain unchanged; implementations are replaceable.", "zh": "用户根据不同的硬件编写原语。服务和技能消费稳定接口，不感知底层硬件差异。合约保持不变，具体实现可以替换。"}}, {"title": {"en": "Runtime Discovery", "zh": "运行时发现"}, "description": {"en": "Atlas keeps the current capability catalog. Pilot and Executor resolve the providers that are alive for this deployment at plan time and dispatch time.", "zh": "Atlas 维护当前能力目录。Pilot 和 Executor 在规划与调度时解析当前部署中真实在线的提供者。"}}, {"title": {"en": "Body and Scene State", "zh": "本体与场景状态"}, "description": {"en": "Soma describes the robot body and Scene maintains the live environment estimate, giving models a grounded view before action.", "zh": "Soma 描述机器人本体，Scene 维护实时环境估计，让模型在行动前拥有具身上下文。"}}, {"title": {"en": "Multi-Transport Runtime", "zh": "多传输运行时"}, "description": {"en": "Nexus projects contracts over gRPC, MCP, and ROS 2, so high-rate robot data and model-facing tools can use the transport that fits.", "zh": "Nexus 将合约投射到 gRPC、MCP 和 ROS 2，让高频机器人数据与面向模型的工具分别使用合适传输。"}}, {"title": {"en": "Extensible Roadmap", "zh": "可扩展演进"}, "description": {"en": "Vitals is active for health monitoring. Sentinel, Keystone, and Chronos are represented as system roles and are staged for deeper policy and timing support.", "zh": "Vitals 已承担健康监控。Sentinel、Keystone、Chronos 作为系统角色保留，并将继续补齐策略与时间同步能力。"}}], "nodes": {"pilot": {"id": "pilot", "label": "Pilot", "layer": "cognitive", "description": {"en": "VLM-driven planning engine. Queries Atlas for capabilities, builds prompts, emits RTDL plans for Executor.", "zh": "VLM 驱动的规划引擎。查询 Atlas 获取能力，构建提示词，为 Executor 生成 RTDL 计划。"}, "capability": {"en": "Understand task, inspect scene/body state, generate and validate task plans.", "zh": "理解任务，查询场景与本体状态，生成并验证任务方案。"}}, "atlas": {"id": "atlas", "label": "Atlas", "layer": "shared", "description": {"en": "Live capability registry. Every primitive, service, and skill registers here. Pilot and Executor discover providers at runtime.", "zh": "实时能力注册中心。每个原语、服务和技能在此注册。Pilot 和 Executor 在运行时发现提供者。"}, "capability": {"en": "Capability directory, lifecycle state, contract metadata, provider channels.", "zh": "能力目录、生命周期状态、合约元数据、提供者通道。"}}, "executor": {"id": "executor", "label": "Executor", "layer": "execution", "description": {"en": "RTDL execution engine. Dispatches do/sequence/parallel nodes to capability providers with cancellation and async polling.", "zh": "RTDL 执行引擎。将 do/sequence/parallel 节点调度到能力提供者，支持取消和异步轮询。"}, "capability": {"en": "Execute structured plans, stream node states, cancel plans, poll async capabilities.", "zh": "执行结构化计划，流式返回节点状态，取消计划，轮询异步能力。"}}, "soma": {"id": "soma", "label": "Soma", "layer": "execution", "description": {"en": "Robot self-description service. Serves the soma.yaml body model and URDF to Pilot and other components.", "zh": "机器人自描述服务。向 Pilot 和其他组件提供 soma.yaml 机体模型和 URDF。"}, "capability": {"en": "Body model, URDF, primitive bring-up, component capability exports.", "zh": "本体模型、URDF、原语启动、部件能力导出。"}}, "sentinel": {"id": "sentinel", "label": "Sentinel", "layer": "execution", "description": {"en": "Safety-supervision role for policy checks before side-effecting capability calls.", "zh": "安全监管角色，用于在有副作用能力调用前进行策略检查。"}, "capability": {"en": "Policy gate using operator identity, scene, vitals, and allow/deny rules.", "zh": "结合操作者身份、场景、健康状态与规则进行策略门控。"}}, "liaison": {"id": "liaison", "label": "Liaison", "layer": "shared", "description": {"en": "Human-machine interaction gateway. Supports chat, voice, and TUI interfaces.", "zh": "人机交互网关。支持聊天、语音和 TUI 界面。"}, "capability": {"en": "Text/API submission, push-to-talk voice path, user metadata, optional voice gate.", "zh": "文本/API 提交、按键语音链路、用户元数据、可选声纹门控。"}}, "scribe": {"id": "scribe", "label": "Scribe", "layer": "shared", "description": {"en": "Structured logging facade used by system components, writing per-component JSON-lines logs.", "zh": "系统组件使用的结构化日志门面，输出按组件分组的 JSON-lines 日志。"}, "capability": {"en": "Component log files, durable system journal, and replay support.", "zh": "组件日志文件、持久系统日志与回放支持。"}}, "scene": {"id": "scene", "label": "Scene", "layer": "shared", "description": {"en": "Live environment estimate. Maintains object registry, semantic relations, and occupancy grid.", "zh": "实时环境估计。维护对象注册表、语义关系和占据网格。"}, "capability": {"en": "Object registry, semantic relations, occupancy map, approach goals, 2D/3D viewer.", "zh": "对象注册、语义关系、占据地图、接近目标、2D/3D 查看器。"}}, "keystone": {"id": "keystone", "label": "Keystone", "layer": "shared", "description": {"en": "Identity, persistent configuration, and access-policy source of truth.", "zh": "身份、持久化配置与访问策略事实源。"}, "capability": {"en": "Operators, deployment config, fleet identity, and capability allow-lists.", "zh": "操作者、部署配置、集群身份与能力允许列表。"}}, "vitals": {"id": "vitals", "label": "Vitals", "layer": "execution", "description": {"en": "Robot power and component health monitoring.", "zh": "机器人电量与组件健康监控。"}, "capability": {"en": "Health snapshots, thresholds, body/joint telemetry, fault-oriented demos.", "zh": "健康快照、阈值规则、本体/关节遥测、故障演示。"}}, "chronos": {"id": "chronos", "label": "Chronos", "layer": "shared", "description": {"en": "Unified monotonic clock and cross-sensor timestamp alignment.", "zh": "统一单调时钟与跨传感器时间戳对齐。"}, "capability": {"en": "PTP/IEEE-1588 alignment and drift metrics for multimodal sensing.", "zh": "PTP/IEEE-1588 对齐与多模态传感漂移指标。"}}, "nexus": {"id": "nexus", "label": "Nexus", "layer": "shared", "description": {"en": "Communication libraries for gRPC, MCP, and ROS 2 transports.", "zh": "gRPC、MCP 和 ROS 2 传输的通信库。"}, "capability": {"en": "Transport-agnostic contracts projected to gRPC, MCP, and ROS 2 clients/servers.", "zh": "将传输无关合约投射为 gRPC、MCP、ROS 2 客户端/服务端。"}}}};
const SUMMARY = {
  liaison:{en:'Multimodal I/O · user ID · voice',zh:'多模态接入 · 用户识别 · 语音服务'},
  pilot:{en:'VLM / WM · memory · plan validation',zh:'VLM / WM · 记忆服务 · 方案验证'},
  executor:{en:'RTDL execution · errors · resources',zh:'RTDL 执行 · 异常处理 · 资源调度'},
  sentinel:{en:'Safety supervision · rule checks',zh:'安全监管 · 安全规则检查'},
  scene:{en:'Scene state · mapping · detection',zh:'场景状态 · 建图定位 · 目标识别'},
  keystone:{en:'Identity · config · access policy',zh:'身份 · 配置 · 访问策略'},
  vitals:{en:'Battery · health · components',zh:'电量 · 健康监控 · 组件状态'},
  atlas:{en:'Capability catalog',zh:'能力目录'}, nexus:{en:'High-performance transport',zh:'高性能通信'},
  chronos:{en:'Clock · timestamp alignment',zh:'时钟 · 时间对齐'}, scribe:{en:'Structured system logs',zh:'结构化系统日志'},
  soma:{en:'Body state · hardware primitives (motion, sensing, voice) · skills (classic control, VLA)',zh:'本体状态 · 硬件原语（运动控制、传感读取、语音采集） · 技能（传统控制算法、VLA）'},
  customServices:{en:'Custom services for each deployment, such as navigation and speech',zh:'面向部署场景的自定义服务，如导航、语音交互等'}
};
const FLOWS = [
  ['user','liaison',{en:'intent',zh:'意图'},0],['liaison','pilot',{en:'task',zh:'任务'},-4],['pilot','liaison',{en:'feedback',zh:'反馈'},4],
  ['pilot','executor',{en:'plan',zh:'方案'},-3],['executor','pilot',{en:'feedback',zh:'反馈'},3],['sentinel','executor',{en:'monitor',zh:'监控'},0],
  ['pilot','scene',{en:'query',zh:'查询'},4],['pilot','customServices',{en:'service call',zh:'服务调用'},0],['customServices','soma',{en:'primitives',zh:'原语'},0,[46,58.8,49,86.2]]
];
const ARCH_HW = {en:['Chassis','Camera','Lidar / radar','Dexterous hand','Speaker','Microphone'],zh:['运动底盘','摄像头','激光/毫米波雷达','灵巧手','扬声器','麦克风']};

const renderArch = (() => {
  const icons = {
    liaison: 'messages-square', pilot: 'brain-circuit', executor: 'workflow',
    sentinel: 'shield-check', scene: 'scan', vitals: 'activity', keystone: 'key-round',
    customServices: 'blocks', atlas: 'book-open', nexus: 'network', chronos: 'clock-3',
    scribe: 'scroll-text', soma: 'bot'
  };
  const hardwareIcons = ['car-front', 'camera', 'radar', 'hand', 'volume-2', 'mic'];
  const icon = name => `<i data-lucide="${name}" aria-hidden="true"></i>`;
  let selected = null, principle = 0;
  const resize = new ResizeObserver(entries => {
    const scroll = entries[0].target.closest('.ar-scroll');
    const map = scroll.querySelector('.ar-map');
    const fit = Math.min(1,scroll.clientWidth/map.offsetWidth);
    scroll.style.setProperty('--fit',fit);
    scroll.style.setProperty('--fit-height',Math.ceil(map.offsetHeight*fit)+'px');
    drawFlows(map);
  });

  function box(id) {
    const node = ARCH.nodes[id];
    const tag = node ? 'button' : 'div';
    return `<${tag} class="ar-box" data-part="${id}" ${node ? 'type="button"' : ''}>
      <span>${icon(icons[id])}${node?.label || 'Custom Services'}</span>
      <small>${L(SUMMARY[id])}</small>
    </${tag}>`;
  }

  function diagram() {
    return `<div class="ar-map">
      <div class="ar-top">
        <div class="ar-band ar-runtime">
          <h4>${L({en:'Task runtime', zh:'任务运行时'})}</h4>
          <span data-part="user">${icon('user-round')}${L({en:'User', zh:'用户'})}</span>
          ${box('liaison')}${box('sentinel')}${box('pilot')}${box('executor')}
        </div>
        <div class="ar-band ar-state">
          <h4>${L({en:'System state', zh:'系统状态'})}</h4>
          ${box('vitals')}${box('scene')}${box('keystone')}
        </div>
      </div>
      ${box('customServices')}
      <div class="ar-band ar-system">
        <h4>${L({en:'System services', zh:'系统服务'})}</h4>
        <span class="ar-clock">${L({en:'Chronos syncs system time',zh:'Chronos 为全系统提供时间同步'})}</span>
        ${['atlas','nexus','chronos','scribe'].map(box).join('')}
      </div>
      ${box('soma')}
      <div class="ar-hardware">
        <h4>${L({en:'Hardware',zh:'硬件'})}</h4>
        ${L(ARCH_HW).map((h,i) => `<span>${icon(hardwareIcons[i])}${h}</span>`).join('')}
      </div>
      <svg class="ar-lines" aria-hidden="true">
        <defs>${['ar-tip','ar-tip-active'].map(id => `<marker id="${id}" markerWidth="8" markerHeight="10" refX="8" refY="5" orient="auto" markerUnits="userSpaceOnUse">
          <path d="M0 0 L8 5 L0 10 Z" fill="currentColor"/>
        </marker>`).join('')}</defs>
        ${FLOWS.map(() => '<path marker-end="url(#ar-tip)"/>').join('')}
      </svg>
      ${FLOWS.map(([a,b,label]) => `<span class="ar-label" data-to="${b}"><span class="ar-sr">${ARCH.nodes[a]?.label || a} → ${ARCH.nodes[b]?.label || b} </span>${L(label)}</span>`).join('')}
    </div>`;
  }

  // Read all ports in CSS pixels before writing any paths. The SVG has no scaled viewBox.
  function drawFlows(map) {
    const origin = map.getBoundingClientRect();
    // Convert rendered coordinates back to SVG units in the fitted view.
    const scale = origin.width / map.offsetWidth || 1;
    const ports = {};
    for (const el of map.querySelectorAll('[data-part]')) {
      const r = el.getBoundingClientRect();
      const x = fraction => Math.round((r.left-origin.left+r.width*fraction)/scale);
      const y = fraction => Math.round((r.top-origin.top+r.height*fraction)/scale);
      ports[el.dataset.part] = {left:x(0),right:x(1),top:y(0),bottom:y(1),x,y:y(.5)};
    }
    const paths = map.querySelectorAll('.ar-lines > path');
    const labels = map.querySelectorAll('.ar-label');
    FLOWS.forEach(([from,to],i) => {
      const a = ports[from], b = ports[to];
      let x, y, d;
      if (from === 'user' || to === 'scene') {
        d = `M${a.right + (from === 'user' ? 10 : 2)} ${a.y} H${b.left - 2}`;
        x = (a.right + b.left) / 2;
        y = a.y - 13;
      } else {
        const up = a.top > b.top;
        const upper = up ? b : a;
        const lower = up ? a : b;
        // Keep the two feedback loops in their own lanes over the wide executor.
        const lane = from === 'sentinel' || to === 'soma' ? .5 :
          to === 'customServices' ? .92 : up ? .41 : .12;
        const port = upper.x(lane);
        const start = upper.bottom + 2, end = lower.top - 2;
        d = up ? `M${port} ${end} V${start}` : `M${port} ${start} V${end}`;
        x = port + 6;
        y = (start + end) / 2;
        if (to === 'customServices') {
          // Turn into the center of the services bus below Executor.
          const turn = end - 20;
          const target = b.x(.5);
          d = `M${port} ${start} V${turn-8} q0 8 -8 8 H${target+8} q-8 0 -8 8 V${end}`;
          x = port - 6;
          y = ports.executor.y;
        }
        if (to === 'soma') y = start + 17;
      }
      paths[i].setAttribute('d',d);
      labels[i].style.left = `${x}px`;
      labels[i].style.top = `${y}px`;
      labels[i].dataset.align = to === 'customServices' ? 'end' : from === 'user' || to === 'scene' ? 'center' : 'start';
    });
  }

  function showModule(root, id) {
    selected = id;
    root.querySelector('.ar-layout').classList.toggle('inspect', !!id);
    const node = ARCH.nodes[id];
    const map = root.querySelector('.ar-map');
    const related = new Set([id]);
    map.classList.toggle('ar-inspecting', !!id);
    const paths = map.querySelectorAll('.ar-lines > path');
    const labels = map.querySelectorAll('.ar-label');
    FLOWS.forEach(([a,b],i) => {
      const active = a === id || b === id;
      if (active) related.add(a).add(b);
      paths[i].classList.toggle('ar-active',active);
      paths[i].setAttribute('marker-end',active ? 'url(#ar-tip-active)' : 'url(#ar-tip)');
      labels[i].classList.toggle('ar-active',active);
    });
    for (const part of map.querySelectorAll('[data-part]')) {
      const key = part.dataset.part;
      part.classList.toggle('ar-muted', !!id && !related.has(key));
      part.classList.toggle('ar-selected', key === id);
      if (ARCH.nodes[key]) part.setAttribute('aria-pressed', key === id);
    }
    const panel = root.querySelector('.ar-detail');
    if (!id) {
      delete panel.dataset.id;
      panel.innerHTML = `<h3>${icon('network')}${L({zh:'架构概览',en:'Overview'})}</h3>
        <p>${L({zh:'Liaison 接收用户请求，Pilot 结合场景状态制定方案，Executor 负责执行。Sentinel 监控执行过程。',en:'Liaison receives requests. Pilot uses scene state to plan, Executor runs the plan, and Sentinel monitors execution.'})}</p>
        <p class="ar-hint">${L({zh:'点击模块查看职责和相关连线，点击图中空白处返回全图。',en:'Select a module to see its role and connections. Click empty space in the diagram to return to the overview.'})}</p>`;
      return;
    }
    panel.dataset.id = id;
    panel.innerHTML = `<h4>${L({en:'Module',zh:'模块'})}</h4>
      <h3>${icon(icons[id])}${node.label}</h3>
      <p>${L(node.description)}</p>
      <h4>${L({en:'Capability',zh:'能力'})}</h4>
      <p>${L(node.capability)}</p>
      <a href="https://github.com/syswonder/robonix/tree/dev/system/${id}" target="_blank" rel="noopener">
        ${icon('github')}system/${id}${icon('arrow-up-right')}
      </a>`;
  }

  function render() {
    const root = document.getElementById('arch');
    if (!root) return;
    resize.disconnect();
    root.innerHTML = `<div class="ar-tabs" role="tablist" aria-label="${L({en:'Principles',zh:'设计原则'})}">
        ${ARCH.principles.map((p,i) => `<button type="button" id="ar-tab-${i}" role="tab" aria-controls="ar-desc">${L(p.title)}</button>`).join('')}
      </div>
      <p id="ar-desc" role="tabpanel"></p>
      <button type="button" class="ar-switch" aria-pressed="false"></button>
      <div class="ar-layout">
        <div class="ar-scroll"><div class="ar-stage">${diagram()}</div></div>
        <aside class="ar-detail" aria-live="polite"></aside>
      </div>`;
    const switcher = root.querySelector('.ar-switch');
    const scroll = root.querySelector('.ar-scroll');
    function setDiagram(expanded) {
      scroll.classList.toggle('expanded',expanded);
      switcher.setAttribute('aria-pressed',String(expanded));
      switcher.textContent = expanded ? L({zh:'缩小至全图',en:'Fit diagram'}) :
        L({zh:'放大连线图（可左右滑动）',en:'Zoom in (swipe sideways)'});
      scroll.scrollLeft = 0;
    }
    setDiagram(false);
    switcher.onclick = () => setDiagram(!scroll.classList.contains('expanded'));
    const tabs = root.querySelectorAll('[role=tab]');
    const desc = root.querySelector('#ar-desc');
    function selectTab(index) {
      principle = index;
      tabs.forEach((tab,i) => {
        tab.setAttribute('aria-selected', i === index);
        tab.tabIndex = i === index ? 0 : -1;
      });
      desc.setAttribute('aria-labelledby',tabs[index].id);
      desc.textContent = L(ARCH.principles[index].description);
    }
    tabs.forEach((tab,i) => {
      tab.onclick = () => selectTab(i);
      tab.onkeydown = e => {
        const next = {ArrowRight:(i+1)%tabs.length, ArrowLeft:(i+tabs.length-1)%tabs.length, Home:0, End:tabs.length-1}[e.key];
        if (next === undefined) return;
        e.preventDefault();
        selectTab(next);
        tabs[next].focus();
      };
    });
    selectTab(principle);
    const map = root.querySelector('.ar-map');
    // Only deliberate activation changes the diagram and its description.
    map.onclick = event => {
      const part = event.target.closest('[data-part]');
      if (part && !part.matches('button')) return;
      const id = part?.dataset.part ?? null;
      if (id || selected) showModule(root, id === selected ? null : id);
    };
    root.onkeydown = event => {
      if (event.key === 'Escape' && selected) {
        const button = map.querySelector('.ar-selected');
        showModule(root, null);
        button.focus({preventScroll:true});
      }
    };
    showModule(root,selected);
    resize.observe(map);
    resize.observe(scroll);
  }
  return render;
})();
document.addEventListener('langchange',renderArch);
