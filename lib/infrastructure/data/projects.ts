import type { Locale } from "@/i18n/routing";
import type {
  Project,
  ProjectCopy,
  ProjectDetails,
} from "@/lib/domain/models/Profile";

// Ownership and public URLs are shared so a translation cannot expose a private link.
const portfolio: Array<ProjectDetails & Record<Locale, ProjectCopy>> = [
  {
    id: "semiya",
    type: "main",
    owner: "personal",
    fa: {
      title: "سِمیا، پلتفرم هوشمندی فروش",
      description:
        "سِمیا را برای پیش‌بینی فروش و شناسایی مشتریان در معرض ریزش ساختم. مدیر فروش فایل داده‌ها را وارد می‌کند، ستون‌ها را با فیلدهای سامانه تطبیق می‌دهد و ردیف‌های خطادار را بازبینی می‌کند. سپس در داشبورد فارسی، روند درآمد و عملکرد محصولات و اعضای تیم را می‌بیند.\n\nمحاسبهٔ شاخص‌ها و پیش‌بینی فروش را به سرویس تحلیل سپردم. دستیار هوش مصنوعی بر اساس همین اعداد، تغییرات را توضیح می‌دهد و پیشنهاد می‌کند کدام مشتریان را پیگیری کنیم. هر کاربر فقط به داده‌های مجاز در سازمان و نقش خودش دسترسی دارد.",
    },
    en: {
      title: "Semiya Sales Intelligence",
      description:
        "I built Semiya to help sales managers forecast revenue and spot customers at risk of leaving. Teams import a spreadsheet, review column mappings and flagged rows, then explore customer, product and team performance in a Persian dashboard.\n\nI separated KPI and forecast calculations from text generation. The analytics service computes the figures. An AI assistant uses those results to explain changes and suggest follow-up actions. Each user sees only the data allowed by their organization and role.",
    },
    technologies: [
      "Next.js",
      "React",
      "SWR",
      "TanStack Table",
      "Recharts",
      "FastAPI",
      "PostgreSQL",
      "pgvector",
      "Redis",
      "MCP",
      "RAG",
      "Kong",
      "Docker Compose",
    ],
  },
  {
    id: "eateasily",
    type: "main",
    owner: "eateasily",
    url: "https://eateasily.net/",
    fa: {
      title: "صفحهٔ اصلی ایت‌ایزیلی",
      description:
        "صفحهٔ معرفی برنامهٔ کاهش وزن را طوری طراحی و پیاده‌سازی کردم که بازدیدکننده ابتدا با شیوهٔ برنامه و پشتیبانی پزشکی آشنا شود، تجربهٔ اعضا را ببیند و سپس آزمون رایگان را شروع کند یا برنامه بگیرد.",
    },
    en: {
      title: "EatEasily Homepage",
      description:
        "I built the main landing page for prospective members. It explains the weight management program and medical support, presents members’ experiences and lets visitors take the free assessment or choose a plan.",
    },
  },
  {
    id: "brandscope",
    type: "main",
    owner: "eateasily",
    fa: {
      title: "تحلیل رقبا با BrandScope",
      description:
        "داشبوردی برای مقایسهٔ فعالیت رقبا در وب‌سایت‌ها و شبکه‌های اجتماعی ساختم. تیم بازاریابی می‌تواند محتوای منتشرشده، کمپین‌ها و تغییرات سئو را در یک بازهٔ زمانی بررسی کند و برای تغییرات مهم هشدار بگیرد.",
    },
    en: {
      title: "BrandScope Competitor Analysis",
      description:
        "I built a dashboard for comparing competitors across websites and social channels. Marketers can review content and campaigns over the same period, track changes in search visibility and set alerts for noteworthy activity.",
    },
    technologies: [
      "Next.js",
      "NestJS",
      "PostgreSQL",
      "Redis",
      "BullMQ",
      "Recharts",
    ],
  },
  {
    id: "leads-hub",
    type: "main",
    owner: "eateasily",
    fa: {
      title: "پرورش سرنخ‌های فروش با Leads Hub",
      description:
        "مسیر هر سرنخ را از ثبت اطلاعات تا خرید در یک نمای واحد جمع کردم. تیم فروش می‌تواند دلیل امتیاز هر سرنخ را ببیند، مخاطبان را دسته‌بندی کند و بر اساس رویدادهایی مثل مشاهدهٔ محصول یا پرداخت ناتمام، پیگیری بعدی را زمان‌بندی کند.",
    },
    en: {
      title: "Leads Hub for Lead Nurturing",
      description:
        "I brought the journey from registration to purchase into one sales pipeline. The team can see why a lead received a score, build segments and schedule follow-ups after events such as a product view or an unfinished checkout.",
    },
    technologies: [
      "Next.js",
      "Node.js",
      "PostgreSQL",
      "Redis",
      "TanStack Table",
      "React Hook Form",
      "Zod",
    ],
  },
  {
    id: "quiz-studio",
    type: "main",
    owner: "eateasily",
    fa: {
      title: "آزمون‌ساز بازاریابی",
      description:
        "ویرایشگری ساختم که تیم بازاریابی با آن سؤال‌ها، شاخه‌های آزمون و محاسبهٔ نتیجه را تنظیم می‌کند. دستیار هوش مصنوعی از روی توضیح اولیه یک پیش‌نویس قابل ویرایش می‌سازد. تیم پس از انتشار می‌تواند روند پاسخ‌ها را بررسی کند و گزارش CSV بگیرد.",
    },
    en: {
      title: "Marketing Quiz Builder",
      description:
        "I built an editor for questions, branching paths and scoring rules. An AI authoring tool turns a brief into an editable draft. After publication, marketers can review response trends and export results in the background.",
    },
    technologies: [
      "Next.js",
      "NestJS",
      "BullMQ",
      "Redis",
      "RabbitMQ",
      "Kafka",
      "MinIO",
      "OpenAI Codex SDK",
    ],
  },
  {
    id: "eateasily-crm",
    type: "main",
    owner: "eateasily",
    fa: {
      title: "مدیریت مشتریان و پشتیبانی (CRM)",
      description:
        "در CRM ایت‌ایزیلی، اطلاعات تماس، سوابق خرید و ثبت‌نام هر مشتری را به پروندهٔ او متصل کردم. تیم پشتیبانی می‌تواند مسیر دریافت خدمات، یادداشت‌ها و پیوست‌ها را در همان پرونده پیگیری کند. سطح دسترسی مشخص می‌کند هر تیم چه اطلاعاتی را ببیند.",
    },
    en: {
      title: "EatEasily CRM for Sales and Support",
      description:
        "I connected contact details, purchases and program enrollments in a single CRM customer record. Support staff can review the service history, notes and attachments in context, with role-based access to records and actions.",
    },
    technologies: [
      "Next.js",
      "NestJS",
      "Fastify",
      "PostgreSQL",
      "TanStack Query",
      "BullMQ",
      "Redis",
    ],
  },
  {
    id: "assistant",
    type: "main",
    owner: "eateasily",
    fa: {
      title: "دستیار هوش مصنوعی ایت‌ایزیلی",
      description:
        "دستیاری ساختم که مدیران به فارسی دربارهٔ فروش، ریزش مشتریان و نتایج آزمون‌ها از آن سؤال می‌کنند. دستیار گزارش مرتبط را پیدا می‌کند و پاسخ، نمودار، جدول یا فایل اکسل را در همان گفت‌وگو ارائه می‌دهد. سؤال‌های بعدی را هم با توجه به زمینهٔ مکالمه تفسیر می‌کند.",
    },
    en: {
      title: "EatEasily AI Assistant",
      description:
        "I built a conversational workspace where managers ask questions in Persian about sales, churn and quiz results. The assistant retrieves relevant reports, keeps track of follow-up questions and returns charts, tables or Excel files alongside the answer.",
    },
    technologies: [
      "Next.js",
      "Node.js",
      "OpenAI Codex SDK",
      "MCP",
      "Redis",
      "ExcelJS",
    ],
  },
  {
    id: "instagram-brain",
    type: "main",
    owner: "eateasily",
    fa: {
      title: "عامل هوش مصنوعی Instagram Brain",
      description:
        "برای تیم محتوا عاملی ساختم که موضوع و معیارهای موردنظر تیم را دریافت می‌کند، ریلزهای مرتبط را در اینستاگرام پیدا می‌کند و محتوای منتخب را به‌صورت خودکار در صفحهٔ برند منتشر می‌کند.",
    },
    en: {
      title: "Instagram Brain",
      description:
        "I built an agent that takes a brief from the content team, finds Instagram Reels that match the team’s criteria and automatically publishes the selected content to the brand’s account.",
    },
    technologies: ["AI Agents", "Content Discovery", "Publishing Automation"],
  },
  {
    id: "hamresan",
    type: "main",
    owner: "eateasily",
    fa: {
      title: "هم‌رسان، انتشار در ایتا و بله",
      description:
        "با Playwright ارسال پیام در ایتا و بله را خودکار کردم. تیم انتشار متن و پیوست‌ها را یک بار آماده می‌کند و پس از پیش‌نمایش، آن‌ها را برای مخاطبان، گروه‌ها یا کانال‌ها می‌فرستد. ارسال‌ها در صف قرار می‌گیرند و وضعیت هر پیام برای هر مقصد جداگانه ثبت می‌شود.",
    },
    en: {
      title: "Hamresan Messaging Workspace",
      description:
        "I automated publishing to Eitaa and Bale with Playwright. Editors compose and preview messages and attachments once, then send them to contacts, groups or channels. A persistent queue records delivery status separately for each destination.",
    },
    technologies: ["Next.js", "Node.js", "Playwright", "PostgreSQL"],
  },
  {
    id: "1",
    type: "main",
    owner: "treata",
    fa: {
      title: "پلتفرم آی‌لایو",
      description:
        "رابط پخش زنده و تماشای ویدئو را توسعه دادم و تعاملات هم‌زمان بینندگان را با WebSocket به پخش‌کننده متصل کردم.",
    },
    en: {
      title: "iLive Platform",
      description:
        "I developed the live streaming and video playback interface, connecting the player to real-time viewer interactions over WebSocket.",
    },
    technologies: [
      "React",
      "JavaScript",
      "Redux",
      "React Query",
      "WebSocket",
      "Micro Frontends",
    ],
  },
  {
    id: "7",
    type: "main",
    owner: "treata",
    url: "https://app.intelio.ir",
    fa: {
      title: "پلتفرم اینتلیو",
      description:
        "داشبورد فارسی مدیریت تجهیزات اینترنت اشیا را برای چند سازمان توسعه دادم. هر سازمان می‌تواند دستگاه‌ها و درگاه‌های خود را مدیریت کند، نمودارهای زنده را کنار هم بچیند و برای رخدادهای مهم هشدار تعریف کند.",
    },
    en: {
      title: "Intelio Platform",
      description:
        "I built a multi-tenant IoT dashboard with right-to-left layouts. Each organization can manage its devices and gateways, arrange live charts on a custom dashboard and set alerts for events that need attention.",
    },
    technologies: [
      "React",
      "Vite",
      "TanStack Query",
      "Redux Toolkit",
      "Tailwind CSS",
      "React Router",
      "Zod",
      "Chart.js",
      "Docker",
      "Nginx",
    ],
  },
  {
    id: "9",
    type: "main",
    owner: "treata",
    fa: {
      title: "لندینگ آی‌لایو",
      description:
        "صفحهٔ معرفی آی‌لایو را با Next.js ساختم و انتشار محتوای آن را به وردپرس متصل کردم تا تیم محتوا بتواند متن و رسانه‌های صفحه را مستقیماً به‌روز کند.",
    },
    en: {
      title: "iLive Landing Page",
      description:
        "I built the iLive marketing page in Next.js and connected it to WordPress so editors could update copy and media directly.",
    },
    technologies: ["Next.js", "WordPress", "REST API"],
  },
  {
    id: "10",
    type: "main",
    owner: "treata",
    fa: {
      title: "لندینگ اینتلیو",
      description:
        "صفحهٔ معرفی پلتفرم اینترنت اشیای اینتلیو را پیاده‌سازی کردم. اطلاعات محصول از طریق REST API وردپرس در صفحهٔ Next.js نمایش داده می‌شود.",
    },
    en: {
      title: "Intelio Landing Page",
      description:
        "I developed the product page for Intelio’s IoT platform and connected the Next.js interface to product content served by the WordPress REST API.",
    },
    technologies: ["Next.js", "WordPress", "REST API"],
  },
  {
    id: "galaxy-phone",
    type: "main",
    owner: "galaxy",
    url: "https://github.com/keihanaf/phone",
    fa: {
      title: "گوشی درون‌بازی گلکسی",
      description:
        "رابط گوشی را به سرور نقش‌آفرینی GTA در FiveM متصل کردم تا بازیکنان بتوانند بدون خروج از بازی، برنامه‌های گوشی را باز کنند و اعلان دریافت کنند.",
    },
    en: {
      title: "Galaxy In-Game Phone",
      description:
        "I integrated a phone interface with the GTA FiveM roleplay server so players could open apps and receive notifications without leaving the game.",
    },
    technologies: ["React", "FiveM NUI", "Lua", "JavaScript"],
  },
  {
    id: "8",
    type: "main",
    owner: "freelance",
    url: "https://kartina-watch.ir",
    fa: {
      title: "کارتینا واچ",
      description:
        "فروشگاه آنلاین ساعت را به‌صورت مستقل توسعه دادم. پیاده‌سازی صفحات فروشگاه با رندر سمت سرور، طراحی پایگاه داده و ساخت پنل مدیریت را بر عهده داشتم.",
    },
    en: {
      title: "Kartina Watch",
      description:
        "I independently built this online watch store, including the server-rendered storefront, database and administration panel.",
    },
    technologies: ["Next.js", "TypeScript", "PostgreSQL", "Tailwind CSS"],
  },
  {
    id: "11",
    type: "main",
    fa: {
      title: "پنل‌های مدیریت QCK",
      description:
        "پنج پنل مدیریت برای پلتفرم‌های مختلف با React و TypeScript ساختم.",
    },
    en: {
      title: "QCK Admin Panels",
      description:
        "I built five administration panels in React and TypeScript for different platforms.",
    },
    technologies: ["React", "TypeScript", "Ant Design", "TanStack Query"],
  },
];

export function mainProjects(locale: Locale): Project[] {
  return portfolio.map(({ en, fa, ...details }) => ({
    ...details,
    ...(locale === "fa" ? fa : en),
  }));
}
