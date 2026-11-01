import Link from "next/link";
import {
  FileText,
  ShoppingBag,
  CreditCard,
  Truck,
  RefreshCcw,
  ShieldCheck,
  Headphones,
} from "lucide-react";

const sections = [
  {
    id: "general",
    title: "۱. شرایط عمومی",
    icon: FileText,
    content: [
      "استفاده از وب‌سایت بیداکو به معنی مطالعه و پذیرش شرایط و قوانین آن است. این شرایط ممکن است در طول زمان به‌روزرسانی شوند.",
      "کاربران موظف‌اند هنگام استفاده از خدمات سایت، اطلاعات صحیح و معتبر ارائه دهند و از هرگونه استفاده غیرمجاز از خدمات خودداری کنند.",
    ],
  },
  {
    id: "orders",
    title: "۲. ثبت و پیگیری سفارش",
    icon: ShoppingBag,
    content: [
      "کاربران می‌توانند محصولات موردنظر خود را از طریق وب‌سایت انتخاب و سفارش خود را ثبت کنند.",
      "ثبت سفارش به‌تنهایی به معنی تأیید نهایی آن نیست. سفارش پس از بررسی اطلاعات و تأیید پرداخت، وارد مراحل پردازش و ارسال خواهد شد.",
      "در صورت بروز مشکل در موجودی یا اطلاعات محصول، موضوع از طریق راه‌های ارتباطی ثبت‌شده به اطلاع مشتری خواهد رسید.",
    ],
  },
  {
    id: "payment",
    title: "۳. قیمت‌ها و پرداخت",
    icon: CreditCard,
    content: [
      "قیمت محصولات در وب‌سایت به واحد پولی مشخص‌شده نمایش داده می‌شود و مبلغ نهایی سفارش پیش از پرداخت قابل مشاهده است.",
      "پرداخت سفارش باید از طریق روش‌های پرداخت فعال و ارائه‌شده در وب‌سایت انجام شود.",
      "در صورت بروز خطا در پرداخت یا مغایرت در وضعیت تراکنش، مشتری می‌تواند از طریق پشتیبانی موضوع را پیگیری کند.",
    ],
  },
  {
    id: "shipping",
    title: "۴. ارسال سفارش‌ها",
    icon: Truck,
    content: [
      "سفارش‌ها به نشانی ثبت‌شده توسط مشتری ارسال می‌شوند؛ بنابراین وارد کردن اطلاعات دقیق نشانی و شماره تماس ضروری است.",
      "هزینه و زمان تقریبی ارسال، بر اساس روش ارسال و مقصد، در مراحل ثبت سفارش نمایش داده خواهد شد.",
      "در صورت تغییر نشانی پس از ثبت سفارش، مشتری باید پیش از ارسال با پشتیبانی هماهنگ کند.",
    ],
  },
  {
    id: "returns",
    title: "۵. لغو سفارش و بازگشت کالا",
    icon: RefreshCcw,
    content: [
      "درخواست لغو یا بازگشت کالا باید از طریق راه‌های ارتباطی پشتیبانی ثبت شود.",
      "امکان بازگشت کالا به نوع محصول، وضعیت کالا و شرایط اعلام‌شده برای آن بستگی دارد.",
      "جزئیات شرایط بازگشت، مهلت درخواست و مراحل بررسی باید پیش از نهایی شدن خرید در اختیار مشتری قرار گیرد.",
    ],
  },
  {
    id: "responsibility",
    title: "۶. مسئولیت کاربران",
    icon: ShieldCheck,
    content: [
      "کاربران مسئول صحت اطلاعاتی هستند که هنگام ثبت‌نام، ثبت سفارش یا استفاده از خدمات سایت وارد می‌کنند.",
      "هر کاربر باید از اطلاعات ورود و حساب کاربری خود محافظت کند و از در اختیار گذاشتن آن‌ها به دیگران خودداری کند.",
      "استفاده از وب‌سایت برای فعالیت‌های غیرقانونی یا ایجاد اختلال در عملکرد آن مجاز نیست.",
    ],
  },
];

export default function TermsPage() {
  return (
    <main className="min-h-screen bg-[#fffefb]">
      {/* Hero */}
      <section className="border-b border-[#eae9e3] bg-[#edf4e9]">
        <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 sm:py-16 lg:px-8">
          <div className="max-w-3xl">
            <span className="inline-flex items-center gap-2 rounded-full bg-white px-4 py-2 text-sm font-medium text-[#123f35]">
              <FileText size={17} />
              اطلاعات حقوقی
            </span>

            <h1 className="mt-5 text-3xl font-black leading-relaxed text-[#123f35] sm:text-4xl">
              قوانین و شرایط استفاده
            </h1>

            <p className="mt-4 max-w-2xl text-sm leading-8 text-gray-600 sm:text-base">
              لطفاً پیش از استفاده از خدمات بیداکو، شرایط و قوانین زیر را مطالعه
              کنید.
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
              href="#support"
              className="shrink-0 rounded-lg px-3 py-2.5 text-sm text-gray-600 transition hover:bg-[#edf4e9] hover:text-[#123f35]"
            >
              ارتباط با پشتیبانی
            </a>
          </nav>
        </aside>

        {/* Terms sections */}
        <div className="min-w-0">
          <div className="mb-6 rounded-2xl border border-[#eae9e3] bg-white p-5 sm:p-7">
            <p className="text-sm leading-8 text-gray-600">
              این صفحه چارچوب کلی استفاده از خدمات فروشگاه اینترنتی بیداکو را
              توضیح می‌دهد. پیش از انتشار نهایی، لازم است مفاد آن با فرایندهای
              واقعی فروشگاه و الزامات قانونی مربوط به کسب‌وکار تطبیق داده شود.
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
                    {section.content.map((paragraph, index) => (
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

          {/* Support */}
          <section
            id="support"
            className="mt-6 scroll-mt-28 rounded-2xl bg-[#123f35] p-6 sm:p-8"
          >
            <div className="flex flex-col gap-5 sm:flex-row sm:items-center sm:justify-between">
              <div>
                <div className="flex items-center gap-2 text-white">
                  <Headphones size={21} />
                  <h2 className="font-bold">سؤالی درباره قوانین دارید؟</h2>
                </div>

                <p className="mt-3 text-sm leading-7 text-white/70">
                  برای دریافت راهنمایی بیشتر با تیم پشتیبانی بیداکو در ارتباط
                  باشید.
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
        </div>
      </section>
    </main>
  );
}
