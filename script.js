document.addEventListener("DOMContentLoaded", () => {
  const gatewayScreen = document.getElementById("gateway-screen");
  const mainSite = document.getElementById("main-site");
  const btnNewStore = document.getElementById("btn-new-store");
  const btnTiersGateway = document.getElementById("btn-tiers-gateway");
  const tiersSection = document.getElementById("tiers");

  // الانتقال عند الضغط على "أنا متجر جديد"
  if (btnNewStore) {
    btnNewStore.addEventListener("click", () => {
      gatewayScreen.classList.add("fade-out");
      setTimeout(() => {
        gatewayScreen.classList.add("hidden");
        mainSite.classList.remove("hidden");
        window.scrollTo({ top: 0, behavior: "smooth" });
      }, 400);
    });
  }
  // ================= أداة فحص مستوى التاجر =================
  const tabExistingTier = document.getElementById("tab-existing-tier");
  const tabNewTier = document.getElementById("tab-new-tier");
  const panelExistingTier = document.getElementById("panel-existing-tier");
  const panelNewTier = document.getElementById("panel-new-tier");
  const ordersInput = document.getElementById("orders-count");
  const btnCheckTier = document.getElementById("btn-check-tier");
  const tierResult = document.getElementById("tier-result");
  const tierCards = document.querySelectorAll(".tier-card");

  // حدود المستويات (عدّل الأرقام حسب سياسة شركة أميال)
  const tierLevels = [
    { name: "المستوى 1: المبتدئ", min: 0, max: 49, index: 0 },
    { name: "المستوى 2: البرونزي", min: 50, max: 199, index: 1 },
    { name: "المستوى 3: الفضي", min: 200, max: 499, index: 2 },
    { name: "المستوى 4: الذهبي", min: 500, max: 999, index: 3 },
    { name: "المستوى 5: البلاتيني", min: 1000, max: 2499, index: 4 },
    { name: "المستوى 6: النخبة (الماسي)", min: 2500, max: Infinity, index: 5 }
  ];

  if (tabExistingTier && tabNewTier) {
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

    // إزالة التمييز السابق وتمييز بطاقة المستوى الحالي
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

  // الانتقال عند الضغط على "سُلّم النجاح (مستويات التجار)"
  if (btnTiersGateway) {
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

  // قائمة المدن والأسعار (عدّل الأسعار والمدن حسب تسعيرة شركة أميال)
  const shippingRates = [
    { city: "طرابلس", price: "10 د.ل", days: "خلال 24 ساعة" },
    { city: "الزاوية", price: "15 د.ل", days: "24 - 48 ساعة" },
    { city: "مصراتة", price: "20 د.ل", days: "24 - 48 ساعة" },
    { city: "بنغازي", price: "25 د.ل", days: "48 - 72 ساعة" },
    { city: "سبها", price: "35 د.ل", days: "2 - 4 أيام" }
  ];

  const cityInput = document.getElementById("city-input");
  const citiesList = document.getElementById("cities-list");
  const btnCalc = document.getElementById("btn-calc");
  const calcResult = document.getElementById("calc-result");

  if (citiesList) {
    shippingRates.forEach((item) => {
      const option = document.createElement("option");
      option.value = item.city;
      citiesList.appendChild(option);
    });
  }

  function calculateShipping() {
    if (!cityInput || !calcResult) return;
    const query = cityInput.value.trim();

    if (!query) {
      calcResult.classList.remove("hidden");
      calcResult.classList.add("not-found");
      calcResult.innerHTML = "يرجى إدخال أو اختيار اسم المدينة أولاً.";
      return;
    }

    const found = shippingRates.find(
      (item) => item.city === query || item.city.includes(query)
    );

    calcResult.classList.remove("hidden");
    if (found) {
      calcResult.classList.remove("not-found");
      calcResult.innerHTML = `
        <strong>المدينة:</strong> ${found.city} &nbsp;|&nbsp;
        <strong>سعر التوصيل:</strong> <span style="color:#0038B8;font-weight:800;">${found.price}</span> &nbsp;|&nbsp;
        <strong>المدة المتوقعة:</strong> ${found.days}
      `;
    } else {
      calcResult.classList.add("not-found");
      calcResult.innerHTML = `
        لم يتم العثور على تسعيرة مسجلة لـ "<strong>${query}</strong>" في القائمة السريعة. يمكنك التواصل معنا مباشرة لتأكيد التغطية والسعر.
      `;
    }
  }

  if (btnCalc) {
    btnCalc.addEventListener("click", calculateShipping);
  }

  if (cityInput) {
    cityInput.addEventListener("keydown", (e) => {
      if (e.key === "Enter") {
        e.preventDefault();
        calculateShipping();
      }
    });
  }
});