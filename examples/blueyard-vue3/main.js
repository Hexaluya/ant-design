const { createApp, ref, computed, onMounted, onBeforeUnmount } = Vue;

createApp({
  setup() {
    const sections = [
      { id: 'thesis', label: 'Thesis' },
      { id: 'portfolio', label: 'Portfolio' },
      { id: 'platform', label: 'Platform' },
      { id: 'team', label: 'Team' },
      { id: 'contact', label: 'Contact' },
    ];

    const thesis = [
      '我们投资那些看似不可能、但终将重塑现实的想法。',
      '从基础科学、AI 到生命工程，我们长期陪伴创始人。',
      '耐心资本、深度协作、全球网络，是我们的核心方法论。',
    ];

    const companies = [
      { name: 'Aether', tag: 'AI Infrastructure', stage: 'Series B' },
      { name: 'Molecule OS', tag: 'Bio Platforms', stage: 'Series A' },
      { name: 'Orbit Labs', tag: 'Climate Systems', stage: 'Seed' },
      { name: 'Quant Nova', tag: 'Fintech Core', stage: 'Series C' },
      { name: 'Human Loop', tag: 'Neural Interfaces', stage: 'Pre-Seed' },
      { name: 'Atlas Compute', tag: 'Compute Native', stage: 'Series A' },
    ];

    const team = [
      { name: 'Mina Keller', role: 'General Partner' },
      { name: 'David Schorn', role: 'Partner, Science' },
      { name: 'Chen Yao', role: 'Partner, Product' },
      { name: 'Lena Hofmann', role: 'Platform Lead' },
    ];

    const stats = [
      { value: '90+', label: 'Active investments' },
      { value: '14', label: 'Countries represented' },
      { value: '12y', label: 'Average founder relationship' },
    ];

    const pointer = ref({ x: 0, y: 0 });
    const heroTransform = computed(() => {
      const tx = (pointer.value.x - window.innerWidth / 2) * 0.015;
      const ty = (pointer.value.y - window.innerHeight / 2) * 0.015;
      return `translate3d(${tx}px, ${ty}px, 0)`;
    });

    const activeSection = ref('');

    const scrollTo = (id) => {
      const node = document.getElementById(id);
      if (node) {
        node.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    };

    let observer;

    const handleMouseMove = (event) => {
      pointer.value = { x: event.clientX, y: event.clientY };
    };

    onMounted(() => {
      window.addEventListener('mousemove', handleMouseMove);
      observer = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              activeSection.value = entry.target.id;
              entry.target.classList.add('is-visible');
            }
          });
        },
        { threshold: 0.35 },
      );

      document.querySelectorAll('[data-observe]').forEach((el) => observer.observe(el));
    });

    onBeforeUnmount(() => {
      window.removeEventListener('mousemove', handleMouseMove);
      if (observer) {
        observer.disconnect();
      }
    });

    return {
      sections,
      thesis,
      companies,
      team,
      stats,
      activeSection,
      heroTransform,
      scrollTo,
    };
  },
  template: `
    <div class="page">
      <header class="topbar">
        <button class="brand" @click="scrollTo('top')">BLUEYARD</button>
        <nav>
          <button
            v-for="item in sections"
            :key="item.id"
            :class="['nav-link', { active: activeSection === item.id }]"
            @click="scrollTo(item.id)"
          >
            {{ item.label }}
          </button>
        </nav>
      </header>

      <section id="top" class="hero" data-observe>
        <div class="hero-glow" :style="{ transform: heroTransform }"></div>
        <p class="eyebrow">Berlin / Global</p>
        <h1>Backing founders who design the future.</h1>
        <p class="hero-copy">
          以 Blueyard 视觉语言为灵感的 Vue3 动态首页复刻：黑底、冷色光晕、巨幕排版与滚动叙事。
        </p>
        <div class="hero-actions">
          <button class="btn btn-primary" @click="scrollTo('portfolio')">Explore portfolio</button>
          <button class="btn" @click="scrollTo('contact')">Pitch us</button>
        </div>
      </section>

      <section id="thesis" class="section" data-observe>
        <h2>Investment Thesis</h2>
        <ul class="thesis-list">
          <li v-for="line in thesis" :key="line">{{ line }}</li>
        </ul>
        <div class="stat-grid">
          <article v-for="item in stats" :key="item.label" class="stat-card">
            <strong>{{ item.value }}</strong>
            <span>{{ item.label }}</span>
          </article>
        </div>
      </section>

      <section id="portfolio" class="section" data-observe>
        <h2>Portfolio</h2>
        <div class="card-grid">
          <article v-for="company in companies" :key="company.name" class="company-card">
            <h3>{{ company.name }}</h3>
            <p>{{ company.tag }}</p>
            <span>{{ company.stage }}</span>
          </article>
        </div>
      </section>

      <section id="platform" class="section section-platform" data-observe>
        <h2>Platform</h2>
        <p>
          我们提供人才网络、研究支持、PR 与 go-to-market 协作。通过系统化平台支持，帮助创始团队从 0 到 1，再从 1 到 N。
        </p>
      </section>

      <section id="team" class="section" data-observe>
        <h2>Team</h2>
        <div class="team-grid">
          <article class="team-card" v-for="person in team" :key="person.name">
            <div class="avatar">{{ person.name.split(' ').map(s => s[0]).join('') }}</div>
            <h3>{{ person.name }}</h3>
            <p>{{ person.role }}</p>
          </article>
        </div>
      </section>

      <section id="contact" class="section section-contact" data-observe>
        <h2>Start a conversation</h2>
        <p>hello@blueyard-vue-demo.com</p>
        <a href="#top" @click.prevent="scrollTo('top')">Back to top ↑</a>
      </section>
    </div>
  `,
}).mount('#app');
