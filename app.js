// Theme handling
function getInitialTheme() {
  return "dark";
}

function applyTheme(theme) {
  document.body.dataset.theme = theme;
}

function initThemeToggle() {
  const theme = getInitialTheme();
  applyTheme(theme);

  const toggles = document.querySelectorAll(".theme-toggle");
  toggles.forEach((btn) => {
    btn.addEventListener("click", () => {
      const current = document.body.dataset.theme === "dark" ? "dark" : "light";
      const next = current === "dark" ? "light" : "dark";
      applyTheme(next);
    });
  });
}

function initHeaderScroll() {
  const header = document.querySelector(".site-header");
  if (!header) return;

  function update() {
    if (window.scrollY > 8) {
      header.classList.add("is-scrolled");
    } else {
      header.classList.remove("is-scrolled");
    }
  }

  window.addEventListener("scroll", update, { passive: true });
  update();
}

function initScrollAnimations() {
  const elements = document.querySelectorAll("[data-animate]");
  if (!elements.length || !("IntersectionObserver" in window)) return;

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          observer.unobserve(entry.target);
        }
      });
    },
    {
      rootMargin: "0px 0px -10% 0px",
      threshold: 0.1,
    }
  );

  elements.forEach((el) => observer.observe(el));
}

// Sample data for Q&A
const SAMPLE_DOCS = [
  {
    id: "sample-nda-v1",
    name: "Sample NDA v1",
    tag: "Contract",
    kind: "sample",
    content: [
      "1. Parties and Purpose. This Mutual Non-Disclosure Agreement (this \"Agreement\") is entered into between Company and Recipient to facilitate discussions regarding a potential business relationship. The parties anticipate sharing certain confidential and proprietary information solely for evaluation purposes.",
      "2. Definition of Confidential Information. \"Confidential Information\" means all non-public information disclosed by either party, whether orally or in writing, that is designated as confidential or that a reasonable person would understand to be confidential given the nature of the information and the circumstances of disclosure.",
      "3. Term and Survival. The term of this Agreement is two (2) years from the Effective Date. The confidentiality obligations hereunder apply to Confidential Information disclosed during the term and will survive for a period of two (2) years following expiration or termination of this Agreement.",
      "4. Use and Protection of Confidential Information. Recipient shall use Confidential Information solely for the Purpose and shall not disclose it to any third party except as expressly permitted in this Agreement. Recipient shall protect Confidential Information using at least the same degree of care it uses to protect its own confidential information, and in no event less than a commercially reasonable degree of care.",
      "5. Exceptions. Confidential Information does not include information that (a) is or becomes publicly available through no fault of Recipient; (b) was known to Recipient prior to disclosure; (c) is received from a third party without breach of any obligation; or (d) is independently developed by Recipient without use of Confidential Information.",
      "6. Termination. Either party may terminate this Agreement upon thirty (30) days’ prior written notice. Sections relating to confidentiality, use restrictions, and survival will remain in effect after termination.",
      "7. Governing Law. This Agreement will be governed by and construed in accordance with the laws of the applicable jurisdiction, without regard to its conflict of laws principles.",
      "8. No License. Nothing in this Agreement grants Recipient any rights, by license or otherwise, under any patent, trademark, copyright, or other intellectual property right of Company.",
    ],
  },
];

const QA_SUGGESTIONS = [
  "What is the term of this agreement?",
  "What are the termination rights?",
  "How long do confidentiality obligations survive?",
];

function buildAnswer(question, activeDocId) {
  const normalized = question.toLowerCase();
  const isNda = activeDocId === "sample-nda-v1";

  if (isNda) {
    if (normalized.includes("term") || normalized.includes("duration")) {
      return {
        html:
          "<p>The Agreement has an initial term of <strong>two (2) years</strong> from the Effective Date.</p>" +
          "<p>Confidentiality obligations continue for an additional <strong>two (2) years after expiration or termination</strong>, so the practical protection period is up to four years.</p>" +
          "<ul><li>The commercial relationship may end after the term.</li><li>Confidentiality commitments survive to protect sensitive information.</li></ul>",
        citations: [
          {
            docId: "sample-nda-v1",
            paragraphIndex: 2,
            label: "Sample NDA v1 §3 – Term and Survival",
          },
        ],
      };
    }

    if (normalized.includes("terminat")) {
      return {
        html:
          "<p>Either party may terminate the Agreement by providing <strong>thirty (30) days’ prior written notice</strong>.</p>" +
          "<p>Certain provisions, including confidentiality and use restrictions, <strong>expressly survive termination</strong>, which means obligations continue even after the NDA ends.</p>",
        citations: [
          {
            docId: "sample-nda-v1",
            paragraphIndex: 5,
            label: "Sample NDA v1 §6 – Termination",
          },
          {
            docId: "sample-nda-v1",
            paragraphIndex: 2,
            label: "Sample NDA v1 §3 – Term and Survival",
          },
        ],
      };
    }

    if (normalized.includes("confidential") || normalized.includes("use")) {
      return {
        html:
          "<p>Confidential Information may only be used for the defined <strong>Purpose</strong> and must be protected with at least a <strong>commercially reasonable degree of care</strong>.</p>" +
          "<p>Disclosure is restricted to third parties except as expressly permitted, which limits onward sharing of sensitive information.</p>",
        citations: [
          {
            docId: "sample-nda-v1",
            paragraphIndex: 3,
            label: "Sample NDA v1 §4 – Use and Protection",
          },
        ],
      };
    }
  }

  return {
    html:
      "<p>In this demo, answers are generated from a small set of pre‑defined examples.</p>" +
      "<p>For this question, imagine Legata returning a structured, citation‑backed analysis based strictly on the clauses in your document.</p>",
    citations: [],
  };
}

// Q&A module
function initQAModule() {
  const moduleEl = document.querySelector('[data-module="qa"]');
  if (!moduleEl) return;

  const docListEl = moduleEl.querySelector("#doc-list");
  const docPreviewEl = moduleEl.querySelector("#doc-preview");
  const docErrorEl = moduleEl.querySelector("#doc-error");
  const loadSampleBtn = moduleEl.querySelector("#load-sample-docs");
  const uploadInput = moduleEl.querySelector("#doc-upload-input");

  const qaConversationEl = moduleEl.querySelector("#qa-conversation");
  const qaEmptyBannerEl = moduleEl.querySelector("#qa-empty-banner");
  const qaSuggestionsEl = moduleEl.querySelector("#qa-suggestions");
  const qaInputEl = moduleEl.querySelector("#qa-input");
  const qaSendBtn = moduleEl.querySelector("#qa-send");
  const clearConversationBtn = moduleEl.querySelector("#clear-conversation");

  let documents = [];
  let activeDocId = null;
  let typingMessageEl = null;
  let showOnlySupportedNotice = false;

  function setDocError(message) {
    if (!docErrorEl) return;
    docErrorEl.textContent = message || "";
  }

  function setQADisabled(disabled) {
    qaInputEl.disabled = disabled;
    qaSendBtn.disabled = disabled;
    if (disabled) {
      qaEmptyBannerEl.style.display = "";
    } else {
      qaEmptyBannerEl.style.display = "none";
    }
  }

  function ensureReadyState() {
    const hasActive = !!activeDocId;
    setQADisabled(!hasActive);
  }

  function renderDocumentList() {
    if (!documents.length) {
      docListEl.innerHTML =
        '<div class="doc-list-empty">No documents yet. Upload a file or load sample documents.</div>';
      return;
    }

    docListEl.innerHTML = "";
    documents.forEach((doc) => {
      const item = document.createElement("button");
      item.type = "button";
      item.className = "doc-item";
      if (doc.id === activeDocId) {
        item.classList.add("doc-item-active");
      }

      const icon = document.createElement("div");
      icon.className = "doc-item-icon";
      icon.textContent = doc.kind === "upload" ? "U" : "D";

      const meta = document.createElement("div");
      meta.className = "doc-item-meta";

      const name = document.createElement("div");
      name.className = "doc-item-name";
      name.textContent = doc.name;

      const tag = document.createElement("div");
      tag.className = "doc-item-tag";
      tag.textContent = doc.tag || (doc.kind === "upload" ? "Uploaded" : "Sample");

      meta.appendChild(name);
      meta.appendChild(tag);

      const pill = document.createElement("div");
      pill.className = "doc-item-pill";
      pill.textContent = doc.kind === "upload" ? "Uploaded" : "Sample";

      item.appendChild(icon);
      item.appendChild(meta);
      item.appendChild(pill);

      item.addEventListener("click", () => {
        activeDocId = doc.id;
        renderDocumentList();
        renderDocumentPreview();
        ensureReadyState();
      });

      docListEl.appendChild(item);
    });
  }

  function renderDocumentPreview() {
    const doc = documents.find((d) => d.id === activeDocId);
    if (!doc) {
      docPreviewEl.innerHTML =
        '<div class="doc-preview-empty"><p class="empty-title">No document selected</p><p class="empty-body">Upload a legal document or load a sample NDA to see a preview and start asking questions.</p></div>';
      return;
    }

    const paragraphs = Array.isArray(doc.content) ? doc.content : String(doc.content).split(/\n\s*\n/);

    const frag = document.createDocumentFragment();
    paragraphs.forEach((para, index) => {
      const p = document.createElement("p");
      p.className = "doc-paragraph";
      p.dataset.docId = doc.id;
      p.dataset.paragraphIndex = String(index);
      p.textContent = para;
      frag.appendChild(p);
    });

    docPreviewEl.innerHTML = "";
    docPreviewEl.appendChild(frag);
  }

  function highlightCitation(docId, paragraphIndex) {
    const target = docPreviewEl.querySelector(
      `.doc-paragraph[data-doc-id="${docId}"][data-paragraph-index="${paragraphIndex}"]`
    );
    if (!target) return;

    docPreviewEl.querySelectorAll(".doc-paragraph-highlight").forEach((el) => {
      el.classList.remove("doc-paragraph-highlight");
    });

    target.classList.add("doc-paragraph-highlight");
    target.scrollIntoView({ behavior: "smooth", block: "center" });

    setTimeout(() => {
      target.classList.remove("doc-paragraph-highlight");
    }, 1600);
  }

  function appendUserMessage(text) {
    const wrapper = document.createElement("div");
    wrapper.className = "chat-message chat-message-user";

    const bubble = document.createElement("div");
    bubble.className = "chat-bubble";
    bubble.textContent = text;

    wrapper.appendChild(bubble);
    qaConversationEl.appendChild(wrapper);
    qaConversationEl.scrollTop = qaConversationEl.scrollHeight;
  }

  function appendAssistantMessage(answer) {
    const wrapper = document.createElement("div");
    wrapper.className = "chat-message chat-message-assistant";

    const bubble = document.createElement("div");
    bubble.className = "chat-bubble";
    bubble.innerHTML = answer.html;

    if (Array.isArray(answer.citations) && answer.citations.length) {
      const citationsEl = document.createElement("div");
      citationsEl.className = "chat-citations";

      answer.citations.forEach((citation, idx) => {
        const btn = document.createElement("button");
        btn.type = "button";
        btn.className = "citation-button";
        btn.textContent = citation.label || `Citation ${idx + 1}`;
        btn.addEventListener("click", () =>
          highlightCitation(citation.docId, citation.paragraphIndex)
        );
        citationsEl.appendChild(btn);
      });

      bubble.appendChild(citationsEl);
    }

    wrapper.appendChild(bubble);
    qaConversationEl.appendChild(wrapper);
    qaConversationEl.scrollTop = qaConversationEl.scrollHeight;
  }

  function showTypingIndicator() {
    if (typingMessageEl) return;
    const wrapper = document.createElement("div");
    wrapper.className = "chat-message chat-message-assistant";

    const bubble = document.createElement("div");
    bubble.className = "chat-bubble";
    const indicator = document.createElement("div");
    indicator.className = "typing-indicator";
    indicator.innerHTML =
      '<span class="typing-dot"></span><span class="typing-dot"></span><span class="typing-dot"></span>';

    bubble.appendChild(indicator);
    wrapper.appendChild(bubble);
    typingMessageEl = wrapper;
    qaConversationEl.appendChild(wrapper);
    qaConversationEl.scrollTop = qaConversationEl.scrollHeight;
  }

  function hideTypingIndicator() {
    if (!typingMessageEl) return;
    typingMessageEl.remove();
    typingMessageEl = null;
  }

  function clearConversation() {
    qaConversationEl.innerHTML = "";
  }

  function handleSend() {
    const text = qaInputEl.value.trim();
    if (!text) return;

    if (!activeDocId) {
      appendAssistantMessage({
        html:
          "<p>Please upload a document or load the sample NDA before asking questions.</p>",
        citations: [],
      });
      return;
    }

    qaInputEl.value = "";
    qaInputEl.style.height = "";
    appendUserMessage(text);
    showTypingIndicator();
    qaSendBtn.disabled = true;

    const answer = buildAnswer(text, activeDocId);
    window.setTimeout(() => {
      hideTypingIndicator();
      appendAssistantMessage(answer);
      qaSendBtn.disabled = false;
    }, 800 + Math.random() * 700);
  }

  function initSuggestions() {
    qaSuggestionsEl.innerHTML = "";
    QA_SUGGESTIONS.forEach((text) => {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "suggestion-chip";
      btn.textContent = text;
      btn.addEventListener("click", () => {
        if (!activeDocId) {
          appendAssistantMessage({
            html:
              "<p>Please upload a document or load the sample NDA before using suggestions.</p>",
            citations: [],
          });
          return;
        }
        qaInputEl.value = text;
        qaInputEl.dispatchEvent(new Event("input"));
        handleSend();
      });
      qaSuggestionsEl.appendChild(btn);
    });
  }

  function handleDocUpload(file) {
    const allowedExtensions = [".txt", ".md"];
    const name = file.name || "Document";
    const lower = name.toLowerCase();
    const ext = allowedExtensions.find((e) => lower.endsWith(e));

    if (!ext) {
      setDocError("This file type is not supported in the demo.");
      return;
    }

    const reader = new FileReader();
    reader.onload = () => {
      const content = String(reader.result || "");
      const id = `upload-${Date.now()}-${Math.random().toString(16).slice(2, 8)}`;
      documents.push({
        id,
        name,
        tag: "Uploaded",
        kind: "upload",
        content,
      });
      activeDocId = id;
      renderDocumentList();
      renderDocumentPreview();
      ensureReadyState();
      setDocError("");
      if (!showOnlySupportedNotice) {
        appendAssistantMessage({
          html:
            "<p>This demo uses mock logic only. Uploaded documents are displayed for context, but answers remain simulated and may not reflect the actual text.</p>",
          citations: [],
        });
        showOnlySupportedNotice = true;
      }
    };
    reader.onerror = () => {
      setDocError("Failed to read file in this demo.");
    };
    reader.readAsText(file);
  }

  // Events
  if (loadSampleBtn) {
    loadSampleBtn.addEventListener("click", () => {
      if (documents.some((d) => d.kind === "sample")) {
        activeDocId = activeDocId || SAMPLE_DOCS[0].id;
        renderDocumentList();
        renderDocumentPreview();
        ensureReadyState();
        return;
      }

      SAMPLE_DOCS.forEach((doc) => {
        documents.push({
          id: doc.id,
          name: doc.name,
          tag: doc.tag,
          kind: "sample",
          content: doc.content,
        });
      });
      activeDocId = SAMPLE_DOCS[0].id;
      renderDocumentList();
      renderDocumentPreview();
      ensureReadyState();
      setDocError("");
    });
  }

  if (uploadInput) {
    uploadInput.addEventListener("change", (event) => {
      const files = Array.from(event.target.files || []);
      files.forEach((file) => handleDocUpload(file));
      uploadInput.value = "";
    });
  }

  if (qaSendBtn) {
    qaSendBtn.addEventListener("click", handleSend);
  }

  if (qaInputEl) {
    qaInputEl.addEventListener("keydown", (event) => {
      if (event.key === "Enter" && !event.shiftKey) {
        event.preventDefault();
        handleSend();
      }
    });

    qaInputEl.addEventListener("input", () => {
      qaInputEl.style.height = "auto";
      qaInputEl.style.height = `${Math.min(qaInputEl.scrollHeight, 92)}px`;
    });
  }

  if (clearConversationBtn) {
    clearConversationBtn.addEventListener("click", () => {
      clearConversation();
      hideTypingIndicator();
    });
  }

  initSuggestions();
  renderDocumentList();
  ensureReadyState();
}

// Contract comparison sample data
const SAMPLE_CONTRACTS = {
  "nda-sample": {
    a: [
      {
        id: "1",
        title: "Clause 1 – Parties and Purpose",
        text:
          "This Mutual Non-Disclosure Agreement is entered into between Company and Recipient to facilitate discussions regarding a potential business relationship.",
        change: "unchanged",
      },
      {
        id: "2",
        title: "Clause 3 – Term and Survival",
        text:
          "The term of this Agreement is two (2) years from the Effective Date. Confidentiality obligations survive for two (2) years following expiration or termination.",
        change: "changed",
      },
      {
        id: "3",
        title: "Clause 5 – Exceptions",
        text:
          "Confidential Information does not include information that becomes publicly available, was known prior to disclosure, is received from a third party, or is independently developed.",
        change: "unchanged",
      },
      {
        id: "4",
        title: "Clause 6 – Termination",
        text:
          "Either party may terminate this Agreement upon fifteen (15) days’ prior written notice.",
        change: "changed",
      },
      {
        id: "5",
        title: "Clause 9 – Limitation of Liability",
        text:
          "Neither party will be liable for indirect, incidental, or consequential damages arising out of or relating to this Agreement.",
        change: "removed",
      },
    ],
    b: [
      {
        id: "1",
        title: "Clause 1 – Parties and Purpose",
        text:
          "This Mutual Non-Disclosure Agreement is entered into between Company and Recipient to facilitate discussions around a potential strategic partnership.",
        change: "unchanged",
      },
      {
        id: "2",
        title: "Clause 3 – Term and Survival",
        text:
          "The term of this Agreement is five (5) years from the Effective Date. Confidentiality obligations survive for five (5) years following expiration or termination.",
        change: "changed",
      },
      {
        id: "3",
        title: "Clause 5 – Exceptions",
        text:
          "Confidential Information does not include information that becomes publicly available, was known prior to disclosure, is received from a third party, or is independently developed without use of Confidential Information.",
        change: "unchanged",
      },
      {
        id: "4",
        title: "Clause 6 – Termination",
        text:
          "Either party may terminate this Agreement upon thirty (30) days’ prior written notice.",
        change: "changed",
      },
      {
        id: "6",
        title: "Clause 10 – Data Security",
        text:
          "Recipient will implement and maintain administrative, physical, and technical safeguards that are no less protective than industry standard practices to protect Confidential Information.",
        change: "added",
      },
    ],
    summaries: [
      {
        clauseId: "2",
        title: "Clause 3 – Term and Survival",
        before: "Two-year term; confidentiality obligations survive for two years.",
        after: "Five-year term; confidentiality obligations survive for five years.",
        change: "The commercial and confidentiality periods are extended from 2 to 5 years, increasing long-term obligations.",
        risk: "medium",
      },
      {
        clauseId: "4",
        title: "Clause 6 – Termination",
        before: "Either party may terminate with 15 days’ written notice.",
        after: "Either party may terminate with 30 days’ written notice.",
        change:
          "Notice period doubles from 15 to 30 days, making it slower to exit the NDA in practice.",
        risk: "low",
      },
      {
        clauseId: "5",
        title: "Clause 9 – Limitation of Liability",
        before: "Indirect and consequential damages are expressly disclaimed.",
        after: "Limitation of liability clause removed from the revised version.",
        change:
          "Removing the cap increases potential exposure to indirect or consequential damages if confidentiality is breached.",
        risk: "high",
      },
      {
        clauseId: "6",
        title: "Clause 10 – Data Security",
        before: "No explicit data security commitment beyond confidentiality.",
        after:
          "New clause requires administrative, physical, and technical safeguards consistent with industry standards.",
        change:
          "Addition of an explicit data security standard improves alignment with privacy and security expectations.",
        risk: "low",
      },
    ],
  },
};

function initComparisonModule() {
  const moduleEl = document.querySelector('[data-module="compare"]');
  if (!moduleEl) return;

  const sampleSelect = moduleEl.querySelector("#sample-pair-select");
  const toggleShowChangesBtn = moduleEl.querySelector("#toggle-show-changes");
  const uploadAInput = moduleEl.querySelector("#compare-upload-a");
  const uploadBInput = moduleEl.querySelector("#compare-upload-b");

  const contractABody = moduleEl.querySelector("#contract-a-body");
  const contractBBody = moduleEl.querySelector("#contract-b-body");
  const summaryBody = moduleEl.querySelector("#summary-body");

  let showOnlyChanges = false;
  let activeSampleKey = "";

  function renderSampleContracts(key) {
    const sample = SAMPLE_CONTRACTS[key];
    if (!sample) return;

    contractABody.innerHTML = "";
    contractBBody.innerHTML = "";
    summaryBody.innerHTML = "";

    sample.a.forEach((clause) => {
      const el = document.createElement("div");
      el.className = "clause";
      el.dataset.clauseId = clause.id;
      el.dataset.change = clause.change || "unchanged";
      if (clause.change === "added") el.classList.add("clause-added");
      else if (clause.change === "removed") el.classList.add("clause-removed");
      else if (clause.change === "changed") el.classList.add("clause-changed");
      else el.classList.add("clause-unchanged");

      const header = document.createElement("div");
      header.className = "clause-header";
      header.textContent = clause.title;

      const text = document.createElement("div");
      text.className = "clause-text";
      text.textContent = clause.text;

      el.appendChild(header);
      el.appendChild(text);
      contractABody.appendChild(el);
    });

    sample.b.forEach((clause) => {
      const el = document.createElement("div");
      el.className = "clause";
      el.dataset.clauseId = clause.id;
      el.dataset.change = clause.change || "unchanged";
      if (clause.change === "added") el.classList.add("clause-added");
      else if (clause.change === "removed") el.classList.add("clause-removed");
      else if (clause.change === "changed") el.classList.add("clause-changed");
      else el.classList.add("clause-unchanged");

      const header = document.createElement("div");
      header.className = "clause-header";
      header.textContent = clause.title;

      const text = document.createElement("div");
      text.className = "clause-text";
      text.textContent = clause.text;

      el.appendChild(header);
      el.appendChild(text);
      contractBBody.appendChild(el);
    });

    sample.summaries.forEach((summary) => {
      const item = document.createElement("button");
      item.type = "button";
      item.className = "summary-item";
      item.dataset.clauseId = summary.clauseId;

      const title = document.createElement("div");
      title.className = "summary-title";
      title.textContent = summary.title;

      const beforeAfter = document.createElement("div");
      beforeAfter.className = "summary-before-after";
      const before = document.createElement("div");
      before.innerHTML =
        '<span class="summary-label">Before:</span> <span class="summary-change"></span>';
      before.querySelector(".summary-change").textContent = summary.before;
      const after = document.createElement("div");
      after.innerHTML =
        '<span class="summary-label">After:</span> <span class="summary-change"></span>';
      after.querySelector(".summary-change").textContent = summary.after;
      beforeAfter.appendChild(before);
      beforeAfter.appendChild(after);

      const change = document.createElement("div");
      change.className = "summary-change";
      change.textContent = summary.change;

      const footer = document.createElement("div");
      footer.className = "summary-footer";
      const risk = document.createElement("span");
      risk.className = "risk-pill";
      if (summary.risk === "low") risk.classList.add("risk-low");
      else if (summary.risk === "medium") risk.classList.add("risk-medium");
      else if (summary.risk === "high") risk.classList.add("risk-high");
      risk.textContent = `Risk: ${summary.risk[0].toUpperCase()}${summary.risk.slice(1)}`;

      const tagline = document.createElement("span");
      tagline.className = "summary-tagline";
      tagline.textContent = "Click to jump to this clause";

      footer.appendChild(risk);
      footer.appendChild(tagline);

      item.appendChild(title);
      item.appendChild(beforeAfter);
      item.appendChild(change);
      item.appendChild(footer);

      item.addEventListener("click", () => {
        const clauseId = summary.clauseId;
        const clauseA = contractABody.querySelector(`.clause[data-clause-id="${clauseId}"]`);
        const clauseB = contractBBody.querySelector(`.clause[data-clause-id="${clauseId}"]`);

        [clauseA, clauseB].forEach((el) => {
          if (!el) return;
          el.classList.add("clause-highlight");
          el.scrollIntoView({ behavior: "smooth", block: "center" });
          setTimeout(() => {
            el.classList.remove("clause-highlight");
          }, 1600);
        });
      });

      summaryBody.appendChild(item);
    });
  }

  function applyShowOnlyChangesMode() {
    const clauses = moduleEl.querySelectorAll(".clause");
    clauses.forEach((clause) => {
      const change = clause.dataset.change || "unchanged";
      if (change === "unchanged") {
        if (showOnlyChanges) clause.classList.add("show-only-changes");
        else clause.classList.remove("show-only-changes");
      }
    });
    toggleShowChangesBtn.textContent = showOnlyChanges ? "Show all clauses" : "Show only changes";
  }

  function renderUploadedContract(targetEl, file) {
    const reader = new FileReader();
    reader.onload = () => {
      const text = String(reader.result || "");
      targetEl.innerHTML = "";
      const pre = document.createElement("pre");
      pre.textContent =
        text || "File loaded, but no content could be displayed in this demo.";
      pre.style.fontFamily =
        '"SF Mono", ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, "Liberation Mono", "Courier New", monospace';
      pre.style.fontSize = "11px";
      pre.style.whiteSpace = "pre-wrap";
      pre.style.lineHeight = "1.5";
      targetEl.appendChild(pre);

      if (!summaryBody.querySelector("[data-upload-notice]")) {
        const notice = document.createElement("div");
        notice.className = "summary-empty";
        notice.dataset.uploadNotice = "true";
        notice.innerHTML =
          '<p class="empty-title">Uploaded contracts</p><p class="empty-body">Diff summaries in this demo are only available for predefined sample pairs. Uploaded contracts are shown for context only.</p>';
        summaryBody.innerHTML = "";
        summaryBody.appendChild(notice);
      }
    };
    reader.readAsText(file);
  }

  // Events
  if (sampleSelect) {
    sampleSelect.addEventListener("change", () => {
      const value = sampleSelect.value;
      if (!value) {
        activeSampleKey = "";
        contractABody.innerHTML =
          '<div class="contract-empty"><p class="empty-title">No contract loaded</p><p class="empty-body">Upload contracts or choose the sample NDA pair above.</p></div>';
        contractBBody.innerHTML =
          '<div class="contract-empty"><p class="empty-title">No contract loaded</p><p class="empty-body">Upload contracts or choose the sample NDA pair above.</p></div>';
        summaryBody.innerHTML =
          '<div class="summary-empty"><p class="empty-title">No comparison active</p><p class="empty-body">Select the sample NDA pair to see a structured summary of changes.</p></div>';
        return;
      }
      activeSampleKey = value;
      renderSampleContracts(value);
      applyShowOnlyChangesMode();
    });
  }

  if (toggleShowChangesBtn) {
    toggleShowChangesBtn.addEventListener("click", () => {
      showOnlyChanges = !showOnlyChanges;
      applyShowOnlyChangesMode();
    });
  }

  if (uploadAInput) {
    uploadAInput.addEventListener("change", (event) => {
      const file = event.target.files && event.target.files[0];
      if (!file) return;
      renderUploadedContract(contractABody, file);
      uploadAInput.value = "";
    });
  }

  if (uploadBInput) {
    uploadBInput.addEventListener("change", (event) => {
      const file = event.target.files && event.target.files[0];
      if (!file) return;
      renderUploadedContract(contractBBody, file);
      uploadBInput.value = "";
    });
  }
}

// Demo tabs
function initDemoTabs() {
  const tabs = document.querySelectorAll(".demo-tab");
  if (!tabs.length) return;

  const modules = document.querySelectorAll(".demo-module");

  function activateTab(targetName) {
    tabs.forEach((tab) => {
      const name = tab.dataset.tab;
      const isActive = name === targetName;
      tab.classList.toggle("active", isActive);
      tab.setAttribute("aria-selected", isActive ? "true" : "false");
    });

    modules.forEach((module) => {
      const mod = module.dataset.module;
      const isActive = mod === targetName;
      module.classList.toggle("demo-module-active", isActive);
    });
  }

  tabs.forEach((tab) => {
    tab.addEventListener("click", () => {
      const name = tab.dataset.tab;
      if (!name) return;
      activateTab(name);
    });
  });

  // default
  activateTab("qa");
}

document.addEventListener("DOMContentLoaded", () => {
  initThemeToggle();
  initHeaderScroll();
  initScrollAnimations();
  initDemoTabs();
  initQAModule();
  initComparisonModule();
});
