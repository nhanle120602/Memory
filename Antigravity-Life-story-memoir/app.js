const STORAGE_KEY_V2 = "life_story_memoir_v2";
const STORAGE_KEY_V1 = "life_story_memoir_v1";

const DEFAULT_META = {
  title: "Những Mảnh Ký Ức",
  author: "Tác giả",
  subtitle: "Hồi ký & Lưu giữ câu chuyện cuộc đời",
  dedication: "Dành tặng gia đình, bạn bè và chính bản thân mình của những năm tháng đã qua.",
  birthDate: "",
  birthPlace: "",
  theme: "classic"
};

const DEFAULT_MEMORIES = [];

// Các giai đoạn tiểu sử theo thứ tự cuộc đời
const STAGES = [
  "Chào đời",
  "Thời thơ ấu",
  "Mầm non",
  "Tiểu học",
  "Trung học cơ sở",
  "Trung học phổ thông",
  "Cao đẳng",
  "Đại học",
  "Đi làm",
  "Có người yêu",
  "Kết hôn",
  "Có con",
  "Gặp quý nhân",
  "Kiếm được nhiều tiền",
  "Hiện tại"
];

// Chuyển giai đoạn cũ (phiên bản trước) sang giai đoạn mới
const LEGACY_STAGE_MAP = {
  "Tuổi thơ": "Thời thơ ấu",
  "Tuổi học trò": "Trung học phổ thông",
  "Tuổi trẻ": "Đi làm",
  "Bước ngoặt": "Gặp quý nhân"
};

const GUIDED_PROMPTS = [
  { id: "p_birth_1", stage: "Chào đời", question: "Bạn sinh ra vào ngày nào, ở đâu và trong hoàn cảnh gia đình như thế nào?", hint: "Ngày tháng năm sinh, nơi sinh, cha mẹ, ông bà, anh chị em. Có ai kể lại về ngày bạn chào đời không?", suggestedTitle: "Ngày tôi chào đời" },
  { id: "p_birth_2", stage: "Chào đời", question: "Tên của bạn có ý nghĩa gì? Ai là người đặt tên cho bạn?", hint: "Những câu chuyện gia đình quanh cái tên của bạn.", suggestedTitle: "Cái tên của tôi" },
  { id: "p_child_1", stage: "Thời thơ ấu", question: "Ký ức sớm nhất bạn còn nhớ về ngôi nhà và khu xóm tuổi thơ là gì?", hint: "Mùi hương, âm thanh, góc sân hay một buổi chiều đặc biệt.", suggestedTitle: "Ngôi nhà trong ký ức đầu tiên" },
  { id: "p_child_2", stage: "Thời thơ ấu", question: "Món ăn nào của gia đình khiến bạn chỉ cần ngửi mùi là thấy mình quay về ngày bé?", hint: "Ai nấu? Thường ăn vào dịp nào?", suggestedTitle: "Hương vị của tuổi thơ" },
  { id: "p_child_3", stage: "Thời thơ ấu", question: "Trò chơi hay món đồ chơi nào bạn mê nhất khi còn nhỏ?", hint: "Chơi cùng ai, có kỷ niệm dở khóc dở cười nào không?", suggestedTitle: "Những buổi chiều mải mê chơi" },
  { id: "p_pre_1", stage: "Mầm non", question: "Bạn còn nhớ gì về ngày đầu tiên đi học mẫu giáo / mầm non?", hint: "Có khóc không? Ai đưa đón? Cô giáo, bạn bè, bữa ăn, giấc ngủ trưa...", suggestedTitle: "Ngày đầu đến lớp" },
  { id: "p_pre_2", stage: "Mầm non", question: "Một kỷ niệm đáng yêu hoặc ngô nghê nhất thời mầm non?", hint: "Những trò nghịch ngợm, lời nói ngây thơ mà người lớn hay kể lại.", suggestedTitle: "Bé con ngày ấy" },
  { id: "p_pri_1", stage: "Tiểu học", question: "Thầy cô và ngôi trường tiểu học của bạn như thế nào?", hint: "Tên trường, cô giáo chủ nhiệm, con đường đến lớp.", suggestedTitle: "Mái trường tiểu học" },
  { id: "p_pri_2", stage: "Tiểu học", question: "Người bạn thân đầu tiên của bạn là ai và hai người đã quen nhau ra sao?", hint: "Bây giờ còn liên lạc không?", suggestedTitle: "Tình bạn đầu đời" },
  { id: "p_pri_3", stage: "Tiểu học", question: "Lần đầu tiên bạn tự hào về điều gì đó mình làm được ở trường?", hint: "Một điểm 10, giấy khen, hay lời khen của cha mẹ.", suggestedTitle: "Lần đầu thấy mình giỏi" },
  { id: "p_mid_1", stage: "Trung học cơ sở", question: "Tuổi dậy thì cấp hai của bạn có những thay đổi và kỷ niệm gì nổi bật?", hint: "Bạn bè, thầy cô, những lần nổi loạn hay tự ái.", suggestedTitle: "Những năm cấp hai" },
  { id: "p_mid_2", stage: "Trung học cơ sở", question: "Rung động đầu đời hoặc một người bạn đặc biệt thời cấp hai?", hint: "Những lá thư, ánh mắt, những ngày tan trường.", suggestedTitle: "Rung động đầu tiên" },
  { id: "p_high_1", stage: "Trung học phổ thông", question: "Bạn đã chọn ngành, chọn trường như thế nào khi còn học cấp ba?", hint: "Ước mơ, áp lực thi cử, lời khuyên của gia đình.", suggestedTitle: "Ngã ba chọn đường" },
  { id: "p_high_2", stage: "Trung học phổ thông", question: "Khoảnh khắc nào thời cấp ba khiến bạn mỉm cười mỗi khi nhớ lại?", hint: "Buổi bế giảng, cuốn lưu bút, cả lớp đi chơi...", suggestedTitle: "Những ngày áo trắng" },
  { id: "p_col_1", stage: "Cao đẳng", question: "Bạn học cao đẳng ở đâu, ngành gì và vì sao chọn con đường đó?", hint: "Cuộc sống xa nhà, bạn bè, thầy cô, những khó khăn đầu tiên.", suggestedTitle: "Những năm cao đẳng" },
  { id: "p_col_2", stage: "Cao đẳng", question: "Một kỷ niệm khó quên trong thời gian học cao đẳng?", hint: "Đi làm thêm, thực tập, những người bạn cùng phòng.", suggestedTitle: "Kỷ niệm giảng đường" },
  { id: "p_uni_1", stage: "Đại học", question: "Bạn học đại học ở đâu, ngành gì và ngày nhập học diễn ra như thế nào?", hint: "Chuyến xe đầu tiên rời nhà, ký túc xá, cảm xúc lúc ấy.", suggestedTitle: "Ngày bước vào đại học" },
  { id: "p_uni_2", stage: "Đại học", question: "Điều quý giá nhất bạn nhận được từ những năm đại học?", hint: "Kiến thức, bạn bè, người thầy hay bản lĩnh tự lập.", suggestedTitle: "Hành trang từ giảng đường" },
  { id: "p_work_1", stage: "Đi làm", question: "Công việc đầu tiên của bạn là gì và bạn đã bắt đầu như thế nào?", hint: "Phỏng vấn, ngày đi làm đầu tiên, đồng nghiệp, sếp.", suggestedTitle: "Công việc đầu tiên" },
  { id: "p_work_2", stage: "Đi làm", question: "Đồng lương đầu tiên bạn dùng vào việc gì?", hint: "Có mua quà cho cha mẹ hay tự thưởng cho mình không?", suggestedTitle: "Tháng lương đầu tiên" },
  { id: "p_work_3", stage: "Đi làm", question: "Khó khăn, thất bại hoặc áp lực lớn nhất trong những năm đầu đi làm?", hint: "Bạn đã vượt qua bằng cách nào?", suggestedTitle: "Những ngày chật vật đầu đời" },
  { id: "p_love_1", stage: "Có người yêu", question: "Bạn gặp người yêu (người bạn đời tương lai) lần đầu trong hoàn cảnh nào?", hint: "Ấn tượng đầu tiên, buổi hẹn đầu, ai chủ động trước.", suggestedTitle: "Lần đầu gặp nhau" },
  { id: "p_love_2", stage: "Có người yêu", question: "Kỷ niệm đẹp nhất trong thời gian yêu nhau của hai người?", hint: "Chuyến đi, món quà, lời hứa, cả những lần giận nhau.", suggestedTitle: "Những ngày yêu" },
  { id: "p_mar_1", stage: "Kết hôn", question: "Bạn cầu hôn / được cầu hôn và tổ chức đám cưới như thế nào?", hint: "Ngày cưới, người thân có mặt, cảm xúc ngày trọng đại.", suggestedTitle: "Ngày chúng tôi thành vợ chồng" },
  { id: "p_mar_2", stage: "Kết hôn", question: "Những năm đầu sống chung của hai vợ chồng có gì đáng nhớ?", hint: "Căn nhà đầu tiên, những va chạm nhỏ, cách hai người học cách thấu hiểu nhau.", suggestedTitle: "Mái ấm đầu tiên" },
  { id: "p_kid_1", stage: "Có con", question: "Khoảnh khắc bạn biết mình sắp làm cha / mẹ và ngày con chào đời?", hint: "Cảm xúc, ngày con ra đời, tên con, người thân chung vui.", suggestedTitle: "Ngày con chào đời" },
  { id: "p_kid_2", stage: "Có con", question: "Kỷ niệm đáng nhớ nhất khi nuôi dạy con?", hint: "Những bước đi đầu tiên, tiếng gọi \"ba/mẹ\", những đêm thức trắng.", suggestedTitle: "Nhìn con lớn lên" },
  { id: "p_mentor_1", stage: "Gặp quý nhân", question: "Quý nhân nào đã giúp đỡ hoặc dẫn dắt bạn ở bước ngoặt quan trọng của cuộc đời?", hint: "Họ là ai, gặp nhau trong hoàn cảnh nào, họ đã giúp gì cho bạn?", suggestedTitle: "Người quý nhân của đời tôi" },
  { id: "p_mentor_2", stage: "Gặp quý nhân", question: "Bài học lớn nhất bạn học được từ người đó?", hint: "Một lời khuyên, một cơ hội hay một cách nghĩ đã thay đổi bạn.", suggestedTitle: "Bài học từ quý nhân" },
  { id: "p_rich_1", stage: "Kiếm được nhiều tiền", question: "Bạn bắt đầu kiếm được nhiều tiền như thế nào? Đâu là bước ngoặt?", hint: "Công việc, kinh doanh, đầu tư, quyết định táo bạo.", suggestedTitle: "Bước ngoặt tài chính" },
  { id: "p_rich_2", stage: "Kiếm được nhiều tiền", question: "Thành công về tiền bạc đã thay đổi cuộc sống và con người bạn ra sao?", hint: "Điều bạn làm cho gia đình, điều bạn trân trọng hơn, điều bạn học được.", suggestedTitle: "Khi cuộc sống khá giả hơn" },
  { id: "p_now_1", stage: "Hiện tại", question: "Cuộc sống hiện tại của bạn như thế nào? Điều gì khiến bạn biết ơn nhất mỗi sáng thức dậy?", hint: "Công việc, gia đình, sức khỏe, niềm vui giản dị.", suggestedTitle: "Cuộc sống hôm nay" },
  { id: "p_now_2", stage: "Hiện tại", question: "Nếu gửi một lá thư cho chính mình năm 18 tuổi, bạn sẽ viết gì?", hint: "Lời khuyên, lời an ủi, lời cảm ơn.", suggestedTitle: "Thư gửi tôi năm 18 tuổi" },
  { id: "p_now_3", stage: "Hiện tại", question: "Bạn muốn con cháu và những người thân nhớ điều gì nhất về mình?", hint: "Giá trị sống, một câu chuyện hay lời nhắn gửi tương lai.", suggestedTitle: "Điều tôi muốn gửi lại" }
];

// ==================== STATE ====================
let state = loadState();
let isSharedMode = false;
let sharedPayload = null;

let currentView = "timeline"; // "timeline" | "prompts" | "book"
let currentStage = "all";
let currentPromptStage = "all";
let searchQuery = "";
let sortOrder = "asc"; // "asc" (Cũ -> Mới) | "desc" (Mới -> Cũ)
let currentBookPage = 0; // 0 = Cover page, 1..N = Chapters
let bookFontSize = 18;
let dailyPromptIndex = Math.floor(Math.random() * GUIDED_PROMPTS.length);
let pendingPhotoDataUrl = "";
let toastTimer = null;

// ==================== DOM ====================
const sharedBanner = document.getElementById("sharedBanner");
const sharedBannerMsg = document.getElementById("sharedBannerMsg");
const mainHeader = document.getElementById("mainHeader");
const bookTitleDisplay = document.getElementById("bookTitleDisplay");
const bookSubtitleDisplay = document.getElementById("bookSubtitleDisplay");

const timelineView = document.getElementById("timelineView");
const promptsView = document.getElementById("promptsView");
const bookView = document.getElementById("bookView");

const btnTimelineMode = document.getElementById("btnTimelineMode");
const btnPromptsMode = document.getElementById("btnPromptsMode");
const btnBookMode = document.getElementById("btnBookMode");

const dailyPromptText = document.getElementById("dailyPromptText");
const dailyPromptStage = document.getElementById("dailyPromptStage");
const statsBar = document.getElementById("statsBar");
const stageFilters = document.getElementById("stageFilters");
const btnToggleSort = document.getElementById("btnToggleSort");
const searchInput = document.getElementById("searchInput");
const memoryList = document.getElementById("memoryList");
const emptyState = document.getElementById("emptyState");

const promptStageFilters = document.getElementById("promptStageFilters");
const promptsGrid = document.getElementById("promptsGrid");
const promptProgressText = document.getElementById("promptProgressText");
const promptProgressBar = document.getElementById("promptProgressBar");

const tocList = document.getElementById("tocList");
const bookContent = document.getElementById("bookContent");
const pageIndicator = document.getElementById("pageIndicator");
const bookProgressFill = document.getElementById("bookProgressFill");
const btnPrevPage = document.getElementById("btnPrevPage");
const btnNextPage = document.getElementById("btnNextPage");
const btnFontDec = document.getElementById("btnFontDec");
const btnFontInc = document.getElementById("btnFontInc");
const btnBookSettings = document.getElementById("btnBookSettings");
const printBookArea = document.getElementById("printBookArea");

// Modals
const memoryModal = document.getElementById("memoryModal");
const modalTitle = document.getElementById("modalTitle");
const modalPromptBanner = document.getElementById("modalPromptBanner");
const modalPromptText = document.getElementById("modalPromptText");
const memoryForm = document.getElementById("memoryForm");
const inputId = document.getElementById("memoryId");
const inputPromptId = document.getElementById("memoryPromptId");
const inputTitle = document.getElementById("memoryTitle");
const inputYear = document.getElementById("memoryYear");
const inputMonth = document.getElementById("memoryMonth");
const inputStage = document.getElementById("memoryStage");
const inputTimeNote = document.getElementById("memoryTimeNote");
const inputMood = document.getElementById("memoryMood");
const inputQuote = document.getElementById("memoryQuote");
const inputBody = document.getElementById("memoryBody");
const memoryPhotoInput = document.getElementById("memoryPhotoInput");
const btnRemovePhoto = document.getElementById("btnRemovePhoto");
const photoPreviewWrap = document.getElementById("photoPreviewWrap");
const photoPreviewImg = document.getElementById("photoPreviewImg");

const bookInfoModal = document.getElementById("bookInfoModal");
const bookInfoForm = document.getElementById("bookInfoForm");
const metaTitleInput = document.getElementById("metaTitle");
const metaAuthorInput = document.getElementById("metaAuthor");
const metaSubtitleInput = document.getElementById("metaSubtitle");
const metaDedicationInput = document.getElementById("metaDedication");
const metaThemeInput = document.getElementById("metaTheme");

const shareModal = document.getElementById("shareModal");
const chkIncludePhotos = document.getElementById("chkIncludePhotos");
const shareLinkInput = document.getElementById("shareLinkInput");
const shareLinkHint = document.getElementById("shareLinkHint");
const toastEl = document.getElementById("toast");

// ==================== STORAGE & MIGRATION ====================
function parseYearFromValue(val) {
  if (typeof val === "number" && !Number.isNaN(val)) return val;
  const match = String(val || "").match(/\b(19|20|21)\d{2}\b/);
  return match ? parseInt(match[0], 10) : new Date().getFullYear();
}

function normalizeMemory(raw, idx = 0) {
  const numericYear = parseYearFromValue(raw.year);
  let timeNote = raw.timeNote || "";
  if (!timeNote && typeof raw.year === "string" && raw.year.trim() !== String(numericYear)) {
    timeNote = raw.year.trim();
  }
  const monthNum = raw.month ? parseInt(raw.month, 10) : 0;
  return {
    id: raw.id || `m_${Date.now()}_${idx}`,
    title: String(raw.title || "Ký ức chưa đặt tên").trim(),
    year: numericYear,
    month: monthNum >= 1 && monthNum <= 12 ? monthNum : 0,
    timeNote: String(timeNote || "").trim(),
    stage: STAGES.includes(raw.stage) ? raw.stage : LEGACY_STAGE_MAP[raw.stage] || "Hiện tại",
    mood: raw.mood || "",
    quote: String(raw.quote || "").trim(),
    body: String(raw.body || "").trim(),
    photo: raw.photo || "",
    promptId: raw.promptId || "",
    createdAt: raw.createdAt || Date.now() + idx
  };
}

function loadState() {
  try {
    const rawV2 = localStorage.getItem(STORAGE_KEY_V2);
    if (rawV2) {
      const parsed = JSON.parse(rawV2);
      if (parsed && Array.isArray(parsed.memories)) {
        return {
          meta: { ...DEFAULT_META, ...(parsed.meta || {}) },
          memories: parsed.memories.map(normalizeMemory)
        };
      }
    }
    const rawV1 = localStorage.getItem(STORAGE_KEY_V1);
    if (rawV1) {
      const parsedV1 = JSON.parse(rawV1);
      if (Array.isArray(parsedV1)) {
        return {
          meta: { ...DEFAULT_META },
          memories: parsedV1.map(normalizeMemory)
        };
      }
    }
  } catch {
    // fallback to defaults
  }
  return {
    meta: { ...DEFAULT_META },
    memories: DEFAULT_MEMORIES.map(normalizeMemory)
  };
}

function saveState() {
  if (isSharedMode) return;
  try {
    localStorage.setItem(STORAGE_KEY_V2, JSON.stringify(state));
  } catch (err) {
    showToast("Bộ nhớ trình duyệt đã đầy! Hãy xóa bớt ảnh hoặc xuất file sao lưu.");
  }
}

function getActiveData() {
  return isSharedMode && sharedPayload ? sharedPayload : state;
}

// ==================== CHRONOLOGICAL SORTING ====================
function sortChronologically(list, order = "asc") {
  const factor = order === "desc" ? -1 : 1;
  return [...list].sort((a, b) => {
    if (a.year !== b.year) return (a.year - b.year) * factor;
    const mA = a.month || 0;
    const mB = b.month || 0;
    if (mA !== mB) return (mA - mB) * factor;
    return ((a.createdAt || 0) - (b.createdAt || 0)) * factor;
  });
}

function formatDateLabel(m) {
  const parts = [];
  if (m.month) parts.push(`Tháng ${m.month}/${m.year}`);
  else parts.push(`Năm ${m.year}`);
  if (m.timeNote) parts.push(m.timeNote);
  return parts.join(" • ");
}

function getYearSpan(memories) {
  if (!memories.length) return "";
  const years = memories.map((m) => m.year).filter(Boolean);
  const min = Math.min(...years);
  const max = Math.max(...years);
  return min === max ? `${min}` : `${min} — ${max}`;
}

// ==================== THEME & HEADER ====================
function applyTheme(theme) {
  const valid = ["classic", "sage", "rose", "midnight"].includes(theme) ? theme : "classic";
  document.body.dataset.theme = valid;
  document.querySelectorAll(".theme-dot").forEach((dot) => {
    dot.classList.toggle("active", dot.dataset.theme === valid);
  });
}

function renderHeader() {
  const { meta } = getActiveData();
  bookTitleDisplay.textContent = meta.title || DEFAULT_META.title;
  bookSubtitleDisplay.textContent = meta.author
    ? `Tác giả: ${meta.author} • ${meta.subtitle || DEFAULT_META.subtitle}`
    : meta.subtitle || DEFAULT_META.subtitle;
  document.title = `${meta.title || "Hồi Ký Cuộc Đời"} — Life Story Memoir`;
  applyTheme(meta.theme);
}

// ==================== TIMELINE VIEW ====================
function renderDailyPrompt() {
  const prompt = GUIDED_PROMPTS[dailyPromptIndex % GUIDED_PROMPTS.length];
  dailyPromptText.textContent = `“${prompt.question}”`;
  dailyPromptStage.textContent = `Chủ đề: ${prompt.stage} • ${prompt.hint}`;
}

function renderStats() {
  const { memories } = getActiveData();
  const span = getYearSpan(memories);
  const stageCount = new Set(memories.map((m) => m.stage)).size;
  const wordCount = memories.reduce((sum, m) => {
    const words = m.body.trim() ? m.body.trim().split(/\s+/).length : 0;
    return sum + words;
  }, 0);

  statsBar.innerHTML = `
    <div class="stat-pill">📚 <strong>${memories.length}</strong> mảnh ký ức</div>
    ${span ? `<div class="stat-pill">🗓️ Hành trình <strong>${escapeHtml(span)}</strong></div>` : ""}
    <div class="stat-pill">🌿 <strong>${stageCount}</strong> giai đoạn</div>
    <div class="stat-pill">✍️ <strong>${wordCount.toLocaleString("vi-VN")}</strong> từ đã viết</div>
  `;
}

function getFilteredTimelineMemories() {
  const { memories } = getActiveData();
  const q = searchQuery.trim().toLowerCase();
  const filtered = memories.filter((m) => {
    const matchStage = currentStage === "all" || m.stage === currentStage;
    const matchSearch =
      !q ||
      m.title.toLowerCase().includes(q) ||
      m.body.toLowerCase().includes(q) ||
      String(m.year).includes(q) ||
      (m.timeNote && m.timeNote.toLowerCase().includes(q)) ||
      (m.mood && m.mood.toLowerCase().includes(q)) ||
      (m.quote && m.quote.toLowerCase().includes(q));
    return matchStage && matchSearch;
  });
  return sortChronologically(filtered, sortOrder);
}

function renderTimeline() {
  renderDailyPrompt();
  renderStats();

  const list = getFilteredTimelineMemories();
  memoryList.innerHTML = "";

  if (list.length === 0) {
    emptyState.classList.remove("hidden");
    return;
  }
  emptyState.classList.add("hidden");

  let lastYear = null;
  list.forEach((m) => {
    if (m.year !== lastYear) {
      const marker = document.createElement("div");
      marker.className = "year-marker";
      marker.innerHTML = `
        <span class="year-marker-label">${m.year}</span>
        <span class="year-marker-line"></span>
      `;
      memoryList.appendChild(marker);
      lastYear = m.year;
    }

    const card = document.createElement("article");
    card.className = "memory-card";
    card.innerHTML = `
      <div class="memory-meta">
        <span class="badge">${escapeHtml(m.stage)}</span>
        <span>${escapeHtml(formatDateLabel(m))}</span>
        ${m.mood ? `<span class="mood-badge">${escapeHtml(m.mood)}</span>` : ""}
      </div>
      <h3>${escapeHtml(m.title)}</h3>
      ${m.quote ? `<p class="memory-quote">“${escapeHtml(m.quote)}”</p>` : ""}
      ${m.photo ? `<div class="memory-photo"><img src="${m.photo}" alt="${escapeHtml(m.title)}" loading="lazy" /></div>` : ""}
      <p class="memory-body">${escapeHtml(m.body)}</p>
      <div class="card-actions">
        <button class="btn ghost small" data-action="read" data-id="${m.id}" type="button">Đọc trong sách</button>
        <button class="btn ghost small" data-action="edit" data-id="${m.id}" type="button">Chỉnh sửa</button>
        <button class="btn danger small" data-action="delete" data-id="${m.id}" type="button">Xóa</button>
      </div>
    `;
    memoryList.appendChild(card);
  });
}

// ==================== GUIDED PROMPTS VIEW ====================
function renderPromptsView() {
  const { memories } = getActiveData();
  const answeredMap = new Map();
  memories.forEach((m) => {
    if (m.promptId) answeredMap.set(m.promptId, m);
  });

  const answeredCount = GUIDED_PROMPTS.filter((p) => answeredMap.has(p.id)).length;
  const percent = Math.round((answeredCount / GUIDED_PROMPTS.length) * 100);
  promptProgressText.textContent = `${answeredCount} / ${GUIDED_PROMPTS.length} câu hỏi`;
  promptProgressBar.style.width = `${percent}%`;

  const visible = GUIDED_PROMPTS.filter(
    (p) => currentPromptStage === "all" || p.stage === currentPromptStage
  );

  promptsGrid.innerHTML = "";
  visible.forEach((p) => {
    const existing = answeredMap.get(p.id);
    const card = document.createElement("article");
    card.className = `prompt-card ${existing ? "answered" : ""}`;
    card.innerHTML = `
      <div>
        <div class="prompt-card-top">
          <span class="badge">${escapeHtml(p.stage)}</span>
          ${existing ? `<span class="answered-tag">✓ Đã viết (${existing.year})</span>` : ""}
        </div>
        <h3>${escapeHtml(p.question)}</h3>
        <p>${escapeHtml(p.hint)}</p>
      </div>
      <div>
        ${
          existing
            ? `<button class="btn ghost small" data-prompt-edit="${existing.id}" type="button">Xem / Sửa câu trả lời</button>`
            : `<button class="btn primary small" data-prompt-id="${p.id}" type="button">Viết câu chuyện này</button>`
        }
      </div>
    `;
    promptsGrid.appendChild(card);
  });
}

// ==================== BOOK VIEW ====================
function renderBook() {
  const { meta, memories } = getActiveData();
  const chapters = sortChronologically(memories, "asc");
  const totalPages = chapters.length + 1; // Page 0 = Cover

  if (currentBookPage >= totalPages) currentBookPage = totalPages - 1;
  if (currentBookPage < 0) currentBookPage = 0;

  btnBookSettings.classList.toggle("hidden", isSharedMode);

  // Table of Contents
  tocList.innerHTML = "";
  const coverLi = document.createElement("li");
  coverLi.innerHTML = `<span>✦ Trang bìa cuốn sách</span>`;
  if (currentBookPage === 0) coverLi.classList.add("active");
  coverLi.addEventListener("click", () => {
    currentBookPage = 0;
    renderBook();
  });
  tocList.appendChild(coverLi);

  chapters.forEach((ch, idx) => {
    const pageIdx = idx + 1;
    const li = document.createElement("li");
    li.innerHTML = `
      <span>${idx + 1}. ${escapeHtml(ch.title)}</span>
      <span class="toc-year">${ch.year}</span>
    `;
    if (pageIdx === currentBookPage) li.classList.add("active");
    li.addEventListener("click", () => {
      currentBookPage = pageIdx;
      renderBook();
    });
    tocList.appendChild(li);
  });

  // Progress bar
  const progressPct = totalPages > 1 ? Math.round((currentBookPage / (totalPages - 1)) * 100) : 100;
  bookProgressFill.style.width = `${progressPct}%`;
  bookContent.style.fontSize = `${bookFontSize}px`;

  if (currentBookPage === 0) {
    // Render Cover Page
    const span = getYearSpan(chapters);
    pageIndicator.textContent = `Trang bìa • ${chapters.length} chương`;
    bookContent.innerHTML = `
      <div class="book-cover">
        <div class="cover-ornament">✦ ❖ ✦</div>
        <h2 class="cover-title">${escapeHtml(meta.title || DEFAULT_META.title)}</h2>
        ${meta.subtitle ? `<p class="cover-subtitle">${escapeHtml(meta.subtitle)}</p>` : ""}
        ${span ? `<div class="cover-span">${escapeHtml(span)}</div>` : ""}
        ${meta.dedication ? `<p class="cover-dedication">“${escapeHtml(meta.dedication)}”</p>` : ""}
        ${meta.author ? `<div class="cover-author">${escapeHtml(meta.author)}</div>` : ""}
        ${meta.birthDate || meta.birthPlace ? `<p class="cover-subtitle">${meta.birthDate ? `Sinh ngày ${escapeHtml(meta.birthDate)}` : ""}${meta.birthDate && meta.birthPlace ? " • " : ""}${meta.birthPlace ? escapeHtml(meta.birthPlace) : ""}</p>` : ""}
        ${
          chapters.length > 0
            ? `<button id="btnStartReading" class="btn primary" type="button">Mở trang đầu tiên →</button>`
            : `<p class="field-hint">Chưa có chương nào. Hãy thêm mảnh ký ức đầu tiên!</p>`
        }
      </div>
    `;
    const btnStart = document.getElementById("btnStartReading");
    if (btnStart) {
      btnStart.addEventListener("click", () => {
        currentBookPage = 1;
        renderBook();
      });
    }
  } else {
    // Render Chapter Page
    const ch = chapters[currentBookPage - 1];
    pageIndicator.textContent = `Chương ${currentBookPage} / ${chapters.length}`;

    const paragraphs = ch.body
      .split(/\n\s*\n/)
      .map((p) => p.trim())
      .filter(Boolean)
      .map((p) => `<p>${escapeHtml(p).replaceAll("\n", "<br />")}</p>`)
      .join("");

    bookContent.innerHTML = `
      <header class="chapter-header">
        <div class="chapter-number">Chương ${currentBookPage}</div>
        <h2>${escapeHtml(ch.title)}</h2>
        <div class="chapter-meta">
          <span>${escapeHtml(ch.stage)}</span>
          <span>•</span>
          <span>${escapeHtml(formatDateLabel(ch))}</span>
          ${ch.mood ? `<span>•</span><span>${escapeHtml(ch.mood)}</span>` : ""}
        </div>
        <div class="chapter-divider"></div>
      </header>
      ${ch.quote ? `<blockquote>“${escapeHtml(ch.quote)}”</blockquote>` : ""}
      ${ch.photo ? `<figure class="book-photo"><img src="${ch.photo}" alt="${escapeHtml(ch.title)}" /></figure>` : ""}
      <div class="chapter-paragraphs">${paragraphs}</div>
    `;
  }

  btnPrevPage.disabled = currentBookPage === 0;
  btnNextPage.disabled = currentBookPage >= totalPages - 1;
}

// ==================== NAVIGATION ====================
function switchView(view) {
  currentView = view;
  timelineView.classList.toggle("hidden", view !== "timeline");
  promptsView.classList.toggle("hidden", view !== "prompts");
  bookView.classList.toggle("hidden", view !== "book");

  btnTimelineMode.classList.toggle("active", view === "timeline");
  btnPromptsMode.classList.toggle("active", view === "prompts");
  btnBookMode.classList.toggle("active", view === "book");

  if (view === "timeline") renderTimeline();
  else if (view === "prompts") renderPromptsView();
  else if (view === "book") renderBook();
}

// ==================== MODALS ====================
function openMemoryModal({ memory = null, prompt = null } = {}) {
  memoryForm.reset();
  pendingPhotoDataUrl = "";
  updatePhotoPreview("");

  if (prompt) {
    modalPromptBanner.classList.remove("hidden");
    modalPromptText.textContent = prompt.question;
    inputPromptId.value = prompt.id;
  } else if (memory && memory.promptId) {
    const found = GUIDED_PROMPTS.find((p) => p.id === memory.promptId);
    if (found) {
      modalPromptBanner.classList.remove("hidden");
      modalPromptText.textContent = found.question;
    } else {
      modalPromptBanner.classList.add("hidden");
    }
    inputPromptId.value = memory.promptId;
  } else {
    modalPromptBanner.classList.add("hidden");
    inputPromptId.value = "";
  }

  if (memory) {
    modalTitle.textContent = "Chỉnh sửa mảnh ký ức";
    inputId.value = memory.id;
    inputTitle.value = memory.title;
    inputYear.value = memory.year;
    inputMonth.value = memory.month || "";
    inputStage.value = memory.stage;
    inputTimeNote.value = memory.timeNote || "";
    inputMood.value = memory.mood || "";
    inputQuote.value = memory.quote || "";
    inputBody.value = memory.body;
    pendingPhotoDataUrl = memory.photo || "";
    updatePhotoPreview(pendingPhotoDataUrl);
  } else {
    modalTitle.textContent = prompt ? "Trả lời câu hỏi gợi ý" : "Thêm mảnh ký ức mới";
    inputId.value = "";
    inputYear.value = new Date().getFullYear();
    if (prompt) {
      inputTitle.value = prompt.suggestedTitle || "";
      inputStage.value = prompt.stage;
    }
  }

  memoryModal.classList.remove("hidden");
  inputTitle.focus();
}

function closeMemoryModal() {
  memoryModal.classList.add("hidden");
}

function updatePhotoPreview(dataUrl) {
  if (dataUrl) {
    photoPreviewImg.src = dataUrl;
    photoPreviewWrap.classList.remove("hidden");
    btnRemovePhoto.classList.remove("hidden");
  } else {
    photoPreviewImg.src = "";
    photoPreviewWrap.classList.add("hidden");
    btnRemovePhoto.classList.add("hidden");
  }
}

function compressImageFile(file, maxWidth = 900, quality = 0.78) {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onerror = reject;
    reader.onload = () => {
      const img = new Image();
      img.onerror = reject;
      img.onload = () => {
        const scale = Math.min(1, maxWidth / img.width);
        const canvas = document.createElement("canvas");
        canvas.width = Math.round(img.width * scale);
        canvas.height = Math.round(img.height * scale);
        const ctx = canvas.getContext("2d");
        ctx.drawImage(img, 0, 0, canvas.width, canvas.height);
        resolve(canvas.toDataURL("image/jpeg", quality));
      };
      img.src = reader.result;
    };
    reader.readAsDataURL(file);
  });
}

function openBookInfoModal() {
  const { meta } = state;
  metaTitleInput.value = meta.title || "";
  metaAuthorInput.value = meta.author || "";
  metaSubtitleInput.value = meta.subtitle || "";
  metaDedicationInput.value = meta.dedication || "";
  metaThemeInput.value = meta.theme || "classic";
  document.getElementById("metaBirthDate").value = meta.birthDate || "";
  document.getElementById("metaBirthPlace").value = meta.birthPlace || "";
  bookInfoModal.classList.remove("hidden");
  metaTitleInput.focus();
}

function closeBookInfoModal() {
  bookInfoModal.classList.add("hidden");
}

// ==================== SHARE LINK (ENCODE / DECODE) ====================
function bytesToBase64Url(bytes) {
  let binary = "";
  const chunk = 0x8000;
  for (let i = 0; i < bytes.length; i += chunk) {
    binary += String.fromCharCode(...bytes.subarray(i, i + chunk));
  }
  return btoa(binary).replaceAll("+", "-").replaceAll("/", "_").replaceAll("=", "");
}

function base64UrlToBytes(str) {
  const pad = str.length % 4 === 0 ? "" : "=".repeat(4 - (str.length % 4));
  const base64 = str.replaceAll("-", "+").replaceAll("_", "/") + pad;
  const binary = atob(base64);
  const bytes = new Uint8Array(binary.length);
  for (let i = 0; i < binary.length; i++) bytes[i] = binary.charCodeAt(i);
  return bytes;
}

async function encodeSharePayload(payload) {
  const json = JSON.stringify(payload);
  const inputBytes = new TextEncoder().encode(json);

  if (typeof CompressionStream !== "undefined") {
    try {
      const cs = new CompressionStream("deflate-raw");
      const writer = cs.writable.getWriter();
      writer.write(inputBytes);
      writer.close();
      const compressed = new Uint8Array(await new Response(cs.readable).arrayBuffer());
      return "z:" + bytesToBase64Url(compressed);
    } catch {
      // fall through to uncompressed base64url
    }
  }
  return "b:" + bytesToBase64Url(inputBytes);
}

async function decodeSharePayload(encoded) {
  const isCompressed = encoded.startsWith("z:");
  const raw = encoded.startsWith("z:") || encoded.startsWith("b:") ? encoded.slice(2) : encoded;
  const bytes = base64UrlToBytes(raw);

  if (isCompressed && typeof DecompressionStream !== "undefined") {
    const ds = new DecompressionStream("deflate-raw");
    const writer = ds.writable.getWriter();
    writer.write(bytes);
    writer.close();
    const decompressed = await new Response(ds.readable).text();
    return JSON.parse(decompressed);
  }
  return JSON.parse(new TextDecoder().decode(bytes));
}

async function buildShareLink(includePhotos = false) {
  const cleanMemories = sortChronologically(state.memories, "asc").map((m) => ({
    title: m.title,
    year: m.year,
    month: m.month || 0,
    timeNote: m.timeNote || "",
    stage: m.stage,
    mood: m.mood || "",
    quote: m.quote || "",
    body: m.body,
    photo: includePhotos ? m.photo || "" : ""
  }));

  const payload = {
    v: 2,
    meta: state.meta,
    memories: cleanMemories
  };

  const token = await encodeSharePayload(payload);
  const baseUrl = window.location.href.split("#")[0];
  return `${baseUrl}#share=${token}`;
}

async function refreshShareLinkUI() {
  shareLinkInput.value = "Đang tạo đường dẫn chia sẻ...";
  const includePhotos = chkIncludePhotos.checked;
  const url = await buildShareLink(includePhotos);
  shareLinkInput.value = url;

  const isLocalFile = window.location.protocol === "file:";
  const photoCount = state.memories.filter((m) => m.photo).length;

  let hints = [`Độ dài link: ${url.length.toLocaleString("vi-VN")} ký tự.`];
  if (isLocalFile) {
    hints.push("Lưu ý: Bạn đang mở từ máy tính (file://). Để gửi link cho người khác mở trên điện thoại, hãy tải file sách .HTML bên dưới hoặc đưa app lên GitHub Pages / Netlify.");
  } else if (url.length > 15000 && includePhotos) {
    hints.push("Link khá dài do có ảnh. Nếu gửi qua tin nhắn bị cắt, hãy bỏ chọn ảnh hoặc dùng nút Tải sách .HTML.");
  } else if (!includePhotos && photoCount > 0) {
    hints.push(`Đang ẩn ${photoCount} ảnh để link gọn nhẹ.`);
  }
  shareLinkHint.textContent = hints.join(" ");
}

async function openShareModal() {
  shareModal.classList.remove("hidden");
  await refreshShareLinkUI();
}

function closeShareModal() {
  shareModal.classList.add("hidden");
}

// ==================== STANDALONE HTML BOOK EXPORT ====================
function downloadStandaloneHtmlBook() {
  const { meta, memories } = getActiveData();
  const chapters = sortChronologically(memories, "asc");
  const span = getYearSpan(chapters);

  const themeVars = {
    classic: { bg: "#f5efe4", paper: "#fffdf8", alt: "#faf4e8", ink: "#2b241d", muted: "#6f6356", accent: "#8c5628", border: "#e3d6c3" },
    sage: { bg: "#eef2ec", paper: "#fbfcf9", alt: "#f2f5ef", ink: "#212b24", muted: "#5a6a5e", accent: "#3f6a52", border: "#d2ddd4" },
    rose: { bg: "#f7eff0", paper: "#fffbfc", alt: "#fbf2f4", ink: "#302226", muted: "#765e64", accent: "#9c4f63", border: "#e7d3d8" },
    midnight: { bg: "#171513", paper: "#211e1b", alt: "#2a2622", ink: "#efe7db", muted: "#a6998a", accent: "#d4a36a", border: "#38322c" }
  }[meta.theme] || { bg: "#f5efe4", paper: "#fffdf8", alt: "#faf4e8", ink: "#2b241d", muted: "#6f6356", accent: "#8c5628", border: "#e3d6c3" };

  const tocHtml = chapters
    .map(
      (ch, i) =>
        `<li><a href="#ch-${i + 1}"><span>Chương ${i + 1}: ${escapeHtml(ch.title)}</span><span>${ch.year}</span></a></li>`
    )
    .join("");

  const chaptersHtml = chapters
    .map((ch, i) => {
      const paras = ch.body
        .split(/\n\s*\n/)
        .map((p) => p.trim())
        .filter(Boolean)
        .map((p) => `<p>${escapeHtml(p).replaceAll("\n", "<br />")}</p>`)
        .join("");

      return `
        <article class="chapter" id="ch-${i + 1}">
          <div class="ch-num">Chương ${i + 1}</div>
          <h2>${escapeHtml(ch.title)}</h2>
          <div class="ch-meta">${escapeHtml(ch.stage)} • ${escapeHtml(formatDateLabel(ch))}${ch.mood ? ` • ${escapeHtml(ch.mood)}` : ""}</div>
          <div class="divider"></div>
          ${ch.quote ? `<blockquote>“${escapeHtml(ch.quote)}”</blockquote>` : ""}
          ${ch.photo ? `<figure class="photo"><img src="${ch.photo}" alt="${escapeHtml(ch.title)}" /></figure>` : ""}
          <div class="prose">${paras}</div>
        </article>
      `;
    })
    .join("");

  const html = `<!DOCTYPE html>
<html lang="vi">
<head>
<meta charset="UTF-8" />
<meta name="viewport" content="width=device-width, initial-scale=1.0" />
<title>${escapeHtml(meta.title || "Hồi Ký Cuộc Đời")}</title>
<style>
  :root { --bg:${themeVars.bg}; --paper:${themeVars.paper}; --alt:${themeVars.alt}; --ink:${themeVars.ink}; --muted:${themeVars.muted}; --accent:${themeVars.accent}; --border:${themeVars.border}; }
  * { box-sizing: border-box; }
  body { margin:0; background:var(--bg); color:var(--ink); font-family: Georgia, "Times New Roman", serif; line-height:1.9; font-size:18px; }
  .bar { position:sticky; top:0; background:var(--paper); border-bottom:1px solid var(--border); padding:10px 20px; display:flex; justify-content:space-between; align-items:center; font-family:system-ui,sans-serif; font-size:14px; z-index:10; }
  .bar button { border:1px solid var(--border); background:var(--alt); color:var(--ink); padding:6px 12px; border-radius:8px; cursor:pointer; font-weight:600; margin-left:6px; }
  .wrap { max-width:780px; margin:32px auto 80px; padding:0 18px; }
  .cover, .toc, .chapter { background:var(--paper); border:1px solid var(--border); border-radius:14px; padding:44px 42px; margin-bottom:28px; box-shadow:0 12px 30px rgba(0,0,0,0.08); }
  .cover { text-align:center; padding:64px 36px; }
  .cover h1 { font-size:38px; margin:12px 0; line-height:1.25; }
  .cover .sub { font-style:italic; color:var(--muted); margin:0 0 20px; }
  .cover .span { display:inline-block; padding:4px 16px; border-top:1px solid var(--border); border-bottom:1px solid var(--border); color:var(--accent); font-family:system-ui,sans-serif; font-size:13px; letter-spacing:0.12em; margin-bottom:24px; }
  .cover .ded { font-style:italic; color:var(--muted); max-width:500px; margin:0 auto 24px; }
  .cover .author { font-family:system-ui,sans-serif; font-size:14px; font-weight:700; letter-spacing:0.08em; text-transform:uppercase; }
  .toc h2 { margin-top:0; font-size:24px; }
  .toc ol { list-style:none; padding:0; margin:0; }
  .toc li a { display:flex; justify-content:space-between; gap:12px; padding:9px 10px; border-bottom:1px dashed var(--border); color:var(--ink); text-decoration:none; font-family:system-ui,sans-serif; font-size:15px; }
  .toc li a:hover { color:var(--accent); }
  .ch-num { text-align:center; font-family:system-ui,sans-serif; font-size:12px; font-weight:700; letter-spacing:0.15em; text-transform:uppercase; color:var(--accent); }
  .chapter h2 { text-align:center; font-size:30px; margin:6px 0 8px; line-height:1.3; }
  .ch-meta { text-align:center; font-family:system-ui,sans-serif; font-size:13px; color:var(--muted); }
  .divider { width:60px; height:1px; background:var(--accent); opacity:0.5; margin:18px auto 26px; }
  blockquote { margin:0 0 22px; padding:12px 18px; background:var(--alt); border-left:3px solid var(--accent); font-style:italic; color:var(--muted); }
  .photo { margin:0 0 24px; text-align:center; }
  .photo img { max-width:100%; max-height:420px; border-radius:10px; border:1px solid var(--border); }
  .prose p { margin:0 0 1.1em; text-align:justify; }
  .prose p:first-of-type::first-letter { float:left; font-size:3.2em; line-height:0.85; padding-right:10px; padding-top:6px; color:var(--accent); font-weight:700; }
  @media (max-width:640px) { .cover, .toc, .chapter { padding:26px 20px; } .cover h1 { font-size:28px; } }
  @media print { .bar { display:none; } .cover, .toc, .chapter { box-shadow:none; border:none; page-break-after:always; } }
</style>
</head>
<body>
  <div class="bar">
    <strong>📖 ${escapeHtml(meta.title || "Hồi Ký Cuộc Đời")}</strong>
    <div>
      <button onclick="document.body.style.fontSize=(Math.max(14,(parseInt(getComputedStyle(document.body).fontSize)||18)-2))+'px'">A-</button>
      <button onclick="document.body.style.fontSize=(Math.min(26,(parseInt(getComputedStyle(document.body).fontSize)||18)+2))+'px'">A+</button>
      <button onclick="window.print()">In / Lưu PDF</button>
    </div>
  </div>
  <main class="wrap">
    <section class="cover">
      <div style="color:var(--accent);letter-spacing:0.3em">✦ ❖ ✦</div>
      <h1>${escapeHtml(meta.title || DEFAULT_META.title)}</h1>
      ${meta.subtitle ? `<p class="sub">${escapeHtml(meta.subtitle)}</p>` : ""}
      ${span ? `<div class="span">${escapeHtml(span)}</div>` : ""}
      ${meta.dedication ? `<p class="ded">“${escapeHtml(meta.dedication)}”</p>` : ""}
      ${meta.author ? `<div class="author">${escapeHtml(meta.author)}</div>` : ""}
    </section>
    <section class="toc">
      <h2>Mục lục (${chapters.length} chương)</h2>
      <ol>${tocHtml}</ol>
    </section>
    ${chaptersHtml}
  </main>
</body>
</html>`;

  const slug = (meta.title || "hoi-ky-cuoc-doi")
    .toLowerCase()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "");

  triggerDownload(new Blob([html], { type: "text/html;charset=utf-8" }), `${slug || "hoi-ky-cuoc-doi"}.html`);
  showToast("Đã tải cuốn sách dạng file .HTML — bạn có thể gửi ngay cho gia đình!");
}

// ==================== PRINT / PDF ====================
function printFullBook() {
  const { meta, memories } = getActiveData();
  const chapters = sortChronologically(memories, "asc");
  const span = getYearSpan(chapters);

  const chaptersHtml = chapters
    .map((ch, idx) => {
      const paras = ch.body
        .split(/\n\s*\n/)
        .map((p) => p.trim())
        .filter(Boolean)
        .map((p) => `<p>${escapeHtml(p).replaceAll("\n", "<br />")}</p>`)
        .join("");
      return `
        <section class="print-chapter">
          <div style="font-family:sans-serif;font-size:10pt;text-transform:uppercase;letter-spacing:0.15em;color:#666;">Chương ${idx + 1}</div>
          <h2>${escapeHtml(ch.title)}</h2>
          <div class="print-meta">${escapeHtml(ch.stage)} • ${escapeHtml(formatDateLabel(ch))}${ch.mood ? ` • ${escapeHtml(ch.mood)}` : ""}</div>
          ${ch.quote ? `<blockquote>“${escapeHtml(ch.quote)}”</blockquote>` : ""}
          ${ch.photo ? `<img src="${ch.photo}" alt="${escapeHtml(ch.title)}" />` : ""}
          <div>${paras}</div>
        </section>
      `;
    })
    .join("");

  printBookArea.innerHTML = `
    <section class="print-cover">
      <div style="letter-spacing:0.3em;margin-bottom:16px;">✦ ❖ ✦</div>
      <h1>${escapeHtml(meta.title || DEFAULT_META.title)}</h1>
      ${meta.subtitle ? `<p class="print-sub">${escapeHtml(meta.subtitle)}</p>` : ""}
      ${span ? `<p style="letter-spacing:0.15em;font-family:sans-serif;">${escapeHtml(span)}</p>` : ""}
      ${meta.dedication ? `<p class="print-dedication">“${escapeHtml(meta.dedication)}”</p>` : ""}
      ${meta.author ? `<p style="margin-top:32px;font-family:sans-serif;font-weight:700;text-transform:uppercase;letter-spacing:0.1em;">${escapeHtml(meta.author)}</p>` : ""}
    </section>
    ${chaptersHtml}
  `;

  window.print();
}

// ==================== SHARED MODE ROUTING ====================
async function checkSharedHash() {
  const hash = window.location.hash || "";
  if (hash.startsWith("#share=")) {
    const token = hash.slice("#share=".length);
    try {
      const decoded = await decodeSharePayload(token);
      if (!decoded || !Array.isArray(decoded.memories)) throw new Error("Invalid shared payload");
      sharedPayload = {
        meta: { ...DEFAULT_META, ...(decoded.meta || {}) },
        memories: decoded.memories.map(normalizeMemory)
      };
      isSharedMode = true;
      sharedBanner.classList.remove("hidden");
      mainHeader.classList.add("hidden");
      sharedBannerMsg.textContent = sharedPayload.meta.author
        ? `Bạn đang đọc cuốn hồi ký “${sharedPayload.meta.title}” của ${sharedPayload.meta.author}.`
        : `Bạn đang đọc cuốn hồi ký “${sharedPayload.meta.title}”.`;
      currentBookPage = 0;
      renderHeader();
      switchView("book");
      return;
    } catch {
      showToast("Đường dẫn chia sẻ không hợp lệ hoặc đã bị cắt ngắn.");
    }
  }

  isSharedMode = false;
  sharedPayload = null;
  sharedBanner.classList.add("hidden");
  mainHeader.classList.remove("hidden");
  renderHeader();
  switchView(currentView);
}

// ==================== UTILITIES ====================
function escapeHtml(str) {
  return String(str ?? "")
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;");
}

function triggerDownload(blob, filename) {
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = filename;
  a.click();
  URL.revokeObjectURL(url);
}

function showToast(msg) {
  toastEl.textContent = msg;
  toastEl.classList.remove("hidden");
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => toastEl.classList.add("hidden"), 3200);
}

// ==================== EVENT LISTENERS ====================
btnTimelineMode.addEventListener("click", () => switchView("timeline"));
btnPromptsMode.addEventListener("click", () => switchView("prompts"));
btnBookMode.addEventListener("click", () => switchView("book"));

document.getElementById("btnAddMemory").addEventListener("click", () => openMemoryModal());
document.getElementById("btnEmptyAdd").addEventListener("click", () => openMemoryModal());
document.getElementById("btnEmptyPrompts").addEventListener("click", () => switchView("prompts"));
document.getElementById("btnCloseModal").addEventListener("click", closeMemoryModal);
document.getElementById("btnCancelModal").addEventListener("click", closeMemoryModal);

document.getElementById("btnEditBookInfo").addEventListener("click", openBookInfoModal);
btnBookSettings.addEventListener("click", openBookInfoModal);
document.getElementById("btnCloseBookInfo").addEventListener("click", closeBookInfoModal);
document.getElementById("btnCancelBookInfo").addEventListener("click", closeBookInfoModal);

document.getElementById("btnOpenShare").addEventListener("click", openShareModal);
document.getElementById("btnCloseShare").addEventListener("click", closeShareModal);

// Daily Prompt Banner
document.getElementById("btnShufflePrompt").addEventListener("click", () => {
  dailyPromptIndex = (dailyPromptIndex + 1) % GUIDED_PROMPTS.length;
  renderDailyPrompt();
});
document.getElementById("btnAnswerDailyPrompt").addEventListener("click", () => {
  const prompt = GUIDED_PROMPTS[dailyPromptIndex % GUIDED_PROMPTS.length];
  openMemoryModal({ prompt });
});

// Timeline filters & sort
stageFilters.addEventListener("click", (e) => {
  const btn = e.target.closest(".chip");
  if (!btn) return;
  stageFilters.querySelectorAll(".chip").forEach((c) => c.classList.remove("active"));
  btn.classList.add("active");
  currentStage = btn.dataset.stage;
  renderTimeline();
});

btnToggleSort.addEventListener("click", () => {
  sortOrder = sortOrder === "asc" ? "desc" : "asc";
  btnToggleSort.textContent = sortOrder === "asc" ? "⇅ Cũ → Mới" : "⇅ Mới → Cũ";
  renderTimeline();
});

searchInput.addEventListener("input", (e) => {
  searchQuery = e.target.value;
  renderTimeline();
});

memoryList.addEventListener("click", (e) => {
  const btn = e.target.closest("button[data-action]");
  if (!btn) return;
  const { action, id } = btn.dataset;
  const idx = state.memories.findIndex((m) => m.id === id);
  if (idx === -1) return;

  if (action === "edit") {
    openMemoryModal({ memory: state.memories[idx] });
  } else if (action === "read") {
    const sorted = sortChronologically(state.memories, "asc");
    const chapterIdx = sorted.findIndex((m) => m.id === id);
    currentBookPage = chapterIdx !== -1 ? chapterIdx + 1 : 0;
    switchView("book");
  } else if (action === "delete") {
    if (confirm("Bạn có chắc muốn xóa mảnh ký ức này?")) {
      state.memories.splice(idx, 1);
      saveState();
      renderTimeline();
      showToast("Đã xóa mảnh ký ức.");
    }
  }
});

// Prompts View events
promptStageFilters.addEventListener("click", (e) => {
  const btn = e.target.closest(".chip");
  if (!btn) return;
  promptStageFilters.querySelectorAll(".chip").forEach((c) => c.classList.remove("active"));
  btn.classList.add("active");
  currentPromptStage = btn.dataset.stage;
  renderPromptsView();
});

promptsGrid.addEventListener("click", (e) => {
  const answerBtn = e.target.closest("button[data-prompt-id]");
  if (answerBtn) {
    const prompt = GUIDED_PROMPTS.find((p) => p.id === answerBtn.dataset.promptId);
    if (prompt) openMemoryModal({ prompt });
    return;
  }
  const editBtn = e.target.closest("button[data-prompt-edit]");
  if (editBtn) {
    const mem = state.memories.find((m) => m.id === editBtn.dataset.promptEdit);
    if (mem) openMemoryModal({ memory: mem });
  }
});

// Memory Form submit & photo upload
memoryPhotoInput.addEventListener("change", async (e) => {
  const file = e.target.files?.[0];
  if (!file) return;
  try {
    pendingPhotoDataUrl = await compressImageFile(file);
    updatePhotoPreview(pendingPhotoDataUrl);
  } catch {
    showToast("Không thể đọc ảnh này. Vui lòng chọn file ảnh khác.");
  }
  e.target.value = "";
});

btnRemovePhoto.addEventListener("click", () => {
  pendingPhotoDataUrl = "";
  updatePhotoPreview("");
});

memoryForm.addEventListener("submit", (e) => {
  e.preventDefault();
  const isEdit = Boolean(inputId.value);
  const existing = isEdit ? state.memories.find((m) => m.id === inputId.value) : null;

  const item = normalizeMemory({
    id: inputId.value || `m_${Date.now()}`,
    title: inputTitle.value.trim(),
    year: parseInt(inputYear.value, 10),
    month: inputMonth.value ? parseInt(inputMonth.value, 10) : 0,
    timeNote: inputTimeNote.value.trim(),
    stage: inputStage.value,
    mood: inputMood.value,
    quote: inputQuote.value.trim(),
    body: inputBody.value.trim(),
    photo: pendingPhotoDataUrl,
    promptId: inputPromptId.value || "",
    createdAt: existing ? existing.createdAt : Date.now()
  });

  if (isEdit) {
    const idx = state.memories.findIndex((m) => m.id === item.id);
    if (idx !== -1) state.memories[idx] = item;
    showToast("Đã cập nhật mảnh ký ức!");
  } else {
    state.memories.push(item);
    showToast("Đã lưu ký ức và tự động sắp xếp theo năm tháng!");
  }

  saveState();
  closeMemoryModal();
  if (currentView === "timeline") renderTimeline();
  else if (currentView === "prompts") renderPromptsView();
  else if (currentView === "book") renderBook();
});

// Book Info Form
bookInfoForm.addEventListener("submit", (e) => {
  e.preventDefault();
  state.meta = {
    title: metaTitleInput.value.trim() || DEFAULT_META.title,
    author: metaAuthorInput.value.trim(),
    subtitle: metaSubtitleInput.value.trim(),
    dedication: metaDedicationInput.value.trim(),
    birthDate: document.getElementById("metaBirthDate").value.trim(),
    birthPlace: document.getElementById("metaBirthPlace").value.trim(),
    theme: metaThemeInput.value
  };
  saveState();
  renderHeader();
  if (currentView === "book") renderBook();
  closeBookInfoModal();
  showToast("Đã cập nhật thông tin & bìa cuốn sách!");
});

// Book Controls
btnPrevPage.addEventListener("click", () => {
  if (currentBookPage > 0) {
    currentBookPage--;
    renderBook();
  }
});

btnNextPage.addEventListener("click", () => {
  const total = getActiveData().memories.length + 1;
  if (currentBookPage < total - 1) {
    currentBookPage++;
    renderBook();
  }
});

btnFontDec.addEventListener("click", () => {
  bookFontSize = Math.max(14, bookFontSize - 2);
  renderBook();
});

btnFontInc.addEventListener("click", () => {
  bookFontSize = Math.min(26, bookFontSize + 2);
  renderBook();
});

document.querySelectorAll(".theme-dot").forEach((dot) => {
  dot.addEventListener("click", () => {
    const theme = dot.dataset.theme;
    applyTheme(theme);
    if (!isSharedMode) {
      state.meta.theme = theme;
      saveState();
    }
  });
});

document.getElementById("btnPrintBook").addEventListener("click", printFullBook);
document.getElementById("btnPrintFromShare").addEventListener("click", () => {
  closeShareModal();
  printFullBook();
});
document.getElementById("btnPrintShared").addEventListener("click", printFullBook);

// Share Modal Actions
chkIncludePhotos.addEventListener("change", refreshShareLinkUI);

document.getElementById("btnCopyShareLink").addEventListener("click", async () => {
  try {
    await navigator.clipboard.writeText(shareLinkInput.value);
    showToast("Đã sao chép đường dẫn chia sẻ!");
  } catch {
    shareLinkInput.select();
    document.execCommand("copy");
    showToast("Đã sao chép đường dẫn chia sẻ!");
  }
});

document.getElementById("btnPreviewShareLink").addEventListener("click", () => {
  if (shareLinkInput.value) {
    window.open(shareLinkInput.value, "_blank");
  }
});

document.getElementById("btnDownloadHtmlBook").addEventListener("click", downloadStandaloneHtmlBook);

// Export / Import JSON
document.getElementById("btnExport").addEventListener("click", () => {
  const blob = new Blob([JSON.stringify(state, null, 2)], { type: "application/json" });
  triggerDownload(blob, "hoi-ky-cuoc-doi.json");
  showToast("Đã xuất file sao lưu JSON!");
});

document.getElementById("inputImport").addEventListener("change", (e) => {
  const file = e.target.files?.[0];
  if (!file) return;
  const reader = new FileReader();
  reader.onload = () => {
    try {
      const data = JSON.parse(reader.result);
      if (Array.isArray(data)) {
        state.memories = data.map(normalizeMemory);
      } else if (data && Array.isArray(data.memories)) {
        state = {
          meta: { ...DEFAULT_META, ...(data.meta || {}) },
          memories: data.memories.map(normalizeMemory)
        };
      } else {
        throw new Error("Invalid format");
      }
      saveState();
      renderHeader();
      switchView(currentView);
      closeShareModal();
      showToast("Đã nhập dữ liệu hồi ký thành công!");
    } catch {
      showToast("File không đúng định dạng JSON của ứng dụng.");
    }
  };
  reader.readAsText(file);
  e.target.value = "";
});

// Shared Mode Banner Actions
document.getElementById("btnCloneShared").addEventListener("click", () => {
  if (!sharedPayload) return;
  if (confirm("Lưu bản sao cuốn hồi ký này về máy của bạn? (Sẽ thay thế dữ liệu hiện tại trên trình duyệt này)")) {
    state = {
      meta: { ...sharedPayload.meta },
      memories: sharedPayload.memories.map(normalizeMemory)
    };
    isSharedMode = false;
    sharedPayload = null;
    saveState();
    history.replaceState(null, "", window.location.pathname + window.location.search);
    checkSharedHash();
    showToast("Đã lưu bản sao cuốn hồi ký về máy của bạn!");
  }
});

document.getElementById("btnCreateOwn").addEventListener("click", () => {
  history.replaceState(null, "", window.location.pathname + window.location.search);
  checkSharedHash();
});

// Lưu ý: không đóng khung khi bấm ra ngoài hoặc nhấn Esc, để tránh mất nội dung đang nhập.
// Chỉ đóng bằng nút X (hoặc nút Hủy / Lưu).

// Keyboard shortcuts
document.addEventListener("keydown", (e) => {
  const tag = document.activeElement?.tagName;
  if (tag === "INPUT" || tag === "TEXTAREA" || tag === "SELECT") return;
  if (
    currentView === "book" &&
    memoryModal.classList.contains("hidden") &&
    bookInfoModal.classList.contains("hidden") &&
    shareModal.classList.contains("hidden")
  ) {
    if (e.key === "ArrowLeft" && !btnPrevPage.disabled) {
      currentBookPage--;
      renderBook();
    } else if (e.key === "ArrowRight" && !btnNextPage.disabled) {
      currentBookPage++;
      renderBook();
    }
  }
});

window.addEventListener("hashchange", checkSharedHash);

// ==================== VIẾT GIÚP TỪ TỪ KHÓA ====================
const AI_KEY_STORAGE = "life_story_gemini_key";

function buildAiPrompt() {
  const meta = state.meta;
  const monthTxt = inputMonth.value ? `tháng ${inputMonth.value}/` : "";
  const when = `${monthTxt}${inputYear.value}${inputTimeNote.value ? ` (${inputTimeNote.value})` : ""}`;
  const q = inputPromptId.value ? GUIDED_PROMPTS.find((p) => p.id === inputPromptId.value) : null;
  return `Bạn là biên tập viên hồi ký tiếng Việt. Hãy viết một đoạn hồi ký ngôi thứ nhất ("tôi") cho chương sách của ${meta.author || "người kể"}.
Giai đoạn đời: ${inputStage.value}. Thời điểm: ${when}.
Tiêu đề chương: ${inputTitle.value || "(chưa đặt)"}.
${q ? `Câu hỏi gợi ý: ${q.question}\n` : ""}${inputMood.value ? `Cảm xúc chủ đạo: ${inputMood.value}.\n` : ""}Giọng văn: ${inputTone.value}.
Từ khóa / ý chính người dùng cung cấp: ${inputKeywords.value}
${inputBody.value.trim() ? `Bản nháp hiện có (hãy biên tập lại cho hay hơn): ${inputBody.value.trim()}\n` : ""}
Yêu cầu: viết 2-4 đoạn (khoảng 150-250 từ), văn giàu hình ảnh và cảm xúc, tự nhiên như người kể chuyện. KHÔNG bịa tên riêng, địa danh, số liệu hay sự kiện cụ thể ngoài những gì người dùng cung cấp; chỉ được thêm mô tả cảm giác, không khí chung. Chỉ trả về nội dung đoạn văn, không tiêu đề, không giải thích.`;
}

async function generateWithGemini(promptText, key) {
  const model = localStorage.getItem("life_story_gemini_model") || "gemini-3.8-flash";
  const url = `https://generativelanguage.googleapis.com/v1beta/models/${encodeURIComponent(model)}:generateContent`;
  const maxAttempts = 4;
  let lastError;
  for (let attempt = 1; attempt <= maxAttempts; attempt++) {
    const status = document.getElementById("aiStatus");
    if (attempt > 1) status.textContent = `AI đang quá tải, thử lại lần ${attempt}/${maxAttempts}...`;
    const res = await fetch(url, {
      method: "POST",
      headers: { "Content-Type": "application/json", "x-goog-api-key": key },
      body: JSON.stringify({ contents: [{ parts: [{ text: promptText }] }], generationConfig: { temperature: 0.9 } })
    });
    if (res.ok) {
      const data = await res.json();
      const text = data?.candidates?.[0]?.content?.parts?.map((p) => p.text).join("").trim();
      if (!text) throw new Error("AI trả về nội dung rỗng");
      return text;
    }
    let detail = "";
    try {
      detail = (await res.json())?.error?.message || "";
    } catch {}
    lastError = new Error(`HTTP ${res.status} ${detail}`.trim());
    // Chỉ thử lại với lỗi tạm thời; hết hạn mức theo ngày thì thử lại cũng vô ích
    const dailyQuota = /per day|PerDay/i.test(detail);
    if (dailyQuota) throw new Error("Đã hết hạn mức miễn phí trong ngày của model này (" + res.status + ")");
    if (res.status !== 503 && res.status !== 429 && res.status !== 500) throw lastError;
    await new Promise((r) => setTimeout(r, 1500 * attempt));
  }
  throw lastError;
}

// Bản viết giúp offline (không cần mạng/khóa API) — đơn giản hơn AI
function localDraft(keywords, stage, year, tone) {
  const items = keywords.split(/[,;\n]+/).map((s) => s.trim()).filter(Boolean);
  const openers = {
    "Chào đời": "Cuộc đời tôi bắt đầu",
    "Thời thơ ấu": "Tuổi thơ tôi gắn liền với",
    "Mầm non": "Những ngày mầm non đưa tôi về với",
    "Tiểu học": "Thời tiểu học, tôi nhớ nhất",
    "Trung học cơ sở": "Những năm cấp hai, trong tôi còn đọng lại",
    "Trung học phổ thông": "Thời cấp ba, tôi vẫn nhớ",
    "Cao đẳng": "Những năm cao đẳng cho tôi thêm",
    "Đại học": "Thời đại học, tôi trải qua",
    "Đi làm": "Những ngày đầu đi làm, tôi gặp",
    "Có người yêu": "Chuyện tình của tôi bắt đầu từ",
    "Kết hôn": "Ngày chúng tôi nên duyên gắn liền với",
    "Có con": "Khi làm cha mẹ, tôi nhận ra",
    "Gặp quý nhân": "Bước ngoặt đến khi tôi gặp",
    "Kiếm được nhiều tiền": "Con đường đi đến sự khá giả của tôi có",
    "Hiện tại": "Hôm nay, nhìn lại, tôi thấy"
  };
  const links = ["Tôi còn nhớ", "Rồi đến", "Và không thể quên", "Cùng với đó là", "Sâu trong tâm trí còn vang lên"];
  if (!items.length) return "";
  const endings = {
    warm: [
      "Nhớ lại thôi mà lòng đã thấy ấm, như có ai vừa khẽ đặt tay lên vai mình.",
      "Chính những điều bình dị ấy đã nuôi lớn tôi bằng tình thương, theo cách mà đến giờ tôi mới hiểu.",
      "Tôi biết ơn vì đã có những ngày như thế, và biết ơn những người đã ở bên tôi lúc ấy."
    ],
    nostalgic: [
      "Thời gian trôi qua rất nhanh, chỉ còn lại trong tôi một khoảng lặng man mác mỗi khi nhớ về.",
      "Giá như có thể quay lại, dù chỉ một buổi chiều, tôi sẽ đứng thật lâu để nhìn cho kỹ.",
      "Càng đi xa, tôi càng nhận ra những ngày ấy đẹp hơn mình từng nghĩ."
    ],
    funny: [
      "Nghĩ lại mà vẫn thấy buồn cười, giờ có kể cho ai nghe chắc họ cũng cười theo.",
      "Hồi đó cứ tưởng chuyện lớn lắm, bây giờ nhớ lại chỉ muốn bật cười một mình.",
      "Nếu có ai hỏi tôi có hối hận không, chắc tôi chỉ cười và nói: cho tôi làm lại đúng như thế."
    ],
    formal: [
      "Tất cả đã trở thành hành trang quý giá, theo tôi suốt quãng đường về sau.",
      "Đó là một dấu mốc không thể thiếu, góp phần định hình con người tôi hôm nay.",
      "Tôi trân trọng quãng thời gian ấy như một phần nền tảng của cuộc đời mình."
    ]
  };
  const kind = /hài hước/.test(tone) ? "funny" : /trang trọng/.test(tone) ? "formal" : /hoài niệm/.test(tone) ? "nostalgic" : "warm";
  const pool = endings[kind];
  const end = pool[Math.floor(Math.random() * pool.length)];
  const p1 = `Năm ${year}, ${(openers[stage] || "Tôi nhớ").toLowerCase().replace(/^./, (c) => c.toUpperCase())} ${items[0]}.`;
  const rest = items.slice(1).map((it, i) => `${links[i % links.length]} ${it}.`);
  const mid = rest.length ? rest.join(" ") : "";
  return `${p1}${mid ? "\n\n" + mid : ""}\n\n${end}`;
}

async function handleAiWrite() {
  const status = document.getElementById("aiStatus");
  const btn = document.getElementById("btnAiWrite");
  if (!inputKeywords.value.trim() && !inputBody.value.trim()) {
    status.textContent = "Hãy ghi vài từ khóa hoặc ý chính trước nhé.";
    return;
  }
  const key = localStorage.getItem(AI_KEY_STORAGE);
  btn.disabled = true;
  try {
    if (key) {
      status.textContent = "Đang viết... (vài giây)";
      inputBody.value = await generateWithGemini(buildAiPrompt(), key);
      status.textContent = "Đã viết xong bằng AI. Bạn có thể sửa lại cho đúng ý, hoặc bấm viết lại.";
    } else {
      inputBody.value = localDraft(inputKeywords.value, inputStage.value, inputYear.value, inputTone.value);
      status.textContent = "Đã tạo bản nháp cơ bản (chưa có khóa AI). Bấm \"Cài đặt AI\" để câu chữ hay và giàu cảm xúc hơn.";
    }
  } catch (err) {
    inputBody.value = inputBody.value || localDraft(inputKeywords.value, inputStage.value, inputYear.value, inputTone.value);
    status.textContent = `Không gọi được AI: ${err.message}. Đã dùng bản nháp cơ bản.`;
  } finally {
    btn.disabled = false;
  }
}

function handleAiSettings() {
  const current = localStorage.getItem(AI_KEY_STORAGE) || "";
  const v = prompt(
    "Dán khóa Gemini API (lấy miễn phí tại aistudio.google.com/apikey).\nKhóa chỉ lưu trên trình duyệt của bạn. Để trống để xóa khóa và dùng chế độ cơ bản.",
    current
  );
  if (v === null) return;
  if (v.trim()) {
    localStorage.setItem(AI_KEY_STORAGE, v.trim());
    const curModel = localStorage.getItem("life_story_gemini_model") || "gemini-3.8-flash";
    const m = prompt("Tên model Gemini muốn dùng (mỗi model có hạn mức miễn phí riêng; để trống = giữ mặc định):", curModel);
    if (m !== null && m.trim()) localStorage.setItem("life_story_gemini_model", m.trim());
    showToast("Đã lưu khóa AI.");
  } else {
    localStorage.removeItem(AI_KEY_STORAGE);
    localStorage.removeItem("life_story_gemini_model");
    showToast("Đã xóa khóa AI.");
  }
}

const inputKeywords = document.getElementById("memoryKeywords");
const inputTone = document.getElementById("memoryTone");
document.getElementById("btnAiWrite").addEventListener("click", handleAiWrite);
document.getElementById("btnAiSettings").addEventListener("click", handleAiSettings);

// ==================== NHẬP 1 LÈO CẢ CÂU CHUYỆN ====================
const bulkModal = document.getElementById("bulkModal");
const bulkStoryInput = document.getElementById("bulkStoryInput");
const chkBulkUseAi = document.getElementById("chkBulkUseAi");
const btnParseBulk = document.getElementById("btnParseBulk");
const bulkStatus = document.getElementById("bulkStatus");
const bulkPreviewWrap = document.getElementById("bulkPreviewWrap");
const bulkPreviewCount = document.getElementById("bulkPreviewCount");
const bulkPreviewList = document.getElementById("bulkPreviewList");
const btnSaveBulk = document.getElementById("btnSaveBulk");

let parsedBulkChapters = [];

function detectStageFromText(text) {
  const t = text.toLowerCase();
  if (/sinh ra|chào đời|ra đời|ngày sinh|lọt lòng/.test(t)) return "Chào đời";
  if (/mầm non|mẫu giáo|nhà trẻ|dự thính/.test(t)) return "Mầm non";
  if (/tiểu học|cấp 1|cấp một|lớp [1-5]\b/.test(t)) return "Tiểu học";
  if (/trung học cơ sở|thcs|cấp 2|cấp hai|lớp [6-9]\b/.test(t)) return "Trung học cơ sở";
  if (/trung học phổ thông|thpt|cấp 3|cấp ba|lớp 1[0-2]\b|bế giảng|thi đại học/.test(t)) return "Trung học phổ thông";
  if (/cao đẳng/.test(t)) return "Cao đẳng";
  if (/đại học|sinh viên|giảng đường|ký túc xá/.test(t)) return "Đại học";
  if (/quý nhân|người dẫn dắt|giúp đỡ|ân nhân/.test(t)) return "Gặp quý nhân";
  if (/nhiều tiền|giàu|khá giả|mua nhà|mua xe|làm ăn|kinh doanh|thành công|tài chính/.test(t)) return "Kiếm được nhiều tiền";
  if (/có con|sinh con|con đầu lòng|làm cha|làm mẹ|đón con/.test(t)) return "Có con";
  if (/kết hôn|lấy vợ|lấy chồng|đám cưới|ngày cưới|vợ chồng/.test(t)) return "Kết hôn";
  if (/người yêu|yêu nhau|hẹn hò|tình yêu|bạn gái|bạn trai/.test(t)) return "Có người yêu";
  if (/đi làm|công ty|tháng lương|đồng lương|ra trường|sự nghiệp|công việc/.test(t)) return "Đi làm";
  if (/hiện tại|bây giờ|hôm nay|giờ đây/.test(t)) return "Hiện tại";
  if (/thơ ấu|tuổi thơ|nhà ngoại|nhà nội|còn nhỏ|ngày bé|hồi bé/.test(t)) return "Thời thơ ấu";
  return "Thời thơ ấu";
}

function makeShortTitle(text, stage, year) {
  const clean = text
    .replace(/^[\s\-•*]+/, "")
    .replace(/^(năm\s+)?(19|20|21)\d{2}(\s*[-–]\s*(19|20|21)\d{2})?\s*[:\-–.,]?\s*/i, "")
    .trim();
  if (!clean) return `${stage} (${year})`;
  const firstClause = clean.split(/[.!?\n]/)[0].trim();
  const words = firstClause.split(/\s+/);
  if (words.length <= 8) return firstClause.charAt(0).toUpperCase() + firstClause.slice(1);
  return words.slice(0, 7).join(" ").replace(/[,;:\-–]+$/, "") + "...";
}

function parseBulkStoryLocal(rawText) {
  const lines = rawText
    .split(/\n+/)
    .map((l) => l.trim())
    .filter(Boolean);

  // Gom các dòng thuộc cùng 1 mốc nếu dòng sau không có năm mới và đoạn gốc có dòng trống
  const chunks = [];
  const hasBlankLines = /\n\s*\n/.test(rawText);
  if (hasBlankLines && lines.filter((l) => /\b(19|20|21)\d{2}\b/.test(l)).length < lines.length / 2) {
    rawText
      .split(/\n\s*\n+/)
      .map((b) => b.trim())
      .filter(Boolean)
      .forEach((b) => chunks.push(b));
  } else {
    lines.forEach((l) => chunks.push(l));
  }

  let lastYear = new Date().getFullYear();
  return chunks.map((chunk, idx) => {
    const rangeMatch = chunk.match(/\b((?:19|20|21)\d{2})\s*[-–]\s*((?:19|20|21)\d{2})\b/);
    const yearMatch = chunk.match(/\b((?:19|20|21)\d{2})\b/);
    const monthMatch =
      chunk.match(/tháng\s*(1[0-2]|0?[1-9])\b/i) ||
      chunk.match(/\b(1[0-2]|0?[1-9])\s*\/\s*(?:19|20|21)\d{2}\b/);

    const year = yearMatch ? parseInt(yearMatch[1], 10) : lastYear;
    lastYear = year;
    const month = monthMatch ? parseInt(monthMatch[1], 10) : 0;
    const timeNote = rangeMatch ? `${rangeMatch[1]} - ${rangeMatch[2]}` : "";
    const stage = detectStageFromText(chunk);
    const title = makeShortTitle(chunk, stage, year);

    return normalizeMemory({
      id: `m_bulk_${Date.now()}_${idx}`,
      title,
      year,
      month,
      timeNote,
      stage,
      mood: "",
      quote: "",
      body: chunk,
      photo: "",
      createdAt: Date.now() + idx
    });
  });
}

async function parseBulkStoryWithAI(rawText, key) {
  const prompt = `Bạn là biên tập viên hồi ký tiếng Việt. Người dùng nhập 1 lèo toàn bộ câu chuyện cuộc đời sau đây:
"""
${rawText}
"""
Hãy tách câu chuyện thành các chương theo trình tự thời gian và viết lại mỗi chương thành 1-3 đoạn văn ngôi thứ nhất ("tôi") giàu cảm xúc, tự nhiên, KHÔNG bịa thêm tên riêng/sự kiện không có trong bản gốc.
Chỉ trả về duy nhất một mảng JSON hợp lệ (không markdown, không giải thích), mỗi phần tử có dạng:
{"title":"Tiêu đề ngắn","year":1992,"month":0,"timeNote":"","stage":"một trong các giá trị: ${STAGES.join(", ")}","quote":"1 câu đọng lại ngắn hoặc rỗng","body":"Nội dung chương"}`;

  const raw = await generateWithGemini(prompt, key);
  const jsonText = raw.replace(/^```json\s*/i, "").replace(/^```\s*/i, "").replace(/```$/i, "").trim();
  const arr = JSON.parse(jsonText);
  if (!Array.isArray(arr) || !arr.length) throw new Error("AI không trả về danh sách chương hợp lệ");
  return arr.map((item, idx) =>
    normalizeMemory({
      ...item,
      id: `m_bulk_${Date.now()}_${idx}`,
      createdAt: Date.now() + idx
    })
  );
}

function renderBulkPreview() {
  if (!parsedBulkChapters.length) {
    bulkPreviewWrap.classList.add("hidden");
    btnSaveBulk.classList.add("hidden");
    return;
  }
  const sorted = sortChronologically(parsedBulkChapters, "asc");
  bulkPreviewWrap.classList.remove("hidden");
  btnSaveBulk.classList.remove("hidden");
  bulkPreviewCount.textContent = `Đã tách được ${sorted.length} chương (tự sắp xếp theo năm tháng)`;

  bulkPreviewList.innerHTML = sorted
    .map(
      (ch) => `
      <div class="bulk-preview-item">
        <div>
          <div class="memory-meta" style="margin-bottom:2px;">
            <span class="badge">${escapeHtml(ch.stage)}</span>
            <span>${escapeHtml(formatDateLabel(ch))}</span>
          </div>
          <h4>${escapeHtml(ch.title)}</h4>
          <p>${escapeHtml(ch.body)}</p>
        </div>
        <button class="icon-btn" data-remove-bulk="${ch.id}" type="button" title="Bỏ chương này">✕</button>
      </div>
    `
    )
    .join("");
}

function openBulkModal() {
  parsedBulkChapters = [];
  bulkStatus.textContent = "";
  bulkPreviewWrap.classList.add("hidden");
  btnSaveBulk.classList.add("hidden");
  chkBulkUseAi.checked = Boolean(localStorage.getItem(AI_KEY_STORAGE));
  bulkModal.classList.remove("hidden");
  bulkStoryInput.focus();
}

function closeBulkModal() {
  bulkModal.classList.add("hidden");
}

document.getElementById("btnBulkImport").addEventListener("click", openBulkModal);
document.getElementById("btnCloseBulk").addEventListener("click", closeBulkModal);
document.getElementById("btnCancelBulk").addEventListener("click", closeBulkModal);

btnParseBulk.addEventListener("click", async () => {
  const text = bulkStoryInput.value.trim();
  if (!text) {
    bulkStatus.textContent = "Hãy nhập hoặc dán câu chuyện của bạn trước nhé.";
    return;
  }

  btnParseBulk.disabled = true;
  const key = localStorage.getItem(AI_KEY_STORAGE);

  try {
    if (chkBulkUseAi.checked && key) {
      bulkStatus.textContent = "AI đang đọc và tách thành từng chương sách...";
      parsedBulkChapters = await parseBulkStoryWithAI(text, key);
      bulkStatus.textContent = "Đã tách và biên tập xong bằng AI! Bạn kiểm tra lại bên dưới rồi bấm Lưu.";
    } else {
      parsedBulkChapters = parseBulkStoryLocal(text);
      bulkStatus.textContent = chkBulkUseAi.checked
        ? "Chưa có khóa AI nên app đã tách nhanh trực tiếp trên máy."
        : "Đã tách nhanh theo mốc năm tháng! Bạn kiểm tra lại bên dưới rồi bấm Lưu.";
    }
  } catch (err) {
    parsedBulkChapters = parseBulkStoryLocal(text);
    bulkStatus.textContent = `Không gọi được AI (${err.message}). App đã tự tách trực tiếp trên máy cho bạn.`;
  } finally {
    btnParseBulk.disabled = false;
    renderBulkPreview();
  }
});

bulkPreviewList.addEventListener("click", (e) => {
  const btn = e.target.closest("button[data-remove-bulk]");
  if (!btn) return;
  const id = btn.dataset.removeBulk;
  parsedBulkChapters = parsedBulkChapters.filter((c) => c.id !== id);
  renderBulkPreview();
});

btnSaveBulk.addEventListener("click", () => {
  if (!parsedBulkChapters.length) return;
  state.memories.push(...parsedBulkChapters);
  saveState();
  const count = parsedBulkChapters.length;
  closeBulkModal();
  bulkStoryInput.value = "";
  renderHeader();
  switchView("timeline");
  showToast(`Đã lưu ${count} chương mới và tự sắp xếp theo năm tháng!`);
});

// ==================== INIT ====================
function renderStageControls() {
  const chips = (extra) =>
    `<button class="chip active" data-stage="all" type="button">${extra}</button>` +
    STAGES.map((s) => `<button class="chip" data-stage="${s}" type="button">${s}</button>`).join("");
  stageFilters.innerHTML = chips("Tất cả");
  promptStageFilters.innerHTML = chips("Tất cả chủ đề");
  inputStage.innerHTML = STAGES.map((s) => `<option value="${s}">${s}</option>`).join("");
}
renderStageControls();
checkSharedHash();
