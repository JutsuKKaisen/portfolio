const content = {
  en: {
    nav: {
      overview: "Overview",
      case: "Case",
      evidence: "Projects",
      skills: "Skills",
      experience: "Experience",
      contact: "Contact"
    },
    header: {
      download: "Download CV"
    },
    hero: {
      eyebrow: "IT Business Analyst Portfolio",
      name: "Nguyen Thanh Nam",
      role: "IT Business Analyst",
      positioning: "Turning requirements into clear workflows and testable delivery logic.",
      body: "I translate business needs into workflows, test logic, and rollout support for practical digital products.",
      reportLine: "Requirements -> Delivery",
      meta: [
        "BA + testing",
        "SQL, Python, Postman"
      ],
      actions: {
        primary: "View Selected Case",
        secondary: "Download CV",
        tertiary: "GitHub"
      }
    },
    selectedCase: {
      label: "Selected Case",
      title: "DigitalizeLabs",
      descriptor: "AI-assisted legal document digitization designed to standardize extraction and reduce manual handling.",
      contextLabel: "Context",
      context: "Manual legal record handling is repetitive, structure-heavy, and difficult to scale with consistency.",
      roleLabel: "Role",
      role: "Founder / Developer / Business Analyst",
      workLabel: "Contribution",
      work: [
        "Defined user flows and functional logic for an AI-assisted legal document digitization workflow.",
        "Mapped parsing rules for multiple legal form structures and standardized outputs into XML.",
        "Coordinated testing and deployment to improve processing stability and consistency."
      ],
      outcomeLabel: "Measured Outcome",
      outcome: "Reduced manual data entry by 60% and improved consistency across document-processing steps.",
      linksLabel: "Links",
      links: [
        {
          title: "Live Site",
          description: "digitalizelabs.com",
          href: "https://digitalizelabs.com/",
          icon: "arrow_outward"
        }
      ]
    },
    evidence: {
      label: "Projects",
      title: "Projects across event operations and internal automation.",
      intro: "TIKETIN and PCA show the same analysis-to-delivery approach applied in different operating environments.",
      items: [
        {
          tag: "Project",
          name: "TIKETIN",
          descriptor: "Event ticketing and QR-based check-in for high-volume operations.",
          body: "Built and integrated the core flow for ticket generation, email confirmation, and real-time validation, supporting events with 400+ attendees while reducing staffing needs by 50% and check-in time by 60%.",
          slug: "tiketin",
          detailUrl: "projects/tiketin.html",
          brdUrl: "assets/brd/tiketin-brd.html",
          cta: "View Project Detail"
        },
        {
          tag: "Project",
          name: "PCA Company Services",
          descriptor: "Internal automation work across requirement analysis, workflow logic, testing, and reporting.",
          body: "Worked on internal tools for tax simulation and email classification, with functional testing, API validation, and process refinement across automation initiatives."
        }
      ]
    },
    skills: {
      label: "Skills",
      title: "Core skills behind analysis, testing, and delivery.",
      intro: "Curated to the strongest business analysis, workflow, validation, and tool signals in this portfolio.",
      rows: [
        {
          title: "Analysis",
          duration: 34,
          delay: -4,
          items: [
            {
              label: "Requirement Analysis"
            },
            {
              label: "BRD / SRS"
            },
            {
              label: "UML"
            },
            {
              label: "Process Analysis"
            }
          ]
        },
        {
          title: "Workflow",
          duration: 38,
          delay: -11,
          items: [
            {
              label: "Workflow Design"
            },
            {
              label: "User Flow"
            },
            {
              label: "Process Mapping"
            },
            {
              label: "Data Mapping"
            }
          ]
        },
        {
          title: "Testing",
          duration: 42,
          delay: -17,
          items: [
            {
              label: "Functional Testing"
            },
            {
              label: "API Testing"
            },
            {
              label: "UAT Support"
            },
            {
              label: "Issue Logging"
            }
          ]
        },
        {
          title: "Tools",
          duration: 46,
          delay: -23,
          items: [
            {
              label: "Python",
              icon: "python"
            },
            {
              label: "SQL",
              icon: "sql"
            },
            {
              label: "Postman",
              icon: "postman"
            },
            {
              label: "Figma",
              icon: "figma"
            },
            {
              label: "Draw.io",
              icon: "drawio"
            }
          ]
        }
      ]
    },
    experience: {
      label: "Experience",
      title: "Projects delivered across product, operations, and internal tooling.",
      items: [
        {
          label: "Internal Automation",
          title: "PCA Company Services",
          body: "Supported internal automation initiatives across tax simulation, email classification, testing, and workflow validation."
        },
        {
          label: "Flagship Product",
          title: "DigitalizeLabs",
          body: "Built an AI-assisted document digitization workflow that reduced manual input effort by 60%."
        },
        {
          label: "Event Platform",
          title: "TIKETIN",
          body: "Designed and shipped an event check-in workflow that reduced staffing needs and improved check-in speed at scale."
        }
      ]
    },
    education: {
      label: "Education & Recognition",
      title: "Education and recognition kept concise.",
      educationTitle: "Education",
      recognitionTitle: "Recognition",
      educationItems: [
        "Ho Chi Minh City University of Law (HCMUlaw)",
        "Bachelor of Business Administration",
        "Expected 2026",
        "MindX Technology School — IT Business Analyst"
      ],
      recognitionItems: [
        "First Prize — CLICK Creative Startup Competition 2024",
        "Five Good Student — Academic Year 2023–2024"
      ]
    },
    contact: {
      label: "Contact",
      title: "Available for IT Business Analyst opportunities with strong execution scope.",
      body: "Contact is kept simple: email, GitHub, and CV download.",
      links: [
        {
          label: "Email",
          value: "namnguyen.workinghard@gmail.com",
          href: "mailto:namnguyen.workinghard@gmail.com",
          icon: "mail"
        },
        {
          label: "GitHub",
          value: "github.com/JutsuKKaisen",
          href: "https://github.com/JutsuKKaisen/",
          icon: "code"
        }
      ],
      actions: {
        download: "Download CV",
        case: "Review DigitalizeLabs"
      },
      footer: "Static bilingual portfolio built for GitHub Pages."
    }
  },
  vi: {
    nav: {
      overview: "Tổng quan",
      case: "Dự án chính",
      evidence: "Dự án",
      skills: "Kỹ năng",
      experience: "Kinh nghiệm",
      contact: "Liên hệ"
    },
    header: {
      download: "Tải CV"
    },
    hero: {
      eyebrow: "Portfolio IT Business Analyst",
      name: "Nguyễn Thành Nam",
      role: "IT Business Analyst",
      positioning: "Chuyển yêu cầu thành workflow rõ ràng và logic có thể kiểm thử.",
      body: "Tôi phân tích yêu cầu, thiết kế workflow, kiểm thử và phối hợp triển khai cho các sản phẩm số thực tế.",
      reportLine: "Yêu cầu -> Triển khai",
      meta: [
        "BA + kiểm thử",
        "SQL, Python, Postman"
      ],
      actions: {
        primary: "Xem dự án chính",
        secondary: "Tải CV",
        tertiary: "GitHub"
      }
    },
    selectedCase: {
      label: "Dự án nổi bật",
      title: "DigitalizeLabs",
      descriptor: "Giải pháp số hóa hồ sơ pháp lý có AI hỗ trợ, giúp chuẩn hóa trích xuất dữ liệu và giảm xử lý thủ công.",
      contextLabel: "Bối cảnh",
      context: "Xử lý hồ sơ pháp lý thủ công lặp lại, nhiều cấu trúc và khó đảm bảo tính nhất quán khi mở rộng.",
      roleLabel: "Vai trò",
      role: "Founder / Developer / Business Analyst",
      workLabel: "Đóng góp",
      work: [
        "Xác định user flow và functional logic cho quy trình số hóa hồ sơ pháp lý có AI hỗ trợ.",
        "Thiết kế parsing rules cho nhiều biểu mẫu pháp lý và chuẩn hóa dữ liệu đầu ra sang XML.",
        "Phối hợp kiểm thử và triển khai để tăng độ ổn định và tính nhất quán khi xử lý."
      ],
      outcomeLabel: "Kết quả đo lường",
      outcome: "Giảm 60% khối lượng nhập liệu thủ công và tăng độ nhất quán trong các bước xử lý hồ sơ.",
      linksLabel: "Liên kết",
      links: [
        {
          title: "Trang giới thiệu",
          description: "digitalizelabs.com",
          href: "https://digitalizelabs.com/",
          icon: "arrow_outward"
        }
      ]
    },
    evidence: {
      label: "Dự án",
      title: "Các dự án trong vận hành sự kiện và tự động hóa nội bộ.",
      intro: "TIKETIN và PCA cho thấy cùng một cách làm: từ phân tích đến triển khai trong các bối cảnh vận hành khác nhau.",
      items: [
        {
          tag: "Dự án",
          name: "TIKETIN",
          descriptor: "Nền tảng bán vé sự kiện và check-in bằng QR cho vận hành số lượng lớn.",
          body: "Xây dựng và tích hợp luồng chính cho phát hành vé, email xác nhận và xác thực theo thời gian thực, hỗ trợ sự kiện với 400+ người tham dự, đồng thời giảm 50% nhu cầu nhân sự và 60% thời gian check-in.",
          slug: "tiketin",
          detailUrl: "projects/tiketin.html",
          brdUrl: "assets/brd/tiketin-brd.html",
          cta: "Xem chi tiết dự án"
        },
        {
          tag: "Dự án",
          name: "PCA Company Services",
          descriptor: "Công việc tự động hóa nội bộ bao gồm phân tích yêu cầu, logic workflow, kiểm thử và vận hành báo cáo.",
          body: "Tham gia các công cụ nội bộ cho tax simulation và email classification, đồng thời thực hiện functional testing, API validation và tinh chỉnh quy trình trong các sáng kiến tự động hóa."
        }
      ]
    },
    skills: {
      label: "Kỹ năng",
      title: "Các kỹ năng cốt lõi cho phân tích, kiểm thử và triển khai.",
      intro: "Chỉ giữ lại những tín hiệu mạnh nhất về BA, workflow, kiểm thử và công cụ hỗ trợ triển khai.",
      rows: [
        {
          title: "Phân tích",
          duration: 34,
          delay: -4,
          items: [
            {
              label: "Phân tích yêu cầu"
            },
            {
              label: "BRD / SRS"
            },
            {
              label: "UML"
            },
            {
              label: "Phân tích quy trình"
            }
          ]
        },
        {
          title: "Workflow",
          duration: 38,
          delay: -11,
          items: [
            {
              label: "Thiết kế workflow"
            },
            {
              label: "User Flow"
            },
            {
              label: "Sơ đồ quy trình"
            },
            {
              label: "Ánh xạ dữ liệu"
            }
          ]
        },
        {
          title: "Kiểm thử",
          duration: 42,
          delay: -17,
          items: [
            {
              label: "Kiểm thử chức năng"
            },
            {
              label: "Xác thực API"
            },
            {
              label: "Hỗ trợ UAT"
            },
            {
              label: "Ghi nhận lỗi"
            }
          ]
        },
        {
          title: "Công cụ",
          duration: 46,
          delay: -23,
          items: [
            {
              label: "Python",
              icon: "python"
            },
            {
              label: "SQL",
              icon: "sql"
            },
            {
              label: "Postman",
              icon: "postman"
            },
            {
              label: "Figma",
              icon: "figma"
            },
            {
              label: "Draw.io",
              icon: "drawio"
            }
          ]
        }
      ]
    },
    experience: {
      label: "Kinh nghiệm",
      title: "Các dự án đã triển khai trong sản phẩm, vận hành và công cụ nội bộ.",
      items: [
        {
          label: "Tự động hóa nội bộ",
          title: "PCA Company Services",
          body: "Hỗ trợ các sáng kiến tự động hóa nội bộ liên quan đến tax simulation, email classification, kiểm thử và xác thực workflow."
        },
        {
          label: "Dự án chủ lực",
          title: "DigitalizeLabs",
          body: "Xây dựng workflow số hóa tài liệu có AI hỗ trợ, giúp giảm 60% khối lượng nhập liệu thủ công."
        },
        {
          label: "Nền tảng sự kiện",
          title: "TIKETIN",
          body: "Thiết kế và triển khai workflow check-in sự kiện giúp giảm nhu cầu nhân sự và tăng tốc độ check-in ở quy mô lớn."
        }
      ]
    },
    education: {
      label: "Học vấn và ghi nhận",
      title: "Học vấn và ghi nhận được giữ gọn, đúng trọng tâm.",
      educationTitle: "Học vấn",
      recognitionTitle: "Ghi nhận",
      educationItems: [
        "Ho Chi Minh City University of Law (HCMUlaw)",
        "Cử nhân Quản trị Kinh doanh",
        "Dự kiến 2026",
        "MindX Technology School — IT Business Analyst"
      ],
      recognitionItems: [
        "Giải Nhất — CLICK Creative Startup Competition 2024",
        "Sinh viên 5 tốt — Năm học 2023–2024"
      ]
    },
    contact: {
      label: "Liên hệ",
      title: "Sẵn sàng cho các cơ hội IT Business Analyst có phạm vi thực thi rõ ràng.",
      body: "Thông tin liên hệ được giữ gọn: email, GitHub và CV.",
      links: [
        {
          label: "Email",
          value: "namnguyen.workinghard@gmail.com",
          href: "mailto:namnguyen.workinghard@gmail.com",
          icon: "mail"
        },
        {
          label: "GitHub",
          value: "github.com/JutsuKKaisen",
          href: "https://github.com/JutsuKKaisen/",
          icon: "code"
        }
      ],
      actions: {
        download: "Tải CV",
        case: "Xem DigitalizeLabs"
      },
      footer: "Portfolio song ngữ tĩnh, tối ưu cho GitHub Pages."
    }
  }
};

const sectionIcons = {
  case: "deployed_code",
  evidence: "fact_check",
  skills: "grid_view",
  experience: "schedule",
  education: "workspace_premium",
  contact: "alternate_email"
};

const state = {
  language: "en"
};

const ids = {
  hero: document.getElementById("overview"),
  case: document.getElementById("case"),
  evidence: document.getElementById("evidence"),
  skills: document.getElementById("skills"),
  experience: document.getElementById("experience"),
  education: document.getElementById("education"),
  contact: document.getElementById("contact")
};

const menuToggle = document.querySelector(".menu-toggle");
const headerPanel = document.getElementById("site-nav");
const languageButtons = document.querySelectorAll("[data-language]");
const navLinks = document.querySelectorAll(".site-nav a");
const headerDownload = document.querySelector(".header-download");

function icon(name, className = "button-icon") {
  return `<span class="material-symbols-outlined ${className}" aria-hidden="true">${name}</span>`;
}

const skillIconSvg = {
  default: `
    <svg viewBox="0 0 24 24" focusable="false">
      <rect x="5" y="5" width="14" height="14" rx="4"></rect>
      <path d="M9 12h6"></path>
    </svg>
  `,
  requirements: `
    <svg viewBox="0 0 24 24" focusable="false">
      <rect x="5" y="4.5" width="14" height="15" rx="3"></rect>
      <path d="M8 8h8M8 12h8M8 16h5"></path>
    </svg>
  `,
  process: `
    <svg viewBox="0 0 24 24" focusable="false">
      <rect x="4" y="5" width="6" height="4.5" rx="1.5"></rect>
      <rect x="14" y="14.5" width="6" height="4.5" rx="1.5"></rect>
      <path d="M10 7.25h4a2 2 0 0 1 2 2V11M14 16.75h-4a2 2 0 0 1-2-2V13"></path>
    </svg>
  `,
  document: `
    <svg viewBox="0 0 24 24" focusable="false">
      <path d="M8 4.5h6l4 4v9a2 2 0 0 1-2 2H8a2 2 0 0 1-2-2v-11a2 2 0 0 1 2-2z"></path>
      <path d="M14 4.5v4h4M9 12h6M9 15.5h6"></path>
    </svg>
  `,
  uml: `
    <svg viewBox="0 0 24 24" focusable="false">
      <rect x="4.5" y="5" width="6" height="4.5" rx="1.3"></rect>
      <rect x="13.5" y="5" width="6" height="4.5" rx="1.3"></rect>
      <rect x="9" y="14.5" width="6" height="4.5" rx="1.3"></rect>
      <path d="M10.5 7.25h3M12 9.5v5"></path>
    </svg>
  `,
  userFlow: `
    <svg viewBox="0 0 24 24" focusable="false">
      <circle cx="7" cy="7" r="2.5"></circle>
      <circle cx="17" cy="7" r="2.5"></circle>
      <circle cx="12" cy="17" r="2.5"></circle>
      <path d="M9.3 8.1l5.4 0M8.2 9l2.6 5.1M15.8 9l-2.6 5.1"></path>
    </svg>
  `,
  workflow: `
    <svg viewBox="0 0 24 24" focusable="false">
      <rect x="4" y="6" width="6" height="4.5" rx="1.5"></rect>
      <path d="M10 8.25h5"></path>
      <path d="M13 5.75L15.5 8.25 13 10.75"></path>
      <rect x="14" y="13.5" width="6" height="4.5" rx="1.5"></rect>
      <path d="M12 10.5v5.25h2"></path>
    </svg>
  `,
  checklist: `
    <svg viewBox="0 0 24 24" focusable="false">
      <rect x="5" y="4.5" width="14" height="15" rx="3"></rect>
      <path d="M8 9l1.5 1.5L12 8M13.5 9h3M8 14l1.5 1.5L12 13M13.5 14h3"></path>
    </svg>
  `,
  handoff: `
    <svg viewBox="0 0 24 24" focusable="false">
      <path d="M7 9h5a2 2 0 0 1 0 4H9"></path>
      <path d="M10 7l-3 2 3 2"></path>
      <path d="M17 15h-5a2 2 0 0 1 0-4h3"></path>
      <path d="M14 13l3 2-3 2"></path>
    </svg>
  `,
  functionalTest: `
    <svg viewBox="0 0 24 24" focusable="false">
      <rect x="5" y="5" width="14" height="14" rx="3"></rect>
      <path d="M8.5 12l2 2 5-5"></path>
    </svg>
  `,
  api: `
    <svg viewBox="0 0 24 24" focusable="false">
      <circle cx="7" cy="12" r="2.5"></circle>
      <circle cx="17" cy="7" r="2.5"></circle>
      <circle cx="17" cy="17" r="2.5"></circle>
      <path d="M9.4 11l5.2-2.9M9.4 13l5.2 2.9"></path>
    </svg>
  `,
  uat: `
    <svg viewBox="0 0 24 24" focusable="false">
      <circle cx="9" cy="9" r="2.5"></circle>
      <circle cx="15.5" cy="10.5" r="2"></circle>
      <path d="M6.5 17c.8-2 2.2-3 4.5-3s3.7 1 4.5 3"></path>
      <path d="M15.5 16l1.5 1.5L20 14.5"></path>
    </svg>
  `,
  bug: `
    <svg viewBox="0 0 24 24" focusable="false">
      <path d="M9 8.5a3 3 0 1 1 6 0"></path>
      <rect x="8" y="8.5" width="8" height="8" rx="4"></rect>
      <path d="M5.5 10.5h2.5M16 10.5h2.5M5.5 14h2.5M16 14h2.5M8.5 6 7 4.5M15.5 6 17 4.5"></path>
    </svg>
  `,
  sql: `
    <svg viewBox="0 0 24 24" focusable="false">
      <ellipse cx="12" cy="7" rx="5.5" ry="2.5"></ellipse>
      <path d="M6.5 7v6c0 1.4 2.5 2.5 5.5 2.5s5.5-1.1 5.5-2.5V7"></path>
      <path d="M6.5 10c0 1.4 2.5 2.5 5.5 2.5s5.5-1.1 5.5-2.5"></path>
    </svg>
  `,
  mapping: `
    <svg viewBox="0 0 24 24" focusable="false">
      <rect x="4" y="6" width="6" height="4.5" rx="1.5"></rect>
      <rect x="14" y="6" width="6" height="4.5" rx="1.5"></rect>
      <rect x="9" y="14.5" width="6" height="4.5" rx="1.5"></rect>
      <path d="M7 10.5v3M17 10.5v3M7 13.5h10"></path>
    </svg>
  `,
  xml: `
    <svg viewBox="0 0 24 24" focusable="false">
      <path d="M9 7 5.5 12 9 17M15 7l3.5 5-3.5 5M12.5 6l-1 12"></path>
    </svg>
  `,
  integration: `
    <svg viewBox="0 0 24 24" focusable="false">
      <rect x="4.5" y="5" width="6" height="6" rx="2"></rect>
      <rect x="13.5" y="13" width="6" height="6" rx="2"></rect>
      <path d="M10.5 8h3a2 2 0 0 1 2 2v3"></path>
    </svg>
  `,
  python: `
    <svg viewBox="0 0 24 24" focusable="false">
      <path d="M9 5.5h4a3 3 0 0 1 3 3v2.5H10a2 2 0 0 0-2 2v1.5H6.5A2.5 2.5 0 0 1 4 12V8.5a3 3 0 0 1 3-3z"></path>
      <path d="M15 18.5h-4a3 3 0 0 1-3-3V13h6a2 2 0 0 0 2-2V9.5h1.5A2.5 2.5 0 0 1 20 12v3.5a3 3 0 0 1-3 3z"></path>
      <circle cx="9" cy="8.4" r=".8" fill="currentColor" stroke="none"></circle>
      <circle cx="15" cy="15.6" r=".8" fill="currentColor" stroke="none"></circle>
    </svg>
  `,
  postman: `
    <svg viewBox="0 0 24 24" focusable="false">
      <circle cx="12" cy="12" r="6.5"></circle>
      <path d="M9 12h6M12 9l3 3-3 3"></path>
    </svg>
  `,
  figma: `
    <svg viewBox="0 0 24 24" focusable="false">
      <circle cx="9" cy="6.5" r="2.5"></circle>
      <circle cx="9" cy="12" r="2.5"></circle>
      <circle cx="9" cy="17.5" r="2.5"></circle>
      <circle cx="14.5" cy="6.5" r="2.5"></circle>
      <path d="M12 12a2.5 2.5 0 1 1 5 0v2.8a2.5 2.5 0 0 1-5 0z"></path>
    </svg>
  `,
  drawio: `
    <svg viewBox="0 0 24 24" focusable="false">
      <path d="M7 6.5 9.5 9 7 11.5 4.5 9 7 6.5z"></path>
      <rect x="13.5" y="6.5" width="5" height="5" rx="1.5"></rect>
      <circle cx="12" cy="16.5" r="2.5"></circle>
      <path d="M9.5 9H13.5M17 11.5l-3.5 3.5M9.8 14.7l-1.7-1.7"></path>
    </svg>
  `,
  javascript: `
    <svg viewBox="0 0 24 24" focusable="false">
      <rect x="5" y="5" width="14" height="14" rx="3"></rect>
      <path d="M10 8v6a2 2 0 0 1-2 2M14 10c.6-.7 1.3-1 2.1-1 1.1 0 1.9.6 1.9 1.5 0 .9-.7 1.3-1.8 1.7-1 .3-1.7.7-1.7 1.7 0 .9.8 1.6 2 1.6.8 0 1.5-.3 2.1-1"></path>
    </svg>
  `,
  htmlcss: `
    <svg viewBox="0 0 24 24" focusable="false">
      <path d="M8.5 7 5 12l3.5 5M15.5 7 19 12l-3.5 5M13.5 5l-3 14"></path>
    </svg>
  `
};

function renderSkillIcon(name) {
  return `<span class="skill-icon-shell" aria-hidden="true">${skillIconSvg[name] || skillIconSvg.default}</span>`;
}

function renderSkillItems(items, isClone = false) {
  return `
    <ul class="skills-chip-list" ${isClone ? 'aria-hidden="true"' : ""}>
      ${items.map((item) => `
        <li class="skills-chip ${item.icon ? "skills-chip-tool" : "skills-chip-text"}">
          ${item.icon ? renderSkillIcon(item.icon) : '<span class="skills-chip-dot" aria-hidden="true"></span>'}
          <span>${item.label}</span>
        </li>
      `).join("")}
    </ul>
  `;
}

function renderList(items, className) {
  return `
    <ul class="${className}">
      ${items.map((item) => `<li>${item}</li>`).join("")}
    </ul>
  `;
}

function renderSectionHeader(label, title, intro = "", iconName = "deployed_code") {
  return `
    <div class="section-header reveal">
      <div>
        <p class="section-kicker">${icon(iconName, "section-icon")}${label}</p>
        <h2 class="section-title">${title}</h2>
        ${intro ? `<p class="section-intro">${intro}</p>` : ""}
      </div>
    </div>
  `;
}

function renderHero(copy) {
  ids.hero.innerHTML = `
    <div class="hero-shell">
      <article class="hero-content reveal">
        <p class="section-kicker">${icon("neurology", "section-icon")}${copy.hero.eyebrow}</p>
        <h1 class="hero-name">${copy.hero.name}</h1>
        <div class="hero-role-row">
          <span class="role-pill">${copy.hero.role}</span>
          <span class="report-note">${copy.hero.reportLine}</span>
        </div>
        <p class="hero-lead">${copy.hero.positioning}</p>
        <p class="hero-body">${copy.hero.body}</p>
        <div class="hero-meta">
          ${copy.hero.meta.map((item) => `<span class="meta-chip">${item}</span>`).join("")}
        </div>
        <div class="hero-actions">
          <a class="button button-primary" href="#case">${copy.hero.actions.primary}${icon("arrow_outward")}</a>
          <a class="button button-secondary" href="assets/Nguyen-Thanh-Nam-CV.pdf" download>${copy.hero.actions.secondary}${icon("download")}</a>
          <a class="button button-tertiary" href="https://github.com/JutsuKKaisen/" target="_blank" rel="noreferrer">${copy.hero.actions.tertiary}${icon("code")}</a>
        </div>
      </article>

      <aside class="hero-portrait reveal">
        <div class="portrait-frame">
          <img src="assets/profile-placeholder.jpg" alt="Nguyen Thanh Nam">
        </div>
      </aside>
    </div>
  `;
}

function renderSelectedCase(copy) {
  ids.case.innerHTML = `
    <div class="section-shell">
      ${renderSectionHeader(copy.selectedCase.label, copy.selectedCase.title, copy.selectedCase.descriptor, sectionIcons.case)}
      <article class="case-feature reveal">
        <div class="case-topline">
          <div>
            <p class="section-kicker">${icon(sectionIcons.case, "section-icon")}${copy.selectedCase.label}</p>
            <h3 class="case-project">${copy.selectedCase.title}</h3>
            <p class="case-descriptor">${copy.selectedCase.descriptor}</p>
          </div>
          <div class="case-outcome-chip">
            <strong>${copy.selectedCase.outcomeLabel}</strong>
            <span>${copy.selectedCase.outcome}</span>
          </div>
        </div>

        <div class="case-grid">
          <div class="case-panel">
            <h4 class="subhead">${copy.selectedCase.contextLabel}</h4>
            <p class="case-body">${copy.selectedCase.context}</p>

            <h4 class="subhead">${copy.selectedCase.roleLabel}</h4>
            <p class="case-body">${copy.selectedCase.role}</p>

            <h4 class="subhead">${copy.selectedCase.workLabel}</h4>
            ${renderList(copy.selectedCase.work, "detail-list")}
          </div>

          <div class="case-panel">
            <h4 class="subhead">${copy.selectedCase.outcomeLabel}</h4>
            <p class="case-body">${copy.selectedCase.outcome}</p>

            <h4 class="subhead">${copy.selectedCase.linksLabel}</h4>
            <div class="case-links">
              ${copy.selectedCase.links.map((link) => `
                <a class="link-item" href="${link.href}" target="_blank" rel="noreferrer">
                  ${icon(link.icon, "link-icon")}
                  <div class="link-copy">
                    <strong>${link.title}</strong>
                    <span>${link.description}</span>
                  </div>
                </a>
              `).join("")}
            </div>
          </div>
        </div>
      </article>
    </div>
  `;
}

function renderEvidence(copy) {
  ids.evidence.innerHTML = `
    <div class="section-shell">
      ${renderSectionHeader(copy.evidence.label, copy.evidence.title, copy.evidence.intro, sectionIcons.evidence)}
      <div class="evidence-grid">
        ${copy.evidence.items.map((item) => `
          <article class="case-card reveal">
            <div class="case-tag">${icon("subdirectory_arrow_right", "section-icon")}${item.tag}</div>
            <h3>${item.name}</h3>
            <p class="case-body"><strong>${item.descriptor}</strong></p>
            <p class="evidence-copy">${item.body}</p>
            ${item.detailUrl ? `
              <div class="evidence-actions">
                <a class="button button-secondary evidence-button" href="${item.detailUrl}" data-project-slug="${item.slug || ""}">
                  ${item.cta}${icon("arrow_outward")}
                </a>
              </div>
            ` : ""}
          </article>
        `).join("")}
      </div>
    </div>
  `;
}

function renderSkills(copy) {
  ids.skills.innerHTML = `
    <div class="section-shell">
      ${renderSectionHeader(copy.skills.label, copy.skills.title, copy.skills.intro, sectionIcons.skills)}
      <div class="skills-marquee-shell reveal">
        ${copy.skills.rows.map((row) => `
          <article class="skills-row reveal">
            <div class="skills-row-label">
              <span class="skills-row-title">${row.title}</span>
            </div>
            <div class="skills-row-track">
              <div
                class="skills-marquee"
                style="--marquee-duration:${row.duration}s; --marquee-delay:${row.delay}s;"
              >
                ${renderSkillItems(row.items)}
                ${renderSkillItems(row.items, true)}
              </div>
            </div>
          </article>
        `).join("")}
      </div>
    </div>
  `;
}

function renderExperience(copy) {
  ids.experience.innerHTML = `
    <div class="section-shell">
      ${renderSectionHeader(copy.experience.label, copy.experience.title, "", sectionIcons.experience)}
      <div class="timeline-grid">
        ${copy.experience.items.map((item) => `
          <article class="timeline-item reveal">
            <div class="timeline-label">${icon("schedule", "section-icon")}${item.label}</div>
            <h3>${item.title}</h3>
            <p class="timeline-copy">${item.body}</p>
          </article>
        `).join("")}
      </div>
    </div>
  `;
}

function renderEducation(copy) {
  ids.education.innerHTML = `
    <div class="section-shell">
      ${renderSectionHeader(copy.education.label, copy.education.title, "", sectionIcons.education)}
      <div class="education-grid">
        <article class="education-panel reveal">
          <h3>${copy.education.educationTitle}</h3>
          ${renderList(copy.education.educationItems, "education-list")}
        </article>
        <article class="education-panel reveal">
          <h3>${copy.education.recognitionTitle}</h3>
          ${renderList(copy.education.recognitionItems, "education-list")}
        </article>
      </div>
    </div>
  `;
}

function renderContact(copy) {
  ids.contact.innerHTML = `
    <div class="footer-panel reveal">
      <div class="contact-grid">
        <div>
          <p class="section-kicker">${icon(sectionIcons.contact, "section-icon")}${copy.contact.label}</p>
          <h2 class="section-title">${copy.contact.title}</h2>
          <p class="footer-copy">${copy.contact.body}</p>
          <div class="footer-meta">${copy.contact.footer}</div>
        </div>

        <div class="footer-links">
          ${copy.contact.links.map((item) => `
            <a class="footer-card" href="${item.href}" ${item.href.startsWith("http") ? 'target="_blank" rel="noreferrer"' : ""}>
              <span class="footer-link-label">${icon(item.icon, "section-icon")}${item.label}</span>
              <span class="footer-link-value">${item.value}</span>
            </a>
          `).join("")}

          <div class="footer-actions">
            <a class="button button-primary" href="assets/Nguyen-Thanh-Nam-CV.pdf" download>${copy.contact.actions.download}${icon("download")}</a>
            <a class="button button-secondary" href="#case">${copy.contact.actions.case}${icon("arrow_outward")}</a>
          </div>
        </div>
      </div>
    </div>
  `;
}

function updateNavText(copy) {
  navLinks.forEach((link) => {
    const key = link.dataset.navKey;
    link.textContent = copy.nav[key];
  });

  headerDownload.textContent = copy.header.download;
}

function applyLanguage(language) {
  state.language = language;
  const copy = content[language];

  document.documentElement.lang = language;
  document.body.dataset.language = language;

  renderHero(copy);
  renderSelectedCase(copy);
  renderEvidence(copy);
  renderSkills(copy);
  renderExperience(copy);
  renderEducation(copy);
  renderContact(copy);
  updateNavText(copy);
  refreshRevealObserver();
  refreshActiveNav();
  bindHeroHeightSync();
}

function refreshActiveNav() {
  if (sectionObserver) {
    sectionObserver.disconnect();
  }

  const sections = document.querySelectorAll("main section[id], footer[id]");
  sectionObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        const link = document.querySelector(`.site-nav a[href="#${entry.target.id}"]`);
        if (!link) {
          return;
        }

        if (entry.isIntersecting) {
          navLinks.forEach((nav) => nav.classList.remove("is-active"));
          link.classList.add("is-active");
        }
      });
    },
    {
      rootMargin: "-30% 0px -55% 0px",
      threshold: 0.02
    }
  );

  sections.forEach((section) => sectionObserver.observe(section));
}

let revealObserver;
let sectionObserver;
let heroHeightFrame;
let heroHeightObserver;

function refreshRevealObserver() {
  if (revealObserver) {
    revealObserver.disconnect();
  }

  revealObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          revealObserver.unobserve(entry.target);
        }
      });
    },
    {
      threshold: 0.16
    }
  );

  document.querySelectorAll(".reveal").forEach((element) => {
    revealObserver.observe(element);
  });
}

function syncHeroHeight() {
  const heroShell = document.querySelector(".hero-shell");
  const heroPortrait = document.querySelector(".hero-portrait");
  const portraitImage = heroPortrait?.querySelector("img");

  if (!heroShell || !heroPortrait) {
    return;
  }

  if (portraitImage?.naturalWidth && portraitImage?.naturalHeight) {
    heroShell.style.setProperty(
      "--hero-portrait-ratio",
      `${portraitImage.naturalWidth} / ${portraitImage.naturalHeight}`
    );
  }

  if (window.innerWidth <= 1080) {
    heroShell.style.removeProperty("--hero-portrait-height");
    return;
  }

  heroShell.style.removeProperty("--hero-portrait-height");
  const portraitHeight = Math.ceil(heroPortrait.getBoundingClientRect().height);

  if (portraitHeight > 0) {
    heroShell.style.setProperty("--hero-portrait-height", `${portraitHeight}px`);
  }
}

function queueHeroHeightSync() {
  if (heroHeightFrame) {
    cancelAnimationFrame(heroHeightFrame);
  }

  heroHeightFrame = requestAnimationFrame(() => {
    syncHeroHeight();
  });
}

function bindHeroHeightSync() {
  const heroPortrait = document.querySelector(".hero-portrait");
  const portraitImage = heroPortrait?.querySelector("img");

  if (heroHeightObserver) {
    heroHeightObserver.disconnect();
  }

  queueHeroHeightSync();

  if (!heroPortrait || !portraitImage) {
    return;
  }

  if (!portraitImage.complete) {
    portraitImage.addEventListener("load", queueHeroHeightSync, { once: true });
  }

  if ("ResizeObserver" in window) {
    heroHeightObserver = new ResizeObserver(() => {
      queueHeroHeightSync();
    });

    heroHeightObserver.observe(heroPortrait);
    heroHeightObserver.observe(portraitImage);
  }
}

function closeMenu() {
  headerPanel.classList.remove("is-open");
  menuToggle.setAttribute("aria-expanded", "false");
}

menuToggle.addEventListener("click", () => {
  const isOpen = headerPanel.classList.toggle("is-open");
  menuToggle.setAttribute("aria-expanded", String(isOpen));
});

languageButtons.forEach((button) => {
  button.addEventListener("click", () => {
    languageButtons.forEach((item) => item.classList.remove("is-active"));
    button.classList.add("is-active");
    applyLanguage(button.dataset.language);
    closeMenu();
  });
});

navLinks.forEach((link) => {
  link.addEventListener("click", () => {
    closeMenu();
  });
});

document.addEventListener("click", (event) => {
  if (window.innerWidth > 860) {
    return;
  }

  const clickedInsideHeader = event.target.closest(".site-header");
  if (!clickedInsideHeader) {
    closeMenu();
  }
});

window.addEventListener("resize", () => {
  queueHeroHeightSync();
});

applyLanguage(state.language);
