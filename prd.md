# Legata Legal AI – Front-End Demo Product Requirements Document

## 1. Product Overview

Legata Legal AI is an intelligent assistant designed for legal and compliance workflows. This front-end demo consists of two main views: a **Landing (Introduction) Page** and a **Demo Page**. It is used to showcase Legata’s brand positioning, core features, and value to users.

This PRD describes the structure, visual style, functional modules, user flows, and UI states of these two pages, so that front-end engineers can build a standalone, realistic product demo without any backend.

The website’s default language is **English**.

---

## 2. Design & Visual Style

The Legata Demo UI follows a **modern, Apple-like design style**, emphasizing simplicity and trustworthiness.

The overall interface uses a **minimal design**: content is the focus, visual noise is minimized so that users pay attention to essential information and actions. Generous **white space** makes key content and actions stand out, and creates a calm, professional feel.

Most interface elements use **rounded corners** instead of sharp edges to create a friendly, approachable visual impression. Rounded shapes generally feel more stable and trustworthy than harsh angular ones, which supports Legata’s positioning as a reliable legal tool.

The visual design supports **both light and dark themes**:

* **Light theme**

  * Background: white or very light gray
  * Surfaces (cards, panels): slightly darker neutral shades
  * Text: dark gray/black
  * Primary actions: brand accent color

* **Dark theme**

  * Background: dark gray or near-black
  * Surfaces: medium-dark gray
  * Text: light gray/white
  * Primary actions: same accent color, tuned for contrast

A theme toggle (e.g., sun/moon icon) is placed in the top-right of the navigation bar. When the user toggles it, the entire site transitions smoothly between light and dark modes using subtle gradients and fade animations to avoid abrupt flashes.

**Micro-animations** are used sparingly but carefully:

* Buttons: slight scale and shadow changes on hover
* Cards: soft lift on hover
* Section appearance: gentle fade/slide as sections scroll into view
* Theme switching: smooth color transitions

Animations are short (around 0.3s) with natural easing curves. They should feel “barely there” but contribute to a smooth, high-quality experience and **reinforce the sense of stability and reliability**.

Typography and iconography:

* **Typography**: clean sans-serif (e.g., SF Pro Text/Display or equivalents), optimized for clarity on Retina/high-DPI screens.

  * Headings: larger, medium/semi-bold
  * Body: comfortable line height, good legibility for legal content
* **Icons**: flat, line-based, rounded line ends, limited to 1–2 colors (e.g., neutral + accent). Icons are used for features, actions (upload, compare, send), and theme toggling.

Color usage is restrained. The **brand accent color** (e.g., a deep, trustworthy blue) is used for primary actions and key highlights. Most other UI is grayscale. This keeps the interface professional and helps the accent color build brand recognition.

Overall, the design of the Legata front-end demo aims to project a **professional, minimal, and trustworthy** image, aligned with an “Apple-level” quality bar. Visual decisions (white space, rounded corners, subtle animations) all support that.

---

## 3. Landing Page (Introduction Page)

### 3.1 Page Goals & Content

The landing page is the user’s first touchpoint with Legata. Its goals:

* Communicate **brand positioning** and **value proposition**.
* Showcase core features and target users.
* Create a strong first impression of professionalism and trust.
* Drive users to try the **Demo Page**.

Content should focus on:

* Who Legata is for (in-house legal, law firms, compliance officers, etc.).
* What problems it solves (slow contract review, hard-to-find legal references, etc.).
* What capabilities it offers (document-based Q&A, contract comparison, etc.).
* A clear call-to-action: “Try the Demo”.

### 3.2 Page Structure & Functional Sections

The landing page uses a **single scrollable page** layout, with these main sections from top to bottom:

1. **Top Navigation Bar (Header)**

   * Fixed at the top of the page.
   * Left: Legata logo / wordmark.
   * Right:

     * Navigation links: e.g. “Product”, “Features”, “Use Cases”, “Contact” (anchors to sections).
     * Theme toggle (light/dark).
   * Background:

     * At the very top: transparent or very light.
     * After scrolling: gains a light semi-transparent background to improve contrast.

2. **Hero Section (Above the Fold)**

   * The most prominent area at the top of the page.
   * Includes:

     * **Main headline**: a strong one-line statement of Legata’s value, e.g.
       “AI-Powered Legal Assistant for Faster, Safer Contract Work”
     * **Subheadline**: a short explanation, e.g.
       “Designed for in-house legal teams, Legata accelerates contract review and legal Q&A with citation-backed answers.”
     * **Primary CTA button**: “Try the Demo”, linking to the Demo Page.
     * **Secondary CTA**: e.g. “Learn More” scrolling to the feature section.
     * **Hero illustration or mock UI**:

       * Example: a simplified screenshot of the Q&A and contract comparison UI, or a conceptual illustration of a lawyer and an AI assistant.
       * Style: clean, abstract, with rounded shapes.

3. **Core Features Section**

   * Immediately below the hero section, using card-based layout (e.g., 3 cards in a row on desktop, stacked on mobile).
   * Each card shows:

     * An icon or small illustration
     * Feature title
     * Short description (2–3 sentences)
   * Example feature cards:

     * “Document-Based Legal Q&A” –
       “Upload contracts and policies. Ask legal questions. Receive structured answers with citations to specific clauses.”
     * “Contract Version Comparison” –
       “Compare two contract versions side by side. Automatically highlight changes and summarize key differences.”
     * “Compliance & Auditability” –
       “Every answer is supported by clear references. No black box—evidence is always visible.”

4. **Target Users & Value Proposition**

   * Presents typical user groups and their pain points:

     * In-house legal teams
     * Law firms
     * Compliance managers
     * Contract managers
   * For each, briefly describe:

     * Pain point (e.g., “Manual clause-by-clause review is slow and error-prone.”)
     * How Legata helps (e.g., “Quickly highlights changes and risk areas, so lawyers can focus on strategy.”)
   * Use a mixture of icons and text blocks.
   * Also highlight key business values such as:

     * “Shorter review cycles”
     * “Lower external counsel spend”
     * “Reduced compliance risk”
     * These can be shown as large numeric highlights (e.g. “60% faster review”) if you wish.

5. **Social Proof (Optional)**

   * If available, add:

     * Short quotes from lawyers / legal teams.
     * Logos of firms or companies (can be placeholder in demo).
   * If nothing real is available yet, this section can be omitted or filled with clearly dummy content.

6. **Footer**

   * Simple footer with:

     * © 2025 Legata
     * Short product/company tagline
     * Links: e.g. Privacy Policy, Terms of Use (can be non-functional in demo).

All sections are accessible via scroll and can be reached directly from the top navigation anchor links.

### 3.3 Styling Details & Components

* **Colors & Background**

  * Light theme:

    * Main background: white or very light gray.
    * Cards and panels: slightly darker neutral with soft shadows.
    * Accent: brand blue (for CTAs, links, section highlights).
  * Dark theme:

    * Main background: dark gray/near black.
    * Cards: lighter dark gray.
    * Text: light gray/white.
    * Accent: same brand color, tuned for contrast.

* **Typography**

  * Headings: large, semi-bold, clear hierarchy (H1 > H2 > H3).
  * Body text: 14–16px with comfortable line height.
  * Important phrases (pain points, key benefits) may be bolded.

* **Icons & Illustrations**

  * Simple, flat, line-based icons. Rounded and consistent.
  * Illustrations are conceptual and minimal, avoiding overly realistic imagery that clashes with the clean design.

* **Interactions & Animations**

  * On scroll, sections can fade/slide into view.
  * On hover:

    * Cards: slight lift and shadow increase.
    * Buttons: slight color darkening and subtle scale-up.
  * CTA buttons: clear hover indication, but no flashy animations.

* **Responsive Behavior**

  * Desktop: multi-column layouts where possible.
  * Mobile: sections stack vertically; nav collapses into a hamburger menu; CTA buttons are large enough for touch.

### 3.4 Landing Page User Flow

1. **Entry**

   * User visits the landing page and sees the hero section with headline and CTA.

2. **Browse**

   * User scrolls to view core features, use cases, and value propositions.
   * Sections appear with light animations as they come into view.

3. **Navigate**

   * User can click navigation links (top bar) to jump to specific sections via smooth scroll.
   * User can toggle light/dark theme at any time, and the page transitions smoothly.

4. **Action**

   * User clicks “Try the Demo”.
   * Browser navigates to the Demo Page.

The key success metric for the landing page in this demo is that users clearly understand what Legata is and choose to try the demo.

---

## 4. Demo Page

The Demo Page is the core interactive experience. It showcases two key modules:

1. **RAG-based Legal Q&A System**
2. **Contract Comparison System**

Users can upload their own documents or use pre-loaded sample documents. All logic is simulated on the front end with mock data; there is **no backend or real model**.

### 4.1 Overall Layout

The Demo Page is a single view with two main modules, switched via tabs or a toggle:

* Tab 1: “Legal Q&A”
* Tab 2: “Contract Comparison”

At the top, re-use the same navigation bar and theme toggle as the landing page.

Below the nav, add a short notice:

> “This is a simulated demo. All answers and diffs are mock examples and no data is sent to any server.”

Each module has its own distinct layout and components, but share the same design language.

---

## 5. RAG-Based Legal Q&A Module

### 5.1 Function Overview

The RAG Q&A module lets users ask questions about uploaded or sample legal documents. The system answers based on those documents and shows **citations** pointing back to specific source passages.

In this demo:

* The UI and flow are realistic.
* All answers and citations are generated from **mock data**.
* Clicking citations highlights corresponding text in a document preview.

### 5.2 Layout & Components

The Q&A module uses a **two-column layout**:

* **Left: Document Panel** (approx. 25% width)
* **Right: Q&A Conversation Panel** (approx. 75% width)

#### Left: Document Panel

Components:

* **Document List / Library**

  * Displays all available documents:

    * User-uploaded documents
    * Sample documents
  * Each item:

    * File icon
    * Name (e.g., “Sample NDA v1”)
    * Optional tag: “Contract”, “Policy”, etc.
  * Clicking a document selects it and shows its preview.

* **Sample Documents Button**

  * When no documents are uploaded yet:

    * A button “Load Sample Document(s)” loads one or more pre-defined legal documents into the library.

* **Document Preview Area**

  * Shows content of the selected document:

    * Either as full text or a section outline + content area.
  * Scrollable text area, with code-style / legal-style formatting.
  * Used to highlight specific sentences/paragraphs when a citation is clicked.

The document panel is presented as a card: rounded, with subtle border and background.

#### Right: Q&A Conversation Panel

Components:

* **Conversation Area**

  * Displays the dialogue between the user and the “Legata” assistant.
  * Message bubbles:

    * User messages: right-aligned, accent-colored background.
    * Assistant messages: left-aligned, neutral background.
  * Assistant messages contain:

    * Structured answer text (paragraphs, bullet points).
    * Citation markers e.g. “[1] [2]” at relevant sentences.

* **Input Bar**

  * Located fixed at the bottom of the module.
  * Multi-line text input with placeholder: “Ask a question about your contract or policy…”.
  * Send button (icon or “Send”), rounded, accent-colored.

* **Utility Actions**

  * Near the input bar:

    * Upload button (paperclip icon) to upload new documents.
    * “Clear conversation” button.
  * All actions appear as small icon buttons with tooltips.

### 5.3 Styling & Interaction Details

* **Document Panel Styling**

  * List entries:

    * Selected document is highlighted (background + left border).
  * Preview:

    * Small monospace or legal-appropriate font.
    * Light background card, with its own scroll.

* **Conversation Styling**

  * User message bubbles:

    * Accent color background, white text, right-aligned.
  * Assistant message bubbles:

    * Light gray background (dark gray in dark mode), left-aligned.
  * Citations:

    * Inline or at paragraph end: “[Doc A §5.2]”, “[1]”.
    * Styled as small, clickable chips or links.

* **Citation Interaction**

  * On click:

    * Left document preview scrolls to the corresponding highlighted section.
    * The text is highlighted with a yellow or accent-colored background momentarily.
    * Highlight may fade after a short time or remain for clarity.

* **States**

  * **Empty state**:

    * No documents selected:

      * Document panel shows “Please upload a document or load a sample.”
      * Q&A area shows a message: “Upload a legal document to start asking questions.”
      * Send button disabled or triggers a prompt: “Please choose a document first.”
  * **Ready state**:

    * At least one document is loaded and selected:

      * Q&A area active.
      * Show sample question suggestions as chips above the input, e.g.:

        * “What is the term of this agreement?”
        * “What are the termination conditions?”
  * **Answering state**:

    * After user sends a question:

      * User message appears immediately.
      * Assistant shows a “typing…” placeholder (e.g., three animated dots).
      * After 1–2 seconds, the placeholder is replaced by the mock answer content and citations.
  * **Error states**:

    * Unsupported file type uploaded:

      * Show toast or inline error message: “This file type is not supported in the demo.”
    * No relevant content:

      * Show a generic answer like:

        * “In this demo, I can only answer certain pre-defined questions based on the sample documents.”

### 5.4 User Flow (Q&A Module)

1. **Select or Upload Document**

   * User arrives on Demo Page (Q&A tab is default).
   * User clicks “Upload Document” or “Load Sample Document”.
   * The document appears in the document list and is selected; preview shows the text.

2. **Review Document**

   * User briefly scrolls the preview to understand the content.

3. **Ask a Question**

   * User types a question in the input bar (or clicks a sample question).
   * User clicks “Send”.

4. **See Answer**

   * System shows a short “typing” animation, then renders a mock answer card with:

     * Bullet-point explanation
     * Citation markers, e.g. “[Sample NDA §5.2]”

5. **Check Citations**

   * User clicks a citation chip.
   * Document preview scrolls and highlights the relevant clause.

6. **Continue Conversation**

   * User sends follow-up questions.
   * Conversation grows as a scrollable history.

7. **Reset or Change Document**

   * User may clear the conversation or upload/switch to another document.
   * When switching document, the demo can either:

     * Clear the conversation, or
     * Show a warning that the current Q&A is tied to the previously selected document.

The objective is to let users experience how Legata can perform **document-grounded legal Q&A with traceable evidence**, even though all content is simulated.

---

## 6. Contract Comparison Module

### 6.1 Function Overview

The contract comparison module lets users:

* Compare two versions of a contract:

  * Left: original version (Contract A)
  * Center: revised version (Contract B)
* See differences highlighted in the text.
* View an AI-style structured summary on the right that explains:

  * What changed (before vs after)
  * The nature of the change (e.g., added obligations, extended term)
  * The potential risk or impact.

This demo uses **mock diff data** but presents a realistic three-column contract comparison experience.

### 6.2 Layout & Components

The module uses a **three-column layout**, with a top toolbar:

* **Top Toolbar**

  * Controls:

    * “Upload Original Contract” (Contract A)
    * “Upload Revised Contract” (Contract B)
    * Or dropdowns to choose sample pairs (e.g., “Sample MSA v1 vs v2”).
  * Optional view toggles:

    * “Show all / Show only changes”
    * “Sync scroll” on/off (can be always-on in implementation).
  * Optional “Export report” button (for show only).

* **Left Column – Original Contract (A)**

  * Scrollable area with the original contract text.
  * Text broken into paragraphs/clauses.
  * Changed or deleted content is highlighted:

    * Deletions: red background or red strikethrough.
    * A special icon or label can indicate “Removed”.

* **Center Column – Revised Contract (B)**

  * Scrollable area with the revised contract text.
  * Added or changed content is highlighted:

    * Additions: green background or green underline.
  * For heavily changed clauses, both columns’ paragraphs are highlighted, but only the demo’s pre-defined data needs to decide what’s “changed”.

* **Right Column – Change Summary**

  * Scrollable list of change summaries.
  * Each entry includes:

    * Clause identifier (e.g., “Clause 10 – Confidentiality Term”).
    * “Before” summary: short description or excerpt of original content.
    * “After” summary: short description or excerpt of new content.
    * Change description: e.g., “Confidentiality obligation extended from 2 to 5 years.”
    * Optional risk tag: e.g. “Risk: Medium”.
  * Entries are grouped in order of contract structure.

### 6.3 Styling & Interaction Details

* **Text Styling**

  * Use a slightly smaller but clear font for contract text.
  * Each clause begins with bold clause number and title.
  * Paragraphs separated by consistent spacing.

* **Highlighting Differences**

  * Deleted content in the original contract:

    * Red highlight or strikethrough.
  * Added content in the revised contract:

    * Green highlight.
  * Changed paragraphs:

    * Both sides may be highlighted; summary explains the change.

* **Summary Panel Styling**

  * Each change summary is a card or list item:

    * Title: clause name/number in bold.
    * Before/after sections:

      * Option A: show short before/after text in red/green.
      * Option B: show lines prefixed with “- Before:” and “+ After:”.
    * A short “Change” description line.
    * Optional colored risk badge (Low/Medium/High).

* **Interaction**

  * Clicking a summary item:

    * Scrolls both left and center columns to the relevant clause.
    * Briefly highlights the clause (e.g. flashing border or stronger background).
  * Hovering over a highlighted clause in left or center column:

    * Highlights the corresponding summary item in the right column.
  * “Show only changes” toggle:

    * Hides or collapses paragraphs without changes.
    * Makes it easier to scan only modified sections.

* **States**

  * **Empty state**:

    * No contracts selected:

      * Three columns show a central message like “Upload two contracts or choose a sample pair to compare.”
  * **One file selected**:

    * The selected file is shown in its column.
    * The other column still prompts to upload/choose a file.
    * The summary column may show “Waiting for second contract”.
  * **Two files selected**:

    * The diff view is active:

      * Left and center show content.
      * Right shows summary list.
  * **View toggles**:

    * “Show only changes” collapses unmodified content.
    * Toggling back expands everything.
  * **Re-selecting files**:

    * When user changes one of the contracts, texts and summaries are refreshed with the corresponding mock data.

### 6.4 User Flow (Contract Comparison)

1. **Select Contracts**

   * User switches to “Contract Comparison” tab.
   * Uploads “Original Contract” and “Revised Contract” or chooses a sample pair.

2. **View Comparison**

   * Left and center columns populate with contract texts.
   * Right column lists change summaries.

3. **Scan Text**

   * User scrolls the left/center columns synchronously to see the general structure and highlighted differences.

4. **Use Summary Navigation**

   * User clicks a summary item (e.g., “Clause 10 – Confidentiality Term”).
   * Left and center scroll to Clause 10, highlighting that section.

5. **Change View Mode**

   * User toggles “Show only changes”.
   * Unchanged clauses are hidden/collapsed; only changed paragraphs remain visible.

6. **Try Different Pairs**

   * User replaces one or both documents with other samples to see different diff patterns.

7. **Exit or Return**

   * User may click “Back to Q&A” tab or use the main nav to return to the landing page.

The goal is to make users feel that Legata can **instantly reveal and explain contract changes** in a structured, lawyer-friendly way.

---

## 7. Module State Overview & Interaction Summary

### 7.1 Legal Q&A Module States

* **Idle / Empty**

  * No documents loaded.
  * Document panel shows prompt to upload or load a sample.
  * Q&A panel shows instructions and sample question suggestions.

* **Document Loaded**

  * Document list populated.
  * Preview shows content.
  * Q&A input enabled.

* **Answering**

  * After user sends a question:

    * “Typing…” placeholder shown.
    * Send button temporarily disabled (optional).

* **Answered**

  * Assistant answer appears with structured text and citations.
  * Clicking citations highlights source passages in the document preview.

* **Multi-turn**

  * Multiple Q&A exchanges are shown in the conversation history, scrollable.

* **Error**

  * Unsupported file type or simulated error:

    * Show toast or inline message.
    * Provide option to retry or choose a sample.

### 7.2 Contract Comparison Module States

* **Idle / Empty**

  * No contracts selected.
  * Three-column area shows a central prompt to upload or choose samples.

* **Single Document**

  * One column shows content.
  * Another still prompts to select a second contract.
  * Summary remains empty or shows a waiting message.

* **Comparison Active**

  * Both contracts loaded.
  * Differences highlighted in text.
  * Summary list filled.

* **Show Only Changes Mode**

  * Unchanged content hidden/collapsed.
  * Only changed paragraphs remain visible.

* **Scroll & Sync**

  * When user scrolls in one column, the other stays in sync (or same scroll container).
  * Summary panel is independent but can re-align text columns on item click.

* **Change Files**

  * When user selects new contracts, diff data and summary are updated accordingly.

---

## 8. Conclusion

This PRD defines the detailed requirements and design for the Legata Legal AI front-end demo: from the landing page to the two key demo modules (Legal Q&A and Contract Comparison).

Key characteristics:

* **Front-end only**: all content and behavior are simulated with mock data, no backend.
* **Apple-like design**: minimal, clean, trustworthy UI with light/dark themes.
* **Legal-first UX**: emphasis on citations, traceability, contract structure, and clear diff explanations.

Front-end engineers should implement the demo by:

* Following the structure and flows described above.
* Building reusable components (navigation, cards, document panel, chat, comparison columns, summary list).
* Using simulated data to present realistic answers, citations, and contract diffs.

The result should be a standalone, realistic demo that lets users quickly understand and **feel** how Legata can enhance legal work, even before a real backend and models are wired up.
