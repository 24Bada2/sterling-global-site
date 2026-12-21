/* Sterling Global — device-language translation layer.
   Detects the device language, falls back to English, remembers an explicit choice. */
(function () {
  var T = {
    en: {
      'nav.markets': 'Markets', 'nav.operations': 'Operations', 'nav.signin': 'Sign in',
      'hero.new': 'NEW', 'hero.badge': '3D LIVE FOREX ENGINE',
      'hero.h1': 'Trade forex, crypto &amp; stocks in <em>one platform.</em>',
      'hero.lede': 'Discover a smarter way to trade and invest. Access global currencies, digital assets, equities, emerging pre-IPO opportunities, and intelligent AI-driven signals—all through one powerful platform built for modern investors.',
      'hero.cta1': 'Open free account', 'hero.cta2': 'Explore markets',
      'hero.p1': '4.9 · 120k+ traders', 'hero.p2': '180+ countries', 'hero.p3': 'Bank-grade security',
      'about.pill': 'Built for serious market access.',
      'about.h2': 'Trade with structure, not<br>guesswork.',
      'about.lede': 'Discover global trading and investment opportunities in forex, stocks, indices, commodities, managed copy trading, and private markets, all seamlessly connected through one platform.',
      'stat.volume': '24h trading volume', 'stat.traders': 'active traders',
      'stat.countries': 'countries supported', 'stat.instruments': 'tradable instruments',
      'ops1.t': 'Market coverage that fits real portfolios',
      'ops1.b': 'Build exposure across major currency pairs, global stock indices, selected shares, commodities and pre-IPO opportunities without jumping between separate tools.',
      'ops2.t': 'Admin-managed products',
      'ops2.b': 'Plans, copy traders, signals, loans, payment methods and account settings are controlled from the admin dashboard, so every public and user-facing section can be updated without editing code.',
      'ops3.t': 'Designed for account operations',
      'ops3.b': 'Deposits, withdrawals, KYC, copy-trade requests and portfolio actions are recorded in the database and reviewed from the admin panel before user balances are updated.',
      'fx.pill': 'Forex • Live global markets',
      'fx.h2': "The world's largest<br>market, <em>in your pocket.</em>",
      'fx.lede': 'Connect to global currency markets with<br>seamless access to a wide range of forex pairs. Experience competitive pricing,<br>deep liquidity, and precision-driven execution,<br>Monday through Friday.',
      'fx.t': 'Major pairs, micro spreads',
      'fx.b': 'EUR/USD from 0.1 pips. GBP/USD, USD/JPY, AUD/USD — execution under 30ms.',
      'f1.t': '70+ currency pairs', 'f1.b': 'Majors, minors and emerging-market pairs — all from one unified wallet.',
      'f2.t': '24/5 around the clock', 'f2.b': 'Sydney, Tokyo, London, New York — your charts never sleep.',
      'ft.about': 'A multi-asset trading platform for currencies, crypto, equities, metals and indices, funded in Bitcoin.',
      'ft.risk': 'Trading leveraged products carries a substantial risk of loss and is not suitable for every investor. Prices shown are indicative and may differ from the price at which an order is filled. Withdrawals are not currently available. Nothing on this page is investment advice.'
    },
    es: {
      'nav.markets': 'Mercados', 'nav.operations': 'Operaciones', 'nav.signin': 'Iniciar sesión',
      'hero.new': 'NUEVO', 'hero.badge': 'MOTOR FOREX 3D EN VIVO',
      'hero.h1': 'Opere en forex, cripto y acciones desde <em>una sola plataforma.</em>',
      'hero.lede': 'Descubra una forma más inteligente de operar e invertir. Acceda a divisas globales, activos digitales, acciones, oportunidades pre-IPO emergentes y señales inteligentes impulsadas por IA, todo en una plataforma potente creada para inversores modernos.',
      'hero.cta1': 'Abrir cuenta gratis', 'hero.cta2': 'Explorar mercados',
      'hero.p1': '4.9 · más de 120 mil operadores', 'hero.p2': 'más de 180 países', 'hero.p3': 'Seguridad de nivel bancario',
      'about.pill': 'Creado para un acceso serio al mercado.',
      'about.h2': 'Opere con estructura, no<br>a ciegas.',
      'about.lede': 'Descubra oportunidades globales de trading e inversión en forex, acciones, índices, materias primas, copy trading gestionado y mercados privados, todo conectado a través de una sola plataforma.',
      'stat.volume': 'volumen en 24 h', 'stat.traders': 'operadores activos',
      'stat.countries': 'países admitidos', 'stat.instruments': 'instrumentos negociables',
      'ops1.t': 'Cobertura de mercado para carteras reales',
      'ops1.b': 'Construya exposición en los principales pares de divisas, índices bursátiles globales, acciones seleccionadas, materias primas y oportunidades pre-IPO sin saltar entre herramientas separadas.',
      'ops2.t': 'Productos gestionados desde el panel',
      'ops2.b': 'Los planes, copy traders, señales, préstamos, métodos de pago y ajustes de cuenta se controlan desde el panel de administración, de modo que cada sección pública puede actualizarse sin editar código.',
      'ops3.t': 'Diseñado para la operativa de cuentas',
      'ops3.b': 'Depósitos, retiros, KYC, solicitudes de copy trading y acciones de cartera se registran en la base de datos y se revisan en el panel antes de actualizar los saldos.',
      'fx.pill': 'Forex • Mercados globales en vivo',
      'fx.h2': 'El mercado más grande del mundo,<br><em>en su bolsillo.</em>',
      'fx.lede': 'Conéctese a los mercados de divisas globales con<br>acceso fluido a una amplia gama de pares de forex. Disfrute de precios competitivos,<br>liquidez profunda y ejecución de precisión,<br>de lunes a viernes.',
      'fx.t': 'Pares principales, spreads mínimos',
      'fx.b': 'EUR/USD desde 0.1 pips. GBP/USD, USD/JPY, AUD/USD — ejecución en menos de 30 ms.',
      'f1.t': 'Más de 70 pares de divisas', 'f1.b': 'Pares principales, secundarios y de mercados emergentes, todos desde una cartera unificada.',
      'f2.t': '24/5 sin interrupciones', 'f2.b': 'Sídney, Tokio, Londres, Nueva York: sus gráficos nunca duermen.',
      'ft.about': 'Una plataforma multi-activo para divisas, cripto, acciones, metales e índices, financiada en Bitcoin.',
      'ft.risk': 'Operar productos apalancados conlleva un riesgo sustancial de pérdida y no es adecuado para todos los inversores. Los precios mostrados son indicativos y pueden diferir del precio de ejecución. Los retiros no están disponibles actualmente. Nada en esta página constituye asesoramiento financiero.'
    },
    fr: {
      'nav.markets': 'Marchés', 'nav.operations': 'Opérations', 'nav.signin': 'Se connecter',
      'hero.new': 'NOUVEAU', 'hero.badge': 'MOTEUR FOREX 3D EN DIRECT',
      'hero.h1': 'Tradez le forex, la crypto et les actions sur <em>une seule plateforme.</em>',
      'hero.lede': "Découvrez une façon plus intelligente de trader et d'investir. Accédez aux devises mondiales, aux actifs numériques, aux actions, aux opportunités pré-IPO et à des signaux intelligents pilotés par l'IA, le tout sur une plateforme conçue pour les investisseurs modernes.",
      'hero.cta1': 'Ouvrir un compte gratuit', 'hero.cta2': 'Explorer les marchés',
      'hero.p1': '4.9 · plus de 120 000 traders', 'hero.p2': 'plus de 180 pays', 'hero.p3': 'Sécurité de niveau bancaire',
      'about.pill': "Conçu pour un accès sérieux aux marchés.",
      'about.h2': 'Tradez avec méthode, pas<br>au hasard.',
      'about.lede': "Découvrez des opportunités mondiales de trading et d'investissement en forex, actions, indices, matières premières, copy trading géré et marchés privés, réunies sur une seule plateforme.",
      'stat.volume': 'volume sur 24 h', 'stat.traders': 'traders actifs',
      'stat.countries': 'pays couverts', 'stat.instruments': 'instruments négociables',
      'ops1.t': 'Une couverture de marché adaptée aux vrais portefeuilles',
      'ops1.b': "Construisez votre exposition sur les principales paires de devises, les indices mondiaux, une sélection d'actions, les matières premières et les opportunités pré-IPO, sans passer d'un outil à l'autre.",
      'ops2.t': "Produits gérés depuis l'administration",
      'ops2.b': "Les offres, copy traders, signaux, prêts, moyens de paiement et réglages de compte sont pilotés depuis le tableau d'administration : chaque section publique peut être mise à jour sans toucher au code.",
      'ops3.t': 'Pensé pour la gestion des comptes',
      'ops3.b': "Dépôts, retraits, KYC, demandes de copy trading et opérations de portefeuille sont enregistrés en base et vérifiés dans le panneau d'administration avant toute mise à jour du solde.",
      'fx.pill': 'Forex • Marchés mondiaux en direct',
      'fx.h2': 'Le plus grand marché du monde,<br><em>dans votre poche.</em>',
      'fx.lede': 'Connectez-vous aux marchés des changes mondiaux avec<br>un accès fluide à un large éventail de paires forex. Profitez de prix compétitifs,<br>d’une liquidité profonde et d’une exécution de précision,<br>du lundi au vendredi.',
      'fx.t': 'Paires majeures, spreads minimaux',
      'fx.b': 'EUR/USD à partir de 0.1 pip. GBP/USD, USD/JPY, AUD/USD — exécution en moins de 30 ms.',
      'f1.t': 'Plus de 70 paires de devises', 'f1.b': 'Paires majeures, mineures et émergentes, toutes depuis un portefeuille unifié.',
      'f2.t': '24/5 sans interruption', 'f2.b': 'Sydney, Tokyo, Londres, New York : vos graphiques ne dorment jamais.',
      'ft.about': 'Une plateforme multi-actifs pour devises, crypto, actions, métaux et indices, financée en Bitcoin.',
      'ft.risk': "Le trading de produits à effet de levier comporte un risque de perte important et ne convient pas à tous les investisseurs. Les prix affichés sont indicatifs et peuvent différer du prix d'exécution. Les retraits ne sont pas disponibles actuellement. Rien sur cette page ne constitue un conseil en investissement."
    },
    pt: {
      'nav.markets': 'Mercados', 'nav.operations': 'Operações', 'nav.signin': 'Entrar',
      'hero.new': 'NOVO', 'hero.badge': 'MOTOR FOREX 3D AO VIVO',
      'hero.h1': 'Negocie forex, cripto e ações em <em>uma só plataforma.</em>',
      'hero.lede': 'Descubra uma forma mais inteligente de negociar e investir. Acesse moedas globais, ativos digitais, ações, oportunidades pré-IPO e sinais inteligentes com IA, tudo numa plataforma feita para investidores modernos.',
      'hero.cta1': 'Abrir conta grátis', 'hero.cta2': 'Explorar mercados',
      'hero.p1': '4.9 · mais de 120 mil traders', 'hero.p2': 'mais de 180 países', 'hero.p3': 'Segurança de nível bancário',
      'about.pill': 'Feito para acesso sério ao mercado.',
      'about.h2': 'Negocie com estrutura, não<br>no escuro.',
      'about.lede': 'Descubra oportunidades globais de negociação e investimento em forex, ações, índices, commodities, copy trading gerido e mercados privados, tudo ligado numa só plataforma.',
      'stat.volume': 'volume em 24 h', 'stat.traders': 'traders ativos',
      'stat.countries': 'países atendidos', 'stat.instruments': 'instrumentos negociáveis',
      'ops1.t': 'Cobertura de mercado à medida de carteiras reais',
      'ops1.b': 'Construa exposição nos principais pares de moedas, índices globais, ações selecionadas, commodities e oportunidades pré-IPO sem saltar entre ferramentas.',
      'ops2.t': 'Produtos geridos pelo painel',
      'ops2.b': 'Planos, copy traders, sinais, empréstimos, métodos de pagamento e configurações de conta são controlados no painel de administração, pelo que cada secção pública pode ser atualizada sem editar código.',
      'ops3.t': 'Pensado para a operação de contas',
      'ops3.b': 'Depósitos, levantamentos, KYC, pedidos de copy trading e ações de carteira ficam registados na base de dados e são revistos no painel antes de atualizar saldos.',
      'fx.pill': 'Forex • Mercados globais ao vivo',
      'fx.h2': 'O maior mercado do mundo,<br><em>no seu bolso.</em>',
      'fx.lede': 'Ligue-se aos mercados cambiais globais com<br>acesso fluido a uma vasta gama de pares forex. Conte com preços competitivos,<br>liquidez profunda e execução de precisão,<br>de segunda a sexta.',
      'fx.t': 'Pares principais, spreads mínimos',
      'fx.b': 'EUR/USD a partir de 0.1 pips. GBP/USD, USD/JPY, AUD/USD — execução em menos de 30 ms.',
      'f1.t': 'Mais de 70 pares de moedas', 'f1.b': 'Pares principais, secundários e emergentes, todos numa carteira unificada.',
      'f2.t': '24/5 sem parar', 'f2.b': 'Sydney, Tóquio, Londres, Nova Iorque: os seus gráficos nunca dormem.',
      'ft.about': 'Uma plataforma multi-ativo para moedas, cripto, ações, metais e índices, financiada em Bitcoin.',
      'ft.risk': 'Negociar produtos alavancados envolve risco substancial de perda e não é adequado a todos os investidores. Os preços apresentados são indicativos e podem diferir do preço de execução. Os levantamentos não estão disponíveis de momento. Nada nesta página constitui aconselhamento financeiro.'
    },
    de: {
      'nav.markets': 'Märkte', 'nav.operations': 'Abläufe', 'nav.signin': 'Anmelden',
      'hero.new': 'NEU', 'hero.badge': '3D-FOREX-ENGINE LIVE',
      'hero.h1': 'Forex, Krypto und Aktien auf <em>einer Plattform.</em>',
      'hero.lede': 'Handeln und investieren Sie intelligenter. Greifen Sie auf globale Währungen, digitale Vermögenswerte, Aktien, Pre-IPO-Chancen und KI-gestützte Signale zu, alles auf einer Plattform für moderne Anleger.',
      'hero.cta1': 'Kostenloses Konto eröffnen', 'hero.cta2': 'Märkte entdecken',
      'hero.p1': '4.9 · über 120.000 Trader', 'hero.p2': 'über 180 Länder', 'hero.p3': 'Sicherheit auf Bankniveau',
      'about.pill': 'Für ernsthaften Marktzugang gebaut.',
      'about.h2': 'Handeln mit Struktur, nicht<br>nach Gefühl.',
      'about.lede': 'Entdecken Sie globale Handels- und Anlagechancen in Forex, Aktien, Indizes, Rohstoffen, verwaltetem Copy-Trading und Privatmärkten, verbunden auf einer Plattform.',
      'stat.volume': 'Handelsvolumen 24 h', 'stat.traders': 'aktive Trader',
      'stat.countries': 'unterstützte Länder', 'stat.instruments': 'handelbare Instrumente',
      'ops1.t': 'Marktabdeckung für echte Portfolios',
      'ops1.b': 'Bauen Sie Engagement in wichtigen Währungspaaren, globalen Indizes, ausgewählten Aktien, Rohstoffen und Pre-IPO-Chancen auf, ohne zwischen Tools zu wechseln.',
      'ops2.t': 'Vom Admin verwaltete Produkte',
      'ops2.b': 'Pläne, Copy-Trader, Signale, Kredite, Zahlungsmethoden und Kontoeinstellungen werden im Admin-Dashboard gesteuert, sodass jeder öffentliche Bereich ohne Codeänderung aktualisiert werden kann.',
      'ops3.t': 'Für den Kontobetrieb entwickelt',
      'ops3.b': 'Einzahlungen, Auszahlungen, KYC, Copy-Trade-Anfragen und Portfolioaktionen werden in der Datenbank erfasst und vor jeder Saldoänderung im Admin-Bereich geprüft.',
      'fx.pill': 'Forex • Live-Weltmärkte',
      'fx.h2': 'Der größte Markt der Welt,<br><em>in Ihrer Tasche.</em>',
      'fx.lede': 'Verbinden Sie sich mit den globalen Devisenmärkten und<br>erhalten Sie Zugang zu einer breiten Palette an Forex-Paaren. Profitieren Sie von wettbewerbsfähigen Preisen,<br>tiefer Liquidität und präziser Ausführung,<br>Montag bis Freitag.',
      'fx.t': 'Hauptpaare, minimale Spreads',
      'fx.b': 'EUR/USD ab 0.1 Pips. GBP/USD, USD/JPY, AUD/USD — Ausführung unter 30 ms.',
      'f1.t': 'Über 70 Währungspaare', 'f1.b': 'Haupt-, Neben- und Schwellenländerpaare, alle aus einer einheitlichen Wallet.',
      'f2.t': '24/5 rund um die Uhr', 'f2.b': 'Sydney, Tokio, London, New York: Ihre Charts schlafen nie.',
      'ft.about': 'Eine Multi-Asset-Plattform für Währungen, Krypto, Aktien, Metalle und Indizes, finanziert in Bitcoin.',
      'ft.risk': 'Der Handel mit gehebelten Produkten birgt ein erhebliches Verlustrisiko und ist nicht für jeden Anleger geeignet. Die angezeigten Preise sind indikativ und können vom Ausführungspreis abweichen. Auszahlungen sind derzeit nicht verfügbar. Nichts auf dieser Seite ist Anlageberatung.'
    },
    ar: {
      'nav.markets': 'الأسواق', 'nav.operations': 'العمليات', 'nav.signin': 'تسجيل الدخول',
      'hero.new': 'جديد', 'hero.badge': 'محرك فوركس ثلاثي الأبعاد مباشر',
      'hero.h1': 'تداول الفوركس والعملات الرقمية والأسهم من <em>منصة واحدة.</em>',
      'hero.lede': 'اكتشف طريقة أذكى للتداول والاستثمار. تصل إلى العملات العالمية والأصول الرقمية والأسهم وفرص الطرح قبل الإدراج وإشارات ذكية مدعومة بالذكاء الاصطناعي، كل ذلك في منصة واحدة صُممت للمستثمرين الحديثين.',
      'hero.cta1': 'افتح حسابًا مجانيًا', 'hero.cta2': 'استكشف الأسواق',
      'hero.p1': '4.9 · أكثر من 120 ألف متداول', 'hero.p2': 'أكثر من 180 دولة', 'hero.p3': 'حماية بمستوى المصارف',
      'about.pill': 'مصمم للوصول الجاد إلى الأسواق.',
      'about.h2': 'تداول بهيكل واضح، لا<br>بالتخمين.',
      'about.lede': 'اكتشف فرص التداول والاستثمار العالمية في الفوركس والأسهم والمؤشرات والسلع والتداول المنسوخ المُدار والأسواق الخاصة، متصلة جميعًا عبر منصة واحدة.',
      'stat.volume': 'حجم التداول خلال 24 ساعة', 'stat.traders': 'متداولون نشطون',
      'stat.countries': 'دولة مدعومة', 'stat.instruments': 'أداة قابلة للتداول',
      'ops1.t': 'تغطية سوقية تناسب المحافظ الحقيقية',
      'ops1.b': 'ابنِ تعرضك في أزواج العملات الرئيسية والمؤشرات العالمية وأسهم مختارة والسلع وفرص الطرح قبل الإدراج دون التنقل بين أدوات متفرقة.',
      'ops2.t': 'منتجات تُدار من لوحة التحكم',
      'ops2.b': 'الخطط ونسخ المتداولين والإشارات والقروض وطرق الدفع وإعدادات الحساب تُدار من لوحة الإدارة، بحيث يمكن تحديث كل قسم عام دون تعديل الشيفرة.',
      'ops3.t': 'مصمم لعمليات الحسابات',
      'ops3.b': 'الإيداعات والسحوبات والتحقق من الهوية وطلبات نسخ التداول وإجراءات المحفظة تُسجل في قاعدة البيانات وتُراجع في لوحة الإدارة قبل تحديث أرصدة المستخدمين.',
      'fx.pill': 'فوركس • أسواق عالمية مباشرة',
      'fx.h2': 'أكبر سوق في العالم،<br><em>في جيبك.</em>',
      'fx.lede': 'اتصل بأسواق العملات العالمية مع<br>وصول سلس إلى مجموعة واسعة من أزواج الفوركس. استفد من أسعار تنافسية،<br>وسيولة عميقة وتنفيذ دقيق،<br>من الاثنين إلى الجمعة.',
      'fx.t': 'الأزواج الرئيسية وفروق سعرية دقيقة',
      'fx.b': 'EUR/USD من 0.1 نقطة. GBP/USD وUSD/JPY وAUD/USD — تنفيذ في أقل من 30 مللي ثانية.',
      'f1.t': 'أكثر من 70 زوج عملات', 'f1.b': 'أزواج رئيسية وثانوية وأسواق ناشئة، كلها من محفظة واحدة موحدة.',
      'f2.t': '24/5 على مدار الساعة', 'f2.b': 'سيدني وطوكيو ولندن ونيويورك: رسومك البيانية لا تنام.',
      'ft.about': 'منصة متعددة الأصول للعملات والعملات الرقمية والأسهم والمعادن والمؤشرات، ممولة بالبيتكوين.',
      'ft.risk': 'تداول المنتجات ذات الرفع المالي ينطوي على مخاطر خسارة كبيرة ولا يناسب كل مستثمر. الأسعار المعروضة استرشادية وقد تختلف عن سعر التنفيذ. السحوبات غير متاحة حاليًا. لا شيء في هذه الصفحة يُعد نصيحة استثمارية.'
    },
    hi: {
      'nav.markets': 'बाज़ार', 'nav.operations': 'संचालन', 'nav.signin': 'साइन इन',
      'hero.new': 'नया', 'hero.badge': '3D लाइव फ़ॉरेक्स इंजन',
      'hero.h1': 'फ़ॉरेक्स, क्रिप्टो और शेयर <em>एक ही प्लेटफ़ॉर्म</em> पर ट्रेड करें।',
      'hero.lede': 'ट्रेड और निवेश का एक स्मार्ट तरीका। वैश्विक मुद्राएँ, डिजिटल एसेट, शेयर, प्री-IPO अवसर और AI आधारित सिग्नल—सब एक ही शक्तिशाली प्लेटफ़ॉर्म पर, आधुनिक निवेशकों के लिए बनाया गया।',
      'hero.cta1': 'मुफ़्त खाता खोलें', 'hero.cta2': 'बाज़ार देखें',
      'hero.p1': '4.9 · 1.2 लाख+ ट्रेडर', 'hero.p2': '180+ देश', 'hero.p3': 'बैंक-स्तरीय सुरक्षा',
      'about.pill': 'गंभीर बाज़ार पहुँच के लिए बनाया गया।',
      'about.h2': 'योजना से ट्रेड करें, अनुमान<br>से नहीं।',
      'about.lede': 'फ़ॉरेक्स, शेयर, इंडेक्स, कमोडिटी, मैनेज्ड कॉपी ट्रेडिंग और प्राइवेट मार्केट में वैश्विक ट्रेडिंग और निवेश के अवसर खोजें, सब एक ही प्लेटफ़ॉर्म से जुड़े।',
      'stat.volume': '24 घंटे का ट्रेडिंग वॉल्यूम', 'stat.traders': 'सक्रिय ट्रेडर',
      'stat.countries': 'समर्थित देश', 'stat.instruments': 'ट्रेड करने योग्य इंस्ट्रुमेंट',
      'ops1.t': 'असली पोर्टफ़ोलियो के लिए बाज़ार कवरेज',
      'ops1.b': 'प्रमुख मुद्रा जोड़ों, वैश्विक शेयर इंडेक्स, चुने हुए शेयर, कमोडिटी और प्री-IPO अवसरों में निवेश बढ़ाएँ, बिना अलग-अलग टूल के बीच भटके।',
      'ops2.t': 'एडमिन द्वारा प्रबंधित उत्पाद',
      'ops2.b': 'प्लान, कॉपी ट्रेडर, सिग्नल, लोन, पेमेंट तरीके और अकाउंट सेटिंग्स एडमिन डैशबोर्ड से नियंत्रित होते हैं, इसलिए हर सार्वजनिक सेक्शन कोड बदले बिना अपडेट हो सकता है।',
      'ops3.t': 'अकाउंट संचालन के लिए डिज़ाइन किया गया',
      'ops3.b': 'जमा, निकासी, KYC, कॉपी-ट्रेड अनुरोध और पोर्टफ़ोलियो गतिविधियाँ डेटाबेस में दर्ज होती हैं और बैलेंस अपडेट होने से पहले एडमिन पैनल में जाँची जाती हैं।',
      'fx.pill': 'फ़ॉरेक्स • लाइव वैश्विक बाज़ार',
      'fx.h2': 'दुनिया का सबसे बड़ा बाज़ार,<br><em>आपकी जेब में।</em>',
      'fx.lede': 'वैश्विक मुद्रा बाज़ारों से जुड़ें और<br>फ़ॉरेक्स जोड़ों की विस्तृत श्रृंखला तक सहज पहुँच पाएँ। प्रतिस्पर्धी कीमतें,<br>गहरी लिक्विडिटी और सटीक एग्ज़िक्यूशन,<br>सोमवार से शुक्रवार।',
      'fx.t': 'प्रमुख जोड़े, सूक्ष्म स्प्रेड',
      'fx.b': 'EUR/USD 0.1 पिप्स से। GBP/USD, USD/JPY, AUD/USD — 30 मिलीसेकंड से कम में एग्ज़िक्यूशन।',
      'f1.t': '70+ मुद्रा जोड़े', 'f1.b': 'प्रमुख, मध्यम और उभरते बाज़ार के जोड़े, सब एक ही वॉलेट से।',
      'f2.t': '24/5 चौबीसों घंटे', 'f2.b': 'सिडनी, टोक्यो, लंदन, न्यूयॉर्क: आपके चार्ट कभी नहीं सोते।',
      'ft.about': 'मुद्राओं, क्रिप्टो, शेयर, धातुओं और इंडेक्स के लिए मल्टी-एसेट ट्रेडिंग प्लेटफ़ॉर्म, बिटकॉइन में फंडेड।',
      'ft.risk': 'लीवरेज्ड उत्पादों में ट्रेडिंग में नुकसान का बड़ा जोखिम है और यह हर निवेशक के लिए उपयुक्त नहीं है। दिखाई गई कीमतें सांकेतिक हैं और एग्ज़िक्यूशन कीमत से भिन्न हो सकती हैं। निकासी अभी उपलब्ध नहीं है। इस पेज पर कुछ भी निवेश सलाह नहीं है।'
    },
    zh: {
      'nav.markets': '市场', 'nav.operations': '运营', 'nav.signin': '登录',
      'hero.new': '最新', 'hero.badge': '3D 实时外汇引擎',
      'hero.h1': '在一个平台交易外汇、加密货币与股票。',
      'hero.lede': '以更聪明的方式交易与投资。接入全球货币、数字资产、股票、上市前机会以及由人工智能驱动的智能信号，全部汇聚于一个为现代投资者打造的强大平台。',
      'hero.cta1': '免费开户', 'hero.cta2': '浏览市场',
      'hero.p1': '4.9 · 12 万+ 交易者', 'hero.p2': '180+ 个国家和地区', 'hero.p3': '银行级安全',
      'about.pill': '为严肃的市场准入而打造。',
      'about.h2': '有章法地交易，<br>而非靠猜测。',
      'about.lede': '在外汇、股票、指数、大宗商品、托管跟单交易和私募市场中发掘全球交易与投资机会，全部通过一个平台无缝连接。',
      'stat.volume': '24 小时交易量', 'stat.traders': '活跃交易者',
      'stat.countries': '支持的国家', 'stat.instruments': '可交易品种',
      'ops1.t': '契合真实投资组合的市场覆盖',
      'ops1.b': '在主要货币对、全球股指、精选个股、大宗商品和上市前机会中建立头寸，无需在多个工具之间来回切换。',
      'ops2.t': '由后台管理的产品',
      'ops2.b': '方案、跟单交易者、信号、借贷、支付方式和账户设置均由管理后台控制，因此每个公开页面无需修改代码即可更新。',
      'ops3.t': '为账户运营而设计',
      'ops3.b': '入金、出金、身份验证、跟单交易申请和组合操作都会记录在数据库中，并在更新用户余额前由管理后台审核。',
      'fx.pill': '外汇 • 实时全球市场',
      'fx.h2': '全球最大的市场，<br><em>就在您手中。</em>',
      'fx.lede': '连接全球货币市场，<br>顺畅接入丰富的外汇货币对。享受有竞争力的报价、<br>充足的流动性与精准的执行，<br>周一至周五。',
      'fx.t': '主要货币对，极低点差',
      'fx.b': 'EUR/USD 低至 0.1 点。GBP/USD、USD/JPY、AUD/USD — 执行时间低于 30 毫秒。',
      'f1.t': '70+ 个货币对', 'f1.b': '主要、次要及新兴市场货币对，全部来自同一个统一钱包。',
      'f2.t': '每周 5 天、全天 24 小时', 'f2.b': '悉尼、东京、伦敦、纽约：您的图表从不休息。',
      'ft.about': '面向货币、加密货币、股票、金属和指数的多资产交易平台，以比特币入金。',
      'ft.risk': '交易杠杆产品存在重大亏损风险，并非适合所有投资者。所示价格仅供参考，可能与实际成交价不同。目前暂不支持出金。本页内容不构成任何投资建议。'
    },
    ro: {
      'nav.markets': 'Piețe', 'nav.operations': 'Operațiuni', 'nav.signin': 'Conectare',
      'hero.new': 'NOU', 'hero.badge': 'MOTOR FOREX LIVE 3D',
      'hero.h1': 'Tranzacționați forex, cripto și acțiuni pe <em>o singură platformă.</em>',
      'hero.lede': 'Descoperiți o modalitate mai inteligentă de a tranzacționa și investi. Accesați valute globale, active digitale, acțiuni, oportunități pre-IPO emergente și semnale inteligente bazate pe AI, toate printr-o singură platformă puternică, creată pentru investitorii moderni.',
      'hero.cta1': 'Deschideți cont gratuit', 'hero.cta2': 'Explorați piețele',
      'hero.p1': '4.9 · peste 120k traderi', 'hero.p2': 'peste 180 de țări', 'hero.p3': 'Securitate de nivel bancar',
      'about.pill': 'Creat pentru acces serios la piețe.',
      'about.h2': 'Tranzacționați cu structură, nu<br>din presupuneri.',
      'about.lede': 'Descoperiți oportunități globale de tranzacționare și investiții în forex, acțiuni, indici, mărfuri, copy trading administrat și piețe private, toate conectate printr-o singură platformă.',
      'stat.volume': 'volum tranzacționat în 24h', 'stat.traders': 'traderi activi',
      'stat.countries': 'țări acceptate', 'stat.instruments': 'instrumente tranzacționabile',
      'ops1.t': 'Acoperire de piață pentru portofolii reale',
      'ops1.b': 'Construiți expunere pe perechi valutare majore, indici bursieri globali, acțiuni selectate, mărfuri și oportunități pre-IPO fără a trece între instrumente separate.',
      'ops2.t': 'Produse administrate din panou',
      'ops2.b': 'Planurile, copy-traderii, semnalele, creditele, metodele de plată și setările de cont sunt controlate din panoul de administrare, astfel încât fiecare secțiune publică poate fi actualizată fără a modifica codul.',
      'ops3.t': 'Creat pentru operațiunile contului',
      'ops3.b': 'Depunerile, retragerile, KYC, cererile de copy-trade și acțiunile de portofoliu sunt înregistrate în baza de date și verificate din panoul de administrare înainte de actualizarea soldurilor.',
      'fx.pill': 'Forex • Piețe globale live',
      'fx.h2': 'Cea mai mare piață din lume,<br><em>în buzunarul tău.</em>',
      'fx.lede': 'Conectați-vă la piețele valutare globale cu<br>acces fără întreruperi la o gamă largă de perechi forex. Beneficiați de prețuri competitive,<br>lichiditate profundă și execuție precisă,<br>de luni până vineri.',
      'fx.t': 'Perechi majore, spread-uri mici',
      'fx.b': 'EUR/USD de la 0,1 pip. GBP/USD, USD/JPY, AUD/USD — execuție sub 30ms.',
      'f1.t': 'Peste 70 de perechi valutare', 'f1.b': 'Perechi majore, minore și de pe piețele emergente — toate dintr-un singur portofel.',
      'f2.t': '24/5 non-stop', 'f2.b': 'Sydney, Tokyo, Londra, New York — graficele nu dorm niciodată.',
      'ft.about': 'O platformă de tranzacționare multi-activ pentru valute, cripto, acțiuni, metale și indici, finanțată în Bitcoin.',
      'ft.risk': 'Tranzacționarea produselor cu efect de levier implică un risc substanțial de pierdere și nu este potrivită pentru orice investitor. Prețurile afișate sunt orientative și pot diferi de prețul la care se execută un ordin. Retragerile nu sunt disponibile în acest moment. Nimic de pe această pagină nu reprezintă consultanță de investiții.'
    }
  };


  var EXTRA = {
    en: {'f3.t':'Trade from anywhere','f3.b':'Native iOS and Android apps with one-tap order entry and live alerts.',
         'f4.t':'AI signals + auto-execute','f4.b':'Curated forex setups with entry, TP and SL \u2014 auto-routed to your account.'},
    es: {'f3.t':'Opere desde cualquier lugar','f3.b':'Aplicaciones nativas para iOS y Android con env\u00edo de \u00f3rdenes en un toque y alertas en vivo.',
         'f4.t':'Se\u00f1ales de IA + ejecuci\u00f3n autom\u00e1tica','f4.b':'Configuraciones de forex seleccionadas con entrada, TP y SL \u2014 dirigidas autom\u00e1ticamente a su cuenta.'},
    fr: {'f3.t':"Tradez depuis n'importe o\u00f9",'f3.b':"Applications natives iOS et Android avec passage d'ordre en un geste et alertes en direct.",
         'f4.t':'Signaux IA + ex\u00e9cution automatique','f4.b':"Des configurations forex s\u00e9lectionn\u00e9es avec entr\u00e9e, TP et SL \u2014 rout\u00e9es automatiquement vers votre compte."},
    pt: {'f3.t':'Negocie de qualquer lugar','f3.b':'Aplicativos nativos para iOS e Android com envio de ordens em um toque e alertas ao vivo.',
         'f4.t':'Sinais de IA + execu\u00e7\u00e3o autom\u00e1tica','f4.b':'Configura\u00e7\u00f5es de forex selecionadas com entrada, TP e SL \u2014 encaminhadas automaticamente para a sua conta.'},
    de: {'f3.t':'Handeln von \u00fcberall','f3.b':'Native iOS- und Android-Apps mit Ordereingabe per Tipp und Live-Warnungen.',
         'f4.t':'KI-Signale + Auto-Ausf\u00fchrung','f4.b':'Kuratierte Forex-Setups mit Einstieg, TP und SL \u2014 automatisch auf Ihr Konto geleitet.'},
    ar: {'f3.t':'\u062a\u062f\u0627\u0648\u0644 \u0645\u0646 \u0623\u064a \u0645\u0643\u0627\u0646','f3.b':'\u062a\u0637\u0628\u064a\u0642\u0627\u062a \u0623\u0635\u0644\u064a\u0629 \u0644\u0646\u0638\u0627\u0645\u064a iOS \u0648Android \u0645\u0639 \u0625\u062f\u062e\u0627\u0644 \u0627\u0644\u0623\u0648\u0627\u0645\u0631 \u0628\u0644\u0645\u0633\u0629 \u0648\u0627\u062d\u062f\u0629 \u0648\u062a\u0646\u0628\u064a\u0647\u0627\u062a \u0645\u0628\u0627\u0634\u0631\u0629.',
         'f4.t':'\u0625\u0634\u0627\u0631\u0627\u062a \u0627\u0644\u0630\u0643\u0627\u0621 \u0627\u0644\u0627\u0635\u0637\u0646\u0627\u0639\u064a + \u062a\u0646\u0641\u064a\u0630 \u062a\u0644\u0642\u0627\u0626\u064a','f4.b':'\u0625\u0639\u062f\u0627\u062f\u0627\u062a \u0641\u0648\u0631\u0643\u0633 \u0645\u062e\u062a\u0627\u0631\u0629 \u0645\u0639 \u0633\u0639\u0631 \u0627\u0644\u062f\u062e\u0648\u0644 \u0648\u0627\u0644\u0647\u062f\u0641 \u0648\u0648\u0642\u0641 \u0627\u0644\u062e\u0633\u0627\u0631\u0629 \u2014 \u062a\u064f\u0648\u062c\u0651\u0647 \u062a\u0644\u0642\u0627\u0626\u064a\u064b\u0627 \u0625\u0644\u0649 \u062d\u0633\u0627\u0628\u0643.'},
    hi: {'f3.t':'\u0915\u0939\u0940\u0902 \u0938\u0947 \u092d\u0940 \u091f\u094d\u0930\u0947\u0921 \u0915\u0930\u0947\u0902','f3.b':'iOS \u0914\u0930 Android \u0915\u0947 \u0928\u0947\u091f\u093f\u0935 \u0910\u092a, \u090f\u0915 \u091f\u0948\u092a \u092e\u0947\u0902 \u0911\u0930\u094d\u0921\u0930 \u0914\u0930 \u0932\u093e\u0907\u0935 \u0905\u0932\u0930\u094d\u091f \u0915\u0947 \u0938\u093e\u0925\u0964',
         'f4.t':'AI \u0938\u093f\u0917\u094d\u0928\u0932 + \u0911\u091f\u094b-\u090f\u0917\u094d\u091c\u0940\u0915\u094d\u092f\u0942\u0936\u0928','f4.b':'\u090f\u0902\u091f\u094d\u0930\u0940, TP \u0914\u0930 SL \u0915\u0947 \u0938\u093e\u0925 \u091a\u0941\u0928\u0947 \u0939\u0941\u090f \u092b\u093c\u0949\u0930\u0947\u0915\u094d\u0938 \u0938\u0947\u091f\u0905\u092a \u2014 \u0938\u0940\u0927\u0947 \u0906\u092a\u0915\u0947 \u0916\u093e\u0924\u0947 \u092e\u0947\u0902 \u092d\u0947\u091c\u0947 \u091c\u093e\u0924\u0947 \u0939\u0948\u0902\u0964'},
    zh: {'f3.t':'\u968f\u65f6\u968f\u5730\u4ea4\u6613','f3.b':'\u539f\u751f iOS \u548c Android \u5e94\u7528\uff0c\u4e00\u952e\u4e0b\u5355\uff0c\u5b9e\u65f6\u63d0\u9192\u3002',
         'f4.t':'AI \u4fe1\u53f7 + \u81ea\u52a8\u6267\u884c','f4.b':'\u7cbe\u9009\u5916\u6c47\u4ea4\u6613\u65b9\u6848\uff0c\u5305\u542b\u5165\u573a\u3001\u6b62\u76c8\u548c\u6b62\u635f\uff0c\u81ea\u52a8\u8def\u7531\u81f3\u60a8\u7684\u8d26\u6237\u3002'},
    ro: {'f3.t':'Tranzac\u021biona\u021bi de oriunde','f3.b':'Aplica\u021bii native iOS \u0219i Android cu introducerea ordinelor dintr-o atingere \u0219i alerte live.',
         'f4.t':'Semnale AI + execu\u021bie automat\u0103','f4.b':'Set\u0103ri forex selectate cu intrare, TP \u0219i SL \u2014 direc\u021bionate automat c\u0103tre contul dumneavoastr\u0103.'}
  };
  Object.keys(EXTRA).forEach(function (l) {
    if (!T[l]) return;
    Object.keys(EXTRA[l]).forEach(function (k) { T[l][k] = EXTRA[l][k]; });
  });

  
  var EXTRA2 = {
    en: { 'f5.t': 'Leverage up to 1:500', 'f5.b': 'Amplify your edge responsibly with built-in stop loss and margin guards.' },
    es: { 'f5.t': 'Apalancamiento hasta 1:500', 'f5.b': 'Amplíe su ventaja con responsabilidad gracias al stop loss integrado y a los controles de margen.' },
    fr: { 'f5.t': "Effet de levier jusqu'à 1:500", 'f5.b': "Amplifiez votre avantage de manière responsable grâce au stop loss intégré et aux garde-fous de marge." },
    pt: { 'f5.t': 'Alavancagem até 1:500', 'f5.b': 'Amplie a sua vantagem com responsabilidade, com stop loss integrado e proteções de margem.' },
    de: { 'f5.t': 'Hebel bis zu 1:500', 'f5.b': 'Erweitern Sie Ihren Vorteil verantwortungsvoll mit integriertem Stop-Loss und Margin-Schutz.' },
    ar: { 'f5.t': 'رافعة مالية حتى 1:500', 'f5.b': 'عزّز ميزتك بمسؤولية مع وقف الخسارة المدمج وحماية الهامش.' },
    hi: { 'f5.t': '1:500 तक लीवरेज', 'f5.b': 'बिल्ट-इन स्टॉप लॉस और मार्जिन गार्ड के साथ ज़िम्मेदारी से अपनी बढ़त बढ़ाएँ।' },
    zh: { 'f5.t': '杠杆高达 1:500', 'f5.b': '内置止损与保证金保护，负责任地放大您的优势。' },
    ro: { 'f5.t': 'Levier până la 1:500', 'f5.b': 'Amplificați-vă avantajul în mod responsabil cu stop loss integrat și protecții de marjă.' }
  };
  Object.keys(EXTRA2).forEach(function (l) {
    if (T[l]) Object.keys(EXTRA2[l]).forEach(function (k) { T[l][k] = EXTRA2[l][k]; });
  });

  
  var EXTRA3 = {
    en: { 'all.pill': 'Everything you need', 'all.h2': 'One platform. Infinite opportunities.',
          'all.lede': 'From spot trading to AI signals, copy trading and pre-IPO shares — all in one elegant experience.',
          'all.cta1': 'Trade forex now', 'all.cta2': 'View all pairs' },
    es: { 'all.pill': 'Todo lo que necesita', 'all.h2': 'Una plataforma. Infinitas oportunidades.',
          'all.lede': 'Desde el trading al contado hasta señales de IA, copy trading y acciones pre-IPO: todo en una experiencia elegante.',
          'all.cta1': 'Opere en forex ahora', 'all.cta2': 'Ver todos los pares' },
    fr: { 'all.pill': "Tout ce qu'il vous faut", 'all.h2': 'Une plateforme. Des opportunités infinies.',
          'all.lede': "Du trading au comptant aux signaux IA, en passant par le copy trading et les actions pré-IPO : tout dans une expérience élégante.",
          'all.cta1': 'Trader le forex maintenant', 'all.cta2': 'Voir toutes les paires' },
    pt: { 'all.pill': 'Tudo o que precisa', 'all.h2': 'Uma plataforma. Oportunidades infinitas.',
          'all.lede': 'Do trading à vista aos sinais de IA, copy trading e ações pré-IPO: tudo numa experiência elegante.',
          'all.cta1': 'Negociar forex agora', 'all.cta2': 'Ver todos os pares' },
    de: { 'all.pill': 'Alles, was Sie brauchen', 'all.h2': 'Eine Plattform. Unendliche Möglichkeiten.',
          'all.lede': 'Vom Spot-Handel über KI-Signale und Copy-Trading bis zu Pre-IPO-Aktien – alles in einem eleganten Erlebnis.',
          'all.cta1': 'Jetzt Forex handeln', 'all.cta2': 'Alle Paare ansehen' },
    ar: { 'all.pill': 'كل ما تحتاجه', 'all.h2': 'منصة واحدة. فرص لا حصر لها.',
          'all.lede': 'من التداول الفوري إلى إشارات الذكاء الاصطناعي ونسخ التداول وأسهم الطرح قبل الإدراج — كل ذلك في تجربة أنيقة واحدة.',
          'all.cta1': 'تداول الفوركس الآن', 'all.cta2': 'عرض جميع الأزواج' },
    hi: { 'all.pill': 'आपको जो चाहिए, सब कुछ', 'all.h2': 'एक प्लेटफ़ॉर्म। अनगिनत अवसर।',
          'all.lede': 'स्पॉट ट्रेडिंग से AI सिग्नल, कॉपी ट्रेडिंग और प्री-IPO शेयर तक — सब एक सुंदर अनुभव में।',
          'all.cta1': 'अभी फ़ॉरेक्स ट्रेड करें', 'all.cta2': 'सभी जोड़े देखें' },
    zh: { 'all.pill': '您所需的一切', 'all.h2': '一个平台，无限机会。',
          'all.lede': '从现货交易到 AI 信号、跟单交易和上市前股票，尽在一个优雅的体验中。',
          'all.cta1': '立即交易外汇', 'all.cta2': '查看所有货币对' },
    ro: { 'all.pill': 'Tot ce ai nevoie', 'all.h2': 'O platformă. Oportunități infinite.',
          'all.lede': 'De la tranzacționare spot la semnale AI, copy trading și acțiuni pre-IPO — totul într-o experiență elegantă.',
          'all.cta1': 'Tranzacționează forex acum', 'all.cta2': 'Vezi toate perechile' }
  };
  Object.keys(EXTRA3).forEach(function (l) {
    if (T[l]) Object.keys(EXTRA3[l]).forEach(function (k) { T[l][k] = EXTRA3[l][k]; });
  });

  
  var EXTRA4 = {
    en: { 'all.h2': 'One platform. <em>Infinite opportunities.</em>' },
    es: { 'all.h2': 'Una plataforma. <em>Infinitas oportunidades.</em>' },
    fr: { 'all.h2': 'Une plateforme. <em>Des opportunités infinies.</em>' },
    pt: { 'all.h2': 'Uma plataforma. <em>Oportunidades infinitas.</em>' },
    de: { 'all.h2': 'Eine Plattform. <em>Unendliche Möglichkeiten.</em>' },
    ar: { 'all.h2': 'منصة واحدة. <em>فرص لا حصر لها.</em>' },
    hi: { 'all.h2': 'एक प्लेटफ़ॉर्म। <em>अनगिनत अवसर।</em>' },
    zh: { 'all.h2': '一个平台，<em>无限机会。</em>' },
    ro: { 'all.h2': 'O platformă. <em>Oportunități infinite.</em>' }
  };
  Object.keys(EXTRA4).forEach(function (l) {
    if (T[l]) Object.keys(EXTRA4[l]).forEach(function (k) { T[l][k] = EXTRA4[l][k]; });
  });

  
  var EXTRA5 = {
    en: { 'menu.home':'Home','menu.features':'Features','menu.markets':'Markets','menu.about':'About','menu.blog':'Blog','menu.faq':'FAQ','menu.contact':'Contact','menu.company':'Company','menu.careers':'Careers','menu.press':'Press','menu.glossary':'Glossary','menu.signin':'Sign in','menu.open':'Open free account' },
    es: { 'menu.home':'Inicio','menu.features':'Funciones','menu.markets':'Mercados','menu.about':'Nosotros','menu.blog':'Blog','menu.faq':'Preguntas','menu.contact':'Contacto','menu.company':'Empresa','menu.careers':'Empleo','menu.press':'Prensa','menu.glossary':'Glosario','menu.signin':'Iniciar sesión','menu.open':'Abrir cuenta gratis' },
    fr: { 'menu.home':'Accueil','menu.features':'Fonctionnalités','menu.markets':'Marchés','menu.about':'À propos','menu.blog':'Blog','menu.faq':'FAQ','menu.contact':'Contact','menu.company':'Société','menu.careers':'Carrières','menu.press':'Presse','menu.glossary':'Glossaire','menu.signin':'Se connecter','menu.open':'Ouvrir un compte gratuit' },
    pt: { 'menu.home':'Início','menu.features':'Recursos','menu.markets':'Mercados','menu.about':'Sobre','menu.blog':'Blog','menu.faq':'Perguntas','menu.contact':'Contacto','menu.company':'Empresa','menu.careers':'Carreiras','menu.press':'Imprensa','menu.glossary':'Glossário','menu.signin':'Entrar','menu.open':'Abrir conta grátis' },
    de: { 'menu.home':'Start','menu.features':'Funktionen','menu.markets':'Märkte','menu.about':'Über uns','menu.blog':'Blog','menu.faq':'FAQ','menu.contact':'Kontakt','menu.company':'Unternehmen','menu.careers':'Karriere','menu.press':'Presse','menu.glossary':'Glossar','menu.signin':'Anmelden','menu.open':'Konto kostenlos eröffnen' },
    ar: { 'menu.home':'الرئيسية','menu.features':'الميزات','menu.markets':'الأسواق','menu.about':'من نحن','menu.blog':'المدونة','menu.faq':'الأسئلة','menu.contact':'اتصل بنا','menu.company':'الشركة','menu.careers':'الوظائف','menu.press':'الصحافة','menu.glossary':'المصطلحات','menu.signin':'تسجيل الدخول','menu.open':'افتح حسابًا مجانيًا' },
    hi: { 'menu.home':'होम','menu.features':'विशेषताएँ','menu.markets':'बाज़ार','menu.about':'हमारे बारे में','menu.blog':'ब्लॉग','menu.faq':'सामान्य प्रश्न','menu.contact':'संपर्क','menu.company':'कंपनी','menu.careers':'करियर','menu.press':'प्रेस','menu.glossary':'शब्दावली','menu.signin':'साइन इन','menu.open':'मुफ़्त खाता खोलें' },
    zh: { 'menu.home':'首页','menu.features':'功能','menu.markets':'市场','menu.about':'关于','menu.blog':'博客','menu.faq':'常见问题','menu.contact':'联系','menu.company':'公司','menu.careers':'招聘','menu.press':'新闻','menu.glossary':'术语','menu.signin':'登录','menu.open':'免费开户' },
    ro: { 'menu.home':'Acasă','menu.features':'Funcții','menu.markets':'Piețe','menu.about':'Despre','menu.blog':'Blog','menu.faq':'Întrebări','menu.contact':'Contact','menu.company':'Companie','menu.careers':'Cariere','menu.press':'Presă','menu.glossary':'Glosar','menu.signin':'Conectare','menu.open':'Deschide cont gratuit' }
  };
  Object.keys(EXTRA5).forEach(function (l) {
    if (T[l]) Object.keys(EXTRA5[l]).forEach(function (k) { T[l][k] = EXTRA5[l][k]; });
  });

  var NAMES = { ro:'Română', en:'English', es:'Español', fr:'Français', pt:'Português', de:'Deutsch', ar:'العربية', hi:'हिन्दी', zh:'中文' };

  function detect() {
    try { var saved = localStorage.getItem('sg-lang'); if (saved && T[saved]) return saved; } catch (e) {}
    var list = navigator.languages && navigator.languages.length ? navigator.languages : [navigator.language || 'en'];
    for (var i = 0; i < list.length; i++) {
      var tag = String(list[i] || '').toLowerCase();
      if (T[tag]) return tag;
      var base = tag.split('-')[0];
      if (T[base]) return base;
    }
    return 'en';
  }

  function norm(t) {
    return String(t)
      .replace(/&mdash;/g, '\u2014').replace(/&ndash;/g, '\u2013')
      .replace(/&amp;/g, '&').replace(/&bull;/g, '\u2022')
      .replace(/&nbsp;/g, ' ').replace(/&quot;/g, '"')
      .replace(/&#39;/g, "'")
      .replace(/\s+/g, ' ').trim();
  }
  var REV = null;
  function buildReverse() {
    REV = {};
    var en = T.en;
    Object.keys(en).forEach(function (k) { REV[norm(en[k])] = k; });
  }
  function apply(code) {
    if (!REV) buildReverse();
    var dict = T[code] || T.en;
    var root = document.documentElement;
    root.lang = code;
    root.dir = (code === 'ar') ? 'rtl' : 'ltr';
    var all = document.body.querySelectorAll('*');
    for (var i = 0; i < all.length; i++) {
      var el = all[i];
      var tn = el.tagName;
      if (tn === 'SCRIPT' || tn === 'STYLE' || tn === 'SVG' || tn === 'PATH' || tn === 'svg' || tn === 'path') continue;
      if (el.closest && el.closest('#langMenu')) continue;
      var key = el.__sgKey;
      if (key == null) {
        key = REV[norm(el.innerHTML)];
        if (key == null && el.children.length === 1 && el.children[0].tagName === 'I') {
          key = REV[norm(el.textContent)];
          if (key != null) el.__sgIconHTML = el.children[0].outerHTML;
        }
        if (key == null) continue;
        el.__sgKey = key;
      }
      var val = dict[key] != null ? dict[key] : T.en[key];
      if (val == null) continue;
      el.innerHTML = (el.__sgIconHTML || '') + val;
    }
    var tag = document.getElementById('langCode');
    if (tag) tag.textContent = code.toUpperCase();
    var items = document.querySelectorAll('#langMenu [data-lang]');
    for (var j = 0; j < items.length; j++) items[j].setAttribute('aria-selected', items[j].getAttribute('data-lang') === code ? 'true' : 'false');
  }

  function buildMenu() {
    var menu = document.getElementById('langMenu');
    if (!menu || menu.childElementCount) return;
    Object.keys(T).forEach(function (code) {
      var li = document.createElement('li');
      li.setAttribute('role', 'option');
      li.setAttribute('data-lang', code);
      li.textContent = NAMES[code] || code;
      li.addEventListener('click', function () {
        try { localStorage.setItem('sg-lang', code); } catch (e) {}
        apply(code);
        closeMenu();
      });
      menu.appendChild(li);
    });
  }

  function closeMenu() {
    var m = document.getElementById('langMenu'), b = document.getElementById('langBtn');
    if (m) m.hidden = true;
    if (b) b.setAttribute('aria-expanded', 'false');
  }

  function init() {
    buildMenu();
    var btn = document.getElementById('langBtn'), menu = document.getElementById('langMenu');
    if (btn && menu) {
      btn.addEventListener('click', function (e) {
        e.stopPropagation();
        menu.hidden = !menu.hidden;
        btn.setAttribute('aria-expanded', menu.hidden ? 'false' : 'true');
      });
      document.addEventListener('click', closeMenu);
      document.addEventListener('keydown', function (e) { if (e.key === 'Escape') closeMenu(); });
    }
    apply(detect());
    document.addEventListener('sg:lang', function (e) { apply(e.detail); });
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init);
  else init();
  window.SG_LANG = { apply: apply, detect: detect, available: Object.keys(T) };
})();
