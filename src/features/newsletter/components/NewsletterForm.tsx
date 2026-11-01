export default function NewsletterForm() {
  return (
    <div
      id="blog"
      className="col-span-2 flex flex-col items-start gap-2 sm:col-span-1"
    >
      <h3 className="text-base font-bold">عضویت در خبرنامه</h3>

      <p className="text-[14px] leading-5 text-[#d0ddd6]">
        برای اطلاع از جدیدترین محصولات و پیشنهادهای ویژه، ایمیل خود را وارد
        کنید.
      </p>

      <form
        className="flex w-full gap-1.5"
        onSubmit={(event) => event.preventDefault()}
      >
        <input
          type="email"
          placeholder="ایمیل شما"
          aria-label="ایمیل شما"
          className="h-8 min-w-0 flex-1 rounded-full border-0 bg-white px-3 text-[14px] text-[#24473c] outline-none placeholder:text-[#939995] focus:ring-2 focus:ring-[#6a9a72]"
        />

        <button
          type="submit"
          className="rounded-full bg-[#3c8066] px-4 text-[14px] font-semibold text-white"
        >
          عضویت
        </button>
      </form>
    </div>
  );
}
