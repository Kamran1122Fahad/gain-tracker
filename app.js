const DEFAULT_PLAN = [
  {
    day: "Day 1",
    meals: [
      { type: "Breakfast", icon: "🍳", calories: 710, protein: 35, items: ["3 eggs", "3 bread slices", "1 banana", "1 glass milk"] },
      { type: "Lunch", icon: "🍗", calories: 800, protein: 48, items: ["Chicken tikka boti, 6 to 10 pieces", "2 to 3 rotis", "Dahi or raita"] },
      { type: "Evening snack", icon: "🥤", calories: 420, protein: 13, items: ["Banana milkshake", "2 dates"] },
      { type: "Dinner", icon: "🍲", calories: 730, protein: 28, items: ["Home cooked salan", "3 rotis", "1 bowl daal"] },
      { type: "Before sleep", icon: "🥜", calories: 170, protein: 7, items: ["A handful of peanuts"] }
    ]
  },
  {
    day: "Day 2",
    meals: [
      { type: "Breakfast", icon: "🥪", calories: 650, protein: 34, items: ["2 egg sandwiches using 3 eggs", "1 glass milk"] },
      { type: "Lunch", icon: "🍛", calories: 820, protein: 37, items: ["Daal chawal", "1 bowl dahi", "2 boiled eggs"] },
      { type: "Evening snack", icon: "🍌", calories: 430, protein: 13, items: ["Peanut butter sandwich", "1 banana"] },
      { type: "Dinner", icon: "🍗", calories: 820, protein: 46, items: ["Chicken salan, 3 to 4 pieces", "3 rotis", "Salad"] },
      { type: "Before sleep", icon: "🥛", calories: 150, protein: 8, items: ["1 glass milk or 1 bowl dahi"] }
    ]
  },
  {
    day: "Day 3",
    meals: [
      { type: "Breakfast", icon: "🫓", calories: 820, protein: 30, items: ["2 egg parathas", "1 bowl dahi", "1 banana"] },
      { type: "Lunch", icon: "🥘", calories: 790, protein: 36, items: ["Keema with potatoes or peas", "3 rotis", "Raita"] },
      { type: "Evening snack", icon: "🥤", calories: 560, protein: 19, items: ["Milk", "Banana", "Peanut butter", "2 dates"] },
      { type: "Dinner", icon: "🫘", calories: 760, protein: 35, items: ["Chana or lobia", "Rice or 3 rotis", "2 boiled eggs"] }
    ]
  },
  {
    day: "Day 4",
    meals: [
      { type: "Breakfast", icon: "🍳", calories: 700, protein: 35, items: ["3 egg omelette with onion and tomato", "3 bread slices", "1 glass milk"] },
      { type: "Lunch", icon: "🍲", calories: 760, protein: 32, items: ["Home cooked salan", "3 rotis", "Add 2 eggs if protein is low"] },
      { type: "Evening snack", icon: "🍌", calories: 500, protein: 17, items: ["Roasted chana or peanuts", "1 banana", "1 glass lassi"] },
      { type: "Dinner", icon: "🍗", calories: 820, protein: 48, items: ["Chicken tikka boti", "Rice or 3 rotis", "Raita and salad"] }
    ]
  },
  {
    day: "Day 5",
    meals: [
      { type: "Breakfast", icon: "🥪", calories: 720, protein: 31, items: ["Peanut butter and banana sandwich", "2 boiled eggs", "1 glass milk"] },
      { type: "Lunch", icon: "🍚", calories: 850, protein: 41, items: ["Chicken pulao or chicken rice", "One good chicken portion", "Dahi"] },
      { type: "Evening snack", icon: "🍎", calories: 410, protein: 8, items: ["Fruit chaat with banana, apple and dates", "A handful of peanuts"] },
      { type: "Dinner", icon: "🍲", calories: 760, protein: 36, items: ["Daal with 3 rotis", "2 egg omelette", "Any available vegetable"] }
    ]
  },
  {
    day: "Day 6",
    meals: [
      { type: "Breakfast", icon: "🍳", calories: 690, protein: 32, items: ["3 eggs", "2 rotis or 3 bread slices", "1 banana", "Tea or milk"] },
      { type: "Lunch", icon: "🥘", calories: 840, protein: 39, items: ["Aloo gosht with proper meat pieces", "3 rotis", "Dahi"] },
      { type: "Evening snack", icon: "🥤", calories: 540, protein: 18, items: ["Banana milkshake", "Peanut butter bread"] },
      { type: "Dinner", icon: "🍜", calories: 780, protein: 43, items: ["Chicken or egg noodles", "150g chicken or 3 eggs"] }
    ]
  },
  {
    day: "Day 7",
    meals: [
      { type: "Breakfast", icon: "🥪", calories: 720, protein: 36, items: ["2 egg and cheese sandwiches", "1 banana", "1 glass milk"] },
      { type: "Lunch", icon: "🍛", calories: 760, protein: 31, items: ["Chana pulao", "2 boiled eggs", "Raita"] },
      { type: "Evening snack", icon: "🍔", calories: 560, protein: 27, items: ["1 chicken burger", "Skip regular fries and soft drink"] },
      { type: "Dinner", icon: "🍲", calories: 650, protein: 31, items: ["Light home cooked salan", "2 to 3 rotis", "Chicken tikka, daal or 2 eggs"] }
    ]
  }
];

const SHOPPING = [
  "24 to 30 eggs",
  "2 to 3 dozen bananas",
  "Bread and atta",
  "Rice",
  "Daal, chana and lobia",
  "Milk or dahi",
  "Peanuts or roasted chana",
  "Peanut butter",
  "Dates",
  "Chicken tikka boti or regular chicken"
];

const ACCENTS = ["sun", "forest", "ocean", "violet", "onyx", "pearl"];
const APPEARANCES = ["light", "dark", "auto"];
const DAY_NAMES = ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday"];
const STORAGE_KEY = "gaintrack.v1";
const PROFILE_FALLBACK = "assets/kamran_profile.jpg";
const colorSchemeMedia = window.matchMedia("(prefers-color-scheme: dark)");
const DEFAULT_STATE = {
  settings: { calories: 2700, steps: 5500, water: 10, protein: 90, theme: "sun", appearance: "light", profileImage: "", planMode: "starter", planName: "Kamran Weight Gain Plan" },
  customPlan: null,
  logs: {},
  weights: [{ date: new Date().toISOString().slice(0, 10), value: 52 }]
};

let state = loadState();
let selectedDate = startOfDay(new Date());
let weekAnchor = startOfWeek(selectedDate);
let currentPage = "home";
let editingMeal = null;
let cropSession = null;
let planEditorSession = null;

const $ = selector => document.querySelector(selector);
const $$ = selector => [...document.querySelectorAll(selector)];

function clone(value) { return JSON.parse(JSON.stringify(value)); }
function loadState() {
  try {
    const parsed = JSON.parse(localStorage.getItem(STORAGE_KEY));
    return parsed ? mergeState(DEFAULT_STATE, parsed) : clone(DEFAULT_STATE);
  } catch {
    return clone(DEFAULT_STATE);
  }
}
function mergeState(base, extra) {
  const incoming = { ...(extra.settings || {}) };
  if (incoming.theme === "dark") {
    incoming.theme = "sun";
    incoming.appearance = "dark";
  }
  const legacyThemes = {
    lime: "forest",
    mint: "forest",
    teal: "forest",
    blue: "ocean",
    sky: "ocean",
    purple: "violet",
    pink: "violet",
    graphite: "onyx",
    orange: "sun",
    gold: "sun",
    coral: "sun",
    red: "sun"
  };
  incoming.theme = legacyThemes[incoming.theme] || incoming.theme;
  if (!ACCENTS.includes(incoming.theme)) incoming.theme = base.settings.theme;
  if (!APPEARANCES.includes(incoming.appearance)) incoming.appearance = base.settings.appearance;
  if (typeof incoming.profileImage !== "string") incoming.profileImage = "";
  if (!["starter", "custom"].includes(incoming.planMode)) incoming.planMode = "starter";
  if (typeof incoming.planName !== "string" || !incoming.planName.trim()) incoming.planName = base.settings.planName;
  const customPlan = isValidPlan(extra.customPlan) ? normalizePlan(extra.customPlan) : null;
  if (incoming.planMode === "custom" && !customPlan) incoming.planMode = "starter";
  return {
    settings: { ...base.settings, ...incoming },
    customPlan,
    logs: extra.logs || {},
    weights: Array.isArray(extra.weights) && extra.weights.length ? extra.weights : clone(base.weights)
  };
}
function saveState() {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    return true;
  } catch {
    showToast("Storage is full. Try a smaller profile picture.");
    return false;
  }
}
function startOfDay(date) { const d = new Date(date); d.setHours(0,0,0,0); return d; }
function startOfWeek(date) { const d = startOfDay(date); const day = d.getDay(); d.setDate(d.getDate() + (day === 0 ? -6 : 1 - day)); return d; }
function addDays(date, amount) { const d = new Date(date); d.setDate(d.getDate() + amount); return d; }
function dateKey(date) { return [date.getFullYear(), String(date.getMonth()+1).padStart(2,"0"), String(date.getDate()).padStart(2,"0")].join("-"); }
function sameDay(a,b) { return dateKey(a) === dateKey(b); }
function getPlanIndex(date) { const day = date.getDay(); return day === 0 ? 6 : day - 1; }
function getDayLog(date, create = true) {
  const key = dateKey(date);
  if (!state.logs[key] && create) state.logs[key] = { meals: {}, custom: [], steps: 0, water: 0 };
  return state.logs[key] || { meals: {}, custom: [], steps: 0, water: 0 };
}
function getMealsForDate(date) {
  const plan = getActivePlan();
  const day = plan[getPlanIndex(date)] || { meals: [] };
  const base = day.meals.map((meal, index) => ({ ...meal, id: meal.id || `plan-${index}`, custom: false }));
  const custom = getDayLog(date, false).custom || [];
  return [...base, ...custom.map(item => ({ ...item, custom: true }))];
}
function isCompleted(date, mealId) { return Boolean(getDayLog(date, false).meals?.[mealId]?.completed); }
function effectiveMeal(date, meal) {
  const entry = getDayLog(date, false).meals?.[meal.id] || {};
  return { ...meal, calories: Number(entry.calories ?? meal.calories), protein: Number(entry.protein ?? meal.protein) };
}
function dailyTotals(date) {
  const meals = getMealsForDate(date);
  return meals.reduce((acc, meal) => {
    if (isCompleted(date, meal.id)) {
      const actual = effectiveMeal(date, meal);
      acc.calories += actual.calories;
      acc.protein += actual.protein;
      acc.meals += 1;
    }
    return acc;
  }, { calories: 0, protein: 0, meals: 0 });
}
function completedPlanMealsThisWeek() {
  let count = 0;
  const weekStart = startOfWeek(new Date());
  const plan = getActivePlan();
  for (let i = 0; i < 7; i += 1) {
    const date = addDays(weekStart, i);
    const day = plan[getPlanIndex(date)] || { meals: [] };
    day.meals.forEach((meal, index) => {
      if (isCompleted(date, meal.id || `plan-${index}`)) count += 1;
    });
  }
  return count;
}
function weekDays(anchor = weekAnchor) { return Array.from({length:7}, (_,i) => addDays(anchor, i)); }
function formatMonth(date) { return date.toLocaleDateString("en-US", { month: "long", year: "numeric" }); }
function formatDayLong(date) { return date.toLocaleDateString("en-US", { weekday: "long", month: "short", day: "numeric" }); }
function clamp(value, min, max) { return Math.min(max, Math.max(min, value)); }
function escapeHTML(text) { return String(text).replace(/[&<>'"]/g, c => ({"&":"&amp;","<":"&lt;",">":"&gt;","'":"&#39;",'"':"&quot;"}[c])); }

function isValidPlan(plan) {
  return Array.isArray(plan) && plan.length === 7 && plan.every(day => day && Array.isArray(day.meals));
}

function normalizePlan(plan) {
  return DAY_NAMES.map((dayName, dayIndex) => {
    const sourceDay = Array.isArray(plan) ? plan[dayIndex] : null;
    const meals = Array.isArray(sourceDay?.meals) ? sourceDay.meals : [];
    return {
      day: dayName,
      meals: meals.map((meal, mealIndex) => ({
        id: typeof meal.id === "string" && meal.id ? meal.id : `diet-${dayIndex}-${mealIndex}-${Date.now()}`,
        type: String(meal.type || `Meal ${mealIndex + 1}`).slice(0, 60),
        icon: String(meal.icon || "🍽️").slice(0, 8),
        calories: clamp(Number(meal.calories) || 0, 0, 5000),
        protein: clamp(Number(meal.protein) || 0, 0, 500),
        items: Array.isArray(meal.items) ? meal.items.map(item => String(item).trim()).filter(Boolean).slice(0, 12) : []
      }))
    };
  });
}

function getActivePlan() {
  if (state.settings.planMode === "custom" && isValidPlan(state.customPlan)) return state.customPlan;
  return DEFAULT_PLAN;
}

function getActivePlanName() {
  return state.settings.planMode === "custom" ? state.settings.planName : "Kamran Weight Gain Plan";
}

function getPlanSummary(plan = getActivePlan()) {
  const daily = plan.map(day => day.meals.reduce((totals, meal) => {
    totals.calories += Number(meal.calories || 0);
    totals.protein += Number(meal.protein || 0);
    totals.meals += 1;
    return totals;
  }, { calories: 0, protein: 0, meals: 0 }));
  const totalMeals = daily.reduce((sum, day) => sum + day.meals, 0);
  const averageCalories = Math.round(daily.reduce((sum, day) => sum + day.calories, 0) / 7);
  const averageProtein = Math.round(daily.reduce((sum, day) => sum + day.protein, 0) / 7);
  return { totalMeals, averageCalories, averageProtein };
}

function getShoppingItems() {
  if (state.settings.planMode !== "custom") return SHOPPING;
  const seen = new Set();
  const items = [];
  getActivePlan().forEach(day => day.meals.forEach(meal => meal.items.forEach(item => {
    const clean = String(item).trim();
    const key = clean.toLowerCase();
    if (clean && !seen.has(key)) {
      seen.add(key);
      items.push(clean);
    }
  })));
  return items.length ? items : ["Add food details to your custom meals to create this list automatically."];
}

function clearPlannedMealLogs() {
  Object.values(state.logs).forEach(log => {
    if (!log?.meals) return;
    Object.keys(log.meals).forEach(id => {
      if (id.startsWith("plan-") || id.startsWith("diet-")) delete log.meals[id];
    });
  });
}


function init() {
  applyTheme(state.settings.theme, state.settings.appearance, false);
  bindEvents();
  bindSystemAppearance();
  renderAll();
  registerServiceWorker();
  startLaunchAnimation();
  requestAnimationFrame(() => updateNavLens(currentPage, true));
}

function renderAll() {
  renderGreeting();
  renderProfile();
  renderWeek();
  renderHome();
  renderPlan();
  renderSettings();
  renderStats();
  renderStreakButton();
}

function renderGreeting() {
  const hour = new Date().getHours();
  $("#greeting").textContent = hour < 12 ? "Good morning!" : hour < 17 ? "Good afternoon!" : "Good evening!";
}

function renderWeek() {
  $("#monthLabel").textContent = formatMonth(selectedDate);
  $("#weekStrip").innerHTML = weekDays().map(date => {
    const dayName = date.toLocaleDateString("en-US", { weekday: "narrow" });
    return `<button class="day-chip ${sameDay(date, selectedDate) ? "active" : ""} ${sameDay(date, new Date()) ? "today" : ""}" data-date="${dateKey(date)}"><span>${dayName}</span><strong>${String(date.getDate()).padStart(2,"0")}</strong></button>`;
  }).join("");
}

function renderHome() {
  const log = getDayLog(selectedDate);
  const totals = dailyTotals(selectedDate);
  const meals = getMealsForDate(selectedDate);
  const weeklyMeals = completedPlanMealsThisWeek();
  const maxWeeklyMeals = Math.max(1, getActivePlan().reduce((sum, day) => sum + day.meals.length, 0));
  const ringPercent = clamp(weeklyMeals / maxWeeklyMeals, 0, 1);
  const ring = $("#progressRing");
  const targetAngle = `${ringPercent * 360}deg`;
  ring.style.setProperty("--progress", "0deg");
  ring.classList.remove("ring-pop");
  $("#progressDays").textContent = weeklyMeals;
  $("#heroSub").textContent = weeklyMeals ? `${Math.round(ringPercent * 100)}% of weekly meals logged` : "Log your first meal today";
  $("#stepsValue").textContent = Number(log.steps || 0).toLocaleString();
  $("#waterValue").textContent = Number(log.water || 0);
  $("#stepsProgress").style.width = "0%";
  $("#waterProgress").style.width = "0%";
  $("#selectedDateLabel").textContent = sameDay(selectedDate, new Date()) ? "Today" : formatDayLong(selectedDate);
  $("#todayCalories").textContent = totals.calories;
  $("#targetCalories").textContent = state.settings.calories;
  $("#proteinTotal").textContent = totals.protein;
  const mealList = $("#mealList");
  mealList.classList.remove("meals-ready");
  mealList.innerHTML = meals.map(meal => renderMealCard(meal)).join("");
  updateSmartSuggestion(totals, meals);

  requestAnimationFrame(() => {
    requestAnimationFrame(() => {
      ring.style.setProperty("--progress", targetAngle);
      ring.classList.add("ring-pop");
      $("#stepsProgress").style.width = `${clamp((log.steps || 0) / state.settings.steps * 100, 0, 100)}%`;
      $("#waterProgress").style.width = `${clamp((log.water || 0) / state.settings.water * 100, 0, 100)}%`;
      mealList.classList.add("meals-ready");
      animateNumbers([
        ["#todayCalories", totals.calories],
        ["#proteinTotal", totals.protein],
        ["#waterValue", Number(log.water || 0)]
      ]);
    });
  });
}

function renderMealCard(meal) {
  const complete = isCompleted(selectedDate, meal.id);
  const actual = effectiveMeal(selectedDate, meal);
  const chips = actual.items.map(item => `<span class="food-chip">${escapeHTML(item)}</span>`).join("");
  return `<article class="meal-card ${complete ? "completed" : ""}" data-meal-id="${meal.id}">
    <div class="meal-header">
      <div class="meal-title-wrap">
        <div class="meal-label"><span class="meal-emoji">${actual.icon || "🍽️"}</span><span class="meal-name">${escapeHTML(actual.type)}</span></div>
        <p class="meal-meta">${actual.calories} kcal, about ${actual.protein}g protein</p>
      </div>
      <button class="meal-check" data-action="toggle" type="button" aria-pressed="${complete}" aria-label="${complete ? "Mark meal as not eaten" : "Mark meal as eaten"}">
        <svg viewBox="0 0 24 24" aria-hidden="true"><path d="m6.8 12.3 3.2 3.2 7.2-7.5"></path></svg>
      </button>
    </div>
    <div class="food-items">${chips}</div>
    <div class="meal-actions">
      <button class="text-button" data-action="edit" type="button">Edit calories</button>
      <span class="meal-status">${complete ? "Eaten" : "Not eaten yet"}</span>
      ${meal.custom ? `<button class="text-button" data-action="delete" type="button">Delete food</button>` : ""}
    </div>
  </article>`;
}

function updateSmartSuggestion(totals, meals) {
  const remaining = state.settings.calories - totals.calories;
  const card = $("#smartCard");
  const title = $("#smartTitle");
  const text = $("#smartText");
  card.style.display = "grid";
  const hour = new Date().getHours();
  const incomplete = meals.find(meal => !isCompleted(selectedDate, meal.id));
  if (totals.calories >= state.settings.calories) {
    title.textContent = "Calorie goal reached 🎉";
    text.textContent = "You have met today’s target. Keep dinner comfortable and stay hydrated.";
  } else if (remaining <= 350) {
    title.textContent = `${remaining} kcal left`;
    text.textContent = "A banana, dahi, peanuts, or one extra roti can close the gap.";
  } else if (hour >= 19 && totals.calories < state.settings.calories * .7 && sameDay(selectedDate, new Date())) {
    title.textContent = "You are behind today’s target";
    text.textContent = "Add a banana shake, chicken tikka, eggs, daal, or one extra roti at dinner.";
  } else if (incomplete) {
    title.textContent = `Next, ${incomplete.type}`;
    text.textContent = `Log it after eating. Around ${effectiveMeal(selectedDate, incomplete).calories} kcal will be added.`;
  } else {
    title.textContent = "All planned meals logged";
    text.textContent = "Great consistency. Add a custom food only if you ate something extra.";
  }
}

function renderStats() {
  const dates = weekDays(startOfWeek(new Date()));
  const totals = dates.map(dailyTotals);
  const calorieSum = totals.reduce((sum, day) => sum + day.calories, 0);
  const proteinSum = totals.reduce((sum, day) => sum + day.protein, 0);
  const waterSum = dates.reduce((sum, day) => sum + Number(getDayLog(day, false).water || 0), 0);
  const usedDays = totals.filter(day => day.meals > 0).length || 1;
  $("#weeklyAverage").textContent = Math.round(calorieSum / usedDays);
  $("#proteinAverage").textContent = Math.round(proteinSum / usedDays);
  $("#waterAverage").textContent = (waterSum / usedDays).toFixed(1);
  $("#mealsLogged").textContent = totals.reduce((sum, day) => sum + day.meals, 0);
  $("#statsTarget").textContent = state.settings.calories;
  const latest = [...state.weights].sort((a,b) => b.date.localeCompare(a.date))[0];
  $("#latestWeight").textContent = latest?.value ?? 52;
  const chart = $("#barChart");
  chart.classList.remove("bars-ready");
  chart.innerHTML = dates.map((date, index) => {
    const pct = clamp(totals[index].calories / state.settings.calories * 100, 0, 120);
    return `<div class="bar-column"><div><div class="bar-value">${totals[index].calories}</div><div class="bar-track"><div class="bar-fill" style="--bar-height:${Math.min(100,pct)}%"></div></div></div><div class="bar-label">${date.toLocaleDateString("en-US", {weekday:"short"}).slice(0,3)}</div></div>`;
  }).join("");
  requestAnimationFrame(() => requestAnimationFrame(() => chart.classList.add("bars-ready")));
}

function renderPlan() {
  const plan = getActivePlan();
  $("#planPageTitle").textContent = getActivePlanName();
  $("#planPageSubtitle").textContent = state.settings.planMode === "custom" ? "Your custom weekly menu" : "Your complete weekly menu";
  $("#planDays").innerHTML = plan.map((day, index) => `<details class="plan-day" ${index === getPlanIndex(new Date()) ? "open" : ""}>
    <summary><div>${escapeHTML(day.day || DAY_NAMES[index])}<small style="display:block;color:var(--muted);font-weight:600;margin-top:3px">${day.meals.length} meals</small></div><span>${index + 1}</span></summary>
    <div class="plan-meals">${day.meals.length ? day.meals.map(meal => `<div class="plan-meal"><div>${escapeHTML(meal.icon || "🍽️")}</div><div><strong>${escapeHTML(meal.type)}, ${Number(meal.calories || 0)} kcal</strong><p>${meal.items.map(escapeHTML).join(", ") || "No food details added"}</p></div></div>`).join("") : `<p class="empty-plan-day">No meals added for this day.</p>`}</div>
  </details>`).join("");
}

function renderProfile() {
  const source = state.settings.profileImage || PROFILE_FALLBACK;
  $$('[data-profile-image]').forEach(image => {
    if (image.getAttribute("src") !== source) image.setAttribute("src", source);
  });
}

function renderSettings() {
  const planSummary = getPlanSummary();
  $("#currentPlanName").textContent = getActivePlanName();
  $("#currentPlanSummary").textContent = `${planSummary.totalMeals} meals, about ${planSummary.averageCalories} kcal and ${planSummary.averageProtein}g protein per day`;
  $("#starterPlanButton").hidden = state.settings.planMode !== "custom";
  $("#calorieGoalInput").value = state.settings.calories;
  $("#stepGoalInput").value = state.settings.steps;
  $("#waterGoalInput").value = state.settings.water;
  $("#proteinGoalInput").value = state.settings.protein;
  $$("#themeGrid button").forEach(button => button.classList.toggle("active", button.dataset.theme === state.settings.theme));
  $$("#appearanceGrid button").forEach(button => button.classList.toggle("active", button.dataset.appearance === state.settings.appearance));
  renderProfile();
}

function bindEvents() {
  $$(".nav-item").forEach(button => button.addEventListener("click", () => setPage(button.dataset.nav)));
  $("#calendarButton").addEventListener("click", () => { selectedDate = startOfDay(new Date()); weekAnchor = startOfWeek(selectedDate); renderWeek(); renderHome(); showToast("Back to today"); });
  $("#streakButton").addEventListener("click", openStreakModal);
  $("#themeButton").addEventListener("click", cycleTheme);
  $("#previousWeek").addEventListener("click", () => { weekAnchor = addDays(weekAnchor, -7); selectedDate = addDays(selectedDate, -7); renderWeek(); renderHome(); });
  $("#nextWeek").addEventListener("click", () => { weekAnchor = addDays(weekAnchor, 7); selectedDate = addDays(selectedDate, 7); renderWeek(); renderHome(); });
  $("#weekStrip").addEventListener("click", event => {
    const chip = event.target.closest("[data-date]");
    if (!chip) return;
    selectedDate = startOfDay(new Date(`${chip.dataset.date}T12:00:00`));
    renderWeek(); renderHome();
  });
  $("#waterPlus").addEventListener("click", () => changeWater(1));
  $("#waterMinus").addEventListener("click", () => changeWater(-1));
  $("#stepsCard").addEventListener("click", openStepsModal);
  $("#mealList").addEventListener("click", handleMealAction);
  $("#quickAdd").addEventListener("click", openQuickSetupMenu);
  $("#shoppingButton").addEventListener("click", openShoppingList);
  $("#editDietPlan")?.addEventListener("click", openDietPlanEditor);
  $("#starterPlanButton")?.addEventListener("click", confirmStarterPlan);
  $("#dietFileInput").addEventListener("change", handleDietFileImport);
  window.addEventListener("resize", () => updateNavLens(currentPage, true));
  window.addEventListener("orientationchange", () => setTimeout(() => updateNavLens(currentPage, true), 120));
  $("#logWeight").addEventListener("click", openWeightModal);
  $("#closeModal").addEventListener("click", closeModal);
  $("#modalBackdrop").addEventListener("click", event => { if (event.target === $("#modalBackdrop")) closeModal(); });
  document.addEventListener("keydown", event => { if (event.key === "Escape") closeModal(); });
  bindInteractiveGlow();
  bindSettings();
}

function bindSettings() {
  const pairs = [
    ["#calorieGoalInput", "calories"],
    ["#stepGoalInput", "steps"],
    ["#waterGoalInput", "water"],
    ["#proteinGoalInput", "protein"]
  ];
  pairs.forEach(([selector, key]) => $(selector).addEventListener("change", event => {
    state.settings[key] = Number(event.target.value);
    saveState(); renderAll(); showToast("Goal updated");
  }));
  $("#themeGrid").addEventListener("click", event => {
    const button = event.target.closest("[data-theme]");
    if (!button) return;
    applyTheme(button.dataset.theme, state.settings.appearance); renderSettings();
    showToast(`${button.textContent.trim()} accent selected`);
  });
  $("#appearanceGrid").addEventListener("click", event => {
    const button = event.target.closest("[data-appearance]");
    if (!button) return;
    applyTheme(state.settings.theme, button.dataset.appearance); renderSettings();
    showToast(`${button.textContent.trim()} mode selected`);
  });
  $("#profilePhotoInput").addEventListener("change", handleProfilePhotoSelection);
  $("#resetProfilePhoto").addEventListener("click", resetProfilePhoto);
  $("#exportData").addEventListener("click", exportBackup);
  $("#importData").addEventListener("change", importBackup);
  $("#resetData").addEventListener("click", confirmReset);
}

function setPage(page) {
  const pageOrder = ["home", "progress", "plan", "settings"];
  const oldIndex = Math.max(0, pageOrder.indexOf(currentPage));
  const newIndex = Math.max(0, pageOrder.indexOf(page));
  document.documentElement.style.setProperty("--page-shift", `${newIndex >= oldIndex ? 14 : -14}px`);
  currentPage = page;
  $$(".page").forEach(section => {
    const active = section.dataset.page === page;
    section.classList.toggle("active", active);
    if (active) restartPageAnimations(section);
  });
  $$(".nav-item").forEach(button => button.classList.toggle("active", button.dataset.nav === page));
  updateNavLens(page);
  if (page === "progress") renderStats();
  if (page === "home") renderHome();
  $("#appShell").scrollTo({ top: 0, behavior: "smooth" });
}

function handleMealAction(event) {
  const actionButton = event.target.closest("[data-action]");
  const card = event.target.closest("[data-meal-id]");
  if (!actionButton || !card) return;
  const meal = getMealsForDate(selectedDate).find(item => item.id === card.dataset.mealId);
  if (!meal) return;
  if (actionButton.dataset.action === "toggle") toggleMeal(meal);
  if (actionButton.dataset.action === "edit") openEditMealModal(meal);
  if (actionButton.dataset.action === "delete") deleteCustomMeal(meal);
}

function toggleMeal(meal) {
  const log = getDayLog(selectedDate);
  log.meals[meal.id] = log.meals[meal.id] || {};
  log.meals[meal.id].completed = !log.meals[meal.id].completed;
  const completedNow = log.meals[meal.id].completed;
  saveState(); renderHome(); renderStats(); renderStreakButton();
  const actual = effectiveMeal(selectedDate, meal);
  if (completedNow) {
    requestAnimationFrame(() => {
      const card = document.querySelector(`[data-meal-id="${meal.id}"]`);
      if (card) card.classList.add("just-completed");
    });
  }
  showToast(completedNow ? `${actual.calories} kcal added` : `${actual.calories} kcal removed`);
  if (navigator.vibrate) navigator.vibrate(completedNow ? [18, 35, 22] : 25);
}

function changeWater(amount) {
  const log = getDayLog(selectedDate);
  log.water = clamp(Number(log.water || 0) + amount, 0, 30);
  saveState(); renderHome(); renderStats();
}

function openModal(title, html) {
  $("#modalTitle").textContent = title;
  $("#modalBody").innerHTML = html;
  $("#modalBackdrop").hidden = false;
  $("#appShell").classList.add("scroll-locked");
}
function closeModal() { $("#modalBackdrop").hidden = true; $("#appShell").classList.remove("scroll-locked"); $("#modal").classList.remove("modal-large"); editingMeal = null; cropSession = null; planEditorSession = null; }

function openStepsModal() {
  const log = getDayLog(selectedDate);
  openModal("Update steps", `<form class="modal-form" id="stepsForm"><label>Steps for ${formatDayLong(selectedDate)}<input name="steps" type="number" inputmode="numeric" min="0" max="100000" value="${Number(log.steps || 0)}" required></label><button class="primary-button" type="submit">Save steps</button><p style="font-size:11px;color:var(--muted);line-height:1.5">This mobile website stores steps manually. Direct Apple Health step access requires an iPhone app using HealthKit.</p></form>`);
  $("#stepsForm").addEventListener("submit", event => {
    event.preventDefault();
    getDayLog(selectedDate).steps = Number(new FormData(event.currentTarget).get("steps"));
    saveState(); closeModal(); renderHome(); showToast("Steps updated");
  });
}

function openEditMealModal(meal) {
  const actual = effectiveMeal(selectedDate, meal);
  editingMeal = meal;
  openModal(`Edit ${meal.type}`, `<form class="modal-form" id="editMealForm">
    <label>Calories<input name="calories" type="number" inputmode="numeric" min="0" max="3000" value="${actual.calories}" required></label>
    <label>Protein, grams<input name="protein" type="number" inputmode="numeric" min="0" max="250" value="${actual.protein}" required></label>
    <button class="primary-button" type="submit">Save values</button>
  </form>`);
  $("#editMealForm").addEventListener("submit", event => {
    event.preventDefault();
    const form = new FormData(event.currentTarget);
    const entry = getDayLog(selectedDate).meals[meal.id] || {};
    entry.calories = Number(form.get("calories"));
    entry.protein = Number(form.get("protein"));
    getDayLog(selectedDate).meals[meal.id] = entry;
    saveState(); closeModal(); renderHome(); renderStats(); showToast("Meal values updated");
  });
}

function openCustomFoodModal() {
  openModal("Add custom food", `<form class="modal-form" id="customFoodForm">
    <label>Food or meal name<input name="name" type="text" placeholder="Example, evening tea and sandwich" maxlength="60" required></label>
    <label>Calories<input name="calories" type="number" inputmode="numeric" min="0" max="3000" placeholder="350" required></label>
    <label>Protein, grams<input name="protein" type="number" inputmode="numeric" min="0" max="250" placeholder="12" required></label>
    <label>Details<input name="details" type="text" placeholder="Tea, milk, bread" maxlength="120"></label>
    <button class="primary-button" type="submit">Add and log food</button>
  </form>`);
  $("#customFoodForm").addEventListener("submit", event => {
    event.preventDefault();
    const form = new FormData(event.currentTarget);
    const id = `custom-${Date.now()}`;
    const custom = {
      id,
      type: String(form.get("name")),
      icon: "🍽️",
      calories: Number(form.get("calories")),
      protein: Number(form.get("protein")),
      items: [String(form.get("details") || "Custom food")]
    };
    const log = getDayLog(selectedDate);
    log.custom.push(custom);
    log.meals[id] = { completed: true };
    saveState(); closeModal(); setPage("home"); renderHome(); renderStats(); showToast(`${custom.calories} kcal added`);
  });
}

function deleteCustomMeal(meal) {
  const log = getDayLog(selectedDate);
  log.custom = log.custom.filter(item => item.id !== meal.id);
  delete log.meals[meal.id];
  saveState(); renderHome(); renderStats(); showToast("Custom food deleted");
}

function openWeightModal() {
  const latest = [...state.weights].sort((a,b) => b.date.localeCompare(a.date))[0];
  openModal("Log weight", `<form class="modal-form" id="weightForm"><label>Weight in kg<input name="weight" type="number" inputmode="decimal" min="30" max="250" step="0.1" value="${latest?.value ?? 52}" required></label><button class="primary-button" type="submit">Save weight</button></form>`);
  $("#weightForm").addEventListener("submit", event => {
    event.preventDefault();
    const value = Number(new FormData(event.currentTarget).get("weight"));
    state.weights.push({ date: dateKey(new Date()), value });
    saveState(); closeModal(); renderStats(); showToast("Weight logged");
  });
}

function openShoppingList() {
  const items = getShoppingItems();
  const note = state.settings.planMode === "custom"
    ? "This list is created automatically from the food details in your custom plan."
    : "You do not need oats, whey protein, or mass gainers for this plan.";
  openModal("Weekly shopping", `<div class="shopping-list">${items.map((item,index) => `<label class="shopping-item"><input type="checkbox" data-shop="${index}"><span>${escapeHTML(item)}</span></label>`).join("")}</div><p style="font-size:11px;color:var(--muted);line-height:1.5;margin-top:16px">${escapeHTML(note)}</p>`);
}

function cycleTheme() {
  const button = $("#themeButton");
  button.classList.remove("theme-spin");
  void button.offsetWidth;
  button.classList.add("theme-spin");
  const resolved = resolveAppearance(state.settings.appearance);
  const next = resolved === "dark" ? "light" : "dark";
  applyTheme(state.settings.theme, next);
  renderSettings();
  setTimeout(() => button.classList.remove("theme-spin"), 620);
  showToast(`${next === "dark" ? "Dark" : "Light"} mode`);
}

function resolveAppearance(appearance) {
  return appearance === "auto" ? (colorSchemeMedia.matches ? "dark" : "light") : appearance;
}

function applyTheme(theme, appearance = state.settings.appearance, persist = true) {
  state.settings.theme = ACCENTS.includes(theme) ? theme : "sun";
  state.settings.appearance = APPEARANCES.includes(appearance) ? appearance : "light";
  document.body.dataset.theme = state.settings.theme;
  document.body.dataset.mode = resolveAppearance(state.settings.appearance);
  document.body.dataset.appearance = state.settings.appearance;
  updateThemeButton();
  requestAnimationFrame(updateBrowserThemeColor);
  if (persist) saveState();
}

function updateThemeButton() {
  const button = $("#themeButton");
  if (!button) return;
  const dark = document.body.dataset.mode === "dark";
  button.setAttribute("aria-label", dark ? "Switch to light mode" : "Switch to dark mode");
  const path = button.querySelector("path");
  if (path) path.setAttribute("d", dark ? "M12 3v2M12 19v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M3 12h2M19 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4M16 12a4 4 0 1 1-8 0 4 4 0 0 1 8 0Z" : "M12 3a9 9 0 1 0 9 9 7 7 0 0 1-9-9Z");
}

function updateBrowserThemeColor() {
  const value = getComputedStyle(document.body).getPropertyValue("--page").trim() || "#f4f5f2";
  document.querySelector('meta[name="theme-color"]').setAttribute("content", value);
}

function bindSystemAppearance() {
  const update = () => {
    if (state.settings.appearance === "auto") {
      applyTheme(state.settings.theme, "auto", false);
      renderSettings();
    }
  };
  if (colorSchemeMedia.addEventListener) colorSchemeMedia.addEventListener("change", update);
  else if (colorSchemeMedia.addListener) colorSchemeMedia.addListener(update);
}




function updateNavLens(page = currentPage, instant = false) {
  const nav = $(".bottom-nav");
  const lens = $(".nav-lens");
  const button = document.querySelector(`.nav-item[data-nav="${page}"]`);
  if (!nav || !lens || !button) return;
  const navBox = nav.getBoundingClientRect();
  const buttonBox = button.getBoundingClientRect();
  if (!navBox.width || !buttonBox.width) return;
  if (instant) lens.style.transition = "none";
  nav.style.setProperty("--lens-left", `${buttonBox.left - navBox.left}px`);
  nav.style.setProperty("--lens-width", `${buttonBox.width}px`);
  lens.classList.remove("lens-moving");
  void lens.offsetWidth;
  if (!instant) {
    lens.classList.add("lens-moving");
    setTimeout(() => lens.classList.remove("lens-moving"), 330);
  }
  if (instant) requestAnimationFrame(() => { lens.style.transition = ""; });
}


function isDietDayComplete(date) {
  const day = getActivePlan()[getPlanIndex(date)];
  if (!day || !Array.isArray(day.meals) || day.meals.length === 0) return false;
  return day.meals.every((meal, index) => isCompleted(date, meal.id || `plan-${index}`));
}

function getStreakStats() {
  const today = startOfDay(new Date());
  const completedToday = isDietDayComplete(today);
  let cursor = completedToday ? today : addDays(today, -1);
  let current = 0;
  for (let i = 0; i < 730 && isDietDayComplete(cursor); i += 1) {
    current += 1;
    cursor = addDays(cursor, -1);
  }

  let best = 0;
  let running = 0;
  const scanStart = addDays(today, -364);
  for (let i = 0; i < 365; i += 1) {
    const date = addDays(scanStart, i);
    if (isDietDayComplete(date)) {
      running += 1;
      best = Math.max(best, running);
    } else {
      running = 0;
    }
  }

  const week = weekDays(startOfWeek(today)).map(date => ({
    date,
    completed: date <= today && isDietDayComplete(date),
    future: date > today,
    today: sameDay(date, today)
  }));
  return { current, best, completedThisWeek: week.filter(item => item.completed).length, week };
}

function renderStreakButton() {
  const badge = $("#streakBadge");
  const button = $("#streakButton");
  if (!badge || !button) return;
  const stats = getStreakStats();
  badge.textContent = stats.current;
  badge.hidden = stats.current <= 0;
  button.classList.toggle("has-streak", stats.current > 0);
  button.setAttribute("aria-label", `${stats.current} day diet streak. Open streak details`);
}

function openStreakModal() {
  const stats = getStreakStats();
  const dayNames = ["M", "T", "W", "T", "F", "S", "S"];
  const weekMarkup = stats.week.map((item, index) => `<div class="streak-day ${item.completed ? "complete" : ""} ${item.today ? "today" : ""} ${item.future ? "future" : ""}"><span>${dayNames[index]}</span><b>${item.completed ? "✓" : item.date.getDate()}</b></div>`).join("");
  const message = stats.current
    ? `You have followed every planned meal for ${stats.current} consecutive ${stats.current === 1 ? "day" : "days"}.`
    : "Complete every planned meal today to start your streak.";
  openModal("Diet streaks", `<section class="streak-sheet">
    <div class="streak-hero">
      <div class="streak-fire" aria-hidden="true"><img src="assets/streak_fire.png" alt=""></div>
      <p>Current streak</p>
      <strong>${stats.current}</strong>
      <h3>${stats.current === 1 ? "Day Streak" : "Days Streak"}</h3>
      <small>${escapeHTML(message)}</small>
    </div>
    <div class="streak-week-card">
      <div class="streak-week-heading"><strong>This week</strong><span>${stats.completedThisWeek} of 7 days</span></div>
      <div class="streak-week-grid">${weekMarkup}</div>
      <div class="streak-divider"></div>
      <div class="streak-summary-row"><span><b>${stats.best}</b><small>Best streak</small></span><span><b>${stats.completedThisWeek}</b><small>Days followed</small></span></div>
      <p class="streak-rule">A day counts when every planned meal for that day is marked as eaten.</p>
    </div>
  </section>`);
}

function bindInteractiveGlow() {
  const selector = [
    ".icon-button", ".small-circle", ".mini-control", ".nav-item", ".nav-add",
    ".meal-check", ".text-button", ".quick-setup-card", ".theme-grid button",
    ".appearance-grid button", ".wide-button", ".primary-button", ".metric-card.tappable"
  ].join(",");
  document.addEventListener("pointerdown", event => {
    const target = event.target.closest(selector);
    if (!target || target.disabled) return;
    const rect = target.getBoundingClientRect();
    target.style.setProperty("--tap-x", `${event.clientX - rect.left}px`);
    target.style.setProperty("--tap-y", `${event.clientY - rect.top}px`);
    target.classList.remove("tap-glow");
    void target.offsetWidth;
    target.classList.add("tap-glow");
    window.setTimeout(() => target.classList.remove("tap-glow"), 520);
  }, { passive: true });
}

function openQuickSetupMenu() {
  openModal("Diet plan and quick add", `<div class="quick-setup-grid">
    <button class="quick-setup-card" id="quickEditPlan" type="button"><span class="quick-icon">🍽️</span><div><strong>Create or edit diet plan</strong><small>Change all seven days, meals, calories, protein, and food details.</small></div><span class="quick-arrow">›</span></button>
    <button class="quick-setup-card" id="quickImportPlan" type="button"><span class="quick-icon">📄</span><div><strong>Import a diet file</strong><small>Analyse TXT, Notes text, Markdown, CSV, JSON, or a GainTrack backup.</small></div><span class="quick-arrow">›</span></button>
    <button class="quick-setup-card" id="quickAddFood" type="button"><span class="quick-icon">＋</span><div><strong>Add food eaten today</strong><small>Log an extra tea, shake, roti, snack, or any food not in the plan.</small></div><span class="quick-arrow">›</span></button>
  </div>`);
  $("#quickEditPlan").addEventListener("click", openDietPlanEditor);
  $("#quickImportPlan").addEventListener("click", () => $("#dietFileInput").click());
  $("#quickAddFood").addEventListener("click", openCustomFoodModal);
}

async function handleDietFileImport(event) {
  const file = event.target.files?.[0];
  event.target.value = "";
  if (!file) return;
  if (file.size > 2_500_000) {
    showToast("Choose a text file smaller than 2.5 MB");
    return;
  }
  try {
    const text = await file.text();
    const result = analyseDietFile(text, file.name);
    if (result.kind === "backup") {
      state = mergeState(DEFAULT_STATE, result.state);
      saveState();
      applyTheme(state.settings.theme, state.settings.appearance, false);
      closeModal();
      renderAll();
      setPage("home");
      showToast("All GainTrack data imported");
      return;
    }
    applyImportedDietPlan(result);
  } catch (error) {
    console.error(error);
    showToast(error?.message || "Could not analyse that file");
  }
}

function analyseDietFile(text, filename = "diet plan") {
  const source = String(text || "").trim();
  if (!source) throw new Error("The selected file is empty");

  try {
    const parsed = JSON.parse(source);
    if (parsed && typeof parsed === "object" && parsed.settings && parsed.logs) {
      return { kind: "backup", state: parsed };
    }
    const candidate = Array.isArray(parsed) ? parsed : parsed.customPlan || parsed.dietPlan || parsed.plan || parsed.weeklyPlan;
    const plan = coerceImportedPlan(candidate);
    if (plan) {
      return {
        kind: "plan",
        plan,
        name: String(parsed.planName || parsed.name || importedPlanName(filename)).slice(0, 48),
        settings: extractImportedSettings(parsed.settings || parsed)
      };
    }
  } catch {
    // Continue with CSV and plain text analysis.
  }

  if (/\.csv$/i.test(filename) || /^\s*(day|weekday)\s*,\s*(meal|type)/im.test(source)) {
    const csvResult = parseDietCsv(source, filename);
    if (csvResult) return csvResult;
  }

  return parseDietText(source, filename);
}

function coerceImportedPlan(candidate) {
  if (!candidate) return null;
  if (Array.isArray(candidate)) {
    if (!candidate.length) return null;
    const mapped = DAY_NAMES.map((dayName, index) => {
      const sourceDay = candidate[index] || {};
      const meals = Array.isArray(sourceDay.meals) ? sourceDay.meals : Array.isArray(sourceDay) ? sourceDay : [];
      return { day: dayName, meals };
    });
    return mapped.some(day => day.meals.length) ? normalizePlan(mapped) : null;
  }
  if (typeof candidate === "object") {
    const mapped = DAY_NAMES.map(dayName => {
      const key = Object.keys(candidate).find(item => item.toLowerCase().startsWith(dayName.toLowerCase().slice(0, 3)));
      const sourceDay = key ? candidate[key] : null;
      const meals = Array.isArray(sourceDay?.meals) ? sourceDay.meals : Array.isArray(sourceDay) ? sourceDay : [];
      return { day: dayName, meals };
    });
    return mapped.some(day => day.meals.length) ? normalizePlan(mapped) : null;
  }
  return null;
}

function parseDietCsv(text, filename) {
  const rows = text.split(/\r?\n/).filter(line => line.trim()).map(parseCsvLine);
  if (rows.length < 2) return null;
  const headers = rows[0].map(value => value.trim().toLowerCase());
  const indexOf = (...names) => headers.findIndex(header => names.some(name => header === name || header.includes(name)));
  const dayIndex = indexOf("day", "weekday");
  const mealIndex = indexOf("meal", "type");
  const foodIndex = indexOf("food", "items", "details");
  const calorieIndex = indexOf("calorie", "kcal");
  const proteinIndex = indexOf("protein");
  const iconIndex = indexOf("icon", "emoji");
  if (dayIndex < 0 || mealIndex < 0) return null;
  const plan = DAY_NAMES.map(day => ({ day, meals: [] }));
  rows.slice(1).forEach((row, rowIndex) => {
    const targetDay = importedDayIndex(row[dayIndex]);
    if (targetDay < 0) return;
    const items = String(row[foodIndex] || "").split(/[;|]/).map(item => item.trim()).filter(Boolean);
    const mealType = String(row[mealIndex] || `Meal ${rowIndex + 1}`).trim();
    const estimate = estimateMealNutrition(items, mealType);
    plan[targetDay].meals.push({
      id: `diet-${targetDay}-${rowIndex}-${Date.now()}`,
      type: mealType,
      icon: String(row[iconIndex] || mealIconForType(mealType)),
      calories: Number(row[calorieIndex]) || estimate.calories,
      protein: Number(row[proteinIndex]) || estimate.protein,
      items: items.length ? items : [mealType]
    });
  });
  if (!plan.some(day => day.meals.length)) return null;
  fillMissingImportedDays(plan);
  return { kind: "plan", plan: normalizePlan(plan), name: importedPlanName(filename), settings: extractImportedSettings({}) };
}

function parseCsvLine(line) {
  const values = [];
  let current = "";
  let quoted = false;
  for (let index = 0; index < line.length; index += 1) {
    const char = line[index];
    if (char === '"' && line[index + 1] === '"' && quoted) {
      current += '"';
      index += 1;
    } else if (char === '"') {
      quoted = !quoted;
    } else if (char === "," && !quoted) {
      values.push(current);
      current = "";
    } else {
      current += char;
    }
  }
  values.push(current);
  return values;
}

function parseDietText(text, filename) {
  const settings = extractImportedSettings(text);
  const plan = DAY_NAMES.map(day => ({ day, meals: [] }));
  let currentDay = -1;
  let currentMeal = null;
  let firstHeading = "";
  let sawDay = false;
  const lines = text.split(/\r?\n/);

  for (const originalLine of lines) {
    const line = cleanImportedLine(originalLine);
    if (!line) continue;
    if (/^(daily backup rule|backup rule|cheap weekly shopping list|shopping list|progress check|notes?|important notes?)\b/i.test(line)) break;

    const day = importedDayIndex(line);
    if (day >= 0 && isDayHeading(line)) {
      currentDay = day;
      currentMeal = null;
      sawDay = true;
      continue;
    }

    if (!sawDay && !firstHeading && !isMealHeading(line) && line.length < 80) firstHeading = line;
    if (currentDay < 0) currentDay = 0;

    const mealHeading = parseMealHeading(line);
    if (mealHeading) {
      currentMeal = {
        id: `diet-${currentDay}-${plan[currentDay].meals.length}-${Date.now()}`,
        type: mealHeading.type,
        icon: mealIconForType(mealHeading.type),
        calories: null,
        protein: null,
        items: []
      };
      if (mealHeading.rest) currentMeal.items.push(mealHeading.rest);
      plan[currentDay].meals.push(currentMeal);
      continue;
    }

    if (!currentMeal) continue;
    const calorieMatch = line.match(/(?:calories?\s*[:=]?\s*|)(\d{2,4})\s*(?:kcal|calories?)\b/i);
    const proteinMatch = line.match(/(?:protein\s*[:=]?\s*|)(\d{1,3})\s*g(?:rams?)?\s*(?:protein)?\b/i);
    if (calorieMatch) currentMeal.calories = Number(calorieMatch[1]);
    if (proteinMatch) currentMeal.protein = Number(proteinMatch[1]);
    const metadataOnly = Boolean(calorieMatch || proteinMatch) && line.replace(/\d+/g, "").replace(/kcal|calories?|protein|grams?|g|about|and|,|:|=/gi, "").trim().length < 4;
    if (!metadataOnly) currentMeal.items.push(line);
  }

  const parsedDays = plan.filter(day => day.meals.length);
  if (!parsedDays.length) throw new Error("No day and meal structure was found in that file");
  if (!sawDay && plan[0].meals.length) {
    for (let index = 1; index < 7; index += 1) plan[index].meals = clone(plan[0].meals);
  } else {
    fillMissingImportedDays(plan);
  }

  plan.forEach((day, dayIndex) => day.meals.forEach((meal, mealIndex) => {
    meal.id = `diet-${dayIndex}-${mealIndex}-${Date.now()}`;
    meal.items = meal.items.map(item => item.trim()).filter(Boolean).slice(0, 12);
    const estimate = estimateMealNutrition(meal.items, meal.type);
    meal.calories = clamp(Number(meal.calories) || estimate.calories, 0, 5000);
    meal.protein = clamp(Number(meal.protein) || estimate.protein, 0, 500);
  }));

  const explicitName = text.match(/(?:plan name|diet name)\s*[:=]\s*(.+)/i)?.[1]?.trim();
  const name = explicitName || (firstHeading && !/^day\s*1$/i.test(firstHeading) ? firstHeading : importedPlanName(filename));
  return { kind: "plan", plan: normalizePlan(plan), name: name.slice(0, 48), settings };
}

function cleanImportedLine(line) {
  return String(line || "")
    .replace(/^\s{0,3}#{1,6}\s*/, "")
    .replace(/^\s*>\s*/, "")
    .replace(/^\s*(?:[-*•]|\d+[.)])\s+/, "")
    .replace(/\*\*|__|`/g, "")
    .trim();
}

function importedDayIndex(value) {
  const line = cleanImportedLine(value).toLowerCase();
  const numbered = line.match(/\bday\s*([1-7])\b/);
  if (numbered) return Number(numbered[1]) - 1;
  return DAY_NAMES.findIndex(day => new RegExp(`\\b${day.toLowerCase().slice(0, 3)}(?:${day.toLowerCase().slice(3)})?\\b`).test(line));
}

function isDayHeading(line) {
  return /^(?:day\s*[1-7]|monday|tuesday|wednesday|thursday|friday|saturday|sunday)(?:\s*[:|,].*)?$/i.test(line.trim());
}

function isMealHeading(line) {
  return Boolean(parseMealHeading(line));
}

function parseMealHeading(line) {
  const match = line.match(/^(breakfast|brunch|lunch(?:\s*time)?|evening(?:\s*snack)?|snack|tea(?:\s*time)?|dinner|before\s*(?:sleep|sleeping)|bedtime(?:\s*snack)?|pre\s*workout|post\s*workout)(?:\s*[:|\-]\s*(.*))?$/i);
  if (!match) return null;
  const raw = match[1].replace(/\s+/g, " ").trim();
  const type = raw.replace(/\b\w/g, char => char.toUpperCase()).replace("Lunch Time", "Lunch").replace("Before Sleeping", "Before sleep").replace("Before Sleep", "Before sleep");
  return { type, rest: String(match[2] || "").trim() };
}

function fillMissingImportedDays(plan) {
  const firstAvailable = plan.find(day => day.meals.length)?.meals || [];
  for (let index = 0; index < plan.length; index += 1) {
    if (plan[index].meals.length) continue;
    let source = null;
    for (let previous = index - 1; previous >= 0; previous -= 1) {
      if (plan[previous].meals.length) { source = plan[previous].meals; break; }
    }
    plan[index].meals = clone(source || firstAvailable);
  }
}

function extractImportedSettings(source) {
  if (source && typeof source === "object") {
    return {
      calories: numberInRange(source.calories ?? source.calorieGoal ?? source.calorieTarget, 1200, 5000),
      protein: numberInRange(source.protein ?? source.proteinGoal ?? source.proteinTarget, 30, 250),
      steps: numberInRange(source.steps ?? source.stepGoal ?? source.stepTarget, 1000, 100000),
      water: numberInRange(source.water ?? source.waterGoal ?? source.waterTarget, 1, 30)
    };
  }
  const text = String(source || "");
  const matchTarget = (label, unit, min, max) => {
    const pattern = new RegExp(`${label}(?:\\s+(?:target|goal))?\\s*[:=]?\\s*(\\d{1,6})\\s*${unit || ""}`, "i");
    return numberInRange(text.match(pattern)?.[1], min, max);
  };
  return {
    calories: matchTarget("calories?", "(?:kcal)?", 1200, 5000),
    protein: matchTarget("protein", "(?:g|grams?)?", 30, 250),
    steps: matchTarget("steps?", "", 1000, 100000),
    water: matchTarget("water", "(?:glasses?)?", 1, 30)
  };
}

function numberInRange(value, min, max) {
  const number = Number(value);
  return Number.isFinite(number) && number >= min && number <= max ? number : null;
}

function importedPlanName(filename) {
  return String(filename || "Imported Diet Plan")
    .replace(/\.[^.]+$/, "")
    .replace(/[_-]+/g, " ")
    .replace(/\s+/g, " ")
    .trim()
    .slice(0, 48) || "Imported Diet Plan";
}

function mealIconForType(type) {
  const value = String(type || "").toLowerCase();
  if (value.includes("breakfast") || value.includes("brunch")) return "🍳";
  if (value.includes("lunch")) return "🍛";
  if (value.includes("dinner")) return "🍲";
  if (value.includes("shake") || value.includes("drink")) return "🥤";
  if (value.includes("tea")) return "☕";
  if (value.includes("sleep") || value.includes("bedtime")) return "🥛";
  return "🍽️";
}

function estimateMealNutrition(items, type) {
  const estimates = (items || []).map(estimateFoodItem);
  let calories = estimates.reduce((sum, item) => sum + item.calories, 0);
  let protein = estimates.reduce((sum, item) => sum + item.protein, 0);
  if (!calories) {
    const value = String(type || "").toLowerCase();
    if (value.includes("breakfast")) { calories = 600; protein = 28; }
    else if (value.includes("lunch")) { calories = 750; protein = 35; }
    else if (value.includes("dinner")) { calories = 700; protein = 33; }
    else { calories = 350; protein = 12; }
  }
  return { calories: Math.round(calories), protein: Math.round(protein) };
}

function estimateFoodItem(item) {
  const text = String(item || "").toLowerCase();
  const quantity = Number(text.match(/\b(\d+)\b/)?.[1] || 1);
  const rules = [
    [/chicken\s*(?:tikka|boti)/, 420, 42],
    [/chicken\s*(?:pulao|rice)/, 650, 32],
    [/chicken\s*salan/, 420, 35],
    [/aloo\s*gosht/, 500, 30],
    [/keema/, 450, 30],
    [/daal\s*chawal/, 550, 20],
    [/egg\s*paratha/, 320 * quantity, 12 * quantity],
    [/egg\s*(?:and\s*)?cheese\s*sandwich/, 430 * Math.max(1, quantity), 22 * Math.max(1, quantity)],
    [/egg\s*sandwich/, 380 * Math.max(1, quantity), 20 * Math.max(1, quantity)],
    [/peanut\s*butter\s*sandwich/, 330, 12],
    [/banana\s*milkshake|banana\s*shake/, 360, 11],
    [/milkshake/, 330, 10],
    [/fruit\s*chaat/, 260, 4],
    [/chicken\s*burger/, 550, 26],
    [/noodles/, 520, 25],
    [/chana\s*pulao/, 520, 18],
    [/chana|lobia/, 300, 16],
    [/daal/, 260, 15],
    [/paratha/, 280 * quantity, 6 * quantity],
    [/roti|chapati/, 120 * quantity, 3 * quantity],
    [/bread\s*slices?/, 80 * quantity, 3 * quantity],
    [/bread/, 160, 6],
    [/eggs?/, 78 * quantity, 6.3 * quantity],
    [/banana/, 105 * quantity, 1.3 * quantity],
    [/dates?/, 23 * quantity, .2 * quantity],
    [/milk/, 150, 8],
    [/dahi|yogurt|raita/, 120, 7],
    [/lassi/, 220, 8],
    [/peanuts?|roasted\s*chana/, 170, 7],
    [/rice/, 260, 5],
    [/salad/, 70, 2],
    [/cheese/, 110, 7],
    [/tea/, 70, 2]
  ];
  for (const [pattern, calories, protein] of rules) {
    if (pattern.test(text)) return { calories, protein };
  }
  return { calories: 90, protein: 3 };
}

function applyImportedDietPlan(result) {
  const normalized = normalizePlan(result.plan);
  const summary = getPlanSummary(normalized);
  state.customPlan = normalized;
  state.settings.planMode = "custom";
  state.settings.planName = String(result.name || "Imported Diet Plan").slice(0, 48);
  state.settings.calories = result.settings?.calories || clamp(Math.round(summary.averageCalories / 50) * 50, 1200, 5000);
  state.settings.protein = result.settings?.protein || clamp(summary.averageProtein, 30, 250);
  if (result.settings?.steps) state.settings.steps = result.settings.steps;
  if (result.settings?.water) state.settings.water = result.settings.water;
  clearPlannedMealLogs();
  saveState();
  closeModal();
  renderAll();
  setPage("plan");
  openModal("Diet plan imported", `<div class="import-result-card"><h3>${escapeHTML(state.settings.planName)}</h3><p>${summary.totalMeals} meals were analysed across seven days. Daily goals are now about ${state.settings.calories} kcal and ${state.settings.protein}g protein.</p><div class="import-result-actions"><button id="reviewImportedPlan" type="button">Review plan</button><button id="editImportedPlan" type="button">Edit details</button></div></div>`);
  $("#reviewImportedPlan").addEventListener("click", () => { closeModal(); setPage("plan"); });
  $("#editImportedPlan").addEventListener("click", openDietPlanEditor);
}

function createPlanMeal(dayIndex, mealIndex) {
  return {
    id: `diet-${dayIndex}-${Date.now()}-${mealIndex}-${Math.random().toString(36).slice(2, 7)}`,
    type: "New meal",
    icon: "🍽️",
    calories: 400,
    protein: 20,
    items: ["Add food details"]
  };
}

function openDietPlanEditor() {
  const source = normalizePlan(clone(getActivePlan()));
  planEditorSession = {
    name: getActivePlanName(),
    plan: source,
    dayIndex: getPlanIndex(new Date()),
    syncGoals: true
  };
  openModal("Customize diet plan", `<form class="diet-editor" id="dietPlanForm">
    <div class="diet-import-strip"><div><strong>Import a diet file</strong><small>Choose a TXT, Notes export, Markdown, CSV, JSON, or GainTrack backup. The app will analyse it and fill the plan automatically.</small></div><button class="import-plan-button" id="importPlanInsideEditor" type="button">Choose file</button></div>
    <label class="diet-plan-name">Plan name<input id="dietPlanName" type="text" maxlength="48" value="${escapeHTML(planEditorSession.name)}" required></label>
    <div class="diet-day-tabs" id="dietDayTabs"></div>
    <div class="diet-day-editor" id="dietDayEditor"></div>
    <label class="sync-goals-row"><input id="syncPlanGoals" type="checkbox" checked><span><strong>Update daily goals automatically</strong><small>Calories and protein goals will match the weekly plan average.</small></span></label>
    <div class="diet-editor-actions"><button class="diet-secondary-button" id="loadStarterIntoEditor" type="button">Load starter plan</button><button class="primary-button" type="submit">Save diet plan</button></div>
  </form>`);
  $("#modal").classList.add("modal-large");
  renderDietPlanEditor();
  $("#importPlanInsideEditor").addEventListener("click", () => $("#dietFileInput").click());
  $("#dietPlanName").addEventListener("input", event => { if (planEditorSession) planEditorSession.name = event.target.value; });
  $("#syncPlanGoals").addEventListener("change", event => { if (planEditorSession) planEditorSession.syncGoals = event.target.checked; });
  $("#dietDayTabs").addEventListener("click", event => {
    const tab = event.target.closest("[data-plan-day]");
    if (!tab || !planEditorSession) return;
    planEditorSession.dayIndex = Number(tab.dataset.planDay);
    renderDietPlanEditor();
  });
  $("#dietDayEditor").addEventListener("input", updatePlanEditorField);
  $("#dietDayEditor").addEventListener("click", handlePlanEditorAction);
  $("#loadStarterIntoEditor").addEventListener("click", () => {
    if (!planEditorSession) return;
    planEditorSession.plan = normalizePlan(clone(DEFAULT_PLAN));
    planEditorSession.name = "Kamran Weight Gain Plan";
    $("#dietPlanName").value = planEditorSession.name;
    renderDietPlanEditor();
    showToast("Starter plan loaded into editor");
  });
  $("#dietPlanForm").addEventListener("submit", saveCustomDietPlan);
}

function renderDietPlanEditor() {
  if (!planEditorSession) return;
  $("#dietDayTabs").innerHTML = DAY_NAMES.map((day, index) => `<button type="button" data-plan-day="${index}" class="${index === planEditorSession.dayIndex ? "active" : ""}">${day.slice(0, 3)}</button>`).join("");
  const dayIndex = planEditorSession.dayIndex;
  const day = planEditorSession.plan[dayIndex];
  $("#dietDayEditor").innerHTML = `<div class="diet-day-heading"><div><p class="eyebrow">Day ${dayIndex + 1}</p><h3>${DAY_NAMES[dayIndex]}</h3></div><span>${day.meals.length} meals</span></div>
    <div class="diet-meal-editors">${day.meals.map((meal, index) => renderDietMealEditor(meal, index)).join("")}</div>
    <button class="add-plan-meal" data-plan-action="add" type="button">Add another meal</button>`;
}

function renderDietMealEditor(meal, index) {
  return `<article class="diet-meal-editor" data-plan-meal-index="${index}">
    <div class="diet-meal-editor-head"><strong>Meal ${index + 1}</strong><button type="button" data-plan-action="remove" aria-label="Remove meal">Remove</button></div>
    <div class="diet-editor-grid">
      <label class="diet-icon-field">Icon<input data-plan-field="icon" maxlength="8" value="${escapeHTML(meal.icon || "🍽️")}"></label>
      <label>Meal name<input data-plan-field="type" maxlength="60" value="${escapeHTML(meal.type)}" required></label>
      <label>Calories<input data-plan-field="calories" type="number" inputmode="numeric" min="0" max="5000" value="${Number(meal.calories || 0)}" required></label>
      <label>Protein, grams<input data-plan-field="protein" type="number" inputmode="numeric" min="0" max="500" value="${Number(meal.protein || 0)}" required></label>
    </div>
    <label>Foods, one item per line<textarea data-plan-field="items" rows="4" maxlength="600">${escapeHTML((meal.items || []).join("\n"))}</textarea></label>
  </article>`;
}

function updatePlanEditorField(event) {
  if (!planEditorSession) return;
  const field = event.target.dataset.planField;
  const editor = event.target.closest("[data-plan-meal-index]");
  if (!field || !editor) return;
  const meal = planEditorSession.plan[planEditorSession.dayIndex].meals[Number(editor.dataset.planMealIndex)];
  if (!meal) return;
  if (field === "calories" || field === "protein") meal[field] = Number(event.target.value || 0);
  else if (field === "items") meal.items = event.target.value.split("\n").map(item => item.trim()).filter(Boolean);
  else meal[field] = event.target.value;
}

function handlePlanEditorAction(event) {
  if (!planEditorSession) return;
  const button = event.target.closest("[data-plan-action]");
  if (!button) return;
  const meals = planEditorSession.plan[planEditorSession.dayIndex].meals;
  if (button.dataset.planAction === "add") {
    meals.push(createPlanMeal(planEditorSession.dayIndex, meals.length));
    renderDietPlanEditor();
  }
  if (button.dataset.planAction === "remove") {
    const editor = button.closest("[data-plan-meal-index]");
    if (!editor) return;
    meals.splice(Number(editor.dataset.planMealIndex), 1);
    renderDietPlanEditor();
  }
}

function saveCustomDietPlan(event) {
  event.preventDefault();
  if (!planEditorSession) return;
  const name = String(planEditorSession.name || "My Diet Plan").trim().slice(0, 48) || "My Diet Plan";
  const normalized = normalizePlan(planEditorSession.plan);
  const emptyDay = normalized.findIndex(day => day.meals.length === 0);
  if (emptyDay !== -1) {
    planEditorSession.dayIndex = emptyDay;
    renderDietPlanEditor();
    showToast(`Add at least one meal for ${DAY_NAMES[emptyDay]}`);
    return;
  }
  const missingName = normalized.some(day => day.meals.some(meal => !meal.type.trim()));
  if (missingName) {
    showToast("Every meal needs a name");
    return;
  }
  state.customPlan = normalized;
  state.settings.planMode = "custom";
  state.settings.planName = name;
  if (planEditorSession.syncGoals) {
    const summary = getPlanSummary(normalized);
    state.settings.calories = clamp(Math.round(summary.averageCalories / 50) * 50, 1200, 5000);
    state.settings.protein = clamp(summary.averageProtein, 30, 250);
  }
  clearPlannedMealLogs();
  saveState();
  closeModal();
  renderAll();
  showToast("Custom diet plan saved");
}

function confirmStarterPlan() {
  openModal("Use starter plan?", `<p class="confirm-copy">This switches back to the original seven day weight gain plan. Steps, water, weights, and custom food logs will stay saved.</p><button class="primary-button" id="confirmStarterPlanButton" type="button">Use starter plan</button>`);
  $("#confirmStarterPlanButton").addEventListener("click", () => {
    state.settings.planMode = "starter";
    state.settings.planName = "Kamran Weight Gain Plan";
    state.customPlan = null;
    clearPlannedMealLogs();
    saveState();
    closeModal();
    renderAll();
    showToast("Starter plan restored");
  });
}

function handleProfilePhotoSelection(event) {
  const file = event.target.files?.[0];
  event.target.value = "";
  if (!file) return;
  if (!file.type.startsWith("image/")) {
    showToast("Please choose an image file");
    return;
  }
  const reader = new FileReader();
  reader.onload = () => {
    const image = new Image();
    image.onload = () => openProfileCropper(image);
    image.onerror = () => showToast("Could not open that picture");
    image.src = String(reader.result);
  };
  reader.onerror = () => showToast("Could not read that picture");
  reader.readAsDataURL(file);
}

function openProfileCropper(image) {
  openModal("Crop profile picture", `<div class="cropper-shell">
    <div class="crop-stage" id="cropStage"><canvas id="cropCanvas" width="640" height="640" aria-label="Profile picture crop area"></canvas></div>
    <p class="crop-help">Drag the picture to position your face. Use zoom or rotate before saving.</p>
    <label class="crop-zoom"><span>Zoom</span><input id="cropZoom" type="range" min="1" max="3" value="1" step="0.01"></label>
    <div class="crop-rotate" aria-label="Rotate picture">
      <button class="crop-tool" id="rotateCropLeft" type="button" aria-label="Rotate left">↺</button>
      <button class="crop-tool" id="rotateCropRight" type="button" aria-label="Rotate right">↻</button>
    </div>
    <div class="crop-actions"><button class="crop-secondary" id="centerCrop" type="button">Reset crop</button><button class="crop-save" id="saveProfileCrop" type="button">Use photo</button></div>
  </div>`);

  const canvas = $("#cropCanvas");
  const stage = $("#cropStage");
  const size = canvas.width;
  cropSession = {
    image,
    canvas,
    context: canvas.getContext("2d"),
    baseScale: Math.max(size / image.naturalWidth, size / image.naturalHeight),
    zoom: 1,
    rotation: 0,
    offsetX: 0,
    offsetY: 0,
    pointerId: null,
    lastX: 0,
    lastY: 0
  };
  drawProfileCrop();

  $("#cropZoom").addEventListener("input", event => {
    cropSession.zoom = Number(event.target.value);
    constrainProfileCrop();
    drawProfileCrop();
  });
  $("#centerCrop").addEventListener("click", () => {
    cropSession.offsetX = 0;
    cropSession.offsetY = 0;
    cropSession.zoom = 1;
    cropSession.rotation = 0;
    recalculateCropScale();
    $("#cropZoom").value = "1";
    drawProfileCrop();
  });
  $("#rotateCropLeft").addEventListener("click", () => rotateProfileCrop(-90));
  $("#rotateCropRight").addEventListener("click", () => rotateProfileCrop(90));
  $("#saveProfileCrop").addEventListener("click", saveProfileCrop);

  canvas.addEventListener("pointerdown", event => {
    cropSession.pointerId = event.pointerId;
    cropSession.lastX = event.clientX;
    cropSession.lastY = event.clientY;
    canvas.setPointerCapture(event.pointerId);
    stage.classList.add("dragging");
  });
  canvas.addEventListener("pointermove", event => {
    if (!cropSession || cropSession.pointerId !== event.pointerId) return;
    const rect = canvas.getBoundingClientRect();
    const ratio = canvas.width / rect.width;
    cropSession.offsetX += (event.clientX - cropSession.lastX) * ratio;
    cropSession.offsetY += (event.clientY - cropSession.lastY) * ratio;
    cropSession.lastX = event.clientX;
    cropSession.lastY = event.clientY;
    constrainProfileCrop();
    drawProfileCrop();
  });
  const finishDrag = event => {
    if (!cropSession || cropSession.pointerId !== event.pointerId) return;
    cropSession.pointerId = null;
    stage.classList.remove("dragging");
  };
  canvas.addEventListener("pointerup", finishDrag);
  canvas.addEventListener("pointercancel", finishDrag);
}

function recalculateCropScale() {
  if (!cropSession) return;
  const quarterTurn = Math.abs(cropSession.rotation / 90) % 2 === 1;
  const sourceWidth = quarterTurn ? cropSession.image.naturalHeight : cropSession.image.naturalWidth;
  const sourceHeight = quarterTurn ? cropSession.image.naturalWidth : cropSession.image.naturalHeight;
  cropSession.baseScale = Math.max(cropSession.canvas.width / sourceWidth, cropSession.canvas.height / sourceHeight);
}

function rotateProfileCrop(amount) {
  if (!cropSession) return;
  cropSession.rotation = (cropSession.rotation + amount + 360) % 360;
  cropSession.offsetX = 0;
  cropSession.offsetY = 0;
  cropSession.zoom = 1;
  recalculateCropScale();
  $("#cropZoom").value = "1";
  drawProfileCrop();
}

function constrainProfileCrop() {
  if (!cropSession) return;
  const { image, canvas, baseScale, zoom, rotation } = cropSession;
  const width = image.naturalWidth * baseScale * zoom;
  const height = image.naturalHeight * baseScale * zoom;
  const quarterTurn = Math.abs(rotation / 90) % 2 === 1;
  const visualWidth = quarterTurn ? height : width;
  const visualHeight = quarterTurn ? width : height;
  const maxX = Math.max(0, (visualWidth - canvas.width) / 2);
  const maxY = Math.max(0, (visualHeight - canvas.height) / 2);
  cropSession.offsetX = clamp(cropSession.offsetX, -maxX, maxX);
  cropSession.offsetY = clamp(cropSession.offsetY, -maxY, maxY);
}

function drawProfileCrop() {
  if (!cropSession) return;
  const { image, canvas, context, baseScale, zoom, offsetX, offsetY, rotation } = cropSession;
  const scale = baseScale * zoom;
  const width = image.naturalWidth * scale;
  const height = image.naturalHeight * scale;
  context.clearRect(0, 0, canvas.width, canvas.height);
  context.fillStyle = "#090b09";
  context.fillRect(0, 0, canvas.width, canvas.height);
  context.save();
  context.translate(canvas.width / 2 + offsetX, canvas.height / 2 + offsetY);
  context.rotate(rotation * Math.PI / 180);
  context.imageSmoothingEnabled = true;
  context.imageSmoothingQuality = "high";
  context.drawImage(image, -width / 2, -height / 2, width, height);
  context.restore();
}

function saveProfileCrop() {
  if (!cropSession) return;
  const output = document.createElement("canvas");
  output.width = 320;
  output.height = 320;
  const context = output.getContext("2d");
  context.imageSmoothingEnabled = true;
  context.imageSmoothingQuality = "high";
  context.drawImage(cropSession.canvas, 0, 0, output.width, output.height);
  const previous = state.settings.profileImage;
  state.settings.profileImage = output.toDataURL("image/jpeg", 0.86);
  if (!saveState()) {
    state.settings.profileImage = previous;
    return;
  }
  cropSession = null;
  closeModal();
  renderProfile();
  showToast("Profile picture updated");
}

function resetProfilePhoto() {
  state.settings.profileImage = "";
  saveState();
  renderProfile();
  showToast("Original profile picture restored");
}

function exportBackup() {
  const blob = new Blob([JSON.stringify(state, null, 2)], { type: "application/json" });
  const url = URL.createObjectURL(blob);
  const link = document.createElement("a");
  link.href = url;
  link.download = `gaintrack-backup-${dateKey(new Date())}.json`;
  link.click();
  URL.revokeObjectURL(url);
  showToast("Backup exported");
}
function importBackup(event) {
  const file = event.target.files?.[0];
  if (!file) return;
  const reader = new FileReader();
  reader.onload = () => {
    try {
      const parsed = JSON.parse(reader.result);
      state = mergeState(DEFAULT_STATE, parsed);
      saveState(); applyTheme(state.settings.theme, state.settings.appearance); renderAll(); showToast("Backup imported");
    } catch { showToast("Could not read that backup"); }
    event.target.value = "";
  };
  reader.readAsText(file);
}
function confirmReset() {
  openModal("Reset progress?", `<p style="color:var(--muted);line-height:1.5">This clears all logged meals, steps, water, weight history, custom foods, and your custom diet plan.</p><button class="primary-button" id="confirmResetButton" style="background:#e55757;color:white">Reset everything</button>`);
  $("#confirmResetButton").addEventListener("click", () => {
    state = clone(DEFAULT_STATE); saveState(); applyTheme("sun", "light"); closeModal(); renderAll(); setPage("home"); showToast("Progress reset");
  });
}

let toastTimer;
function showToast(message) {
  clearTimeout(toastTimer);
  const toast = $("#toast");
  toast.textContent = message;
  toast.classList.add("show");
  toastTimer = setTimeout(() => toast.classList.remove("show"), 2200);
}


function startLaunchAnimation() {
  const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const delay = reduceMotion ? 40 : 820;
  let finished = false;

  const finish = () => {
    if (finished) return;
    finished = true;
    document.body.classList.remove("app-loading");
    document.body.classList.add("app-ready");
    if (currentPage === "home") renderHome();
    if (currentPage === "progress") renderStats();
    restartPageAnimations(document.querySelector(".page.active"));
    requestAnimationFrame(() => updateNavLens(currentPage, true));
  };

  window.addEventListener("load", () => setTimeout(finish, delay), { once: true });
  setTimeout(finish, 1800);
}

function restartPageAnimations(page) {
  if (!page || !document.body.classList.contains("app-ready")) return;
  [...page.children].forEach(element => {
    element.style.animation = "none";
    void element.offsetWidth;
    element.style.animation = "";
  });
}

function animateNumbers(entries) {
  entries.forEach(([selector, value]) => {
    const element = $(selector);
    if (!element) return;
    element.classList.remove("number-bump");
    void element.offsetWidth;
    element.textContent = Number(value).toLocaleString();
    element.classList.add("number-bump");
  });
}

function registerServiceWorker() {
  if ("serviceWorker" in navigator && location.protocol.startsWith("http")) {
    navigator.serviceWorker.register("sw.js").catch(() => {});
  }
}

init();
