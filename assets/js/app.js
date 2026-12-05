(function(){
'use strict';
/* ---------- helpers ---------- */
var $=function(s,c){return (c||document).querySelector(s);};
var $$=function(s,c){return Array.prototype.slice.call((c||document).querySelectorAll(s));};
var clamp=function(v,a,b){return Math.max(a,Math.min(b,v));};
var lerp=function(a,b,t){return a+(b-a)*t;};
function rng(seed){var s=seed>>>0;return function(){s=(s+0x6D2B79F5)>>>0;var t=Math.imul(s^(s>>>15),1|s);t=(t+Math.imul(t^(t>>>7),61|t))^t;return((t^(t>>>14))>>>0)/4294967296;};}
var mqReduce=window.matchMedia('(prefers-reduced-motion: reduce)');
var reduced=mqReduce.matches;
var finePointer=window.matchMedia('(pointer: fine)').matches;
var fxEnabled=finePointer&&!reduced;
var hasIO='IntersectionObserver' in window;

/* ---------- translations ---------- */
var I18N={
en:{
"meta.title":"Taha Semi Akalın | Software Developer & AI Portfolio",
"meta.desc":"Explore the software development projects, AI experiments, technical skills, and work of Taha Semi Akalın.",
"nav.home":"HOME","nav.about":"ABOUT","nav.skills":"SKILLS","nav.projects":"PROJECTS","nav.experiments":"EXPERIMENTS","nav.contact":"CONTACT",
"a11y.skip":"Skip to content","a11y.nav":"Primary navigation","a11y.github":"GitHub profile (opens in a new tab)","a11y.linkedin":"LinkedIn profile (opens in a new tab)","a11y.menuOpen":"Open menu","a11y.menuClose":"Close menu","a11y.menu":"Site menu","a11y.stamp":"Open to internship, Summer 2027",
"hero.eyebrow":"IT STUDENT / AI ENTHUSIAST",
"hero.tagline":"BUILDING <mark>IDEAS</mark> INTO DIGITAL SOLUTIONS.",
"hero.intro":"I'm Taha Semi Akalın — a student developer exploring <b>software engineering</b>, <b>artificial intelligence</b> and modern technologies.",
"hero.status":"Open to Internship — Summer 2027","hero.ctaProjects":"VIEW PROJECTS","hero.ctaContact":"GET IN TOUCH","hero.scroll":"SCROLL",
"stamp.text":"OPEN TO INTERNSHIP • SUMMER 2027 •",
"mq.1":"SOFTWARE ENGINEERING","mq.2":"ARTIFICIAL INTELLIGENCE",
"about.title":"ABOUT","about.sub":"The person behind the code.",
"about.p1":"Hi, I'm <b>Taha Semi Akalın</b>, a student developer interested in <b>software engineering</b>, <b>artificial intelligence</b> and building practical technology solutions.",
"about.p2":"I enjoy exploring how software works, experimenting with new technologies and turning ideas into <b>working projects</b>. My experience includes desktop application development, Python programming, machine learning experiments, web technologies and AI-powered workflows.",
"about.p3":"I'm continuously improving my technical skills through personal projects and hands-on experimentation. My long-term goal is to build useful products, become an AI and software engineer, and eventually establish <b>my own technology company</b>.",
"about.foot":"still learning, always building.",
"spec.role":"ROLE","spec.focus":"FOCUS","spec.edu":"EDUCATION","spec.status":"STATUS","spec.goal":"GOAL",
"about.role":"student developer","about.focus1":"software engineering","about.focus2":"artificial intelligence","about.edu":"IT · 11th grade","about.statusV":"open to internship — summer 2027","about.goal":"build useful products",
"about.f1":"FEATURED PROJECTS","about.f2":"TOOLS & TECHNOLOGIES","about.f3":"INTERNSHIP TARGET",
"skills.title":"TECHNICAL SKILLS","skills.sub":"An honest map of what I use, what I'm exploring, and what I know from coursework.","skills.filter":"FILTER:","skills.all":"ALL","skills.work":"WORKING WITH","skills.explore":"EXPLORING","skills.familiar":"FAMILIAR",
"skills.cat1":"PROGRAMMING LANGUAGES","skills.cat1d":"The languages I write code in.","skills.cat2":"FRAMEWORKS & DEVELOPMENT","skills.cat2d":"From desktop applications to deployment.","skills.cat3":"PYTHON ECOSYSTEM","skills.cat3d":"Data, machine learning and automation tooling.","skills.cat4":"ARTIFICIAL INTELLIGENCE","skills.cat4d":"Where most of my curiosity lives.","skills.cat5":"DEVELOPMENT ENVIRONMENT","skills.cat5d":"My daily setup.",
"skills.tRest":"REST API Integration","skills.tWeb":"Web Application Development","skills.tLlm":"Large Language Models (LLMs)","skills.tLocal":"Local AI Model Experimentation","skills.tPrompt":"Prompt Engineering","skills.tMl":"Machine Learning","skills.tFlow":"AI-powered Workflows","skills.tTts":"Text-to-Speech Technologies","skills.tGen":"AI Image and Video Generation","skills.tQwen":"Qwen Models",
"proj.title":"FEATURED PROJECTS","proj.sub":"Real projects with honest status — from coursework to research.","proj.objective":"OBJECTIVE →","proj.details":"TECHNICAL DETAILS","proj.s1":"PERSONAL PROJECT","proj.s2":"COURSEWORK","proj.s3":"PROTOTYPE","proj.s4":"STUDY","proj.s5":"EXPERIMENTAL","proj.d1":"DESKTOP","proj.d2":"DESKTOP · API","proj.d3":"WEB · AI","proj.d4":"ML · PYTHON","proj.d5":"RESEARCH · PYTHON",
"p1.title":"AKIŞ — SPEED READING APPLICATION","p1.desc":"A desktop application I designed and developed to make reading more structured and focused.","p1.goal":"Turn reading into a more structured, focused and deliberate practice.","p1.b1":"Designed and built independently as my own project.","p1.b2":"A native desktop application, focused on the reading experience.","p1.b3":"The core idea: reduce distraction and give reading a controlled, steady flow.","p1.cap":"FOCUSED READING FLOW — CONCEPT, NOT A SCREENSHOT","p1.tag":"DESKTOP APPLICATION",
"p2.desc":"A Windows Forms weather application developed as part of my Object-Oriented Programming coursework.","p2.goal":"Bring current weather, a five-day forecast and a map together in one desktop app.","p2.b1":"Three main sections: Current Weather, 5-Day Forecast and Map.","p2.b2":"Live weather data through the OpenWeather REST API.","p2.b3":"Local data storage with SQLite.","p2.b4":"Built with C# on .NET Framework 4.8 using Windows Forms.","p2.cap":"ABSTRACT ILLUSTRATION — NOT A SCREENSHOT","p2.tab1":"CURRENT","p2.tab2":"5-DAY","p2.tab3":"MAP",
"p3.title":"TEDX & EDUCATIONAL TALKS SUMMARIZER","p3.desc":"A Python-based web application prototype that transforms educational talks and TEDx content into accessible summaries.","p3.goal":"Make long-form educational content faster to absorb.","p3.b1":"Retrieves video content with yt-dlp.","p3.b2":"AI-based summarization workflows condense the talk.","p3.b3":"Summaries are presented through interactive cards.","p3.b4":"Versioned on GitHub and deployed via Vercel.","p3.cap":"PIPELINE CONCEPT — NOT A SCREENSHOT","p3.note":"PROTOTYPE — NOT A COMPLETED COMMERCIAL PRODUCT.","p3.n1":"VIDEO","p3.n4":"CARDS","p3.s1":"source","p3.s2":"retrieve","p3.s3":"summarize","p3.s4":"present",
"p4.title":"MACHINE LEARNING CLASSIFICATION EXPERIMENTS","p4.desc":"A machine learning classification study comparing four algorithms on two classic datasets.","p4.goal":"Understand how different algorithms approach the same classification problem.","p4.b1":"Datasets: Iris and Breast Cancer.","p4.b2":"Algorithms: Logistic Regression, Decision Tree, Random Forest and SVM.","p4.b3":"Focus on comparing approaches and behaviour — not on chasing benchmark scores.","p4.cap":"DECISION BOUNDARY — CONCEPTUAL",
"p5.title":"EXPERIMENTAL ALGORITHMIC TRADING RESEARCH","p5.desc":"An experimental analysis and backtesting project in Python, exploring technical analysis concepts inspired by ICT methodologies.","p5.goal":"Detect market structures, generate signals and evaluate them on historical data.","p5.b1":"Concepts: Fair Value Gap (FVG), Order Block (OB) and Liquidity Sweep.","p5.b2":"Signal generation with a historical backtesting pipeline.","p5.b3":"Environment: Python 3.11.9 on WSL Ubuntu, using TradingView market data.","p5.cap":"ABSTRACT CHART — NOT MARKET DATA","p5.log":"BACKTEST LOG · EXPERIMENTAL","p5.warn":"These are experimental historical backtest results based on only 3 executed trades. They are not live trading performance, not a validated strategy, and not investment advice.",
"p5.st1":"DETECTED FVG","p5.st2":"ORDER BLOCKS","p5.st3":"LIQUIDITY SWEEPS","p5.st4":"GENERATED SIGNALS","p5.st5":"EXECUTED TRADES","p5.st6":"INITIAL BALANCE","p5.st7":"FINAL BALANCE","p5.st8":"HISTORICAL RETURN","p5.st9":"SHARPE RATIO","p5.st10":"MAX DRAWDOWN","p5.st11":"WIN RATE",
"pl.chip":"CASE STUDY · BUILT","pl.domain":"FULL-STACK · TYPESCRIPT",
"pl.title":"PROOFLINE — EVIDENCE-DRIVEN STARTUP VALIDATION LAB",
"pl.one":"A validation lab that replaces the one-shot AI verdict on a startup idea with a Bayesian Conviction Score that moves as real evidence arrives.",
"pl.desc":"Every logged experiment result runs a Beta-Binomial update, writes a snapshot and re-animates the ring and timeline; kill criteria can override the average. Pivots are rescored by the same engine before you accept them.",
"pl.role":"My role: product vision, requirements and architecture decisions are mine; implementation was produced with AI-assisted pair-programming and verified by the test suite below.",
"pl.caseBtn":"READ THE CASE STUDY","pl.featH":"BUILT FEATURES","pl.archH":"ARCHITECTURE","pl.roadH":"ROADMAP","pl.roadChip":"NOT BUILT YET",
"pl.hypH":"HYPOTHESIS PANEL","pl.lightChip":"LIGHT THEME","pl.testH":"TEST EVIDENCE",
"pl.hypTitle":"Hypothesis","pl.hypCount":"10 hypotheses",
"pl.h1s":"Merchants feel monthly-close pain acutely and unprompted.",
"pl.h1k":"Kill criteria: ≤4 of 12 interviewees describe the pain without prompting.",
"pl.h2s":"Merchants will pay real money to remove reconciliation risk.",
"pl.h2k":"Kill criteria: ≤3 of 12 founding offers convert to a paid deposit.",
"pl.testNote":"Unit suite: 16 files / 79 tests. End-to-end: 6 tests, 1 worker, desktop 1440×900 + Pixel 5 — 6/6 passed.",
"pl.archAria":"Architecture: UI and evidence logging feed a pure TypeScript scoring core, backed by Drizzle with a SQLite to Postgres mirror, an LLM adapter and a pdf-lib export path.",
"pl.a1":"UI · TR/EN · 2 THEMES","pl.a2":"SCORING CORE · PURE TS","pl.a3":"DRIZZLE · 13 TABLES","pl.a4":"LLM ADAPTER","pl.a5":"EXPORT · pdf-lib","pl.a6":"EVIDENCE LOGGING",
"exp.title":"EXPERIMENTS & RESEARCH","exp.sub":"Ongoing exploration — research notes, not finished products.","exp.chip":"RESEARCH",
"exp.e1t":"LOCAL LLM EXPERIMENTS","exp.e1d":"Running and testing local language models with Ollama; experimented with models such as Qwen 27B.","exp.e2t":"AI AUTOMATION WORKFLOWS","exp.e2d":"Exploring AI-assisted automation workflows and integrations.","exp.e3t":"TTS EXPERIMENTS","exp.e3d":"Researching and testing text-to-speech technologies such as Kokoro TTS.","exp.e4t":"AI IMAGE & VIDEO GENERATION","exp.e4d":"Experimenting with AI-powered image and video generation tools.","exp.e5t":"WEB & API EXPERIMENTS","exp.e5d":"Small experiments with web applications, API integration and software prototypes.",
"edu.title":"EDUCATION & DIRECTION","edu.sub":"Where I am now — and where I'm heading.","edu.track":"Information Technologies · Anatolian Technical Program","edu.n1":"English preparatory education","edu.n1s":"COMPLETED","edu.n2":"11th Grade — Information Technologies","edu.n2s":"CURRENT","edu.n3":"40-day mandatory internship","edu.n3s":"PLANNED · SUMMER 2027","edu.goals":"WORKING TOWARD","edu.goalsNote":"Fields I'm aiming for — future goals, not current titles.","edu.g1":"AI ENGINEERING","edu.g2":"SOFTWARE ENGINEERING","edu.g3":"WEB DEVELOPMENT","edu.g4":"EMBEDDED SYSTEMS","edu.intTitle":"OPEN TO INTERNSHIP — SUMMER 2027","edu.intDesc":"I'm looking for a 40-day mandatory internship during Summer 2027.","edu.intLabel":"INTERESTS","edu.intFields":"Software Development · Artificial Intelligence · Hardware & Embedded Systems","edu.intCta":"LET'S TALK",
"con.title":"LET'S BUILD SOMETHING.","con.desc":"No forms, no middlemen — reach me directly on <b>GitHub</b>, <b>LinkedIn</b> or <b>email</b>. Internship opportunities, project ideas and technical conversations are all welcome.","con.ghd":"Code, projects & experiments","con.lid":"Professional profile & messages","con.mail":"Email","con.maild":"Write me directly — internships & collaboration","con.note":"AVAILABILITY",
"foot.tag":"Software & AI Portfolio","foot.built":"Designed & built as a single HTML file — vanilla JS, no frameworks.","foot.top":"BACK TO TOP"
},
tr:{
"meta.title":"Taha Semi Akalın | Yazılım Geliştirici & Yapay Zeka Portfolyosu",
"meta.desc":"Taha Semi Akalın'ın yazılım geliştirme projelerini, yapay zeka deneylerini, teknik becerilerini ve çalışmalarını keşfedin.",
"nav.home":"ANA SAYFA","nav.about":"HAKKIMDA","nav.skills":"YETENEKLER","nav.projects":"PROJELER","nav.experiments":"DENEYLER","nav.contact":"İLETİŞİM",
"a11y.skip":"İçeriğe geç","a11y.nav":"Ana gezinme","a11y.github":"GitHub profili (yeni sekmede açılır)","a11y.linkedin":"LinkedIn profili (yeni sekmede açılır)","a11y.menuOpen":"Menüyü aç","a11y.menuClose":"Menüyü kapat","a11y.menu":"Site menüsü","a11y.stamp":"Staja açık, Yaz 2027",
"hero.eyebrow":"BİLİŞİM ÖĞRENCİSİ / YAPAY ZEKA MERAKLISI",
"hero.tagline":"FİKİRLERİ <mark>DİJİTAL ÇÖZÜMLERE</mark> DÖNÜŞTÜRÜYORUM.",
"hero.intro":"Ben Taha Semi Akalın — <b>yazılım mühendisliğini</b>, <b>yapay zekayı</b> ve modern teknolojileri keşfeden bir öğrenci geliştiriciyim.",
"hero.status":"Staja Açık — Yaz 2027","hero.ctaProjects":"PROJELERİ GÖR","hero.ctaContact":"İLETİŞİME GEÇ","hero.scroll":"KAYDIR",
"stamp.text":"STAJA AÇIK • YAZ 2027 •",
"mq.1":"YAZILIM MÜHENDİSLİĞİ","mq.2":"YAPAY ZEKA",
"about.title":"HAKKIMDA","about.sub":"Kodun arkasındaki kişi.",
"about.p1":"Merhaba, ben <b>Taha Semi Akalın</b>. <b>Yazılım mühendisliği</b>, <b>yapay zeka</b> ve pratik teknoloji çözümleri geliştirmekle ilgilenen bir öğrenci geliştiriciyim.",
"about.p2":"Yazılımın nasıl çalıştığını incelemeyi, yeni teknolojileri denemeyi ve fikirleri <b>çalışan projelere</b> dönüştürmeyi seviyorum. Deneyimlerim masaüstü uygulama geliştirme, Python programlama, makine öğrenmesi deneyleri, web teknolojileri ve yapay zeka destekli iş akışlarını kapsıyor.",
"about.p3":"Kişisel projeler ve uygulamalı denemelerle teknik becerilerimi sürekli geliştiriyorum. Uzun vadeli hedefim faydalı ürünler geliştirmek, bir yapay zeka ve yazılım mühendisi olmak ve ileride <b>kendi teknoloji şirketimi</b> kurmak.",
"about.foot":"hâlâ öğreniyorum, hep geliştiriyorum.",
"spec.role":"ROL","spec.focus":"ODAK","spec.edu":"EĞİTİM","spec.status":"DURUM","spec.goal":"HEDEF",
"about.role":"öğrenci geliştirici","about.focus1":"yazılım mühendisliği","about.focus2":"yapay zeka","about.edu":"Bilişim · 11. sınıf","about.statusV":"staja açık — yaz 2027","about.goal":"faydalı ürünler geliştirmek",
"about.f1":"ÖNE ÇIKAN PROJE","about.f2":"ARAÇ & TEKNOLOJİ","about.f3":"STAJ HEDEFİ",
"skills.title":"TEKNİK YETENEKLER","skills.sub":"Kullandığım, keşfettiğim ve derslerde öğrendiğim teknolojilerin dürüst bir haritası.","skills.filter":"FİLTRE:","skills.all":"TÜMÜ","skills.work":"KULLANIYORUM","skills.explore":"KEŞFEDİYORUM","skills.familiar":"AŞİNAYIM",
"skills.cat1":"PROGRAMLAMA DİLLERİ","skills.cat1d":"Kod yazarken kullandığım diller.","skills.cat2":"FRAMEWORK VE GELİŞTİRME","skills.cat2d":"Masaüstü uygulamalardan yayına almaya.","skills.cat3":"PYTHON EKOSİSTEMİ","skills.cat3d":"Veri, makine öğrenmesi ve otomasyon araçları.","skills.cat4":"YAPAY ZEKA","skills.cat4d":"Merakımın büyük kısmının yaşadığı alan.","skills.cat5":"GELİŞTİRME ORTAMI","skills.cat5d":"Günlük çalışma ortamım.",
"skills.tRest":"REST API Entegrasyonu","skills.tWeb":"Web Uygulaması Geliştirme","skills.tLlm":"Büyük Dil Modelleri (LLM)","skills.tLocal":"Yerel Yapay Zeka Model Deneyleri","skills.tPrompt":"Prompt Mühendisliği","skills.tMl":"Makine Öğrenmesi","skills.tFlow":"Yapay Zeka Destekli İş Akışları","skills.tTts":"Metni Sese Dönüştürme (TTS)","skills.tGen":"Yapay Zeka Görsel ve Video Üretimi","skills.tQwen":"Qwen Modelleri",
"proj.title":"ÖNE ÇIKAN PROJELER","proj.sub":"Dürüst durumlarıyla gerçek projeler — ders ödevlerinden araştırmaya.","proj.objective":"AMAÇ →","proj.details":"TEKNİK DETAYLAR","proj.s1":"KİŞİSEL PROJE","proj.s2":"DERS PROJESİ","proj.s3":"PROTOTİP","proj.s4":"ÇALIŞMA","proj.s5":"DENEYSEL","proj.d1":"MASAÜSTÜ","proj.d2":"MASAÜSTÜ · API","proj.d3":"WEB · YZ","proj.d4":"ML · PYTHON","proj.d5":"ARAŞTIRMA · PYTHON",
"p1.title":"AKIŞ — HIZLI OKUMA UYGULAMASI","p1.desc":"Okumayı daha yapılandırılmış ve odaklı hale getirmek için tasarlayıp geliştirdiğim bir masaüstü uygulaması.","p1.goal":"Okumayı daha yapılandırılmış, odaklı ve bilinçli bir pratiğe dönüştürmek.","p1.b1":"Kendi projem olarak bağımsız şekilde tasarlanıp geliştirildi.","p1.b2":"Okuma deneyimine odaklanan yerel bir masaüstü uygulaması.","p1.b3":"Temel fikir: dikkat dağıtıcıları azaltmak ve okumaya kontrollü, istikrarlı bir akış kazandırmak.","p1.cap":"ODAKLI OKUMA AKIŞI — KONSEPT, EKRAN GÖRÜNTÜSÜ DEĞİL","p1.tag":"MASAÜSTÜ UYGULAMASI",
"p2.desc":"Nesne Yönelimli Programlama dersim kapsamında geliştirdiğim bir Windows Forms hava durumu uygulaması.","p2.goal":"Güncel hava durumunu, beş günlük tahmini ve haritayı tek bir masaüstü uygulamasında birleştirmek.","p2.b1":"Üç ana bölüm: Güncel Hava, 5 Günlük Tahmin ve Harita.","p2.b2":"OpenWeather REST API üzerinden canlı hava verisi.","p2.b3":"SQLite ile yerel veri depolama.","p2.b4":".NET Framework 4.8 üzerinde C# ve Windows Forms ile geliştirildi.","p2.cap":"SOYUT ÇİZİM — EKRAN GÖRÜNTÜSÜ DEĞİL","p2.tab1":"GÜNCEL","p2.tab2":"5 GÜNLÜK","p2.tab3":"HARİTA",
"p3.title":"TEDX VE EĞİTİCİ KONUŞMA ÖZETLEYİCİSİ","p3.desc":"Eğitici konuşmaları ve TEDx içeriklerini erişilebilir özetlere dönüştüren Python tabanlı bir web uygulaması prototipi.","p3.goal":"Uzun eğitici içeriklerin daha hızlı özümsenmesini sağlamak.","p3.b1":"Video içeriğini yt-dlp ile alır.","p3.b2":"Yapay zeka tabanlı özetleme iş akışları konuşmayı özetler.","p3.b3":"Özetler etkileşimli kartlar aracılığıyla sunulur.","p3.b4":"GitHub'da sürümlenir ve Vercel üzerinden yayınlanır.","p3.cap":"AKIŞ ŞEMASI KONSEPTİ — EKRAN GÖRÜNTÜSÜ DEĞİL","p3.note":"PROTOTİP — TAMAMLANMIŞ TİCARİ BİR ÜRÜN DEĞİL.","p3.n1":"VİDEO","p3.n4":"KARTLAR","p3.s1":"kaynak","p3.s2":"al","p3.s3":"özetle","p3.s4":"sun",
"p4.title":"MAKİNE ÖĞRENMESİ SINIFLANDIRMA DENEYLERİ","p4.desc":"İki klasik veri kümesinde dört algoritmayı karşılaştıran bir makine öğrenmesi sınıflandırma çalışması.","p4.goal":"Farklı algoritmaların aynı sınıflandırma problemine nasıl yaklaştığını anlamak.","p4.b1":"Veri kümeleri: Iris ve Breast Cancer.","p4.b2":"Algoritmalar: Logistic Regression, Decision Tree, Random Forest ve SVM.","p4.b3":"Odak: skor kovalamak değil, yaklaşımları ve davranışları karşılaştırmak.","p4.cap":"KARAR SINIRI — KAVRAMSAL",
"p5.title":"DENEYSEL ALGORİTMİK ALIM-SATIM ARAŞTIRMASI","p5.desc":"ICT metodolojilerinden ilham alan teknik analiz kavramlarını keşfeden, Python ile geliştirilmiş deneysel bir analiz ve backtest projesi.","p5.goal":"Piyasa yapılarını tespit etmek, sinyaller üretmek ve bunları tarihsel veriler üzerinde değerlendirmek.","p5.b1":"Kavramlar: Fair Value Gap (FVG), Order Block (OB) ve Likidite Süpürmesi.","p5.b2":"Tarihsel backtest hattı ile sinyal üretimi.","p5.b3":"Ortam: WSL Ubuntu üzerinde Python 3.11.9 ve TradingView piyasa verileri.","p5.cap":"SOYUT GRAFİK — GERÇEK PİYASA VERİSİ DEĞİL","p5.log":"BACKTEST KAYDI · DENEYSEL","p5.warn":"Bunlar yalnızca 3 gerçekleşen işleme dayanan deneysel tarihsel backtest sonuçlarıdır. Canlı işlem performansı, doğrulanmış bir strateji veya yatırım tavsiyesi değildir.",
"p5.st1":"TESPİT EDİLEN FVG","p5.st2":"ORDER BLOCK","p5.st3":"LİKİDİTE SÜPÜRMESİ","p5.st4":"ÜRETİLEN SİNYAL","p5.st5":"GERÇEKLEŞEN İŞLEM","p5.st6":"BAŞLANGIÇ BAKİYESİ","p5.st7":"BİTİŞ BAKİYESİ","p5.st8":"TARİHSEL GETİRİ","p5.st9":"SHARPE ORANI","p5.st10":"MAKS. DÜŞÜŞ","p5.st11":"KAZANMA ORANI",
"pl.chip":"VAKA ÇALIŞMASI · BUILT","pl.domain":"FULL-STACK · TYPESCRIPT",
"pl.title":"PROOFLINE — KANIT ODAKLI STARTUP DOĞRULAMA LABORATUVARI",
"pl.one":"Startup fikrine verilen tek seferlik yapay zekâ yorumunun yerine, gerçek kanıt geldikçe hareket eden Bayesian bir İkna Skoru koyan doğrulama laboratuvarı.",
"pl.desc":"Loglanan her deney sonucu Beta-Binomial güncelleme çalıştırır, snapshot yazar ve ring ile timeline yeniden animasyonlanır; kill kriterleri ortalamayı override edebilir. Pivotlar kabul edilmeden önce aynı motorla yeniden skorlanır.",
"pl.role":"Benim rolüm: ürün vizyonu, gereksinimler ve mimari kararlar bana ait; implementasyon AI-destekli pair-programming ile üretildi ve aşağıdaki test paketiyle doğrulandı.",
"pl.caseBtn":"VAKA ÇALIŞMASINI OKU","pl.featH":"BUILT ÖZELLİKLER","pl.archH":"MİMARİ","pl.roadH":"ROADMAP","pl.roadChip":"HENÜZ BUILT DEĞİL",
"pl.hypH":"HİPOTEZ PANELİ","pl.lightChip":"AÇIK TEMA","pl.testH":"TEST KANITI",
"pl.hypTitle":"Hipotez","pl.hypCount":"10 hipotez",
"pl.h1s":"Satıcılar aylık kapanış acısını keskin ve kendiliğinden hissediyor.",
"pl.h1k":"Kill kriteri: 12 görüşmeciden en fazla 4 tanesi acıyı kendiliğinden anlatır.",
"pl.h2s":"Satıcılar mutabakat riskini ortadan kaldırmak için gerçek para öder.",
"pl.h2k":"Kill kriteri: 12 kurucu teklifinden en fazla 3 tanesi ücretli depozitoya dönüşür.",
"pl.testNote":"Birim paket: 16 dosya / 79 test. Uçtan uca: 6 test, 1 worker, masaüstü 1440×900 + Pixel 5 — 6/6 geçti.",
"pl.archAria":"Mimari: UI ve kanıt loglama saf TypeScript scoring çekirdeğini besler; Drizzle ile SQLite-Postgres aynası, LLM adaptörü ve pdf-lib export hattı destekler.",
"pl.a1":"UI · TR/EN · 2 TEMA","pl.a2":"SCORING CORE · SAF TS","pl.a3":"DRIZZLE · 13 TABLO","pl.a4":"LLM ADAPTÖRÜ","pl.a5":"EXPORT · pdf-lib","pl.a6":"KANIT LOGLAMA",
"exp.title":"DENEYLER & ARAŞTIRMA","exp.sub":"Süregelen keşifler — bitmiş ürünler değil, araştırma notları.","exp.chip":"ARAŞTIRMA",
"exp.e1t":"YEREL LLM DENEYLERİ","exp.e1d":"Ollama ile yerel dil modelleri çalıştırıp test ediyorum; Qwen 27B gibi modelleri denedim.","exp.e2t":"YAPAY ZEKA OTOMASYON İŞ AKIŞLARI","exp.e2d":"Yapay zeka destekli otomasyon iş akışlarını ve entegrasyonları keşfediyorum.","exp.e3t":"TTS DENEYLERİ","exp.e3d":"Kokoro TTS gibi metni sese dönüştürme (TTS) teknolojilerini araştırıp test ediyorum.","exp.e4t":"YAPAY ZEKA GÖRSEL & VİDEO ÜRETİMİ","exp.e4d":"Yapay zeka destekli görsel ve video üretim araçlarını deniyorum.","exp.e5t":"WEB & API DENEYLERİ","exp.e5d":"Web uygulamaları, API entegrasyonu ve yazılım prototipleri üzerine küçük denemeler.",
"edu.title":"EĞİTİM VE HEDEFLER","edu.sub":"Şu an nerede olduğum — ve nereye yöneldiğim.","edu.track":"Bilişim Teknolojileri · Anadolu Teknik Programı","edu.n1":"İngilizce hazırlık eğitimi","edu.n1s":"TAMAMLANDI","edu.n2":"11. Sınıf — Bilişim Teknolojileri","edu.n2s":"DEVAM EDİYOR","edu.n3":"40 günlük zorunlu staj","edu.n3s":"PLANLANDI · YAZ 2027","edu.goals":"YÖNELDİĞİM ALANLAR","edu.goalsNote":"İleride çalışmak istediğim alanlar — bugünkü unvanlarım değil.","edu.g1":"YAPAY ZEKA MÜHENDİSLİĞİ","edu.g2":"YAZILIM MÜHENDİSLİĞİ","edu.g3":"WEB GELİŞTİRME","edu.g4":"GÖMÜLÜ SİSTEMLER","edu.intTitle":"STAJA AÇIK — YAZ 2027","edu.intDesc":"2027 yazında 40 günlük zorunlu stajımı yapabileceğim bir yer arıyorum.","edu.intLabel":"İLGİ ALANLARI","edu.intFields":"Yazılım Geliştirme · Yapay Zeka · Donanım ve Gömülü Sistemler","edu.intCta":"İLETİŞİME GEÇELİM",
"con.title":"BİRLİKTE BİR ŞEYLER GELİŞTİRELİM.","con.desc":"Form yok, aracı yok — bana doğrudan <b>GitHub</b>, <b>LinkedIn</b> veya <b>e-posta</b> üzerinden ulaşın. Staj fırsatları, proje fikirleri ve teknik sohbetler her zaman memnuniyetle karşılanır.","con.ghd":"Kod, projeler ve deneyler","con.lid":"Profesyonel profil ve mesajlar","con.mail":"E-posta","con.maild":"Staj ve iş birliği için doğrudan yazın","con.note":"UYGUNLUK",
"foot.tag":"Yazılım & Yapay Zeka Portfolyosu","foot.built":"Tek bir HTML dosyası olarak tasarlanıp geliştirildi — vanilla JS, framework yok.","foot.top":"YUKARI DÖN"
}};
var lang='en';
try{lang=localStorage.getItem('tsa-lang')||(((navigator.language||'en').toLowerCase().indexOf('tr')===0)?'tr':'en');}catch(e){}
if(!I18N[lang])lang='en';
function t(k){var d=I18N[lang];return (k in d)?d[k]:(I18N.en[k]||k);}

/* ---------- Proofline data (verified metrics only) ---------- */
var PL={
metrics:[["79",{en:"unit tests",tr:"birim test"}],["16",{en:"test files",tr:"test dosyası"}],["6/6",{en:"Playwright · 1440×900 + Pixel 5",tr:"Playwright · 1440×900 + Pixel 5"}],["1",{en:"Playwright worker",tr:"Playwright worker"}],["0",{en:"typecheck + lint errors",tr:"typecheck + lint hatası"}],["✓",{en:"production build",tr:"production build"}],["13",{en:"DB tables",tr:"DB tablosu"}],["2",{en:"languages",tr:"dil"}],["2",{en:"themes",tr:"tema"}],["4",{en:"experiment types",tr:"deney tipi"}],["3",{en:"pivot types",tr:"pivot tipi"}],["8",{en:"hypothesis categories",tr:"hipotez kategorisi"}],["90%",{en:"confidence interval",tr:"güven aralığı"}]],
feats:{en:[
["Dashboard","Living Conviction Ring per project with confidence band and KILL / PIVOT / PERSIST / SCALE badge."],
["Overview","Hypotheses, posteriors, kill criteria, market funnel and the evidence timeline in one read."],
["Experiment Lab","Generates 4 experiment types; logging a result runs the Bayesian update, writes a snapshot, animates ring and timeline."],
["Pivot Generator","3 pivots (customer / problem / channel) rescored by the real engine; accept rewrites hypotheses and appends a pivot snapshot."],
["Export","Real one-page PDF via pdf-lib; create / copy / revoke share links; read-only public report; revoked link returns 404."],
["Design system page","Tokens, modular type scale, primitives, motion, states, live WCAG contrast audit, TR/EN and dark/light."],
["Scoring core","Pure TypeScript: Beta-Binomial, source weights 0.4 / 0.8 / 1.0, benchmark-relative funnel coding with trial caps, risk-weighted aggregation."],
["Uncertainty and VOI","Moment-matched 90% CI, value-of-information ranking for next experiments, kill-criterion override, deterministic replay."],
["LLM adapter","mock / OpenAI / Anthropic; retry, timeout, cancellable stream; Zod-validated structured output with one repair attempt; rate limit; cancellable queue."],
["Drizzle layer","13 tables, SQLite plus a full Postgres mirror, migrations and two seeded projects (EN/TR)."],
["Honest-AI","Schema-level ai_estimate flag; estimates stay labelled until user evidence arrives."],
["Privacy and access","Default private, revocable sharing, opt-in anonymous learning flag; AA text pairs in both themes, full keyboard, focus rings, reduced-motion, responsive from 360px."]
],tr:[
["Dashboard","Proje başına yaşayan Conviction Ring + güven bandı + KILL / PIVOT / PERSIST / SCALE rozeti."],
["Overview","Hipotezler, posterior değerleri, kill kriterleri, pazar hunisi ve kanıt zaman çizelgesi tek okumada."],
["Experiment Lab","4 deney tipi üretir; sonuç loglamak Bayesian güncellemeyi çalıştırır, snapshot yazar, ring ve zaman çizelgesini animasyonlandırır."],
["Pivot Generator","3 pivot (müşteri / problem / kanal) gerçek motorla yeniden skorlanır; kabul hipotezleri yeniden yazar ve pivot snapshot ekler."],
["Export","pdf-lib ile gerçek tek sayfa PDF; paylaşım linki oluştur / kopyala / iptal et; salt okunur public rapor; iptal sonrası 404."],
["Design system sayfası","Tokenlar, modüler tip ölçeği, primitifler, motion, durumlar, canlı WCAG kontrast denetimi, TR/EN ve koyu/açık tema."],
["Scoring çekirdeği","Saf TypeScript: Beta-Binomial, kaynak ağırlıkları 0.4 / 0.8 / 1.0, deneme üst sınırlı benchmark-göreli huni kodlama, risk ağırlıklı toplama."],
["Belirsizlik ve VOI","Moment-matched %90 güven aralığı, sonraki deneyler için value-of-information sıralaması, kill kriteri override, deterministik replay."],
["LLM adaptörü","mock / OpenAI / Anthropic; retry, timeout, iptal edilebilir stream; Zod doğrulamalı yapılandırılmış çıktı ve tek onarım denemesi; rate limit; iptal destekli kuyruk."],
["Drizzle katmanı","13 tablo, SQLite ve tam Postgres aynası, migration dosyaları ve iki seed proje (EN/TR)."],
["Honest-AI","Şema seviyesinde ai_estimate bayrağı; kullanıcı kanıtı gelene kadar tahminler etiketli kalır."],
["Gizlilik ve erişim","Varsayılan özel, iptal edilebilir paylaşım, opt-in anonim öğrenme bayrağı; iki temada AA metin çiftleri, tam klavye, odak halkaları, reduced-motion, 360px ve üzeri responsive."]
]},
road:{en:["Idea Wizard UI","Boardroom stream interface","Hypothesis Constellation","Interactive Market Radar","Settings","Cmd+K palette / undo / autosave","Real magic-link auth","Durable queue","Fake-door / Stripe integrations","Correlated hypothesis model","Cost-aware VOI"],
tr:["Idea Wizard UI","Boardroom stream arayüzü","Hypothesis Constellation","Etkileşimli Market Radar","Settings","Cmd+K paleti / undo / autosave","Gerçek magic-link auth","Kalıcı kuyruk","Fake-door / Stripe entegrasyonları","Korelasyonlu hipotez modeli","Maliyet farkında VOI"]},
tl:{en:[["48.1","+0.0","PIVOT","10/31/2026","init"],["52.5","+4.3","PIVOT","11/7/2026","12 merchant interviews: 10 described close pain unprompted · 10/12 interview"],["55.1","+2.6","PERSIST","11/14/2026","Fake-door: 300 visits → 84 waitlist signups"]],
tr:[["48.1","+0.0","PIVOT","31.10.2026","başlangıç"],["52.5","+4.3","PIVOT","7.11.2026","12 satıcı görüşmesi: 10 tanesi kapanış acısını kendiliğinden anlattı · 10/12 görüşme"],["55.1","+2.6","PERSIST","14.11.2026","Fake-door: 300 ziyaret → 84 bekleme listesi kaydı"]]},
case:{en:"<h4>Problem</h4><p>Ask a model whether a startup idea is good and you get a confident paragraph. Nothing in that answer moves when reality disagrees, and nothing separates a measured fact from a guess. Founders end up defending prose instead of testing claims.</p><h4>Insight</h4><p>Validation is <b>sequential belief updating</b>, not a verdict. An interview, an ad click and a pre-order are not the same kind of evidence, so they should not carry the same weight — and the system should state how unsure it is while it waits for more.</p><h4>Solution</h4><p>Proofline replaces the one-shot verdict with a <b>Conviction Score</b> that recomputes on every logged result. Each hypothesis keeps a Beta-Binomial posterior; sources are weighted (interview 0.4 &lt; ad 0.8 &lt; pre-order or payment 1.0); funnel metrics are coded relative to benchmarks with trial caps so tiny samples cannot shout; aggregation is risk-weighted; a moment-matched <b>90% confidence interval</b> travels with the score; and a kill criterion can override the average entirely. The Overview reads those hypotheses as plain cards — category, status, risk weight and posterior next to the statement, with the kill criterion printed underneath, exactly as in the light-theme panel above.</p><h4>How it works</h4><p>The Experiment Lab generates four experiment types: fake-door copy, a five-question interview, three ad variants and a three-tier price test. Logging a result runs the update, writes a snapshot and re-animates the ring and timeline — the animation is the audit trail, not decoration. The Pivot Generator proposes customer, problem and channel pivots, <b>rescores them with the same engine</b>, and on accept rewrites the hypotheses and appends a pivot snapshot. Export produces a real one-page PDF via pdf-lib plus revocable share links; a revoked link returns 404 and the public report stays read-only.</p><h4>Architecture</h4><p>The scoring core is <b>pure TypeScript</b> with deterministic replay, so any score can be reproduced from its evidence. The LLM adapter (mock / OpenAI / Anthropic) adds retry, timeout and cancellable streams, Zod-validated structured output with a single repair attempt, rate limiting and a cancellable in-memory queue. Drizzle defines 13 tables with a SQLite schema and a full Postgres mirror, migrations and two seeded projects in EN/TR. A schema-level <b>ai_estimate</b> flag keeps model output labelled until user evidence arrives; privacy is default-private with revocable sharing and an opt-in anonymous learning flag.</p><h4>Design system</h4><p>A dedicated page documents tokens, a modular type scale, every primitive, motion and states, with a <b>live WCAG contrast audit</b>. Both themes ship AA text pairs; the whole app is keyboard-operable with visible focus rings, honours reduced-motion and responds from 360px up.</p><h4>Quality and tests</h4><p>The unit suite reports <b>16 test files passed (16)</b> and <b>79 tests passed (79)</b>, covering the scoring core. Playwright runs <b>6 tests using 1 worker</b> and passes 6/6 across desktop 1440×900 and Pixel 5. Typecheck and lint report zero errors and the production build succeeds. These are the only numbers claimed here; the terminal strips above are that output.</p><h4>Result</h4><p>A lab where every badge traces to a mechanism, every estimate is labelled until evidence lands, and a kill criterion can end an idea politely. Value-of-information ranking tells you which experiment buys the most certainty next.</p><h4>Roadmap (not built)</h4><p>Idea Wizard UI, Boardroom stream interface, Hypothesis Constellation, interactive Market Radar, Settings, Cmd+K palette with undo and autosave, real magic-link auth, durable queue, fake-door and Stripe integrations, a correlated hypothesis model and cost-aware VOI. None of these are presented as shipped.</p><h4>My role</h4><p>I own the product vision, the requirements and the architecture decisions. Implementation was produced with AI-assisted pair-programming and verified by the test suite above — no claim beyond that frame.</p>",
tr:"<h4>Problem</h4><p>Bir modele startup fikrinin iyi olup olmadığını sorduğunuzda kendinden emin bir paragraf alırsınız. Gerçeklik aksini söylediğinde o cevabın hiçbir şeyi hareket etmez ve ölçülmüş bir olguyla tahmin birbirinden ayrılmaz. Kurucular iddiaları test etmek yerine metni savunmaya başlar.</p><h4>İçgörü</h4><p>Doğrulama bir hüküm değil, <b>ardışık inanç güncellemesidir</b>. Görüşme, reklam tıklaması ve ön sipariş aynı tür kanıt değildir; aynı ağırlığı taşımamalıdır — ve sistem daha fazla kanıt beklerken ne kadar emin olmadığını söylemelidir.</p><h4>Çözüm</h4><p>Proofline tek seferlik yorumun yerine, loglanan her sonuçta yeniden hesaplanan bir <b>İkna Skoru</b> koyar. Her hipotez Beta-Binomial posterior tutar; kaynaklar ağırlıklandırılır (görüşme 0.4 &lt; reklam 0.8 &lt; ön sipariş veya ödeme 1.0); huni metrikleri benchmark göreli ve deneme üst sınırlı kodlanır, böylece küçük örnekler bağıramaz; toplama risk ağırlıklıdır; moment-matched <b>%90 güven aralığı</b> skorla birlikte gezinir; bir kill kriteri ortalamayı tamamen override edebilir. Overview bu hipotezleri sade kartlar olarak okur — ifadenin yanında kategori, durum, risk ağırlığı ve posterior; kill kriteri hemen altında, yukarıdaki açık temalı panelde göründüğü gibi.</p><h4>Nasıl çalışıyor</h4><p>Experiment Lab dört deney tipi üretir: fake-door kopyası, beş soruluk görüşme, üç reklam varyantı ve üç kademeli fiyat testi. Sonuç loglamak güncellemeyi çalıştırır, snapshot yazar ve ring ile zaman çizelgesini yeniden animasyonlandırır — animasyon dekor değil, denetim izidir. Pivot Generator müşteri, problem ve kanal pivotları önerir, <b>aynı motorla yeniden skorlar</b>; kabul edilince hipotezleri yeniden yazar ve pivot snapshot ekler. Export pdf-lib ile gerçek tek sayfa PDF ve iptal edilebilir paylaşım linkleri üretir; iptal edilen link 404 döner, public rapor salt okunur kalır.</p><h4>Mimari</h4><p>Scoring çekirdeği deterministik replay支持的 <b>saf TypeScript</b> yerine deterministik replay sağlayan saf TypeScript olarak yazıldı; herhangi bir skor kanıtından yeniden üretilebilir. LLM adaptörü (mock / OpenAI / Anthropic) retry, timeout ve iptal edilebilir stream ekler; Zod doğrulamalı yapılandırılmış çıktı ve tek onarım denemesi, rate limit ve iptal destekli bellek içi kuyruk içerir. Drizzle 13 tabloyu SQLite şeması ve tam Postgres aynası, migration dosyaları ve EN/TR iki seed proje ile tanımlar. Şema seviyesinde <b>ai_estimate</b> bayrağı, kullanıcı kanıtı gelene kadar model çıktısını etiketli tutar; gizlilik varsayılan özel, iptal edilebilir paylaşım ve opt-in anonim öğrenme bayrağı ile kurulur.</p><h4>Tasarım sistemi</h4><p>Ayrı bir sayfa tokenları, modüler tip ölçeğini, tüm primitifleri, motion ve durumları <b>canlı WCAG kontrast denetimi</b> ile belgeler. İki tema da AA metin çiftleriyle gelir; uygulamanın tamamı klavyeyle çalışır, görünür odak halkaları taşır, reduced-motion ayarına uyar ve 360px ve üzerinde yanıt verir.</p><h4>Kalite ve test</h4><p>Birim paket <b>16 test dosyası geçti (16)</b> ve <b>79 test geçti (79)</b> bildirir; scoring çekirdeğini kapsar. Playwright <b>6 testi 1 worker ile</b> çalıştırır ve masaüstü 1440×900 ile Pixel 5 üzerinde 6/6 geçer. Typecheck ve lint sıfır hata bildirir, production build başarılıdır. Burada iddia edilen sayılar yalnızca bunlardır; yukarıdaki terminal şeritleri bu çıktıdır.</p><h4>Sonuç</h4><p>Her rozetin bir mekanizmaya izlediği, her tahminin kanıt gelene kadar etiketli kaldığı ve bir kill kriterinin fikri kibarca bitirebildiği bir laboratuvar. Value-of-information sıralaması, bir sonraki hangi deneyin en çok kesinlik satın aldığını söyler.</p><h4>Roadmap (built değil)</h4><p>Idea Wizard UI, Boardroom stream arayüzü, Hypothesis Constellation, etkileşimli Market Radar, Settings, undo ve autosave içeren Cmd+K paleti, gerçek magic-link auth, kalıcı kuyruk, fake-door ve Stripe entegrasyonları, korelasyonlu hipotez modeli ve maliyet farkında VOI. Hiçbiri tamamlanmış olarak sunulmaz.</p><h4>Benim rolüm</h4><p>Ürün vizyonu, gereksinimler ve mimari kararlar bana ait. Implementasyon AI-destekli pair-programming ile üretildi ve yukarıdaki test paketiyle doğrulandı — bu çerçevenin ötesinde iddia yok.</p>"}
};
var PL_SEED=[{score:68.5,badge:'PERSIST'},{score:20.2,badge:'KILL'}];
var plIdx=0,plCur=0,plRaf=null;

/* ---------- refs ---------- */
var nav=$('#nav'),burger=$('#burger'),menu=$('#menu'),menuClose=$('#menuClose'),progress=$('#progress');
var orb=$('#orb'),amb=$('#amb'),hero=$('#home'),starsCv=$('#stars');
var ghost=$('#ghost'),gBody=$('#ghostBody'),gGlassIn=$('#gGlassIn'),gArmL=$('#gArmL'),gArmR=$('#gArmR');
var wisps=$$('.g-wisp');
var rsvpWord=$('#rsvpWord'),rsvpTicks=$$('.rsvp-ticks i'),rsvpArt=$('#rsvpArt');
var tags=$$('.tag'),filterBtns=$$('.filter-btn');
var rsvpIdx=0,rsvpTimer=null,rsvpVisible=false;

/* ---------- language ---------- */
var menuOpen=false;
function updateMenuLabel(){burger.setAttribute('aria-label',t(menuOpen?'a11y.menuClose':'a11y.menuOpen'));}
function renderPL(){
  var m=$('#plMetrics');if(m)m.innerHTML=PL.metrics.map(function(x){return '<span><b>'+x[0]+'</b>'+x[1][lang]+'</span>';}).join('');
  var f=$('#plFeats');if(f)f.innerHTML=PL.feats[lang].map(function(x){return '<div class="pl-feat"><b>'+x[0]+'</b><p>'+x[1]+'</p></div>';}).join('');
  var r=$('#plRoad');if(r)r.innerHTML=PL.road[lang].map(function(x){return '<li>'+x+'</li>';}).join('');
  var tl=$('#plTl');if(tl)tl.innerHTML=PL.tl[lang].map(function(x){return '<li><b>'+x[0]+'</b><span class="pl-d">'+x[1]+'</span><span class="pl-b pl-badge '+x[2]+'">'+x[2]+'</span><span class="pl-date">'+x[3]+'</span><br>'+x[4]+'</li>';}).join('');
  var c=$('#plCase');if(c)c.innerHTML=PL.case[lang];
}
function applyLang(next){
  lang=I18N[next]?next:'en';
  var d=I18N[lang];
  document.documentElement.setAttribute('lang',lang);
  document.title=d['meta.title'];
  var md=$('meta[name="description"]');if(md)md.setAttribute('content',d['meta.desc']);
  $$('[data-i18n]').forEach(function(el){
    var k=el.getAttribute('data-i18n');
    if(el.hasAttribute('data-scramble'))el._sv=(el._sv||0)+1;
    if(k in d)el.textContent=d[k];
  });
  $$('[data-i18n-html]').forEach(function(el){var k=el.getAttribute('data-i18n-html');if(k in d)el.innerHTML=d[k];});
  $$('[data-i18n-aria]').forEach(function(el){var k=el.getAttribute('data-i18n-aria');if(k in d)el.setAttribute('aria-label',d[k]);});
  $$('[data-lang-btn]').forEach(function(b){var on=b.getAttribute('data-lang-btn')===lang;b.classList.toggle('on',on);b.setAttribute('aria-pressed',on?'true':'false');});
  renderPL();resetRsvp();updateMenuLabel();
  try{localStorage.setItem('tsa-lang',lang);}catch(e){}
}
$$('[data-lang-btn]').forEach(function(b){b.addEventListener('click',function(){applyLang(b.getAttribute('data-lang-btn'));});});

/* ---------- scramble ---------- */
function scramble(el){
  if(reduced)return;
  var final=el.textContent,sv=(el._sv||0),chars='!<>-_\\/[]{}=+*^?#';
  var frame=0,total=Math.max(16,final.length+8);
  (function step(){
    if((el._sv||0)!==sv)return;
    frame++;
    var lock=Math.floor((frame/total)*final.length),out='';
    for(var i=0;i<final.length;i++){var ch=final[i];out+=(ch===' '||i<lock)?ch:chars[(Math.random()*chars.length)|0];}
    el.textContent=out;
    if(frame<total)requestAnimationFrame(step);else el.textContent=final;
  })();
}

/* ---------- mobile menu ---------- */
function menuKeys(e){
  if(e.key==='Escape'){closeMenu();return;}
  if(e.key!=='Tab')return;
  var f=$$('a,button',menu);if(!f.length)return;
  var first=f[0],last=f[f.length-1];
  if(e.shiftKey&&document.activeElement===first){e.preventDefault();last.focus();}
  else if(!e.shiftKey&&document.activeElement===last){e.preventDefault();first.focus();}
}
function openMenu(){
  menuOpen=true;menu.hidden=false;
  requestAnimationFrame(function(){menu.classList.add('open');});
  document.body.classList.add('lock');
  burger.setAttribute('aria-expanded','true');burger.classList.add('x');updateMenuLabel();
  document.addEventListener('keydown',menuKeys);
  var f=$$('a,button',menu);if(f.length)f[0].focus();
}
function closeMenu(){
  if(!menuOpen)return;
  menuOpen=false;menu.classList.remove('open');document.body.classList.remove('lock');
  burger.setAttribute('aria-expanded','false');burger.classList.remove('x');updateMenuLabel();
  document.removeEventListener('keydown',menuKeys);
  setTimeout(function(){if(!menuOpen)menu.hidden=true;},380);
  burger.focus();
}
burger.addEventListener('click',function(){menuOpen?closeMenu():openMenu();});
menuClose.addEventListener('click',closeMenu);
$$('a',menu).forEach(function(a){a.addEventListener('click',closeMenu);});

/* ---------- scrollspy ---------- */
var spyLinks={};
$$('.nav-links a[data-spy]').forEach(function(a){spyLinks[a.getAttribute('href').slice(1)]=a;});
function setActive(id){
  Object.keys(spyLinks).forEach(function(k){
    var a=spyLinks[k],on=(k===id);
    a.classList.toggle('active',on);
    if(on)a.setAttribute('aria-current','true');else a.removeAttribute('aria-current');
  });
}
if(hasIO){
  var spy=new IntersectionObserver(function(entries){entries.forEach(function(en){if(en.isIntersecting)setActive(en.target.id);});},{rootMargin:'-40% 0px -55% 0px',threshold:0});
  ['home','about','skills','projects','experiments','contact'].forEach(function(id){var s=document.getElementById(id);if(s)spy.observe(s);});
}else{setActive('home');}

/* ---------- Proofline living ring ---------- */
var C=2*Math.PI*86, CB=2*Math.PI*99;
function ringPaint(v){
  var arc=$('#plArc'),band=$('#plBand'),sc=$('#plScore');
  if(!arc)return;
  arc.setAttribute('stroke-dasharray',(C*v/100)+' '+C);
  var lo=Math.max(0,v-8),hi=Math.min(100,v+8);
  band.setAttribute('stroke-dasharray',(CB*(hi-lo)/100)+' '+CB);
  band.setAttribute('stroke-dashoffset',(-CB*lo/100)+'');
  sc.textContent=v.toFixed(1);
}
function ringSet(target,animate){
  var badge=$('#plBadge');
  if(badge){badge.textContent=PL_SEED[plIdx].badge;badge.className='pl-badge '+PL_SEED[plIdx].badge;}
  if(reduced||!animate){plCur=target;ringPaint(target);return;}
  if(plRaf)cancelAnimationFrame(plRaf);
  var from=plCur,t0=performance.now();
  (function step(ts){
    var k=clamp((ts-t0)/900,0,1),e=1-Math.pow(1-k,3);
    plCur=from+(target-from)*e;ringPaint(plCur);
    if(k<1)plRaf=requestAnimationFrame(step);else plRaf=null;
  })(t0);
}
$$('.pl-tabs button').forEach(function(b){
  b.addEventListener('click',function(){
    plIdx=+b.getAttribute('data-pl');
    $$('.pl-tabs button').forEach(function(x){x.setAttribute('aria-pressed',x===b?'true':'false');});
    ringSet(PL_SEED[plIdx].score,true);
  });
});

/* ---------- reveals ---------- */
$$('[data-reveal-group]').forEach(function(g){
  Array.prototype.forEach.call(g.children,function(child,i){child.style.setProperty('--d',(Math.min(i,10)*80)+'ms');});
});
var revealEls=$$('[data-reveal],[data-reveal-group]');
function onReveal(el){
  el.classList.add('is-in');
  var list=el.matches('[data-scramble]')?[el]:$$('[data-scramble]',el);
  list.forEach(scramble);
  if(el.id==='proofline')ringSet(PL_SEED[plIdx].score,true);
}
if(reduced||!hasIO){revealEls.forEach(function(el){onReveal(el);});}
else{
  var ro=new IntersectionObserver(function(entries){entries.forEach(function(en){if(en.isIntersecting){onReveal(en.target);ro.unobserve(en.target);}});},{threshold:0.12,rootMargin:'0px 0px -40px 0px'});
  revealEls.forEach(function(el){ro.observe(el);});
}

/* ---------- accordions ---------- */
$$('.acc-btn').forEach(function(btn){
  btn.addEventListener('click',function(){
    var open=btn.getAttribute('aria-expanded')==='true';
    btn.setAttribute('aria-expanded',open?'false':'true');
    var p=document.getElementById(btn.getAttribute('aria-controls'));
    if(p){p.classList.toggle('open',!open);p.setAttribute('aria-hidden',open?'true':'false');}
  });
});

/* ---------- skills filter ---------- */
filterBtns.forEach(function(b){
  var f=b.getAttribute('data-filter');
  var n=(f==='all')?tags.length:tags.filter(function(tg){return tg.getAttribute('data-level')===f;}).length;
  var c=$('.count',b);if(c)c.textContent=n;
  b.addEventListener('click',function(){
    filterBtns.forEach(function(x){x.setAttribute('aria-pressed',x===b?'true':'false');});
    tags.forEach(function(tg){tg.classList.toggle('dim',f!=='all'&&tg.getAttribute('data-level')!==f);});
  });
});

/* ---------- spotlight ---------- */
$$('.spot').forEach(function(el){
  el.addEventListener('pointermove',function(e){
    if(!finePointer)return;
    var r=el.getBoundingClientRect();
    el.style.setProperty('--sx',(e.clientX-r.left)+'px');
    el.style.setProperty('--sy',(e.clientY-r.top)+'px');
  },{passive:true});
});

/* ---------- scroll ---------- */
var sRaf=null;
function onScroll(){
  if(sRaf!==null)return;
  sRaf=requestAnimationFrame(function(){
    sRaf=null;
    var y=window.scrollY||0;
    nav.classList.toggle('scrolled',y>8);
    var h=document.documentElement.scrollHeight-window.innerHeight;
    progress.style.transform='scaleX('+(h>0?clamp(y/h,0,1):0)+')';
  });
}
window.addEventListener('scroll',onScroll,{passive:true});

/* ---------- master FX ---------- */
var fx={mx:window.innerWidth/2,my:window.innerHeight*0.35,ox:-600,oy:-600,os:96,ax:-600,ay:-600,hx:0,hy:0,hover:false,press:false,seen:false,raf:null,last:0};
var mags=$$('[data-magnetic]').map(function(el){return {el:el,x:0,y:0,tx:0,ty:0};});
mags.forEach(function(m){
  m.el.addEventListener('pointermove',function(e){
    if(!fxEnabled)return;
    var r=m.el.getBoundingClientRect();
    m.tx=clamp((e.clientX-(r.left+r.width/2))*0.25,-10,10);
    m.ty=clamp((e.clientY-(r.top+r.height/2))*0.25,-8,8);
    wake();
  });
  m.el.addEventListener('pointerleave',function(){m.tx=0;m.ty=0;wake();});
});
var tilts=[];
$$('.fig').forEach(function(fig){
  var tl={el:fig,x:0,y:0,tx:0,ty:0};
  tilts.push(tl);
  fig.addEventListener('pointermove',function(e){
    if(!fxEnabled)return;
    var r=fig.getBoundingClientRect();
    tl.tx=-((e.clientY-r.top)/r.height-0.5)*7;
    tl.ty=((e.clientX-r.left)/r.width-0.5)*7;
    wake();
  });
  fig.addEventListener('pointerleave',function(){tl.tx=0;tl.ty=0;wake();});
});
function fxFrame(){
  fx.raf=null;
  fx.ox=lerp(fx.ox,fx.mx,0.2);fx.oy=lerp(fx.oy,fx.my,0.2);
  var ts=(fx.hover?150:96)*(fx.press?0.82:1);
  fx.os=lerp(fx.os,ts,0.2);
  orb.style.width=orb.style.height=fx.os.toFixed(1)+'px';
  orb.style.transform='translate3d('+(fx.ox-fx.os/2).toFixed(1)+'px,'+(fx.oy-fx.os/2).toFixed(1)+'px,0)';
  fx.ax=lerp(fx.ax,fx.mx,0.06);fx.ay=lerp(fx.ay,fx.my,0.06);
  amb.style.transform='translate3d('+(fx.ax-280).toFixed(1)+'px,'+(fx.ay-280).toFixed(1)+'px,0)';
  var nx=fx.mx/window.innerWidth-0.5,ny=fx.my/window.innerHeight-0.5;
  fx.hx=lerp(fx.hx,nx*16,0.05);fx.hy=lerp(fx.hy,ny*12,0.05);
  hero.style.setProperty('--hx',fx.hx.toFixed(2)+'px');
  hero.style.setProperty('--hy',fx.hy.toFixed(2)+'px');
  var moving=(Math.abs(fx.ox-fx.mx)+Math.abs(fx.oy-fx.my)+Math.abs(fx.ax-fx.mx)+Math.abs(fx.ay-fx.my)+Math.abs(fx.os-ts))>0.4;
  if(Math.abs(fx.hx-nx*16)+Math.abs(fx.hy-ny*12)>0.05)moving=true;
  mags.forEach(function(m){
    m.x=lerp(m.x,m.tx,0.18);m.y=lerp(m.y,m.ty,0.18);
    if(Math.abs(m.x-m.tx)+Math.abs(m.y-m.ty)>0.05)moving=true;
    m.el.style.transform='translate3d('+m.x.toFixed(2)+'px,'+m.y.toFixed(2)+'px,0)';
  });
  tilts.forEach(function(tl){
    tl.x=lerp(tl.x,tl.tx,0.12);tl.y=lerp(tl.y,tl.ty,0.12);
    if(Math.abs(tl.x-tl.tx)+Math.abs(tl.y-tl.ty)>0.02)moving=true;
    tl.el.style.transform='perspective(900px) rotateX('+tl.x.toFixed(2)+'deg) rotateY('+tl.y.toFixed(2)+'deg)';
  });
  if(moving||performance.now()-fx.last<1000){fx.raf=requestAnimationFrame(fxFrame);}
}
function wake(){if(!fxEnabled)return;if(fx.raf===null)fx.raf=requestAnimationFrame(fxFrame);}
window.addEventListener('pointermove',function(e){
  if(!fxEnabled)return;
  if(e.pointerType&&e.pointerType!=='mouse'&&e.pointerType!=='pen')return;
  fx.mx=e.clientX;fx.my=e.clientY;fx.last=performance.now();
  if(!fx.seen){fx.seen=true;fx.ox=fx.mx;fx.oy=fx.my;fx.ax=fx.mx;fx.ay=fx.my;orb.classList.add('live');amb.classList.add('live');}
  wake();
},{passive:true});
document.addEventListener('pointerover',function(e){
  if(!fxEnabled)return;
  fx.hover=!!(e.target&&e.target.closest&&e.target.closest('a,button'));
  wake();
});
window.addEventListener('pointerdown',function(){if(!fxEnabled)return;fx.press=true;wake();},{passive:true});
window.addEventListener('pointerup',function(){if(!fxEnabled)return;fx.press=false;wake();},{passive:true});
document.documentElement.addEventListener('pointerleave',function(){orb.classList.remove('live');amb.classList.remove('live');fx.seen=false;});

/* ---------- GHOST ---------- */
var G={x:window.innerWidth-210,y:110,vx:0,vy:0,tx:window.innerWidth-210,ty:110,ax:window.innerWidth-210,ay:110,dir:1,dirT:1,intro:0,boing:0,lastMove:0,reactT:5,raf:null,last:0};
function ghostSize(){return ghost.offsetWidth||150;}
function ghostPark(){
  var gw=ghostSize();
  G.x=G.tx=G.ax=window.innerWidth-gw-24;G.y=G.ty=G.ay=window.innerHeight-gw-30;
  ghost.style.transform='translate3d('+G.x+'px,'+G.y+'px,0)';
  gBody.style.transform='';
}
function ghostReact(cls,dur){ghost.classList.add(cls);setTimeout(function(){ghost.classList.remove(cls);},dur);}
window.addEventListener('pointermove',function(e){
  if(reduced||!finePointer)return;
  if(e.pointerType&&e.pointerType!=='mouse'&&e.pointerType!=='pen')return;
  var gw=ghostSize();
  G.tx=clamp(e.clientX+64,16,window.innerWidth-gw-16);
  G.ty=clamp(e.clientY+58,90,window.innerHeight-gw-16);
  G.ax=G.tx;G.ay=G.ty;G.lastMove=performance.now();
},{passive:true});
window.addEventListener('pointerdown',function(){if(reduced)return;G.boing=1;ghostReact('grin',450);},{passive:true});
function ghostFrame(ts){
  G.raf=null;
  if(document.hidden||reduced)return;
  var dt=Math.min((ts-G.last)/1000,0.05)||0.016;G.last=ts;
  var f=dt*60,t=ts/1000,gw=ghostSize();
  var idle=!finePointer||(performance.now()-G.lastMove>2600);
  if(idle){
    var rA=finePointer?46:14,rB=finePointer?30:10;
    if(!finePointer){G.ax=window.innerWidth-gw-20;G.ay=window.innerHeight-gw-26;}
    G.tx=clamp(G.ax+Math.sin(t*0.5)*rA,12,window.innerWidth-gw-12);
    G.ty=clamp(G.ay+Math.cos(t*0.37)*rB,86,window.innerHeight-gw-12);
  }
  G.vx=(G.vx+(G.tx-G.x)*0.016*f)*Math.pow(0.86,f);
  G.vy=(G.vy+(G.ty-G.y)*0.016*f)*Math.pow(0.86,f);
  G.x+=G.vx*f;G.y+=G.vy*f;
  var sp=Math.hypot(G.vx,G.vy);
  if(G.vx>2.2)G.dirT=1;else if(G.vx<-2.2)G.dirT=-1;
  G.dir=lerp(G.dir,G.dirT,Math.min(0.12*f,1));
  G.intro=lerp(G.intro,1,Math.min(0.06*f,1));
  G.boing*=Math.pow(0.9,f);
  var rot=clamp(G.vx*1.4,-16,16)+Math.sin(t*1.3)*2.2;
  var sx=(1+Math.min(sp*0.012,0.14))*G.intro*(1+G.boing*0.18);
  var sy=(1-Math.min(sp*0.010,0.12))*G.intro*(1-G.boing*0.22);
  var bob=Math.sin(t*1.7)*6;
  ghost.style.transform='translate3d('+G.x.toFixed(1)+'px,'+(G.y+bob).toFixed(1)+'px,0)';
  gBody.style.transform='rotate('+rot.toFixed(2)+'deg) scale('+(G.dir*sx).toFixed(3)+','+sy.toFixed(3)+')';
  gGlassIn.style.transform='translate('+clamp(-G.vx*0.5,-5,5).toFixed(1)+'px,'+clamp(-G.vy*0.4,-4,4).toFixed(1)+'px)';
  gArmL.style.transform='rotate('+clamp(-G.vy*0.8-G.vx*0.4,-16,16).toFixed(1)+'deg)';
  gArmR.style.transform='rotate('+clamp(G.vy*0.8-G.vx*0.4,-16,16).toFixed(1)+'deg)';
  for(var i=0;i<wisps.length;i++){
    var k=(i+1);
    wisps[i].style.transform='translate('+(-G.vx*k*1.7).toFixed(1)+'px,'+(-G.vy*k*1.7+Math.sin(t*2+i)*3).toFixed(1)+'px) scale('+(1-i*0.22)+')';
    wisps[i].style.opacity=Math.min(sp*0.05,0.5)*(1-i*0.28);
  }
  G.reactT-=dt;
  if(G.reactT<=0){
    G.reactT=6+Math.random()*6;
    var pick=['glint','peek','grin','glint'];
    var c=pick[(Math.random()*pick.length)|0];
    ghostReact(c,c==='peek'?900:700);
  }
  G.raf=requestAnimationFrame(ghostFrame);
}
function ghostKick(){if(G.raf===null&&!reduced&&!document.hidden){G.last=performance.now();G.raf=requestAnimationFrame(ghostFrame);}}
if(reduced){ghostPark();}else{ghostKick();}

/* ---------- starfield + signal mesh ---------- */
var sctx=starsCv&&starsCv.getContext?starsCv.getContext('2d'):null;
var SW=0,SH=0,stars=[],bigStars=[],shoot=null,shootTimer=4,starVisible=false,starRaf=null,sLast=0;
var mesh={cx:-9999,cy:-9999,on:false,until:0,str:0,pulses:[],pt:0};
hero.addEventListener('pointermove',function(e){mesh.cx=e.clientX;mesh.cy=e.clientY;mesh.on=true;if(e.pointerType==='touch')mesh.until=performance.now()+600;},{passive:true});
hero.addEventListener('pointerdown',function(e){mesh.cx=e.clientX;mesh.cy=e.clientY;mesh.on=true;if(e.pointerType==='touch')mesh.until=performance.now()+900;},{passive:true});
hero.addEventListener('pointerleave',function(){mesh.on=false;});
function starResize(){
  if(!sctx)return;
  var r=hero.getBoundingClientRect(),dpr=Math.min(window.devicePixelRatio||1,2);
  SW=Math.max(1,Math.round(r.width));SH=Math.max(1,Math.round(r.height));
  starsCv.width=Math.round(SW*dpr);starsCv.height=Math.round(SH*dpr);
  sctx.setTransform(dpr,0,0,dpr,0,0);
  var n=Math.round(clamp(SW*SH/14000,60,160)),rand=rng(9);
  stars=[];
  for(var i=0;i<n;i++){stars.push({x:rand()*SW,y:rand()*SH,z:1+Math.floor(rand()*3),r:0.6+rand()*1.3,ph:rand()*6.28,sp:0.4+rand()*1.2});}
  bigStars=[{x:SW*0.82,y:SH*0.3,r:7,rot:0,c:'#FFC85C'},{x:SW*0.68,y:SH*0.62,r:5,rot:1.2,c:'#FF653F'},{x:SW*0.9,y:SH*0.72,r:6,rot:2.1,c:'#7B74E0'}];
  drawStars(0);
}
function drawStarShape(x,y,r,rot,color,alpha){
  sctx.save();sctx.translate(x,y);sctx.rotate(rot);sctx.globalAlpha=alpha;
  sctx.fillStyle=color;sctx.beginPath();
  sctx.moveTo(0,-r);sctx.quadraticCurveTo(r*0.16,-r*0.16,r,0);sctx.quadraticCurveTo(r*0.16,r*0.16,0,r);
  sctx.quadraticCurveTo(-r*0.16,r*0.16,-r,0);sctx.quadraticCurveTo(-r*0.16,-r*0.16,0,-r);
  sctx.fill();sctx.restore();sctx.globalAlpha=1;
}
function drawStars(t){
  if(!sctx)return;
  sctx.clearRect(0,0,SW,SH);
  var px=(fx.mx/window.innerWidth-0.5),py=(fx.my/window.innerHeight-0.5);
  var hr=hero.getBoundingClientRect();
  var mx=mesh.cx-hr.left,my=mesh.cy-hr.top;
  var want=(mesh.on||performance.now()<mesh.until)&&mx>-40&&mx<SW+40&&my>-40&&my<SH+40;
  mesh.str=lerp(mesh.str,want?1:0,0.22);
  var near=[];
  for(var i=0;i<stars.length;i++){
    var s=stars[i];
    var sx=s.x+px*s.z*5,sy=s.y+py*s.z*4;
    var tw=0.3+0.4*(0.5+0.5*Math.sin(t*s.sp+s.ph));
    var al=tw*(s.z/3),rr=s.r;
    if(mesh.str>0.02){
      var dc=Math.hypot(sx-mx,sy-my);
      if(dc<180){var boost=1-dc/180;al=Math.min(1,al+boost*0.7*mesh.str);rr+=boost*1.3*mesh.str;near.push({x:sx,y:sy});}
    }
    sctx.globalAlpha=al;sctx.fillStyle='#F4F2FF';
    sctx.beginPath();sctx.arc(sx,sy,rr,0,6.2832);sctx.fill();
  }
  sctx.globalAlpha=1;
  if(mesh.str>0.02&&near.length){
    var a,b,d,al2,j;
    for(i=0;i<near.length;i++){
      a=near[i];
      for(j=i+1;j<near.length;j++){
        b=near[j];d=Math.hypot(a.x-b.x,a.y-b.y);
        if(d<120){al2=(1-d/120)*0.45*mesh.str;sctx.strokeStyle='rgba(123,116,224,'+al2.toFixed(3)+')';sctx.lineWidth=1;sctx.beginPath();sctx.moveTo(a.x,a.y);sctx.lineTo(b.x,b.y);sctx.stroke();}
      }
      d=Math.hypot(a.x-mx,a.y-my);
      if(d<170){al2=(1-d/170)*0.55*mesh.str;sctx.strokeStyle='rgba(255,200,92,'+al2.toFixed(3)+')';sctx.lineWidth=1;sctx.beginPath();sctx.moveTo(a.x,a.y);sctx.lineTo(mx,my);sctx.stroke();}
    }
    sctx.fillStyle='rgba(255,200,92,'+(0.9*mesh.str).toFixed(3)+')';sctx.beginPath();sctx.arc(mx,my,2.6,0,6.2832);sctx.fill();
    sctx.strokeStyle='rgba(255,200,92,'+(0.4*mesh.str).toFixed(3)+')';sctx.beginPath();sctx.arc(mx,my,9,0,6.2832);sctx.stroke();
    mesh.pt-=0.016;
    if(mesh.pt<=0&&near.length>1&&mesh.pulses.length<3){
      mesh.pt=1.1;a=near[(Math.random()*near.length)|0];b=near[(Math.random()*near.length)|0];
      if(a!==b&&Math.hypot(a.x-b.x,a.y-b.y)<130)mesh.pulses.push({ax:a.x,ay:a.y,bx:b.x,by:b.y,t:0});
    }
    for(i=mesh.pulses.length-1;i>=0;i--){
      var p=mesh.pulses[i];p.t+=0.022;
      if(p.t>=1){mesh.pulses.splice(i,1);continue;}
      sctx.fillStyle='rgba(255,200,92,'+(0.85*(1-Math.abs(p.t-0.5))*mesh.str).toFixed(3)+')';
      sctx.beginPath();sctx.arc(lerp(p.ax,p.bx,p.t),lerp(p.ay,p.by,p.t),2,0,6.2832);sctx.fill();
    }
  }else{mesh.pulses.length=0;}
  for(j=0;j<bigStars.length;j++){var bs=bigStars[j];drawStarShape(bs.x+px*14,bs.y+py*10,bs.r,bs.rot+t*0.15,bs.c,0.85);}
  if(shoot){
    var aS=clamp(shoot.life/0.9,0,1);
    var g=sctx.createLinearGradient(shoot.x,shoot.y,shoot.x-shoot.vx*0.14,shoot.y-shoot.vy*0.14);
    g.addColorStop(0,'rgba(255,200,92,'+(0.9*aS).toFixed(3)+')');g.addColorStop(1,'rgba(255,200,92,0)');
    sctx.strokeStyle=g;sctx.lineWidth=1.6;sctx.beginPath();sctx.moveTo(shoot.x,shoot.y);sctx.lineTo(shoot.x-shoot.vx*0.14,shoot.y-shoot.vy*0.14);sctx.stroke();
  }
}
function starFrame(ts){
  starRaf=null;
  if(!starVisible||document.hidden||reduced)return;
  var dt=Math.min((ts-sLast)/1000,0.05)||0.016;sLast=ts;
  shootTimer-=dt;
  if(shootTimer<=0&&!shoot){shootTimer=6+Math.random()*5;shoot={x:SW*(0.3+Math.random()*0.6),y:SH*0.1,vx:-(260+Math.random()*160),vy:150+Math.random()*80,life:0.9};}
  if(shoot){shoot.x+=shoot.vx*dt;shoot.y+=shoot.vy*dt;shoot.life-=dt;if(shoot.life<=0)shoot=null;}
  drawStars(ts/1000);
  starRaf=requestAnimationFrame(starFrame);
}
function starKick(){if(starRaf===null&&starVisible&&!document.hidden&&!reduced&&sctx){sLast=performance.now();starRaf=requestAnimationFrame(starFrame);}}

/* ---------- RSVP ---------- */
var RSVP={en:['focus','flow','pace','clarity','meaning'],tr:['odak','akış','ritim','berraklık','anlam']};
function renderRsvp(word){var mid=Math.floor((word.length-1)/2),html='';for(var i=0;i<word.length;i++){html+=(i===mid)?('<b>'+word[i]+'</b>'):word[i];}rsvpWord.innerHTML=html;}
function setTick(i){rsvpTicks.forEach(function(el,j){el.classList.toggle('on',j===i);});}
function resetRsvp(){rsvpIdx=0;renderRsvp(RSVP[lang][0]);setTick(0);}
function rsvpStep(){rsvpWord.classList.add('swap');setTimeout(function(){rsvpIdx=(rsvpIdx+1)%RSVP[lang].length;renderRsvp(RSVP[lang][rsvpIdx]);setTick(rsvpIdx);rsvpWord.classList.remove('swap');},190);}
function rsvpKick(){if(rsvpTimer===null&&rsvpVisible&&!document.hidden&&!reduced){rsvpTimer=setInterval(rsvpStep,2300);}}
function rsvpStop(){if(rsvpTimer!==null){clearInterval(rsvpTimer);rsvpTimer=null;}}

if(hasIO){
  new IntersectionObserver(function(en){starVisible=en[0].isIntersecting;hero.classList.toggle('live',starVisible);if(starVisible)starKick();},{threshold:0.02}).observe(hero);
  new IntersectionObserver(function(en){en[0].target.classList.toggle('live',en[0].isIntersecting);},{threshold:0.05}).observe($('.mband'));
  new IntersectionObserver(function(en){rsvpVisible=en[0].isIntersecting;rsvpVisible?rsvpKick():rsvpStop();},{threshold:0.2}).observe(rsvpArt);
}else{starVisible=true;hero.classList.add('live');$('.mband').classList.add('live');rsvpVisible=true;starKick();rsvpKick();}
document.addEventListener('visibilitychange',function(){if(!document.hidden){starKick();rsvpKick();ghostKick();}});
var rzT=null;
window.addEventListener('resize',function(){clearTimeout(rzT);rzT=setTimeout(function(){starResize();if(reduced)ghostPark();},150);},{passive:true});

/* ---------- generated art ---------- */
var NS='http://www.w3.org/2000/svg';
function svgEl(tag,attrs){var el=document.createElementNS(NS,tag);Object.keys(attrs).forEach(function(k){el.setAttribute(k,attrs[k]);});return el;}
function buildScatter(){
  var svg=$('#scatterSvg');if(!svg)return;
  var rand=rng(42),g=document.createElementNS(NS,'g'),i,x,y;
  for(i=0;i<26;i++){x=95+(rand()+rand()-1)*70;y=205+(rand()+rand()-1)*55;g.appendChild(svgEl('circle',{cx:x.toFixed(1),cy:y.toFixed(1),r:3.4,fill:'#FFC85C'}));}
  for(i=0;i<26;i++){x=275+(rand()+rand()-1)*70;y=95+(rand()+rand()-1)*55;g.appendChild(svgEl('circle',{cx:x.toFixed(1),cy:y.toFixed(1),r:3.4,fill:'none',stroke:'#FF653F','stroke-width':'1.6'}));}
  svg.appendChild(g);
}
function buildCandles(){
  var svg=$('#candlesSvg');if(!svg)return;
  var rand=rng(11),g=document.createElementNS(NS,'g'),cs=[],price=150,i;
  for(i=0;i<24;i++){
    var open=price,close=clamp(open+(rand()-0.48)*26,46,238);
    var hiY=Math.max(open,close)+rand()*11,loY=Math.min(open,close)-rand()*11;
    price=close;var x=26+i*15,up=close<open;
    cs.push({x:x,hi:hiY,lo:loY});
    g.appendChild(svgEl('line',{x1:x,x2:x,y1:hiY.toFixed(1),y2:loY.toFixed(1),stroke:'#7B74E0','stroke-width':'1.3'}));
    g.appendChild(svgEl('rect',{x:x-4,width:8,y:Math.min(open,close).toFixed(1),height:Math.max(2,Math.abs(close-open)).toFixed(1),fill:up?'#FFC85C':'#3730AA',stroke:up?'#FFC85C':'#7B74E0','stroke-width':'1.2',rx:1}));
  }
  function zone(i1,i2,fill,stroke,dash){
    var seg=cs.slice(i1,i2+1);
    var top=Math.min.apply(null,seg.map(function(c){return c.hi;}));
    var bot=Math.max.apply(null,seg.map(function(c){return c.lo;}));
    var r=svgEl('rect',{x:seg[0].x-7,width:(seg[seg.length-1].x-seg[0].x)+14,y:(top-5).toFixed(1),height:(bot-top+10).toFixed(1),fill:fill,stroke:stroke,'stroke-width':'1.5',rx:3});
    if(dash)r.setAttribute('stroke-dasharray','3 3');
    g.insertBefore(r,g.firstChild);
  }
  zone(7,9,'url(#hatch)','#FF653F',false);
  zone(14,16,'none','#FFC85C',true);
  var s=cs[20];
  g.appendChild(svgEl('line',{x1:s.x-16,x2:s.x+16,y1:(s.lo+9).toFixed(1),y2:(s.lo+9).toFixed(1),stroke:'#FF653F','stroke-dasharray':'2 3','stroke-width':'1.5'}));
  g.appendChild(svgEl('circle',{cx:s.x,cy:(s.lo+9).toFixed(1),r:3.6,fill:'none',stroke:'#FFC85C','stroke-width':'2'}));
  svg.appendChild(g);
}

/* ---------- reduced motion ---------- */
function onReduceChange(){
  reduced=mqReduce.matches;fxEnabled=finePointer&&!reduced;
  if(reduced){
    revealEls.forEach(function(el){el.classList.add('is-in');});
    orb.classList.remove('live');amb.classList.remove('live');
    rsvpStop();drawStars(0);ghostPark();ringSet(PL_SEED[plIdx].score,false);
    tilts.forEach(function(tl){tl.el.style.transform='';});
    mags.forEach(function(m){m.el.style.transform='';});
  }else{starKick();rsvpKick();ghostKick();}
}
if(mqReduce.addEventListener)mqReduce.addEventListener('change',onReduceChange);

/* ---------- init ---------- */
applyLang(lang);
buildScatter();buildCandles();
starResize();
ringPaint(0);
$('#factTools').textContent=tags.length;
var yr=new Date().getFullYear();
$('#year').textContent=yr;$('#heroYear').textContent=yr;
onScroll();
requestAnimationFrame(function(){
  document.body.classList.add('loaded');
  var eb=$('[data-scramble].hi');if(eb)scramble(eb);
});
window.__TSA_OK=true;
try{console.log('%cTAHA SEMİ AKALIN%c night-signal edition · single file · vanilla JS\nGitHub → https://github.com/tahaakalin34','color:#FFC85C;font-weight:bold;font-size:14px','color:#ABA6DE');}catch(e){}
})();
