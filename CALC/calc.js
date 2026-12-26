(function () {
  "use strict";

  var supported = ["es", "en", "fr", "de", "zh"];
  var locale = { es: "es-MX", en: "en-US", fr: "fr-FR", de: "de-DE", zh: "zh-CN" };
  var copy = {
    es: {
      static: {
        greeting: "Hola, ¿cómo estás?", welcome: "Calcula tus ingresos perdidos", lede: "Descubre cuánto dinero pierdes cada mes por consultas o prospectos que no se convierten en ventas. Tarda menos de un minuto.",
        note: "Valores en la moneda que manejes (por ejemplo, USD). Los datos se calculan en tu dispositivo y no se guardan.", leak: "Tu Revenue Leak mensual", year: "Al año", extra: "Ventas extra al mes", half: "Si recuperas solo la mitad, al mes", versus: "Ventas al mes: hoy vs. objetivo", today: "Hoy", goal: "Objetivo", cta: "Quiero mi diagnóstico gratis →",
        formula: "Fórmula: Revenue Leak = prospectos al mes × (cierre objetivo − cierre actual) × valor por venta. Es una estimación para orientar la conversación; el diagnóstico de Ascend AI la calcula con tus datos reales.", invalid: "Tu cierre objetivo debe ser mayor al actual.", tabs: "Tipo de negocio", realty: "Inmobiliaria", software: "SaaS / Software", modeRealty: "Inmobiliaria", modeSaas: "SaaS / Software", waStart: "Hola, usé la calculadora de Revenue Leak de Ascend AI (", waMiddle: "): ", waMonthly: " al mes, cierre ", waTo: "% a ", waValue: "%, valor ", waLeak: ". Mi fuga estimada es ", waEnd: " al mes. Quiero mi diagnóstico gratis."
      },
      modes: [
        { name: "Inmobiliaria", labels: ["Consultas al mes (anuncios y portales)", "Cierre actual (% de consultas que terminan en venta)", "Cierre objetivo (%)", "Comisión promedio por venta"] },
        { name: "SaaS / Software", labels: ["Prospectos al mes", "Cierre actual (% de prospectos que se vuelven clientes)", "Cierre objetivo (%)", "Valor promedio por cliente (contrato)"] }
      ]
    },
    en: {
      static: {
        greeting: "Hello, how are you?", welcome: "Calculate your lost revenue", lede: "Find out how much revenue you lose each month from inquiries or leads that never become sales. It takes less than a minute.",
        note: "Use your preferred currency (for example, USD). Your data is calculated on your device and is not saved.", leak: "Your monthly revenue leak", year: "Per year", extra: "Additional sales per month", half: "If you recover just half, per month", versus: "Monthly sales: today vs. target", today: "Today", goal: "Target", cta: "Get my free assessment →",
        formula: "Formula: Revenue leak = monthly leads × (target close rate − current close rate) × value per sale. This estimate helps guide the conversation; Ascend AI calculates it using your actual data during the assessment.", invalid: "Your target close rate must be higher than your current rate.", tabs: "Business type", realty: "Real estate", software: "SaaS / Software", modeRealty: "Real estate", modeSaas: "SaaS / Software", waStart: "Hello, I used the Ascend AI Revenue Leak calculator (", waMiddle: "): ", waMonthly: " per month, close rate ", waTo: "% to ", waValue: "%, value ", waLeak: ". My estimated revenue leak is ", waEnd: " per month. I would like my free assessment."
      },
      modes: [
        { name: "Real estate", labels: ["Monthly inquiries (ads and portals)", "Current close rate (% of inquiries that become sales)", "Target close rate (%)", "Average commission per sale"] },
        { name: "SaaS / Software", labels: ["Leads per month", "Current close rate (% of leads that become customers)", "Target close rate (%)", "Average value per customer (contract)"] }
      ]
    },
    fr: {
      static: {
        greeting: "Bonjour, comment allez-vous ?", welcome: "Calculez vos revenus perdus", lede: "Découvrez combien de revenus vous perdez chaque mois à cause des demandes ou prospects qui ne deviennent pas des ventes. Cela prend moins d’une minute.",
        note: "Utilisez la devise de votre choix (par exemple, USD). Les données sont calculées sur votre appareil et ne sont pas enregistrées.", leak: "Votre fuite de revenus mensuelle", year: "Par an", extra: "Ventes supplémentaires par mois", half: "Si vous récupérez seulement la moitié, par mois", versus: "Ventes mensuelles : aujourd’hui vs objectif", today: "Aujourd’hui", goal: "Objectif", cta: "Je veux mon diagnostic gratuit →",
        formula: "Formule : fuite de revenus = prospects par mois × (taux de conversion visé − taux actuel) × valeur par vente. Cette estimation aide à orienter la discussion ; Ascend AI la calcule avec vos données réelles lors du diagnostic.", invalid: "Votre taux de conversion visé doit être supérieur au taux actuel.", tabs: "Type d’activité", realty: "Immobilier", software: "SaaS / Logiciels", modeRealty: "Immobilier", modeSaas: "SaaS / Logiciels", waStart: "Bonjour, j’ai utilisé le calculateur de fuite de revenus d’Ascend AI (", waMiddle: " ) : ", waMonthly: " par mois, taux de conversion de ", waTo: "% à ", waValue: " %, valeur de ", waLeak: ". Ma fuite de revenus estimée est de ", waEnd: " par mois. Je souhaite un diagnostic gratuit."
      },
      modes: [
        { name: "Immobilier", labels: ["Demandes par mois (publicités et portails)", "Taux de conversion actuel (% des demandes conclues en vente)", "Taux de conversion visé (%)", "Commission moyenne par vente"] },
        { name: "SaaS / Logiciels", labels: ["Prospects par mois", "Taux de conversion actuel (% de prospects devenant clients)", "Taux de conversion visé (%)", "Valeur moyenne par client (contrat)"] }
      ]
    },
    de: {
      static: {
        greeting: "Hallo, wie geht es Ihnen?", welcome: "Berechnen Sie Ihren Umsatzverlust", lede: "Finden Sie heraus, wie viel Umsatz Ihnen jeden Monat durch Anfragen oder Leads entgeht, die nicht zu Verkäufen werden. Es dauert weniger als eine Minute.",
        note: "Verwenden Sie Ihre bevorzugte Währung (zum Beispiel USD). Die Daten werden auf Ihrem Gerät berechnet und nicht gespeichert.", leak: "Ihr monatlicher Umsatzverlust", year: "Pro Jahr", extra: "Zusätzliche Verkäufe pro Monat", half: "Bei Rückgewinnung der Hälfte pro Monat", versus: "Monatsumsatz: aktuell vs. Ziel", today: "Aktuell", goal: "Ziel", cta: "Kostenlose Analyse anfordern →",
        formula: "Formel: Umsatzverlust = Leads pro Monat × (angestrebte Abschlussquote − aktuelle Abschlussquote) × Wert pro Verkauf. Diese Schätzung dient als Gesprächsgrundlage; Ascend AI berechnet den Wert bei der Analyse anhand Ihrer tatsächlichen Daten.", invalid: "Ihre angestrebte Abschlussquote muss über der aktuellen Quote liegen.", tabs: "Unternehmenstyp", realty: "Immobilien", software: "SaaS / Software", modeRealty: "Immobilien", modeSaas: "SaaS / Software", waStart: "Hallo, ich habe den Umsatzverlust-Rechner von Ascend AI verwendet (", waMiddle: "): ", waMonthly: " pro Monat, Abschlussquote ", waTo: "% bis ", waValue: "%, Wert ", waLeak: ". Mein geschätzter Umsatzverlust beträgt ", waEnd: " pro Monat. Ich möchte eine kostenlose Analyse."
      },
      modes: [
        { name: "Immobilien", labels: ["Anfragen pro Monat (Anzeigen und Portale)", "Aktuelle Abschlussquote (% der Anfragen, die zu Verkäufen werden)", "Angestrebte Abschlussquote (%)", "Durchschnittliche Provision pro Verkauf"] },
        { name: "SaaS / Software", labels: ["Leads pro Monat", "Aktuelle Abschlussquote (% der Leads, die Kunden werden)", "Angestrebte Abschlussquote (%)", "Durchschnittlicher Kundenwert (Vertrag)"] }
      ]
    },
    zh: {
      static: {
        greeting: "您好，最近怎么样？", welcome: "计算您的收入损失", lede: "了解每月有多少收入因咨询或潜在客户未能转化为销售而流失。不到一分钟即可完成。",
        note: "请使用您所在地区的货币（例如 USD）。数据仅在您的设备上计算，不会保存。", leak: "每月收入漏洞", year: "每年", extra: "每月新增销售", half: "追回一半时，每月可挽回", versus: "月销售额：当前与目标", today: "当前", goal: "目标", cta: "预约免费诊断 →",
        formula: "公式：收入漏洞 = 每月潜在客户数 ×（目标成交率 − 当前成交率）× 单笔销售价值。此估算用于帮助沟通；Ascend AI 会在诊断时根据您的真实数据计算。", invalid: "目标成交率必须高于当前成交率。", tabs: "业务类型", realty: "房地产", software: "SaaS / 软件", modeRealty: "房地产", modeSaas: "SaaS / 软件", waStart: "您好，我使用了 Ascend AI 收入漏洞计算器（", waMiddle: "）：每月 ", waMonthly: " 个，成交率从 ", waTo: "% 提高到 ", waValue: "%，单笔价值 ", waLeak: "。预计每月收入损失为 ", waEnd: "。我想预约免费诊断。"
      },
      modes: [
        { name: "房地产", labels: ["每月咨询量（广告和房产平台）", "当前成交率（咨询转化为销售的比例）", "目标成交率（%）", "平均每笔销售佣金"] },
        { name: "SaaS / 软件", labels: ["每月潜在客户数", "当前成交率（潜在客户转化为客户的比例）", "目标成交率（%）", "每位客户的平均合同价值"] }
      ]
    }
  };

  var M = [
    { v: [300, 2, 3, 5000], r: [[0, 2000, 10], [0, 20, 0.1], [0, 30, 0.1], [0, 30000, 250]] },
    { v: [200, 6, 10, 4000], r: [[0, 2000, 10], [0, 50, 0.1], [0, 60, 0.1], [0, 50000, 250]] }
  ];
  var ids = ["a", "b", "c", "d"], cur = 0, language = "es";
  var reduce = window.matchMedia && matchMedia("(prefers-reduced-motion: reduce)").matches;
  function $(id) { return document.getElementById(id); }
  function f(n) { return "$" + Math.round(n).toLocaleString(locale[language]); }
  function paint(range) {
    var min = +range.min, max = +range.max, value = +range.value;
    range.style.setProperty("--p", ((value - min) / (max - min || 1)) * 100 + "%");
  }
  function syncRange(i) {
    var range = $("r" + ids[i]), value = +$(ids[i]).value || 0;
    if (value > +range.max) range.max = value;
    range.value = value;
    paint(range);
  }
  var shown = 0, anim = null;
  function tween(to) {
    if (reduce) { $("m").textContent = f(to); shown = to; return; }
    if (anim) cancelAnimationFrame(anim);
    var from = shown, start = performance.now(), duration = 600;
    (function tick(now) {
      var p = Math.min(1, (now - start) / duration), ease = 1 - Math.pow(1 - p, 3);
      shown = from + (to - from) * ease;
      $("m").textContent = f(shown);
      if (p < 1) anim = requestAnimationFrame(tick);
    })(start);
  }
  function renderLabels() {
    var data = copy[language];
    $("m0").textContent = data.static.modeRealty;
    $("m1").textContent = data.static.modeSaas;
    for (var i = 0; i < 4; i++) $("l" + (i + 1)).textContent = data.modes[cur].labels[i];
  }
  function mode(k) {
    cur = k;
    $("m0").setAttribute("aria-pressed", String(!k));
    $("m1").setAttribute("aria-pressed", String(!!k));
    $("tabs").className = "tabs" + (k ? " k1" : "");
    for (var i = 0; i < 4; i++) {
      var range = $("r" + ids[i]);
      range.min = M[k].r[i][0]; range.max = M[k].r[i][1]; range.step = M[k].r[i][2];
      $(ids[i]).value = M[k].v[i];
      syncRange(i);
    }
    renderLabels();
    calc();
  }
  function calc() {
    var a = +$("a").value || 0, b = +$("b").value || 0, c = +$("c").value || 0, d = +$("d").value || 0;
    var data = copy[language], diff = Math.max(c - b, 0) / 100, extraSales = a * diff, monthlyLoss = extraSales * d;
    $("msg").textContent = c < b ? data.static.invalid : "";
    tween(monthlyLoss);
    $("y").textContent = f(monthlyLoss * 12);
    $("v").textContent = extraSales.toLocaleString(locale[language], { maximumFractionDigits: 1 });
    $("h").textContent = f(monthlyLoss / 2);
    var currentSales = a * b / 100, targetSales = a * Math.max(c, b) / 100, maxSales = Math.max(targetSales, 0.0001);
    $("b1").style.width = Math.max(currentSales / maxSales * 100, 3) + "%";
    $("b2").style.width = "100%";
    $("s1").textContent = currentSales.toLocaleString(locale[language], { maximumFractionDigits: 1 });
    $("s2").textContent = targetSales.toLocaleString(locale[language], { maximumFractionDigits: 1 });
    var message = data.static.waStart + data.modes[cur].name + data.static.waMiddle + a + data.static.waMonthly + b + data.static.waTo + c + data.static.waValue + f(d) + data.static.waLeak + f(monthlyLoss) + data.static.waEnd;
    $("cta").href = "https://wa.me/525519071789?text=" + encodeURIComponent(message);
  }
  function setLanguage(code, save) {
    language = supported.includes(code) ? code : "es";
    var data = copy[language].static;
    var idsToCopy = { greeting: "greeting", welcome: "welcome", lede: "lede", note: "note", leak: "leak-label", year: "year-label", extra: "extra-label", half: "half-label", versus: "vs-label", today: "today-label", goal: "goal-label", cta: "cta", formula: "formula" };
    Object.keys(idsToCopy).forEach(function (key) { $(idsToCopy[key]).textContent = data[key]; });
    $("tabs").setAttribute("aria-label", data.tabs);
    document.documentElement.lang = language === "zh" ? "zh-CN" : language;
    document.title = ({ es: "Calculadora | Ascend AI", en: "Calculator | Ascend AI", fr: "Calculateur | Ascend AI", de: "Rechner | Ascend AI", zh: "计算器 | Ascend AI" })[language];
    document.querySelector('meta[name="description"]').content = ({
      es: "Calcula cuánto ingreso pierdes cada mes por prospectos que no se convierten en ventas.",
      en: "Calculate how much revenue you lose each month from leads that do not become sales.",
      fr: "Calculez les revenus que vous perdez chaque mois à cause des prospects qui ne deviennent pas des ventes.",
      de: "Berechnen Sie, wie viel Umsatz Ihnen jeden Monat durch Leads entgeht, die nicht zu Verkäufen werden.",
      zh: "计算每月因潜在客户未转化为销售而损失的收入。"
    })[language];
    var toggle = document.querySelector(".language-toggle");
    document.querySelector(".language-current").textContent = language.toUpperCase();
    toggle.setAttribute("aria-label", language === "es" ? "Cambiar idioma" : "Change language");
    renderLabels();
    calc();
    if (save) { try { localStorage.setItem("ascend-language", language); } catch (_) { /* storage may be disabled */ } }
  }

  var picker = document.querySelector(".language-picker"), toggle = picker.querySelector(".language-toggle"), menu = picker.querySelector(".language-menu");
  toggle.addEventListener("click", function () {
    var open = toggle.getAttribute("aria-expanded") === "true";
    toggle.setAttribute("aria-expanded", String(!open)); menu.hidden = open;
  });
  menu.addEventListener("click", function (event) {
    var option = event.target.closest("[data-language]");
    if (!option) return;
    setLanguage(option.dataset.language, true); menu.hidden = true; toggle.setAttribute("aria-expanded", "false"); toggle.focus();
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
  mode(0);
  setLanguage(preferred, false);

  $("m0").onclick = function () { mode(0); };
  $("m1").onclick = function () { mode(1); };
  ids.forEach(function (id, i) {
    $(id).oninput = function () { syncRange(i); calc(); };
    $("r" + id).oninput = function () { $(id).value = this.value; paint(this); calc(); };
  });
  var big = $("m");
  big.addEventListener("animationend", function () { big.classList.remove("bump"); });
  document.querySelectorAll("input").forEach(function (el) {
    el.addEventListener("change", function () { big.classList.remove("bump"); void big.offsetWidth; big.classList.add("bump"); });
  });
})();
