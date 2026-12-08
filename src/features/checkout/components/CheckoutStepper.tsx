import { Check } from "lucide-react";

import type { CheckoutStep } from "../types/checkout.types";

/**
 * Static checkout step definitions.
 */
const steps: Array<{
  id: CheckoutStep;
  title: string;
}> = [
  {
    id: 1,
    title: "آدرس تحویل",
  },
  {
    id: 2,
    title: "روش ارسال",
  },
  {
    id: 3,
    title: "بازبینی و ثبت",
  },
];

/**
 * Props accepted by the checkout stepper.
 */
type CheckoutStepperProps = {
  /** Currently active checkout step. */
  currentStep: CheckoutStep;

  /** Called when the customer navigates to a completed step. */
  onStepClick: (step: CheckoutStep) => void;
};

/**
 * Displays checkout progress and allows navigation to completed steps.
 *
 * @param props - Stepper component properties.
 * @returns Checkout progress navigation.
 */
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
                disabled={!completed}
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
