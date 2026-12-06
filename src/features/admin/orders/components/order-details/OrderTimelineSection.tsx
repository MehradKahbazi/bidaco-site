import { CheckCircle2, Circle, Clock3 } from "lucide-react";

import type {
  AdminOrderApi,
  AdminOrderStatus,
} from "../../types/admin-order-api.types";
import { adminOrderStatusLabels } from "./order-details.constants";
import SectionCard from "./SectionCard";

/**
 * Defines a timeline event generated from the order timestamps.
 */
type OrderTimelineEvent = {
  id: string;
  status: AdminOrderStatus | "CREATED";
  date: string;
};

/**
 * Defines the properties of the order timeline section.
 */
type OrderTimelineSectionProps = {
  order: Pick<
    AdminOrderApi,
    | "status"
    | "createdAt"
    | "confirmedAt"
    | "shippedAt"
    | "deliveredAt"
    | "canceledAt"
  >;
};

/**
 * Formats an ISO date for Persian display.
 *
 * @param value - ISO date string.
 * @returns Formatted Persian date.
 */
function formatTimelineDate(value: string): string {
  return new Date(value).toLocaleString("fa-IR");
}

/**
 * Builds the available timeline events from persisted order timestamps.
 *
 * @param order - Order status and timestamps.
 * @returns Chronologically ordered timeline events.
 */
function buildOrderTimeline(
  order: OrderTimelineSectionProps["order"],
): OrderTimelineEvent[] {
  const events: OrderTimelineEvent[] = [
    {
      id: "created",
      status: "CREATED",
      date: order.createdAt,
    },
  ];

  const timestampEvents: {
    id: string;
    status: AdminOrderStatus;
    date: string | null;
  }[] = [
    {
      id: "confirmed",
      status: "CONFIRMED",
      date: order.confirmedAt,
    },
    {
      id: "shipped",
      status: "SHIPPED",
      date: order.shippedAt,
    },
    {
      id: "delivered",
      status: "DELIVERED",
      date: order.deliveredAt,
    },
    {
      id: "canceled",
      status: "CANCELED",
      date: order.canceledAt,
    },
  ];

  for (const event of timestampEvents) {
    if (event.date) {
      events.push({
        id: event.id,
        status: event.status,
        date: event.date,
      });
    }
  }

  return events.sort(
    (first, second) =>
      new Date(first.date).getTime() - new Date(second.date).getTime(),
  );
}

/**
 * Displays the persisted chronological history of an order.
 *
 * @param props - Order status and timestamps.
 * @returns Order timeline section.
 */
export default function OrderTimelineSection({
  order,
}: OrderTimelineSectionProps) {
  const timeline = buildOrderTimeline(order);

  return (
    <SectionCard title="روند سفارش" icon={Clock3}>
      <div className="space-y-0">
        {timeline.map((event, index) => {
          const title =
            event.status === "CREATED"
              ? "ثبت سفارش"
              : adminOrderStatusLabels[event.status];

          return (
            <div key={event.id} className="relative flex gap-3 pb-6 last:pb-0">
              <div className="relative flex w-6 shrink-0 justify-center">
                {index !== timeline.length - 1 && (
                  <span className="absolute top-6 h-full w-px bg-[#78936e]" />
                )}

                <CheckCircle2
                  size={20}
                  className="relative z-10 text-[#78936e]"
                />
              </div>

              <div className="min-w-0 flex-1">
                <div className="flex flex-col justify-between gap-1 sm:flex-row sm:items-center">
                  <p className="text-sm font-medium text-gray-700">{title}</p>

                  <span className="text-xs text-gray-400">
                    {formatTimelineDate(event.date)}
                  </span>
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </SectionCard>
  );
}
