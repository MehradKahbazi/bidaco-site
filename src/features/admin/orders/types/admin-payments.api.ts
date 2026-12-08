import { clientApi } from "@/lib/api/client";

import type {
  AdminPayment,
  AdminPaymentApiResponse,
  AdminPaymentsPage,
} from "../types/admin-payment.types";

/**
 * Retrieves all payment attempts associated with an order.
 *
 * The payment listing endpoint is used to retrieve payment identifiers.
 * The payment details endpoint is then used to retrieve each payment's
 * complete transaction history.
 *
 * @param orderId - Order identifier.
 * @returns Payment attempts with their transaction histories.
 */
export async function getAdminOrderPayments(
  orderId: number,
): Promise<AdminPayment[]> {
  const params = new URLSearchParams({
    orderId: String(orderId),
    page: "1",
    limit: "100",
  });

  const response = await clientApi<AdminPaymentApiResponse<AdminPaymentsPage>>(
    `/admin/payments?${params.toString()}`,
  );

  const paymentDetails = await Promise.all(
    response.data.items.map(async (payment) => {
      const detailResponse = await clientApi<
        AdminPaymentApiResponse<AdminPayment>
      >(`/admin/payments/${payment.id}`);

      return detailResponse.data;
    }),
  );

  return paymentDetails;
}
