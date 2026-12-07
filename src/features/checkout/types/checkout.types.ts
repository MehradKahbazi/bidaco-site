/**
 * Available checkout navigation steps.
 */
export type CheckoutStep = 1 | 2;

/**
 * Legacy shipping method identifiers.
 *
 * @deprecated Shipping selection is not currently supported by the backend.
 */
export type ShippingMethod = "standard" | "express";

/**
 * Legacy payment method identifiers.
 *
 * @deprecated Cash on delivery is not currently supported by the backend.
 */
export type PaymentMethod = "online" | "cash-on-delivery";

/**
 * Legacy customer information collected by the mock checkout.
 *
 * @deprecated Checkout now uses saved customer addresses.
 */
export type CheckoutCustomer = {
  firstName: string;
  lastName: string;
  mobile: string;
  province: string;
  city: string;
  address: string;
  postalCode: string;
};

/**
 * Legacy mock checkout state.
 *
 * @deprecated The real checkout flow manages its state in CheckoutPage.
 */
export type CheckoutState = {
  currentStep: CheckoutStep;
  customer: CheckoutCustomer;
  shippingMethod: ShippingMethod | null;
  paymentMethod: PaymentMethod | null;
};

/**
 * Legacy mock checkout product.
 *
 * @deprecated The checkout summary now uses actual cart items.
 */
export type CheckoutProduct = {
  id: string;
  title: string;
  image: string;
  unitPrice: number;
  quantity: number;
};

/**
 * Legacy mock shipping option.
 *
 * @deprecated Shipping options are not currently provided by the backend.
 */
export type ShippingOption = {
  id: ShippingMethod;
  title: string;
  description: string;
  price: number;
};

/**
 * Legacy mock payment option.
 *
 * @deprecated Payment options are now determined by supported backend flows.
 */
export type PaymentOption = {
  id: PaymentMethod;
  title: string;
  description: string;
};
