/* ================================================================
   Typewriter Effect — cycle through a list of phrases
   ================================================================ */
(function() {
    const el = document.getElementById('typewriter');
    const phrases = [
        '感知需求，设计原型',
        '撰写清晰的需求文档',
        '将想法转化为可落地方案',
        '（￣▽￣）'
    ];

    let phraseIdx   = 0;      // which phrase
    let charIdx     = 0;      // how many chars currently visible
    let isDeleting  = false;  // typing forward or backspacing
    let paused      = false;  // short pause between cycles

    const TYPE_SPEED   = 80;   // ms per char typed
    const DELETE_SPEED = 40;   // ms per char deleted
    const PAUSE_AFTER  = 1800; // ms pause before deleting
    const PAUSE_BEFORE = 400;  // ms pause before typing next phrase

    function tick() {
        const current = phrases[phraseIdx];

        if (paused) {
            paused = false;
            isDeleting = true;
            setTimeout(tick, DELETE_SPEED);
            return;
        }

        if (!isDeleting) {
            // Typing forward
            charIdx++;
            el.textContent = current.slice(0, charIdx);

            if (charIdx === current.length) {
                // Finished typing — pause then start deleting
                paused = true;
                setTimeout(tick, PAUSE_AFTER);
                return;
            }
            setTimeout(tick, TYPE_SPEED);
        } else {
            // Backspacing
            charIdx--;
            el.textContent = current.slice(0, charIdx);

            if (charIdx === 0) {
                // Fully deleted — move to next phrase
                isDeleting = false;
                phraseIdx = (phraseIdx + 1) % phrases.length;
                setTimeout(tick, PAUSE_BEFORE);
                return;
            }
            setTimeout(tick, DELETE_SPEED);
        }
    }

    // Start after a short initial delay
    setTimeout(tick, 600);
})();

/* ================================================================
   Project Data & Rendering
   ================================================================ */
(function() {
    const projects = [
        {
            name: '用户注册与登录流程',
            desc: '完整的移动端注册登录流程原型，包含手机号验证、密码设置、忘记密码、第三方登录等核心页面。',
            tags: ['Mobile', 'Auth', 'Wireframe'],
            date: '2026 / 06',
            thumb: 'Auth Flow',
            protoUrl: '原型图/注册登录.html',    // ← 改成你的原型图文件路径
            docUrl:   '需求文档/注册登录.md'      // ← 改成你的需求文档路径
        },
        {
            name: '电商商品详情页',
            desc: '商品详情页的完整信息架构与交互原型，涵盖商品图浏览、规格选择、优惠展示、购物车联动等模块。',
            tags: ['Mobile', 'E-Commerce', 'Prototype'],
            date: '2026 / 05',
            thumb: 'Product Detail',
            protoUrl: '',
            docUrl:   ''
        },
        {
            name: 'B 端数据看板后台',
            desc: '运营数据看板的需求分析与原型设计，包含核心指标卡片、图表筛选区、数据导出等功能模块。',
            tags: ['Web', 'B2B', 'Analytics'],
            date: '2026 / 04',
            thumb: 'Dashboard',
            protoUrl: '',
            docUrl:   ''
        },
        {
            name: '即时通讯 IM 模块',
            desc: '社交 App 即时通讯模块原型设计，包含单聊、群聊、消息通知、聊天记录搜索、语音消息等完整功能。',
            tags: ['Mobile', 'Social', 'IM'],
            date: '2026 / 03',
            thumb: 'Messaging',
            protoUrl: '',
            docUrl:   ''
        },
        {
            name: '工单管理系统',
            desc: '企业内部工单管理系统设计，覆盖工单创建、分配、处理、关闭全流程，支持多种工单类型与 SLA 追踪。',
            tags: ['Web', 'B2B', 'Workflow'],
            date: '2026 / 02',
            thumb: 'Ticketing',
            protoUrl: '',
            docUrl:   ''
        },
        {
            name: '本地生活服务平台',
            desc: '本地生活服务 App 首页与核心流程设计，包括商家列表、服务预约、优惠券领取、订单管理等模块。',
            tags: ['Mobile', 'O2O', 'Service'],
            date: '2026 / 01',
            thumb: 'Local Services',
            protoUrl: '',
            docUrl:   ''
        }
    ];

    // Helper: return an <a> link if url is provided, else a plain <button>
    function cardButton(url, className, label) {
        if (url) {
            return `<a href="${url}" class="btn-outline ${className}" target="_blank">${label}</a>`;
        }
        return `<button class="btn-outline ${className}" disabled>${label}</button>`;
    }

    const grid = document.getElementById('projectGrid');

    const cards = projects.map(p => {
        const article = document.createElement('article');
        article.className = 'project-card';
        article.innerHTML = `
            <div class="card-thumb">
                <span class="thumb-label">${p.thumb}</span>
            </div>
            <div class="card-body">
                <p class="card-date">${p.date}</p>
                <h3>${p.name}</h3>
                <p class="card-desc">${p.desc}</p>
                <div class="card-tags">
                    ${p.tags.map(t => `<span class="card-tag">${t}</span>`).join('')}
                </div>
                <div class="card-actions">
                    ${cardButton(p.protoUrl, 'btn-prototype', '原型图')}
                    ${cardButton(p.docUrl, 'btn-doc', '需求文档')}
                </div>
            </div>
        `;
        return article;
    });

    cards.forEach(c => grid.appendChild(c));
})();
