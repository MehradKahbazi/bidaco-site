import { Check } from "lucide-react";
import type { CheckoutStep } from "../types/checkout.types";

const steps: { id: CheckoutStep; title: string }[] = [
  { id: 1, title: "اطلاعات گیرنده" },
  { id: 2, title: "روش ارسال" },
  { id: 3, title: "پرداخت و تأیید" },
];

type CheckoutStepperProps = {
  currentStep: CheckoutStep;
  onStepClick: (step: CheckoutStep) => void;
};

export default function CheckoutStepper({
  currentStep,
  onStepClick,
}: CheckoutStepperProps) {
  return (
    <nav aria-label="مراحل ثبت سفارش" className="w-full">
      <ol className="flex items-start">
        {steps.map((step, index) => {
          const completed = step.id < currentStep;
          const active = step.id === currentStep;
          const clickable = step.id < currentStep;

          return (
            <li
              key={step.id}
              className={`relative flex flex-1 flex-col items-center ${
                index < steps.length - 1
                  ? "after:absolute after:right-[calc(50%+22px)] after:top-5 after:h-0.5 after:w-[calc(100%-44px)]"
                  : ""
              } ${
                index < steps.length - 1 && completed
                  ? "after:bg-[#123f35]"
                  : index < steps.length - 1
                    ? "after:bg-[#eae9e3]"
                    : ""
              }`}
            >
              <button
                type="button"
                disabled={!clickable}
                onClick={() => onStepClick(step.id)}
                aria-current={active ? "step" : undefined}
                className="relative z-10 flex flex-col items-center gap-2 disabled:cursor-default"
              >
                <span
                  className={`flex size-10 items-center justify-center rounded-full border-2 transition-colors ${
                    completed || active
                      ? "border-[#123f35] bg-[#123f35] text-white"
                      : "border-[#e0e1d9] bg-white text-[#777970]"
                  }`}
                >
                  {completed ? (
                    <Check size={19} />
                  ) : (
                    <span className="text-sm font-semibold">{step.id}</span>
                  )}
                </span>

                <span
                  className={`whitespace-nowrap text-center text-xs sm:text-sm ${
                    active
                      ? "font-bold text-[#123f35]"
                      : completed
                        ? "font-medium text-[#123f35]"
                        : "text-[#777970]"
                  }`}
                >
                  {step.title}
                </span>
              </button>
            </li>
          );
        })}
      </ol>
    </nav>
  );
}
