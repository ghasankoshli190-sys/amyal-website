document.addEventListener("DOMContentLoaded", () => {
  const gatewayScreen = document.getElementById("gateway-screen");
  const mainSite = document.getElementById("main-site");
  const btnNewStore = document.getElementById("btn-new-store");
  const btnTiersGateway = document.getElementById("btn-tiers-gateway");
  const tiersSection = document.getElementById("tiers");

  // الانتقال عند الضغط على "أنا متجر جديد"
  if (btnNewStore && gatewayScreen && mainSite) {
    btnNewStore.addEventListener("click", () => {
      gatewayScreen.classList.add("fade-out");
      setTimeout(() => {
        gatewayScreen.classList.add("hidden");
        mainSite.classList.remove("hidden");
        window.scrollTo({ top: 0, behavior: "smooth" });
      }, 400);
    });
  }

  // الانتقال عند الضغط على "سُلّم النجاح (مستويات التجار)"
  if (btnTiersGateway && gatewayScreen && mainSite) {
    btnTiersGateway.addEventListener("click", () => {
      gatewayScreen.classList.add("fade-out");
      setTimeout(() => {
        gatewayScreen.classList.add("hidden");
        mainSite.classList.remove("hidden");
        if (tiersSection) {
          tiersSection.scrollIntoView({ behavior: "smooth" });
        }
      }, 400);
    });
  }

  // ================= تفاعل خريطة منظومة أميال اللوجستية =================
  const ecoHotspots = document.querySelectorAll(".eco-hotspot[data-target]");
  const ecoDetailCards = document.querySelectorAll(".eco-detail-card");
  let highlightTimer = null;

  ecoHotspots.forEach((hotspot) => {
    hotspot.addEventListener("click", () => {
      const targetId = hotspot.getAttribute("data-target");
      const targetCard = document.getElementById(targetId);
      if (!targetCard) return;

      targetCard.scrollIntoView({
        behavior: "smooth",
        block: "center"
      });

      ecoDetailCards.forEach((card) => card.classList.remove("is-active-target"));
      targetCard.classList.add("is-active-target");

      if (highlightTimer) {
        clearTimeout(highlightTimer);
      }
      highlightTimer = setTimeout(() => {
        targetCard.classList.remove("is-active-target");
      }, 2400);
    });
  });

  // ================= أداة فحص مستوى التاجر =================
  const tabExistingTier = document.getElementById("tab-existing-tier");
  const tabNewTier = document.getElementById("tab-new-tier");
  const panelExistingTier = document.getElementById("panel-existing-tier");
  const panelNewTier = document.getElementById("panel-new-tier");
  const ordersInput = document.getElementById("orders-count");
  const btnCheckTier = document.getElementById("btn-check-tier");
  const tierResult = document.getElementById("tier-result");
  const tierCards = document.querySelectorAll(".tier-card");

  const tierLevels = [
    { name: "المستوى 1: المبتدئ", min: 0, max: 49, index: 0 },
    { name: "المستوى 2: البرونزي", min: 50, max: 199, index: 1 },
    { name: "المستوى 3: الفضي", min: 200, max: 499, index: 2 },
    { name: "المستوى 4: الذهبي", min: 500, max: 999, index: 3 },
    { name: "المستوى 5: البلاتيني", min: 1000, max: 2499, index: 4 },
    { name: "المستوى 6: النخبة (الماسي)", min: 2500, max: Infinity, index: 5 }
  ];

  if (tabExistingTier && tabNewTier && panelExistingTier && panelNewTier) {
    tabExistingTier.addEventListener("click", () => {
      tabExistingTier.classList.add("active");
      tabNewTier.classList.remove("active");
      panelExistingTier.classList.remove("hidden");
      panelNewTier.classList.add("hidden");
    });

    tabNewTier.addEventListener("click", () => {
      tabNewTier.classList.add("active");
      tabExistingTier.classList.remove("active");
      panelNewTier.classList.remove("hidden");
      panelExistingTier.classList.add("hidden");
      tierCards.forEach((card) => card.classList.remove("active-tier"));
    });
  }

  function checkMerchantTier() {
    if (!ordersInput || !tierResult) return;
    const count = parseInt(ordersInput.value, 10);

    if (isNaN(count) || count < 0) {
      tierResult.classList.remove("hidden");
      tierResult.classList.add("not-found");
      tierResult.innerHTML = "يرجى إدخال عدد صحيح للطلبيات المسلّمة بنجاح.";
      return;
    }

    const currentTier = tierLevels.find((t) => count >= t.min && count <= t.max);
    const nextTier = tierLevels[currentTier.index + 1];

    tierCards.forEach((card) => card.classList.remove("active-tier"));
    if (tierCards[currentTier.index]) {
      tierCards[currentTier.index].classList.add("active-tier");
    }

    tierResult.classList.remove("hidden", "not-found");
    if (nextTier) {
      const remaining = nextTier.min - count;
      tierResult.innerHTML = `
        <strong>مستواك الحالي:</strong> <span style="color:#0038B8;font-weight:800;">${currentTier.name}</span><br>
        يتبقى لك <strong>${remaining} طلبية مسلّمة بنجاح</strong> للوصول إلى <strong>${nextTier.name}</strong>.
      `;
    } else {
      tierResult.innerHTML = `
        <strong>مستواك الحالي:</strong> <span style="color:#0038B8;font-weight:800;">${currentTier.name}</span><br>
        أنت في أعلى مستوى في شركة أميال! شكراً لكونك شريك نجاح متميز.
      `;
    }
  }

  if (btnCheckTier) {
    btnCheckTier.addEventListener("click", checkMerchantTier);
  }

  if (ordersInput) {
    ordersInput.addEventListener("keydown", (e) => {
      if (e.key === "Enter") {
        e.preventDefault();
        checkMerchantTier();
      }
    });
  }

  // ================= حاسبة سعر التوصيل الفورية =================
  const deliveryPrices = {
    "طرابلس المركز": 10,
    "النوفليين": 10,
    "بن عاشور": 10,
    "شارع الظل": 10,
    "شارع الزاوية": 10,
    "شارع السيدي": 10,
    "شارع النصر": 10,
    "شارع الجمهورية": 10,
    "الصريم": 10,
    "المنصورة": 10,
    "زاوية الدهماني": 10,
    "الظهرة": 10,
    "ابوسته": 10,
    "باب تاجوراء": 10,
    "جامع الصقع": 10,
    "راس حسن": 10,
    "سيدي المصري": 10,
    "حي دمشق": 10,
    "باب بن غشير": 10,
    "حي الاندلس": 10,
    "قرجي": 10,
    "زناتة": 15,
    "الهاني": 15,
    "سوق الجمعة": 15,
    "عرادة": 15,
    "الفرناج": 15,
    "السبعة": 15,
    "تاجوراء": 15,
    "عين زارة": 15,
    "طريق المستل": 15,
    "السدرة": 15,
    "طريق الشوك": 15,
    "الهضبة الخضراء": 15,
    "الهضبة البدري": 15,
    "الهضبة القاسي": 15,
    "الهضبة الشرقية": 15,
    "صلاح الدين": 15,
    "ابوسليم": 15,
    "المشروع": 15,
    "غرغور": 15,
    "قدح": 15,
    "الدريبي": 15,
    "الرياضية": 15,
    "الحي الإسلامي": 15,
    "غوط الشعال": 15,
    "السياحية": 15,
    "ابونواس": 15,
    "قرقارش": 15,
    "جنزور": 15,
    "السراج": 15,
    "طريق المطار": 15,
    "ولي العهد": 15,
    "حي الزهور": 15,
    "حي الانتصار": 15,
    "وادي الربيع": 20,
    "النشيع": 20,
    "الباعيش": 20,
    "الخلة": 20,
    "الجدادعة": 20,
    "الكحيلي": 20,
    "الكريمية": 20,
    "الدعوة الإسلامية": 20,
    "النجيلة": 20,
    "صياد": 20,
    "ورشفانة": 20,
    "الماية": 20,
    "الزهراء": 20,
    "العزيزية": 20,
    "الساعدية": 20,
    "قصر بن غشير": 20,
    "السبيعة": 20,
    "سوق الخميس امسيحل": 20,
    "سوق السبت": 20,
    "الاحياء البرية": 20,
    "الزاوية": 20,
    "صرمان": 20,
    "العجيلات": 25,
    "صبراتة": 25,
    "زوارة": 30,
    "الجميل": 30,
    "رقدالين": 35,
    "زلطن": 35,
    "القربوللي": 20,
    "قصر خيار": 20,
    "العلوص": 20,
    "الخمس": 20,
    "زليتن": 20,
    "مصراتة": 20,
    "سرت": 30,
    "تاورغاء": 30,
    "مسلاتة": 25,
    "ترهونة": 30,
    "بني وليد": 30,
    "بنغازي": 30,
    "اجدابيا": 30,
    "المرج": 30,
    "توكره": 30,
    "قمّينس": 30,
    "سلوق": 30,
    "شحات": 35,
    "البيضاء": 35,
    "سوسة": 35,
    "رأس لانوف": 35,
    "البريقة": 35,
    "بن جواد": 35,
    "طبرق": 40,
    "درنة": 40,
    "القبة": 40,
    "الأبرق": 40,
    "الأبيار": 40,
    "جالو": 40,
    "أوجلة": 40,
    "تازربو": 40,
    "الكفرة": 40,
    "مساعد": 50,
    "سبها": 30,
    "براك الشاطي": 35,
    "أوباري": 40,
    "مرزق": 40,
    "أم الأرانب": 40,
    "القطرون": 40,
    "وادي عتبة": 40,
    "تراغن": 40,
    "غات": 50,
    "غريان": 25,
    "الاصابعة": 25,
    "الزنتان": 35,
    "الرجبان": 35,
    "نالوت": 35,
    "مزدة": 35,
    "العربان": 35,
    "يفرن": 35,
    "الريانية": 35,
    "تيجي": 35,
    "ككلة": 35,
    "الرحيبات": 35,
    "جادو": 35,
    "بدر": 35,
    "كاباو": 35,
    "الحوامد": 35,
    "الجوش": 35,
    "الشقيقة": 35,
    "الشويرف": 35,
    "هون": 30,
    "ودان": 30,
    "سوكنة": 30,
    "زلة": 40,
    "درج": 45,
    "سيناون": 45,
    "وازن": 45,
    "غدامس": 50
  };

  function normalizeArabic(text) {
    return text
      .trim()
      .replace(/[أإآا]/g, "ا")
      .replace(/ى/g, "ي")
      .replace(/ة/g, "ه")
      .replace(/[\u064B-\u065F]/g, "")
      .replace(/\s+/g, " ")
      .toLowerCase();
  }

  const normalizedPriceMap = new Map();
  Object.entries(deliveryPrices).forEach(([city, price]) => {
    normalizedPriceMap.set(normalizeArabic(city), { city, price });
  });

  const citiesList = document.getElementById("cities-list");
  const cityInput = document.getElementById("city-input");
  const btnCalcDelivery = document.getElementById("btn-calc-delivery");
  const calcResult = document.getElementById("calc-result");

  if (citiesList) {
    Object.keys(deliveryPrices).forEach((city) => {
      const option = document.createElement("option");
      option.value = city;
      citiesList.appendChild(option);
    });
  }

  function calculateDeliveryPrice() {
    if (!cityInput || !calcResult) return;
    const rawCity = cityInput.value.trim();
    calcResult.classList.remove("hidden");

    if (!rawCity) {
      calcResult.classList.add("not-found");
      calcResult.innerHTML = "الرجاء كتابة أو اختيار اسم المدينة أولاً.";
      return;
    }

    const matched = normalizedPriceMap.get(normalizeArabic(rawCity));

    if (matched) {
      calcResult.classList.remove("not-found");
      calcResult.innerHTML = `سعر التوصيل إلى <strong>${matched.city}</strong> هو: <strong>${matched.price} د.ل</strong>`;
    } else {
      calcResult.classList.add("not-found");
      calcResult.innerHTML = "عذراً، المدينة غير موجودة في القائمة. يرجى اختيارها من القائمة المنسدلة.";
    }
  }

  if (btnCalcDelivery) {
    btnCalcDelivery.addEventListener("click", calculateDeliveryPrice);
  }

  if (cityInput) {
    cityInput.addEventListener("keydown", (e) => {
      if (e.key === "Enter") {
        e.preventDefault();
        calculateDeliveryPrice();
      }
    });
  }
});
