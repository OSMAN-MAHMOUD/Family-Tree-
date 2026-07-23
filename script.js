/* ============================================================
   شجرة العائلة — Family Tree
   script.js
   ============================================================ */

(function(){
  "use strict";

  /* ---------- i18n ---------- */
  const I18N = {
    ar: {
      dir: "rtl",
      siteTitle: "شجرة العائلة", siteSub: "كل جيل حلقة، وكل اسم جذر",
      searchPlaceholder: "ابحث عن اسم...", addPerson: "إضافة فرد",
      downloadPdf: "تنزيل PDF",
      totalMembers: "أفراد العائلة", generations: "الأجيال",
      emptyTitle: "لم تبدأ الشجرة بعد", emptyText: "أضف أول فرد من العائلة لتبدأ رسم الشجرة",
      footerText: "صُنع بحب لتوثيق تاريخ العائلة 🌳",
      removePhoto: "إزالة الصورة",
      name: "الاسم",
      nameHint: "املأ الاسم بلغة واحدة على الأقل. سيظهر تلقائيًا بنفس اللغة عند تبديل لغة الموقع.",
      gender: "الجنس", male: "ذكر", female: "أنثى",
      birthYear: "سنة الميلاد", birthYearPlaceholder: "مثال: 1990",
      relation: "صلة القرابة", relationPlaceholder: "اكتب صلة القرابة",
      parent: "الأب أو الأم", noParent: "-- بداية الشجرة (لا يوجد) --",
      cancel: "إلغاء", save: "حفظ", edit: "تعديل", delete: "حذف", details: "تفاصيل الفرد",
      confirmDeleteTitle: "تأكيد الحذف",
      confirmDeleteText: "هل أنت متأكد من حذف هذا الفرد؟ سيتم أيضًا حذف كل من يتفرع منه.",
      editPerson: "تعديل فرد",
      toastAdded: "تمت إضافة الفرد بنجاح", toastUpdated: "تم تحديث البيانات", toastDeleted: "تم الحذف",
      iosPrintHint: "ستفتح نافذة الطباعة الآن: كبّر المعاينة بإصبعين لرؤية الصفحة كاملة، ثم اضغط أيقونة المشاركة ⬆️ واختر «حفظ في الملفات»",
      unknown: "غير معروف", notSet: "—",
      rel_grandfather: "الجد", rel_grandmother: "الجدة", rel_father: "الأب", rel_mother: "الأم",
      rel_husband: "الزوج", rel_wife: "الزوجة", rel_son: "الابن", rel_daughter: "الابنة",
      rel_brother: "الأخ", rel_sister: "الأخت", rel_uncle: "العم", rel_aunt: "العمة",
      rel_maternal_uncle: "الخال", rel_maternal_aunt: "الخالة", rel_grandson: "الحفيد",
      rel_granddaughter: "الحفيدة", rel_cousin: "ابن/بنت العم أو الخال", rel_custom: "أخرى"
    },
    en: {
      dir: "ltr",
      siteTitle: "Family Tree", siteSub: "Every generation a ring, every name a root",
      searchPlaceholder: "Search by name...", addPerson: "Add Person",
      downloadPdf: "Download PDF",
      totalMembers: "Family Members", generations: "Generations",
      emptyTitle: "The tree hasn't started yet", emptyText: "Add the first family member to start drawing the tree",
      footerText: "Made with love to document family history 🌳",
      removePhoto: "Remove photo",
      name: "Name",
      nameHint: "Fill in the name in at least one language. It switches automatically with the site language.",
      gender: "Gender", male: "Male", female: "Female",
      birthYear: "Birth Year", birthYearPlaceholder: "e.g. 1990",
      relation: "Relation", relationPlaceholder: "Type the relation",
      parent: "Father or Mother", noParent: "-- Start of the tree (none) --",
      cancel: "Cancel", save: "Save", edit: "Edit", delete: "Delete", details: "Person Details",
      confirmDeleteTitle: "Confirm Delete",
      confirmDeleteText: "Are you sure you want to delete this person? All their descendants will also be deleted.",
      editPerson: "Edit Person",
      toastAdded: "Person added successfully", toastUpdated: "Details updated", toastDeleted: "Deleted",
      iosPrintHint: "The print sheet is about to open: pinch open the preview to see the full page, then tap the Share icon ⬆️ and choose \"Save to Files\"",
      unknown: "Unknown", notSet: "—",
      rel_grandfather: "Grandfather", rel_grandmother: "Grandmother", rel_father: "Father", rel_mother: "Mother",
      rel_husband: "Husband", rel_wife: "Wife", rel_son: "Son", rel_daughter: "Daughter",
      rel_brother: "Brother", rel_sister: "Sister", rel_uncle: "Uncle", rel_aunt: "Aunt",
      rel_maternal_uncle: "Maternal Uncle", rel_maternal_aunt: "Maternal Aunt", rel_grandson: "Grandson",
      rel_granddaughter: "Granddaughter", rel_cousin: "Cousin", rel_custom: "Other"
    },
    ti: {
      dir: "ltr",
      siteTitle: "ገረብ ስድራቤት", siteSub: "ነፍሲ ወከፍ ወለዶ ሓንቲ ቀለቤት እያ",
      searchPlaceholder: "ስም ድለ...", addPerson: "ኣባል ወስኽ",
      downloadPdf: "PDF ኣውርድ",
      totalMembers: "ኣባላት ስድራቤት", generations: "ወለዶታት",
      emptyTitle: "ገረብ ስድራቤት ገና ኣይጀመረን", emptyText: "ንምጅማር፡ ናይ መጀመርታ ኣባል ስድራቤት ወስኽ",
      footerText: "ብፍቕሪ ተሰሪሑ ንምዝካር ታሪኽ ስድራቤት 🌳",
      removePhoto: "ስእሊ ኣወግድ",
      name: "ስም",
      nameHint: "እንተወሓደ ብሓንቲ ቋንቋ ስም ምላእ። ቋንቋ ገጽ ክትቅይር ከለኻ ባዕሉ ክቕየር እዩ።",
      gender: "ጾታ", male: "ተባዕታይ", female: "ኣንስተይቲ",
      birthYear: "ዓመተ ልደት", birthYearPlaceholder: "ኣብነት: 1990",
      relation: "ዝምድና", relationPlaceholder: "ዝምድና ጻሓፍ",
      parent: "ኣቦ ወይ ኣደ", noParent: "-- መጀመርታ ገረብ (የለን) --",
      cancel: "ሰርዝ", save: "ኣቐምጥ", edit: "ኣርም", delete: "ደምስስ", details: "ዝርዝር ሓበሬታ",
      confirmDeleteTitle: "ምርግጋጽ ምድምሳስ",
      confirmDeleteText: "ብርግጽ ደዩ ክትድምስሶ ትደሊ? ኩሎም ደቁ እውን ክድምሰሱ እዮም።",
      editPerson: "ኣርም ኣባል",
      toastAdded: "ኣባል ብዓወት ተወሲኹ", toastUpdated: "ሓበሬታ ተሓዲሱ", toastDeleted: "ተሰሪዙ",
      iosPrintHint: "ናይ ሕትመት መስኮት ክፍቲ እዩ፡ ብኽልተ ኣጻብዕ መጋርያ ኣግፍሕ ምሉእ ገጽ ንምርኣይ፣ ደሓር ኣቲኮን መጋርያ ⬆️ ጠውቕ ከምኡውን \"ኣብ ፋይላት ኣቐምጥ\" ምረጽ",
      unknown: "ዘይፍለጥ", notSet: "—",
      rel_grandfather: "ኣቦሓጎ", rel_grandmother: "ዓባይ", rel_father: "ኣቦ", rel_mother: "ኣደ",
      rel_husband: "ሰብኣይ", rel_wife: "ሰበይቲ", rel_son: "ወዲ", rel_daughter: "ጓል",
      rel_brother: "ሓው", rel_sister: "ሓፍቲ", rel_uncle: "ኣኮ", rel_aunt: "ኣኮት",
      rel_maternal_uncle: "ኣኮ (ወገን ኣደ)", rel_maternal_aunt: "ኣኮት (ወገን ኣደ)", rel_grandson: "ደቂ ወዲ",
      rel_granddaughter: "ደቂ ጓል", rel_cousin: "ወዲ/ጓል ኣኮ", rel_custom: "ካልእ"
    }
  };

  /* ---------- Relation colors (distinct per relation) ---------- */
  const RELATION_COLORS = {
    grandfather: "#4a6fa5", grandmother: "#a5507c", father: "#2f7a52", mother: "#c1712f",
    husband: "#3d6b8c", wife: "#b0508f", son: "#2f8fd1", daughter: "#e0578f",
    brother: "#3aa1c9", sister: "#e07ba0", uncle: "#6a4fa0", aunt: "#a06a4f",
    maternal_uncle: "#4f9a8f", maternal_aunt: "#9a4f7a", grandson: "#5fb3e0",
    granddaughter: "#f08fb0", cousin: "#8a8a4f"
  };
  function relationColor(person){
    return RELATION_COLORS[person.relation.key] || (person.gender === "female" ? "#b0508f" : "#4a6fa5");
  }

  function isIOS(){
    const ua = navigator.userAgent || "";
    const iOSDevice = /iPad|iPhone|iPod/.test(ua);
    const iPadOS13Up = navigator.platform === "MacIntel" && navigator.maxTouchPoints > 1;
    return iOSDevice || iPadOS13Up;
  }

  /* ---------- State ---------- */
  let state = {
    people: [],
    lang: localStorage.getItem("ft_lang") || "ar",
    theme: localStorage.getItem("ft_theme") || "light",
    color: localStorage.getItem("ft_color") || "green",
    editingId: null,
    deletingId: null,
    photoData: null
  };

  const STORAGE_KEY = "ft_people_v2";

  function loadPeople(){
    try{
      const raw = localStorage.getItem(STORAGE_KEY);
      if(raw){ state.people = JSON.parse(raw); return; }
    }catch(e){ console.warn("Could not parse stored people", e); }
    state.people = [
      { id:"p1", name:{ar:"إبراهيم عثمان",en:"Ibrahim Osman",ti:""}, gender:"male", relation:{key:"grandfather",custom:null}, birthYear:1950, parentId:null, photo:null },
      { id:"p2", name:{ar:"عثمان إبراهيم",en:"Osman Ibrahim",ti:""}, gender:"male", relation:{key:"father",custom:null}, birthYear:1978, parentId:"p1", photo:null },
      { id:"p3", name:{ar:"مريم إبراهيم",en:"Mariam Ibrahim",ti:""}, gender:"female", relation:{key:"aunt",custom:null}, birthYear:1982, parentId:"p1", photo:null },
      { id:"p4", name:{ar:"أسامة عثمان",en:"Osama Osman",ti:""}, gender:"male", relation:{key:"son",custom:null}, birthYear:2005, parentId:"p2", photo:null }
    ];
    savePeople();
  }
  function savePeople(){ localStorage.setItem(STORAGE_KEY, JSON.stringify(state.people)); }

  /* ---------- DOM refs ---------- */
  const $ = (id) => document.getElementById(id);
  const treeSvg = $("treeSvg");
  const treeFrame = $("treeFrame");
  const emptyState = $("emptyState");
  const totalCount = $("totalCount");
  const genCount = $("genCount");
  const legend = $("legend");

  const personModalOverlay = $("personModalOverlay");
  const personForm = $("personForm");
  const modalTitle = $("modalTitle");
  const nameArInput = $("nameArInput");
  const nameEnInput = $("nameEnInput");
  const nameTiInput = $("nameTiInput");
  const genderInput = $("genderInput");
  const birthYearInput = $("birthYearInput");
  const relationSelect = $("relationSelect");
  const relationCustomInput = $("relationCustomInput");
  const parentInput = $("parentInput");
  const photoInput = $("photoInput");
  const photoPreview = $("photoPreview");
  const photoPlaceholder = $("photoPlaceholder");

  const deleteModalOverlay = $("deleteModalOverlay");
  const detailModalOverlay = $("detailModalOverlay");
  const toast = $("toast");
  const pdfBtn = $("downloadPdfBtn");

  /* ---------- i18n apply ---------- */
  function t(key){ return (I18N[state.lang] && I18N[state.lang][key]) || I18N.ar[key] || key; }

  function applyI18n(){
    const dict = I18N[state.lang];
    document.documentElement.lang = state.lang;
    document.documentElement.dir = dict.dir;
    document.querySelectorAll("[data-i18n]").forEach(el => { el.textContent = t(el.getAttribute("data-i18n")); });
    document.querySelectorAll("[data-i18n-placeholder]").forEach(el => { el.setAttribute("placeholder", t(el.getAttribute("data-i18n-placeholder"))); });
    $("langLabel").textContent = state.lang === "ar" ? "العربية" : state.lang === "en" ? "English" : "ትግርኛ";
    modalTitle.textContent = state.editingId ? t("editPerson") : t("addPerson");
    renderLegend();
  }

  /* ---------- Theme / Color ---------- */
  function applyTheme(){
    document.documentElement.setAttribute("data-theme", state.theme);
    $("themeIcon").textContent = state.theme === "light" ? "🌙" : "☀️";
    localStorage.setItem("ft_theme", state.theme);
  }
  function applyColor(){
    document.documentElement.setAttribute("data-color", state.color);
    localStorage.setItem("ft_color", state.color);
  }

  /* ---------- Helpers ---------- */
  function uid(){ return "p" + Date.now().toString(36) + Math.random().toString(36).slice(2,6); }
  function getChildren(id){ return state.people.filter(p => p.parentId === id); }
  function getRoots(){ return state.people.filter(p => !p.parentId || !state.people.some(x => x.id === p.parentId)); }
  function getDescendantIds(id){
    let ids = [id];
    getChildren(id).forEach(c => { ids = ids.concat(getDescendantIds(c.id)); });
    return ids;
  }
  function maxDepth(){
    let max = 0;
    function walk(id, depth){ max = Math.max(max, depth); getChildren(id).forEach(c => walk(c.id, depth+1)); }
    getRoots().forEach(r => walk(r.id, 1));
    return max;
  }
  function getGenerations(){
    const gens = [];
    let level = getRoots();
    while(level.length){
      gens.push(level);
      let next = [];
      level.forEach(p => { next = next.concat(getChildren(p.id)); });
      level = next;
    }
    return gens;
  }
  function personById(id){ return state.people.find(p => p.id === id); }

  function displayName(p){
    const order = [state.lang, "ar", "en", "ti"];
    for(const l of order){ if(p.name && p.name[l]) return p.name[l]; }
    return t("unknown");
  }
  function displayRelation(p){
    if(p.relation.key === "custom") return p.relation.custom || t("rel_custom");
    return t("rel_" + p.relation.key);
  }
  function matchesSearch(person, q){
    if(!q) return null;
    return displayName(person).toLowerCase().includes(q.toLowerCase());
  }

  /* ---------- Legend ---------- */
  function renderLegend(){
    legend.innerHTML = "";
    const usedKeys = new Set(state.people.map(p => p.relation.key).filter(k => RELATION_COLORS[k]));
    const keysToShow = usedKeys.size ? Array.from(usedKeys) : Object.keys(RELATION_COLORS);
    keysToShow.forEach(key => {
      const chip = document.createElement("span");
      chip.className = "legend-chip";
      const dot = document.createElement("span");
      dot.className = "legend-dot";
      dot.style.background = RELATION_COLORS[key];
      const label = document.createElement("span");
      label.textContent = t("rel_" + key);
      chip.appendChild(dot);
      chip.appendChild(label);
      legend.appendChild(chip);
    });
  }

  /* ============================================================
     Radial tree layout + SVG rendering
     A single (or several) trunk(s) rise from the ground; each
     generation fans outward across an upper arc, like a real tree
     canopy — leaves furthest = latest generation.
     ============================================================ */
  const NS = "http://www.w3.org/2000/svg";
  const ANGLE_START = 195;   // degrees — left edge of the fan
  const ANGLE_END = 345;     // degrees — right edge of the fan
  const R0 = 60;              // radius of the first generation (trunk length)
  const RSTEP = 92;           // radial distance added per generation
  const TRUNK_LEN = 46;
  const PAD = 60;

  function computeLayout(){
    const leafMemo = new Map();
    function leaves(id){
      if(leafMemo.has(id)) return leafMemo.get(id);
      const kids = getChildren(id);
      const val = kids.length ? kids.reduce((s,k) => s + leaves(k.id), 0) : 1;
      leafMemo.set(id, val);
      return val;
    }

    const roots = getRoots();
    const totalLeaves = roots.reduce((s,r) => s + leaves(r.id), 0) || 1;
    const totalAngle = ANGLE_END - ANGLE_START;
    const positions = new Map();

    function place(node, depth, angleFrom, angleTo){
      const angle = (angleFrom + angleTo) / 2;
      const r = R0 + depth * RSTEP;
      const rad = angle * Math.PI / 180;
      positions.set(node.id, { x: Math.cos(rad) * r, y: Math.sin(rad) * r, depth, node });
      const kids = getChildren(node.id);
      if(kids.length){
        const kidsLeaves = kids.map(k => leaves(k.id));
        const sum = kidsLeaves.reduce((a,b) => a+b, 0);
        let cursor = angleFrom;
        kids.forEach((k, i) => {
          const span = (angleTo - angleFrom) * (kidsLeaves[i] / sum);
          place(k, depth + 1, cursor, cursor + span);
          cursor += span;
        });
      }
    }

    let cursor = ANGLE_START;
    roots.forEach(r => {
      const span = totalAngle * (leaves(r.id) / totalLeaves);
      place(r, 0, cursor, cursor + span);
      cursor += span;
    });

    return positions;
  }

  function renderRadialTree(searchQuery){
    treeSvg.innerHTML = "";
    const positions = computeLayout();
    if(!positions.size) return;

    let minX = 0, maxX = 0, minY = 0;
    positions.forEach(p => {
      minX = Math.min(minX, p.x);
      maxX = Math.max(maxX, p.x);
      minY = Math.min(minY, p.y);
    });

    const topExtent = -minY; // distance from hub to the topmost node
    const width = (maxX - minX) + PAD * 2;
    const height = topExtent + PAD + TRUNK_LEN + PAD;
    const originX = -minX + PAD;
    const originY = topExtent + PAD; // hub position (where trunk meets the canopy)
    const groundY = originY + TRUNK_LEN;

    treeSvg.setAttribute("viewBox", `0 0 ${Math.max(width, 260)} ${Math.max(height, 260)}`);
    treeSvg.setAttribute("width", Math.max(width, 260));
    treeSvg.setAttribute("height", Math.max(height, 260));

    const trunkColor = getComputedStyle(document.documentElement).getPropertyValue("--trunk").trim() || "#8a6d4a";
    const grassColor = getComputedStyle(document.documentElement).getPropertyValue("--grass").trim() || "#6fa85a";
    const lineColor = getComputedStyle(document.documentElement).getPropertyValue("--line").trim() || "#b9c6b5";

    // trunk
    const trunk = document.createElementNS(NS, "line");
    trunk.setAttribute("x1", originX); trunk.setAttribute("y1", groundY);
    trunk.setAttribute("x2", originX); trunk.setAttribute("y2", originY);
    trunk.setAttribute("stroke", trunkColor);
    trunk.setAttribute("stroke-width", "7");
    trunk.setAttribute("stroke-linecap", "round");
    treeSvg.appendChild(trunk);

    // grass tufts
    [-12, 0, 12].forEach((dx, i) => {
      const blade = document.createElementNS(NS, "ellipse");
      blade.setAttribute("cx", originX + dx);
      blade.setAttribute("cy", groundY + 3);
      blade.setAttribute("rx", 11);
      blade.setAttribute("ry", 4);
      blade.setAttribute("fill", grassColor);
      blade.setAttribute("opacity", "0.85");
      blade.setAttribute("transform", `rotate(${dx * 1.6} ${originX + dx} ${groundY + 3})`);
      treeSvg.appendChild(blade);
    });

    // branch lines (parent -> child), drawn first so nodes sit on top
    positions.forEach(p => {
      const person = p.node;
      const x2 = originX + p.x, y2 = originY + p.y;
      let x1, y1;
      if(person.parentId && positions.has(person.parentId)){
        const pp = positions.get(person.parentId);
        x1 = originX + pp.x; y1 = originY + pp.y;
      } else {
        x1 = originX; y1 = originY;
      }
      const mx = (x1 + x2) / 2;
      const path = document.createElementNS(NS, "path");
      path.setAttribute("d", `M ${x1} ${y1} Q ${mx} ${y1} ${x2} ${y2}`);
      path.setAttribute("fill", "none");
      path.setAttribute("stroke", lineColor);
      path.setAttribute("stroke-width", "1.6");
      treeSvg.appendChild(path);
    });

    // nodes
    positions.forEach(p => {
      const person = p.node;
      const cx = originX + p.x, cy = originY + p.y;
      const rc = relationColor(person);
      const highlighted = searchQuery ? !!matchesSearch(person, searchQuery) : false;
      const dimmed = searchQuery ? !matchesSearch(person, searchQuery) : false;

      const g = document.createElementNS(NS, "g");
      g.setAttribute("class", "tree-node");
      g.setAttribute("opacity", dimmed ? "0.28" : "1");
      g.addEventListener("click", () => openDetailModal(person.id));

      if(highlighted){
        const ring = document.createElementNS(NS, "circle");
        ring.setAttribute("cx", cx); ring.setAttribute("cy", cy);
        ring.setAttribute("r", 13);
        ring.setAttribute("fill", "none");
        ring.setAttribute("stroke", rc);
        ring.setAttribute("stroke-width", "2.5");
        ring.setAttribute("opacity", "0.55");
        g.appendChild(ring);
      }

      const circle = document.createElementNS(NS, "circle");
      circle.setAttribute("class", "tree-node-circle");
      circle.setAttribute("cx", cx); circle.setAttribute("cy", cy);
      circle.setAttribute("r", highlighted ? 8 : 6.5);
      circle.setAttribute("fill", rc);
      circle.setAttribute("stroke", "#ffffff");
      circle.setAttribute("stroke-width", "1.6");
      g.appendChild(circle);

      const angleRad = Math.atan2(p.y, p.x);
      const labelR = 15;
      const lx = cx + Math.cos(angleRad) * labelR;
      const ly = cy + Math.sin(angleRad) * labelR;

      const text = document.createElementNS(NS, "text");
      text.setAttribute("class", "tree-node-label");
      text.setAttribute("x", lx); text.setAttribute("y", ly);
      text.setAttribute("text-anchor", "middle");
      text.setAttribute("dominant-baseline", "middle");
      text.setAttribute("fill", rc);
      text.textContent = displayName(person);
      g.appendChild(text);

      treeSvg.appendChild(g);
    });
  }

  /* ---------- Render (tree + stats + legend + print report) ---------- */
  function renderTree(searchQuery){
    const roots = getRoots();

    if(state.people.length === 0){
      emptyState.classList.remove("hidden");
      treeFrame.classList.add("hidden");
      legend.classList.add("hidden");
      treeSvg.innerHTML = "";
    } else {
      emptyState.classList.add("hidden");
      treeFrame.classList.remove("hidden");
      legend.classList.remove("hidden");
      renderRadialTree(searchQuery);
    }

    totalCount.textContent = state.people.length;
    genCount.textContent = state.people.length ? maxDepth() : 0;
    renderLegend();
    buildPrintReport();
  }

  /* ---------- Toast ---------- */
  let toastTimer = null;
  function showToast(msg, duration){
    toast.textContent = msg;
    toast.classList.add("show");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => toast.classList.remove("show"), duration || 2600);
  }

  /* ---------- Person Modal (Add / Edit) ---------- */
  function populateParentOptions(excludeId){
    parentInput.innerHTML = `<option value="">${t("noParent")}</option>`;
    const excluded = excludeId ? getDescendantIds(excludeId) : [];
    state.people.forEach(p => {
      if(excluded.includes(p.id)) return;
      const opt = document.createElement("option");
      opt.value = p.id;
      opt.textContent = `${displayName(p)} (${displayRelation(p)})`;
      parentInput.appendChild(opt);
    });
  }

  function resetNameFields(){
    nameArInput.value = ""; nameEnInput.value = ""; nameTiInput.value = "";
  }

  function openAddModal(){
    state.editingId = null;
    state.photoData = null;
    personForm.reset();
    resetNameFields();
    relationSelect.value = "father";
    relationCustomInput.value = "";
    relationCustomInput.classList.add("hidden");
    photoPreview.classList.add("hidden");
    photoPlaceholder.classList.remove("hidden");
    populateParentOptions(null);
    modalTitle.textContent = t("addPerson");
    personModalOverlay.classList.add("open");
    nameArInput.focus();
  }

  function openEditModal(id){
    const p = personById(id);
    if(!p) return;
    state.editingId = id;
    state.photoData = p.photo || null;
    nameArInput.value = p.name.ar || "";
    nameEnInput.value = p.name.en || "";
    nameTiInput.value = p.name.ti || "";
    genderInput.value = p.gender;
    birthYearInput.value = p.birthYear || "";
    relationSelect.value = p.relation.key;
    relationCustomInput.value = p.relation.custom || "";
    relationCustomInput.classList.toggle("hidden", p.relation.key !== "custom");
    populateParentOptions(id);
    parentInput.value = p.parentId || "";
    if(p.photo){
      photoPreview.src = p.photo; photoPreview.classList.remove("hidden"); photoPlaceholder.classList.add("hidden");
    } else {
      photoPreview.classList.add("hidden"); photoPlaceholder.classList.remove("hidden");
    }
    modalTitle.textContent = t("editPerson");
    personModalOverlay.classList.add("open");
    detailModalOverlay.classList.remove("open");
  }

  function closePersonModal(){
    personModalOverlay.classList.remove("open");
    state.editingId = null;
    state.photoData = null;
  }

  relationSelect.addEventListener("change", () => {
    relationCustomInput.classList.toggle("hidden", relationSelect.value !== "custom");
  });

  personForm.addEventListener("submit", (e) => {
    e.preventDefault();
    const data = {
      name: { ar: nameArInput.value.trim(), en: nameEnInput.value.trim(), ti: nameTiInput.value.trim() },
      gender: genderInput.value,
      birthYear: birthYearInput.value ? parseInt(birthYearInput.value, 10) : null,
      relation: { key: relationSelect.value, custom: relationSelect.value === "custom" ? relationCustomInput.value.trim() : null },
      parentId: parentInput.value || null,
      photo: state.photoData
    };
    if(!(data.name.ar || data.name.en || data.name.ti)) return;
    if(data.relation.key === "custom" && !data.relation.custom) return;

    if(state.editingId){
      const p = personById(state.editingId);
      Object.assign(p, data);
      showToast(t("toastUpdated"));
    } else {
      data.id = uid();
      state.people.push(data);
      showToast(t("toastAdded"));
    }
    savePeople();
    renderTree($("searchInput").value.trim());
    closePersonModal();
  });

  photoInput.addEventListener("change", () => {
    const file = photoInput.files[0];
    if(!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      state.photoData = reader.result;
      photoPreview.src = state.photoData;
      photoPreview.classList.remove("hidden");
      photoPlaceholder.classList.add("hidden");
    };
    reader.readAsDataURL(file);
  });

  $("removePhotoBtn").addEventListener("click", () => {
    state.photoData = null;
    photoInput.value = "";
    photoPreview.classList.add("hidden");
    photoPlaceholder.classList.remove("hidden");
  });

  $("addPersonBtn").addEventListener("click", openAddModal);
  $("emptyAddBtn").addEventListener("click", openAddModal);
  $("closeModalBtn").addEventListener("click", closePersonModal);
  $("cancelModalBtn").addEventListener("click", closePersonModal);
  personModalOverlay.addEventListener("click", (e) => { if(e.target === personModalOverlay) closePersonModal(); });

  /* ---------- Delete Modal ---------- */
  function openDeleteModal(id){
    state.deletingId = id;
    deleteModalOverlay.classList.add("open");
    detailModalOverlay.classList.remove("open");
  }
  function closeDeleteModal(){ state.deletingId = null; deleteModalOverlay.classList.remove("open"); }
  $("closeDeleteBtn").addEventListener("click", closeDeleteModal);
  $("cancelDeleteBtn").addEventListener("click", closeDeleteModal);
  deleteModalOverlay.addEventListener("click", (e) => { if(e.target === deleteModalOverlay) closeDeleteModal(); });

  $("confirmDeleteBtn").addEventListener("click", () => {
    if(!state.deletingId) return;
    const idsToRemove = getDescendantIds(state.deletingId);
    state.people = state.people.filter(p => !idsToRemove.includes(p.id));
    savePeople();
    renderTree($("searchInput").value.trim());
    showToast(t("toastDeleted"));
    closeDeleteModal();
  });

  /* ---------- Detail Modal ---------- */
  function openDetailModal(id){
    const p = personById(id);
    if(!p) return;
    state.deletingId = id;
    $("detailName").textContent = displayName(p);
    $("detailRelation").textContent = displayRelation(p);
    $("detailRelation").style.color = relationColor(p);
    $("detailBirthYear").textContent = p.birthYear || t("notSet");
    $("detailGender").textContent = p.gender === "female" ? t("female") : t("male");
    const parent = personById(p.parentId);
    $("detailParent").textContent = parent ? displayName(parent) : t("noParent");
    const photoEl = $("detailPhoto");
    if(p.photo){ photoEl.src = p.photo; photoEl.style.display = "block"; }
    else { photoEl.style.display = "none"; }
    detailModalOverlay.classList.add("open");
  }
  $("closeDetailBtn").addEventListener("click", () => detailModalOverlay.classList.remove("open"));
  detailModalOverlay.addEventListener("click", (e) => { if(e.target === detailModalOverlay) detailModalOverlay.classList.remove("open"); });
  $("detailEditBtn").addEventListener("click", () => openEditModal(state.deletingId));
  $("detailDeleteBtn").addEventListener("click", () => openDeleteModal(state.deletingId));

  /* ---------- Search ---------- */
  $("searchInput").addEventListener("input", (e) => { renderTree(e.target.value.trim()); });

  /* ---------- Dropdowns ---------- */
  function toggleMenu(btnId, menuId){
    const btn = $(btnId), menu = $(menuId);
    btn.addEventListener("click", (e) => {
      e.stopPropagation();
      document.querySelectorAll(".dropdown-menu.open").forEach(m => { if(m !== menu) m.classList.remove("open"); });
      menu.classList.toggle("open");
    });
  }
  toggleMenu("langBtn", "langMenu");
  toggleMenu("colorBtn", "colorMenu");
  document.addEventListener("click", () => { document.querySelectorAll(".dropdown-menu.open").forEach(m => m.classList.remove("open")); });

  $("langMenu").addEventListener("click", (e) => {
    const btn = e.target.closest("[data-lang]");
    if(!btn) return;
    state.lang = btn.dataset.lang;
    localStorage.setItem("ft_lang", state.lang);
    applyI18n();
    renderTree($("searchInput").value.trim());
  });

  $("colorMenu").addEventListener("click", (e) => {
    const btn = e.target.closest("[data-color]");
    if(!btn) return;
    state.color = btn.dataset.color;
    applyColor();
    renderTree($("searchInput").value.trim());
  });

  $("themeToggle").addEventListener("click", () => {
    state.theme = state.theme === "light" ? "dark" : "light";
    applyTheme();
    renderTree($("searchInput").value.trim());
  });

  /* ---------- Print report (A4) ---------- */
  function buildPrintReport(){
    const el = $("printReport");
    el.innerHTML = "";
    if(!state.people.length) return;

    const h1 = document.createElement("h1");
    h1.textContent = t("siteTitle");
    el.appendChild(h1);

    const meta = document.createElement("div");
    meta.className = "print-meta";
    meta.textContent = `${t("totalMembers")}: ${state.people.length}  —  ${t("generations")}: ${maxDepth()}`;
    el.appendChild(meta);

    const gens = getGenerations();
    gens.forEach((gen, idx) => {
      const title = document.createElement("div");
      title.className = "print-gen-title";
      title.textContent = `${t("generations")} ${idx + 1}`;
      el.appendChild(title);

      const list = document.createElement("div");
      list.className = "print-list";

      gen.forEach(p => {
        const rc = relationColor(p);
        const row = document.createElement("div");
        row.className = "print-item";

        if(p.photo){
          const img = document.createElement("img");
          img.className = "print-avatar";
          img.style.borderColor = rc;
          img.src = p.photo;
          img.alt = displayName(p);
          row.appendChild(img);
        } else {
          const fallback = document.createElement("div");
          fallback.className = "print-avatar-fallback";
          fallback.style.borderColor = rc;
          fallback.textContent = p.gender === "female" ? "👩" : "👨";
          row.appendChild(fallback);
        }

        const info = document.createElement("div");
        info.className = "print-info";

        const name = document.createElement("div");
        name.className = "print-name";
        name.textContent = displayName(p);

        const relation = document.createElement("div");
        relation.className = "print-relation";
        relation.style.color = rc;
        relation.textContent = displayRelation(p);

        const parent = personById(p.parentId);
        const sub = document.createElement("div");
        sub.className = "print-sub";
        const parts = [
          `${t("birthYear")}: ${p.birthYear || t("notSet")}`,
          `${t("gender")}: ${p.gender === "female" ? t("female") : t("male")}`
        ];
        if(parent) parts.push(`${t("parent")}: ${displayName(parent)}`);
        sub.textContent = parts.join("  ·  ");

        info.appendChild(name);
        info.appendChild(relation);
        info.appendChild(sub);
        row.appendChild(info);
        list.appendChild(row);
      });

      el.appendChild(list);
    });
  }

  /* ---------- PDF export (native print — most reliable across devices) ---------- */
  function preparePrintTheme(){
    const original = document.documentElement.getAttribute("data-theme");
    document.documentElement.setAttribute("data-theme", "light");
    const restore = () => {
      document.documentElement.setAttribute("data-theme", original);
      window.removeEventListener("afterprint", restore);
    };
    window.addEventListener("afterprint", restore);
    setTimeout(restore, 15000);
  }

  pdfBtn.addEventListener("click", () => {
    buildPrintReport();
    preparePrintTheme();
    if(isIOS()){
      showToast(t("iosPrintHint") || "", 6000);
    }
    // Must be synchronous with the click — any delay makes iOS Safari ignore it.
    window.print();
  });

  /* ---------- Escape key closes modals ---------- */
  document.addEventListener("keydown", (e) => {
    if(e.key === "Escape"){
      closePersonModal();
      closeDeleteModal();
      detailModalOverlay.classList.remove("open");
    }
  });

  /* ---------- Resize: re-layout the radial tree responsively ---------- */
  let resizeTimer = null;
  window.addEventListener("resize", () => {
    clearTimeout(resizeTimer);
    resizeTimer = setTimeout(() => {
      if(state.people.length) renderRadialTree($("searchInput").value.trim());
    }, 200);
  });

  /* ---------- Init ---------- */
  function init(){
    loadPeople();
    applyTheme();
    applyColor();
    applyI18n();
    renderTree("");
  }

  document.addEventListener("DOMContentLoaded", init);
})();
