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
      downloadPdf: "تنزيل PDF", downloadingPdf: "جارٍ التجهيز...",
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
      toastPdfReady: "تم تنزيل ملف PDF بنجاح", toastPdfFailed: "تعذّر إنشاء PDF، جرّب نافذة الطباعة",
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
      downloadPdf: "Download PDF", downloadingPdf: "Preparing...",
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
      toastPdfReady: "PDF downloaded successfully", toastPdfFailed: "Could not generate PDF, try the print dialog",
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
      downloadPdf: "PDF ኣውርድ", downloadingPdf: "ይዳሎ ኣሎ...",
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
      toastPdfReady: "PDF ብዓወት ወሪዱ", toastPdfFailed: "PDF ክፍጠር ኣይከኣለን፣ ናይ ሕትመት መስኮት ፈትን",
      iosPrintHint: "ናይ ሕትመት መስኮት ክፍቲ እዩ፡ ብኽልተ ኣጻብዕ መጋርያ ኣግፍሕ ምሉእ ገጽ ንምርኣይ፣ ደሓር ኣቲኮን መጋርያ ⬆️ ጠውቕ ከምኡውን \"ኣብ ፋይላት ኣቐምጥ\" ምረጽ",
      unknown: "ዘይፍለጥ", notSet: "—",
      rel_grandfather: "ኣቦሓጎ", rel_grandmother: "ዓባይ", rel_father: "ኣቦ", rel_mother: "ኣደ",
      rel_husband: "ሰብኣይ", rel_wife: "ሰበይቲ", rel_son: "ወዲ", rel_daughter: "ጓል",
      rel_brother: "ሓው", rel_sister: "ሓፍቲ", rel_uncle: "ኣኮ", rel_aunt: "ኣኮት",
      rel_maternal_uncle: "ኣኮ (ወገን ኣደ)", rel_maternal_aunt: "ኣኮት (ወገን ኣደ)", rel_grandson: "ደቂ ወዲ",
      rel_granddaughter: "ደቂ ጓል", rel_cousin: "ወዲ/ጓል ኣኮ", rel_custom: "ካልእ"
    }
  };

  /* ---------- Relation colors (distinct per relation, gender-aware) ---------- */
  const RELATION_COLORS = {
    grandfather:      "#4a6fa5",
    grandmother:       "#a5507c",
    father:            "#2f7a52",
    mother:            "#c1712f",
    husband:           "#3d6b8c",
    wife:              "#b0508f",
    son:               "#2f8fd1",
    daughter:          "#e0578f",
    brother:           "#3aa1c9",
    sister:            "#e07ba0",
    uncle:             "#6a4fa0",
    aunt:              "#a06a4f",
    maternal_uncle:    "#4f9a8f",
    maternal_aunt:     "#9a4f7a",
    grandson:          "#5fb3e0",
    granddaughter:     "#f08fb0",
    cousin:            "#8a8a4f"
  };
  function relationColor(person){
    return RELATION_COLORS[person.relation.key] || (person.gender === "female" ? "#b0508f" : "#4a6fa5");
  }
  function hexToRgba(hex, alpha){
    const r = parseInt(hex.slice(1,3),16), g = parseInt(hex.slice(3,5),16), b = parseInt(hex.slice(5,7),16);
    return `rgba(${r}, ${g}, ${b}, ${alpha})`;
  }

  /* iOS (iPhone/iPad) does not auto-save downloaded files the way desktop/Android
     browsers do — a triggered download link just opens a preview instead of
     saving to a Downloads folder. We detect iOS and handle PDF export
     differently there (open in a new tab + instruct the user to use the
     Share button to save it). */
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
  const treeRoot = $("treeRoot");
  const treeScroll = $("treeScroll");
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
  const pdfIcon = $("pdfIcon");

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

  /* ---------- Render Tree ---------- */
  function renderTree(searchQuery){
    treeRoot.innerHTML = "";
    const roots = getRoots();

    if(state.people.length === 0){
      emptyState.classList.remove("hidden");
      treeRoot.parentElement.classList.add("hidden");
      legend.classList.add("hidden");
    } else {
      emptyState.classList.add("hidden");
      treeRoot.parentElement.classList.remove("hidden");
      legend.classList.remove("hidden");
      roots.forEach(r => treeRoot.appendChild(buildNode(r, searchQuery)));
    }

    totalCount.textContent = state.people.length;
    genCount.textContent = state.people.length ? maxDepth() : 0;
    renderLegend();
    buildPrintReport();
  }

  function matchesSearch(person, q){
    if(!q) return null;
    return displayName(person).toLowerCase().includes(q.toLowerCase());
  }

  function buildNode(person, searchQuery){
    const li = document.createElement("li");
    li.className = "person";

    const card = document.createElement("div");
    card.className = "card";
    card.dataset.id = person.id;

    if(searchQuery){
      if(matchesSearch(person, searchQuery)) card.classList.add("highlight");
      else card.classList.add("dimmed");
    }

    const rc = relationColor(person);

    const avatar = document.createElement("div");
    avatar.className = "card-avatar";
    avatar.style.borderColor = rc;
    avatar.style.background = hexToRgba(rc, 0.14);
    if(person.photo){
      const img = document.createElement("img");
      img.src = person.photo; img.alt = displayName(person);
      avatar.appendChild(img);
    } else {
      avatar.textContent = person.gender === "female" ? "👩" : "👨";
    }

    const name = document.createElement("div");
    name.className = "card-name";
    name.textContent = displayName(person);

    const relation = document.createElement("div");
    relation.className = "card-relation";
    relation.style.color = rc;
    relation.textContent = displayRelation(person);

    const age = document.createElement("div");
    age.className = "card-age";
    age.textContent = person.birthYear ? person.birthYear : t("notSet");

    const delBtn = document.createElement("button");
    delBtn.className = "card-del"; delBtn.type = "button"; delBtn.innerHTML = "✕";
    delBtn.addEventListener("click", (e) => { e.stopPropagation(); openDeleteModal(person.id); });

    card.appendChild(delBtn);
    card.appendChild(avatar);
    card.appendChild(name);
    card.appendChild(relation);
    card.appendChild(age);
    card.addEventListener("click", () => openDetailModal(person.id));
    li.appendChild(card);

    const children = getChildren(person.id);
    if(children.length){
      const ul = document.createElement("ul");
      children.forEach(c => ul.appendChild(buildNode(c, searchQuery)));
      li.appendChild(ul);
    }
    return li;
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
  });

  $("themeToggle").addEventListener("click", () => {
    state.theme = state.theme === "light" ? "dark" : "light";
    applyTheme();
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

  /* ---------- PDF export ----------
     Uses the browser/OS native print feature only — no external libraries,
     no blob downloads. This is the most reliable method across devices,
     especially iPhone/iPad where JS-triggered file downloads are unreliable.
     On iOS: Print → pinch open on the preview thumbnail to see the full PDF →
     tap the Share icon → "Save to Files". */
  function preparePrintTheme(){
    const original = document.documentElement.getAttribute("data-theme");
    document.documentElement.setAttribute("data-theme", "light");
    const restore = () => {
      document.documentElement.setAttribute("data-theme", original);
      window.removeEventListener("afterprint", restore);
    };
    window.addEventListener("afterprint", restore);
    // Safety net in case 'afterprint' doesn't fire (some mobile browsers)
    setTimeout(restore, 15000);
  }

  pdfBtn.addEventListener("click", () => {
    buildPrintReport();
    preparePrintTheme();
    if(isIOS()){
      showToast(t("iosPrintHint"), 6000);
    }
    // window.print() must be called synchronously within the click handler —
    // any delay (setTimeout, awaited promise, etc.) causes iOS Safari to
    // silently ignore the call because it loses the "user gesture" context.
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
