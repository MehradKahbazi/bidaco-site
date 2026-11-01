import Link from "next/link";
import {
  Leaf,
  ShieldCheck,
  PackageCheck,
  Heart,
  ArrowLeft,
  Sparkles,
} from "lucide-react";

const values = [
  {
    icon: ShieldCheck,
    title: "کیفیت و اطمینان",
    description:
      "تلاش می‌کنیم تجربه‌ای مطمئن در انتخاب و تهیه محصولات کاغذی فراهم کنیم.",
  },
  {
    icon: PackageCheck,
    title: "خرید آسان",
    description: "محصولات موردنیازتان را به‌سادگی بررسی، مقایسه و انتخاب کنید.",
  },
  {
    icon: Heart,
    title: "توجه به مشتری",
    description: "نیاز و رضایت مشتری، بخش مهمی از مسیر رشد و بهبود ماست.",
  },
];

export default function AboutPage() {
  return (
    <main className="min-h-screen bg-[#fffefb] text-gray-800">
      {/* Hero */}
      <section className="overflow-hidden bg-[#edf4e9]">
        <div className="mx-auto grid max-w-7xl items-center gap-8 px-4 py-14 sm:px-6 sm:py-20 lg:grid-cols-2 lg:px-8">
          <div>
            <span className="inline-flex items-center gap-2 rounded-full bg-white px-4 py-2 text-sm font-medium text-[#123f35]">
              <Leaf size={16} />
              درباره بیداکو
            </span>

            <h1 className="mt-6 text-3xl leading-relaxed font-bold text-[#123f35] sm:text-4xl lg:text-5xl">
              انتخابی ساده‌تر برای دنیای کاغذ
            </h1>

            <p className="mt-5 max-w-xl text-sm leading-8 text-gray-600 sm:text-base">
              بیداکو با هدف ساده‌تر کردن تجربه خرید محصولات کاغذی شکل گرفته است.
              تلاش می‌کنیم انتخاب و تهیه محصولات موردنیاز شما، تجربه‌ای راحت و
              دلنشین باشد.
            </p>

            <Link
              href="/category/all"
              className="mt-7 inline-flex min-h-12 items-center gap-3 rounded-xl bg-[#123f35] px-6 py-3 text-sm font-semibold text-white transition hover:bg-[#1b5547]"
            >
              مشاهده محصولات
              <ArrowLeft size={18} />
            </Link>
          </div>

          <div className="relative flex min-h-64 items-center justify-center sm:min-h-80">
            <div className="absolute h-64 w-64 rounded-full bg-[#dce8d6] sm:h-80 sm:w-80" />
            <div className="relative flex h-52 w-52 rotate-[-5deg] items-center justify-center rounded-3xl border border-[#e5e4da] bg-white shadow-xl sm:h-64 sm:w-64">
              <div className="flex flex-col items-center gap-4">
                <Leaf size={58} strokeWidth={1.2} className="text-[#123f35]" />
                <span className="text-3xl font-bold tracking-tight text-[#123f35]">
                  بیداکو
                </span>
                <span className="text-xs text-gray-400">
                  انتخابی برای هر ایده
                </span>
              </div>
            </div>
            <Sparkles
              size={30}
              className="absolute right-8 top-8 text-[#78936e]"
            />
          </div>
        </div>
      </section>

      {/* Introduction */}
      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 sm:py-20 lg:px-8">
        <div className="mx-auto max-w-3xl text-center">
          <span className="text-sm font-semibold text-[#78936e]">
            داستان ما
          </span>

          <h2 className="mt-3 text-2xl font-bold text-[#123f35] sm:text-3xl">
            بیداکو با یک ایده ساده
          </h2>

          <p className="mt-6 text-sm leading-9 text-gray-600 sm:text-base">
            پیدا کردن محصول مناسب نباید پیچیده باشد. ما در بیداکو تلاش می‌کنیم
            محصولات کاغذی را در فضایی ساده و قابل‌فهم در اختیار شما قرار دهیم؛
            فضایی که بتوانید با خیال راحت محصولات را بررسی کنید و متناسب با
            نیازتان انتخاب داشته باشید.
          </p>

          <p className="mt-4 text-sm leading-9 text-gray-600 sm:text-base">
            هدف ما ساخت تجربه‌ای بهتر برای خرید آنلاین است؛ از لحظه جستجو و
            انتخاب محصول تا دریافت سفارش.
          </p>
        </div>
      </section>

      {/* Values */}
      <section className="bg-[#f7f7f2] py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mx-auto mb-10 max-w-2xl text-center">
            <span className="text-sm font-semibold text-[#78936e]">
              آنچه برای ما مهم است
            </span>
            <h2 className="mt-3 text-2xl font-bold text-[#123f35] sm:text-3xl">
              ارزش‌های بیداکو
            </h2>
          </div>

          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {values.map(({ icon: Icon, title, description }) => (
              <article
                key={title}
                className="rounded-2xl border border-[#eae9e3] bg-white p-6 transition hover:-translate-y-1 hover:shadow-md"
              >
                <div className="flex size-12 items-center justify-center rounded-xl bg-[#edf4e9] text-[#123f35]">
                  <Icon size={24} />
                </div>

                <h3 className="mt-5 font-bold text-[#123f35]">{title}</h3>

                <p className="mt-3 text-sm leading-7 text-gray-500">
                  {description}
                </p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 sm:py-20 lg:px-8">
        <div className="rounded-3xl bg-[#123f35] px-6 py-12 text-center sm:px-12">
          <h2 className="text-2xl font-bold text-white sm:text-3xl">
            آماده انتخاب هستید؟
          </h2>

          <p className="mx-auto mt-4 max-w-xl text-sm leading-7 text-white/70">
            محصولات کاغذی موردنیازتان را در بیداکو پیدا کنید.
          </p>

          <Link
            href="/category/all"
            className="mt-7 inline-flex min-h-12 items-center gap-2 rounded-xl bg-white px-6 py-3 text-sm font-bold text-[#123f35] transition hover:bg-[#edf4e9]"
          >
            شروع خرید
            <ArrowLeft size={18} />
          </Link>
        </div>
      </section>
    </main>
  );
}
