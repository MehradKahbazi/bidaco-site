"use client";

import { Plus, Search } from "lucide-react";

import MenuStats from "./MenuStats";
import MenuItemsList from "./MenuItemsList";
import MenuItemFormModal from "./MenuItemFormModal";

import { useMenuManager } from "../hooks/use-menu-manager";

/**
 * Provides the administrative interface for managing header and footer menus.
 *
 * Menu state, validation, and API operations are delegated to useMenuManager.
 */
export default function MenusManager() {
  const manager = useMenuManager();

  return (
    <div className="space-y-6" dir="rtl">
      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
        <div>
          <h1 className="text-xl font-bold text-[#123f35]">مدیریت منوها</h1>
          <p className="mt-1 text-sm text-gray-500">
            ساختار منوهای هدر و فوتر سایت را مدیریت کنید.
          </p>
        </div>

        <button
          type="button"
          onClick={() => manager.openCreateModal()}
          className="flex h-11 items-center justify-center gap-2 rounded-xl bg-[#123f35] px-5 text-sm font-medium text-white transition hover:bg-[#0d3028]"
        >
          <Plus size={18} />
          افزودن آیتم منو
        </button>
      </div>

      <MenuStats
        total={manager.items.length}
        active={manager.activeCount}
        inactive={manager.inactiveCount}
      />

      <div className="overflow-hidden rounded-2xl border border-[#eae9e3] bg-white">
        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#eae9e3] p-4">
          <div className="flex rounded-xl bg-[#f7f7f3] p-1">
            <button
              type="button"
              onClick={() => {
                manager.setActiveLocation("header");
                manager.setSearch("");
              }}
              className={`rounded-lg px-4 py-2 text-sm transition ${
                manager.activeLocation === "header"
                  ? "bg-white font-semibold text-[#123f35] shadow-sm"
                  : "text-gray-500"
              }`}
            >
              منوی هدر
            </button>

            <button
              type="button"
              onClick={() => {
                manager.setActiveLocation("footer");
                manager.setSearch("");
              }}
              className={`rounded-lg px-4 py-2 text-sm transition ${
                manager.activeLocation === "footer"
                  ? "bg-white font-semibold text-[#123f35] shadow-sm"
                  : "text-gray-500"
              }`}
            >
              منوی فوتر
            </button>
          </div>

          <span className="text-xs text-gray-400">
            {manager.activeLocation === "header" ? "منوی هدر" : "منوی فوتر"}
          </span>
        </div>

        <div className="border-b border-[#eae9e3] p-4">
          <div className="relative max-w-md">
            <Search
              size={18}
              className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400"
            />
            <input
              value={manager.search}
              onChange={(event) => manager.setSearch(event.target.value)}
              placeholder="جستجوی عنوان یا آدرس..."
              className="h-11 w-full rounded-xl border border-[#eae9e3] bg-[#fffefb] pr-10 pl-4 text-sm outline-none transition focus:border-[#78936e]"
            />
          </div>
        </div>

        <div className="p-4">
          {manager.isLoading ? (
            <div className="py-16 text-center text-sm text-gray-500">
              در حال دریافت منوها...
            </div>
          ) : manager.isError ? (
            <div className="py-16 text-center text-sm text-red-600">
              دریافت اطلاعات منوها با خطا مواجه شد.
              <button
                type="button"
                onClick={() => window.location.reload()}
                className="mr-2 font-medium underline"
              >
                تلاش مجدد
              </button>
            </div>
          ) : (
            <MenuItemsList
              items={manager.filteredItems}
              search={manager.search}
              getChildren={manager.getChildren}
              onCreate={manager.openCreateModal}
              onEdit={manager.openEditModal}
              onDelete={manager.handleDelete}
              onToggle={manager.toggleStatus}
              onMove={manager.moveItem}
              canMove={manager.canMove}
            />
          )}
        </div>

        <div className="border-t border-[#eae9e3] bg-[#fafaf7] px-4 py-3">
          <p className="text-xs leading-6 text-gray-500">
            برای تغییر ترتیب آیتم‌ها از فلش‌های بالا و پایین استفاده کنید.
            آیتم‌های تو در تو در زیرمجموعه آیتم اصلی نمایش داده می‌شوند.
          </p>
        </div>
      </div>

      <MenuItemFormModal
        isOpen={manager.isModalOpen}
        isEditing={manager.editingItemId !== null}
        isSaving={manager.isSaving}
        editingItemId={manager.editingItemId}
        form={manager.form}
        items={manager.items}
        error={manager.error}
        onChange={manager.setForm}
        onClose={manager.closeModal}
        onSave={manager.handleSave}
      />
    </div>
  );
}
