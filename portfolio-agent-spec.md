# Agent Build Specification — Nguyen Thanh Nam Portfolio

> This document is the single source of truth for an implementation agent.
> Build exactly from this brief unless a hard blocker exists.
> The expected output is code ready for GitHub Pages.
> Do **not** deploy. Do **not** invent missing facts. Do **not** change the positioning.

---

## 0) Task Summary

Build a **one-page static portfolio website** for **Nguyen Thanh Nam**.

The site must:
- be **static-only** and ready for **GitHub Pages**
- use **English as the default language**
- support **Vietnamese via a language toggle**
- position the owner as an **IT Business Analyst** with strong execution depth
- use a **dark, benchmark/report-like visual language** inspired by the provided Grapuco benchmark screenshot
- feel **technical, structured, evidence-first, and dev-minded**
- prioritize **DigitalizeLabs** as the flagship case study
- include a **Download CV** action
- **hide the phone number** from the public site
- use a **portrait placeholder** that can be replaced later

This is **not** a generic CV website.
This is a **case-report-style portfolio**.

---

## 1) Non-Negotiable Requirements

### Product constraints
- Site type: **portfolio**
- Structure: **one-page scrolling site**
- Deployment target: **GitHub Pages**
- Rendering model: **static only**
- No backend
- No CMS
- No database
- No authentication
- No server-side rendering requirement
- No deployment step in this task

### Language constraints
- Default language: **English**
- Secondary language: **Vietnamese**
- Provide a clear **EN / VI** toggle in the header
- Do **not** show both languages at the same time
- Do **not** create separate EN and VI pages

### Positioning constraints
- Public title must be: **IT Business Analyst**
- Tone must be: **technical, structured, concise, hiring-manager-friendly**
- The site must communicate: **business requirements -> workflow logic -> system execution -> measurable outcomes**

### Privacy constraints
- Email may be public
- GitHub may be public
- Phone number must **not** be displayed
- LinkedIn URL is **not provided**; do not fabricate one

### Visual constraints
- Use the **design language** of the Grapuco benchmark screenshot:
  - dark background
  - restrained glow / highlight treatment
  - thin accent dividers
  - tab-like section navigation language
  - metric cards
  - icon-led content blocks
  - clean technical spacing
- Do **not** copy Grapuco branding, logo, product names, or exact layout
- Do **not** recreate the screenshot as a dashboard clone
- Translate that language into a **personal portfolio / case report**

### Color constraints
- Accent direction: **blue-slate**
- Avoid neon green as the primary accent
- Overall palette must feel cool, technical, and controlled

### Content constraints
- Primary case study: **DigitalizeLabs**
- Supporting evidence: **TIKETIN** and **PCA Company Services**
- Awards section should keep only the strongest items
- Do **not** add filler sections like testimonials, blog, or generic hobby blocks
- Do **not** use skill bars or percentage ratings

---

## 2) Source of Truth

When facts differ across uploaded CV versions, use this priority order:

1. **Primary positioning source**: IT Business Analyst CV
2. **Primary metrics source**: Finance Transformation / Digital-AI Transformation CV
3. **Testing/support skills source**: QC CV
4. Use only facts that are clearly supported by the user-provided files

### Public identity
- Name: **Nguyen Thanh Nam**
- Primary role: **IT Business Analyst**
- Location label: **HCMC**
- Email: **namnguyen.workinghard@gmail.com**
- GitHub: **https://github.com/JutsuKKaisen/**
- DigitalizeLabs live page: **https://digitalizelabs.com/**
- LinkedIn: **not provided yet**

### Verified positioning summary
Use this meaning consistently:
- Strong foundation in business analysis
- Hands-on experience in requirement gathering, workflow analysis, testing, and internal automation solutions
- Able to bridge business needs and technical execution
- Comfortable with SDLC, API basics, UI/UX fundamentals, SQL, Python, Postman, Draw.io, and Figma

### Verified outcomes and proof points
These are the most important metrics and should be surfaced prominently:
- **60% less manual data entry** (DigitalizeLabs)
- **400+ attendees supported** (TIKETIN)
- **50% less on-site staffing** (TIKETIN)
- **60% faster check-in** (TIKETIN)

### Verified projects and experience
#### PCA Company Services
Use these supported points:
- requirement gathering / analysis for internal tools
- support for tax simulation and automated email classification workflows
- workflow logic / automation support
- functional testing and API-related validation
- support for automation of data processing and reporting tasks

#### DigitalizeLabs
Use these supported points:
- AI-assisted legal document digitization
- requirement / user-flow / functional-flow definition
- parsing logic for multiple legal form structures
- standardized extracted output into XML
- testing / deployment coordination
- reduced manual data entry workload by 60%

#### TIKETIN
Use these supported points:
- event ticketing and QR check-in platform
- requirement gathering and user-flow design
- API integration for email confirmation and ticket validation
- supported events with 400+ attendees
- reduced staffing needs by 50%
- reduced check-in time by 60%

### Verified education and recognition
#### Education
- Ho Chi Minh City University of Law (HCMUlaw)
- Bachelor of Business Administration
- Expected graduation: 2026
- MindX Technology School — IT Business Analyst program

#### Recognition to keep
- First Prize — CLICK Creative Startup Competition 2024
- Five Good Student — Academic Year 2023–2024

### Skills to surface
- Requirement Elicitation
- Requirement Analysis
- Process Analysis
- Workflow Design
- BRD / SRS / UML
- User Flow Design
- Functional Testing
- UAT Support
- API Testing
- SQL
- Python
- HTML/CSS
- JavaScript
- Postman
- Figma
- Draw.io

---

## 3) Positioning and Message

### Public positioning line
Use this as the overall positioning:

**IT Business Analyst who translates business requirements into workflows, system logic, and measurable product outcomes.**

### Audience
Design and write for:
- technical hiring managers
- product / engineering interviewers
- recruiters screening for ITBA / systems / product execution potential

### What the visitor should understand within 8 seconds
- Who this person is
- What role he is targeting
- That he can bridge business and execution
- That he has real project outcomes, not only coursework

### Tone of voice
Must be:
- structured
- technical
- evidence-first
- calm
- concise
- product-minded

Must avoid:
- generic motivational language
- exaggerated claims
- over-personal storytelling
- vague buzzwords without evidence

Avoid words like:
- passionate
- hardworking
- dynamic
- eager to learn
- excellent communication

Prefer words like:
- analyzed
- defined
- mapped
- validated
- streamlined
- standardized
- supported
- reduced
- translated requirements into workflows

---

## 4) Design Direction

### Reference interpretation from the provided Grapuco screenshot
The reference should be interpreted as a **design language**, not as a layout to clone.

The target feel is:
- dark product interface
- premium but restrained
- benchmark/report aesthetic
- technical, modular, systematic
- cards + tabs + metrics + subtle separators

### What to borrow from the reference
Borrow these qualities:
- dark navy / charcoal foundation
- thin active underline for selected nav / section state
- icon-led labels and section headers
- rounded cards with clean spacing
- metric tiles that look like proof blocks
- modern product typography with a technical feel
- content hierarchy that feels like a system report

### What not to copy
Do not copy:
- Grapuco logo
- Grapuco colors literally
- exact dashboard composition
- left scenario sidebar
- MCP/product-specific copy
- product naming structure

### Visual personality
The portfolio must feel like:
- a polished **case report**
- a **technical product brief** turned into a personal site
- a portfolio made by someone who understands systems

It must **not** feel like:
- a startup marketing landing page
- a Behance-style design portfolio
- a generic resume template
- an admin dashboard clone

---

## 5) Visual System

### Color palette direction
Use a cool, dark, blue-slate palette.

Recommended direction:
- Background: very dark navy / charcoal
- Surface: slightly lighter blue-slate panels
- Accent: muted electric blue / slate blue
- Primary text: off-white
- Secondary text: cool gray
- Borders/dividers: low-contrast slate line

### Typography
Goal: match the **feel** of Grapuco typography as closely as possible.

If the exact font cannot be confirmed, use this fallback order:
1. **Inter**
2. **Geist**
3. system sans-serif

Typography rules:
- Headings: bold, clean, compact
- Labels / section tags: slightly tighter tracking, technical feel
- Body text: neutral and readable, not soft or editorial
- Optional: use a subtle monospace accent only for tiny labels / metadata, not for long paragraphs

### Spacing and card treatment
- Use generous spacing
- Cards should be clean and moderately rounded
- Borders should be subtle
- Avoid large drop shadows
- Small glow or highlight is acceptable only when restrained

### Icon usage
- Use a lightweight technical icon set or inline SVGs
- Keep icon usage sparse and purposeful
- Prefer icons for section markers, proof cards, and case metadata

---

## 6) Page Structure

The site must use this exact section order:

1. **Header**
2. **Hero**
3. **Proof Metrics**
4. **Selected Case — DigitalizeLabs**
5. **Supporting Evidence — TIKETIN + PCA**
6. **Capability Matrix**
7. **Experience Snapshot**
8. **Education & Recognition**
9. **Contact / Footer**

---

## 7) Section-by-Section Requirements

## 7.1 Header

### Required elements
- Name / site label on the left
- Anchor navigation on the right
- EN / VI toggle
- Download CV button

### Header nav items
Use these anchors:
- Overview
- Case
- Evidence
- Experience
- Contact

### Behavior
- Sticky or semi-sticky header is allowed
- Keep header compact
- On mobile, use a clean collapsible menu or simplified top row

---

## 7.2 Hero

### Layout
Desktop:
- two-column layout
- text on the left
- portrait placeholder on the right

Mobile:
- stacked layout
- text first
- portrait after or beside depending on space

### Required content
#### English
- Eyebrow: `IT Business Analyst Portfolio`
- Name: `Nguyen Thanh Nam`
- Role line: `IT Business Analyst`
- Main positioning line: `Bridging business requirements, workflows, and system execution.`
- Supporting body copy: `I analyze requirements, structure workflows, validate system behavior, and help turn operational problems into deployable digital solutions.`

#### Vietnamese
- Eyebrow: `Portfolio IT Business Analyst`
- Name: `Nguyen Thanh Nam`
- Role line: `IT Business Analyst`
- Main positioning line: `Kết nối yêu cầu nghiệp vụ, luồng vận hành và thực thi hệ thống.`
- Supporting body copy: `Tôi phân tích yêu cầu, thiết kế workflow, xác thực logic hệ thống và chuyển các bài toán vận hành thành giải pháp số có thể triển khai.`

### Required CTAs
Primary CTA:
- EN: `View Selected Case`
- VI: `Xem dự án chính`

Secondary CTA:
- EN: `Download CV`
- VI: `Tải CV`

Tertiary CTA:
- EN: `GitHub`
- VI: `GitHub`

### Portrait
- Use a placeholder portrait block
- Make it easy to replace later
- The portrait should not dominate the hero
- Use a neutral, clean treatment

---

## 7.3 Proof Metrics

Display 4 proof cards immediately below or integrated into the hero.

Use exactly these metrics:
- EN: `60% less manual entry`
  VI: `Giảm 60% nhập liệu thủ công`
- EN: `400+ attendees supported`
  VI: `Hỗ trợ vận hành cho 400+ người tham dự`
- EN: `50% less on-site staffing`
  VI: `Giảm 50% nhân sự tại điểm check-in`
- EN: `60% faster check-in`
  VI: `Rút ngắn 60% thời gian check-in`

These cards must feel like proof, not decoration.

---

## 7.4 Selected Case — DigitalizeLabs

This must be the most prominent content block on the page.

### Visual intent
Treat this section as the flagship case report.
It should be larger and more detailed than the supporting projects.

### Required subsections
- Context
- Role
- What I Did
- Outcome
- Links

### English copy baseline
**Section label:** `Selected Case`

**Project name:** `DigitalizeLabs`

**Short descriptor:** `AI-assisted legal document digitization with structured XML outputs and workflow automation.`

**Context:**
`Legal record handling is repetitive, structure-heavy, and costly when processed manually.`

**Role:**
`Founder / Developer / Business Analyst`

**What I Did:**
- `Analyzed user needs and defined functional flows for an AI-based legal document digitization platform.`
- `Designed parsing logic for multiple legal form structures and standardized extracted outputs into XML.`
- `Coordinated testing and deployment to improve system stability and processing consistency.`

**Outcome:**
`Reduced manual data entry workload by 60% while improving processing consistency across document-handling steps.`

**Links:**
- Live site: `https://digitalizelabs.com/`
- GitHub: use project link only if available during implementation; otherwise do not fabricate one

### Vietnamese copy baseline
**Section label:** `Dự án nổi bật`

**Project name:** `DigitalizeLabs`

**Short descriptor:** `Giải pháp số hóa hồ sơ pháp lý có AI hỗ trợ, chuẩn hóa dữ liệu XML và tự động hóa quy trình xử lý.`

**Context:**
`Xử lý hồ sơ pháp lý theo cách thủ công thường lặp lại, nhiều cấu trúc và tốn nguồn lực.`

**Role:**
`Founder / Developer / Business Analyst`

**What I Did:**
- `Phân tích nhu cầu người dùng và xác định functional flow cho nền tảng số hóa hồ sơ pháp lý có tích hợp AI.`
- `Thiết kế logic parsing cho nhiều biểu mẫu pháp lý và chuẩn hóa dữ liệu đầu ra sang XML.`
- `Phối hợp kiểm thử và triển khai để tăng tính ổn định của hệ thống và độ nhất quán khi xử lý dữ liệu.`

**Outcome:**
`Giảm 60% khối lượng nhập liệu thủ công và cải thiện tính nhất quán trong quy trình xử lý hồ sơ.`

**Links:**
- Trang giới thiệu DigitalizeLabs
- GitHub nếu có link xác thực trong quá trình build

---

## 7.5 Supporting Evidence — TIKETIN + PCA

This section should contain two smaller case cards / blocks.
Do not give them the same visual weight as DigitalizeLabs.

### TIKETIN
#### English copy baseline
**Project name:** `TIKETIN`

**Descriptor:** `Event ticketing and QR-based check-in for high-volume operations.`

**Body:**
`Built and integrated the core flow for ticket generation, email confirmation, and real-time validation, supporting events with 400+ attendees while reducing staffing needs by 50% and check-in time by 60%.`

#### Vietnamese copy baseline
**Project name:** `TIKETIN`

**Descriptor:** `Nền tảng bán vé sự kiện và check-in bằng QR cho vận hành số lượng lớn.`

**Body:**
`Xây dựng và tích hợp luồng chính cho phát hành vé, email xác nhận và xác thực theo thời gian thực, hỗ trợ sự kiện với 400+ người tham dự, đồng thời giảm 50% nhu cầu nhân sự và 60% thời gian check-in.`

### PCA Company Services
#### English copy baseline
**Project name:** `PCA Company Services`

**Descriptor:** `Internal automation support across requirement analysis, workflow logic, testing, and reporting operations.`

**Body:**
`Contributed to internal tools for tax simulation and email classification while supporting functional testing, API validation, and process improvement across automation initiatives.`

#### Vietnamese copy baseline
**Project name:** `PCA Company Services`

**Descriptor:** `Hỗ trợ tự động hóa nội bộ qua phân tích yêu cầu, logic workflow, kiểm thử và vận hành báo cáo.`

**Body:**
`Tham gia hỗ trợ các công cụ nội bộ cho tax simulation và email classification, đồng thời thực hiện functional testing, API validation và cải tiến quy trình trong các sáng kiến tự động hóa.`

---

## 7.6 Capability Matrix

### Objective
Show capability categories, not self-scored skill percentages.

### Layout
Use a 2x2 or 4-card grid on desktop.
Stack cleanly on mobile.

### Required categories
#### Business Analysis
- Requirement Elicitation
- Requirement Analysis
- Process Analysis
- Workflow Design
- BRD / SRS
- UML

#### Systems & Data
- Data Mapping
- Data Validation
- API Basics
- SQL Fundamentals
- Integration Support

#### Testing & Validation
- Functional Testing
- API Testing
- UAT Support
- Issue Logging
- Workflow Verification

#### Build Awareness
- Python
- JavaScript
- HTML/CSS
- Postman
- Figma
- Draw.io

### Rule
Do not use progress bars, star ratings, or percentage labels.

---

## 7.7 Experience Snapshot

### Objective
Provide a concise timeline, not a full resume dump.

### Required items
#### PCA Company Services
- EN: `Supported internal automation initiatives across tax simulation, email classification, testing, and workflow validation.`
- VI: `Hỗ trợ các sáng kiến tự động hóa nội bộ liên quan đến tax simulation, email classification, kiểm thử và xác thực workflow.`

#### DigitalizeLabs
- EN: `Built an AI-assisted document digitization workflow that reduced manual input effort by 60%.`
- VI: `Xây dựng workflow số hóa tài liệu có AI hỗ trợ, giúp giảm 60% khối lượng nhập liệu thủ công.`

#### TIKETIN
- EN: `Designed and shipped an event check-in workflow that reduced staffing needs and improved check-in speed at scale.`
- VI: `Thiết kế và triển khai workflow check-in sự kiện giúp giảm nhu cầu nhân sự và tăng tốc độ check-in ở quy mô lớn.`

### Timeline labels
Keep dates concise and clean.

---

## 7.8 Education & Recognition

### Objective
Keep this section brief and high-signal.

### Education items to show
- `Ho Chi Minh City University of Law (HCMUlaw)`
- `Bachelor of Business Administration`
- `Expected 2026`
- `MindX Technology School — IT Business Analyst`

### Recognition items to show
- `First Prize — CLICK Creative Startup Competition 2024`
- `Five Good Student — Academic Year 2023–2024`

### Items to de-emphasize or omit
- Full coursework list
- Full certification dump unless needed for layout balance
- Scholarship can be omitted or shown in a lower-emphasis line

---

## 7.9 Contact / Footer

### Required public links
- Email
- GitHub profile
- Download CV

### LinkedIn handling
- Since the URL is not provided, do one of these:
  - hide LinkedIn completely, or
  - show a disabled placeholder only in development, not in the final public UI

### Footer tone
Minimal and clean.
No social clutter.
No phone number.

---

## 8) Interaction Rules

### Navigation
- Anchor-based smooth scrolling is preferred
- Active section state in nav is a plus
- Header should remain readable over dark backgrounds

### Language toggle
- Toggle must switch visible copy between EN and VI
- English must load first by default
- The switch should not require page navigation
- Use a single source of content data if possible

### Motion
- Minimal motion only
- Small fade / slide / reveal is acceptable
- Avoid heavy parallax, noisy hover effects, or animated backgrounds

### Responsiveness
The site must work cleanly on:
- desktop
- tablet
- mobile

On mobile:
- metrics stack properly
- cards remain readable
- header stays usable
- CTA order remains clear

---

## 9) Implementation Guidance

### Preferred implementation style
Prefer a **simple static architecture**.
Good options:
- plain HTML/CSS/JS
- Vite with static output
- any lightweight framework only if the final result is easy to host on GitHub Pages

### Avoid
- heavy dependencies
- complex runtime requirements
- backend assumptions
- fragile build chains

### Recommended structure
Use something equivalent to:
- `index.html`
- `styles.css`
- `script.js`
- `assets/`
- `README.md`

### Content management
Prefer a single structured content object for EN/VI copy.
Do not duplicate hardcoded markup unnecessarily.

### Assets
Prepare placeholders for:
- portrait image
- CV file

Suggested placeholders:
- `assets/profile-placeholder.jpg`
- `assets/Nguyen-Thanh-Nam-CV.pdf`

### External links
Use these confirmed links:
- GitHub profile: `https://github.com/JutsuKKaisen/`
- DigitalizeLabs: `https://digitalizelabs.com/`

Do not add an unverified LinkedIn URL.

---

## 10) Design Do / Do Not

### Do
- make DigitalizeLabs visually primary
- surface proof metrics early
- use compact, technical section labels
- keep copy tight and outcome-oriented
- make the page feel like a personal benchmark report
- use restrained blue-slate accents
- prioritize clarity over decoration

### Do Not
- do not create a long “About Me” essay near the top
- do not use skill bars
- do not use a loud marketing gradient aesthetic
- do not overuse animation
- do not include fake testimonials
- do not expose the phone number
- do not invent missing employers, links, metrics, or tools
- do not style the page like a consumer SaaS landing page
- do not make TIKETIN or PCA overshadow DigitalizeLabs

---

## 11) Acceptance Criteria

The implementation is acceptable only if all conditions below are met:

### Content
- The public title shown is **IT Business Analyst**
- The site clearly centers on **DigitalizeLabs**
- The 4 proof metrics are visible near the top
- Phone number is hidden
- GitHub link is correct
- DigitalizeLabs link is correct
- English is the default language
- Vietnamese can be toggled without leaving the page

### Design
- The page feels dark, technical, modular, and benchmark-like
- The page does not look like a generic resume template
- The page does not look like a Grapuco clone
- The accent reads as blue-slate, not green-primary
- Cards, nav, and metrics feel cohesive

### UX
- The page is responsive
- CTAs are visible and clear
- Typography is readable
- Section hierarchy is obvious
- The selected case is visually dominant

### Technical
- Output is static and GitHub Pages compatible
- No backend dependency exists
- All links work
- Language toggle works
- Code is organized and maintainable

---

## 12) Optional Enhancements

These are allowed only if they do not compromise simplicity:
- subtle section reveal on scroll
- active nav highlight based on viewport section
- small inline icons for section labels
- tasteful hover states on cards and CTAs
- a tiny metadata row for role / location / stack summary

These are optional, not required.

---

## 13) Final Output Expectation for the Agent

Deliver:
- source code for the one-page static site
- bilingual EN/VI content implemented
- placeholder portrait support
- CV download hook/placeholders
- GitHub Pages-ready structure
- a short README with run/build/publish instructions

Do **not**:
- deploy the site
- ask for unnecessary design clarification if this document already answers it
- replace the positioning with a different role
- publish private information

---

## 14) One-Sentence Creative North Star

Build a **dark, bilingual, benchmark-style IT Business Analyst portfolio** that presents Nguyen Thanh Nam as a **systems-minded analyst with real execution evidence**, led by **DigitalizeLabs** as the flagship case and designed for **GitHub Pages static hosting**.
