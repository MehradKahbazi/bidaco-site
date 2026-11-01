export type CheckoutStep = 1 | 2 | 3;

export type ShippingMethod = "standard" | "express";

export type PaymentMethod = "online" | "cash-on-delivery";

export type CheckoutCustomer = {
  firstName: string;
  lastName: string;
  mobile: string;
  province: string;
  city: string;
  address: string;
  postalCode: string;
};

export type CheckoutState = {
  currentStep: CheckoutStep;
  customer: CheckoutCustomer;
  shippingMethod: ShippingMethod | null;
  paymentMethod: PaymentMethod | null;
};

export type CheckoutProduct = {
  id: string;
  title: string;
  image: string;
  unitPrice: number;
  quantity: number;
};

export type ShippingOption = {
  id: ShippingMethod;
  title: string;
  description: string;
  price: number;
};

export type PaymentOption = {
  id: PaymentMethod;
  title: string;
  description: string;
};
