const { createApp, onMounted, onUnmounted, reactive, ref } = Vue;

createApp({
  setup() {
    const navItems = ['Approach', 'Portfolio', 'Team', 'Insights', 'Contact'];
    const cards = [
      { name: 'Orbital', desc: 'Distributed infra for programmable science.', tag: 'Deep Tech' },
      { name: 'Mosaic Bio', desc: 'AI-driven therapeutic design platform.', tag: 'Health' },
      { name: 'FieldStack', desc: 'Industrial workflow operating system.', tag: 'SaaS' },
      { name: 'Quanta Earth', desc: 'Climate intelligence for real assets.', tag: 'Climate' },
    ];
    const timeline = [
      { title: 'Thesis First', text: '围绕长期结构性机会定义投资主题。' },
      { title: 'Hands-on Support', text: '深度参与产品、招聘与全球化策略。' },
      { title: 'Enduring Partnership', text: '从种子轮到长期发展持续陪伴。' },
    ];

    const menuOpen = ref(false);
    const scrollY = ref(0);
    const mouse = reactive({ x: 0, y: 0 });
    const introRef = ref(null);
    const reveal = reactive({ intro: false });
    const visibleCards = ref([]);
    const cardObserver = ref(null);

    const heroStyle = ref({ transform: 'translate3d(0px, 0px, 0)' });

    const onScroll = () => {
      scrollY.value = window.scrollY;
      if (introRef.value) {
        const top = introRef.value.getBoundingClientRect().top;
        reveal.intro = top < window.innerHeight * 0.85;
      }
    };

    const onHeroMouseMove = (e) => {
      const rect = e.currentTarget.getBoundingClientRect();
      mouse.x = ((e.clientX - rect.left) / rect.width - 0.5) * 14;
      mouse.y = ((e.clientY - rect.top) / rect.height - 0.5) * 14;
      heroStyle.value = {
        transform: `scale(1.04) translate3d(${mouse.x}px, ${mouse.y}px, 0)`,
      };
    };

    const registerCard = (el, name) => {
      if (!el || !cardObserver.value) return;
      el.dataset.name = name;
      cardObserver.value.observe(el);
    };

    onMounted(() => {
      onScroll();
      window.addEventListener('scroll', onScroll, { passive: true });
      cardObserver.value = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              const name = entry.target.dataset.name;
              if (name && !visibleCards.value.includes(name)) {
                visibleCards.value.push(name);
              }
            }
          });
        },
        { threshold: 0.2 },
      );
    });

    onUnmounted(() => {
      window.removeEventListener('scroll', onScroll);
      cardObserver.value?.disconnect();
    });

    return {
      navItems,
      cards,
      timeline,
      menuOpen,
      scrollY,
      heroStyle,
      reveal,
      introRef,
      visibleCards,
      registerCard,
      onHeroMouseMove,
    };
  },
}).mount('#app');
