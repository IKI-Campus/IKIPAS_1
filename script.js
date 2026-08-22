/**
 * IKIPAS - Official JavaScript Engine
 * Language Engine, Book Modal, WhatsApp Ordering & Professional Fallbacks
 * "Le premier pas vers votre passion" | "الخطوة الأولى نحو شغفك"
 */

// Global Configuration
const WHATSAPP_MAIN_PHONE = "212700635666"; // Main IKIPAS orders phone: +212 700 635 666

// State Management
let currentLanguage = localStorage.getItem("ikipas_lang") || "ar";

// Comprehensive Books Database (AR, FR, EN)
const booksDatabase = {
  math: {
    id: "math",
    image: "images/mathematiques.jpg",
    tagAr: "الرياضيات",
    tagFr: "Mathématiques",
    tagEn: "Mathematics",
    titleAr: "الرياضيات: التحضير للبكالوريا",
    titleFr: "Mathématiques : Préparation au Bac",
    titleEn: "Mathematics : Baccalaureate Preparation",
    ar: {
      title: "الرياضيات: التحضير للبكالوريا",
      tag: "الرياضيات",
      edition: "إصدارات IKIPAS للتميز المدرسي",
      fullDescription: "كتاب عملي مصمم لمساعدة التلميذ على تنظيم مراجعة مادة الرياضيات، وفهم المفاهيم الأساسية، ثم الانتقال تدريجياً إلى التطبيق من خلال تمارين متنوعة. يهدف إلى بناء منهجية واضحة في التفكير والحل، ومساعدة التلميذ على الاستعداد بشكل أفضل لامتحانات البكالوريا.",
      whyTitle: "أهم مميزات الكتاب:",
      whyText: "تم إعداد هذا المرجع لتجاوز الصعوبات الشائعة في مادة الرياضيات وبناء تفكير منطقي منظم ومنهجية حل دقيقة لامتحانات البكالوريا.",
      featuresTitle: "المميزات الرئيسية:",
      features: [
        "تنظيم الدروس",
        "تمارين متدرجة",
        "منهجية الحل",
        "تطبيقات متنوعة",
        "التحضير للبكالوريا"
      ],
      targetTitle: "الفئة المستهدفة:",
      targetText: "تلاميذ سلك البكالوريا بجميع الشعب العلمية والتقنية الراغبين في التفوق في مادة الرياضيات.",
      btnText: "طلب الكتاب عبر WhatsApp"
    },
    fr: {
      title: "Mathématiques : Préparation au Bac",
      tag: "Mathématiques",
      edition: "Éditions IKIPAS Excellence",
      fullDescription: "Un guide pratique conçu pour aider l'élève à structurer ses révisions en mathématiques, comprendre les concepts fondamentaux et passer progressivement à l'application grâce à des exercices variés. Il vise à bâtir une méthodologie claire de réflexion et de résolution pour préparer au mieux les épreuves du Baccalauréat.",
      whyTitle: "Points forts de l'ouvrage :",
      whyText: "Conçu pour surmonter les difficultés récurrentes et transformer l'apprentissage théorique en réflexe d'analyse mathématique solide.",
      featuresTitle: "Caractéristiques clés :",
      features: [
        "Organisation des cours",
        "Exercices progressifs",
        "Méthodologie de résolution",
        "Applications variées",
        "Préparation au Baccalauréat"
      ],
      targetTitle: "Public cible :",
      targetText: "Élèves des filières scientifiques et techniques préparant le Baccalauréat.",
      btnText: "Commander via WhatsApp"
    },
    en: {
      title: "Mathematics : Baccalaureate Preparation",
      tag: "Mathematics",
      edition: "IKIPAS Excellence Editions",
      fullDescription: "A practical guide designed to help students organize their mathematics revision, understand core concepts, and transition smoothly into problem-solving through diverse exercises. It aims to build a clear problem-solving methodology and prepare students for the Baccalaureate examinations.",
      whyTitle: "Book Highlights:",
      whyText: "Created to help students build genuine mathematical reasoning confidence and exam problem-solving mastery.",
      featuresTitle: "Key Features:",
      features: [
        "Structured lessons",
        "Progressive exercises",
        "Problem-solving methodology",
        "Diverse practical applications",
        "Baccalaureate preparation"
      ],
      targetTitle: "Target Audience:",
      targetText: "High school students preparing for the Baccalaureate aiming for top honors in Mathematics.",
      btnText: "Order via WhatsApp"
    }
  },

  physics: {
    id: "physics",
    image: "images/physique-chimie.jpg",
    tagAr: "الفيزياء والكيمياء",
    tagFr: "Physique-Chimie",
    tagEn: "Physics & Chemistry",
    titleAr: "الفيزياء والكيمياء: التحضير للبكالوريا",
    titleFr: "Physique-Chimie : Préparation au Bac",
    titleEn: "Physics-Chemistry : Baccalaureate Preparation",
    ar: {
      title: "الفيزياء والكيمياء: التحضير للبكالوريا",
      tag: "الفيزياء والكيمياء",
      edition: "إصدارات IKIPAS للتميز المدرسي",
      fullDescription: "مرجع يساعد التلميذ على فهم المفاهيم والقوانين الأساسية في الفيزياء والكيمياء، مع التركيز على كيفية توظيفها في حل التمارين. الكتاب يجمع بين الفهم والتطبيق والتدرب على منهجية التحليل والحل استعداداً للبكالوريا.",
      whyTitle: "أهم مميزات الكتاب:",
      whyText: "يركز الكتاب على تمكين التلميذ من استيعاب القوانين الفيزيائية والتفاعلات الكيميائية وتطبيقها الدقيق في تحليل المنحنيات وحل المسائل.",
      featuresTitle: "المميزات الرئيسية:",
      features: [
        "فهم القوانين",
        "تطبيقات وتمارين",
        "منهجية التحليل",
        "التدريب على الحل",
        "التحضير للبكالوريا"
      ],
      targetTitle: "الفئة المستهدفة:",
      targetText: "تلاميذ شعبة العلوم التجريبية والرياضية والتقنية الراغبين في التفوق في مادة الفيزياء والكيمياء.",
      btnText: "طلب الكتاب عبر WhatsApp"
    },
    fr: {
      title: "Physique-Chimie : Préparation au Bac",
      tag: "Physique-Chimie",
      edition: "Éditions IKIPAS Excellence",
      fullDescription: "Un ouvrage de référence pour aider l'élève à comprendre les concepts et lois fondamentales en physique et en chimie, en mettant l'accent sur leur application directe dans les exercices. Il combine compréhension, pratique et méthodologie d'analyse pour réussir le Bac.",
      whyTitle: "Points forts de l'ouvrage :",
      whyText: "Un entraînement rigoureux sur la maîtrise des formules, l'exploitation des courbes et les protocoles expérimentaux.",
      featuresTitle: "Caractéristiques clés :",
      features: [
        "Compréhension des lois",
        "Applications et exercices",
        "Méthodologie d'analyse",
        "Entraînement à la résolution",
        "Préparation au Baccalauréat"
      ],
      targetTitle: "Public cible :",
      targetText: "Élèves des séries scientifiques préparant le Baccalauréat.",
      btnText: "Commander via WhatsApp"
    },
    en: {
      title: "Physics-Chemistry : Baccalaureate Preparation",
      tag: "Physics & Chemistry",
      edition: "IKIPAS Excellence Editions",
      fullDescription: "A specialized reference helping students understand core physical laws and chemical principles, focusing on practical application in solving exam problems. Combines concept mastery with analytical training for Baccalaureate readiness.",
      whyTitle: "Book Highlights:",
      whyText: "Empowers students to interpret experimental data and master structured physical-chemical problem solving.",
      featuresTitle: "Key Features:",
      features: [
        "Mastery of laws & formulas",
        "Applications & exercises",
        "Analytical methodology",
        "Problem-solving practice",
        "Baccalaureate preparation"
      ],
      targetTitle: "Target Audience:",
      targetText: "Scientific Baccalaureate students seeking excellence in Physics and Chemistry.",
      btnText: "Order via WhatsApp"
    }
  },

  svt: {
    id: "svt",
    image: "images/svt.jpg",
    tagAr: "علوم الحياة والأرض",
    tagFr: "SVT",
    tagEn: "Life & Earth Sciences",
    titleAr: "علوم الحياة والأرض: التحضير للبكالوريا",
    titleFr: "SVT : Préparation au Bac",
    titleEn: "Life and Earth Sciences : Bac Preparation",
    ar: {
      title: "علوم الحياة والأرض: التحضير للبكالوريا",
      tag: "علوم الحياة والأرض",
      edition: "إصدارات IKIPAS للتميز المدرسي",
      fullDescription: "كتاب يساعد التلميذ على تنظيم مراجعة مادة علوم الحياة والأرض، وفهم المفاهيم الأساسية وربط المعلومات بطريقة واضحة، مع التدريب على أسئلة وتمارين تساعد على تطوير مهارات الفهم والتحليل والاستعداد للبكالوريا.",
      whyTitle: "أهم مميزات الكتاب:",
      whyText: "يعالج الكتاب التحدي الأكبر لتلاميذ SVT وهو منهجية تحليل الوثائق العلمية وصياغة الاستنتاجات بأسلوب علمي دقيق.",
      featuresTitle: "المميزات الرئيسية:",
      features: [
        "تنظيم الدروس",
        "فهم المفاهيم",
        "تمارين وتطبيقات",
        "مهارات التحليل",
        "الاستعداد للبكالوريا"
      ],
      targetTitle: "الفئة المستهدفة:",
      targetText: "تلاميذ شعبة العلوم التجريبية بمسالكها المختلفة الراغبين في التفوق في مادة علوم الحياة والأرض.",
      btnText: "طلب الكتاب عبر WhatsApp"
    },
    fr: {
      title: "SVT : Préparation au Bac",
      tag: "SVT",
      edition: "Éditions IKIPAS Excellence",
      fullDescription: "Un manuel pour structurer la révision des SVT, assimiler les notions fondamentales et relier clairement les connaissances, avec des entraînements ciblés pour développer l'analyse de documents et réussir le Bac.",
      whyTitle: "Points forts de l'ouvrage :",
      whyText: "Guide pas à pas pour maîtriser l'exploitation des graphes, expériences et documents biologiques/géologiques.",
      featuresTitle: "Caractéristiques clés :",
      features: [
        "Organisation des cours",
        "Compréhension des notions",
        "Exercices et applications",
        "Compétences d'analyse",
        "Préparation au Baccalauréat"
      ],
      targetTitle: "Public cible :",
      targetText: "Élèves des filières scientifiques préparant le Baccalauréat.",
      btnText: "Commander via WhatsApp"
    },
    en: {
      title: "Life and Earth Sciences : Bac Preparation",
      tag: "Life & Earth Sciences",
      edition: "IKIPAS Excellence Editions",
      fullDescription: "A structured textbook helping students review Earth & Life Sciences, master fundamental concepts, and develop document interpretation and analytical deduction skills required for Baccalaureate success.",
      whyTitle: "Book Highlights:",
      whyText: "Focuses on document exploitation, scientific deduction, and structured exam response writing.",
      featuresTitle: "Key Features:",
      features: [
        "Structured lessons",
        "Core concept clarity",
        "Exercises & applications",
        "Analytical deduction skills",
        "Baccalaureate readiness"
      ],
      targetTitle: "Target Audience:",
      targetText: "Students preparing for the scientific Baccalaureate examinations.",
      btnText: "Order via WhatsApp"
    }
  }
};


/* ==========================================================================
   IMAGE FALLBACK HANDLER & EMBEDDED DATA RESILIENCE
   ========================================================================== */

function getImageFileName(src) {
  if (!src) return "";
  const clean = src.split("?")[0].split("#")[0];
  const parts = clean.split("/");
  return parts[parts.length - 1];
}

function handleImageError(imgElement) {
  if (!imgElement) return;

  const fileName = getImageFileName(imgElement.getAttribute("src"));
  const retryCount = parseInt(imgElement.dataset.retries || "0", 10);

  // Attempt 1: If images-data has the Base64 image, inject it directly
  if (window.IKIPAS_IMAGES && window.IKIPAS_IMAGES[fileName] && retryCount === 0) {
    imgElement.dataset.retries = "1";
    imgElement.src = window.IKIPAS_IMAGES[fileName];
    return;
  }

  // Attempt 2: Try alternative path (e.g. without images/ prefix or with images/ prefix)
  if (retryCount === 1) {
    imgElement.dataset.retries = "2";
    const curSrc = imgElement.getAttribute("src") || "";
    if (curSrc.startsWith("images/")) {
      imgElement.src = curSrc.replace("images/", "");
      return;
    } else if (!curSrc.startsWith("data:") && !curSrc.startsWith("http")) {
      imgElement.src = "images/" + fileName;
      return;
    }
  }

  // If already processed and failed, prevent infinite loops
  if (imgElement.dataset.failed) return;
  imgElement.dataset.failed = "true";

  const placeholderLabels = {
    ar: "إضافة صورة",
    fr: "Ajouter une photo",
    en: "Add a photo"
  };

  const placeholderText = placeholderLabels[currentLanguage] || placeholderLabels.ar;

  const placeholderDiv = document.createElement("div");
  placeholderDiv.className = "img-placeholder";
  placeholderDiv.innerHTML = `
    <div class="placeholder-icon-wrap">
      <svg class="placeholder-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
        <rect x="3" y="3" width="18" height="18" rx="2" ry="2"></rect>
        <circle cx="8.5" cy="8.5" r="1.5"></circle>
        <polyline points="21 15 16 10 5 21"></polyline>
      </svg>
    </div>
    <span class="placeholder-label" data-ar="إضافة صورة" data-fr="Ajouter une photo" data-en="Add a photo">${placeholderText}</span>
    <span class="placeholder-sub">IKIPAS</span>
  `;

  // Hide image and append placeholder
  if (imgElement.parentElement) {
    imgElement.style.display = "none";
    imgElement.parentElement.appendChild(placeholderDiv);
  }
}


/* ==========================================================================
   LANGUAGE SWITCHER ENGINE
   ========================================================================== */

function setLanguage(lang) {
  if (!["ar", "fr", "en"].includes(lang)) {
    lang = "ar";
  }

  currentLanguage = lang;
  localStorage.setItem("ikipas_lang", lang);

  // Set document attributes
  document.documentElement.lang = lang;
  document.documentElement.dir = lang === "ar" ? "rtl" : "ltr";

  // Update Header Language Buttons
  document.querySelectorAll(".lang-btn").forEach(btn => {
    btn.classList.remove("active");
    btn.setAttribute("aria-pressed", "false");
  });

  const activeBtn = document.getElementById(`btn-lang-${lang}`);
  if (activeBtn) {
    activeBtn.classList.add("active");
    activeBtn.setAttribute("aria-pressed", "true");
  }

  // Update Mobile Drawer Language Pills
  document.querySelectorAll(".mobile-lang-pill").forEach(pill => {
    pill.classList.remove("active");
  });
  const activeMobBtn = document.getElementById(`mob-btn-${lang}`);
  if (activeMobBtn) {
    activeMobBtn.classList.add("active");
  }

  // Update all text nodes with data-[lang]
  document.querySelectorAll(`[data-${lang}]`).forEach(el => {
    const text = el.getAttribute(`data-${lang}`);
    if (text) {
      el.textContent = text;
    }
  });

  // Update all input placeholders with data-placeholder-[lang]
  document.querySelectorAll(`[data-placeholder-${lang}]`).forEach(el => {
    const placeholder = el.getAttribute(`data-placeholder-${lang}`);
    if (placeholder) {
      el.placeholder = placeholder;
    }
  });

  // Update Select Options
  document.querySelectorAll("#bookType option").forEach(option => {
    const text = option.getAttribute(`data-${lang}`);
    if (text) {
      option.textContent = text;
    }
  });

  // Update any existing dynamic image placeholders text
  document.querySelectorAll(".placeholder-label").forEach(label => {
    const text = label.getAttribute(`data-${lang}`);
    if (text) {
      label.textContent = text;
    }
  });

  // Re-render open modal if active
  const modal = document.getElementById("bookModal");
  if (modal && !modal.classList.contains("hidden")) {
    const currentOpenBook = modal.getAttribute("data-current-book");
    if (currentOpenBook && booksDatabase[currentOpenBook]) {
      renderBookModalContent(currentOpenBook);
    }
  }
}


/* ==========================================================================
   BOOK MODAL COMPONENT WITH MULTILINGUAL TABS
   ========================================================================== */

let activeModalTab = "overview";

const bookTabsData = {
  math: {
    ar: {
      tabNames: { overview: "نظرة عامة ومميزات", syllabus: "فهرس الدروس", methodology: "المنهجية", delivery: "الشحن والضمان" },
      syllabusTitle: "فهرس المحاور والوحدات التعليمية:",
      syllabus: [
        "الوحدة 1: النهايات والاتصال والاشتقاق ودراسة الدوال العددية",
        "الوحدة 2: المتتاليات العددية وخاصيات التقارب",
        "الوحدة 3: الدوال اللوغاريتمية والأسية والدوال الأصلية",
        "الوحدة 4: الحساب التكاملي والمعادلات التفاضلية",
        "الوحدة 5: الأعداد العقدية والتحويلات الهندسية في المستوى",
        "الوحدة 6: الحسابيات في Z (شعبة العلوم الرياضية) والاحتمالات",
        "الوحدة 7: الهندسة الفضائية وحساب الجداء السلمي والمتجهي"
      ],
      methodologyTitle: "المنهجية والتحضير للامتحان الوطني:",
      methodology: [
        "كيفية تفكيك المسائل الرياضية المعقدة خطوة بخطوة وتجنب التسرع",
        "التقنيات النموذجية لصياغة البراهين الرياضية للحصول على النقطة الكاملة",
        "قائمة الأخطاء الشائعة التي يقع فيها المترشحون في الامتحان الوطني وكيفية تفاديها",
        "تدريبات على المسائل التركيبية التي تجمع بين الدوال والمتتاليات والتكامل"
      ],
      tipTitle: "💡 نصيحة المشرف البيداغوجي:",
      tipText: "الانتظام اليومي في حل التمارين المتدرجة يضاعف كفاءة استيعابك ويضمن لك الثقة الكاملة يوم الامتحان.",
      deliveryTitle: "معلومات التوصيل والضمان:",
      deliveryPoints: [
        { icon: "🚚", title: "توصيل سريع لجميع المدن المغربية 🇲🇦", desc: "يصلك الكتاب خلال 24 إلى 48 ساعة حتى باب بيتك أو أقرب نقطة أمانة." },
        { icon: "💵", title: "الدفع نقداً عند الاستلام (Paiement à la livraison)", desc: "لا تدفع أي مبلغ مسبقاً، الدفع يتم بعد معاينة طردك واستلامه بأمان." },
        { icon: "🎁", title: "مواكبة وتتبع مستمر", desc: "تتبع دائم لطلبك وتواصل مباشر عبر WhatsApp حتى الاستلام." }
      ],
      badge1: "مطابق للمنهاج 100%",
      badge2: "شحن 24-48 ساعة 🇲🇦",
      quickOrderBtn: "ملء استمارة الطلب السريع"
    },
    fr: {
      tabNames: { overview: "Aperçu & Atouts", syllabus: "Programme", methodology: "Méthodologie", delivery: "Livraison & Garantie" },
      syllabusTitle: "Sommaire et Modules du Programme :",
      syllabus: [
        "Module 1 : Limites, Continuité, Dérivabilité et Étude de Fonctions",
        "Module 2 : Suites Numériques et Critères de Convergence",
        "Module 3 : Fonctions Logarithmes, Exponentielles et Primitives",
        "Module 4 : Calcul Intégral et Équations Différentielles",
        "Module 5 : Nombres Complexes et Transformations du Plan",
        "Module 6 : Arithmétique dans Z (Filière SM) et Probabilités",
        "Module 7 : Géométrie dans l'Espace et Produit Scalaire/Vectoriel"
      ],
      methodologyTitle: "Méthodologie & Réussite à l'Examen National :",
      methodology: [
        "Comment décomposer pas à pas les problèmes mathématiques complexes",
        "Techniques types pour la rédaction des démonstrations et obtenir la note maximale",
        "Liste des erreurs fréquentes lors du Bac National et astuces pour les éviter",
        "Entraînements sur les problèmes de synthèse (Fonctions + Suites + Intégrales)"
      ],
      tipTitle: "💡 Conseil Pédagogique :",
      tipText: "La régularité quotidienne dans la résolution d'exercices progressifs consolide votre maîtrise et assure votre sérénité le jour de l'épreuve.",
      deliveryTitle: "Modalités de Livraison & Garantie :",
      deliveryPoints: [
        { icon: "🚚", title: "Livraison rapide partout au Maroc 🇲🇦", desc: "Réception en 24 à 48 heures à domicile ou en point relais sécurisé." },
        { icon: "💵", title: "Paiement à la livraison en espèces", desc: "Aucun paiement à l'avance. Vous payez après vérification de votre colis." },
        { icon: "🎁", title: "Suivi continu", desc: "Suivi permanent de votre commande via WhatsApp jusqu'à la réception." }
      ],
      badge1: "Conforme au Programme 100%",
      badge2: "Livraison 24-48h 🇲🇦",
      quickOrderBtn: "Remplir le formulaire de commande"
    },
    en: {
      tabNames: { overview: "Overview & Features", syllabus: "Syllabus", methodology: "Methodology", delivery: "Delivery & Guarantee" },
      syllabusTitle: "Curriculum Syllabus & Units:",
      syllabus: [
        "Unit 1: Limits, Continuity, Derivation and Function Study",
        "Unit 2: Numerical Sequences and Convergence Criteria",
        "Unit 3: Logarithmic, Exponential and Primitive Functions",
        "Unit 4: Integral Calculus and Differential Equations",
        "Unit 5: Complex Numbers and Geometric Transformations",
        "Unit 6: Arithmetic in Z (SM stream) and Probability Theory",
        "Unit 7: 3D Spatial Geometry and Vector Products"
      ],
      methodologyTitle: "Methodology & Baccalaureate Exam Strategy:",
      methodology: [
        "Step-by-step framework to solve complex mathematical problems",
        "Standard templates for rigorous mathematical proof writing",
        "Comprehensive guide of common exam pitfalls and how to avoid them",
        "Synthesis practice problem sets combining functions, sequences and integrals"
      ],
      tipTitle: "💡 Pedagogical Tip:",
      tipText: "Daily progressive problem-solving strengthens deep intuition and guarantees high confidence on exam day.",
      deliveryTitle: "Delivery & Guarantee Information:",
      deliveryPoints: [
        { icon: "🚚", title: "Fast delivery across Morocco 🇲🇦", desc: "Receive your package in 24 to 48 hours directly to your doorstep." },
        { icon: "💵", title: "Cash on Delivery", desc: "Zero upfront fees. Inspect your book before paying." },
        { icon: "🎁", title: "Dedicated Tracking", desc: "Direct WhatsApp support and tracking until delivery." }
      ],
      badge1: "100% Curriculum Aligned",
      badge2: "Delivery 24-48h 🇲🇦",
      quickOrderBtn: "Fill Quick Order Form"
    }
  },
  physics: {
    ar: {
      tabNames: { overview: "نظرة عامة ومميزات", syllabus: "فهرس الدروس", methodology: "المنهجية", delivery: "الشحن والضمان" },
      syllabusTitle: "فهرس المحاور والوحدات التعليمية:",
      syllabus: [
        "الجزء 1: الموجات الميكانيكية المتوالية، الحيود، وانتشار الضوء",
        "الجزء 2: التحولات النووية: التناقص الإشعاعي، النواة، الكتلة والطاقة",
        "الجزء 3: الكهرباء: ثنائي القطب RC، ثنائي القطب RL، والدارة RLC المتوالية",
        "الجزء 4: الميكانيك: قوانين نيوتن، السقوط الرأسي، الحركات المستوية، والأقمار الاصطناعية",
        "الجزء 5: الكيمياء: التحولات السريعة والبطيئة، التوازن الكيميائي، الأحماض والقواعد، والأعمدة"
      ],
      methodologyTitle: "المنهجية والتحضير للامتحان الوطني:",
      methodology: [
        "استغلال واستثمار المنحنيات التجريبية بدقة متناهية (Courbes & Graphes)",
        "ضبط الوحدات الدولية وتطبيق التحويلات دون الوقوع في أخطاء الحساب",
        "تقنيات الإجابة السريعة والدقيقة في أسئلة الكيمياء والتحولات الحمضية-القاعدية",
        "حلول نموذجية ومفصلة مستوحاة من شبكات التصحيح الرسمية للوزارة"
      ],
      tipTitle: "💡 نصيحة المشرف البيداغوجي:",
      tipText: "التحكم في الوحدات الفيزيائية وقراءة المنحنيات هما المفتاح الأساسي للحصول على أعلى الدرجات في الامتحان الوطني.",
      deliveryTitle: "معلومات التوصيل والضمان:",
      deliveryPoints: [
        { icon: "🚚", title: "توصيل سريع لجميع المدن المغربية 🇲🇦", desc: "يصلك الكتاب خلال 24 إلى 48 ساعة حتى باب بيتك أو أقرب نقطة أمانة." },
        { icon: "💵", title: "الدفع نقداً عند الاستلام (Paiement à la livraison)", desc: "لا تدفع أي مبلغ مسبقاً، الدفع يتم بعد معاينة طردك واستلامه بأمان." },
        { icon: "🎁", title: "مواكبة وتتبع مستمر", desc: "تتبع دائم لطلبك وتواصل مباشر عبر WhatsApp حتى الاستلام." }
      ],
      badge1: "مطابق للمنهاج 100%",
      badge2: "شحن 24-48 ساعة 🇲🇦",
      quickOrderBtn: "ملء استمارة الطلب السريع"
    },
    fr: {
      tabNames: { overview: "Aperçu & Atouts", syllabus: "Programme", methodology: "Méthodologie", delivery: "Livraison & Garantie" },
      syllabusTitle: "Sommaire et Modules du Programme :",
      syllabus: [
        "Partie 1 : Ondes Mécaniques Progressives, Diffraction et Propagation de la Lumière",
        "Partie 2 : Transformations Nucléaires : Décroissance, Noyau, Masse et Énergie",
        "Partie 3 : Électricité : Dipôle RC, Dipôle RL et Circuit RLC Série",
        "Partie 4 : Mécanique : Lois de Newton, Chute Verticale, Mouvements Plans et Satellites",
        "Partie 5 : Chimie : Transformations Rapides/Lentes, Équilibre Chimique, Acides-Bases et Piles"
      ],
      methodologyTitle: "Méthodologie & Réussite à l'Examen National :",
      methodology: [
        "Exploitation et analyse rigoureuse des courbes et graphes expérimentaux",
        "Maîtrise des unités internationales et conversions sans erreurs de calcul",
        "Techniques de réponse rapide pour la chimie et les réactions acide-base",
        "Corrigés types détaillés calqués sur les barèmes officiels du Ministère"
      ],
      tipTitle: "💡 Conseil Pédagogique :",
      tipText: "L'analyse minutieuse des graphiques expérimentaux et la rigueur des unités constituent les clés de la note maximale.",
      deliveryTitle: "Modalités de Livraison & Garantie :",
      deliveryPoints: [
        { icon: "🚚", title: "Livraison rapide partout au Maroc 🇲🇦", desc: "Réception en 24 à 48 heures à domicile ou en point relais sécurisé." },
        { icon: "💵", title: "Paiement à la livraison en espèces", desc: "Aucun paiement à l'avance. Vous payez après vérification de votre colis." },
        { icon: "🎁", title: "Suivi continu", desc: "Suivi permanent de votre commande via WhatsApp jusqu'à la réception." }
      ],
      badge1: "Conforme au Programme 100%",
      badge2: "Livraison 24-48h 🇲🇦",
      quickOrderBtn: "Remplir le formulaire de commande"
    },
    en: {
      tabNames: { overview: "Overview & Features", syllabus: "Syllabus", methodology: "Methodology", delivery: "Delivery & Guarantee" },
      syllabusTitle: "Curriculum Syllabus & Units:",
      syllabus: [
        "Part 1: Mechanical Progressive Waves, Diffraction and Light Propagation",
        "Part 2: Nuclear Transformations: Radioactive Decay, Mass and Energy",
        "Part 3: Electricity: RC Dipole, RL Dipole and Series RLC Circuits",
        "Part 4: Mechanics: Newton's Laws, Vertical Free Fall, Planar Motion & Satellites",
        "Part 5: Chemistry: Reaction Kinetics, Chemical Equilibrium, Acid-Base & Batteries"
      ],
      methodologyTitle: "Methodology & Baccalaureate Exam Strategy:",
      methodology: [
        "Precision analysis and interpretation of experimental graphs and curves",
        "Mastery of SI units and conversions avoiding standard calculation traps",
        "Rapid answer techniques for chemistry and titration equilibrium problems",
        "Detailed solutions aligned with official ministerial grading rubrics"
      ],
      tipTitle: "💡 Pedagogical Tip:",
      tipText: "Careful graph reading and systematic unit checking ensure top results in physical sciences.",
      deliveryTitle: "Delivery & Guarantee Information:",
      deliveryPoints: [
        { icon: "🚚", title: "Fast delivery across Morocco 🇲🇦", desc: "Receive your package in 24 to 48 hours directly to your doorstep." },
        { icon: "💵", title: "Cash on Delivery", desc: "Zero upfront fees. Inspect your book before paying." },
        { icon: "🎁", title: "Dedicated Tracking", desc: "Direct WhatsApp support and tracking until delivery." }
      ],
      badge1: "100% Curriculum Aligned",
      badge2: "Delivery 24-48h 🇲🇦",
      quickOrderBtn: "Fill Quick Order Form"
    }
  },
  svt: {
    ar: {
      tabNames: { overview: "نظرة عامة ومميزات", syllabus: "فهرس الدروس", methodology: "المنهجية", delivery: "الشحن والضمان" },
      syllabusTitle: "فهرس المحاور والوحدات التعليمية:",
      syllabus: [
        "الوحدة 1: استهلاك المادة العضوية وتدفق الطاقة (التنفس والتخمر وتقلص العضلة)",
        "الوحدة 2: طبيعة الخبر الوراثي، آلية تعبيره، والهندسة الوراثية",
        "الوحدة 3: نقل الخبر الوراثي عبر التوالد الجنسي والقوانين الإحصائية لمندل",
        "الوحدة 4: علم الوراثة البشرية ووراثة الساكنة (Génétique des populations)",
        "الوحدة 5: المناعة: الذاتي وغير الذاتي، الاستجابة المناعية، واضطرابات الجهاز المناعي",
        "الوحدة 6: الظواهر الجيولوجية المصاحبة لنشوء السلاسل الجبلية والتحول"
      ],
      methodologyTitle: "المنهجية والتحضير للامتحان الوطني:",
      methodology: [
        "المنهجية العلمية الصارمة لتحليل الوثائق والمعطيات البيولوجية (Analyse & Déduction)",
        "كيفية كتابة تركيب وصياغة علمية متكاملة لأسئلة الاسترداد المنظم للمعلومات",
        "طريقة التعامل مع التمارين الإحصائية والشجرات النسبية في الوراثة البشرية",
        "قاموس المصطلحات والمفاهيم العلمية الأساسية لتفادي ضياع النقط"
      ],
      tipTitle: "💡 نصيحة المشرف البيداغوجي:",
      tipText: "التركيز على الكلمات المفتاحية في الاستدلال العلمي والتحليل المنطقي هو سر التميز في مادة علوم الحياة والأرض.",
      deliveryTitle: "معلومات التوصيل والضمان:",
      deliveryPoints: [
        { icon: "🚚", title: "توصيل سريع لجميع المدن المغربية 🇲🇦", desc: "يصلك الكتاب خلال 24 إلى 48 ساعة حتى باب بيتك أو أقرب نقطة أمانة." },
        { icon: "💵", title: "الدفع نقداً عند الاستلام (Paiement à la livraison)", desc: "لا تدفع أي مبلغ مسبقاً، الدفع يتم بعد معاينة طردك واستلامه بأمان." },
        { icon: "🎁", title: "مواكبة وتتبع مستمر", desc: "تتبع دائم لطلبك وتواصل مباشر عبر WhatsApp حتى الاستلام." }
      ],
      badge1: "مطابق للمنهاج 100%",
      badge2: "شحن 24-48 ساعة 🇲🇦",
      quickOrderBtn: "ملء استمارة الطلب السريع"
    },
    fr: {
      tabNames: { overview: "Aperçu & Atouts", syllabus: "Programme", methodology: "Méthodologie", delivery: "Livraison & Garantie" },
      syllabusTitle: "Sommaire et Modules du Programme :",
      syllabus: [
        "Unité 1 : Consommation de la Matière Organique et Flux d'Énergie",
        "Unité 2 : Nature de l'Information Génétique et Génie Génétique",
        "Unité 3 : Transmission de l'Information Génétique par Reproduction Sexuée (Lois de Mendel)",
        "Unité 4 : Génétique Humaine et Génétique des Populations",
        "Unité 5 : Immunologie : Le Soi et le Non-Soi, Dysfonctionnements du Système Immunitaire",
        "Unité 6 : Phénomènes Géologiques Accompagnant la Formation des Chaînes de Montagnes"
      ],
      methodologyTitle: "Méthodologie & Réussite à l'Examen National :",
      methodology: [
        "Méthodologie rigoureuse d'analyse et déduction de documents scientifiques",
        "Technique de rédaction structurée pour la restitution organisée des connaissances",
        "Résolution guidée des arbres généalogiques et génétique des populations",
        "Glossaire des termes et notions clés pour sécuriser chaque point du barème"
      ],
      tipTitle: "💡 Conseil Pédagogique :",
      tipText: "L'emploi précis des mots-clés scientifiques dans l'analyse et la synthèse garantit d'excellents résultats.",
      deliveryTitle: "Modalités de Livraison & Garantie :",
      deliveryPoints: [
        { icon: "🚚", title: "Livraison rapide partout au Maroc 🇲🇦", desc: "Réception en 24 à 48 heures à domicile ou en point relais sécurisé." },
        { icon: "💵", title: "Paiement à la livraison en espèces", desc: "Aucun paiement à l'avance. Vous payez après vérification de votre colis." },
        { icon: "🎁", title: "Suivi continu", desc: "Suivi permanent de votre commande via WhatsApp jusqu'à la réception." }
      ],
      badge1: "Conforme au Programme 100%",
      badge2: "Livraison 24-48h 🇲🇦",
      quickOrderBtn: "Remplir le formulaire de commande"
    },
    en: {
      tabNames: { overview: "Overview & Features", syllabus: "Syllabus", methodology: "Methodology", delivery: "Delivery & Guarantee" },
      syllabusTitle: "Curriculum Syllabus & Units:",
      syllabus: [
        "Unit 1: Organic Matter Consumption and Energy Flux (Respiration & Fermentation)",
        "Unit 2: Nature of Genetic Information and Genetic Engineering",
        "Unit 3: Transmission of Genetic Information via Sexual Reproduction (Mendel's Laws)",
        "Unit 4: Human Genetics and Population Genetics",
        "Unit 5: Immunology: Self vs. Non-Self, Immune System Disorders",
        "Unit 6: Geological Phenomena Associated with Mountain Building and Metamorphism"
      ],
      methodologyTitle: "Methodology & Baccalaureate Exam Strategy:",
      methodology: [
        "Scientific document analysis and hypothesis deduction methodology",
        "Structured scientific essay writing for knowledge retrieval questions",
        "Mastering pedigree charts and statistical population genetics exercises",
        "Key scientific terminology dictionary ensuring maximum points retention"
      ],
      tipTitle: "💡 Pedagogical Tip:",
      tipText: "Precise biological keyword usage in deductions and synthesis guarantees top grades.",
      deliveryTitle: "Delivery & Guarantee Information:",
      deliveryPoints: [
        { icon: "🚚", title: "Fast delivery across Morocco 🇲🇦", desc: "Receive your package in 24 to 48 hours directly to your doorstep." },
        { icon: "💵", title: "Cash on Delivery", desc: "Zero upfront fees. Inspect your book before paying." },
        { icon: "🎁", title: "Dedicated Tracking", desc: "Direct WhatsApp support and tracking until delivery." }
      ],
      badge1: "100% Curriculum Aligned",
      badge2: "Delivery 24-48h 🇲🇦",
      quickOrderBtn: "Fill Quick Order Form"
    }
  }
};

function openBookModal(bookKey, initialTab = "overview") {
  const book = booksDatabase[bookKey];
  if (!book) return;

  activeModalTab = initialTab;
  const modal = document.getElementById("bookModal");
  modal.setAttribute("data-current-book", bookKey);
  
  renderBookModalContent(bookKey);

  modal.classList.remove("hidden");
  document.body.style.overflow = "hidden"; // Prevent page scroll when modal is open
}

function switchModalTab(tabKey) {
  activeModalTab = tabKey;
  const modal = document.getElementById("bookModal");
  if (modal) {
    const currentOpenBook = modal.getAttribute("data-current-book") || "math";
    renderBookModalContent(currentOpenBook);
  }
}

function renderBookModalContent(bookKey) {
  const book = booksDatabase[bookKey];
  if (!book) return;

  const data = book[currentLanguage] || book.ar;
  const bookTabs = bookTabsData[bookKey] || bookTabsData.math;
  const extraData = bookTabs[currentLanguage] || bookTabs.ar;
  const contentContainer = document.getElementById("modalContent");

  const checkIconSvg = `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><polyline points="20 6 9 17 4 12"></polyline></svg>`;
  const waIconSvg = `<svg class="icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"></path></svg>`;

  let tabContentHtml = "";

  if (activeModalTab === "overview") {
    tabContentHtml = `
      <p class="modal-desc">${data.fullDescription}</p>
      <h3 class="modal-section-title">${data.featuresTitle}</h3>
      <ul class="modal-features-list">
        ${data.features.map(f => `<li>${checkIconSvg} <span>${f}</span></li>`).join("")}
      </ul>
      <div class="modal-target-box">
        <strong>${data.targetTitle}</strong>
        <p>${data.targetText}</p>
      </div>
    `;
  } else if (activeModalTab === "syllabus") {
    tabContentHtml = `
      <h3 class="modal-section-title">${extraData.syllabusTitle}</h3>
      <ul class="modal-syllabus-list">
        ${extraData.syllabus.map((item, idx) => `
          <li>
            <span class="syllabus-num">${idx + 1}</span>
            <span>${item}</span>
          </li>
        `).join("")}
      </ul>
    `;
  } else if (activeModalTab === "methodology") {
    tabContentHtml = `
      <h3 class="modal-section-title">${extraData.methodologyTitle}</h3>
      <ul class="modal-features-list modal-methodology-list">
        ${extraData.methodology.map(m => `
          <li>
            <span class="method-star">✦</span>
            <span>${m}</span>
          </li>
        `).join("")}
      </ul>
      <div class="modal-tip-banner">
        <strong>${extraData.tipTitle}</strong>
        <p>${extraData.tipText}</p>
      </div>
    `;
  } else if (activeModalTab === "delivery") {
    tabContentHtml = `
      <h3 class="modal-section-title">${extraData.deliveryTitle}</h3>
      <div class="modal-delivery-card">
        ${extraData.deliveryPoints.map(p => `
          <div class="del-row">
            <span class="del-icon">${p.icon}</span>
            <div>
              <strong>${p.title}</strong>
              <p>${p.desc}</p>
            </div>
          </div>
        `).join("")}
      </div>
    `;
  }

  contentContainer.innerHTML = `
    <div class="modal-sheet-pull-bar"></div>
    <div class="modal-grid">
      <div class="modal-cover-column">
        <div class="modal-cover-wrap">
          <img src="${book.image}" alt="${data.title}" class="modal-book-cover" onerror="handleImageError(this)">
        </div>
        <div class="modal-cover-badges">
          <span class="m-badge">${extraData.badge1}</span>
          <span class="m-badge m-badge-green">${extraData.badge2}</span>
        </div>
      </div>

      <div class="modal-book-info">
        <div class="modal-header-meta">
          <span class="modal-book-tag">${data.tag}</span>
          <span class="book-edition-badge">${data.edition}</span>
        </div>
        <h2 id="modalBookTitle" class="modal-title">${data.title}</h2>

        <!-- Modal Navigation Tabs -->
        <div class="modal-nav-tabs">
          <button type="button" class="modal-tab-btn ${activeModalTab === 'overview' ? 'active' : ''}" onclick="switchModalTab('overview')">
            ${extraData.tabNames.overview}
          </button>
          <button type="button" class="modal-tab-btn ${activeModalTab === 'syllabus' ? 'active' : ''}" onclick="switchModalTab('syllabus')">
            ${extraData.tabNames.syllabus}
          </button>
          <button type="button" class="modal-tab-btn ${activeModalTab === 'methodology' ? 'active' : ''}" onclick="switchModalTab('methodology')">
            ${extraData.tabNames.methodology}
          </button>
          <button type="button" class="modal-tab-btn ${activeModalTab === 'delivery' ? 'active' : ''}" onclick="switchModalTab('delivery')">
            ${extraData.tabNames.delivery}
          </button>
        </div>

        <!-- Dynamic Tab Body -->
        <div class="modal-tab-body">
          ${tabContentHtml}
        </div>

        <div class="modal-actions">
          <button type="button" class="btn btn-whatsapp w-full" onclick="directOrderBook('${bookKey}')">
            ${waIconSvg}
            <span>${data.btnText}</span>
          </button>
          <button type="button" class="btn btn-secondary w-full" onclick="closeBookModal(); scrollAndSelectBook('${bookKey}')">
            <span>${extraData.quickOrderBtn}</span>
          </button>
        </div>
      </div>
    </div>
  `;
}

function closeBookModal() {
  const modal = document.getElementById("bookModal");
  if (modal) {
    modal.classList.add("hidden");
    modal.removeAttribute("data-current-book");
  }
  document.body.style.overflow = ""; // Restore scrolling
}

// Close Modal and Mobile Drawer with Keyboard ESC key
document.addEventListener("keydown", (e) => {
  if (e.key === "Escape") {
    const modal = document.getElementById("bookModal");
    if (modal && !modal.classList.contains("hidden")) {
      closeBookModal();
    }
    const mobileDrawer = document.getElementById("mobileDrawer");
    if (mobileDrawer && mobileDrawer.classList.contains("open")) {
      closeMobileMenu();
    }
  }
});


/* ==========================================================================
   SCROLL AND BOOK SELECTION
   ========================================================================== */

function scrollAndSelectBook(bookTarget) {
  const contactSection = document.getElementById("contact");
  if (contactSection) {
    // Offset scroll by header height for mobile
    const navHeight = window.innerWidth <= 768 ? 64 : 80;
    const topPos = contactSection.getBoundingClientRect().top + window.pageYOffset - navHeight;
    window.scrollTo({
      top: Math.max(0, topPos),
      behavior: "smooth"
    });
  }

  let bookValue = "باقة الكتب الثلاثة (Maths + PC + SVT)";

  if (bookTarget === "math") {
    bookValue = "الرياضيات: التحضير للبكالوريا";
  } else if (bookTarget === "physics") {
    bookValue = "الفيزياء والكيمياء: التحضير للبكالوريا";
  } else if (bookTarget === "svt") {
    bookValue = "علوم الحياة والأرض: التحضير للبكالوريا";
  }

  // Highlight corresponding chip
  const chip = document.querySelector(`.book-chip-card[data-book-val="${bookValue}"]`);
  if (chip) {
    selectBookChip(chip, bookValue);
  }

  // Set focus on fullname input after scroll completes
  setTimeout(() => {
    const nameInput = document.getElementById("fullname");
    if (nameInput && window.innerWidth > 768) {
      nameInput.focus();
    }
  }, 400);
}


/* ==========================================================================
   INTERACTIVE ORDER PACK SELECTOR
   ========================================================================== */

function selectBookChip(element, bookValue) {
  document.querySelectorAll(".book-chip-card").forEach(c => c.classList.remove("active"));
  if (element) {
    element.classList.add("active");
  }

  const select = document.getElementById("bookType");
  if (select) {
    select.value = bookValue;
  }
}

function syncSelectToChips() {
  const select = document.getElementById("bookType");
  if (!select) return;

  const val = select.value;

  document.querySelectorAll(".book-chip-card").forEach(c => {
    if (c.getAttribute("data-book-val") === val) {
      c.classList.add("active");
    } else {
      c.classList.remove("active");
    }
  });
}


/* ==========================================================================
   DIRECT WHATSAPP BOOK ORDER TRIGGER
   ========================================================================== */

function directOrderBook(bookKey) {
  const book = booksDatabase[bookKey];
  const bookTitle = book ? (book[currentLanguage]?.title || book.titleAr) : "كتاب من إصدارات IKIPAS";

  const orderMessages = {
    ar: `السلام عليكم ورحمة الله وبركاته 👋\n\nأرغب في طلب كتاب من منصة IKIPAS:\n\n📚 الكتاب المطلوب: ${bookTitle}\n\nالمرجو تزويدي بالثمن وطريقة التوصيل إلى مدينتي.\n\nشكراً لكم.\nIKIPAS - الخطوة الأولى نحو شغفك`,
    fr: `Bonjour 👋\n\nJe souhaite commander un livre auprès de la plateforme IKIPAS :\n\n📚 Livre : ${bookTitle}\n\nMerci de m'indiquer le prix et les modalités de livraison.\n\nCordialement.\nIKIPAS - Le premier pas vers votre passion`,
    en: `Hello 👋\n\nI would like to order a book from IKIPAS:\n\n📚 Book: ${bookTitle}\n\nPlease share the price and delivery options to my city.\n\nThank you.\nIKIPAS - The first step towards your passion`
  };

  const messageText = orderMessages[currentLanguage] || orderMessages.ar;
  const whatsappUrl = `https://wa.me/${WHATSAPP_MAIN_PHONE}?text=${encodeURIComponent(messageText)}`;

  window.open(whatsappUrl, "_blank", "noopener,noreferrer");
}


/* ==========================================================================
   TEAM MEMBER DIRECT WHATSAPP CHATS
   ========================================================================== */

function chatWithTeam(memberId) {
  const teamConfig = {
    samir: {
      phone: "212661862506",
      nameAr: "أستاذ سمير",
      messages: {
        ar: "السلام عليكم أستاذ سمير، أود استشارتك بخصوص التوجيه المدرسي/الجامعي عبر منصة IKIPAS.",
        fr: "Bonjour Pr. Samir, je souhaite bénéficier d'une consultation d'orientation via la plateforme IKIPAS.",
        en: "Hello Professor Samir, I would like to inquire about academic guidance via IKIPAS."
      }
    },
    mehdi: {
      phone: "212700635666",
      nameAr: "المهدي",
      messages: {
        ar: "السلام عليكم أخي المهدي، أتواصل معك عبر منصة IKIPAS بخصوص الخدمات والكتب التعليمية.",
        fr: "Bonjour El Mehdi, je vous contacte via la plateforme IKIPAS concernant les livres et services.",
        en: "Hello Mehdi, I'm contacting you via IKIPAS regarding educational resources and books."
      }
    },
    saad: {
      phone: "212780451374",
      nameAr: "سعد",
      messages: {
        ar: "السلام عليكم أخي سعد، أتواصل معك عبر منصة IKIPAS للاستفسار والمواكبة.",
        fr: "Bonjour Saad, je vous contacte via la plateforme IKIPAS pour une demande d'accompagnement.",
        en: "Hello Saad, I'm contacting you via IKIPAS for support and information."
      }
    }
  };

  const member = teamConfig[memberId];
  if (!member) return;

  const msg = member.messages[currentLanguage] || member.messages.ar;
  const url = `https://wa.me/${member.phone}?text=${encodeURIComponent(msg)}`;
  window.open(url, "_blank", "noopener,noreferrer");
}


/* ==========================================================================
   CONTACT & ORDER FORM TO WHATSAPP
   ========================================================================== */

function handleFormSubmit(event) {
  event.preventDefault();

  const fullnameInput = document.getElementById("fullname");
  const cityInput = document.getElementById("city");
  const phoneInput = document.getElementById("phoneNumber");
  const bookSelect = document.getElementById("bookType");
  const quantityInput = document.getElementById("quantity");
  const messageInput = document.getElementById("message");
  const errorBanner = document.getElementById("formErrorBanner");
  const errorText = document.getElementById("formErrorText");

  // Reset errors
  [fullnameInput, cityInput, phoneInput, bookSelect].forEach(el => {
    if (el) el.classList.remove("input-error");
  });

  const fullname = fullnameInput ? fullnameInput.value.trim() : "";
  const city = cityInput ? cityInput.value.trim() : "";
  const phoneNumber = phoneInput ? phoneInput.value.trim() : "";
  const bookType = bookSelect ? bookSelect.value : "";
  const quantity = quantityInput ? quantityInput.value || "1" : "1";
  const userMessage = messageInput ? messageInput.value.trim() : "";

  let hasError = false;

  if (!fullname) {
    if (fullnameInput) fullnameInput.classList.add("input-error");
    hasError = true;
  }
  if (!city) {
    if (cityInput) cityInput.classList.add("input-error");
    hasError = true;
  }
  if (!phoneNumber) {
    if (phoneInput) phoneInput.classList.add("input-error");
    hasError = true;
  }
  if (!bookType) {
    if (bookSelect) bookSelect.classList.add("input-error");
    hasError = true;
  }

  if (hasError) {
    if (errorBanner) {
      errorBanner.classList.remove("hidden");
    }
    return;
  }

  if (errorBanner) {
    errorBanner.classList.add("hidden");
  }

  // Structured Message for WhatsApp matching the exact template:
  // 🔔 طلب جديد من IKIPAS
  // 👤 الاسم:
  // 📍 المدينة:
  // 📱 رقم الهاتف:
  // 📚 نوع الكتاب:
  // 🔢 الكمية:
  // 📝 الرسالة:
  const whatsappMessage = `🔔 طلب جديد من IKIPAS

👤 الاسم: ${fullname}
📍 المدينة: ${city}
📱 رقم الهاتف: ${phoneNumber}
📚 نوع الكتاب: ${bookType}
🔢 الكمية: ${quantity}
📝 الرسالة: ${userMessage || "لا توجد رسالة إضافية"}`;

  const whatsappUrl = `https://wa.me/${WHATSAPP_MAIN_PHONE}?text=${encodeURIComponent(whatsappMessage)}`;

  // Display Success Message Screen
  const formElement = document.getElementById("orderForm");
  const successElement = document.getElementById("successMessage");

  if (formElement && successElement) {
    formElement.classList.add("hidden");
    successElement.classList.remove("hidden");
  }

  // Open WhatsApp in new tab / window safely
  try {
    const waLink = document.createElement("a");
    waLink.href = whatsappUrl;
    waLink.target = "_blank";
    waLink.rel = "noopener noreferrer";
    document.body.appendChild(waLink);
    waLink.click();
    document.body.removeChild(waLink);
  } catch (e) {
    window.open(whatsappUrl, "_blank", "noopener,noreferrer");
  }
}

function resetOrderForm() {
  const formElement = document.getElementById("orderForm");
  const successElement = document.getElementById("successMessage");
  const errorBanner = document.getElementById("formErrorBanner");

  if (errorBanner) {
    errorBanner.classList.add("hidden");
  }

  if (formElement && successElement) {
    formElement.reset();
    const qty = document.getElementById("quantity");
    if (qty) qty.value = 1;
    [document.getElementById("fullname"), document.getElementById("city"), document.getElementById("phoneNumber"), document.getElementById("bookType")].forEach(el => {
      if (el) el.classList.remove("input-error");
    });
    successElement.classList.add("hidden");
    formElement.classList.remove("hidden");
  }
}


/* ==========================================================================
   QUANTITY STEPPER CONTROLLER
   ========================================================================== */

function changeQuantity(delta) {
  const qtyInput = document.getElementById("quantity");
  if (!qtyInput) return;

  let currentVal = parseInt(qtyInput.value, 10);
  if (isNaN(currentVal)) currentVal = 1;

  let newVal = currentVal + delta;
  if (newVal < 1) newVal = 1;
  if (newVal > 100) newVal = 100;

  qtyInput.value = newVal;
}


/* ==========================================================================
   BOOK SUBJECT FILTERING ENGINE
   ========================================================================== */

function filterBooks(category) {
  const filterTabs = document.querySelectorAll(".filter-tab");
  const bookCards = document.querySelectorAll(".book-card");

  filterTabs.forEach(tab => {
    if (tab.getAttribute("data-filter") === category) {
      tab.classList.add("active");
      tab.setAttribute("aria-selected", "true");
    } else {
      tab.classList.remove("active");
      tab.setAttribute("aria-selected", "false");
    }
  });

  bookCards.forEach(card => {
    const cardCategory = card.getAttribute("data-category");
    if (category === "all" || cardCategory === category) {
      card.style.display = "block";
      requestAnimationFrame(() => {
        card.classList.remove("fade-out");
      });
    } else {
      card.classList.add("fade-out");
      setTimeout(() => {
        if (card.classList.contains("fade-out")) {
          card.style.display = "none";
        }
      }, 250);
    }
  });
}


/* ==========================================================================
   FAQ ACCORDION TOGGLE
   ========================================================================== */

function toggleFaq(button) {
  const currentItem = button.closest(".faq-item");
  if (!currentItem) return;

  const isAlreadyActive = currentItem.classList.contains("active");
  const allItems = document.querySelectorAll(".faq-item");

  // Close all items
  allItems.forEach(item => {
    item.classList.remove("active");
    const btn = item.querySelector(".faq-question");
    if (btn) btn.setAttribute("aria-expanded", "false");
  });

  // If it was not active before, activate it
  if (!isAlreadyActive) {
    currentItem.classList.add("active");
    button.setAttribute("aria-expanded", "true");
  }
}


/* ==========================================================================
   MOBILE MENU DRAWER & BACKDROP
   ========================================================================== */

const mobileMenuToggle = document.getElementById("mobileMenuToggle");
const mobileDrawer = document.getElementById("mobileDrawer");
const mobileDrawerBackdrop = document.getElementById("mobileDrawerBackdrop");

if (mobileMenuToggle && mobileDrawer) {
  mobileMenuToggle.addEventListener("click", (e) => {
    e.stopPropagation();
    const isOpen = mobileDrawer.classList.contains("open");
    if (isOpen) {
      closeMobileMenu();
    } else {
      openMobileMenu();
    }
  });
}

function openMobileMenu() {
  if (mobileDrawer && mobileMenuToggle) {
    mobileDrawer.classList.add("open");
    mobileMenuToggle.classList.add("active");
    mobileMenuToggle.setAttribute("aria-expanded", "true");
    if (mobileDrawerBackdrop) {
      mobileDrawerBackdrop.classList.add("active");
    }
    document.body.style.overflow = "hidden"; // Prevent page scrolling behind drawer
  }
}

function closeMobileMenu() {
  if (mobileDrawer && mobileMenuToggle) {
    mobileDrawer.classList.remove("open");
    mobileMenuToggle.classList.remove("active");
    mobileMenuToggle.setAttribute("aria-expanded", "false");
    if (mobileDrawerBackdrop) {
      mobileDrawerBackdrop.classList.remove("active");
    }
    const modal = document.getElementById("bookModal");
    if (!modal || modal.classList.contains("hidden")) {
      document.body.style.overflow = ""; // Restore page scrolling
    }
  }
}


/* ==========================================================================
   ACTIVE NAVIGATION SCROLL SPY & AUTO-HIGHLIGHTING
   ========================================================================== */

window.addEventListener("scroll", () => {
  const sections = document.querySelectorAll("section[id]");
  const scrollPosition = window.pageYOffset + 140;

  sections.forEach(section => {
    const sectionHeight = section.offsetHeight;
    const sectionTop = section.offsetTop;
    const sectionId = section.getAttribute("id");

    if (scrollPosition >= sectionTop && scrollPosition < sectionTop + sectionHeight) {
      // Desktop Nav Links
      document.querySelectorAll(".nav-link").forEach(link => {
        link.classList.remove("active");
        if (link.getAttribute("href") === `#${sectionId}`) {
          link.classList.add("active");
        }
      });

      // Mobile Drawer Nav Links
      document.querySelectorAll(".mobile-nav-link").forEach(link => {
        link.classList.remove("active");
        if (link.getAttribute("href") === `#${sectionId}`) {
          link.classList.add("active");
        }
      });
    }
  });
});


/* ==========================================================================
   GLOBAL EXPORTS FOR HTML EVENT HANDLERS
   ========================================================================== */

window.setLanguage = setLanguage;
window.changeLang = setLanguage; // Compatibility alias
window.openBookModal = openBookModal;
window.closeBookModal = closeBookModal;
window.switchModalTab = switchModalTab;
window.directOrderBook = directOrderBook;
window.chatWithTeam = chatWithTeam;
window.handleFormSubmit = handleFormSubmit;
window.resetOrderForm = resetOrderForm;
window.closeMobileMenu = closeMobileMenu;
window.openMobileMenu = openMobileMenu;
window.changeQuantity = changeQuantity;
window.handleImageError = handleImageError;
window.filterBooks = filterBooks;
window.toggleFaq = toggleFaq;
window.scrollAndSelectBook = scrollAndSelectBook;
window.selectBookChip = selectBookChip;
window.syncSelectToChips = syncSelectToChips;


/* ==========================================================================
   INITIALIZATION ON DOM LOAD
   ========================================================================== */

document.addEventListener("DOMContentLoaded", () => {
  // Apply stored language (defaults to Arabic)
  setLanguage(currentLanguage);

  // Check all images for load error fallbacks and auto-heal
  document.querySelectorAll("img").forEach(img => {
    img.addEventListener("error", () => handleImageError(img));
    
    // Immediate check if broken or empty
    if (img.complete && img.naturalWidth === 0) {
      handleImageError(img);
    }
  });

  console.log("IKIPAS Platform initialized successfully 🚀");
});
