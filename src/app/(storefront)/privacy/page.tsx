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
    <main className="min-h-screen bg-[#fffefb]">
      {/* Hero */}
      <section className="border-b border-[#eae9e3] bg-[#edf4e9]">
        <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 sm:py-16 lg:px-8">
          <div className="max-w-3xl">
            <span className="inline-flex items-center gap-2 rounded-full bg-white px-4 py-2 text-sm font-medium text-[#123f35]">
              <ShieldCheck size={17} />
              امنیت و اعتماد
            </span>

            <h1 className="mt-5 text-3xl font-black leading-relaxed text-[#123f35] sm:text-4xl">
              سیاست حفظ حریم خصوصی
            </h1>

            <p className="mt-4 max-w-2xl text-sm leading-8 text-gray-600 sm:text-base">
              حفظ اطلاعات شخصی و احترام به حریم خصوصی شما از اصول مهم بیداکو
              است. در این صفحه با نحوه دریافت و استفاده از اطلاعات آشنا می‌شوید.
            </p>
          </div>
        </div>
      </section>

      {/* Content */}
      <section className="mx-auto grid max-w-7xl gap-8 px-4 py-10 sm:px-6 sm:py-14 lg:grid-cols-[250px_minmax(0,1fr)] lg:px-8">
        {/* Table of contents */}
        <aside className="h-fit rounded-2xl border border-[#eae9e3] bg-white p-5 lg:sticky lg:top-24">
          <h2 className="mb-4 font-bold text-[#123f35]">فهرست مطالب</h2>

          <nav className="flex gap-2 overflow-x-auto pb-1 lg:flex-col lg:overflow-visible">
            {sections.map((section) => (
              <a
                key={section.id}
                href={`#${section.id}`}
                className="shrink-0 rounded-lg px-3 py-2.5 text-sm text-gray-600 transition hover:bg-[#edf4e9] hover:text-[#123f35]"
              >
                {section.title}
              </a>
            ))}
            <a
              href="#contact"
              className="shrink-0 rounded-lg px-3 py-2.5 text-sm text-gray-600 transition hover:bg-[#edf4e9] hover:text-[#123f35]"
            >
              ارتباط با ما
            </a>
          </nav>
        </aside>

        {/* Privacy content */}
        <div className="min-w-0">
          <div className="mb-6 rounded-2xl border border-[#eae9e3] bg-white p-5 sm:p-7">
            <p className="text-sm leading-8 text-gray-600">
              این سیاست توضیح می‌دهد که اطلاعات کاربران در چه شرایطی دریافت،
              استفاده و نگهداری می‌شوند. استفاده از خدمات بیداکو به معنی مطالعه
              این سیاست است. اطلاعات این صفحه باید با ابزارها و فرایندهای واقعی
              فروشگاه تطبیق داده شوند.
            </p>
          </div>

          <div className="space-y-5">
            {sections.map((section) => {
              const Icon = section.icon;

              return (
                <section
                  key={section.id}
                  id={section.id}
                  className="scroll-mt-28 rounded-2xl border border-[#eae9e3] bg-white p-5 sm:p-7"
                >
                  <div className="mb-5 flex items-center gap-3">
                    <span className="flex size-11 shrink-0 items-center justify-center rounded-xl bg-[#edf4e9] text-[#123f35]">
                      <Icon size={21} />
                    </span>

                    <h2 className="text-base font-bold text-[#123f35] sm:text-lg">
                      {section.title}
                    </h2>
                  </div>

                  <div className="space-y-3">
                    {section.paragraphs.map((paragraph, index) => (
                      <p
                        key={index}
                        className="text-sm leading-8 text-gray-600"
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
            className="mt-6 scroll-mt-28 rounded-2xl bg-[#123f35] p-6 sm:p-8"
          >
            <div className="flex flex-col gap-5 sm:flex-row sm:items-center sm:justify-between">
              <div>
                <div className="flex items-center gap-2 text-white">
                  <Headphones size={21} />
                  <h2 className="font-bold">
                    درباره اطلاعات شخصی خود سؤالی دارید؟
                  </h2>
                </div>

                <p className="mt-3 text-sm leading-7 text-white/70">
                  برای ثبت درخواست یا دریافت راهنمایی با پشتیبانی بیداکو ارتباط
                  بگیرید.
                </p>
              </div>

              <Link
                href="/contact"
                className="inline-flex shrink-0 items-center justify-center rounded-xl bg-white px-5 py-3 text-sm font-bold text-[#123f35] transition hover:bg-[#edf4e9]"
              >
                تماس با ما
              </Link>
            </div>
          </section>

          {/* Terms link */}
          <div className="mt-6 text-center">
            <Link
              href="/terms"
              className="text-sm font-semibold text-[#456b50] transition hover:text-[#123f35]"
            >
              مطالعه قوانین و شرایط استفاده
            </Link>
          </div>
        </div>
      </section>
    </main>
  );
}
