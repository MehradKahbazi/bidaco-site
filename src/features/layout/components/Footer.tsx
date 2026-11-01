import Brand from "./Brand";
import FooterLinks from "./FooterLinks";
import SocialLinks from "./SocialLinks";
import NewsletterForm from "@/features/newsletter/components/NewsletterForm";

export default function Footer() {
  return (
    <footer id="contact" className="bg-[#103e34] text-[#f5f8f4]">
      <div className="mx-auto grid max-w-[1120px] grid-cols-2 gap-x-6 gap-y-8 px-5 pb-6 pt-7 sm:grid-cols-4 sm:gap-8 sm:px-6">
        <div className="col-span-2 sm:col-span-1">
          <Brand />

          <p className="mb-4 mt-2 text-[14px] text-[#c2d0c8]">
            انتخابی سبز برای آینده
          </p>

          <SocialLinks />
        </div>

        <FooterLinks />

        {/* <NewsletterForm /> */}
      </div>

      <div className="mx-auto flex max-w-[1120px] flex-col gap-2 border-t border-white/10 px-5 py-3 text-[13px] text-[#c2d2c9] sm:flex-row sm:items-center sm:justify-between sm:px-6">
        <span>© تمامی حقوق مادی و معنوی محفوظ است.</span>
        <span>بیداکو، همراه کسب‌وکارها و ایده‌های شما</span>
      </div>
    </footer>
  );
}
