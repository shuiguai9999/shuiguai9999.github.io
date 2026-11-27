(() => {
  'use strict';

  const STILLS = {
    hub: {
      title: '个人学习中枢',
      image: 'assets/hub.png?v=20261127-v28',
      alt: '个人学习中枢 v2.8 的笔记本页面',
      desc: '把学习地图、资料库、对话地图和本地纯文本笔记本整合在同一桌面入口，支持栏目目录与文件夹直链、状态标记、批注插图、正文高亮查找与只读归档快照。'
    },
    studyos: {
      title: 'StudyOS · 个人学习总站',
      image: 'assets/studyos.png?v=20261127-l1notes',
      alt: 'StudyOS L1 零基础直觉基岩图谱、划词圈画与随手笔记栏',
      desc: '一体化学习工作台：覆盖 L1 零基础直觉基岩至 L5 前沿的 86 节点数理与 AI 图谱；精读时可直接划词荧光、手绘圈出、波浪划线，并按 N 唤起左侧随手笔记栏自动关联条目、沉淀圈画摘录与 Markdown 导出。'
    },
    kpl: {
      title: 'KPL 赛事数据工作台 · 英雄反选',
      image: 'assets/kpl-counter.png?v=20261127',
      alt: 'KPL 赛事数据工作台的英雄反选关系统计页',
      desc: '按赛段分析对方选出英雄 A 后己方选出英雄 B 的反制响应，对比平滑频率、基线概率与提升倍数，并给出 95% 区间与选中事件胜率，可下钻回单局记录核对口径。'
    },
    mathlab: {
      title: '数学可视化实验台',
      image: 'assets/math-lab.png?v=20261127',
      alt: '研究生数学可视化实验台的流形曲率三维曲面画布',
      desc: '面向高维切片、狭义相对论、Hilbert/Fourier、PDE、复分析与流形曲率的交互式数学草稿本，画面为「流形 / 曲率 · 曲率涟漪」实时参数曲面。'
    },
    yubeng: {
      title: '雨崩山野',
      image: 'assets/yubeng.jpg?v=20261127',
      alt: '雨崩山野下雨崩池塘倒影三维实景',
      desc: '基于真实高程地形构建的浏览器端梅里雪山三维漫游，画面为「下雨崩 · 池塘倒影」机位，呈现经幡、藏式寺院、玛尼台与五冠峰的实时水面镜像。'
    },
    wander: {
      title: '三境漫游',
      image: 'assets/wander.jpg',
      alt: '三境漫游极光之境画面',
      desc: '使用 Blender 自行建模并在浏览器中实时渲染的三张三维地图，支持步行、骑马或骑摩托漫游，画面为第二章《极光之境》。'
    }
  };

  /* Video playback & mutual exclusion */
  const videos = Array.from(document.querySelectorAll('.stage video'));

  function pauseOthers(active) {
    videos.forEach((v) => {
      if (v !== active && !v.paused) v.pause();
    });
  }

  videos.forEach((video) => {
    video.controls = false;
    video.addEventListener('play', () => {
      const stage = video.closest('.stage');
      if (stage) stage.classList.add('is-active');
      video.controls = true;
      pauseOthers(video);
    });
  });

  document.querySelectorAll('[data-play]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const video = document.getElementById(btn.dataset.play);
      if (!video) return;
      const stage = video.closest('.stage');
      if (stage) stage.classList.add('is-active');
      video.controls = true;
      pauseOthers(video);
      const p = video.play();
      if (p && typeof p.catch === 'function') p.catch(() => video.focus());
    });
  });

  /* Minimal Lightbox */
  const dialog = document.getElementById('lightbox');
  const lbTitle = document.getElementById('lb-title');
  const lbRaw = document.getElementById('lb-raw');
  const lbImg = document.getElementById('lb-img');
  const lbDesc = document.getElementById('lb-desc');
  const lbClose = document.getElementById('lb-close');
  let lastTrigger = null;

  function openStill(id, triggerEl) {
    const item = STILLS[id];
    if (!item || !dialog || typeof dialog.showModal !== 'function') {
      if (item) window.open(item.image, '_blank', 'noopener');
      return;
    }
    lastTrigger = triggerEl || null;
    lbTitle.textContent = item.title;
    lbRaw.href = item.image;
    lbImg.src = item.image;
    lbImg.alt = item.alt;
    lbDesc.textContent = item.desc;
    dialog.showModal();
  }

  document.querySelectorAll('[data-project]').forEach((btn) => {
    btn.addEventListener('click', () => openStill(btn.dataset.project, btn));
  });

  if (dialog) {
    lbClose.addEventListener('click', () => dialog.close());
    dialog.addEventListener('click', (event) => {
      if (event.target === dialog) dialog.close();
    });
    dialog.addEventListener('close', () => {
      if (lastTrigger && typeof lastTrigger.focus === 'function') {
        lastTrigger.focus();
      }
    });
  }

  const initial = new URLSearchParams(window.location.search).get('project');
  if (initial && STILLS[initial]) {
    openStill(initial, document.querySelector(`[data-project="${initial}"]`));
  }
})();
