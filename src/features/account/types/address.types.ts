export type UserAddress = {
  id: string;
  title: string;
  recipientName: string;
  mobile: string;
  province: string;
  city: string;
  address: string;
  postalCode: string;
  isDefault: boolean;
};

export type AddressFormValues = Omit<UserAddress, "id" | "isDefault">;
