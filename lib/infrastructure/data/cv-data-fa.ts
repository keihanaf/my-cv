import type { CVData } from "@/lib/domain/models/Profile";
import { employment } from "./employment";
import { mainProjects } from "./projects";
import { skills } from "./skills";

export const cvDataFa: CVData = {
  profile: {
    name: "کیهان جعفری",
    title: "مهندس فرانت‌اند",
    image: "/profile.jpg",
    about: `تخصصم مهندسی فرانت‌اند با React، Next.js و TypeScript است. در ایت‌ایزیلی برای تیم‌های فروش و بازاریابی ابزار می‌سازم. مدیریت محصول، توسعهٔ سرویس‌ها با Node.js و NestJS و خودکارسازی استقرار (DevOps) را هم بر عهده دارم. پیش‌تر تک‌لید فرانت‌اند تریتا بودم.

«اول با چه کسی تماس بگیرم و چرا؟» برای طراحی سامانهٔ پرورش سرنخ در ایت‌ایزیلی، از همین سؤال کارشناس فروش شروع کردم. مرحلهٔ خرید، دلیل امتیاز هر مخاطب و زمان پیگیری بعدی را کنار هم گذاشتم. حالا کارشناس پیش از تماس می‌بیند مخاطب فقط محصول را دیده یا تا مرحلهٔ پرداخت پیش رفته است.

بخشی از کارم این است که همراه تیم‌های فروش، بازاریابی و پشتیبانی تصمیم بگیرم کدام مسئله را زودتر حل کنیم. برای نمونه، در آزمون‌ساز به تیم بازاریابی امکان دادم مسیر سؤال‌ها و شیوهٔ امتیازدهی را خودش تغییر دهد و بعد از انتشار، پاسخ‌ها را بررسی کند.

در تریتا، هم تیم فرانت‌اند را هدایت می‌کردم و هم کد می‌زدم. در آی‌لایو، تعامل‌های زندهٔ بینندگان را با WebSocket به پخش‌کنندهٔ ویدئو وصل کردم. در اینتلیو، داشبوردی ساختم که هر سازمان بتواند نمودارهای زندهٔ دستگاه‌هایش را کنار هم بچیند و برای رخدادهای مهم هشدار تعریف کند. راهنمایی توسعه‌دهندگان تیم هم بخشی از مسئولیت روزانه‌ام بود.

در پیاده‌سازی رابط کاربری، داده‌های دریافتی از سرور را با TanStack Query مدیریت می‌کنم و برای ساخت و اعتبارسنجی فرم‌ها از React Hook Form و Zod استفاده می‌کنم. در بخش DevOps، ساخت نسخه‌ها را با GitHub Actions و استقرار سرویس‌ها را با Docker Compose و Coolify خودکار می‌کنم.

در پروژهٔ شخصی‌ام، سِمیا، روی توضیح پیش‌بینی فروش با کمک هوش مصنوعی کار می‌کنم. محاسبهٔ شاخص‌ها را به سرویس تحلیل سپردم تا دستیار بر اساس اعداد محاسبه‌شده توضیح دهد چه تغییری رخ داده و کدام مشتری به پیگیری نیاز دارد. هم‌زمان در مقطع کارشناسی ارشد معماری سیستم‌های کامپیوتری دانشگاه آزاد اسلامی، واحد علوم و تحقیقات، تحصیل می‌کنم.`,
  },
  skills,
  experiences: [
    {
      ...employment.eateasily,
      company: "ایت‌ایزیلی",
      position: "توسعه‌دهندهٔ فول‌استک، مدیر محصول و مسئول DevOps",
      description:
        "با تیم‌های فروش، بازاریابی و پشتیبانی اولویت‌های محصول را مشخص می‌کنم. آزمون‌ساز، سامانهٔ پرورش سرنخ و CRM را توسعه دادم تا این تیم‌ها مسیر مشتری را از اولین پاسخ تا ثبت‌نام و دریافت خدمات پیگیری کنند. توسعهٔ سرویس‌های Node.js و NestJS و استقرار آن‌ها را هم بر عهده دارم.",
    },
    {
      ...employment.treata,
      company: "تریتا",
      position: "تک‌لید فرانت‌اند و مهندس فرانت‌اند",
      description:
        "تیم فرانت‌اند محصولات وب و موبایل را هدایت کردم و به توسعه‌دهندگان تیم مشاورهٔ فنی دادم. رابط پخش زندهٔ آی‌لایو و داشبورد مدیریت دستگاه‌های اینتلیو را توسعه دادم. در تیم چابک (Agile) با چارچوب Scrum کار می‌کردیم و استقرار برنامه‌ها روی Kubernetes را با Rancher مدیریت می‌کردم.",
    },
    {
      ...employment.banico,
      company: "بانیکو – بنی ارتباطات ماهان",
      position: "توسعه‌دهندهٔ فرانت‌اند",
      description:
        "قابلیت‌های بازی‌وارسازی را در رابط کاربری محصولات بانیکو پیاده‌سازی کردم.",
    },
    {
      ...employment.galaxy,
      company: "گلکسی کامیونیتی",
      position: "توسعه‌دهندهٔ فرانت‌اند سرور نقش‌آفرینی FiveM",
      description:
        "رابط گوشی داخل بازی، پنل مدیریت و نمایشگر وضعیت بازیکن را از روی طرح‌های Figma با React پیاده‌سازی کردم. با تیم سرور، این رابط‌ها را از طریق FiveM NUI به رویدادهای زندهٔ بازی GTA متصل کردم.",
    },
  ],
  projects: [
    ...mainProjects("fa"),
    {
      id: "2",
      title: "معماری فیچر تاگل",
      description:
        "سیستم مقیاس‌پذیر فیچر فلگ با پیاده‌سازی الگوهای معماری تمیز برای انتشار تدریجی و تست A/B.",
      url: "https://github.com/keihanaf/feature-toggle-architecture",
      type: "mini",
    },
    {
      id: "3",
      title: "فرم‌ساز داینامیک",
      description:
        "سیستم تولید فرم انعطاف‌پذیر با اعتبارسنجی JSON schema، فیلدهای شرطی و اعتبارسنج‌های سفارشی.",
      url: "https://github.com/keihanaf/dynamic-form-builder",
      type: "mini",
    },
    {
      id: "4",
      title: "سیستم تم واکنشی",
      description:
        "راه‌حل پیشرفته تم با متغیرهای CSS، به‌روزرسانی لحظه‌ای و ذخیره ترجیحات کاربر.",
      url: "https://github.com/keihanaf/reactive-theme-system",
      type: "mini",
    },
    {
      id: "5",
      title: "مرکز اعلان",
      description:
        "سیستم مدیریت اعلان‌های لحظه‌ای با یکپارچه‌سازی WebSocket و صف‌بندی اولویت‌دار.",
      url: "https://github.com/keihanaf/notification-center",
      type: "mini",
    },
    {
      id: "12",
      title: "Voice AI",
      description:
        "بازسازی سیگنال صوتی با الگوریتم‌های فراابتکاری تکاملی. فایل .wav آپلود یا ضبط کنید و همگرایی GA، PSO یا DE را به سمت شکل موج اصلی به صورت لحظه‌ای مشاهده کنید.",
      url: "https://github.com/keihanaf/voice-ai",
      type: "mini",
      technologies: [
        "Next.js",
        "React 19",
        "Tailwind CSS",
        "PostgreSQL",
        "Web Audio API",
        "Recharts",
      ],
    },
  ],
  socials: [
    {
      id: "1",
      platform: "گیت‌هاب",
      username: "keihanaf",
      url: "https://github.com/keihanaf",
      icon: "github",
    },
    {
      id: "2",
      platform: "تلگرام",
      username: "keihanaf",
      url: "https://t.me/keihanaf",
      icon: "telegram",
    },
    {
      id: "3",
      platform: "اینستاگرام",
      username: "keihanjafari",
      url: "https://instagram.com/keihanjafari",
      icon: "instagram",
    },
    {
      id: "4",
      platform: "لینکدین",
      username: "keihan-jafari",
      url: "https://www.linkedin.com/in/keihan-jafari-8109ba336",
      icon: "linkedin",
    },
  ],
  education: [
    {
      id: "masters",
      degree: "کارشناسی ارشد",
      institution: "دانشگاه آزاد اسلامی، واحد علوم و تحقیقات",
      major: "معماری سیستم‌های کامپیوتری",
      status: "دانشجوی فعلی",
    },
    {
      id: "1",
      degree: "کارشناسی",
      institution: "دانشگاه آزاد اسلامی کرج",
      major: "مهندسی نرم‌افزار کامپیوتر",
      status: "فارغ‌التحصیل پایان اسفند ۱۴۰۴ · ۴ سال",
    },
  ],
  contact: {
    telegram: "keihanaf",
    phone: "۰۹۳۸۱۳۸۵۹۸۴",
  },
};
