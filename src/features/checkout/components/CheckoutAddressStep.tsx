import type { CheckoutCustomer } from "../types/checkout.types";

type CheckoutAddressStepProps = {
  customer: CheckoutCustomer;
  onChange: (customer: CheckoutCustomer) => void;
  onContinue: () => void;
};

const fields: {
  name: keyof CheckoutCustomer;
  label: string;
  placeholder: string;
  type?: string;
  fullWidth?: boolean;
  maxLength?: number;
}[] = [
  {
    name: "firstName",
    label: "نام",
    placeholder: "نام گیرنده",
  },
  {
    name: "lastName",
    label: "نام خانوادگی",
    placeholder: "نام خانوادگی گیرنده",
  },
  {
    name: "mobile",
    label: "شماره موبایل",
    placeholder: "09xxxxxxxxx",
    type: "tel",
    maxLength: 11,
  },
  {
    name: "province",
    label: "استان",
    placeholder: "استان",
  },
  {
    name: "city",
    label: "شهر",
    placeholder: "شهر",
  },
  {
    name: "postalCode",
    label: "کد پستی",
    placeholder: "کد پستی ۱۰ رقمی",
    maxLength: 10,
  },
];

export default function CheckoutAddressStep({
  customer,
  onChange,
  onContinue,
}: CheckoutAddressStepProps) {
  function updateField(name: keyof CheckoutCustomer, value: string) {
    onChange({ ...customer, [name]: value });
  }

  return (
    <form
      onSubmit={(event) => {
        event.preventDefault();
        onContinue();
      }}
      className="space-y-5"
    >
      <div>
        <h2 className="text-lg font-bold text-[#123f35]">اطلاعات گیرنده</h2>
        <p className="mt-1 text-sm text-[#777970]">
          اطلاعات تحویل سفارش را وارد کن.
        </p>
      </div>

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
        {fields.map((field) => (
          <label key={field.name} className="block space-y-2">
            <span className="text-sm font-medium text-[#303b32]">
              {field.label}
              <span className="text-red-500"> *</span>
            </span>

            <input
              required
              name={field.name}
              type={field.type ?? "text"}
              value={customer[field.name]}
              maxLength={field.maxLength}
              inputMode={
                field.name === "mobile" || field.name === "postalCode"
                  ? "numeric"
                  : undefined
              }
              onChange={(event) => updateField(field.name, event.target.value)}
              placeholder={field.placeholder}
              className="min-h-12 w-full rounded-xl border border-[#e3e4dc] bg-white px-3 text-sm text-[#303b32] outline-none transition focus:border-[#123f35] focus:ring-2 focus:ring-[#123f35]/10"
            />
          </label>
        ))}

        <label className="space-y-2 sm:col-span-2">
          <span className="text-sm font-medium text-[#303b32]">
            آدرس کامل <span className="text-red-500">*</span>
          </span>

          <textarea
            required
            name="address"
            value={customer.address}
            onChange={(event) => updateField("address", event.target.value)}
            rows={3}
            placeholder="خیابان، کوچه، پلاک، واحد و سایر جزئیات"
            className="w-full resize-y rounded-xl border border-[#e3e4dc] bg-white px-3 py-3 text-sm text-[#303b32] outline-none transition focus:border-[#123f35] focus:ring-2 focus:ring-[#123f35]/10"
          />
        </label>
      </div>

      <div className="flex justify-end border-t border-[#eae9e3] pt-5">
        <button
          type="submit"
          className="min-h-12 w-full rounded-xl bg-[#123f35] px-6 text-sm font-semibold text-white transition-colors hover:bg-[#1b5548] sm:w-auto"
        >
          ادامه و انتخاب روش ارسال
        </button>
      </div>
    </form>
  );
}
