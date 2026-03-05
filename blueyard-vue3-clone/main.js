import {
  computed,
  createApp,
  onMounted,
  onUnmounted,
  ref,
} from 'https://unpkg.com/vue@3/dist/vue.esm-browser.prod.js';

createApp({
  setup() {
    const loading = ref(true);
    const navOpen = ref(false);
    const activeFaq = ref(0);
    const pointer = ref({ x: 0, y: 0 });
    const heroOffset = ref({ x: 0, y: 0 });
    const sections = ref([]);

    const stats = [
      { value: '45+', label: 'Seed to Series C 项目' },
      { value: '12', label: '全球创新据点' },
      { value: '$4.2B', label: '组合企业总估值' },
      { value: '18', label: '深度研究主题' },
    ];

    const theses = [
      {
        title: 'Climate & Frontier Tech',
        desc: '投资能改变基础设施和能源系统的长期技术，聚焦可验证的系统级收益。',
      },
      {
        title: 'Bio + Computation',
        desc: '连接生物学和计算能力，支持医疗、材料与工业流程的新范式。',
      },
      {
        title: 'AI Native Systems',
        desc: '支持 AI 原生产品、数据网络与工作流自动化平台。',
      },
      {
        title: 'Human-Centered Experience',
        desc: '我们相信技术价值最终来自人的体验、可持续关系与文化影响力。',
      },
    ];

    const companies = ['AION', 'NOVA', 'SYNTH', 'POLARIS', 'ATLAS', 'MIRROR', 'VIVID', 'CIRCUIT'];

    const faqs = [
      {
        q: '你们主要投资哪个阶段？',
        a: '我们覆盖从 Pre-seed 到 Growth 的阶段，重点是具有强研究与产品深度的团队。',
      },
      {
        q: '是否只投资欧洲团队？',
        a: '我们以柏林为核心，但始终在全球寻找具有长期潜力的创始团队。',
      },
      {
        q: '如何提交项目？',
        a: '可通过页面底部的 Contact 通道发送 deck 与简要介绍，团队会在 7-10 个工作日回复。',
      },
    ];

    const doubledLogos = computed(() => [...companies, ...companies]);

    const handleMouseMove = (event) => {
      pointer.value = { x: event.clientX, y: event.clientY };
      const x = (event.clientX / window.innerWidth - 0.5) * 20;
      const y = (event.clientY / window.innerHeight - 0.5) * 20;
      heroOffset.value = { x, y };
    };

    const observeSections = () => {
      const observer = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) entry.target.classList.add('in');
          });
        },
        { threshold: 0.2 },
      );
      sections.value.forEach((item) => observer.observe(item));
      return () => observer.disconnect();
    };

    let disconnect = null;

    onMounted(() => {
      setTimeout(() => (loading.value = false), 1300);
      window.addEventListener('mousemove', handleMouseMove, { passive: true });
      sections.value = Array.from(document.querySelectorAll('.reveal'));
      disconnect = observeSections();
    });

    onUnmounted(() => {
      window.removeEventListener('mousemove', handleMouseMove);
      if (disconnect) disconnect();
    });

    return {
      loading,
      navOpen,
      activeFaq,
      pointer,
      heroOffset,
      stats,
      theses,
      doubledLogos,
      faqs,
    };
  },
  template: `
    <div class="page">
      <transition name="fade">
        <div v-if="loading" class="loader">
          <div class="loader-mark">BLUEYARD</div>
          <div class="loader-bar"><span></span></div>
        </div>
      </transition>

      <div class="cursor-glow" :style="{ left: pointer.x + 'px', top: pointer.y + 'px' }"></div>

      <header class="topbar">
        <div class="logo">blueyard</div>
        <button class="menu-btn" @click="navOpen = !navOpen">{{ navOpen ? 'Close' : 'Menu' }}</button>
      </header>

      <transition name="slide-down">
        <nav v-if="navOpen" class="menu-panel">
          <a href="#about">About</a>
          <a href="#thesis">Thesis</a>
          <a href="#portfolio">Portfolio</a>
          <a href="#contact">Contact</a>
        </nav>
      </transition>

      <main>
        <section class="hero">
          <div class="hero-bg" :style="{ transform: 'translate(' + heroOffset.x + 'px,' + heroOffset.y + 'px)' }"></div>
          <p class="tag">Berlin · Early & Growth · Since 2016</p>
          <h1>We back people building enduring technology companies.</h1>
          <p class="hero-desc">用 Vue 3 对 BlueYard 风格进行高保真复现：极简排版、强视觉对比与流畅的页面微动效。</p>
          <a class="cta" href="#contact">Start a Conversation</a>
        </section>

        <section id="about" class="stats reveal">
          <article v-for="item in stats" :key="item.label">
            <h3>{{ item.value }}</h3>
            <p>{{ item.label }}</p>
          </article>
        </section>

        <section id="thesis" class="thesis reveal">
          <h2>Investment Thesis</h2>
          <div class="thesis-grid">
            <article v-for="t in theses" :key="t.title">
              <h3>{{ t.title }}</h3>
              <p>{{ t.desc }}</p>
            </article>
          </div>
        </section>

        <section id="portfolio" class="ticker-wrap reveal">
          <h2>Selected Portfolio</h2>
          <div class="ticker">
            <div class="ticker-track">
              <span v-for="(name, i) in doubledLogos" :key="name + i">{{ name }}</span>
            </div>
          </div>
        </section>

        <section class="faq reveal">
          <h2>FAQ</h2>
          <div class="faq-list">
            <article v-for="(item, idx) in faqs" :key="item.q" :class="{ open: activeFaq === idx }">
              <button @click="activeFaq = activeFaq === idx ? -1 : idx">
                <span>{{ item.q }}</span>
                <span>{{ activeFaq === idx ? '−' : '+' }}</span>
              </button>
              <p v-if="activeFaq === idx">{{ item.a }}</p>
            </article>
          </div>
        </section>

        <section id="contact" class="contact reveal">
          <h2>Let's build the future together.</h2>
          <a href="mailto:hello@blueyard.com">hello@blueyard.com</a>
        </section>
      </main>
    </div>
  `,
}).mount('#app');
