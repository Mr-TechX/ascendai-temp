(function () {
  "use strict";

  var supported = ["es", "en", "fr", "de", "zh"];
  var picker = document.querySelector(".language-picker");
  if (!picker) return;
  var toggle = picker.querySelector(".language-toggle");
  var menu = picker.querySelector(".language-menu");
  var current = picker.querySelector(".language-current");
  var original = new Map();

  var walker = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT, {
    acceptNode: function (node) {
      return node.parentElement.closest("script, style, noscript, .language-picker")
        ? NodeFilter.FILTER_REJECT : NodeFilter.FILTER_ACCEPT;
    }
  });
  while (walker.nextNode()) {
    var node = walker.currentNode;
    if (node.nodeValue.trim()) original.set(node, node.nodeValue);
  }


  var phrases = {
    "Servicios": ["Services", "Services", "Leistungen", "服务"],
    "Método": ["Method", "Méthode", "Methode", "方法"],
    "Resultados": ["Results", "Résultats", "Ergebnisse", "成果"],
    "Preguntas": ["FAQ", "Questions", "Fragen", "常见问题"],
    "Diagnóstico gratis": ["Free assessment", "Diagnostic gratuit", "Kostenlose Analyse", "免费诊断"],
    "Growth partner con IA · Inmobiliarias y SaaS / Software": ["AI growth partner · Real estate and SaaS / Software", "Partenaire de croissance IA · Immobilier et SaaS / Logiciels", "KI-Wachstumspartner · Immobilien und SaaS / Software", "人工智能增长伙伴 · 房地产与 SaaS / 软件"],
    "Tu growth": ["Your growth", "Votre partenaire", "Dein Wachstums-", "你的增长"],
    "partner": ["partner", "partenaire", "partner", "伙伴"],
    "con IA": ["with AI", "avec l’IA", "mit KI", "由人工智能驱动"],
    "Medimos el dinero que pierdes en tus ventas, instalamos el sistema que lo recupera y crecemos contigo cada mes.": ["We measure the revenue lost in your sales, install the system that recovers it, and grow with you every month.", "Nous mesurons les revenus perdus dans vos ventes, installons le système qui les récupère et grandissons avec vous chaque mois.", "Wir messen Umsatzverluste, installieren das System, das sie zurückholt, und wachsen jeden Monat mit Ihnen.", "我们衡量销售中的收入损失，部署追回收入的系统，并每月与您共同成长。"],
    "Agenda tu diagnóstico gratis": ["Book your free assessment", "Réservez votre diagnostic gratuit", "Kostenlose Analyse buchen", "预约免费诊断"],
    "Ver servicios": ["Explore services", "Voir les services", "Leistungen ansehen", "查看服务"],
    "Cupos limitados cada mes · Llamada de 30 minutos, sin compromiso": ["Limited monthly spots · 30-minute, no-obligation call", "Places limitées chaque mois · appel de 30 minutes sans engagement", "Begrenzte Plätze pro Monat · 30 Minuten, unverbindlich", "每月名额有限 · 30 分钟通话，无需承诺"],
    "Servicios": ["Services", "Services", "Leistungen", "服务"],
    "Todo lo que instalamos para que": ["Everything we install to help you", "Tout ce que nous installons pour vous aider à", "Alles, was wir einrichten, damit Sie", "我们部署的一切，助您"],
    "vendas más": ["sell more", "vendre plus", "mehr verkaufen", "卖得更多"],
    "La fuga de ingresos": ["Revenue leak", "Fuite de revenus", "Umsatzverlust", "收入流失"],
    "Ejemplo ilustrativo": ["Illustrative example", "Exemple illustratif", "Veranschaulichendes Beispiel", "示例"],
    "perdidos al mes": ["lost per month", "perdus par mois", "Verlust pro Monat", "每月损失"],
    "Hecho para tu industria": ["Built for your industry", "Conçu pour votre secteur", "Für Ihre Branche entwickelt", "为您的行业打造"],
    "Inmobiliarias y desarrolladoras": ["Real estate and developers", "Immobilier et promoteurs", "Immobilien und Projektentwickler", "房地产与开发商"],
    "Empresas SaaS / Software": ["SaaS / Software companies", "Entreprises SaaS / Logiciels", "SaaS- / Softwareunternehmen", "SaaS / 软件公司"],
    "Cuatro etapas,": ["Four stages,", "Quatre étapes,", "Vier Phasen,", "四个阶段，"],
    "un solo sistema": ["one system", "un seul système", "ein System", "一个系统"],
    "Preguntas frecuentes": ["Frequently asked questions", "Questions fréquentes", "Häufige Fragen", "常见问题"],
    "Calculemos cuánto dinero": ["Let's calculate how much money", "Calculons combien d’argent", "Berechnen wir, wie viel Geld", "一起计算"],
    "pierdes hoy": ["you lose today", "vous perdez aujourd’hui", "Sie heute verlieren", "您目前损失了多少"],
    "Calcular mi revenue perdido": ["Calculate my lost revenue", "Calculer mes revenus perdus", "Umsatzverluste berechnen", "计算我的收入损失"],
    "Todos los derechos reservados.": ["All rights reserved.", "Tous droits réservés.", "Alle Rechte vorbehalten.", "版权所有。"],
    "Medir": ["Measure", "Mesurer", "Messen", "衡量"], "Capturar": ["Capture", "Capturer", "Erfassen", "获取"],
    "Cerrar": ["Close", "Conclure", "Abschließen", "成交"], "Escalar": ["Scale", "Développer", "Skalieren", "扩展"],
    "Sistema Ascend AI Growth": ["Ascend AI Growth System", "Système Ascend AI Growth", "Ascend AI Wachstumssystem", "Ascend AI 增长系统"],
    "Automatización comercial": ["Sales automation", "Automatisation commerciale", "Vertriebsautomatisierung", "销售自动化"],
    "Asistentes y chatbots con IA": ["AI assistants and chatbots", "Assistants et chatbots IA", "KI-Assistenten und Chatbots", "人工智能助手与聊天机器人"],
    "Estrategias inbound y outbound": ["Inbound and outbound strategies", "Stratégies inbound et outbound", "Inbound- und Outbound-Strategien", "入站与出站策略"],
    "Coaching para equipos de ventas": ["Sales team coaching", "Coaching des équipes commerciales", "Coaching für Vertriebsteams", "销售团队辅导"],
    "Software a la medida": ["Custom software", "Logiciel sur mesure", "Individuelle Software", "定制软件"],
    "Growth Partner mensual": ["Monthly Growth Partner", "Partenaire de croissance mensuel", "Monatlicher Wachstumspartner", "月度增长伙伴"],
    "Growth Partner": ["Growth Partner", "Partenaire de croissance", "Wachstumspartner", "增长伙伴"],
    "mensual": ["monthly", "mensuel", "monatlich", "月度"],
    "Revenue Leak": ["Revenue Leak", "Fuite de revenus", "Umsatzleck", "收入漏洞"],
    "EUA, Colombia, Argentina y Perú": ["the US, Colombia, Argentina, and Peru", "les États-Unis, la Colombie, l’Argentine et le Pérou", "USA, Kolumbien, Argentinien und Peru", "美国、哥伦比亚、阿根廷和秘鲁"],
    "De ": ["From ", "De ", "Von ", "从 "],
    "A ": ["To ", "À ", "Auf ", "至 "],
    "De": ["From", "De", "Von", "从"],
    "A": ["To", "À", "Auf", "至"],
    "EUA, Colombia, Argentina y Perú": ["the US, Colombia, Argentina, and Peru", "les États-Unis, la Colombie, l’Argentine et le Pérou", "USA, Kolumbien, Argentinien und Peru", "美国、哥伦比亚、阿根廷和秘鲁"],
    ": EUA, Colombia, Argentina y Perú": [": the US, Colombia, Argentina, and Peru", ": les États-Unis, la Colombie, l’Argentine et le Pérou", ": USA, Kolumbien, Argentinien und Peru", "：美国、哥伦比亚、阿根廷和秘鲁"],
    "Después del sistema, seguimos creciendo contigo:": ["After implementation, we keep growing with you:", "Après le déploiement, nous continuons à grandir avec vous :", "Nach der Einführung wachsen wir weiter mit Ihnen:", "系统部署后，我们继续与您共同成长："],
    "(optimización y reporte mensual),": ["(optimization and monthly reporting),", "(optimisation et rapport mensuel),", "(Optimierung und Monatsbericht),", "（优化与月度报告），"],
    "(asistentes de IA y campañas) y": ["(AI assistants and campaigns), and", "(assistants IA et campagnes) et", "(KI-Assistenten und Kampagnen) und", "（人工智能助手与营销活动），以及"],
    "(operador dedicado y visibilidad en buscadores de IA).": ["(a dedicated operator and visibility in AI search engines).", "(opérateur dédié et visibilité dans les moteurs de recherche IA).", "(fester Operator und Sichtbarkeit in KI-Suchmaschinen).", "（专属运营人员及人工智能搜索可见度）。"],
    "Capturar": ["Capture", "Capturer", "Erfassen", "获取"],
    "Escalar": ["Scale", "Développer", "Skalieren", "扩展"],
    "con Ascend AI": ["with Ascend AI", "avec Ascend AI", "mit Ascend AI", "与 Ascend AI 共同成长"],
    "Elbeta Gloves México ·": ["Elbeta Gloves Mexico ·", "Elbeta Gloves Mexique ·", "Elbeta Gloves Mexiko ·", "Elbeta Gloves 墨西哥 ·"],
    "Ascend AI. Todos los derechos reservados.": ["Ascend AI. All rights reserved.", "Ascend AI. Tous droits réservés.", "Ascend AI. Alle Rechte vorbehalten.", "Ascend AI。版权所有。"],
    "de facturación en los primeros 4 meses": ["revenue in the first 4 months", "de chiffre d’affaires au cours des 4 premiers mois", "Umsatz in den ersten 4 Monaten", "前 4 个月收入"],
    "por venta": ["per sale", "par vente", "pro Verkauf", "每笔销售"],
    "el diagnóstico.": ["the assessment.", "le diagnostic.", "die Analyse.", "诊断。"],
    "Cupos limitados cada mes · Llamada de 30 minutos, sin compromiso": ["Limited monthly availability · 30-minute, no-obligation call", "Places limitées chaque mois · appel de 30 minutes sans engagement", "Begrenzte Plätze pro Monat · 30 Minuten, unverbindlich", "每月名额有限 · 30 分钟通话，无需承诺"],
    "La fuga de ingresos": ["Revenue leak", "Fuite de revenus", "Umsatzleck", "收入漏洞"],
    "Ejemplo ilustrativo": ["Illustrative example", "Exemple illustratif", "Veranschaulichendes Beispiel", "示例"],
    "perdidos al mes": ["lost per month", "perdus par mois", "Verlust pro Monat", "每月损失"],
    "Hecho para tu industria": ["Built for your industry", "Conçu pour votre secteur", "Für Ihre Branche entwickelt", "为您的行业打造"],
    "Inmobiliarias y desarrolladoras": ["Real estate and developers", "Immobilier et promoteurs", "Immobilien und Projektentwickler", "房地产与开发商"],
    "Empresas SaaS / Software": ["SaaS / Software companies", "Entreprises SaaS / Logiciels", "SaaS- / Softwareunternehmen", "SaaS / 软件公司"],
    "Cuatro etapas,": ["Four stages,", "Quatre étapes,", "Vier Phasen,", "四个阶段，"],
    "un solo sistema": ["one system", "un seul système", "ein System", "一个系统"],
    "Preguntas frecuentes": ["Frequently asked questions", "Questions fréquentes", "Häufige Fragen", "常见问题"],
    "Calculemos cuánto dinero": ["Let's calculate how much money", "Calculons combien d’argent", "Berechnen wir, wie viel Geld", "一起计算"],
    "pierdes hoy": ["you lose today", "vous perdez aujourd’hui", "Sie heute verlieren", "您目前损失了多少"],
    "Calcular mi revenue perdido": ["Calculate my lost revenue", "Calculer mes revenus perdus", "Umsatzverluste berechnen", "计算我的收入损失"],
    "Todos los derechos reservados.": ["All rights reserved.", "Tous droits réservés.", "Alle Rechte vorbehalten.", "版权所有。"],
    "Calculamos tu fuga de ingresos y fijamos los indicadores.": ["We calculate your revenue leak and set the key metrics.", "Nous calculons votre fuite de revenus et définissons les indicateurs.", "Wir berechnen Ihre Umsatzverluste und legen Kennzahlen fest.", "我们计算收入流失并设定关键指标。"],
    "CRM, calificación con IA y seguimiento automático.": ["CRM, AI qualification, and automated follow-up.", "CRM, qualification par IA et suivi automatisé.", "CRM, KI-Qualifizierung und automatische Nachverfolgung.", "CRM、人工智能资格评估与自动跟进。"],
    "Guiones por etapa y alertas de negocios en riesgo.": ["Stage-based scripts and alerts for at-risk deals.", "Scripts par étape et alertes sur les affaires à risque.", "Phasenskripte und Warnungen für gefährdete Geschäfte.", "分阶段销售话术与风险商机提醒。"],
    "Panel, pronóstico, manuales y capacitación.": ["Dashboard, forecast, playbooks, and training.", "Tableau de bord, prévisions, guides et formation.", "Dashboard, Prognosen, Leitfäden und Schulungen.", "仪表板、预测、手册与培训。"]
  };

  Object.assign(phrases, {
    "Preguntas": ["Questions", "Questions", "Fragen", "问题"],
    "Método": ["Method", "Méthode", "Methode", "方法"],
    "Diagnóstico gratis": ["Free assessment", "Diagnostic gratuit", "Kostenlose Analyse", "免费诊断"],
    "Tu growth": ["Your growth", "Votre partenaire", "Dein Wachstums-", "你的增长"],
    "Ventas mensuales · ejemplo ilustrativo": ["Monthly sales · illustrative example", "Ventes mensuelles · exemple illustratif", "Monatsumsatz · Beispiel", "月销售额 · 示例"],
    "Sistema activo": ["System active", "Système actif", "System aktiv", "系统已启用"],
    "↑ Revenue recuperado": ["↑ Revenue recovered", "↑ Revenus récupérés", "↑ Zurückgewonnener Umsatz", "↑ 已追回收入"],
    "Inicia Ascend AI": ["Ascend AI starts", "Début d’Ascend AI", "Ascend AI startet", "Ascend AI 开始"],
    "Sin sistema": ["Without a system", "Sans système", "Ohne System", "未使用系统"],
    "Con Ascend AI": ["With Ascend AI", "Avec Ascend AI", "Mit Ascend AI", "使用 Ascend AI"],
    "CRM con IA": ["AI-powered CRM", "CRM avec IA", "CRM mit KI", "人工智能 CRM"],
    "Respuesta en WhatsApp": ["WhatsApp response", "Réponse sur WhatsApp", "Antwort auf WhatsApp", "WhatsApp 回复"],
    "Seguimiento automático": ["Automated follow-up", "Suivi automatisé", "Automatische Nachverfolgung", "自动跟进"],
    "Calificación de prospectos": ["Lead qualification", "Qualification des prospects", "Lead-Qualifizierung", "潜在客户筛选"],
    "Coaching de ventas": ["Sales coaching", "Coaching commercial", "Vertriebscoaching", "销售辅导"],
    "Panel de indicadores": ["Metrics dashboard", "Tableau de bord des indicateurs", "Kennzahlen-Dashboard", "指标仪表板"],
    "Ya pagaste por tus prospectos.": ["You already paid for your leads.", "Vous avez déjà payé pour vos prospects.", "Sie haben bereits für Ihre Leads bezahlt.", "您已经为潜在客户付费。"],
    "¿Cuántos se te escapan?": ["How many are slipping away?", "Combien vous échappent ?", "Wie viele gehen Ihnen verloren?", "有多少客户正在流失？"],
    "Cuando las ventas no tienen un sistema, cada etapa pierde dinero: respuestas lentas, seguimientos que nunca se hacen y negocios que se enfrían. Lo llamamos Revenue Leak y es lo primero que medimos, con tus propios datos.": ["Without a sales system, every stage loses money: slow replies, missed follow-ups, and deals that go cold. We call this Revenue Leak, and it is the first thing we measure using your own data.", "Sans système commercial, chaque étape fait perdre de l’argent : réponses tardives, suivis oubliés et ventes qui se refroidissent. Nous appelons cela la fuite de revenus et c’est ce que nous mesurons d’abord, à partir de vos données.", "Ohne Vertriebssystem geht in jeder Phase Geld verloren: langsame Antworten, ausbleibende Nachfassaktionen und erkaltende Geschäfte. Wir nennen das Umsatzleck und messen es zuerst anhand Ihrer Daten.", "销售缺少系统时，每个阶段都会造成收入损失：回复缓慢、跟进遗漏、商机流失。我们称之为收入漏洞，并首先用您的真实数据进行衡量。"],
    "200 prospectos": ["200 leads", "200 prospects", "200 Leads", "200 个潜在客户"],
    "(10% − 6% de cierre)": ["(10% − 6% close rate)", "(10 % − 6 % de conversion)", "(10 % − 6 % Abschlussquote)", "（10% − 6% 成交率）"],
    "$4,000 por venta": ["$4,000 per sale", "4 000 $ par vente", "4.000 $ pro Verkauf", "每笔销售 $4,000"],
    "Los números reales los calculamos contigo en el diagnóstico.": ["We calculate your actual numbers together during the assessment.", "Nous calculons vos chiffres réels ensemble lors du diagnostic.", "Ihre tatsächlichen Zahlen berechnen wir gemeinsam bei der Analyse.", "我们会在诊断过程中与您一起计算实际数据。"],
    "Servicios": ["Services", "Services", "Leistungen", "服务"],
    "Todo lo que instalamos para que": ["Everything we install to help you", "Tout ce que nous installons pour vous aider à", "Alles, was wir einrichten, damit Sie", "我们部署的一切，助您"],
    "Diagnóstico de tu fuga de ingresos, CRM, calificación con IA, seguimiento automático, panel de indicadores y capacitación. Funcionando en 45 a 60 días.": ["Revenue leak assessment, CRM, AI qualification, automated follow-up, metrics dashboard, and training. Up and running in 45 to 60 days.", "Diagnostic de votre fuite de revenus, CRM, qualification par IA, suivi automatisé, tableau de bord et formation. Opérationnel en 45 à 60 jours.", "Analyse Ihres Umsatzlecks, CRM, KI-Qualifizierung, automatische Nachverfolgung, Kennzahlen-Dashboard und Schulung. In 45 bis 60 Tagen einsatzbereit.", "收入漏洞诊断、CRM、人工智能筛选、自动跟进、指标仪表板与培训。45 至 60 天内上线。"],
    "Flujos que responden, dan seguimiento, agendan y reportan solos, para que ningún prospecto se pierda.": ["Automated workflows reply, follow up, schedule, and report so no lead gets lost.", "Des flux automatisés répondent, assurent le suivi, prennent des rendez-vous et génèrent des rapports pour ne perdre aucun prospect.", "Automatisierte Abläufe antworten, fassen nach, vereinbaren Termine und erstellen Berichte, damit kein Lead verloren geht.", "自动化流程负责回复、跟进、预约和报告，避免潜在客户流失。"],
    "Asistentes en WhatsApp y correo que atienden, califican y agendan, con traspaso a una persona cuando hace falta.": ["WhatsApp and email assistants handle inquiries, qualify leads, and book appointments, handing off to a person when needed.", "Des assistants sur WhatsApp et par e-mail répondent, qualifient les prospects et prennent des rendez-vous, avec transfert à une personne si nécessaire.", "Assistenten auf WhatsApp und per E-Mail betreuen Anfragen, qualifizieren Leads und vereinbaren Termine. Bei Bedarf übernehmen Mitarbeitende.", "WhatsApp 和邮件助手负责接待、筛选和预约，必要时转交人工处理。"],
    "Plan de captación con contenido, prospección y campañas para llegar a nuevos mercados.": ["A customer acquisition plan with content, prospecting, and campaigns to reach new markets.", "Un plan d’acquisition avec du contenu, de la prospection et des campagnes pour atteindre de nouveaux marchés.", "Ein Akquiseplan mit Inhalten, Prospecting und Kampagnen für neue Märkte.", "通过内容、客户开发和营销活动触达新市场的获客方案。"],
    "Guiones, entrenamiento y revisión de llamadas para subir la tasa de cierre de tu equipo.": ["Scripts, training, and call reviews to increase your team’s close rate.", "Scripts, formation et analyse des appels pour améliorer le taux de conversion de votre équipe.", "Leitfäden, Training und Gesprächsauswertung für eine höhere Abschlussquote Ihres Teams.", "通过销售话术、培训和通话复盘提升团队成交率。"],
    "Sales Command Center, MIRA Marketing OS y soluciones tecnológicas adaptadas a tu proceso comercial.": ["Sales Command Center, MIRA Marketing OS, and technology solutions tailored to your sales process.", "Sales Command Center, MIRA Marketing OS et solutions technologiques adaptées à votre processus commercial.", "Sales Command Center, MIRA Marketing OS und Technologielösungen für Ihren Vertriebsprozess.", "Sales Command Center、MIRA Marketing OS 及适配您销售流程的技术方案。"],
    "Después del sistema, seguimos creciendo contigo: Core (optimización y reporte mensual), Pro (asistentes de IA y campañas) y Elite (operador dedicado y visibilidad en buscadores de IA).": ["After implementation, we keep growing with you: Core (optimization and monthly reporting), Pro (AI assistants and campaigns), and Elite (a dedicated operator and visibility in AI search engines).", "Après le déploiement, nous continuons à grandir avec vous : Core (optimisation et rapport mensuel), Pro (assistants IA et campagnes) et Elite (opérateur dédié et visibilité dans les moteurs de recherche IA).", "Nach der Einführung wachsen wir weiter mit Ihnen: Core (Optimierung und Monatsbericht), Pro (KI-Assistenten und Kampagnen) und Elite (fester Operator und Sichtbarkeit in KI-Suchmaschinen).", "系统部署后，我们继续与您共同成长：Core（优化与月报）、Pro（人工智能助手与营销活动）和 Elite（专属运营人员及人工智能搜索可见度）。"],
    "Dos sistemas,": ["Two systems,", "Deux systèmes,", "Zwei Systeme,", "两套系统，"],
    "uno para cada negocio": ["one for each business", "un pour chaque activité", "eins für jedes Unternehmen", "各适用于一种业务"],
    "Sistema de Respuesta Inmediata en 45 días": ["45-day Immediate Response System", "Système de réponse immédiate en 45 jours", "Sofortantwort-System in 45 Tagen", "45 天快速响应系统"],
    "Respuesta automática por WhatsApp en menos de 90 segundos": ["Automatic WhatsApp reply in under 90 seconds", "Réponse automatique sur WhatsApp en moins de 90 secondes", "Automatische WhatsApp-Antwort in unter 90 Sekunden", "90 秒内自动回复 WhatsApp"],
    "Calificación por presupuesto, zona y financiamiento": ["Qualification by budget, area, and financing", "Qualification selon le budget, la zone et le financement", "Qualifizierung nach Budget, Gebiet und Finanzierung", "按预算、区域和融资情况筛选"],
    "Visitas agendadas y asignación a tus asesores": ["Scheduled visits assigned to your agents", "Visites planifiées et attribuées à vos conseillers", "Geplante Besichtigungen und Zuweisung an Ihre Berater", "预约看房并分配给您的顾问"],
    "Panel que muestra qué campaña genera cada venta": ["Dashboard showing which campaign generates each sale", "Tableau de bord indiquant quelle campagne génère chaque vente", "Dashboard mit der Kampagne hinter jedem Verkauf", "显示每笔销售来源活动的仪表板"],
    "Sistema de Recuperación de Revenue en 45 días": ["45-day Revenue Recovery System", "Système de récupération des revenus en 45 jours", "Umsatzrückgewinnungssystem in 45 Tagen", "45 天收入追回系统"],
    "Calificación de prospectos con IA y seguimiento automático": ["AI lead qualification and automated follow-up", "Qualification des prospects par IA et suivi automatisé", "KI-Lead-Qualifizierung und automatische Nachverfolgung", "人工智能潜在客户筛选与自动跟进"],
    "Guiones de venta y alertas de negocios en riesgo": ["Sales scripts and at-risk deal alerts", "Scripts de vente et alertes sur les affaires à risque", "Vertriebsskripte und Warnungen bei gefährdeten Geschäften", "销售话术与风险商机提醒"],
    "Pronóstico de ventas en el que puedes confiar": ["A sales forecast you can trust", "Des prévisions de ventes fiables", "Eine verlässliche Umsatzprognose", "可信赖的销售预测"],
    "Panel de indicadores y manuales para tu equipo": ["Metrics dashboard and playbooks for your team", "Tableau de bord et guides pour votre équipe", "Kennzahlen-Dashboard und Leitfäden für Ihr Team", "团队指标仪表板与操作手册"],
    "Semanas 1–2": ["Weeks 1–2", "Semaines 1–2", "Wochen 1–2", "第 1–2 周"],
    "Semanas 2–4": ["Weeks 2–4", "Semaines 2–4", "Wochen 2–4", "第 2–4 周"],
    "Semanas 4–6": ["Weeks 4–6", "Semaines 4–6", "Wochen 4–6", "第 4–6 周"],
    "Semanas 6–9": ["Weeks 6–9", "Semaines 6–9", "Wochen 6–9", "第 6–9 周"],
    "Clientes que ya": ["Clients already", "Des clients qui", "Kunden, die bereits", "已经开始"],
    "crecen": ["growing", "grandissent", "wachsen", "与 Ascend AI"],
    "Crecimiento de facturación y clientes.": ["Revenue and customer growth.", "Croissance du chiffre d’affaires et du nombre de clients.", "Umsatz- und Kundenwachstum.", "收入与客户增长。"],
    "de MRR en 7 meses": ["MRR in 7 months", "de MRR en 7 mois", "MRR in 7 Monaten", "7 个月内的 MRR"],
    "clientes enterprise": ["enterprise customers", "clients grands comptes", "Enterprise-Kunden", "企业客户"],
    "prospectos calificados": ["qualified leads", "prospects qualifiés", "qualifizierte Leads", "合格潜在客户"],
    "Más cierres de ventas y expansión.": ["More closed deals and expansion.", "Plus de ventes conclues et d’expansion.", "Mehr Abschlüsse und Wachstum.", "更多成交与业务拓展。"],
    "en cierres": ["in closed deals", "de ventes conclues", "bei Abschlüssen", "成交率"],
    "menos tiempo en el ciclo de ventas": ["less time in the sales cycle", "de temps en moins dans le cycle de vente", "weniger Zeit im Verkaufszyklus", "销售周期缩短"],
    "Expansión digital a": ["Digital expansion to", "Expansion numérique dans", "Digitale Expansion in", "数字业务拓展至"],
    "Crecimiento de facturación mensual.": ["Monthly revenue growth.", "Croissance du chiffre d’affaires mensuel.", "Monatliches Umsatzwachstum.", "月收入增长。"],
    "de facturación en los primeros 4 meses": ["revenue in the first 4 months", "de chiffre d’affaires au cours des 4 premiers mois", "Umsatz in den ersten 4 Monaten", "前 4 个月收入"],
    "Aplicando la estrategia de Ascend AI": ["Using the Ascend AI strategy", "Grâce à la stratégie d’Ascend AI", "Mit der Ascend-AI-Strategie", "采用 Ascend AI 策略"],
    "Lo que más": ["What we’re", "Ce qu’on nous", "Was uns am häufigsten", "大家最常"],
    "nos preguntan": ["asked most", "demande le plus", "gefragt wird", "问我们的问题"],
    "¿Cuánto cuesta?": ["How much does it cost?", "Combien cela coûte-t-il ?", "Was kostet es?", "费用是多少？"],
    "Depende de cuánto dinero pierdes hoy. En el diagnóstico calculamos tu fuga de ingresos y con ese número te presentamos una propuesta clara.": ["It depends on how much revenue you are losing today. During the assessment, we calculate your revenue leak and use that figure to prepare a clear proposal.", "Cela dépend des revenus que vous perdez actuellement. Lors du diagnostic, nous calculons cette fuite et vous présentons une proposition claire basée sur ce montant.", "Das hängt davon ab, wie viel Umsatz Ihnen heute entgeht. Bei der Analyse berechnen wir das Umsatzleck und erstellen darauf basierend ein klares Angebot.", "这取决于您目前损失了多少收入。诊断时我们会计算收入漏洞，并据此提供清晰的方案。"],
    "¿Cuánto tarda en estar funcionando?": ["How long does it take to go live?", "Combien de temps faut-il pour que tout fonctionne ?", "Wie lange dauert es bis zum Start?", "多久可以投入使用？"],
    "El sistema completo queda listo en 45 a 60 días; la primera automatización puede estar activa en las primeras semanas.": ["The complete system is ready in 45 to 60 days; the first automation can be live within the first few weeks.", "Le système complet est prêt en 45 à 60 jours ; la première automatisation peut être activée dès les premières semaines.", "Das vollständige System ist in 45 bis 60 Tagen einsatzbereit; die erste Automatisierung kann schon in den ersten Wochen starten.", "完整系统将在 45 至 60 天内就绪；首个自动化流程可在最初几周上线。"],
    "¿Tengo que cambiar mi CRM?": ["Do I have to change my CRM?", "Dois-je changer de CRM ?", "Muss ich mein CRM wechseln?", "我需要更换 CRM 吗？"],
    "No necesariamente. Trabajamos con el que ya usas o configuramos uno nuevo si hace falta.": ["Not necessarily. We can work with your current CRM or set up a new one if needed.", "Pas nécessairement. Nous pouvons utiliser votre CRM actuel ou en configurer un nouveau si besoin.", "Nicht unbedingt. Wir arbeiten mit Ihrem bestehenden CRM oder richten bei Bedarf ein neues ein.", "不一定。我们可以使用您现有的 CRM，必要时也可以配置新的系统。"],
    "¿Qué necesitan de mi equipo?": ["What do you need from my team?", "De quoi avez-vous besoin de mon équipe ?", "Was benötigt ihr von meinem Team?", "需要我的团队做什么？"],
    "Una persona responsable, de 2 a 3 horas por semana y acceso a tu CRM, anuncios y datos de ventas. Nosotros construimos, capacitamos y documentamos.": ["One point person, 2 to 3 hours per week, and access to your CRM, ads, and sales data. We build, train, and document everything.", "Une personne référente, 2 à 3 heures par semaine et l’accès à votre CRM, vos publicités et vos données commerciales. Nous construisons, formons et documentons.", "Eine verantwortliche Person, 2 bis 3 Stunden pro Woche sowie Zugriff auf CRM, Anzeigen und Verkaufsdaten. Wir entwickeln, schulen und dokumentieren.", "需要一位负责人、每周 2 至 3 小时，以及 CRM、广告和销售数据的访问权限。我们负责搭建、培训和文档整理。"],
    "Tu sistema funcionando en 60 días o seguimos trabajando sin costo hasta que lo esté. Antes de pagar, ves tu fuga de ingresos calculada con tus propios datos.": ["Your system up and running in 60 days, or we keep working at no cost until it is. Before you pay, see your revenue leak calculated from your own data.", "Votre système opérationnel en 60 jours, sinon nous continuons sans frais jusqu’à ce qu’il le soit. Avant de payer, découvrez votre fuite de revenus calculée à partir de vos données.", "Ihr System ist in 60 Tagen einsatzbereit – andernfalls arbeiten wir kostenlos weiter, bis es soweit ist. Vor der Zahlung sehen Sie Ihr Umsatzleck anhand Ihrer eigenen Daten.", "您的系统将在 60 天内投入使用，否则我们将免费继续工作直至完成。付款前，您可以先查看基于自身数据计算的收入漏洞。"],
    "Calculadora de revenue perdido | ASCEND AI": ["Lost revenue calculator | ASCEND AI", "Calculateur de revenus perdus | ASCEND AI", "Umsatzverlust-Rechner | ASCEND AI", "收入损失计算器 | ASCEND AI"],
    "Roma Norte, Ciudad de México |": ["Roma Norte, Mexico City |", "Roma Norte, Mexico |", "Roma Norte, Mexiko-Stadt |", "墨西哥城 Roma Norte |"],
    "WhatsApp": ["WhatsApp", "WhatsApp", "WhatsApp", "WhatsApp"],
    "Daniel Luna, CEO y fundador ·": ["Daniel Luna, CEO and founder ·", "Daniel Luna, PDG et fondateur ·", "Daniel Luna, CEO und Gründer ·", "Daniel Luna，首席执行官兼创始人 ·"],
    ", CTO (": [", CTO (", ", directeur technique (", ", CTO (", "，首席技术官（"],
    "TecnoProjects Security": ["TecnoProjects Security", "TecnoProjects Security", "TecnoProjects Security", "TecnoProjects Security"]
  });

  function cleanSource(value) {
    // Repair legacy UTF-8 text that was saved as Latin-1, then normalize line breaks.
    if (/[^\x00-\xFF]/.test(value)) return value.replace(/\s+/g, " ").trim();
    try {
      var bytes = new Uint8Array(Array.from(value, function (character) { return character.charCodeAt(0); }));
      return new TextDecoder("utf-8", { fatal: true }).decode(bytes).replace(/\s+/g, " ").trim();
    } catch (_) { return value.replace(/\s+/g, " ").trim(); }
  }

  var translatedAttributes = [
    [".lg", "aria-label", "Ascend AI, inicio", ["Ascend AI, home", "Ascend AI, accueil", "Ascend AI, Startseite", "Ascend AI 首页"]],
    [".chart", "aria-label", "Gráfica ilustrativa: ventas que suben después de instalar el sistema de Ascend AI", ["Illustrative chart: sales growth after installing the Ascend AI system", "Graphique illustratif : hausse des ventes après l’installation du système Ascend AI", "Beispieldiagramm: Umsatzsteigerung nach Einführung des Ascend-AI-Systems", "示意图：安装 Ascend AI 系统后的销售增长"]]
  ];
  var sourceAttributes = translatedAttributes.map(function (item) {
    var element = document.querySelector(item[0]);
    return { element: element, attribute: item[1], source: element && element.getAttribute(item[1]), translations: item[3] };
  });
  var description = document.querySelector('meta[name="description"]');
  var sourceDescription = "Página oficial de AscendAI";
  var descriptions = ["AscendAI official landing page", "Page d’accueil officielle d’AscendAI", "Offizielle Landingpage von AscendAI", "AscendAI 官方首页"];

  function setLanguage(language, save) {
    if (!supported.includes(language)) language = "es";
    original.forEach(function (source, node) {
      var key = cleanSource(source);
      var translated = phrases[key] && phrases[key][supported.indexOf(language) - 1];
      var display = key;
      var leading = (source.match(/^\s*/) || [""])[0];
      var trailing = (source.match(/\s*$/) || [""])[0];
      node.nodeValue = leading + (translated || display) + trailing;
    });
    sourceAttributes.forEach(function (item) {
      if (item.element) item.element.setAttribute(item.attribute, language === "es" ? cleanSource(item.source) : item.translations[supported.indexOf(language) - 1]);
    });
    if (description && sourceDescription) description.content = language === "es" ? sourceDescription : descriptions[supported.indexOf(language) - 1];
    document.documentElement.lang = language === "zh" ? "zh-CN" : language;
    current.textContent = language.toUpperCase();
    toggle.setAttribute("aria-label", language === "es" ? "Cambiar idioma" : "Change language");
    if (save) {
      try { localStorage.setItem("ascend-language", language); } catch (_) { /* storage may be disabled */ }
    }
  }

  toggle.addEventListener("click", function () {
    var isOpen = toggle.getAttribute("aria-expanded") === "true";
    toggle.setAttribute("aria-expanded", String(!isOpen));
    menu.hidden = isOpen;
  });
  menu.addEventListener("click", function (event) {
    var option = event.target.closest("[data-language]");
    if (!option) return;
    setLanguage(option.dataset.language, true);
    menu.hidden = true;
    toggle.setAttribute("aria-expanded", "false");
    toggle.focus();
  });
  document.addEventListener("click", function (event) {
    if (!picker.contains(event.target)) { menu.hidden = true; toggle.setAttribute("aria-expanded", "false"); }
  });
  document.addEventListener("keydown", function (event) {
    if (event.key === "Escape" && !menu.hidden) { menu.hidden = true; toggle.setAttribute("aria-expanded", "false"); toggle.focus(); }
  });

  var preferred = "es";
  try {
    var saved = localStorage.getItem("ascend-language");
    if (saved && supported.includes(saved)) preferred = saved;
    else {
      var browserLanguages = navigator.languages || [navigator.language || "es"];
      var match = browserLanguages.map(function (value) { return value.toLowerCase().split("-")[0]; }).find(function (value) { return supported.includes(value); });
      if (match) preferred = match;
    }
  } catch (_) { /* use browser language when storage is unavailable */ }
  setLanguage(preferred, false);
})();
