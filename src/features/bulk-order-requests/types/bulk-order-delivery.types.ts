/**
 * Delivery address snapshot returned with a bulk order request.
 */
export interface BulkOrderDeliveryAddress {
  id: number;
  title: string | null;
  receiverName: string;
  mobile: string;
  province: string;
  city: string;
  address: string;
  postalCode: string;
}

/**
 * Shipping method selected during bulk checkout.
 */
export interface BulkOrderDeliveryShippingMethod {
  id: number;
  name: string;
  price: string;
}
