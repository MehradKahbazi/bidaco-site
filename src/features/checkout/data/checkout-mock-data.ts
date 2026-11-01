import type {
  CheckoutProduct,
  PaymentOption,
  ShippingOption,
} from "../types/checkout.types";

export const checkoutProducts: CheckoutProduct[] = [
  {
    id: "paper-a4",
    title: "کاغذ A4 هشتاد گرمی",
    image: "/images/paper-a4.jpg",
    unitPrice: 185000,
    quantity: 2,
  },
  {
    id: "paper-color",
    title: "کاغذ رنگی",
    image: "/images/paper-color.jpg",
    unitPrice: 120000,
    quantity: 1,
  },
];

export const shippingOptions: ShippingOption[] = [
  {
    id: "standard",
    title: "ارسال عادی",
    description: "تحویل تقریبی طی ۳ تا ۵ روز کاری",
    price: 65000,
  },
  {
    id: "express",
    title: "ارسال سریع",
    description: "تحویل تقریبی طی ۱ تا ۲ روز کاری",
    price: 120000,
  },
];

export const paymentOptions: PaymentOption[] = [
  {
    id: "online",
    title: "پرداخت آنلاین",
    description: "پرداخت از طریق درگاه بانکی",
  },
  {
    id: "cash-on-delivery",
    title: "پرداخت هنگام تحویل",
    description: "در صورت پشتیبانی از این روش برای آدرس شما",
  },
];

export const formatPrice = (price: number) =>
  `${new Intl.NumberFormat("fa-IR").format(price)} تومان`;
