import Link from "next/link";
import {
  ShieldCheck,
  UserRound,
  Database,
  LockKeyhole,
  Cookie,
  Share2,
  RefreshCcw,
  Headphones,
} from "lucide-react";

const sections = [
  {
    id: "collected-data",
    title: "۱. چه اطلاعاتی جمع‌آوری می‌شوند؟",
    icon: UserRound,
    paragraphs: [
      "برای ارائه خدمات فروشگاه، ممکن است اطلاعاتی مانند نام، شماره تماس، نشانی، ایمیل و اطلاعات موردنیاز برای ثبت و ارسال سفارش دریافت شود.",
      "همچنین برخی اطلاعات فنی مانند نوع مرورگر، دستگاه و داده‌های مربوط به نحوه استفاده از وب‌سایت ممکن است برای بهبود عملکرد و تجربه کاربری ثبت شوند.",
    ],
  },
  {
    id: "data-usage",
    title: "۲. اطلاعات شما چگونه استفاده می‌شوند؟",
    icon: Database,
    paragraphs: [
      "اطلاعات دریافتی با هدف مدیریت حساب کاربری، ثبت و پردازش سفارش‌ها، ارسال محصولات و پاسخگویی به درخواست‌های مشتریان استفاده می‌شوند.",
      "همچنین ممکن است از داده‌های غیرشخصی و آماری برای تحلیل عملکرد وب‌سایت و بهبود خدمات استفاده شود.",
    ],
  },
  {
    id: "data-security",
    title: "۳. امنیت اطلاعات",
    icon: LockKeyhole,
    paragraphs: [
      "بیداکو برای محافظت از اطلاعات کاربران، اقدامات امنیتی متناسب با ماهیت خدمات و اطلاعات نگهداری‌شده را در نظر می‌گیرد.",
      "با این حال، هیچ روش انتقال یا ذخیره‌سازی اطلاعات در اینترنت امنیت مطلق را تضمین نمی‌کند.",
    ],
  },
  {
    id: "cookies",
    title: "۴. کوکی‌ها و فناوری‌های مشابه",
    icon: Cookie,
    paragraphs: [
      "ممکن است وب‌سایت برای حفظ وضعیت ورود، مدیریت سبد خرید، ذخیره تنظیمات و بهبود تجربه کاربری از کوکی‌ها یا فناوری‌های مشابه استفاده کند.",
      "کاربران می‌توانند از طریق تنظیمات مرورگر خود، کوکی‌ها را مدیریت یا محدود کنند؛ البته برخی قابلیت‌های سایت ممکن است تحت تأثیر قرار بگیرند.",
    ],
  },
  {
    id: "third-party",
    title: "۵. اشتراک‌گذاری اطلاعات با اشخاص ثالث",
    icon: Share2,
    paragraphs: [
      "اطلاعات موردنیاز برای انجام سفارش ممکن است در حد ضرورت با ارائه‌دهندگان خدمات مرتبط، مانند شرکت‌های حمل‌ونقل یا سرویس‌های پرداخت، به اشتراک گذاشته شود.",
      "اطلاعات کاربران نباید بدون مبنای قانونی یا رضایت لازم، برای اهداف نامرتبط در اختیار اشخاص دیگر قرار گیرد.",
    ],
  },
  {
    id: "user-rights",
    title: "۶. حقوق کاربران",
    icon: UserRound,
    paragraphs: [
      "کاربران می‌توانند برای بررسی، اصلاح یا درخواست حذف اطلاعات شخصی خود، از طریق راه‌های ارتباطی پشتیبانی درخواست ثبت کنند.",
      "رسیدگی به درخواست‌ها با توجه به الزامات قانونی و ضرورت نگهداری برخی اطلاعات برای انجام تعهدات فروشگاه انجام خواهد شد.",
    ],
  },
  {
    id: "policy-changes",
    title: "۷. تغییرات سیاست حریم خصوصی",
    icon: RefreshCcw,
    paragraphs: [
      "ممکن است این سیاست در صورت تغییر خدمات، فرایندهای فروشگاه یا الزامات قانونی به‌روزرسانی شود.",
      "نسخه جدید از طریق همین صفحه در دسترس کاربران قرار خواهد گرفت.",
    ],
  },
];

export default function PrivacyPage() {
  return (
    <main className="min-h-screen w-full overflow-x-clip bg-[#fffefb]">
      {/* Hero */}
      <section className="border-b border-[#eae9e3] bg-[#edf4e9]">
        <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 sm:py-16 lg:px-8">
          <div className="max-w-3xl">
            <span className="inline-flex max-w-full items-center gap-2 rounded-full bg-white px-3 py-2 text-xs font-medium text-[#123f35] sm:px-4 sm:text-sm">
              <ShieldCheck size={17} className="shrink-0" />
              امنیت و اعتماد
            </span>

            <h1 className="mt-5 break-words text-2xl font-black leading-relaxed text-[#123f35] sm:text-4xl">
              سیاست حفظ حریم خصوصی
            </h1>

            <p className="mt-3 max-w-2xl text-sm leading-8 text-gray-600 sm:mt-4 sm:text-base">
              حفظ اطلاعات شخصی و احترام به حریم خصوصی شما از اصول مهم بیداکو
              است. در این صفحه با نحوه دریافت و استفاده از اطلاعات آشنا می‌شوید.
            </p>
          </div>
        </div>
      </section>

      {/* Content */}
      <section className="mx-auto grid w-full max-w-7xl grid-cols-1 gap-6 px-4 py-8 sm:px-6 sm:py-12 lg:grid-cols-[250px_minmax(0,1fr)] lg:gap-8 lg:px-8 lg:py-14">
        {/* Table of contents */}
        <aside className="h-fit min-w-0 rounded-xl border border-[#eae9e3] bg-white p-4 sm:rounded-2xl sm:p-5 lg:sticky lg:top-24">
          <h2 className="mb-3 text-sm font-bold text-[#123f35] sm:mb-4 sm:text-base">
            فهرست مطالب
          </h2>

          <nav className="-mx-4 flex min-w-0 gap-2 overflow-x-auto px-4 pb-2 [scrollbar-width:thin] lg:mx-0 lg:flex-col lg:overflow-visible lg:px-0 lg:pb-0">
            {sections.map((section) => (
              <a
                key={section.id}
                href={`#${section.id}`}
                className="flex min-h-10 shrink-0 items-center rounded-lg bg-[#f6f6f1] px-3 py-2.5 text-xs text-gray-600 transition hover:bg-[#edf4e9] hover:text-[#123f35] sm:text-sm lg:w-full lg:bg-transparent"
              >
                {section.title}
              </a>
            ))}

            <a
              href="#contact"
              className="flex min-h-10 shrink-0 items-center whitespace-nowrap rounded-lg bg-[#f6f6f1] px-3 py-2.5 text-xs text-gray-600 transition hover:bg-[#edf4e9] hover:text-[#123f35] sm:text-sm lg:w-full lg:bg-transparent"
            >
              ارتباط با ما
            </a>
          </nav>
        </aside>

        {/* Privacy content */}
        <div className="min-w-0">
          <div className="mb-5 rounded-xl border border-[#eae9e3] bg-white p-4 sm:mb-6 sm:rounded-2xl sm:p-7">
            <p className="break-words text-sm leading-8 text-gray-600">
              این سیاست توضیح می‌دهد که اطلاعات کاربران در چه شرایطی دریافت،
              استفاده و نگهداری می‌شوند. استفاده از خدمات بیداکو به معنی مطالعه
              این سیاست است. اطلاعات این صفحه باید با ابزارها و فرایندهای واقعی
              فروشگاه تطبیق داده شوند.
            </p>
          </div>

          <div className="space-y-4 sm:space-y-5">
            {sections.map((section) => {
              const Icon = section.icon;

              return (
                <section
                  key={section.id}
                  id={section.id}
                  className="scroll-mt-24 min-w-0 rounded-xl border border-[#eae9e3] bg-white p-4 sm:scroll-mt-28 sm:rounded-2xl sm:p-7"
                >
                  <div className="mb-4 flex min-w-0 items-center gap-3 sm:mb-5">
                    <span className="flex size-10 shrink-0 items-center justify-center rounded-xl bg-[#edf4e9] text-[#123f35] sm:size-11">
                      <Icon size={20} />
                    </span>

                    <h2 className="min-w-0 break-words text-sm font-bold leading-7 text-[#123f35] sm:text-lg">
                      {section.title}
                    </h2>
                  </div>

                  <div className="space-y-3 sm:space-y-4">
                    {section.paragraphs.map((paragraph, index) => (
                      <p
                        key={index}
                        className="break-words text-justify text-sm leading-8 text-gray-600"
                      >
                        {paragraph}
                      </p>
                    ))}
                  </div>
                </section>
              );
            })}
          </div>

          {/* Contact CTA */}
          <section
            id="contact"
            className="mt-5 scroll-mt-24 rounded-xl bg-[#123f35] p-4 sm:mt-6 sm:scroll-mt-28 sm:rounded-2xl sm:p-8"
          >
            <div className="flex flex-col gap-5 sm:gap-6 md:flex-row md:items-center md:justify-between">
              <div className="min-w-0">
                <div className="flex items-center gap-2 text-white">
                  <Headphones size={21} className="shrink-0" />
                  <h2 className="break-words text-sm font-bold leading-7 sm:text-base">
                    درباره اطلاعات شخصی خود سؤالی دارید؟
                  </h2>
                </div>

                <p className="mt-2 text-sm leading-7 text-white/70">
                  برای ثبت درخواست یا دریافت راهنمایی با پشتیبانی بیداکو ارتباط
                  بگیرید.
                </p>
              </div>

              <Link
                href="/contact"
                className="inline-flex min-h-11 w-full shrink-0 items-center justify-center rounded-xl bg-white px-5 py-3 text-sm font-bold text-[#123f35] transition hover:bg-[#edf4e9] sm:w-auto"
              >
                تماس با ما
              </Link>
            </div>
          </section>

          {/* Terms link */}
          <div className="mt-5 text-center sm:mt-6">
            <Link
              href="/terms"
              className="inline-block break-words text-sm font-semibold text-[#456b50] transition hover:text-[#123f35]"
            >
              مطالعه قوانین و شرایط استفاده
            </Link>
          </div>
        </div>
      </section>
    </main>
  );
}
