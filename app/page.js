"use client";

import { useMemo, useState } from "react";

const navLinks = [
  { label: "خانه", href: "#top" },
  { label: "منو", href: "#menu" },
  { label: "درباره ما", href: "#about" },
  { label: "گالری", href: "#gallery" },
  { label: "نظرات", href: "#testimonials" },
  { label: "رزرو", href: "#reservation" },
  { label: "تماس", href: "#contact" }
];

const stats = [
  { value: "۲۴۰+", label: "آیتم در منوی کامل" },
  { value: "۱۲", label: "سرآشپز و تیم تخصصی" },
  { value: "۴.۹", label: "امتیاز رضایت مشتری" },
  { value: "۱۵۰۰+", label: "رزرو موفق ماهانه" }
];

const features = [
  {
    title: "منوی فصلی و دقیق",
    description: "مواد اولیه روزانه از تامین‌کنندگان منتخب، با به‌روزرسانی هفتگی منو.",
    icon: (
      <svg viewBox="0 0 24 24" className="h-6 w-6" fill="none" aria-hidden="true">
        <path
          d="M4 14c6.5 1 10-2 16-8 0 7-4 12-10 14"
          stroke="currentColor"
          strokeWidth="1.6"
          strokeLinecap="round"
        />
        <path
          d="M6 18c0-4 4-8 8-8"
          stroke="currentColor"
          strokeWidth="1.6"
          strokeLinecap="round"
        />
      </svg>
    )
  },
  {
    title: "فضای لوکس و گرم",
    description: "چیدمان مینیمال با نورپردازی لایه‌ای و متریال طبیعی برای تجربه آرامش.",
    icon: (
      <svg viewBox="0 0 24 24" className="h-6 w-6" fill="none" aria-hidden="true">
        <path
          d="M4 20h16M6 20V8a6 6 0 0 1 12 0v12"
          stroke="currentColor"
          strokeWidth="1.6"
          strokeLinecap="round"
        />
        <path
          d="M9 14h6"
          stroke="currentColor"
          strokeWidth="1.6"
          strokeLinecap="round"
        />
      </svg>
    )
  },
  {
    title: "تجربه سرویس کامل",
    description: "رزرو سریع، پیگیری آنلاین، و پذیرایی هماهنگ برای رویدادهای خاص.",
    icon: (
      <svg viewBox="0 0 24 24" className="h-6 w-6" fill="none" aria-hidden="true">
        <path
          d="M12 4v8m0 0l4-4m-4 4l-4-4"
          stroke="currentColor"
          strokeWidth="1.6"
          strokeLinecap="round"
        />
        <path
          d="M5 20h14"
          stroke="currentColor"
          strokeWidth="1.6"
          strokeLinecap="round"
        />
      </svg>
    )
  }
];

const signatureDishes = [
  {
    title: "ریب‌آی زعفرانی",
    description: "استیک ۳۰۰ گرمی با کره زعفران، سبزیجات گریل و سس فلفل سیاه.",
    price: "۸۹۵"
  },
  {
    title: "پاستای لیمو و میگو",
    description: "لینگوئینی تازه با میگوی سیر، لیمو کنفی و پنیر پارمزان.",
    price: "۴۹۵"
  },
  {
    title: "پاناکوتای زعفرانی",
    description: "بافت لطیف با عطر زعفران و سس توت‌فرنگی خانگی.",
    price: "۲۹۵"
  }
];

const menuItems = [
  {
    name: "بروسکتا گوجه و ریحان",
    description: "نان فوکاچیا، گوجه گیلاسی، سیر کنفی و روغن زیتون بکر.",
    price: "۲۴۵",
    category: "پیش‌غذا",
    labels: ["محبوب"]
  },
  {
    name: "سوپ قارچ وحشی",
    description: "خامه بادام، قارچ جنگلی، رزماری تازه.",
    price: "۱۹۵",
    category: "پیش‌غذا",
    labels: ["بدون گلوتن"]
  },
  {
    name: "کروکت پنیر بز",
    description: "پنیر بز، عسل آویشن، سالاد میکرو سبز.",
    price: "۲۸۵",
    category: "پیش‌غذا",
    labels: ["امضا"]
  },
  {
    name: "هوموس لیمو و پاپریکا",
    description: "نخود ارگانیک، لیمو عمانی، پاپریکای دودی.",
    price: "۲۱۵",
    category: "پیش‌غذا",
    labels: ["وگان"]
  },
  {
    name: "سالاد مدیترانه‌ای آتریا",
    description: "کاهوی رومانی، زیتون کالاماتا، پنیر فتا، خیار و گوجه.",
    price: "۲۹۵",
    category: "سالاد",
    labels: ["امضا"]
  },
  {
    name: "سالاد انار و سبزیجات کبابی",
    description: "بادمجان دودی، نعناع، سس انار خانگی.",
    price: "۳۱۵",
    category: "سالاد",
    labels: ["بدون گلوتن"]
  },
  {
    name: "سالاد سزار کلاسیک",
    description: "مرغ گریل، پارمزان ۲۴ ماهه، سس سزار ویژه.",
    price: "۳۲۵",
    category: "سالاد"
  },
  {
    name: "سالاد کینوآ و آووکادو",
    description: "کینوآ سه‌رنگ، آووکادو رسیده، لیمو سبز.",
    price: "۳۴۵",
    category: "سالاد",
    labels: ["وگان"]
  },
  {
    name: "ریگاتونی آلفردو ترافل",
    description: "خامه سبک، قارچ ترافل، پنیر پارمزان.",
    price: "۴۸۵",
    category: "پاستا و ریزوتو",
    labels: ["ویژه سرآشپز"]
  },
  {
    name: "لینگوئینی میگو و لیمو",
    description: "میگوی سیر، کره لیمویی، فلفل سیاه تازه.",
    price: "۴۹۵",
    category: "پاستا و ریزوتو"
  },
  {
    name: "ریزوتوی زعفران و پارمزان",
    description: "زعفران ایرانی، کره محلی، پارمزان کهنه.",
    price: "۴۶۵",
    category: "پاستا و ریزوتو",
    labels: ["بدون گلوتن"]
  },
  {
    name: "پاستا پستو ریحان",
    description: "پستو گردو، گوجه خشک، روغن زیتون بکر.",
    price: "۴۱۵",
    category: "پاستا و ریزوتو",
    labels: ["گیاهی"]
  },
  {
    name: "مارگاریتا تنوری",
    description: "سس گوجه خانگی، موزارلا تازه، ریحان ارگانیک.",
    price: "۴۲۵",
    category: "پیتزا تنوری"
  },
  {
    name: "پیتزا ترافل و قارچ",
    description: "خامه سبک، روغن ترافل، قارچ تازه.",
    price: "۵۶۵",
    category: "پیتزا تنوری",
    labels: ["امضا"]
  },
  {
    name: "پیتزا مرغ پستو",
    description: "مرغ گریل، سس پستو ریحان، زیتون سبز.",
    price: "۴۹۵",
    category: "پیتزا تنوری"
  },
  {
    name: "پیتزا سبزیجات کبابی",
    description: "کدو، فلفل دلمه، زیتون سیاه، پنیر سبک.",
    price: "۴۶۵",
    category: "پیتزا تنوری",
    labels: ["وگان"]
  },
  {
    name: "استیک ریب‌آی ۳۰۰ گرم",
    description: "کره سبزیجات، سس فلفل سیاه، سبزیجات گریل.",
    price: "۸۹۵",
    category: "استیک و گریل",
    labels: ["محبوب"]
  },
  {
    name: "فیله مینیون",
    description: "سس شراب قرمز، پوره سیب‌زمینی، قارچ تفت داده.",
    price: "۹۴۵",
    category: "استیک و گریل"
  },
  {
    name: "مرغ بریان آتریا",
    description: "مرغ مزه‌دار لیمویی، سبزیجات مدیترانه‌ای.",
    price: "۵۲۵",
    category: "استیک و گریل"
  },
  {
    name: "کباب لقمه گوساله",
    description: "ادویه مدیترانه، نان تنوری، سس سماق.",
    price: "۴۸۵",
    category: "استیک و گریل"
  },
  {
    name: "سالمون گریل نروژی",
    description: "سس لیمو-کپر، سبزیجات بخارپز.",
    price: "۷۸۵",
    category: "دریایی",
    labels: ["بدون گلوتن"]
  },
  {
    name: "میگو سوخاری طلایی",
    description: "سس تارتار، لیمو تازه، سالاد کوچک.",
    price: "۶۴۵",
    category: "دریایی"
  },
  {
    name: "ماهی قزل‌آلا دودی",
    description: "سس شوید، سیب‌زمینی تنوری، سبزی معطر.",
    price: "۶۹۵",
    category: "دریایی"
  },
  {
    name: "خوراک صدف و لیمو",
    description: "صدف تازه، کره سیر، جعفری خرد شده.",
    price: "۸۴۵",
    category: "دریایی",
    labels: ["ویژه"]
  },
  {
    name: "تیرامیسو کلاسیک",
    description: "قهوه اسپرسو، کاکائو هلندی، خامه ماسکارپونه.",
    price: "۲۸۵",
    category: "دسر",
    labels: ["محبوب"]
  },
  {
    name: "چیزکیک لیمویی",
    description: "کرم پنیر، بیسکویت بادامی، پوست لیمو.",
    price: "۲۶۵",
    category: "دسر"
  },
  {
    name: "پاناکوتا زعفرانی",
    description: "زعفران ایرانی، سس توت‌فرنگی خانگی.",
    price: "۲۹۵",
    category: "دسر"
  },
  {
    name: "باقلوا مدرن آتریا",
    description: "پسته تازه، عسل طبیعی، خمیر دست‌ساز.",
    price: "۲۷۵",
    category: "دسر",
    labels: ["امضا"]
  },
  {
    name: "آیس تی هلو",
    description: "چای سیاه دم‌کرده، هلو طبیعی، لیمو تازه.",
    price: "۱۵۵",
    category: "نوشیدنی"
  },
  {
    name: "موکتل یوزو و نعناع",
    description: "یوزو، نعناع تازه، سودا.",
    price: "۱۸۵",
    category: "نوشیدنی",
    labels: ["بدون قند افزوده"]
  },
  {
    name: "قهوه سرد دم",
    description: "۱۶ ساعت عصاره‌گیری، شکلات تلخ، یخ شفاف.",
    price: "۱۹۵",
    category: "نوشیدنی"
  },
  {
    name: "لیموناد زنجبیل",
    description: "لیمو تازه، زنجبیل ارگانیک، عسل سبک.",
    price: "۱۶۵",
    category: "نوشیدنی",
    labels: ["وگان"]
  }
];

const menuCategories = ["همه", ...new Set(menuItems.map((item) => item.category))];

const brandFacts = [
  {
    name: "Nobu",
    city: "توکیو / نیویورک",
    detail: "ترکیب مینیمالیسم ژاپنی و طعم‌های پرویی.",
    stat: "۹۰+ شعبه جهانی (دمو)"
  },
  {
    name: "Eataly",
    city: "تورین",
    detail: "بازار-رستوران با تمرکز بر مواد اولیه فصلی و محلی.",
    stat: "۴۰+ شعبه جهانی (دمو)"
  },
  {
    name: "Shake Shack",
    city: "نیویورک",
    detail: "فرهنگ غذای خیابانی ارتقایافته با استانداردهای بالا.",
    stat: "۴۰۰+ شعبه جهانی (دمو)"
  }
];

const testimonials = [
  {
    name: "الهام مرادی",
    role: "منتقد غذا",
    text: "طعم‌ها دقیق و متعادل‌اند؛ ترکیب عطر زعفران با استیک ریب‌آی واقعا ماندگار است."
  },
  {
    name: "کیان رستمی",
    role: "برگزارکننده رویداد",
    text: "رزرو سریع و مدیریت حرفه‌ای سالن باعث شد مهمان‌ها حس ویژه‌ای داشته باشند."
  },
  {
    name: "سارا صادقی",
    role: "مشتری ثابت",
    text: "منوی متنوع و فضای گرم آتریا هر بار تجربه تازه‌ای برای ما می‌سازد."
  }
];

const galleryImages = [
  {
    src: "https://images.unsplash.com/photo-1414235077428-338989a2e8c0?auto=format&fit=crop&w=1200&q=80",
    alt: "فضای داخلی رستوران"
  },
  {
    src: "https://images.unsplash.com/photo-1504674900247-0877df9cc836?auto=format&fit=crop&w=1200&q=80",
    alt: "چیدمان میز سرو"
  },
  {
    src: "https://images.unsplash.com/photo-1473093226795-af9932fe5856?auto=format&fit=crop&w=1200&q=80",
    alt: "سالاد تازه"
  },
  {
    src: "https://images.unsplash.com/photo-1504754524776-8f4f37790ca0?auto=format&fit=crop&w=1200&q=80",
    alt: "پاستای مدیترانه‌ای"
  },
  {
    src: "https://images.unsplash.com/photo-1466978913421-dad2ebd01d17?auto=format&fit=crop&w=1200&q=80",
    alt: "آشپزخانه حرفه‌ای"
  },
  {
    src: "https://images.unsplash.com/photo-1498579809087-ef1e558fd1da?auto=format&fit=crop&w=1200&q=80",
    alt: "استیک گریل شده"
  }
];

const container = "mx-auto max-w-6xl px-4 sm:px-6 lg:px-8";

function MenuItemCard({ item }) {
  const labels = item.labels || [];

  return (
    <div className="group flex h-full flex-col rounded-4xl border border-white/70 bg-white/80 p-5 shadow-soft transition hover:-translate-y-1 hover:shadow-glow">
      <div className="flex items-start justify-between gap-4">
        <div>
          <h4 className="font-display text-xl text-[var(--color-ink)]">
            {item.name}
          </h4>
          <p className="mt-2 text-sm leading-relaxed text-[var(--color-muted)]">
            {item.description}
          </p>
        </div>
        <div className="text-left">
          <span className="text-lg font-semibold text-[var(--color-terracotta)]">
            {item.price}
          </span>
          <span className="block text-xs text-[var(--color-muted)]">هزار تومان</span>
        </div>
      </div>
      {labels.length > 0 ? (
        <div className="mt-4 flex flex-wrap items-center gap-2 text-xs">
          {labels.map((label) => (
            <span
              key={label}
              className="rounded-full bg-[var(--color-terracotta)]/15 px-3 py-1 text-[var(--color-terracotta)]"
            >
              {label}
            </span>
          ))}
        </div>
      ) : null}
    </div>
  );
}

export default function HomePage() {
  const [activeCategory, setActiveCategory] = useState("همه");
  const [mobileOpen, setMobileOpen] = useState(false);

  const handleReservationSubmit = (event) => {
    event.preventDefault();
  };

  const filteredItems = useMemo(() => {
    if (activeCategory === "همه") {
      return menuItems;
    }
    return menuItems.filter((item) => item.category === activeCategory);
  }, [activeCategory]);

  return (
    <div id="top" className="text-right">
      <header className="sticky top-0 z-40 border-b border-white/40 bg-white/70 backdrop-blur">
        <div className={`${container} flex items-center justify-between py-3`}
        >
          <div className="flex items-center gap-3">
            <div className="flex h-11 w-11 items-center justify-center rounded-full bg-[var(--color-terracotta)] text-lg font-semibold text-white">
              آ
            </div>
            <div>
              <p className="font-display text-xl">آتریا</p>
              <p className="text-xs text-[var(--color-muted)]">
                آشپزی معاصر مدیترانه‌ای
              </p>
            </div>
          </div>

          <nav className="hidden items-center gap-6 text-sm text-[var(--color-ink-soft)] lg:flex">
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="transition hover:text-[var(--color-terracotta)]"
              >
                {link.label}
              </a>
            ))}
          </nav>

          <div className="hidden items-center gap-3 lg:flex">
            <a
              href="#menu"
              className="rounded-full border border-[var(--color-terracotta)] px-4 py-2 text-sm text-[var(--color-terracotta)] transition hover:bg-[var(--color-terracotta)] hover:text-white"
            >
              مشاهده منو
            </a>
            <a
              href="#reservation"
              className="rounded-full bg-[var(--color-terracotta)] px-4 py-2 text-sm text-white shadow-glow"
            >
              رزرو میز
            </a>
          </div>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            className="flex items-center gap-2 rounded-full border border-white/70 bg-white/80 px-3 py-2 text-sm text-[var(--color-ink)] shadow-soft lg:hidden"
            aria-expanded={mobileOpen}
            aria-controls="mobile-nav"
          >
            منو
            <span className="text-lg">☰</span>
          </button>
        </div>
      </header>

      {mobileOpen ? (
        <div
          id="mobile-nav"
          className="fixed inset-0 z-40 bg-black/30 px-4 pt-20 backdrop-blur-sm lg:hidden"
          onClick={() => setMobileOpen(false)}
        >
          <div
            className="rounded-4xl bg-white/90 p-6 shadow-soft"
            onClick={(event) => event.stopPropagation()}
          >
            <div className="flex items-center justify-between">
              <p className="font-display text-lg">مسیرهای سریع</p>
              <button
                type="button"
                onClick={() => setMobileOpen(false)}
                className="rounded-full bg-[var(--color-terracotta)]/10 px-3 py-1 text-sm text-[var(--color-terracotta)]"
              >
                بستن
              </button>
            </div>
            <div className="mt-4 flex flex-col gap-3 text-sm">
              {navLinks.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  onClick={() => setMobileOpen(false)}
                  className="rounded-2xl border border-white/70 bg-white/80 px-4 py-3 text-[var(--color-ink)]"
                >
                  {link.label}
                </a>
              ))}
            </div>
            <div className="mt-6 grid grid-cols-2 gap-3">
              <a
                href="#menu"
                onClick={() => setMobileOpen(false)}
                className="rounded-2xl border border-[var(--color-terracotta)] px-4 py-3 text-center text-sm text-[var(--color-terracotta)]"
              >
                مشاهده منو
              </a>
              <a
                href="#reservation"
                onClick={() => setMobileOpen(false)}
                className="rounded-2xl bg-[var(--color-terracotta)] px-4 py-3 text-center text-sm text-white"
              >
                رزرو میز
              </a>
            </div>
          </div>
        </div>
      ) : null}

      <main className="relative">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -top-32 right-10 h-72 w-72 rounded-full bg-[var(--color-terracotta)]/10 blur-3xl animate-float-slow"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute top-48 left-10 h-64 w-64 rounded-full bg-[var(--color-olive)]/10 blur-3xl animate-float-slow"
          style={{ animationDelay: "1.5s" }}
        />

        <section className="pb-16 pt-14 sm:pb-20 sm:pt-20">
          <div className={`${container} grid items-center gap-12 lg:grid-cols-[1.05fr_0.95fr]`}
          >
            <div>
              <p className="animate-fade-up text-sm uppercase tracking-[0.3em] text-[var(--color-olive)]">
                رستوران آتریا
              </p>
              <h1 className="font-display mt-4 text-4xl leading-tight text-[var(--color-ink)] sm:text-5xl animate-fade-up-delay-1">
                تجربه‌ای حرفه‌ای از آشپزی مدیترانه‌ای معاصر در قلب شهر
              </h1>
              <p className="mt-5 text-base leading-relaxed text-[var(--color-muted)] sm:text-lg animate-fade-up-delay-2">
                آتریا جایی است برای مهمان‌هایی که طعم، فضا و سرویس را در کنار هم می‌خواهند.
                منوی کامل، نورپردازی گرم و تیم تخصصی سرآشپزها، هر شب را به یک رویداد
                به‌یادماندنی تبدیل می‌کند.
              </p>
              <div className="mt-8 flex flex-wrap gap-3 animate-fade-up-delay-3">
                <a
                  href="#menu"
                  className="rounded-full bg-[var(--color-terracotta)] px-6 py-3 text-sm text-white shadow-glow"
                >
                  مشاهده منو کامل
                </a>
                <a
                  href="#reservation"
                  className="rounded-full border border-white/70 bg-white/70 px-6 py-3 text-sm text-[var(--color-ink)] shadow-soft"
                >
                  رزرو فوری میز
                </a>
              </div>
              <div className="mt-10 grid grid-cols-2 gap-4 sm:grid-cols-4 animate-fade-up-delay-4">
                {stats.map((stat) => (
                  <div
                    key={stat.label}
                    className="rounded-3xl border border-white/70 bg-white/80 p-4 text-center"
                  >
                    <p className="font-display text-2xl text-[var(--color-ink)]">
                      {stat.value}
                    </p>
                    <p className="mt-1 text-xs text-[var(--color-muted)]">
                      {stat.label}
                    </p>
                  </div>
                ))}
              </div>
            </div>

            <div className="relative animate-fade-up-delay-2">
              <div className="absolute -left-6 top-10 hidden h-28 w-28 rounded-full border border-white/70 bg-white/70 shadow-soft lg:block" />
              <div className="relative overflow-hidden rounded-[2.5rem] shadow-soft">
                <img
                  src="https://images.unsplash.com/photo-1414235077428-338989a2e8c0?auto=format&fit=crop&w=1200&q=80"
                  alt="فضای رستوران آتریا"
                  className="h-full w-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-transparent" />
                <div className="absolute bottom-6 right-6 left-6 rounded-3xl bg-white/90 p-4 text-right shadow-soft">
                  <p className="text-xs uppercase tracking-[0.2em] text-[var(--color-olive)]">
                    پیشنهاد سرآشپز
                  </p>
                  <p className="font-display mt-2 text-lg">ریب‌آی زعفرانی + سس فلفل</p>
                  <p className="mt-1 text-xs text-[var(--color-muted)]">
                    ویژه شام‌های VIP و رویدادهای خصوصی
                  </p>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section className="pb-16">
          <div className={`${container} grid gap-6 lg:grid-cols-3`}
          >
            {features.map((feature, index) => (
              <div
                key={feature.title}
                className="rounded-4xl border border-white/70 bg-white/80 p-6 shadow-soft animate-fade-up"
                style={{ animationDelay: `${index * 0.15}s` }}
              >
                <div className="flex h-12 w-12 items-center justify-center rounded-full bg-[var(--color-terracotta)]/10 text-[var(--color-terracotta)]">
                  {feature.icon}
                </div>
                <h3 className="font-display mt-4 text-xl">{feature.title}</h3>
                <p className="mt-3 text-sm leading-relaxed text-[var(--color-muted)]">
                  {feature.description}
                </p>
              </div>
            ))}
          </div>
        </section>

        <section id="menu" className="py-16 sm:py-20">
          <div className={container}>
            <div className="text-center">
              <p className="text-sm uppercase tracking-[0.3em] text-[var(--color-olive)]">
                منو کامل آتریا
              </p>
              <h2 className="font-display mt-4 text-3xl sm:text-4xl">
                طعم‌هایی برای هر سلیقه
              </h2>
              <p className="mt-4 text-base text-[var(--color-muted)]">
                تمام آیتم‌ها با مواد اولیه تازه و دستورهای اختصاصی آماده می‌شوند.
              </p>
            </div>

            <div className="mt-8 flex gap-2 overflow-x-auto pb-2">
              {menuCategories.map((category) => (
                <button
                  key={category}
                  type="button"
                  onClick={() => setActiveCategory(category)}
                  aria-pressed={activeCategory === category}
                  className={`whitespace-nowrap rounded-full border px-4 py-2 text-sm transition ${
                    activeCategory === category
                      ? "border-[var(--color-terracotta)] bg-[var(--color-terracotta)] text-white"
                      : "border-white/70 bg-white/80 text-[var(--color-ink)] hover:border-[var(--color-terracotta)]"
                  }`}
                >
                  {category}
                </button>
              ))}
            </div>

            <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
              {filteredItems.map((item) => (
                <MenuItemCard key={`${item.category}-${item.name}`} item={item} />
              ))}
            </div>

            <div className="mt-10 grid gap-5 lg:grid-cols-3">
              {signatureDishes.map((dish) => (
                <div
                  key={dish.title}
                  className="rounded-4xl border border-[var(--color-terracotta)]/20 bg-[var(--color-terracotta)]/10 p-6"
                >
                  <p className="text-xs uppercase tracking-[0.2em] text-[var(--color-terracotta)]">
                    امضای آتریا
                  </p>
                  <h3 className="font-display mt-3 text-xl">{dish.title}</h3>
                  <p className="mt-2 text-sm text-[var(--color-muted)]">
                    {dish.description}
                  </p>
                  <p className="mt-4 text-lg font-semibold text-[var(--color-terracotta)]">
                    {dish.price} هزار تومان
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section id="about" className="py-16 sm:py-20">
          <div className={`${container} grid items-center gap-12 lg:grid-cols-[0.95fr_1.05fr]`}
          >
            <div>
              <p className="text-sm uppercase tracking-[0.3em] text-[var(--color-olive)]">
                درباره آتریا
              </p>
              <h2 className="font-display mt-4 text-3xl sm:text-4xl">
                تعادل بین آشپزی هنری و سرویس دقیق
              </h2>
              <p className="mt-4 text-base leading-relaxed text-[var(--color-muted)]">
                در آتریا ما به تجربه کامل مهمان فکر می‌کنیم: از لحظه ورود تا آخرین جرعه.
                آشپزخانه باز، تیم حرفه‌ای و منوی فصلی باعث می‌شوند هر بازدید حس تازه‌ای
                داشته باشد.
              </p>
              <div className="mt-6 grid gap-4 sm:grid-cols-2">
                <div className="rounded-3xl border border-white/70 bg-white/80 p-4">
                  <p className="text-sm text-[var(--color-muted)]">سرآشپز اجرایی</p>
                  <p className="font-display mt-1 text-lg">نیما قاسمی</p>
                </div>
                <div className="rounded-3xl border border-white/70 bg-white/80 p-4">
                  <p className="text-sm text-[var(--color-muted)]">سبک آشپزی</p>
                  <p className="font-display mt-1 text-lg">مدیترانه‌ای + ایرانی مدرن</p>
                </div>
              </div>
            </div>

            <div className="grid gap-4">
              <div className="glass-panel rounded-4xl p-6">
                <p className="text-xs uppercase tracking-[0.2em] text-[var(--color-olive)]">
                  تجربه‌ی مهمان
                </p>
                <h3 className="font-display mt-3 text-xl">تشریفات اختصاصی برای رویدادها</h3>
                <p className="mt-2 text-sm text-[var(--color-muted)]">
                  امکان طراحی منوی سفارشی، چیدمان اختصاصی، و مدیریت کامل رویدادهای شرکتی.
                </p>
              </div>
              <div className="grid gap-4 sm:grid-cols-2">
                <div className="rounded-4xl border border-white/70 bg-white/80 p-5">
                  <p className="text-xs uppercase tracking-[0.2em] text-[var(--color-olive)]">
                    ظرفیت سالن
                  </p>
                  <p className="font-display mt-2 text-2xl">۱۵۰ نفر</p>
                </div>
                <div className="rounded-4xl border border-white/70 bg-white/80 p-5">
                  <p className="text-xs uppercase tracking-[0.2em] text-[var(--color-olive)]">
                    اتاق VIP
                  </p>
                  <p className="font-display mt-2 text-2xl">۴ اتاق خصوصی</p>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section className="py-16 sm:py-20">
          <div className={container}>
            <div className="flex flex-col gap-6 rounded-4xl border border-white/70 bg-white/80 p-8 lg:flex-row lg:items-center lg:justify-between">
              <div>
                <p className="text-sm uppercase tracking-[0.3em] text-[var(--color-olive)]">
                  داده‌های دمو
                </p>
                <h2 className="font-display mt-3 text-3xl">
                  الهام از برندهای شناخته‌شده جهانی
                </h2>
                <p className="mt-3 text-sm text-[var(--color-muted)]">
                  اطلاعات زیر صرفا برای نمایش چیدمان داده است و جنبه رسمی ندارد.
                </p>
              </div>
              <div className="rounded-3xl border border-[var(--color-terracotta)]/20 bg-[var(--color-terracotta)]/10 px-6 py-4 text-sm text-[var(--color-ink)]">
                لوکس، جهانی، الهام‌بخش
              </div>
            </div>

            <div className="mt-8 grid gap-5 md:grid-cols-3">
              {brandFacts.map((brand) => (
                <div
                  key={brand.name}
                  className="rounded-4xl border border-white/70 bg-white/80 p-6 shadow-soft"
                >
                  <p className="text-xs uppercase tracking-[0.2em] text-[var(--color-olive)]">
                    {brand.city}
                  </p>
                  <h3 className="font-display mt-3 text-2xl">{brand.name}</h3>
                  <p className="mt-2 text-sm text-[var(--color-muted)]">
                    {brand.detail}
                  </p>
                  <p className="mt-4 text-sm font-semibold text-[var(--color-terracotta)]">
                    {brand.stat}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section id="gallery" className="py-16 sm:py-20">
          <div className={container}>
            <div className="text-center">
              <p className="text-sm uppercase tracking-[0.3em] text-[var(--color-olive)]">
                گالری فضا و غذا
              </p>
              <h2 className="font-display mt-4 text-3xl sm:text-4xl">
                فضای آرام با امضای مدرن
              </h2>
            </div>
            <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {galleryImages.map((image) => (
                <div
                  key={image.src}
                  className="group relative overflow-hidden rounded-4xl shadow-soft"
                >
                  <img
                    src={image.src}
                    alt={image.alt}
                    className="h-64 w-full object-cover transition duration-500 group-hover:scale-105"
                    loading="lazy"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-transparent" />
                </div>
              ))}
            </div>
          </div>
        </section>

        <section id="testimonials" className="py-16 sm:py-20">
          <div className={container}>
            <div className="text-center">
              <p className="text-sm uppercase tracking-[0.3em] text-[var(--color-olive)]">
                نظرات مشتریان
              </p>
              <h2 className="font-display mt-4 text-3xl sm:text-4xl">
                تجربه‌هایی که دوباره تکرار می‌شوند
              </h2>
            </div>
            <div className="mt-10 grid gap-6 lg:grid-cols-3">
              {testimonials.map((testimonial) => (
                <div
                  key={testimonial.name}
                  className="rounded-4xl border border-white/70 bg-white/80 p-6 shadow-soft"
                >
                  <p className="text-sm leading-relaxed text-[var(--color-muted)]">
                    “{testimonial.text}”
                  </p>
                  <div className="mt-4">
                    <p className="font-display text-lg">{testimonial.name}</p>
                    <p className="text-xs text-[var(--color-muted)]">
                      {testimonial.role}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section id="reservation" className="py-16 sm:py-20">
          <div className={`${container} grid gap-8 lg:grid-cols-[1.05fr_0.95fr]`}
          >
            <div className="glass-panel rounded-4xl p-8">
              <p className="text-sm uppercase tracking-[0.3em] text-[var(--color-olive)]">
                رزرو آنلاین
              </p>
              <h2 className="font-display mt-3 text-3xl">
                میز خود را برای تجربه‌ای لوکس رزرو کنید
              </h2>
              <p className="mt-4 text-sm leading-relaxed text-[var(--color-muted)]">
                فرم زیر برای ثبت درخواست رزرو طراحی شده است. تیم ما در کمتر از ۳۰ دقیقه
                با شما تماس خواهد گرفت.
              </p>

              <div className="mt-6 grid gap-4 sm:grid-cols-2">
                <div className="rounded-3xl border border-white/70 bg-white/80 p-4">
                  <p className="text-xs text-[var(--color-muted)]">تماس مستقیم</p>
                  <p className="font-display mt-2 text-lg">۲۱-۲۲۲۲۲۲۲۲</p>
                </div>
                <div className="rounded-3xl border border-white/70 bg-white/80 p-4">
                  <p className="text-xs text-[var(--color-muted)]">پیامک رزرو</p>
                  <p className="font-display mt-2 text-lg">۰۹۱۲ ۱۲۳ ۴۵۶۷</p>
                </div>
              </div>

              <div className="mt-6 rounded-3xl border border-white/70 bg-white/80 p-5">
                <p className="text-xs uppercase tracking-[0.2em] text-[var(--color-olive)]">
                  ساعات کاری
                </p>
                <div className="mt-3 space-y-2 text-sm text-[var(--color-muted)]">
                  <div className="flex items-center justify-between">
                    <span>شنبه تا چهارشنبه</span>
                    <span>۱۲:۰۰ - ۲۳:۳۰</span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span>پنجشنبه و جمعه</span>
                    <span>۱۲:۰۰ - ۰۰:۳۰</span>
                  </div>
                </div>
              </div>
            </div>

            <form
              className="rounded-4xl border border-white/70 bg-white/90 p-8 shadow-soft"
              onSubmit={handleReservationSubmit}
            >
              <h3 className="font-display text-2xl">ثبت درخواست رزرو</h3>
              <div className="mt-6 grid gap-4 sm:grid-cols-2">
                <div className="flex flex-col gap-2">
                  <label className="text-xs text-[var(--color-muted)]">نام و نام خانوادگی</label>
                  <input
                    type="text"
                    placeholder="مثال: مریم احمدی"
                    className="w-full rounded-2xl border border-white/70 bg-white/80 px-4 py-3 text-sm"
                  />
                </div>
                <div className="flex flex-col gap-2">
                  <label className="text-xs text-[var(--color-muted)]">شماره تماس</label>
                  <input
                    type="tel"
                    placeholder="۰۹۱۲ ۱۲۳ ۴۵۶۷"
                    className="w-full rounded-2xl border border-white/70 bg-white/80 px-4 py-3 text-sm"
                  />
                </div>
                <div className="flex flex-col gap-2">
                  <label className="text-xs text-[var(--color-muted)]">تاریخ</label>
                  <input
                    type="text"
                    placeholder="مثال: ۲۰ مهر ۱۴۰۳"
                    className="w-full rounded-2xl border border-white/70 bg-white/80 px-4 py-3 text-sm"
                  />
                </div>
                <div className="flex flex-col gap-2">
                  <label className="text-xs text-[var(--color-muted)]">ساعت</label>
                  <input
                    type="text"
                    placeholder="مثال: ۲۰:۳۰"
                    className="w-full rounded-2xl border border-white/70 bg-white/80 px-4 py-3 text-sm"
                  />
                </div>
                <div className="flex flex-col gap-2 sm:col-span-2">
                  <label className="text-xs text-[var(--color-muted)]">تعداد مهمان</label>
                  <select className="w-full rounded-2xl border border-white/70 bg-white/80 px-4 py-3 text-sm">
                    <option>۲ نفر</option>
                    <option>۴ نفر</option>
                    <option>۶ نفر</option>
                    <option>۸ نفر</option>
                    <option>۱۰ نفر و بیشتر</option>
                  </select>
                </div>
              </div>
              <button
                type="submit"
                className="mt-6 w-full rounded-2xl bg-[var(--color-terracotta)] px-6 py-3 text-sm text-white shadow-glow"
              >
                ارسال درخواست رزرو
              </button>
              <p className="mt-4 text-xs text-[var(--color-muted)]">
                با ارسال این فرم، تیم آتریا برای هماهنگی نهایی با شما تماس می‌گیرد.
              </p>
            </form>
          </div>
        </section>

        <section id="contact" className="py-16 sm:py-20">
          <div className={`${container} grid gap-8 lg:grid-cols-[1fr_0.95fr]`}
          >
            <div>
              <p className="text-sm uppercase tracking-[0.3em] text-[var(--color-olive)]">
                ارتباط با ما
              </p>
              <h2 className="font-display mt-4 text-3xl sm:text-4xl">
                آدرس، تماس و شبکه‌های اجتماعی
              </h2>
              <p className="mt-4 text-sm text-[var(--color-muted)]">
                تهران، خیابان فرشته، پلاک ۲۴ — طبقه دوم مجموعه آتریا
              </p>

              <div className="mt-6 grid gap-4 sm:grid-cols-2">
                <div className="rounded-3xl border border-white/70 bg-white/80 p-4">
                  <p className="text-xs text-[var(--color-muted)]">تلفن رزرو</p>
                  <p className="font-display mt-2 text-lg">۲۱-۲۲۲۲۲۲۲۲</p>
                </div>
                <div className="rounded-3xl border border-white/70 bg-white/80 p-4">
                  <p className="text-xs text-[var(--color-muted)]">ایمیل</p>
                  <p className="font-display mt-2 text-lg">hello@atria.demo</p>
                </div>
                <div className="rounded-3xl border border-white/70 bg-white/80 p-4">
                  <p className="text-xs text-[var(--color-muted)]">اینستاگرام</p>
                  <p className="font-display mt-2 text-lg">@atria.restaurant</p>
                </div>
                <div className="rounded-3xl border border-white/70 bg-white/80 p-4">
                  <p className="text-xs text-[var(--color-muted)]">واتساپ</p>
                  <p className="font-display mt-2 text-lg">۰۹۱۲ ۱۲۳ ۴۵۶۷</p>
                </div>
              </div>
            </div>

            <div className="rounded-4xl border border-white/70 bg-white/80 p-6 shadow-soft">
              <p className="text-xs uppercase tracking-[0.2em] text-[var(--color-olive)]">
                نقشه دمو
              </p>
              <div className="mt-4 flex h-64 items-center justify-center rounded-3xl bg-[var(--color-rose)]">
                <div className="text-center">
                  <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-white text-2xl">
                    📍
                  </div>
                  <p className="mt-3 text-sm text-[var(--color-muted)]">
                    موقعیت نمایشی برای ارائه دمو
                  </p>
                </div>
              </div>
              <p className="mt-4 text-sm text-[var(--color-muted)]">
                برای فعال‌سازی نقشه واقعی می‌توانید Google Maps یا Mapbox را اضافه کنید.
              </p>
            </div>
          </div>
        </section>
      </main>

      <footer className="border-t border-white/60 bg-white/70 py-8">
        <div className={`${container} flex flex-col gap-4 text-sm text-[var(--color-muted)] sm:flex-row sm:items-center sm:justify-between`}
        >
          <p>© ۲۰۲۴ رستوران آتریا — تمامی حقوق محفوظ است.</p>
          <div className="flex gap-4">
            <span>سیاست حریم خصوصی</span>
            <span>شرایط استفاده</span>
            <span>پشتیبانی</span>
          </div>
        </div>
      </footer>
    </div>
  );
}
