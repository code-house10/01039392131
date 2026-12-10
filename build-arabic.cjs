// Builds site/ on the Transwide RTL template: index.html + one article per area. Run: node build-arabic.cjs
const fs = require('fs');
const path = require('path');
const OUT = path.join(__dirname, 'site');
const out = f => path.join(OUT, f);

const P1 = '01039392131', P2 = '01005366727';
const base = 'https://ik.imagekit.io/mkek1asn5/images/adway/';

// Images grouped by what they show.
const G = {
  lift: ['gallery-06', 'gallery-02', 'gallery-03', 'gallery-04', 'gallery-05', 'gallery-07', 'gallery-08', 'gallery-10', 'lift-1', 'lift-2'],
  truck: ['gallery-13', 'gallery-14', 'gallery-15', 'gallery-17'],
  crew: ['gallery-20', 'gallery-21', 'gallery-22', 'gallery-23', 'gallery-19'],
  pack: ['packing', 'first-89594', 'gallery-24', 'gallery-25', 'gallery-26', 'gallery-27', 'gallery-28', 'gallery-29', 'gallery-30', 'gallery-31', 'gallery-34', 'gallery-35', 'gallery-36', 'gallery-37', 'gallery-38'],
  build: ['wardrobe-install', 'egypt-install', 'gallery-39'],
  office: ['gallery-18', 'gallery-32'],
};
const pick = (list, i) => list[i % list.length];

// [name, slug, intro, local paragraph, places, tip]
const areas = [
  ['مدينتي', 'madinaty',
    'مدينتي من أكبر المدن السكنية على طريق السويس، وتجمع بين العمارات في المجموعات السكنية والفيلات والتاون هاوس. هذا التنوع يجعل كل نقلة فيها مختلفة عن غيرها.',
    'الدخول إلى مدينتي يتم عبر البوابات وفق تعليمات جهاز المدينة، لذلك ننسق معك تصريح دخول سيارة النقل وموعده قبل يوم النقل. في العمارات نعتمد على المصعد مع حماية جدرانه وأرضيته، وفي الفيلات نحدد مكان وقوف السيارة بما لا يعطل حركة الجيران.',
    ['المجموعات السكنية B1 حتى B15', 'منطقة الفيلات', 'التاون هاوس والتوين هاوس', 'الأقرب للنادي والمول'],
    'جهّز رقم المجموعة والعمارة ورقم الشقة، واسأل إدارة المبنى عن مواعيد استخدام المصعد قبل النقلة.'],
  ['الشروق', 'shorouk',
    'مدينة الشروق تمتد على طريق مصر الإسماعيلية الصحراوي وتضم أحياء سكنية متعددة وكمبوندات وفيلات ومناطق إسكان متنوعة، ولهذا يختلف تجهيز النقلة حسب نوع السكن وطبيعة المدخل.',
    'في عمارات الأحياء بدون مصعد نعتمد على عمالة مدربة على السلالم، أو نستخدم الونش للقطع الكبيرة إذا سمحت الواجهة. وفي الكمبوندات ننسق مع الأمن على دخول السيارة. ومسافات الشروق الواسعة تجعل اختيار حجم السيارة المناسب مهمًّا لتقليل عدد الرحلات.',
    ['الأحياء الأولى حتى الحادي عشر', 'الشروق 2', 'منطقة الفيلات', 'الكمبوندات على طريق السويس'],
    'حدد رقم الحي والمجاورة ووجود مصعد من عدمه، فهذه التفاصيل تحدد عدد العمال ونوع المعدات.'],
  ['العبور', 'obour',
    'مدينة العبور تجمع بين الأحياء السكنية والفيلات والمنطقة الصناعية، ويتنقل إليها ومنها كثير من الأسر وأصحاب الأعمال، لذلك نقدم فيها نقل المنازل ونقل المكاتب والمخازن.',
    'نحدد مع العميل مسار الاستلام والتسليم من البداية، سواء كانت النقلة داخل العبور أو إلى القاهرة ومدن أخرى. وفي الفيلات نجهز ونش الرفع للقطع الضخمة، وفي المكاتب نرقّم الكراتين ونغلف الأجهزة حتى يعود العمل سريعًا في المكان الجديد.',
    ['الأحياء السكنية', 'منطقة الفيلات', 'المنطقة الصناعية', 'العبور الجديدة'],
    'إذا كانت النقلة مكتبًا أو مخزنًا، جهز قائمة بالأجهزة والملفات حتى نحدد عدد الكراتين ومواد التغليف.'],
  ['الرحاب', 'rehab',
    'مدينة الرحاب كمبوند متكامل في القاهرة الجديدة مقسم إلى مراحل ومجموعات، وله نظام واضح لدخول سيارات النقل وخروج الأثاث.',
    'خروج العفش من الرحاب يحتاج غالبًا إلى إذن من إدارة المدينة، لذا ننبهك لاستخراجه قبل الموعد، ونلتزم بمواعيد العمل المسموح بها داخل المدينة. ونحرص على حماية مداخل العمارات والمصاعد وترك المكان نظيفًا بعد التحميل.',
    ['المراحل من الأولى إلى العاشرة', 'المجموعات السكنية', 'منطقة الفيلات', 'محيط السوق التجاري'],
    'اسأل إدارة الرحاب عن إذن خروج الأثاث قبل النقل بيومين على الأقل.'],
  ['التجمع', 'tagamoa',
    'التجمع الخامس من أكثر مناطق القاهرة الجديدة طلبًا للسكن، ويضم الفيلات والكمبوندات والعمارات في البنفسج والنرجس واللوتس وغيرها، مع مسافات واسعة بين المناطق.',
    'في الكمبوندات ننسق مسبقًا مع الأمن على دخول السيارة والعمالة. وفي الفيلات والدوبلكس نستخدم ونش الرفع لإنزال الكنب والدواليب الكبيرة من الشرفات بدلًا من السلالم الضيقة. كما نوفر الفك والتركيب للمطابخ والدواليب وغرف النوم.',
    ['البنفسج والنرجس واللوتس', 'الياسمين والأندلس', 'كمبوندات شارع التسعين', 'بيت الوطن والقرنفل'],
    'قِس الشرفة أو النافذة التي سيمر منها الأثاث بالونش، وأخبرنا بالأدوار في الاستلام والتسليم.'],
  ['الشيخ زايد', 'sheikh-zayed',
    'الشيخ زايد غرب القاهرة تتميز بالكمبوندات والفيلات والأحياء الهادئة، وكثير من النقلات فيها تكون بين زايد وأكتوبر أو من وسط القاهرة إليها.',
    'نتعامل مع تصاريح الكمبوندات ونرتب دخول السيارة في الموعد المحدد. ولأن أغلب الفيلات فيها قطع كبيرة وأثاث ثقيل، نجهز ونش الرفع وفريق الفك والتركيب، ونغلف القطع الخشبية والرخامية بطبقات حماية مناسبة.',
    ['الأحياء السكنية', 'كمبوندات بيفرلي هيلز وما حولها', 'الحي السادس عشر', 'زايد الجديدة'],
    'إذا كنت تنقل من زايد إلى مكان بعيد، فاختيار موعد مبكر يساعد على تجنب زحام الطرق.'],
  ['أكتوبر', 'october',
    'مدينة السادس من أكتوبر مدينة كبيرة تضم أحياء سكنية متعددة ومناطق جامعية وصناعية وكمبوندات، ولذلك تختلف تفاصيل النقل من حي لآخر.',
    'نخدم نقل الشقق والفيلات والمكاتب وسكن الطلبة. في الأحياء القديمة بعض العمارات بدون مصعد، فنستخدم الونش أو عمالة السلالم حسب المكان. وفي النقل بين أكتوبر والقاهرة نحدد حجم السيارة بحيث تنتهي النقلة في رحلة واحدة كلما أمكن.',
    ['الأحياء من الأول إلى الثاني عشر', 'الحصري ومحيطه', 'حدائق أكتوبر', 'المنطقة الصناعية'],
    'اكتب لنا رقم الحي والمجاورة والدور، وأي قطع تحتاج فكًّا مثل الدواليب والسراير.'],
  ['الزمالك', 'zamalek',
    'الزمالك حي عريق على النيل بعمارات قديمة ذات طابع خاص وشوارع هادئة لكنها ضيقة أحيانًا، وكثير من بيوتها فيها أثاث كلاسيكي وتحف تحتاج عناية خاصة.',
    'المصاعد القديمة الضيقة في بعض العمارات تجعل ونش الرفع حلًّا عمليًّا للقطع الكبيرة. ونهتم بتغليف الأثاث الكلاسيكي والمرايا والنجف والتحف كلٌّ بالخامة المناسبة، ونحدد مكان وقوف السيارة بما يناسب حركة الشارع.',
    ['شارع 26 يوليو', 'شارع البرازيل', 'محيط شارع حسن صبري', 'كورنيش الزمالك'],
    'أخبرنا مسبقًا بالقطع الأثرية أو الثمينة حتى نجهز لها كراتين وتغليفًا خاصًّا.'],
  ['المهندسين', 'mohandessin',
    'المهندسين من أكثر أحياء الجيزة حيوية، بعماراتها المرتفعة وشوارعها التجارية مثل جامعة الدول العربية وشهاب ولبنان، وفيها كثير من الشقق والمكاتب والعيادات.',
    'زحام المهندسين يجعل اختيار وقت النقلة ومكان وقوف السيارة جزءًا أساسيًّا من الخطة. ننقل الشقق والمكاتب والعيادات، ونستخدم الونش للأدوار العالية عندما تكون المصاعد صغيرة، مع حماية المداخل والممرات المشتركة.',
    ['شارع جامعة الدول العربية', 'شارع شهاب', 'شارع لبنان', 'ميدان سفنكس'],
    'النقل في الصباح الباكر أو يوم الجمعة يقلل وقت الانتظار في الشوارع الرئيسية.'],
  ['الدقي', 'dokki',
    'الدقي حي مركزي في الجيزة قريب من وسط البلد والجامعة، ويجمع بين العمارات القديمة والحديثة والمكاتب والسفارات.',
    'نرتب النقلة حسب طبيعة العمارة؛ ففي العمارات القديمة ذات السلالم الواسعة تكفي عمالة مدربة، وفي الأدوار العالية نستخدم الونش. ونحرص على إنهاء التحميل بسرعة في الشوارع الرئيسية مثل التحرير والمساحة.',
    ['شارع التحرير', 'ميدان المساحة', 'شارع مصدق', 'محيط شارع نوال'],
    'حدد لنا إن كان الشارع يسمح بوقوف سيارة كبيرة أمام العمارة، أو نحتاج سيارة أصغر.'],
  ['المعادي', 'maadi',
    'المعادي حي هادئ بشوارعه المشجرة وفيلاته وعماراته المتنوعة، من المعادي القديمة ودجلة إلى زهراء المعادي والمعادي الجديدة.',
    'الفيلات والدوبلكس في المعادي تحتاج غالبًا ونش رفع وفريق فك وتركيب، بينما تحتاج العمارات الحديثة في الزهراء تنسيقًا لاستخدام المصعد. ونهتم بتغليف الأثاث الخشبي والأجهزة الكهربائية وحماية الأرضيات أثناء الحمل.',
    ['دجلة والسرايات', 'زهراء المعادي', 'المعادي الجديدة', 'كورنيش المعادي'],
    'حدد ما إذا كانت النقلة في المعادي القديمة أو الزهراء، فطبيعة المباني تختلف كثيرًا.'],
  ['مدينة نصر', 'nasr-city',
    'مدينة نصر من أكبر أحياء القاهرة وأكثرها كثافة، بعماراتها المرتفعة وشوارعها الرئيسية مثل عباس العقاد ومكرم عبيد والطيران.',
    'كثرة العمارات المرتفعة تعني أن الونش والمصعد عاملان أساسيان في النقلة. ننسق مع حارس العقار على استخدام المصعد، ونفك الأثاث الكبير الذي لا يدخل المصعد أو ننزله بالونش، مع ترقيم القطع لسهولة التركيب.',
    ['عباس العقاد ومكرم عبيد', 'الحي السابع والحي العاشر', 'شارع الطيران', 'المنطقة الثامنة'],
    'أخبرنا بمقاس المصعد والدور، ورقم الحي والمنطقة لتحديد خطة الرفع المناسبة.'],
];

// ---------- Shared layout (Transwide template markup, RTL) ----------
const BRAND = 'العربي لنقل العفش';
const LOGO = base + 'logo.webp';
const src = f => `${base}${f}.webp`;
const btn = (text, href, cls = '') => `<a href="${href}" class="transwide-btn${cls ? ' ' + cls : ''}"><span class="transwide-btn__text transwide-btn__text--1">${text}</span><span class="transwide-btn__text transwide-btn__text--2">${text}</span></a>`;
const secTitle = (tag, title, center = false) => `<div class="sec-title${center ? ' sec-title--center' : ''} wow fadeInUp" data-wow-duration="1500ms"><div class="sec-title__top"><h6 class="sec-title__tagline">${tag}</h6><img src="assets/images/shapes/sec-title-shape-1-2.png" alt="" class="sec-title__shape"></div><h3 class="sec-title__title">${title}</h3></div>`;
const faqHtml = list => `<div class="moving-faq">${list.map(([q, a]) => `<details><summary>${q}</summary><p>${a}</p></details>`).join('')}</div>`;

const head = (title, description) => `<!DOCTYPE html>
<html lang="ar" dir="rtl">
<head>
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width, initial-scale=1.0">
<title>${title}</title>
<meta name="description" content="${description}">
<link rel="icon" type="image/webp" href="${LOGO}">
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link href="https://fonts.googleapis.com/css2?family=Cairo:wght@400;600;700;800&display=swap" rel="stylesheet">
<link rel="stylesheet" href="assets/vendors/bootstrap/css/bootstrap.min.css">
<link rel="stylesheet" href="assets/vendors/animate/animate.min.css">
<link rel="stylesheet" href="assets/vendors/fontawesome/css/all.min.css">
<link rel="stylesheet" href="assets/vendors/transwide-icons/style.css">
<link rel="stylesheet" href="assets/vendors/jarallax/jarallax.css">
<link rel="stylesheet" href="assets/vendors/jquery-magnific-popup/jquery.magnific-popup.css">
<link rel="stylesheet" href="assets/vendors/owl-carousel/css/owl.carousel.min.css">
<link rel="stylesheet" href="assets/vendors/owl-carousel/css/owl.theme.default.min.css">
<link rel="stylesheet" href="assets/css/transwide-rtl.css">
<link rel="stylesheet" href="assets/css/transwide-custom-rtl.css">
<link rel="stylesheet" href="assets/css/color.css">
<link rel="stylesheet" href="assets/css/moving-ar.css">
</head>
<body class="custom-cursor">
<div class="custom-cursor__cursor"></div><div class="custom-cursor__cursor-two"></div>
<div class="preloader"><img class="preloader__image" width="90" src="${LOGO}" alt="${BRAND}"></div>
<div class="page-wrapper">`;

const areaMenu = areas.map(([n, s]) => `<li><a href="${s}.html">نقل عفش ${n}</a></li>`).join('');
const header = `
<header class="main-header main-header--two sticky-header sticky-header--normal">
<div class="main-header__container container"><div class="main-header__inner">
<div class="main-header__left">
<div class="main-header__logo"><a href="index.html"><img src="${LOGO}" alt="${BRAND}" width="150"></a></div>
<a href="index.html" class="header-brand"><strong>${BRAND}</strong><small>نقل • تغليف • فك وتركيب • ونش</small></a>
<nav class="main-header__nav main-menu"><ul class="main-menu__list">
<li><a href="index.html">الرئيسية</a></li>
<li><a href="index.html#about">من نحن</a></li>
<li><a href="index.html#services">خدماتنا</a></li>
<li><a href="index.html#gallery">أعمالنا</a></li>
<li class="dropdown"><a href="index.html#areas">مناطق الخدمة</a><ul>${areaMenu}</ul></li>
<li><a href="#contact">اتصل بنا</a></li>
</ul></nav>
</div>
<div class="main-header__right">
<div class="mobile-nav__btn mobile-nav__toggler"><span></span><span></span><span></span></div>
<div class="main-header__call"><span class="main-header__call__icon"><i class="icon-phone"></i></span><div class="main-header__call__content"><p class="main-header__call__title">اتصل في أي وقت</p><h4 class="main-header__call__number"><a href="tel:${P1}"><bdi>${P1}</bdi></a></h4></div></div>
<div class="main-header__button">${btn('احجز نقلتك', `tel:${P2}`, 'main-header__btn')}</div>
</div>
</div></div>
</header>
<div class="topbar topbar--two"><div class="container"><div class="topbar__inner">
<ul class="topbar__info list-unstyled">
<li><span class="topbar__info__icon"><i class="icon-location"></i></span><span>نخدم القاهرة والجيزة والمدن الجديدة</span></li>
<li><span class="topbar__info__icon"><i class="icon-phone"></i></span><a href="tel:${P2}"><bdi>${P2}</bdi></a></li>
</ul>
<ul class="topbar__date list-unstyled"><li><span class="topbar__date__icon"><i class="icon-delivery-truck"></i></span><span>نقل • تغليف • فك وتركيب • ونش رفع</span></li></ul>
</div></div></div>`;

const MAP_Q = encodeURIComponent('ميدان الجيش، القاهرة');
const footer = `
<section class="moving-map section-space"><div class="container">
${secTitle('موقعنا', 'تجدنا في منطقة ميدان الجيش بالقاهرة', true)}
<div class="moving-map__frame">
<iframe src="https://maps.google.com/maps?q=${MAP_Q}&z=16&hl=ar&output=embed" title="موقع ${BRAND} - ميدان الجيش" loading="lazy" referrerpolicy="no-referrer-when-downgrade" allowfullscreen></iframe>
<div class="map-pin" aria-hidden="true"><div class="map-pin__card"><img src="${LOGO}" alt=""><strong>${BRAND}</strong><small>ميدان الجيش - القاهرة</small></div><span class="map-pin__point"></span><span class="map-pin__pulse"></span></div>
</div>
<div class="moving-map__actions">${btn('افتح الموقع في خرائط جوجل', `https://www.google.com/maps/search/?api=1&query=${MAP_Q}`)}${btn(`اتصل <bdi>${P1}</bdi>`, `tel:${P1}`, 'transwide-btn--black')}</div>
</div></section>
<section class="cta-one"><div class="container"><div class="cta-one__inner"><div class="row gutter-y-30 align-items-center">
<div class="col-lg-7"><div class="sec-title wow fadeInUp" data-wow-duration="1500ms"><div class="sec-title__top"><h6 class="sec-title__tagline">جاهز للنقلة؟</h6><img src="assets/images/shapes/sec-title-shape-1-5.png" alt="" class="sec-title__shape"></div><h3 class="sec-title__title">اتصل بنا الآن ونرتب معك كل تفاصيل نقل العفش</h3></div></div>
<div class="col-lg-5 wow fadeInUp" data-wow-duration="1500ms" data-wow-delay="100ms"><div class="cta-one__button">${btn(`اتصل <bdi>${P1}</bdi>`, `tel:${P1}`)}</div></div>
</div><img src="assets/images/resources/cta-1-1.png" alt="" class="cta-one__image"><img src="assets/images/shapes/cta-shape-1-1.png" alt="" class="cta-one__shape"></div></div></section>
<footer id="contact" class="main-footer main-footer--two section-space-top">
<div class="main-footer__bg" style="background-image: url(assets/images/shapes/footer-bg-shape-2-1.png);"></div>
<div class="main-footer__top"><div class="container"><div class="row gutter-y-40">
<div class="col-xl-4 col-lg-6 col-md-12"><div class="footer-widget footer-widget--about">
<div class="footer-widget__logo"><a href="index.html"><img src="${LOGO}" alt="${BRAND}" width="190"></a></div>
<p class="footer-widget__about-text">${BRAND}: خدمات نقل الأثاث والتغليف والفك والتركيب وونش الرفع في القاهرة والجيزة، بعمالة مدربة وسيارات مغلقة.</p>
</div></div>
<div class="col-xl-2 col-lg-3 col-md-4 col-sm-6"><div class="footer-widget footer-widget--links"><h2 class="footer-widget__title">روابط</h2><ul class="list-unstyled footer-widget__links">
<li><a href="index.html">الرئيسية</a></li><li><a href="index.html#about">من نحن</a></li><li><a href="index.html#services">خدماتنا</a></li><li><a href="index.html#gallery">أعمالنا</a></li><li><a href="index.html#faq">أسئلة شائعة</a></li></ul></div></div>
<div class="col-xl-3 col-lg-3 col-md-4 col-sm-6"><div class="footer-widget footer-widget--links"><h2 class="footer-widget__title">مناطق الخدمة</h2><ul class="list-unstyled footer-widget__links footer-areas">${areaMenu}</ul></div></div>
<div class="col-xl-3 col-lg-4 col-md-4"><div class="footer-widget footer-widget--contact"><h2 class="footer-widget__title">تواصل معنا</h2><ul class="footer-widget__contact list-unstyled">
<li><span class="footer-widget__contact__icon"><i class="icon-phone-2"></i></span><div class="footer-widget__contact__content"><h3 class="footer-widget__contact__text"><a href="tel:${P1}"><bdi>${P1}</bdi></a></h3><h3 class="footer-widget__contact__text"><a href="tel:${P2}"><bdi>${P2}</bdi></a></h3></div></li>
<li><span class="footer-widget__contact__icon"><i class="icon-location"></i></span><div class="footer-widget__contact__content"><h3 class="footer-widget__contact__text">القاهرة والجيزة والمدن الجديدة</h3></div></li>
</ul></div></div>
</div></div></div>
<div class="main-footer__bottom"><div class="container"><div class="main-footer__bottom__inner"><p class="main-footer__copyright">&copy; <span class="dynamic-year"></span> ${BRAND}. جميع الحقوق محفوظة.</p></div></div></div>
</footer>
</div>
<div class="mobile-nav__wrapper"><div class="mobile-nav__overlay mobile-nav__toggler"></div><div class="mobile-nav__content">
<span class="mobile-nav__close mobile-nav__toggler"><i class="icon-close"></i></span>
<div class="logo-box"><a href="index.html"><img src="${LOGO}" width="170" alt="${BRAND}"></a></div>
<div class="mobile-nav__container"></div>
<ul class="mobile-nav__contact list-unstyled">
<li><span class="mobile-nav__contact__icon"><i class="fa fa-phone-alt"></i></span><a href="tel:${P1}"><bdi>${P1}</bdi></a></li>
<li><span class="mobile-nav__contact__icon"><i class="fa fa-phone-alt"></i></span><a href="tel:${P2}"><bdi>${P2}</bdi></a></li>
</ul></div></div>
<a href="#" data-target="html" class="scroll-to-target scroll-to-top"><i class="fa fa-angle-up"></i></a>
<aside class="floating-calls" aria-label="أرقام الاتصال">${[P1, P2].map(p => `<a href="tel:${p}" aria-label="اتصل على ${p}"><i class="fa fa-phone-alt" aria-hidden="true"></i><bdi>${p}</bdi></a>`).join('')}</aside>
${['jquery/jquery-3.7.1.min.js', 'bootstrap/js/bootstrap.bundle.min.js', 'jarallax/jarallax.min.js', 'jquery-appear/jquery.appear.min.js', 'jquery-magnific-popup/jquery.magnific-popup.min.js', 'imagesloaded/imagesloaded.min.js', 'owl-carousel/js/owl.carousel.min.js', 'wow/wow.js', 'isotope/isotope.js'].map(s => `<script src="assets/vendors/${s}"></script>`).join('\n')}
<script src="assets/js/transwide.js"></script>
</body>
</html>`;

const page = (title, description, body) => head(title, description) + header + body + footer;

// ---------- Home ----------
const owl = o => JSON.stringify(o).replace(/'/g, '&#39;');
const slides = [
  [G.lift[0], 'العربي لنقل العفش', 'نقل عفش آمن <br> <span class="main-slider-two__title__highlight">بونش رفع</span> <br> وعمالة مدربة'],
  [G.crew[1], 'فك • تغليف • نقل • تركيب', 'نهتم بكل قطعة <br> <span class="main-slider-two__title__highlight">في عفشك</span> <br> من الباب للباب'],
  [G.truck[0], 'القاهرة والجيزة والمدن الجديدة', 'سيارات مغلقة <br> <span class="main-slider-two__title__highlight">لنقل الأثاث</span> <br> بأمان'],
].map(([f, tag, title]) => `<div class="main-slider-two__item"><div class="main-slider-two__bg" style="background-image: url(${src(f)});"></div><div class="main-slider-two__overlay"></div><div class="container"><div class="row gutter-y-60"><div class="col-xl-8 col-lg-11"><div class="main-slider-two__content"><div class="main-slider-two__top"><h6 class="main-slider-two__tagline">${tag}</h6></div><h2 class="main-slider-two__title"><span class="main-slider-two__title__inner">${title}</span></h2><div class="main-slider-two__button"><div class="main-slider-two__button__inner">${btn(`اتصل الآن <bdi>${P1}</bdi>`, `tel:${P1}`)}</div></div><div class="main-slider-two__content__shape"></div></div></div></div></div><img src="assets/images/shapes/main-slider-shape-2-1.png" alt="" class="main-slider-two__shape-1"><div class="main-slider-two__shape-2"></div></div>`).join('');

const services = [
  [G.crew[0], 'عمالة نقل العفش', 'فريق مدرب على حمل الأثاث وتنزيله من السلالم وتحميله وترتيبه داخل السيارة بعناية.', 'icon-multiple-people'],
  [G.truck[1], 'سيارات نقل مغلقة', 'سيارات مغلقة بأحجام مختلفة تحمي العفش من الشمس والأتربة أثناء الطريق.', 'icon-delivery-truck'],
  [G.pack[0], 'تغليف الأثاث', 'تغليف بالبابلز والاسترتش والكرتون حسب طبيعة كل قطعة، مع كراتين مرقمة.', 'icon-package-2'],
  [G.build[0], 'فك وتركيب الأثاث', 'فك الدواليب والسراير والمطابخ وإعادة تركيبها في المكان الجديد.', 'icon-solution'],
  [G.lift[1], 'ونش رفع الأثاث', 'رفع وإنزال القطع الكبيرة للأدوار العالية من الشرفة أو النافذة بأمان.', 'icon-logistic-1'],
  [G.office[0], 'نقل المكاتب والشركات', 'تغليف الأجهزة وترقيم الكراتين لعودة العمل سريعًا بعد النقل.', 'icon-portfolio'],
].map(([f, t, d, icon], i) => `<div class="item"><div class="service-card-two"><div class="service-card-two__image"><div class="service-card-two__image__inner"><img src="${src(f)}" alt="${t}"><a href="tel:${P1}" class="service-card-two__image__overlay" aria-label="${t}"></a><a href="tel:${P1}" class="service-card-two__btn" aria-label="اتصل"><span class="service-card-two__btn__icon"><i class="icon-right-arrow-up"></i></span></a></div><div class="service-card-two__image__shape"></div></div><div class="service-card-two__content"><div class="service-card-two__content__inner"><h3 class="service-card-two__title"><a href="tel:${P1}">${t}</a></h3><p class="service-card-two__text">${d}</p></div><div class="service-card-two__bottom"><div class="service-card-two__icon-box"><span class="service-card-two__icon"><i class="${icon}"></i></span></div><div class="service-card-two__shape-box"><img src="assets/images/shapes/service-card-shape.png" alt="" class="service-card-two__shape-1"><img src="assets/images/shapes/service-card-shape-2-${i + 1}.png" alt="" class="service-card-two__shape-2"></div></div></div></div></div>`).join('');

const projects = [
  [G.lift[2], 'ونش رفع', 'رفع أثاث للأدوار العالية', 'إنزال القطع الكبيرة بالونش من الشرفات عندما لا يتسع المصعد أو السلم.'],
  [G.pack[4], 'تغليف', 'تغليف كنب وأنتريهات', 'تغليف بالاسترتش والكرتون يحمي القماش والأخشاب من الاحتكاك والأتربة.'],
  [G.crew[3], 'عمالة', 'نقل أثاث فيلا', 'فريق كامل للفك والتغليف والتحميل في نقلة واحدة منظمة.'],
  [G.truck[3], 'سيارات', 'تحميل منظم للعفش', 'ترتيب الكراتين والقطع داخل السيارة المغلقة لحمايتها طوال الطريق.'],
  [G.build[2], 'تركيب', 'فك وتركيب الدواليب', 'فك الدواليب الكبيرة وتركيبها في المكان الجديد بنفس الحالة.'],
].map(([f, cat, t, d]) => `<div class="item"><div class="project-card-two"><div class="project-card-two__image"><img src="${src(f)}" alt="${t}"></div><div class="project-card-two__content"><p class="project-card-two__category">${cat}</p><h3 class="project-card-two__title"><a href="tel:${P1}">${t}</a></h3><p class="project-card-two__text">${d}</p><a href="tel:${P1}" class="project-card-two__btn" aria-label="اتصل"><span class="project-card-two__btn__icon"><i class="icon-right-arrow-up"></i></span></a></div></div></div>`).join('');

const gallery = [
  ['ونش رفع الأثاث', G.lift], ['سيارات النقل', G.truck], ['فريق العمل', G.crew],
  ['تغليف العفش', G.pack], ['الفك والتركيب ونقل المكاتب', [...G.build, ...G.office]],
].map(([t, list]) => `<h4 class="moving-gallery__title">${t}</h4><div class="moving-gallery">${list.map(f => `<a href="${src(f)}" class="img-popup"><img src="${src(f)}" alt="${t} - ${BRAND}" loading="lazy"></a>`).join('')}</div>`).join('');

const areaCards = areas.map(([n, s], i) => `<a href="${s}.html" class="area-card"><img src="${src(pick([...G.lift, ...G.crew], i))}" alt="نقل عفش ${n}" loading="lazy"><span>نقل عفش ${n}</span></a>`).join('');

const homeFaq = faqHtml([
  ['كيف يتم تحديد سعر نقل العفش؟', 'يعتمد السعر على كمية الأثاث والمسافة وعدد الأدوار ووجود مصعد، والخدمات المطلوبة مثل الونش والتغليف والفك والتركيب. اتصل بنا لتحديد التفاصيل.'],
  ['هل توفرون تغليف الأثاث؟', 'نعم، نوفر تغليف الأثاث والأجهزة والزجاج والتحف بالخامات المناسبة لكل قطعة.'],
  ['متى أحتاج ونش رفع الأثاث؟', 'عندما تكون القطع أكبر من المصعد أو السلم، أو في الأدوار العالية، بشرط أن تسمح الواجهة والشارع بتركيب الونش.'],
  ['هل تنقلون المكاتب والشركات؟', 'نعم، ننقل المكاتب مع تغليف الأجهزة وترقيم الكراتين لتسهيل الترتيب في المكان الجديد.'],
]);

const home = `
<section class="main-slider-two"><div class="main-slider-two__carousel transwide-owl__carousel transwide-owl__carousel--basic-nav owl-carousel owl-theme" data-owl-options='${owl({ items: 1, margin: 0, animateIn: 'fadeIn', animateOut: 'fadeOut', loop: true, smartSpeed: 700, nav: true, dots: false, autoplay: true, rtl: false, navText: ['<i class="fas fa-chevron-left"></i>', '<i class="fas fa-chevron-right"></i>'] })}'>${slides}</div></section>
<section id="about" class="about-two section-space"><div class="container"><div class="row gutter-y-50">
<div class="col-lg-6"><div class="row gutter-y-30 align-items-center">
<div class="col-xl-6 col-md-6 wow fadeInUp" data-wow-duration="1500ms"><div class="about-two__image about-two__image--1"><img src="${src(G.crew[0])}" alt="عمال ${BRAND}"></div></div>
<div class="col-xl-6 col-md-6 wow fadeInUp" data-wow-duration="1500ms" data-wow-delay="100ms"><div class="about-two__image about-two__image--2"><img src="${src(G.pack[2])}" alt="أثاث مغلف"><img src="assets/images/shapes/about-shape-2-1.png" alt="" class="about-two__image__shape"></div></div>
<div class="col-lg-12 wow fadeInUp" data-wow-duration="1500ms"><div class="about-two__image"><img src="${src(G.lift[3])}" alt="ونش رفع أثاث"></div></div>
</div></div>
<div class="col-lg-6"><div class="about-two__content">
${secTitle('من نحن', 'العربي لنقل العفش: نقلة منظمة من البداية للنهاية')}
<p class="about-two__text wow fadeInUp" data-wow-duration="1500ms">نقدم خدمات نقل الأثاث للمنازل والفلل والمكاتب في القاهرة والجيزة. نبدأ بفك القطع الكبيرة وتغليف كل قطعة بالخامة المناسبة، ثم التحميل في سيارات مغلقة والنقل والتركيب في المكان الجديد.</p>
<div class="about-two__info">
<div class="about-two__info__item"><div class="about-two__info__icon-box"><span class="about-two__info__icon"><i class="icon-delivery-truck"></i></span></div><div class="about-two__info__content"><h3 class="about-two__info__title">سيارات <br> مغلقة</h3></div></div>
<div class="about-two__info__item"><div class="about-two__info__icon-box"><span class="about-two__info__icon"><i class="icon-7"></i></span></div><div class="about-two__info__content"><h3 class="about-two__info__title">ونش رفع <br> للأدوار العالية</h3></div></div>
</div>
<ul class="about-two__list list-unstyled">
${['عمالة مدربة على الحمل والتغليف وحماية القطع الحساسة.', 'فك وتركيب الدواليب والسراير والمطابخ.', 'حماية المداخل والمصاعد والأرضيات أثناء النقل.', 'تنسيق مسبق للموعد وتصاريح الكمبوندات.'].map(t => `<li><span class="about-two__list__icon"><i class="icon-check"></i></span>${t}</li>`).join('')}
</ul>
<div class="about-two__button">${btn(`اتصل <bdi>${P2}</bdi>`, `tel:${P2}`, 'transwide-btn--black')}</div>
</div></div>
</div></div></section>
<section id="services" class="services-two section-space"><div class="services-two__bg"><div class="services-two__bg__inner" style="background-image: url(assets/images/shapes/services-shape-2-1.png);"></div></div><div class="container">
${secTitle('خدماتنا', 'كل ما تحتاجه لنقل عفشك <br> في مكان واحد', true)}
<div class="services-two__carousel transwide-owl__carousel transwide-owl__carousel--basic-nav transwide-owl__carousel--with-shadow owl-carousel owl-theme" data-owl-options='${owl({ items: 1, margin: 10, loop: true, smartSpeed: 700, nav: false, dots: true, autoplay: true, navText: ['<i class="icon-left-arrow"></i>', '<i class="icon-right-arrow"></i>'], responsive: { 0: { items: 1, nav: true, dots: false, margin: 10 }, 768: { items: 2, margin: 30 }, 992: { items: 3, dots: false, margin: 30 } } })}'>${services}</div>
</div></section>
<section class="projects-two section-space-top"><div class="projects-two__bg"><div class="projects-two__bg__main" style="background-image: url(assets/images/shapes/ptojects-bg-shape-2-1.png);"></div></div><div class="container">
${secTitle('من أعمالنا', 'نقلات نفذناها <br> بعناية واهتمام', true)}
</div><div class="projects-two__carousel transwide-owl__carousel transwide-owl__carousel--basic-nav owl-carousel owl-theme" data-owl-options='${owl({ items: 1, margin: 10, loop: true, smartSpeed: 700, nav: false, dots: false, autoplay: true, navText: ['<i class="icon-left-arrow"></i>', '<i class="icon-right-arrow"></i>'], responsive: { 0: { items: 1, nav: true, margin: 10 }, 768: { items: 2, margin: 30 }, 1200: { items: 3, margin: 30 } } })}'>${projects}</div></section>
<section id="gallery" class="section-space moving-gallery-section"><div class="container">
${secTitle('معرض الصور', 'صور حقيقية من نقلاتنا', true)}
${gallery}
</div></section>
<section id="areas" class="section-space moving-areas"><div class="container">
${secTitle('مناطق الخدمة', 'نقل عفش في القاهرة والجيزة <br> والمدن الجديدة', true)}
<div class="area-cards">${areaCards}</div>
</div></section>
<section id="faq" class="section-space moving-faq-section"><div class="container">
${secTitle('أسئلة شائعة', 'إجابات سريعة عن نقل العفش', true)}
${homeFaq}
</div></section>`;
fs.writeFileSync(out('index.html'), page(`${BRAND} | نقل عفش في القاهرة والجيزة`, 'العربي لنقل العفش: نقل عفش في القاهرة والجيزة مع العمالة والسيارات المغلقة والتغليف والفك والتركيب وأوناش الرفع.', home));

// ---------- Area articles ----------
areas.forEach(([name, slug, intro, local, places, tip], i) => {
  const title = `نقل عفش ${name}`;
  const fig = (f, alt, cap) => `<figure><a href="${src(f)}" class="img-popup"><img src="${src(f)}" alt="${alt}" loading="lazy"></a><figcaption>${cap}</figcaption></figure>`;
  const pair = (a, b) => `<div class="img-pair">${[a, b].map(([f, alt]) => `<a href="${src(f)}" class="img-popup"><img src="${src(f)}" alt="${alt}" loading="lazy"></a>`).join('')}</div>`;
  const faq = faqHtml([
    [`كم سعر ${title}؟`, `يتحدد السعر بعد معرفة كمية الأثاث وعدد الأدوار ووجود مصعد والمسافة إلى وجهة النقل، والخدمات الإضافية مثل الونش والتغليف. اتصل بنا لمعرفة التكلفة المناسبة لنقلتك في ${name}.`],
    [`هل يوجد ونش رفع أثاث في ${name}؟`, `نعم، نوفر ونش رفع الأثاث في ${name} عندما تسمح طبيعة المبنى والشارع، وهو مناسب للقطع الكبيرة والأدوار العالية.`],
    ['هل تقومون بفك وتركيب الأثاث؟', 'نعم، نفك الدواليب والسراير وغرف النوم والمطابخ ونعيد تركيبها في المكان الجديد حسب الاتفاق.'],
  ]);
  const others = areas.filter(a => a[1] !== slug).map(([n, s]) => `<li><a href="${s}.html">نقل عفش ${n}<span class="sidebar__categories__icon"><i class="icon-right-arrow-up"></i></span></a></li>`).join('');
  const body = `
<section class="page-header"><div class="page-header__bg" style="background-image: url(${src(pick(G.lift, i))});"></div><div class="container"><div class="page-header__content">
<h2 class="page-header__title">${title}</h2>
<ul class="transwide-breadcrumb list-unstyled"><li><a href="index.html">الرئيسية</a></li><li><span>${title}</span></li></ul>
</div></div></section>
<section class="section-space"><div class="container"><div class="row gutter-y-60">
<div class="col-lg-8"><article class="area-article">
<p class="lead">${intro} إذا كنت تبحث عن ${title} بشكل منظم وآمن، فإن ${BRAND} يساعدك في ترتيب كل خطوة من أول التغليف حتى تركيب آخر قطعة في بيتك الجديد.</p>
<h2>خدمات ${title}</h2><p>نوفر في ${name} عمالة تحميل وتنزيل مدربة، وسيارات نقل مغلقة بأحجام مختلفة، وتغليف الأثاث والأجهزة والزجاج، وفك القطع الكبيرة وتركيبها، بالإضافة إلى ونش رفع الأثاث للأدوار العالية.</p>
${fig(pick(G.crew, i), `فريق ${title} أثناء حمل الأثاث`, 'فريق العمل أثناء نقلة أثاث')}
<h2>ترتيبات النقل في ${name}</h2><p>${local}</p>
<h3>مناطق نخدمها في ${name}</h3><ul class="places">${places.map(p => `<li><i class="icon-check"></i> ${p}</li>`).join('')}</ul>
<h2>ونش رفع الأثاث في ${name}</h2><p>عندما تكون القطع أكبر من المصعد أو السلم، يكون الونش أسرع وأكثر أمانًا. نعاين الواجهة ومكان الشرفة أو النافذة، ونربط القطع جيدًا قبل الرفع أو الإنزال.</p>
${fig(pick(G.lift, i + 5), `ونش رفع أثاث في ${name}`, 'ونش رفع الأثاث للأدوار العالية')}
<h2>تغليف العفش في ${name}</h2><p>نختار خامة التغليف حسب القطعة: البابلز للزجاج والأجهزة، والاسترتش والكرتون للكنب والدواليب، وكراتين مرقمة للأدوات والملابس، حتى يصل كل شيء كما خرج.</p>
${pair([pick(G.pack, i), `تغليف الأثاث قبل ${title}`], [pick(G.pack, i + 7), `أثاث مغلف جاهز للنقل في ${name}`])}
<h2>الفك والتركيب والسيارات</h2><p>نفك الدواليب والسراير والمطابخ مع حفظ المسامير والقطع الصغيرة في أكياس مرقمة، ثم نعيد التركيب في الوجهة. ونحمّل العفش في سيارات مغلقة بترتيب يحمي القطع من الاحتكاك.</p>
${pair([pick(G.build, i), 'فك وتركيب الأثاث'], [pick(G.truck, i), `سيارة ${title} مغلقة`])}
<h2>نصيحة قبل النقل</h2><p>${tip} واجمع المقتنيات الشخصية والأوراق المهمة في حقيبة منفصلة تبقى معك.</p>
<h2>أسئلة شائعة عن ${title}</h2>${faq}
<div class="article-call"><h3>تحتاج إلى ${title}؟</h3><p>تواصل معنا الآن لمناقشة تفاصيل النقلة وموعدها.</p><div class="article-call__btns">${btn(`<bdi>${P1}</bdi>`, `tel:${P1}`)}${btn(`<bdi>${P2}</bdi>`, `tel:${P2}`, 'transwide-btn--black')}</div></div>
</article></div>
<div class="col-lg-4"><aside class="sidebar">
<div class="sidebar__single sidebar-call"><img src="${LOGO}" alt="${BRAND}"><h3>اتصل للحجز والاستفسار</h3><a href="tel:${P1}"><i class="fa fa-phone-alt"></i> <bdi>${P1}</bdi></a><a href="tel:${P2}"><i class="fa fa-phone-alt"></i> <bdi>${P2}</bdi></a></div>
<div class="sidebar__single sidebar__categories-wrapper"><h4 class="sidebar__title">مناطق أخرى</h4><ul class="sidebar__categories list-unstyled">${others}</ul></div>
</aside></div>
</div></div></section>`;
  fs.writeFileSync(out(`${slug}.html`), page(`${title} | ${BRAND}`, `${title}: عمالة مدربة وسيارات مغلقة وتغليف وفك وتركيب وونش رفع أثاث في ${name}. اتصل ${P1}.`, body));
});

// Check: every image in ToWebP is used somewhere.
const html = ['index.html', ...areas.map(a => a[1] + '.html')].map(f => fs.readFileSync(out(f), 'utf8')).join('');
const missing = fs.readdirSync(path.join(__dirname, 'ToWebP')).filter(f => !html.includes(base + f));
if (missing.length) throw new Error('Unused images: ' + missing);
console.log(`Built ${areas.length + 1} pages; all images used.`);
