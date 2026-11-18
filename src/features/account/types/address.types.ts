/**
 * Represents an address returned by the frontend address API.
 *
 * @remarks
 * The frontend uses `recipientName` for its existing form and UI.
 * The API layer maps the backend's `receiverName` field to this property.
 */
export type UserAddress = {
  /** Numeric address identifier returned by the backend. */
  id: number;

  /** Optional user-defined address title. */
  title: string | null;

  /** Full name of the delivery recipient. */
  recipientName: string;

  /** Mobile number of the delivery recipient. */
  mobile: string;

  /** Province or state of the delivery address. */
  province: string;

  /** City of the delivery address. */
  city: string;

  /** Full street address and additional delivery details. */
  address: string;

  /** Postal code of the delivery address. */
  postalCode: string;

  /** Indicates whether this is the user's default address. */
  isDefault: boolean;

  /** Date when the address was created, when provided by the backend. */
  createdAt?: string;

  /** Date when the address was last updated, when provided by the backend. */
  updatedAt?: string;
};

/**
 * Represents the values collected by the address form.
 *
 * @remarks
 * The address ID and default-address status are managed separately.
 */
export type AddressFormValues = Omit<
  UserAddress,
  "id" | "isDefault" | "createdAt" | "updatedAt"
>;

/**
 * Represents the payload expected by the backend when creating an address.
 *
 * @remarks
 * The backend expects `receiverName`, not `recipientName`.
 */
export type CreateAddressInput = {
  title?: string | null;
  receiverName: string;
  mobile: string;
  province: string;
  city: string;
  postalCode: string;
  address: string;
  isDefault?: boolean;
};

/**
 * Represents the partial payload accepted when updating an address.
 *
 * @remarks
 * Default-address changes use a separate endpoint and are not included here.
 */
export type UpdateAddressInput = Partial<Omit<CreateAddressInput, "isDefault">>;
