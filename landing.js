(() => {
  const io = new IntersectionObserver(es => es.forEach(e => {
    if (e.isIntersecting) { e.target.classList.add("visible"); io.unobserve(e.target); }
  }), {threshold:.12});
  document.querySelectorAll(".reveal").forEach(e => io.observe(e));
  document.querySelectorAll('a[href^="#"]').forEach(a => a.addEventListener("click", e => {
    const t = document.querySelector(a.getAttribute("href"));
    if (t) { e.preventDefault(); t.scrollIntoView({behavior:"smooth"}); }
  }));

  const T = {
    en: {
      navContact:"Contact",navAbout:"About",navServices:"Services",navWork:"Work",navProcess:"Process",startProject:"Start a project ↗",
      eyebrow:"DIGITAL MARKETING · CREATIVE · GROWTH",heroTitle:"BUILT<br>FOR <em>GROWTH.</em>",
      heroLead:"We build brands that move people — and businesses forward.",heroContact:"Let's talk ↗",emailLabel:"EMAIL",emailCta:"Email us",instagramLabel:"INSTAGRAM",instagramCta:"Follow us",heroWork:"View our work ↗",scroll:"SCROLL TO EXPLORE",
      aboutLabel:"01 / THE MB MEDIA STANDARD",aboutTitle:"WE DON'T JUST<br>MAKE BRANDS<br><em>LOOK GOOD.</em>",aboutBig:"We make them matter.",
      aboutText:"MB Media is a digital marketing and creative agency focused on turning brand presence into a consistent, strategic growth system.",
      principle1:"BUSINESS FIRST",principle2:"HUMAN CREATIVE",principle3:"BUILT FOR GROWTH",
      servicesLabel:"02 / WHAT WE DO",servicesTitle:"ONE BRAND.<br><em>ONE SYSTEM.</em>",servicesText:"Strategy, content, creative and digital touchpoints working together around the business objective.",
      service1:"SOCIAL MEDIA",service1d:"Management & content systems",service2:"CREATIVE DESIGN",service2d:"Posts, stories, campaigns & key visuals",service3:"CONTENT",service3d:"Concepts, copy & visual direction",
      service4:"PAID ADS",service4d:"Meta advertising & campaign management",service5:"BRANDING",service5d:"Identity, positioning & visual systems",service6:"WEB & LANDING PAGES",service6d:"Digital touchpoints built to convert",
      workLabel:"03 / SELECTED WORK",workTitle:"WORK THAT<br><em>SPEAKS.</em>",workText:"Selected pages from the final 14-page MB Media portfolio.",
      moreWork:"Explore more work ↓",fullPortfolio:"View full 14-page portfolio ↗",portfolioLabel:"04 / MORE WORK",portfolioTitle:"SELECTED<br><em>PORTFOLIO.</em>",
      portfolioText:"Fourteen pages. One visual system. Open any page to inspect the work at full size.",openPdf:"Open the full PDF portfolio ↗",
      processLabel:"05 / FROM BRIEF TO GROWTH",processTitle:"NOT JUST<br>POSTS.<br>A COMPLETE<br><em>BRAND SYSTEM.</em>",
      processText:"Every asset has a job: attract attention, build trust, explain value or drive action.",
      step1:"DISCOVERY",step1d:"Business · audience · offer",step2:"STRATEGY",step2d:"Positioning · content pillars",step3:"CREATION",step3d:"Design · copy · video",step4:"DISTRIBUTION",step4d:"Organic + paid campaigns",step5:"OPTIMIZATION",step5d:"Review · learn · improve",
      contactLabel:"06 / LET'S TALK",contactTitle:"HAVE A BRAND<br>WORTH <em>BUILDING?</em>",contactText:"Tell us what you're building. Let's talk about the next move.",
      whatsapp:"Chat on WhatsApp ↗",email:"Email us ↗",instagram:"Instagram ↗"
    },
    ar: {
      navContact:"تواصل معنا",navAbout:"من نحن",navServices:"خدماتنا",navWork:"أعمالنا",navProcess:"آلية العمل",startProject:"ابدأ مشروعك ↗",
      eyebrow:"تسويق رقمي · إبداع · نمو",heroTitle:"نبني<br><em>للنمو.</em>",
      heroLead:"نبني علامات تجارية تحرك الناس — وتدفع الأعمال إلى الأمام.",heroContact:"تحدث معنا ↗",emailLabel:"الإيميل",emailCta:"راسلنا",instagramLabel:"إنستجرام",instagramCta:"تابعنا",heroWork:"شاهد أعمالنا ↗",scroll:"مرر للاستكشاف",
      aboutLabel:"01 / معيار MB MEDIA",aboutTitle:"نحن لا نجعل<br>العلامات التجارية<br><em>تبدو جيدة فقط.</em>",aboutBig:"نجعلها مؤثرة.",
      aboutText:"MB Media وكالة للتسويق الرقمي والإبداع، نركز على تحويل حضور العلامة التجارية إلى منظومة نمو متكاملة واستراتيجية.",
      principle1:"الأعمال أولًا",principle2:"إبداع إنساني",principle3:"مصمم للنمو",
      servicesLabel:"02 / ماذا نقدم",servicesTitle:"علامة واحدة.<br><em>منظومة واحدة.</em>",servicesText:"استراتيجية ومحتوى وإبداع وحلول رقمية تعمل معًا حول هدف واضح للبيزنس.",
      service1:"إدارة السوشيال ميديا",service1d:"إدارة وحلول محتوى",service2:"التصميم الإبداعي",service2d:"بوستات وقصص وحملات وهوية بصرية",service3:"صناعة المحتوى",service3d:"أفكار وكتابة وتوجيه بصري",
      service4:"الإعلانات الممولة",service4d:"إعلانات Meta وإدارة الحملات",service5:"الهوية التجارية",service5d:"هوية وتموضع ونظام بصري",service6:"المواقع وصفحات الهبوط",service6d:"تجارب رقمية مصممة للتحويل",
      workLabel:"03 / أعمال مختارة",workTitle:"أعمالنا<br><em>تتحدث.</em>",workText:"نماذج مختارة من بورتفوليو MB Media المكون من 14 صفحة.",
      moreWork:"شاهد المزيد من الأعمال ↓",fullPortfolio:"شاهد البورتفوليو كاملًا ↗",portfolioLabel:"04 / المزيد من الأعمال",portfolioTitle:"بورتفوليو<br><em>مختار.</em>",
      portfolioText:"14 صفحة. نظام بصري واحد. افتح أي صفحة لمشاهدة العمل بالحجم الكامل.",openPdf:"افتح ملف البورتفوليو الكامل ↗",
      processLabel:"05 / من الفكرة إلى النمو",processTitle:"مش مجرد<br>بوستات.<br>دي منظومة<br><em>متكاملة.</em>",
      processText:"كل قطعة محتوى لها هدف: جذب الانتباه، بناء الثقة، توضيح القيمة أو دفع العميل لاتخاذ خطوة.",
      step1:"الاكتشاف",step1d:"البيزنس · الجمهور · العرض",step2:"الاستراتيجية",step2d:"التموضع · محاور المحتوى",step3:"التنفيذ",step3d:"تصميم · كتابة · فيديو",step4:"التوزيع",step4d:"محتوى عضوي + حملات ممولة",step5:"التحسين",step5d:"مراجعة · تعلم · تطوير",
      contactLabel:"06 / تواصل معنا",contactTitle:"عندك براند<br><em>يستاهل يكبر؟</em>",contactText:"احكيلنا بتبني إيه، وخلينا نتكلم عن الخطوة الجاية.",
      whatsapp:"تواصل عبر واتساب ↗",email:"راسلنا بالإيميل ↗",instagram:"إنستجرام ↗"
    }
  };

  const toggle = document.querySelector(".lang-toggle");
  const apply = lang => {
    const d = T[lang];
    document.documentElement.lang = lang === "ar" ? "ar" : "en";
    document.documentElement.dir = lang === "ar" ? "rtl" : "ltr";
    document.body.dir = document.documentElement.dir;
    document.querySelectorAll("[data-i18n]").forEach(el => {
      const key = el.dataset.i18n;
      if (d[key] !== undefined) el.textContent = d[key];
    });
    document.querySelectorAll("[data-i18n-html]").forEach(el => {
      const key = el.dataset.i18nHtml;
      if (d[key] !== undefined) el.innerHTML = d[key];
    });
    if (toggle) {
      toggle.querySelectorAll("span").forEach(s => s.classList.remove("lang-active"));
      const active = [...toggle.querySelectorAll("span")].find(s => s.textContent.trim() === (lang === "ar" ? "AR" : "EN"));
      if (active) active.classList.add("lang-active");
      toggle.setAttribute("aria-label", lang === "ar" ? "Switch to English" : "التبديل إلى العربية");
    }
    localStorage.setItem("mbmedia-lang", lang);
  };

  const saved = localStorage.getItem("mbmedia-lang");
  apply(saved === "ar" ? "ar" : "en");
  toggle?.addEventListener("click", () => {
    const next = document.documentElement.lang === "ar" ? "en" : "ar";
    apply(next);
  });
})();