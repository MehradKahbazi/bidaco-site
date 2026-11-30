import { Search } from "lucide-react";

import type {
  InventoryStock,
  InventoryWarehouse,
} from "../../types/inventory.types";

import InventoryDataState from "./InventoryDataState";
import InventoryPagination from "./InventoryPagination";
import InventoryStockActions from "./InventoryStockActions";
import InventoryStockStatus from "./InventoryStockStatus";
import { INVENTORY_INPUT_CLASS } from "./inventory-manager.constants";
import { getInventoryProductName } from "./inventory-manager.utils";
import type { AdjustmentMode } from "./inventory-manager.types";

/**
 * Props for the inventory stock section.
 */
interface InventoryStocksSectionProps {
  stocks: InventoryStock[];
  warehouses: InventoryWarehouse[];
  warehousesLoading: boolean;
  warehousesError?: string;
  total: number;
  page: number;
  totalPages: number;
  search: string;
  warehouseId: string;
  loading: boolean;
  error?: string;
  onSearchChange: (value: string) => void;
  onWarehouseChange: (value: string) => void;
  onPageChange: (page: number) => void;
  onAdjustment: (stock: InventoryStock, mode: AdjustmentMode) => void;
}

/**
 * Displays the active or inactive status of a warehouse.
 */
function WarehouseStatusBadge({ active }: { active: boolean }) {
  return (
    <span
      className={`inline-flex items-center gap-1 rounded-full px-2 py-1 text-[10px] font-medium ${
        active ? "bg-[#edf4e9] text-[#315b3d]" : "bg-gray-100 text-gray-500"
      }`}
    >
      <span
        className={`size-1.5 rounded-full ${
          active ? "bg-green-600" : "bg-gray-400"
        }`}
      />

      {active ? "فعال" : "غیرفعال"}
    </span>
  );
}

/**
 * Displays an explanatory message instead of stock actions
 * when the warehouse is inactive.
 */
function InactiveWarehouseNotice() {
  return (
    <div className="rounded-lg bg-gray-50 px-3 py-2 text-xs leading-5 text-gray-500">
      عملیات موجودی برای این انبار غیرفعال است.
    </div>
  );
}

/**
 * Displays current stock records with filters and pagination.
 */
export default function InventoryStocksSection({
  stocks,
  warehouses,
  warehousesLoading,
  warehousesError,
  total,
  page,
  totalPages,
  search,
  warehouseId,
  loading,
  error,
  onSearchChange,
  onWarehouseChange,
  onPageChange,
  onAdjustment,
}: InventoryStocksSectionProps) {
  return (
    <section className="overflow-hidden rounded-2xl border border-[#eae9e3] bg-white">
      <div className="border-b border-[#f0f0eb] p-4 sm:p-5">
        <div className="mb-4">
          <h2 className="font-bold text-gray-800">موجودی محصولات</h2>
          <p className="mt-1 text-xs text-gray-400">
            هر ردیف، موجودی یک تنوع محصول در یک انبار را نشان می‌دهد.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-3 lg:grid-cols-3">
          <div className="relative lg:col-span-2">
            <Search
              size={18}
              className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400"
            />

            <input
              value={search}
              onChange={(event) => onSearchChange(event.target.value)}
              placeholder="جست‌وجو بر اساس SKU..."
              className={`${INVENTORY_INPUT_CLASS} pr-10`}
            />
          </div>

          <select
            value={warehouseId}
            onChange={(event) => onWarehouseChange(event.target.value)}
            disabled={warehousesLoading || Boolean(warehousesError)}
            aria-label="فیلتر بر اساس انبار"
            className={INVENTORY_INPUT_CLASS}
          >
            <option value="">همه انبارها</option>

            {warehousesLoading && (
              <option value="" disabled>
                در حال دریافت انبارها...
              </option>
            )}

            {warehouses.map((warehouse) => (
              <option key={warehouse.id} value={warehouse.id}>
                {warehouse.name}
                {warehouse.active ? "" : " (غیرفعال)"}
              </option>
            ))}
          </select>
        </div>

        {warehousesError && (
          <p role="alert" className="mt-2 text-xs text-red-500">
            دریافت فهرست انبارها ناموفق بود: {warehousesError}
          </p>
        )}
      </div>

      {error || loading || stocks.length === 0 ? (
        <InventoryDataState
          loading={loading}
          error={error}
          empty="موجودی‌ای با این مشخصات پیدا نشد."
        />
      ) : (
        <>
          <div className="hidden overflow-x-auto md:block">
            <table className="w-full min-w-[1050px] text-right">
              <thead className="bg-[#fafbf8] text-xs text-gray-500">
                <tr>
                  <th className="px-5 py-4 font-medium">محصول</th>
                  <th className="px-5 py-4 font-medium">SKU</th>
                  <th className="px-5 py-4 font-medium">انبار</th>
                  <th className="px-5 py-4 font-medium">موجودی کل</th>
                  <th className="px-5 py-4 font-medium">رزروشده</th>
                  <th className="px-5 py-4 font-medium">قابل عرضه</th>
                  <th className="px-5 py-4 font-medium">وضعیت</th>
                  <th className="px-5 py-4 font-medium">عملیات</th>
                </tr>
              </thead>

              <tbody className="divide-y divide-[#f0f0eb]">
                {stocks.map((stock) => (
                  <tr key={stock.id} className="transition hover:bg-[#fcfcfa]">
                    <td className="px-5 py-4 text-sm font-medium text-gray-800">
                      {getInventoryProductName(stock)}
                    </td>

                    <td
                      dir="ltr"
                      className="px-5 py-4 text-right text-xs text-gray-500"
                    >
                      {stock.variant.sku}
                    </td>

                    <td className="px-5 py-4">
                      <div className="flex flex-wrap items-center gap-2">
                        <span className="text-sm text-gray-600">
                          {stock.warehouse.name}
                        </span>

                        <WarehouseStatusBadge active={stock.warehouse.active} />
                      </div>
                    </td>

                    <td className="px-5 py-4 text-sm font-semibold text-gray-700">
                      {stock.quantity.toLocaleString("fa-IR")}
                    </td>

                    <td className="px-5 py-4 text-sm text-gray-500">
                      {stock.reservedQuantity.toLocaleString("fa-IR")}
                    </td>

                    <td className="px-5 py-4 text-sm font-semibold text-[#123f35]">
                      {stock.availableQuantity.toLocaleString("fa-IR")}
                    </td>

                    <td className="px-5 py-4">
                      <InventoryStockStatus stock={stock} />
                    </td>

                    <td className="px-5 py-4">
                      {stock.warehouse.active ? (
                        <InventoryStockActions
                          stock={stock}
                          onIn={() => onAdjustment(stock, "in")}
                          onOut={() => onAdjustment(stock, "out")}
                          onAdjust={() => onAdjustment(stock, "adjustment")}
                        />
                      ) : (
                        <InactiveWarehouseNotice />
                      )}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <div className="space-y-3 p-3 md:hidden">
            {stocks.map((stock) => (
              <div
                key={stock.id}
                className="rounded-xl border border-[#eae9e3] p-4"
              >
                <div className="flex items-start justify-between gap-3">
                  <div className="min-w-0">
                    <p className="font-medium text-gray-800">
                      {getInventoryProductName(stock)}
                    </p>

                    <p
                      dir="ltr"
                      className="mt-1 text-right text-xs text-gray-400"
                    >
                      {stock.variant.sku}
                    </p>

                    <div className="mt-2 flex flex-wrap items-center gap-2">
                      <p className="text-xs text-gray-500">
                        {stock.warehouse.name}
                      </p>

                      <WarehouseStatusBadge active={stock.warehouse.active} />
                    </div>
                  </div>

                  <InventoryStockStatus stock={stock} />
                </div>

                <div className="mt-4 grid grid-cols-3 gap-2 border-t border-[#f0f0eb] pt-3 text-xs">
                  <div>
                    <p className="text-gray-400">موجودی کل</p>
                    <p className="mt-1 font-semibold text-gray-700">
                      {stock.quantity.toLocaleString("fa-IR")}
                    </p>
                  </div>

                  <div>
                    <p className="text-gray-400">رزروشده</p>
                    <p className="mt-1 font-semibold text-gray-700">
                      {stock.reservedQuantity.toLocaleString("fa-IR")}
                    </p>
                  </div>

                  <div>
                    <p className="text-gray-400">قابل عرضه</p>
                    <p className="mt-1 font-semibold text-[#123f35]">
                      {stock.availableQuantity.toLocaleString("fa-IR")}
                    </p>
                  </div>
                </div>

                <div className="mt-3 border-t border-[#f0f0eb] pt-3">
                  {stock.warehouse.active ? (
                    <InventoryStockActions
                      stock={stock}
                      onIn={() => onAdjustment(stock, "in")}
                      onOut={() => onAdjustment(stock, "out")}
                      onAdjust={() => onAdjustment(stock, "adjustment")}
                    />
                  ) : (
                    <InactiveWarehouseNotice />
                  )}
                </div>
              </div>
            ))}
          </div>
        </>
      )}

      <div className="border-t border-[#f0f0eb] px-4 py-3 text-xs text-gray-400 sm:px-5">
        {stocks.length.toLocaleString("fa-IR")} ردیف در این صفحه از{" "}
        {total.toLocaleString("fa-IR")} ردیف
      </div>

      <InventoryPagination
        page={page}
        totalPages={totalPages}
        onChange={onPageChange}
      />
    </section>
  );
}
