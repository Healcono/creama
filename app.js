(function () {
  "use strict";

  const { collections, textures } = window.BOUTIQUE_DATA;
  const $ = (selector, root = document) => root.querySelector(selector);
  const $$ = (selector, root = document) => Array.from(root.querySelectorAll(selector));
  const copy = async (value, label) => {
    try {
      if (navigator.clipboard && window.isSecureContext) await navigator.clipboard.writeText(value);
      else {
        const field = document.createElement("textarea");
        field.value = value;
        field.style.position = "fixed";
        field.style.opacity = "0";
        document.body.appendChild(field);
        field.select();
        const copied = document.execCommand("copy");
        field.remove();
        if (!copied) throw new Error("Clipboard copy was not available.");
      }
      showToast(`${label} ${t("copied")}`);
    } catch (error) {
      console.error("Could not copy to clipboard:", error);
      showToast(t("copyError"));
    }
  };
  const persianContent = {
    collections: {
      "imperial-navy":{subtitle:"وقاری آرام، در آبی عمیق.",description:"آبی جوهری و عمیق در کنار درخششی سنجیده از برنج. لعابی باشکوه با الهام از رصدخانه‌های کهن و آیین‌های شبانه."},
      "persian-heritage":{subtitle:"هندسه‌ای نقش‌بسته بر لعاب.",description:"زمینه‌ای فیروزه‌ای و درخشان با هندسهٔ ظریف کبالت و پتینه‌ای آرام و گذر زمان‌دیده."},
      "turquoise-ivory":{subtitle:"رنگی آفتاب‌خورده، با ترکیبی لطیف.",description:"فیروزه‌ایِ شیشهٔ دریایی و عاج گرم، با دانه‌های معدنی ظریف و لبه‌های نرم سفال دست‌ساز."},
      "antique-gold":{subtitle:"نوری گرفتار در سطحی کهن.",description:"برنز اکسیدشده، طلای کهنه و زغالی، سطحی غنی و عمیق می‌سازند؛ گویی شیئی تاریخی یافته‌اید."},
      "terracotta-sand":{subtitle:"خاک، شکل‌گرفته با دستی شکیبا.",description:"خاک رس آفتاب‌خورده و شن روشن بیابان، در پرداختی مات، نرم و اندکی ناتمام به هم می‌رسند."},
      "midnight-charcoal":{subtitle:"جستاری در سایه و خویشتن‌داری.",description:"سیاه مخملی، گرافیت سرد و درخششی نقره‌ای، سطحی مینیمال و نورگریز می‌سازند."},
      "botanical-green":{subtitle:"باغی نقش‌بسته بر چینی.",description:"لایه‌هایی از سبز سرخس و خزه، با نقش‌های گیاهی ظریف در زیر لعابی شفاف."},
      "burgundy-bronze":{subtitle:"عمق مخملی با حاشیه‌ای فلزی.",description:"لعاب شرابی عمیق، نور را بر شیارهای برنزی می‌نشاند؛ رنگی غنی و به‌دور از اغراق."},
      "minimal-monochrome":{subtitle:"فرم، بی‌هیچ پوششی.",description:"سفید گچی، سنگ روشن و خطی دقیق از سیاه، تا سایه و تناسب به‌تنهایی سخن بگویند."},
      "oceanic-blue":{subtitle:"افقی کوچک در کف دست.",description:"آبی یخچالی به سبزآبی ژرف می‌رسد؛ لعابی روان که آب و نوری دوردست را به یاد می‌آورد."},
      "lavender-velvet":{subtitle:"بیانی آرام و دلنشین.",description:"رنگ‌دانهٔ بنفش ملایم و سایه‌های یاسیِ ابری، در سطحی مخملی و کم‌درخشش می‌نشینند."},
      "cobalt-celadon":{subtitle:"دیدار دو لعاب، در مرزی آشکار.",description:"لبه‌ای کبالت‌رنگ به سلادونی روشن می‌پیوندد؛ با ترک‌های ظریف و خصلتی معدنی و خنک."},
      "electric-blue-crystal":{subtitle:"جریانی از نور، محبوس در کریستال.",description:"شیشهٔ اپتیکال، سرمه‌ای نیمه‌شب و نور فیروزه‌ای روان، در فنجانی آینده‌نگر با لبه‌های بلورین و بازتاب‌های آبی الکتریکی."},
      "charcoal-glass":{subtitle:"جستاری نورانی در دل گرافیت.",description:"کریستال اپتیکال بر زمینه‌ای زغالی شناور است؛ با خطوط نور آبی الکتریکی و بازتاب‌هایی سنجیده از کهربا و طلای شامپاینی."},
      "gold-veined-apple":{subtitle:"جواهری گیاه‌نگارانه در کهربا و اسپرسو.",description:"مجسمه‌ای درخشان از سیب، ژرفای قهوه‌ای و تیره را با رگ‌برگ‌های زراندود، شیشهٔ کهربایی و شکوفه‌های عاجی پیوند می‌دهد."},
      "crimson-flame-apple":{subtitle:"شیشهٔ یاقوتی، برگ‌های زرین و سایهٔ مخملی.",description:"سیبی از کریستال یاقوتی در زمینه‌ای سرخ می‌درخشد؛ با طلای کهنه، کهربا و عاج گرم."},
      "silver-moon-apple":{subtitle:"جستاری از کریستال حکاکی‌شده در نوری خنک.",description:"سیبی بلورین و نقره‌ای با حکاکی‌های ظریف گل‌وبوته، بازتاب‌های یاسی و پرداختی آرام و مهتابی."},
      "prism-rainbow-apple":{subtitle:"طیفی کامل که در کریستال می‌شکند.",description:"سیبی شفاف از نورهای سرخ، زرد طلایی، زمردی، فیروزه‌ای، آبی سلطنتی و بنفش، رنگین می‌شود."},
      "violet-aura-apple":{subtitle:"درخششی بنفش در شیشه‌ای تراش‌خورده.",description:"سیبی از کریستال بنفش و نورانی، آلویی ژرف را با ارکیدهٔ درخشان، اسطوخودوسی نرم و بازتاب‌های نقره‌ای پیوند می‌دهد."},
      "aurora-charcoal-apple":{subtitle:"کریستال گرافیتی با لبه‌هایی آبی و طلایی.",description:"مجسمه‌ای شفاف از سیب بر زمینه‌ای زغالی و گرافیتی، با نور آبی الکتریکی، آبی آسمانی و شامپاینی."},
      "persian-floral-apple":{subtitle:"نقش گل‌وبوتهٔ پارسی بر یادگاری زراندود.",description:"سرمه‌ای پارسی، سرخ لاکی و فیروزه‌ای، سیبی دست‌نقاشی‌شده با نقش گل، طلای کهنه و عاج گرم را دربرمی‌گیرند."},
      "azure-persian-apple":{subtitle:"یادگاری آبی با گل‌های میناکاری‌شده.",description:"سرمه‌ای پارسی و فیروزه‌ای درخشان، نقش‌های گل سرخ، عاج گرم و آرایه‌های طلای کهنه را برجسته می‌کنند."},
      "rose-marble-apple":{subtitle:"مجسمه‌ای گیاه‌نگارانه و آرام از مرمر و رز.",description:"سنگ عاجی گرم، کریستال سرخِ رز و برگ‌های ظریف مسی‌ـ‌طلایی، سیبی آرام و گالری‌پسند می‌سازند."}
    },
    textures: {
      navy:"آبی براق و عمیق با خطی فلزی و ظریف و رگه‌های آرامِ چرخ سفالگری.",
      persian:"هندسهٔ دست‌نقاشی‌شدهٔ کبالت بر سرامیک فیروزه‌ای با لبه‌هایی اندکی فرسوده.",
      speckled:"لعاب ساتنِ سبزآبی روی سنگ‌افزار، با دانه‌های معدنی زغالی.",
      antique:"ورق طلای صیقلی و پتینهٔ برنز در شیارهای حکاکی‌شده.",
      terracotta:"خاک رس خشک و متخلخل با شیارهای نرم و لبه‌هایی ساییده از شن.",
      charcoal:"سطح زغالی نرم و مات که نور را جذب می‌کند و ته‌مایه‌ای از پلاتین دارد.",
      botanical:"رگ‌برگ‌ها زیر لعاب سبز سلادون به‌آرامی برجسته شده‌اند.",
      burgundy:"لعاب شرابی برآمدگی‌های برنزی را در نور گرم بازتاب می‌دهد.",
      monochrome:"چینی سفیدِ بدون لعاب با دانه‌بندی معدنی آرام و خطی ظریف از دوغاب.",
      oceanic:"لعاب آبی یخچالی و سبزآبی ژرف، چون جریانی در اقیانوس.",
      lavender:"رنگ‌دانهٔ یاسیِ ابری و میکا زیر سطحی نرم و کم‌درخشش.",
      celadon:"لعاب یشمی روشن با لبهٔ کبالت و شبکه‌ای ظریف از ترک‌های پخت.",
      paper:"الیاف نرم کاغذ پنبه‌ای و خمیر عاجی با رگه‌های طبیعی.",
      marble:"سنگ روشن با رگه‌های پراکندهٔ خاکستریِ دودی و عمقی صیقلی.",
      linen:"بافت کتان طبیعی با ناهمگونی لطیف و گرمایی خنثی.",
      concrete:"دانه‌بندی ریز و سایه‌های خاکستریِ ابری، با حال‌وهوای معماری آرام.",
      glass:"لایه‌ای شیری و نیمه‌شفاف که نور را بر سطح شیشه پخش می‌کند.",
      leather:"بافت طبیعی و پتینه‌ای ملایم، با گرمایی کهنه و دلنشین.",
      plaster:"گچ آهکی دست‌مالی‌شده با حرکت ابری و برجستگی‌های نرم.",
      "electric-crystal":"کریستال اپتیکال ضخیم و شفاف، نور لبه‌ای آبی الکتریکی را با بازتاب‌های درونی و درخشش فیروزه‌ای می‌شکند.",
      "charcoal-glass":"کریستال شفاف و جزئیات شیشهٔ مات، نور آبی الکتریکی، کهربایی و شامپاینی را بر زمینه‌ای زغالی و چندلایه بازمی‌تابانند."
    }
  };
  const persianTerms = {
    Blue:"آبی",Earth:"خاکی",Gold:"طلایی",Green:"سبز",Monochrome:"تک‌رنگ",Red:"قرمز",Turquoise:"فیروزه‌ای",Violet:"بنفش",Charcoal:"زغالی",Rainbow:"رنگین‌کمانی",
    "Glossy ceramic":"سرامیک براق","Hand-painted ceramic":"سرامیک نقاشی‌دستی","Speckled stoneware":"سنگ‌افزار خال‌دار","Metallic ceramic":"سرامیک فلزی","Raw terracotta":"سفال خام","Matte porcelain":"چینی مات","Botanical ceramic":"سرامیک گیاهی","Glazed ceramic & bronze":"سرامیک لعاب‌دار و برنز","Unglazed porcelain":"چینی بدون لعاب","Reactive-glaze ceramic":"سرامیک با لعاب واکنشی","Velvet-finish ceramic":"سرامیک با پرداخت مخملی","Layered celadon ceramic":"سرامیک سلادون لایه‌ای",
    Classic:"کلاسیک",Persian:"پارسی",Organic:"ارگانیک","Art Deco":"آرت‌دکو","Wabi-sabi":"وابی‌سابی",Minimal:"مینیمال",Botanical:"گیاه‌نگارانه",Maximalist:"ماکسیمال",Contemporary:"معاصر",Craft:"دست‌ساز",
    Calm:"آرام",Confident:"باوقار",Heritage:"میراثی",Opulent:"فاخر",Grounded:"زمینی",Quiet:"ساکت",Restorative:"طراوت‌بخش",Dramatic:"دراماتیک",Serene:"آرامش‌بخش",Expansive:"گشوده",Dreamy:"رویاگون",Curious:"کنجکاوانه",
    "Ceramic glaze":"لعاب سرامیک","Handmade paper":"کاغذ دست‌ساز","Plaster & stucco":"گچ و اندود","Natural stone":"سنگ طبیعی",Marble:"مرمر","Brushed metal":"فلز برس‌خورده","Oxidized bronze":"برنز اکسیدشده","Frosted glass":"شیشهٔ مات",Velvet:"مخمل",Linen:"کتان",Leather:"چرم",Concrete:"بتن","Persian geometric":"هندسهٔ پارسی","Artistic gradients":"گرادیان هنری","Organic abstract":"انتزاعی ارگانیک",
    "Academic posters":"پوسترهای دانشگاهی","Scientific infographics":"اینفوگرافیک علمی","Research presentations":"ارائه‌های پژوهشی","Websites":"وب‌سایت‌ها","Web applications":"اپلیکیشن‌های وب","Mobile applications":"اپلیکیشن‌های موبایل","Social media designs":"طراحی شبکه‌های اجتماعی","Editorial layouts":"صفحه‌آرایی و نشر",
    "High-gloss / metallic accent":"براق / با تأکید فلزی","Glossy / embossed":"براق / برجسته","Satin / tactile":"ساتن / لمسی","Metallic / patinated":"فلزی / پتینه‌دار","Matte / porous":"مات / متخلخل","Soft-touch / matte":"مات / لمس‌نرم","Satin / embossed":"ساتن / برجسته","Glossy / metallic":"براق / فلزی","Chalk matte":"مات گچی","Glossy / fluid":"براق / روان","Velvety / low-sheen":"مخملی / کم‌درخشش","Crackle / glossy":"ترک‌دار / براق",
    "Optical crystal glass":"شیشهٔ کریستال اپتیکال","Optical crystal and metal":"کریستال اپتیکال و فلز","Crystal-clear / electric-blue illuminated":"شفاف بلورین / نورپردازی آبی الکتریکی","Polished crystal / frosted-glass accents":"کریستال صیقلی / جزئیات شیشهٔ مات","Crystal sculpture":"مجسمهٔ کریستالی","Optical crystal sculpture":"مجسمهٔ کریستال اپتیکال","Marble and crystal sculpture":"مجسمهٔ مرمر و کریستال","Amber crystal / hand-gilded botanical detail":"کریستال کهربایی / جزئیات گیاهی زراندود","Transparent ruby crystal / gold-leaf accents":"کریستال یاقوتی شفاف / جزئیات ورق طلا","Clear crystal / silver engraving":"کریستال شفاف / حکاکی نقره","Prismatic crystal / spectrum illumination":"کریستال منشوری / نورپردازی طیفی","Violet crystal / luminous edge lighting":"کریستال بنفش / نور لبه‌ای درخشان","Smoked crystal / blue and gold rim lighting":"کریستال دودی / نور لبه‌ای آبی و طلایی","Persian floral relief / antique-gold detailing":"نقش برجستهٔ گل‌وبوتهٔ پارسی / جزئیات طلای کهنه","Persian floral enamel / gilded ornament":"مینا کاری گل‌وبوتهٔ پارسی / نقش زراندود","Polished ivory marble / rose crystal and gold leaf":"مرمر عاجی صیقلی / کریستال رز و ورق طلا",Futuristic:"آینده‌نگر",Luminous:"درخشان",Cinematic:"سینمایی",Sophisticated:"متشخص"
  };
  const messages = {
    fa: {
      brand:"CREMA",brandSub:"بوتیک رنگ و بافت",navCollections:"کالکشن‌ها",navTextures:"کتابخانهٔ بافت",navFavorites:"علاقه‌مندی‌ها",eyebrow:"استودیوی رنگ و متریال",heroTitle:"رنگ را لمس کنید.<br><em>بافت را کشف کنید.</em>",heroDescription:"مجموعه‌ای گزیده از رنگ‌ها و سطوح الهام‌بخش؛ برای پروژه‌هایی که شایستهٔ هویتی ماندگارند.",explore:"کاوش در مجموعه",curated:"منتخب استودیو",collectionTitle:"مجموعه‌های رنگ و بافت",textureTitle:"کتابخانهٔ بافت",favoritesTitle:"مجموعهٔ شخصی شما",search:"جست‌وجوی رنگ، متریال یا حال‌وهوا...",filterColor:"خانوادهٔ رنگ",filterMaterial:"متریال",filterMood:"حال‌وهوا",filterApplication:"کاربرد",allColors:"همهٔ رنگ‌ها",allMaterials:"همهٔ متریال‌ها",allMoods:"همهٔ حال‌وهواها",allApplications:"همهٔ کاربردها",sort:"مرتب‌سازی",sortRecent:"تازه‌ترین",sortPopular:"محبوب‌ترین",sortAlphabetical:"الفبایی",emptyTitle:"چیزی پیدا نشد",emptyText:"عبارت جست‌وجو یا فیلترها را تغییر دهید.",clearFilters:"پاک‌کردن فیلترها",closing:"هر سطح، داستانی دارد. داستان بعدی را شما بسازید.",footer:"طراحی‌شده برای نگاه‌های کنجکاو.",rights:"© ۱۴۰۵ کافه هلکانو (<a href='https://www.healcono.com/' dir='ltr'>www.healcono.com</a>). همهٔ حقوق محفوظ است. استفادهٔ شخصی و آموزشی با ذکر منبع آزاد است؛ کپی، بازنشر یا استفادهٔ تجاری فقط با اجازهٔ کتبی.",credit:"طراح و توسعه‌دهنده: HEALCONO",copied:"کپی شد",copyError:"کپی انجام نشد",addedFavorite:"به علاقه‌مندی‌ها اضافه شد",removedFavorite:"از علاقه‌مندی‌ها حذف شد",collection:"کالکشن",texture:"بافت",collections:"کالکشن",materials:"متریال",finish:"پرداخت نهایی",details:"جزئیات کالکشن",palette:"پالت رنگ",texturePrompt:"پرامپت ساخت بافت",applications:"پیشنهاد کاربرد",designTokens:"توکن‌های طراحی",copyPrompt:"کپی پرامپت",copyPalette:"کپی پالت",copyCss:"کپی CSS",save:"افزودن به علاقه‌مندی‌ها",remove:"حذف از علاقه‌مندی‌ها",popular:"محبوب",colors:"رنگ‌ها",favoritesEmpty:"هنوز موردی ذخیره نشده است.",savedTextures:"بافت‌های ذخیره‌شده",savedCollections:"کالکشن‌های ذخیره‌شده",rolePrimary:"اصلی",roleSecondary:"ثانویه",roleAccent:"تأکیدی",roleBackground:"پس‌زمینه",roleNeutral:"خنثی",roleHighlight:"درخشان",hex:"HEX",rgb:"RGB",hsl:"HSL",results:"مورد",copiedCode:"کد",searchHint:"برای جست‌وجو Enter بزنید",materialCategory:"دستهٔ بافت",allCategories:"همهٔ دسته‌ها",filterStyle:"سبک",allStyles:"همهٔ سبک‌ها",filterType:"نوع بافت",allTypes:"همهٔ انواع",emptyFavorites:"با نشان قلب، کالکشن یا بافت دلخواه‌تان را اینجا نگه دارید.",copyAll:"کپی همهٔ رنگ‌ها",close:"بستن"
    },
    en: {
      brand:"CREMA",brandSub:"Coffee-inspired design studio",navCollections:"Collections",navTextures:"Texture library",navFavorites:"Saved",eyebrow:"A colour & material studio",heroTitle:"Feel the colour.<br><em>Find the texture.</em>",heroDescription:"A considered library of colours and tactile surfaces for projects that deserve a lasting identity.",explore:"Explore the collection",curated:"Studio selection",collectionTitle:"Colour & texture collections",textureTitle:"Texture library",favoritesTitle:"Your personal collection",search:"Search colour, material or mood...",filterColor:"Colour family",filterMaterial:"Material",filterMood:"Mood",filterApplication:"Application",allColors:"All colour families",allMaterials:"All materials",allMoods:"All moods",allApplications:"All applications",sort:"Sort",sortRecent:"Recently added",sortPopular:"Most popular",sortAlphabetical:"Alphabetical",emptyTitle:"Nothing found",emptyText:"Try a different search or adjust your filters.",clearFilters:"Clear filters",closing:"Every surface tells a story. Make the next one yours.",footer:"Made for curious eyes.",rights:"© 2026 Café Healcono (<a href='https://www.healcono.com/' dir='ltr'>www.healcono.com</a>). All rights reserved. Free for personal and educational use with credit to the source; copying, republishing or commercial use only with written permission.",credit:"Designed & developed by HEALCONO",copied:"copied",copyError:"Could not copy",addedFavorite:"Saved to your collection",removedFavorite:"Removed from your collection",collection:"Collection",texture:"Texture",collections:"collections",materials:"Materials",finish:"Finish",details:"Collection details",palette:"Colour palette",texturePrompt:"Texture generation prompt",applications:"Suggested applications",designTokens:"Design tokens",copyPrompt:"Copy prompt",copyPalette:"Copy palette",copyCss:"Copy CSS",save:"Save to favourites",remove:"Remove from favourites",popular:"Popular",colors:"colours",favoritesEmpty:"Nothing saved yet. Tap the heart to keep a collection or texture here.",savedTextures:"Saved textures",savedCollections:"Saved collections",rolePrimary:"Primary",roleSecondary:"Secondary",roleAccent:"Accent",roleBackground:"Background",roleNeutral:"Neutral",roleHighlight:"Highlight",hex:"HEX",rgb:"RGB",hsl:"HSL",results:"items",copiedCode:"Code",searchHint:"Press Enter to search",materialCategory:"Texture category",allCategories:"All categories",filterStyle:"Style",allStyles:"All styles",filterType:"Texture type",allTypes:"All types",emptyFavorites:"Save a collection or texture with the heart button to see it here.",copyAll:"Copy all colours",close:"Close"
    }
  };
  let language = "fa";
  let view = "collections";
  let selectedStyle = "";
  let toastTimer;
  let savedCollections = readSaved("rangkhaneh-collections");
  let savedTextures = readSaved("rangkhaneh-textures");
  const savedSet = (type) => type === "collection" ? savedCollections : savedTextures;
  const t = (key) => messages[language][key] || key;
  const localized = (item, key) => {
    if (language !== "fa") return item[key];
    if (key === "name") return item.fa || item.name;
    if (item[`${key}Fa`]) return item[`${key}Fa`];
    const type = collections.includes(item) ? "collections" : "textures";
    return persianContent[type]?.[item.id]?.[key] || (type === "textures" && key === "description" ? persianContent.textures[item.id] : null) || item[key];
  };
  const term = (value) => language === "fa" ? (persianTerms[value] || value) : value;
  function readSaved(key) {
    try {
      const value = JSON.parse(localStorage.getItem(key) || "[]");
      return Array.isArray(value) ? value.filter((id) => typeof id === "string") : [];
    } catch (error) {
      console.error(`Could not read ${key} from localStorage:`, error);
      return [];
    }
  }
  const persistSaved = (type) => {
    const key = type === "collection" ? "rangkhaneh-collections" : "rangkhaneh-textures";
    try { localStorage.setItem(key, JSON.stringify(savedSet(type))); }
    catch (error) { console.error(`Could not save ${key} to localStorage:`, error); showToast(t("copyError")); }
  };
  function showToast(message) {
    const toast = $("#toast");
    toast.textContent = message;
    toast.classList.add("visible");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => toast.classList.remove("visible"), 2300);
  }
  const colorRole = (role) => ({
    Primary:"rolePrimary",Secondary:"roleSecondary",Accent:"roleAccent",Background:"roleBackground",Neutral:"roleNeutral",Highlight:"roleHighlight"
  }[role] || role);
  function hexDetails(hex) {
    const value = hex.slice(1);
    const r = parseInt(value.slice(0, 2), 16);
    const g = parseInt(value.slice(2, 4), 16);
    const b = parseInt(value.slice(4, 6), 16);
    const red = r / 255, green = g / 255, blue = b / 255;
    const max = Math.max(red, green, blue), min = Math.min(red, green, blue);
    const delta = max - min;
    let h = 0, s = max === 0 ? 0 : delta / (1 - Math.abs(2 * ((max + min) / 2) - 1));
    if (delta) {
      if (max === red) h = ((green - blue) / delta) % 6;
      else if (max === green) h = (blue - red) / delta + 2;
      else h = (red - green) / delta + 4;
      h *= 60;
      if (h < 0) h += 360;
    }
    return { rgb:`${r}, ${g}, ${b}`, hsl:`${h.toFixed(1)}°, ${(s * 100).toFixed(1)}%, ${(((max + min) / 2) * 100).toFixed(1)}%` };
  }
  const collectionCss = (item) => {
    const names = {Primary:"primary",Secondary:"secondary",Accent:"accent",Background:"background",Neutral:"text",Highlight:"highlight"};
    const counts = {};
    return `:root {\n${item.colors.map(([role, , hex]) => {
      const name = names[role] || role.toLowerCase();
      counts[name] = (counts[name] || 0) + 1;
      return `  --${name}${counts[name] > 1 ? `-${counts[name]}` : ""}: ${hex};`;
    }).join("\n")}\n}`;
  };
  const textureFor = (item) => textures.find((texture) => texture.id === item.texture);
  const textureClasses = (id) => `texture-surface texture-${id}`;
  const cupMarkup = (item, hero = false) => `<div class="cup-stage cup-stage-${item.texture}${hero ? " cup-stage-hero" : ""}" style="--cup-main:${item.colors[0][2]};--cup-secondary:${item.colors[1][2]};--cup-accent:${item.colors[2][2]}"><div class="cup-shadow"></div><div class="cup-handle"></div><div class="cup-body ${textureClasses(item.texture)}"><span class="cup-rim"></span><span class="cup-glaze"></span><span class="cup-detail-mark"></span></div><div class="cup-foot"></div></div>`;
  const heartButton = (id, type) => {
    const active = savedSet(type).includes(id);
    return `<button type="button" class="heart-button${active ? " is-saved" : ""}" data-save="${type}" data-id="${id}" aria-label="${active ? t("remove") : t("save")}" aria-pressed="${active}"><span aria-hidden="true">${active ? "♥" : "♡"}</span></button>`;
  };
  function collectionCard(item) {
    return `<article class="collection-card">
      <div class="card-art card-art-${item.texture}" data-open-collection="${item.id}" role="button" tabindex="0" aria-label="${t("details")}: ${localized(item,"name")}">
        <span class="card-edition">STUDIO STUDY <i>·</i> ${String(item.added).padStart(2,"0")}</span>
        ${item.image ? `<img class="collection-art-image" src="${item.image}" alt="${localized(item,"name")}">` : cupMarkup(item)}
        <span class="card-material">${term(localized(item,"material"))}</span>
        <span class="card-swatch-row">${item.colors.slice(0,4).map(([, ,hex])=>`<i style="--swatch:${hex}"></i>`).join("")}</span>
      </div>
      ${heartButton(item.id,"collection")}
      <div class="card-copy" data-open-collection="${item.id}" role="button" tabindex="0">
        <div class="card-title-row"><h3>${localized(item,"name")}</h3><span class="card-arrow" aria-hidden="true">↗</span></div>
        <p>${localized(item,"subtitle")}</p>
        <div class="card-meta"><span>${term(localized(item,"material"))}</span><span>${item.colors.length} ${t("colors")}</span></div>
      </div>
    </article>`;
  }
  function textureCard(item) {
    return `<article class="texture-card">
      <div class="${textureClasses(item.id)} texture-card-art" data-texture-detail="${item.id}" role="button" tabindex="0" aria-label="${t("details")}: ${localized(item,"name")}"><span class="texture-edition">MATERIAL STUDY · ${item.category.toUpperCase()}</span><span class="texture-open" aria-hidden="true">↗</span></div>
      ${heartButton(item.id,"texture")}
      <div class="texture-card-copy"><span class="texture-category">${term(item.category)}</span><h3>${localized(item,"name")}</h3><p>${localized(item,"description")}</p><button class="inline-action" type="button" data-copy-prompt="${item.id}" data-prompt-kind="texture">${t("copyPrompt")} <span>↗</span></button></div>
    </article>`;
  }
  function itemMatches(item, isTexture = false) {
    const query = $("#search-input").value.trim().toLowerCase();
    const color = $("#color-filter").value;
    const material = $("#material-filter").value;
    const mood = $("#mood-filter").value;
    const application = $("#application-filter").value;
    if (isTexture) {
      const haystack = [item.name,item.fa,item.category,term(item.category),item.description,localized(item,"description"),item.prompt].join(" ").toLowerCase();
      return (!query || haystack.includes(query)) && (!material || item.category === material) && (!selectedStyle || item.category === selectedStyle);
    }
    const text = [item.name,item.fa,item.subtitle,item.subtitleFa,item.description,item.descriptionFa,localized(item,"subtitle"),localized(item,"description"),item.material,item.finish,item.style,item.mood,item.family,...item.tags,...item.applications].join(" ").toLowerCase();
    return (!query || text.includes(query)) && (!color || item.family === color) && (!material || item.material === material) &&
      (!mood || item.mood === mood) && (!application || item.applications.includes(application)) && (!selectedStyle || item.style === selectedStyle);
  }
  function render() {
    const grid = $("#collection-grid");
    const isTexture = view === "textures";
    const isFavorite = view === "favorites";
    const all = isTexture ? textures.filter((item) => itemMatches(item, true)) : collections.filter((item) => itemMatches(item));
    let result = all.slice();
    if (isFavorite) result = collections.filter((item) => savedCollections.includes(item.id) && itemMatches(item));
    if (!isTexture && $("#sort-select").value === "recent") result.sort((a,b)=>b.added-a.added);
    if (!isTexture && $("#sort-select").value === "popular") result.sort((a,b)=>b.popularity-a.popularity);
    if (!isTexture && $("#sort-select").value === "alphabetical") result.sort((a,b)=>a.name.localeCompare(b.name));
    let markup = result.map(isTexture ? textureCard : collectionCard).join("");
    if (isFavorite) {
      const favorites = textures.filter((item)=>savedTextures.includes(item.id) && itemMatches(item,true));
      const count = result.length + favorites.length;
      markup = `<div class="favorites-subheading"><h3>${t("savedCollections")}</h3><span>${result.length}</span></div>${result.map(collectionCard).join("")}<div class="favorites-subheading texture-fav-heading"><h3>${t("savedTextures")}</h3><span>${favorites.length}</span></div><div class="texture-favorites-grid">${favorites.map(textureCard).join("")}</div>`;
      if (!count) markup = `<div class="favorites-empty"><span aria-hidden="true">♡</span><h3>${t("favoritesEmpty")}</h3><p>${t("emptyFavorites")}</p></div>`;
    }
    grid.innerHTML = markup;
    grid.classList.toggle("texture-grid-view", isTexture);
    grid.classList.toggle("favorites-view", isFavorite);
    $("#empty-state").hidden = isFavorite || result.length > 0;
    $("#result-count").textContent = `${isFavorite ? result.length + savedTextures.filter((id)=>textures.some((item)=>item.id===id)).length : all.length} ${isTexture ? t("materials") : t("collections")}`;
    $("#view-title").textContent = isFavorite ? t("favoritesTitle") : isTexture ? t("textureTitle") : t("collectionTitle");
    $("#color-filter").parentElement.hidden = isTexture || isFavorite;
    $("#mood-filter").parentElement.hidden = isTexture || isFavorite;
    $("#application-filter").parentElement.hidden = isTexture || isFavorite;
    $("#sort-select").parentElement.hidden = isTexture || isFavorite;
    $("#material-filter").innerHTML = `<option value="">${isTexture ? t("allCategories") : t("allMaterials")}</option>` + (isTexture ? unique(textures.map((item)=>item.category)) : unique(collections.map((item)=>item.material))).map((value)=>`<option value="${escapeHtml(value)}">${escapeHtml(term(value))}</option>`).join("");
    $("#material-filter").value = state.filters.material;
    $("#active-filter-note").hidden = !selectedStyle;
    $("#active-filter-note").innerHTML = selectedStyle ? `<span>${t("filterStyle")}: <strong>${escapeHtml(term(selectedStyle))}</strong></span><button type="button" id="clear-style">×</button>` : "";
    updateCount();
  }
  const state = { filters:{material:""} };
  function updateCount() {
    $("#favorite-count").textContent = new Intl.NumberFormat(language === "fa" ? "fa-IR" : "en").format(savedCollections.length + savedTextures.length);
  }
  function unique(values) { return Array.from(new Set(values)).sort((a,b)=>a.localeCompare(b)); }
  function escapeHtml(value) {
    return String(value).replace(/[&<>"']/g,(character)=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[character]));
  }
  function populateFilters() {
    const fill = (selector, values, firstLabel) => {
      const select = $(selector);
      select.innerHTML = `<option value="">${firstLabel}</option>` + unique(values).map((value)=>`<option value="${escapeHtml(value)}">${escapeHtml(term(value))}</option>`).join("");
    };
    fill("#color-filter",collections.map((item)=>item.family),t("allColors"));
    fill("#material-filter",collections.map((item)=>item.material),t("allMaterials"));
    fill("#mood-filter",collections.map((item)=>item.mood),t("allMoods"));
    fill("#application-filter",collections.flatMap((item)=>item.applications),t("allApplications"));
    renderStyles();
  }
  function renderStyles() {
    const values = view === "textures" ? unique(textures.map((item)=>item.category)) : unique(collections.map((item)=>item.style));
    $("#style-filters").innerHTML = values.map((value)=>`<button type="button" class="style-chip${selectedStyle===value?" active":""}" data-style="${escapeHtml(value)}">${escapeHtml(term(value))}</button>`).join("");
  }
  function switchView(next) {
    view = next;
    $$(".nav-link").forEach((button)=>button.classList.toggle("active",button.dataset.view===view));
    selectedStyle = "";
    renderStyles();
    render();
  }
  function openCollection(id) {
    const item = collections.find((entry)=>entry.id===id);
    if (!item) return;
    const details = item.colors.map(([role,name,hex])=>{
      const values = hexDetails(hex);
      return `<article class="color-spec"><span class="color-chip" style="--color:${hex}" aria-label="${hex}"></span><div class="color-label"><span class="color-role">${t(colorRole(role))}</span><strong>${name}</strong></div><div class="color-values"><button type="button" data-copy-value="${hex}" aria-label="Copy ${hex}">${hex}</button><button type="button" data-copy-value="rgb(${values.rgb})" aria-label="Copy RGB ${values.rgb}">RGB ${values.rgb}</button><button type="button" data-copy-value="hsl(${values.hsl})" aria-label="Copy HSL ${values.hsl}">HSL ${values.hsl}</button></div></article>`;
    }).join("");
    const texture = textureFor(item);
    const apps = item.applications.map((application)=>`<li>${term(application)}</li>`).join("");
    $("#detail-content").innerHTML = `<div class="detail-hero"><div class="detail-art ${textureClasses(item.texture)}">${item.image ? `<img class="detail-art-image" src="${item.image}" alt="${localized(item,"name")}">` : cupMarkup(item,true)}<span class="detail-art-label"><span lang="en" dir="ltr">MATERIAL STUDY</span> <i>·</i> <span class="detail-art-finish" dir="${language==="fa"?"rtl":"ltr"}">${term(item.finish)}</span></span></div><div class="detail-intro"><span class="detail-kicker">${term(item.material)} <i>·</i> ${term(item.style)}</span><h2>${localized(item,"name")}</h2><p class="detail-subtitle">${localized(item,"subtitle")}</p><p class="detail-description">${localized(item,"description")}</p><button type="button" class="outline-button" data-copy-palette="${item.id}">${t("copyPalette")} <span>↗</span></button> ${heartButton(item.id,"collection")}</div></div>
      <div class="detail-body">
        <section class="detail-section"><div class="detail-section-heading"><div><span class="section-number">01</span><h3>${t("palette")}</h3></div><span>${item.colors.length} ${t("colors")}</span></div><div class="color-specs">${details}</div></section>
        <section class="detail-section"><div class="detail-section-heading"><div><span class="section-number">02</span><h3>${t("texturePrompt")}</h3></div><button type="button" class="text-button" data-copy-prompt="${item.id}" data-prompt-kind="collection">↗ ${t("copyPrompt")}</button></div><p class="prompt-intro">${item.image ? term(item.finish) : texture ? localized(texture,"description") : item.finish}</p><textarea id="editable-prompt" class="prompt-editor" aria-label="${t("texturePrompt")}">${item.prompt}</textarea></section>
        <section class="detail-columns"><div class="detail-section"><div class="detail-section-heading"><div><span class="section-number">03</span><h3>${t("applications")}</h3></div></div><ul class="application-list">${apps}</ul></div><div class="detail-section"><div class="detail-section-heading"><div><span class="section-number">04</span><h3>${t("designTokens")}</h3></div><button type="button" class="text-button" data-copy-css="${item.id}">${t("copyCss")} ↗</button></div><pre class="css-preview"><code>${escapeHtml(collectionCss(item))}</code></pre></div></section>
        <div class="detail-tags">${item.tags.map((tag)=>`<span>#${tag}</span>`).join("")}</div>
      </div>`;
    const dialog = $("#detail-dialog");
    if (!dialog.open) dialog.showModal();
  }
  function openTexture(id) {
    const item = textures.find((entry)=>entry.id===id);
    if (!item) return;
    $("#detail-content").innerHTML = `<div class="texture-detail-hero"><div class="${textureClasses(item.id)} texture-detail-art"><span class="texture-edition"><span lang="en" dir="ltr">MATERIAL STUDY</span> <i>·</i> <span class="detail-art-finish" dir="${language==="fa"?"rtl":"ltr"}">${term(item.category)}</span></span></div><div class="detail-intro"><span class="detail-kicker">${term(item.category)}</span><h2>${localized(item,"name")}</h2><p class="detail-description">${localized(item,"description")}</p>${heartButton(item.id,"texture")}</div></div><div class="detail-body"><section class="detail-section"><div class="detail-section-heading"><div><span class="section-number">01</span><h3>${t("texturePrompt")}</h3></div><button type="button" class="text-button" data-copy-prompt="${item.id}" data-prompt-kind="texture">↗ ${t("copyPrompt")}</button></div><textarea id="editable-prompt" class="prompt-editor" aria-label="${t("texturePrompt")}">${item.prompt}</textarea></section></div>`;
    $("#detail-dialog").showModal();
  }
  function toggleSaved(id, type) {
    const list = savedSet(type);
    const index = list.indexOf(id);
    if (index >= 0) list.splice(index,1);
    else list.push(id);
    persistSaved(type);
    showToast(index >= 0 ? t("removedFavorite") : t("addedFavorite"));
    render();
    if ($("#detail-dialog").open) {
      const current = $("#detail-content .heart-button");
      if (current && current.dataset.id === id) {
        current.classList.toggle("is-saved",index < 0);
        current.setAttribute("aria-pressed",String(index < 0));
        current.setAttribute("aria-label",index < 0 ? t("remove") : t("save"));
        current.querySelector("span").textContent = index < 0 ? "♥" : "♡";
      }
    }
  }
  function updateLanguage() {
    document.documentElement.lang = language;
    document.documentElement.dir = language === "fa" ? "rtl" : "ltr";
    document.title = language === "fa" ? "CREMA Studio — بوتیک رنگ و بافت" : "CREMA Studio — Colour & Texture Boutique";
    $("#language-toggle").innerHTML = language === "fa" ? "EN <span>↗</span>" : "فا <span>↗</span>";
    $$("[data-i18n]").forEach((element)=>{ if(element.dataset.i18n!=="navFavorites") element.innerHTML = t(element.dataset.i18n); });
    $(".nav-link[data-view='favorites']").innerHTML = `${t("navFavorites")} <span id="favorite-count" class="count">0</span>`;
    $$("[data-i18n-placeholder]").forEach((element)=>{ element.placeholder = t(element.dataset.i18nPlaceholder); });
    $("#search-input").setAttribute("aria-label",t("search"));
    $("#color-filter").setAttribute("aria-label",t("filterColor"));
    $("#material-filter").setAttribute("aria-label",t("filterMaterial"));
    $("#mood-filter").setAttribute("aria-label",t("filterMood"));
    $("#application-filter").setAttribute("aria-label",t("filterApplication"));
    $("#sort-select").setAttribute("aria-label",t("sort"));
    $("#empty-state").querySelector("h3").textContent = t("emptyTitle");
    $("#empty-state").querySelector("p").textContent = t("emptyText");
    $("#clear-filters").textContent = t("clearFilters");
    populateFilters();
    render();
  }
  function clearFilters() {
    $("#search-input").value = "";
    $("#color-filter").value = "";
    $("#material-filter").value = "";
    $("#mood-filter").value = "";
    $("#application-filter").value = "";
    selectedStyle = "";
    renderStyles();
    render();
  }
  $$(".nav-link").forEach((button)=>button.addEventListener("click",()=>switchView(button.dataset.view)));
  $("#language-toggle").addEventListener("click",()=>{language=language==="fa"?"en":"fa";updateLanguage();});
  $("#search-input").addEventListener("input",render);
  ["#color-filter","#mood-filter","#application-filter","#sort-select"].forEach((selector)=>$(selector).addEventListener("change",render));
  $("#material-filter").addEventListener("change",(event)=>{state.filters.material=event.target.value;render();});
  $("#style-filters").addEventListener("click",(event)=>{
    const button=event.target.closest("[data-style]");
    if (!button) return;
    selectedStyle=selectedStyle===button.dataset.style?"":button.dataset.style;
    renderStyles();render();
  });
  $("#active-filter-note").addEventListener("click",(event)=>{if(event.target.id==="clear-style"){selectedStyle="";renderStyles();render();}});
  $("#clear-filters").addEventListener("click",clearFilters);
  $("#collection-grid").addEventListener("click",async(event)=>{
    const save=event.target.closest("[data-save]");
    if(save){event.stopPropagation();toggleSaved(save.dataset.id,save.dataset.save);return;}
    const opener=event.target.closest("[data-open-collection]");
    if(opener){openCollection(opener.dataset.openCollection);return;}
    const texture=event.target.closest("[data-texture-detail]");
    if(texture){openTexture(texture.dataset.textureDetail);return;}
    const value=event.target.closest("[data-copy-prompt]");
    if(value){const item=value.dataset.promptKind==="texture"?textures.find((entry)=>entry.id===value.dataset.copyPrompt):collections.find((entry)=>entry.id===value.dataset.copyPrompt);if(item)await copy(item.prompt,t("copyPrompt"));return;}
  });
  $("#collection-grid").addEventListener("keydown",(event)=>{
    if((event.key==="Enter"||event.key===" ")&&event.target.matches("[data-open-collection],[data-texture-detail]")){event.preventDefault();const element=event.target; element.dataset.openCollection?openCollection(element.dataset.openCollection):openTexture(element.dataset.textureDetail);}
  });
  $("#detail-content").addEventListener("click",async(event)=>{
    const save=event.target.closest("[data-save]");
    if(save){toggleSaved(save.dataset.id,save.dataset.save);return;}
    const code=event.target.closest("[data-copy-value]");
    if(code){await copy(code.dataset.copyValue,t("copiedCode"));return;}
    const prompt=event.target.closest("[data-copy-prompt]");
    if(prompt){await copy($("#editable-prompt")?.value||"",t("copyPrompt"));return;}
    const palette=event.target.closest("[data-copy-palette]");
    if(palette){const item=collections.find((entry)=>entry.id===palette.dataset.copyPalette);if(item)await copy(item.colors.map(([role,name,hex])=>`${t(colorRole(role))} · ${name}: ${hex}`).join("\n"),t("copyPalette"));return;}
    const css=event.target.closest("[data-copy-css]");
    if(css){const item=collections.find((entry)=>entry.id===css.dataset.copyCss);if(item)await copy(collectionCss(item),t("copyCss"));}
  });
  $(".dialog-close").addEventListener("click",()=>$("#detail-dialog").close());
  $("#detail-dialog").addEventListener("click",(event)=>{if(event.target===$("#detail-dialog"))$("#detail-dialog").close();});
  document.addEventListener("keydown",(event)=>{if((event.ctrlKey||event.metaKey)&&event.key.toLowerCase()==="k"){event.preventDefault();$("#search-input").focus();}});
  document.addEventListener("visibilitychange",()=>document.body.classList.toggle("tab-hidden",document.hidden));
  updateLanguage();
})();
