"use client";

import { useMemo, useState } from "react";
import { X } from "lucide-react";

import {
  useAdminInventoryMovements,
  useAdminInventoryStocks,
  useAdminWarehouses,
  useCreateAdminInventoryAdjustment,
} from "../hooks/inventory.queries";

import type {
  InventoryMovementType,
  InventoryStock,
} from "../types/inventory.types";

import InventoryAdjustmentDialog from "./inventory-manager/InventoryAdjustmentDialog";
import InventoryMovementsSection from "./inventory-manager/InventoryMovementsSection";
import InventoryReconciliationSection from "./inventory-manager/InventoryReconciliationSection";
import InventoryStats from "./inventory-manager/InventoryStats";
import InventoryStocksSection from "./inventory-manager/InventoryStocksSection";

import { INVENTORY_PAGE_SIZE } from "./inventory-manager/inventory-manager.constants";

import type {
  AdjustmentMode,
  InventoryAdjustmentFormData,
} from "./inventory-manager/inventory-manager.types";

/**
 * Inventory management page.
 *
 * Coordinates inventory queries, filters, pagination and stock mutations.
 * Delegates inventory presentation and reconciliation to dedicated components.
 */
export default function InventoryManager() {
  const [search, setSearch] = useState("");
  const [warehouseId, setWarehouseId] = useState("");
  const [stockPage, setStockPage] = useState(1);

  const [historySearch, setHistorySearch] = useState("");
  const [historyWarehouseId, setHistoryWarehouseId] = useState("");
  const [historyVariantId, setHistoryVariantId] = useState("all");
  const [movementType, setMovementType] = useState("all");
  const [dateFrom, setDateFrom] = useState("");
  const [dateTo, setDateTo] = useState("");
  const [movementPage, setMovementPage] = useState(1);

  const [selectedStock, setSelectedStock] = useState<InventoryStock | null>(
    null,
  );
  const [adjustmentMode, setAdjustmentMode] = useState<AdjustmentMode>("in");

  const [notice, setNotice] = useState("");

  const stocksQuery = useMemo(
    () => ({
      page: stockPage,
      limit: INVENTORY_PAGE_SIZE,
      search: search.trim() || undefined,
      warehouseId: warehouseId ? Number(warehouseId) : undefined,
    }),
    [stockPage, search, warehouseId],
  );

  const movementsQuery = useMemo(
    () => ({
      page: movementPage,
      limit: INVENTORY_PAGE_SIZE,
      search: historySearch.trim() || undefined,
      warehouseId: historyWarehouseId ? Number(historyWarehouseId) : undefined,
      variantId:
        historyVariantId === "all" ? undefined : Number(historyVariantId),
      type:
        movementType === "all"
          ? undefined
          : (movementType as InventoryMovementType),
      dateFrom: dateFrom || undefined,
      dateTo: dateTo || undefined,
    }),
    [
      movementPage,
      historySearch,
      historyWarehouseId,
      historyVariantId,
      movementType,
      dateFrom,
      dateTo,
    ],
  );

  const stocksResult = useAdminInventoryStocks(stocksQuery);
  const movementsResult = useAdminInventoryMovements(movementsQuery);
  const warehousesResult = useAdminWarehouses();
  const adjustmentMutation = useCreateAdminInventoryAdjustment();

  const stocks = stocksResult.data?.items ?? [];
  const movements = movementsResult.data?.items ?? [];
  const warehouses = warehousesResult.data ?? [];

  const stockSummary = stocksResult.data?.summary;
  const stockMeta = stocksResult.data?.meta;
  const movementMeta = movementsResult.data?.meta;

  /**
   * Opens the adjustment dialog for a selected stock record.
   *
   * @param stock The inventory stock record to adjust.
   * @param mode The type of manual inventory movement.
   */
  function openAdjustment(stock: InventoryStock, mode: AdjustmentMode) {
    setSelectedStock(stock);
    setAdjustmentMode(mode);
    adjustmentMutation.reset();
  }

  /**
   * Closes the adjustment dialog.
   */
  function closeAdjustment() {
    if (adjustmentMutation.isPending) {
      return;
    }

    setSelectedStock(null);
    adjustmentMutation.reset();
  }

  /**
   * Submits a manual inventory movement.
   *
   * @param data Form data submitted from the adjustment dialog.
   * @returns A promise that resolves when the movement is submitted.
   */
  async function handleAdjustment(data: InventoryAdjustmentFormData) {
    if (!selectedStock) {
      return;
    }

    const movementType =
      adjustmentMode === "in"
        ? "RECEIPT"
        : adjustmentMode === "out"
          ? "ISSUE"
          : "ADJUSTMENT";

    try {
      await adjustmentMutation.mutateAsync({
        variantId: selectedStock.variant.id,
        warehouseId: selectedStock.warehouse.id,
        movementType,
        quantityDelta: data.quantity,
        reason: data.reason,
      });

      setNotice(
        `موجودی «${selectedStock.variant.product?.name ?? "محصول"}» با موفقیت به‌روزرسانی شد.`,
      );

      setSelectedStock(null);
    } catch {
      // The mutation error is displayed inside the adjustment dialog.
    }
  }

  /**
   * Resets all movement history filters.
   */
  function resetMovementFilters() {
    setHistorySearch("");
    setHistoryWarehouseId("");
    setHistoryVariantId("all");
    setMovementType("all");
    setDateFrom("");
    setDateTo("");
    setMovementPage(1);
  }

  const stockError =
    stocksResult.error instanceof Error
      ? stocksResult.error.message
      : undefined;

  const movementError =
    movementsResult.error instanceof Error
      ? movementsResult.error.message
      : undefined;

  const warehouseError =
    warehousesResult.error instanceof Error
      ? warehousesResult.error.message
      : undefined;

  const adjustmentError =
    adjustmentMutation.error instanceof Error
      ? adjustmentMutation.error.message
      : undefined;

  return (
    <div className="space-y-6">
      <header>
        <h1 className="text-xl font-bold text-[#123f35] sm:text-2xl">
          مدیریت موجودی انبار
        </h1>

        <p className="mt-2 text-sm text-gray-500">
          کنترل موجودی، ثبت ورود و خروج و بررسی گردش کالا
        </p>
      </header>

      {notice && (
        <div
          role="status"
          className="flex items-center justify-between gap-3 rounded-xl border border-[#dce8d6] bg-[#edf4e9] px-4 py-3 text-sm text-[#315b3d]"
        >
          <span>{notice}</span>

          <button
            type="button"
            onClick={() => setNotice("")}
            aria-label="بستن پیام"
          >
            <X size={17} />
          </button>
        </div>
      )}

      <InventoryStats
        totalRecords={stockMeta?.total ?? 0}
        totalQuantity={stockSummary?.totalQuantity ?? 0}
        reservedQuantity={stockSummary?.reservedQuantity ?? 0}
        availableQuantity={stockSummary?.availableQuantity ?? 0}
      />

      <InventoryStocksSection
        stocks={stocks}
        warehouses={warehouses}
        warehousesLoading={warehousesResult.isLoading}
        warehousesError={warehouseError}
        total={stockMeta?.total ?? 0}
        page={stockMeta?.page ?? stockPage}
        totalPages={stockMeta?.totalPages ?? 1}
        search={search}
        warehouseId={warehouseId}
        loading={stocksResult.isLoading}
        error={stockError}
        onSearchChange={(value) => {
          setSearch(value);
          setStockPage(1);
        }}
        onWarehouseChange={(value) => {
          setWarehouseId(value);
          setStockPage(1);
        }}
        onPageChange={setStockPage}
        onAdjustment={openAdjustment}
      />

      <InventoryMovementsSection
        movements={movements}
        warehouses={warehouses}
        warehousesLoading={warehousesResult.isLoading}
        warehousesError={warehouseError}
        total={movementMeta?.total ?? 0}
        page={movementMeta?.page ?? movementPage}
        totalPages={movementMeta?.totalPages ?? 1}
        search={historySearch}
        warehouseId={historyWarehouseId}
        variantId={historyVariantId}
        movementType={movementType}
        dateFrom={dateFrom}
        dateTo={dateTo}
        loading={movementsResult.isLoading}
        error={movementError}
        onSearchChange={(value) => {
          setHistorySearch(value);
          setMovementPage(1);
        }}
        onWarehouseChange={(value) => {
          setHistoryWarehouseId(value);
          setMovementPage(1);
        }}
        onVariantChange={(value) => {
          setHistoryVariantId(value);
          setMovementPage(1);
        }}
        onTypeChange={(value) => {
          setMovementType(value);
          setMovementPage(1);
        }}
        onDateFromChange={(value) => {
          setDateFrom(value);
          setMovementPage(1);
        }}
        onDateToChange={(value) => {
          setDateTo(value);
          setMovementPage(1);
        }}
        onResetFilters={resetMovementFilters}
        onPageChange={setMovementPage}
      />

      <InventoryReconciliationSection
        warehouses={warehouses}
        warehousesLoading={warehousesResult.isLoading}
        warehousesError={warehouseError}
      />

      {selectedStock && (
        <InventoryAdjustmentDialog
          stock={selectedStock}
          mode={adjustmentMode}
          pending={adjustmentMutation.isPending}
          error={adjustmentError}
          onClose={closeAdjustment}
          onSubmit={handleAdjustment}
        />
      )}
    </div>
  );
}
