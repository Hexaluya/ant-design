import {
  computed,
  createApp,
  onMounted,
  ref,
} from 'https://unpkg.com/vue@3/dist/vue.esm-browser.prod.js';

createApp({
  setup() {
    const loading = ref(true);
    const progress = ref(0);
    const menuOpen = ref(false);
    const scrolled = ref(false);
    const activeFilter = ref('all');

    const items = ref([
      {
        name: 'Castelion',
        desc: 'Partnered at pre-seed. Raised $100m Series A and $350m Series B.',
        type: 'core',
      },
      {
        name: 'Flashbots',
        desc: 'Partnered at Series A. Has since raised a $60m Series B.',
        type: 'core',
      },
      {
        name: 'Marvel Fusion',
        desc: 'Partnered at inception. Since raised $400m in funding.',
        type: 'core',
      },
      {
        name: 'Protocol Labs',
        desc: 'Partnered at seed with USV. Filecoin ecosystem.',
        type: 'core',
      },
      { name: 'Parloa', desc: 'AI service infrastructure.', type: 'prior' },
      { name: 'Stark', desc: 'Unmanned surveillance and strike systems.', type: 'prior' },
      { name: 'IonQ', desc: 'Quantum computing, IPO.', type: 'exit' },
      { name: 'Peak Games', desc: 'Acquired by Zynga.', type: 'exit' },
    ]);

    const filteredItems = computed(() => {
      if (activeFilter.value === 'all') return items.value;
      return items.value.filter((item) => item.type === activeFilter.value);
    });

    const onScroll = () => {
      scrolled.value = window.scrollY > 20;
      const offset = Math.min(window.scrollY * 0.18, 120);
      document.documentElement.style.setProperty('--hero-shift', `${offset}px`);
    };

    const revealElements = () => {
      document.querySelectorAll('.reveal').forEach((el) => {
        const top = el.getBoundingClientRect().top;
        if (top < window.innerHeight * 0.88) el.classList.add('visible');
      });
    };

    onMounted(() => {
      const timer = setInterval(() => {
        progress.value += Math.ceil(Math.random() * 18);
        if (progress.value >= 100) {
          progress.value = 100;
          loading.value = false;
          clearInterval(timer);
        }
      }, 120);

      window.addEventListener('scroll', onScroll, { passive: true });
      window.addEventListener('scroll', revealElements, { passive: true });
      revealElements();
    });

    const scrollToPortfolio = () => {
      document.querySelector('#portfolio')?.scrollIntoView({ behavior: 'smooth' });
    };

    return {
      loading,
      progress,
      menuOpen,
      scrolled,
      activeFilter,
      filteredItems,
      scrollToPortfolio,
    };
  },
  template: `
    <div>
      <div class="loader" :class="{ hide: !loading }">
        <div>
          <div class="loader-logo">BLUE<br>YARD</div>
          <div class="loader-progress">{{ String(progress).padStart(3, '0') }}%</div>
        </div>
      </div>

      <header class="topbar" :class="{ scrolled }">
        <div class="logo-sm">BLUEYARD</div>
        <button class="menu-btn" @click="menuOpen = !menuOpen">Menu</button>
      </header>

      <aside class="side-menu" :class="{ open: menuOpen }">
        <a href="#" @click.prevent="menuOpen=false">Back to home page</a>
        <a href="#portfolio" @click="menuOpen=false">Selected Portfolio Highlights</a>
        <a href="#thesis" @click="menuOpen=false">Computation & Intelligence</a>
      </aside>

      <section class="hero">
        <div class="hero-inner reveal">
          <div class="kicker">Will it be Utopia, or Oblivion?</div>
          <h1>N-of-1 visions for an era of Black Swans.</h1>
          <p>
            The world feels full of potential, yet completely off its axis. At BlueYard we invest in technologies
            that move us toward utopia, or hold the line against oblivion.
          </p>
          <button class="cta" @click="scrollToPortfolio">Read the manifesto</button>
        </div>
      </section>

      <section class="section" id="portfolio">
        <div class="section-inner reveal">
          <h2>Selected Portfolio Highlights</h2>
          <div class="filters">
            <button class="pill" :class="{active:activeFilter==='all'}" @click="activeFilter='all'">All</button>
            <button class="pill" :class="{active:activeFilter==='core'}" @click="activeFilter='core'">Core</button>
            <button class="pill" :class="{active:activeFilter==='prior'}" @click="activeFilter='prior'">Prior Work</button>
            <button class="pill" :class="{active:activeFilter==='exit'}" @click="activeFilter='exit'">Exit</button>
          </div>
          <div class="grid">
            <article class="card" v-for="item in filteredItems" :key="item.name">
              <div class="status">{{ item.type }}</div>
              <h3>{{ item.name }}</h3>
              <p>{{ item.desc }}</p>
              <a href="#">Visit Site</a>
            </article>
          </div>
        </div>
      </section>

      <section class="section" id="thesis">
        <div class="section-inner reveal">
          <h2>Computation & Intelligence</h2>
          <p>
            We invest in applied computation fueling technological breakthroughs enabling a safe, stable, and
            prosperous world to come — fabric-layer applications and functionality most people won’t ever see.
          </p>
        </div>
      </section>

      <footer class="footer">© BlueYard-inspired Vue3 reproduction demo.</footer>
    </div>
  `,
}).mount('#app');
