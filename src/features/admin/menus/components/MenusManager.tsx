"use client";

import { useMemo, useState } from "react";
import type { ReactNode } from "react";
import type {
  AdminMenu,
  AdminMenuItem,
  MenuLocation,
} from "../types/menu.types";

import { mockMenus } from "../data/menus.mock";

import {
  Plus,
  Search,
  Pencil,
  Trash2,
  X,
  Menu,
  ChevronDown,
  ChevronUp,
  ExternalLink,
  Link2,
  Eye,
  EyeOff,
  Check,
  AlertCircle,
  GripVertical,
} from "lucide-react";

type FormValues = {
  title: string;
  url: string;
  type: "internal" | "external";
  parentId: string;
  openInNewTab: boolean;
  isActive: boolean;
};

const emptyForm: FormValues = {
  title: "",
  url: "",
  type: "internal",
  parentId: "",
  openInNewTab: false,
  isActive: true,
};

export default function MenusManager() {
  const [menus, setMenus] = useState<AdminMenu[]>(mockMenus);
  const [activeLocation, setActiveLocation] = useState<MenuLocation>("header");

  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingItemId, setEditingItemId] = useState<string | null>(null);
  const [form, setForm] = useState<FormValues>(emptyForm);
  const [search, setSearch] = useState("");
  const [error, setError] = useState("");

  const activeMenu = menus.find((menu) => menu.location === activeLocation);

  const items = activeMenu?.items ?? [];

  const filteredItems = useMemo(() => {
    const query = search.trim().toLowerCase();

    return items
      .filter((item) => item.parentId === null)
      .filter((item) => {
        if (!query) return true;

        const children = items.filter((child) => child.parentId === item.id);

        return (
          item.title.toLowerCase().includes(query) ||
          item.url.toLowerCase().includes(query) ||
          children.some(
            (child) =>
              child.title.toLowerCase().includes(query) ||
              child.url.toLowerCase().includes(query),
          )
        );
      })
      .sort((a, b) => a.sortOrder - b.sortOrder);
  }, [items, search]);

  const updateItems = (
    updater: (current: AdminMenuItem[]) => AdminMenuItem[],
  ) => {
    setMenus((current) =>
      current.map((menu) =>
        menu.location === activeLocation
          ? { ...menu, items: updater(menu.items) }
          : menu,
      ),
    );
  };

  const openCreateModal = (parentId = "") => {
    setEditingItemId(null);
    setForm({
      ...emptyForm,
      parentId,
    });
    setError("");
    setIsModalOpen(true);
  };

  const openEditModal = (item: AdminMenuItem) => {
    setEditingItemId(item.id);

    setForm({
      title: item.title,
      url: item.url,
      type: item.type,
      parentId: item.parentId ?? "",
      openInNewTab: item.openInNewTab,
      isActive: item.isActive,
    });

    setError("");
    setIsModalOpen(true);
  };

  const closeModal = () => {
    setIsModalOpen(false);
    setEditingItemId(null);
    setForm(emptyForm);
    setError("");
  };

  const handleSave = () => {
    const title = form.title.trim();
    const url = form.url.trim();

    if (!title || !url) {
      setError("عنوان و آدرس لینک الزامی هستند.");
      return;
    }

    if (form.type === "external" && !/^https?:\/\/.+/i.test(url)) {
      setError("آدرس لینک خارجی باید با http:// یا https:// شروع شود.");
      return;
    }

    if (form.type === "internal" && !url.startsWith("/")) {
      setError("آدرس لینک داخلی باید با / شروع شود.");
      return;
    }

    if (editingItemId && form.parentId === editingItemId) {
      setError("یک آیتم نمی‌تواند زیرمجموعه خودش باشد.");
      return;
    }

    if (form.parentId) {
      const parent = items.find((item) => item.id === form.parentId);

      if (!parent || parent.parentId !== null) {
        setError("فقط آیتم‌های اصلی می‌توانند والد باشند.");
        return;
      }
    }

    const duplicate = items.some(
      (item) =>
        item.id !== editingItemId &&
        item.title.trim().toLowerCase() === title.toLowerCase() &&
        item.parentId === (form.parentId || null),
    );

    if (duplicate) {
      setError("آیتمی با این عنوان در این سطح وجود دارد.");
      return;
    }

    if (editingItemId) {
      updateItems((current) =>
        current.map((item) =>
          item.id === editingItemId
            ? {
                ...item,
                title,
                url,
                type: form.type,
                parentId: form.parentId || null,
                openInNewTab:
                  form.type === "external" ? form.openInNewTab : false,
                isActive: form.isActive,
              }
            : item,
        ),
      );
    } else {
      const newItem: AdminMenuItem = {
        id: `MI-${Date.now()}`,
        title,
        url,
        type: form.type,
        location: activeLocation,
        parentId: form.parentId || null,
        openInNewTab: form.type === "external" ? form.openInNewTab : false,
        isActive: form.isActive,
        sortOrder:
          Math.max(
            0,
            ...items
              .filter((item) => item.parentId === (form.parentId || null))
              .map((item) => item.sortOrder),
          ) + 1,
      };

      updateItems((current) => [...current, newItem]);
    }

    closeModal();
  };

  const handleDelete = (id: string) => {
    const hasChildren = items.some((item) => item.parentId === id);

    if (hasChildren) {
      const confirmed = window.confirm(
        "این آیتم دارای زیرمنو است. با حذف آن، زیرمنوها نیز حذف می‌شوند. ادامه می‌دهید؟",
      );

      if (!confirmed) return;
    } else {
      const confirmed = window.confirm("از حذف این آیتم اطمینان دارید؟");

      if (!confirmed) return;
    }

    updateItems((current) =>
      current
        .filter((item) => item.id !== id && item.parentId !== id)
        .map((item, index) =>
          item.parentId === null ? { ...item, sortOrder: index + 1 } : item,
        ),
    );
  };

  const toggleStatus = (id: string) => {
    updateItems((current) =>
      current.map((item) =>
        item.id === id ? { ...item, isActive: !item.isActive } : item,
      ),
    );
  };

  const moveItem = (id: string, direction: -1 | 1) => {
    updateItems((current) => {
      const target = current.find((item) => item.id === id);

      if (!target) return current;

      const siblings = current
        .filter((item) => item.parentId === target.parentId)
        .sort((a, b) => a.sortOrder - b.sortOrder);

      const index = siblings.findIndex((item) => item.id === id);
      const nextIndex = index + direction;

      if (nextIndex < 0 || nextIndex >= siblings.length) {
        return current;
      }

      const first = siblings[index];
      const second = siblings[nextIndex];

      return current.map((item) => {
        if (item.id === first.id) {
          return { ...item, sortOrder: second.sortOrder };
        }

        if (item.id === second.id) {
          return { ...item, sortOrder: first.sortOrder };
        }

        return item;
      });
    });
  };

  const activeCount = items.filter((item) => item.isActive).length;
  const inactiveCount = items.length - activeCount;

  return (
    <div className="space-y-6" dir="rtl">
      {/* Page Header */}
      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
        <div>
          <h1 className="text-xl font-bold text-[#123f35]">مدیریت منوها</h1>
          <p className="mt-1 text-sm text-gray-500">
            ساختار منوهای هدر و فوتر سایت را مدیریت کنید.
          </p>
        </div>

        <button
          onClick={() => openCreateModal()}
          className="flex h-11 items-center justify-center gap-2 rounded-xl bg-[#123f35] px-5 text-sm font-medium text-white transition hover:bg-[#0d3028]"
        >
          <Plus size={18} />
          افزودن آیتم منو
        </button>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
        <StatCard
          title="تعداد آیتم‌ها"
          value={items.length}
          icon={<Menu size={20} />}
        />
        <StatCard
          title="آیتم‌های فعال"
          value={activeCount}
          icon={<Eye size={20} />}
        />
        <StatCard
          title="آیتم‌های غیرفعال"
          value={inactiveCount}
          icon={<EyeOff size={20} />}
        />
      </div>

      {/* Main Card */}
      <div className="overflow-hidden rounded-2xl border border-[#eae9e3] bg-white">
        {/* Tabs */}
        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#eae9e3] p-4">
          <div className="flex rounded-xl bg-[#f7f7f3] p-1">
            <button
              onClick={() => {
                setActiveLocation("header");
                setSearch("");
              }}
              className={`rounded-lg px-4 py-2 text-sm transition ${
                activeLocation === "header"
                  ? "bg-white font-semibold text-[#123f35] shadow-sm"
                  : "text-gray-500"
              }`}
            >
              منوی هدر
            </button>

            <button
              onClick={() => {
                setActiveLocation("footer");
                setSearch("");
              }}
              className={`rounded-lg px-4 py-2 text-sm transition ${
                activeLocation === "footer"
                  ? "bg-white font-semibold text-[#123f35] shadow-sm"
                  : "text-gray-500"
              }`}
            >
              منوی فوتر
            </button>
          </div>

          <span className="text-xs text-gray-400">{activeMenu?.title}</span>
        </div>

        {/* Search */}
        <div className="border-b border-[#eae9e3] p-4">
          <div className="relative max-w-md">
            <Search
              size={18}
              className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400"
            />
            <input
              value={search}
              onChange={(event) => setSearch(event.target.value)}
              placeholder="جستجوی عنوان یا آدرس..."
              className="h-11 w-full rounded-xl border border-[#eae9e3] bg-[#fffefb] pr-10 pl-4 text-sm outline-none transition focus:border-[#78936e]"
            />
          </div>
        </div>

        {/* Items */}
        <div className="p-4">
          {filteredItems.length === 0 ? (
            <div className="py-16 text-center">
              <Menu size={36} className="mx-auto text-gray-300" />
              <p className="mt-3 text-sm text-gray-500">
                آیتمی برای نمایش وجود ندارد.
              </p>
            </div>
          ) : (
            <div className="space-y-3">
              {filteredItems.map((item) => {
                const children = items
                  .filter((child) => child.parentId === item.id)
                  .sort((a, b) => a.sortOrder - b.sortOrder);

                return (
                  <div
                    key={item.id}
                    className="overflow-hidden rounded-xl border border-[#eae9e3]"
                  >
                    <MenuItemRow
                      item={item}
                      onEdit={() => openEditModal(item)}
                      onDelete={() => handleDelete(item.id)}
                      onToggle={() => toggleStatus(item.id)}
                      onMoveUp={() => moveItem(item.id, -1)}
                      onMoveDown={() => moveItem(item.id, 1)}
                      canMoveUp={item.sortOrder > 1}
                      canMoveDown={item.sortOrder < filteredItems.length}
                    />

                    {children.length > 0 && (
                      <div className="space-y-2 border-t border-[#eae9e3] bg-[#fafaf7] p-3">
                        {children.map((child) => (
                          <MenuItemRow
                            key={child.id}
                            item={child}
                            nested
                            onEdit={() => openEditModal(child)}
                            onDelete={() => handleDelete(child.id)}
                            onToggle={() => toggleStatus(child.id)}
                            onMoveUp={() => moveItem(child.id, -1)}
                            onMoveDown={() => moveItem(child.id, 1)}
                            canMoveUp={child.sortOrder > 1}
                            canMoveDown={child.sortOrder < children.length}
                          />
                        ))}

                        <button
                          onClick={() => openCreateModal(item.id)}
                          className="flex items-center gap-2 px-3 py-2 text-xs font-medium text-[#52744d] transition hover:text-[#123f35]"
                        >
                          <Plus size={15} />
                          افزودن زیرمنو
                        </button>
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          )}
        </div>

        <div className="border-t border-[#eae9e3] bg-[#fafaf7] px-4 py-3">
          <p className="text-xs leading-6 text-gray-500">
            برای تغییر ترتیب آیتم‌ها از فلش‌های بالا و پایین استفاده کنید.
            آیتم‌های تو در تو در زیرمجموعه آیتم اصلی نمایش داده می‌شوند.
          </p>
        </div>
      </div>

      {/* Modal */}
      {isModalOpen && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center overflow-y-auto bg-black/40 p-4">
          <div className="my-auto w-full max-w-lg overflow-hidden rounded-2xl bg-white shadow-xl">
            <div className="flex items-center justify-between border-b border-[#eae9e3] px-5 py-4">
              <h2 className="font-bold text-[#123f35]">
                {editingItemId ? "ویرایش آیتم منو" : "افزودن آیتم منو"}
              </h2>

              <button
                onClick={closeModal}
                className="rounded-lg p-2 text-gray-400 transition hover:bg-gray-100 hover:text-gray-700"
              >
                <X size={19} />
              </button>
            </div>

            <div className="space-y-4 p-5">
              <FormField label="عنوان آیتم">
                <input
                  value={form.title}
                  onChange={(event) =>
                    setForm((current) => ({
                      ...current,
                      title: event.target.value,
                    }))
                  }
                  placeholder="مثلاً محصولات"
                  className="form-input"
                />
              </FormField>

              <FormField label="نوع لینک">
                <select
                  value={form.type}
                  onChange={(event) =>
                    setForm((current) => ({
                      ...current,
                      type: event.target.value as FormValues["type"],
                      url: "",
                      openInNewTab:
                        event.target.value === "external"
                          ? current.openInNewTab
                          : false,
                    }))
                  }
                  className="form-input"
                >
                  <option value="internal">لینک داخلی</option>
                  <option value="external">لینک خارجی</option>
                </select>
              </FormField>

              <FormField label="آدرس لینک">
                <input
                  dir="ltr"
                  value={form.url}
                  onChange={(event) =>
                    setForm((current) => ({
                      ...current,
                      url: event.target.value,
                    }))
                  }
                  placeholder={
                    form.type === "internal"
                      ? "/products"
                      : "https://example.com"
                  }
                  className="form-input text-left"
                />
              </FormField>

              <FormField label="زیرمجموعه کدام آیتم باشد؟">
                <select
                  value={form.parentId}
                  onChange={(event) =>
                    setForm((current) => ({
                      ...current,
                      parentId: event.target.value,
                    }))
                  }
                  className="form-input"
                >
                  <option value="">آیتم اصلی</option>

                  {items
                    .filter(
                      (item) =>
                        item.parentId === null && item.id !== editingItemId,
                    )
                    .map((item) => (
                      <option key={item.id} value={item.id}>
                        {item.title}
                      </option>
                    ))}
                </select>
              </FormField>

              <div className="space-y-3 rounded-xl bg-[#fafaf7] p-4">
                {form.type === "external" && (
                  <ToggleField
                    label="باز شدن لینک در تب جدید"
                    checked={form.openInNewTab}
                    onChange={(checked) =>
                      setForm((current) => ({
                        ...current,
                        openInNewTab: checked,
                      }))
                    }
                  />
                )}

                <ToggleField
                  label="نمایش در سایت"
                  checked={form.isActive}
                  onChange={(checked) =>
                    setForm((current) => ({
                      ...current,
                      isActive: checked,
                    }))
                  }
                />
              </div>

              {error && (
                <div className="flex items-start gap-2 rounded-xl bg-red-50 p-3 text-sm text-red-600">
                  <AlertCircle size={17} className="mt-0.5 shrink-0" />
                  {error}
                </div>
              )}
            </div>

            <div className="flex flex-col-reverse gap-2 border-t border-[#eae9e3] p-5 sm:flex-row sm:justify-end">
              <button
                onClick={closeModal}
                className="h-10 rounded-xl border border-[#eae9e3] px-5 text-sm text-gray-600 transition hover:bg-gray-50"
              >
                انصراف
              </button>

              <button
                onClick={handleSave}
                className="flex h-10 items-center justify-center gap-2 rounded-xl bg-[#123f35] px-5 text-sm font-medium text-white transition hover:bg-[#0d3028]"
              >
                <Check size={17} />
                ذخیره آیتم
              </button>
            </div>
          </div>
        </div>
      )}

      <style jsx>{`
        .form-input {
          width: 100%;
          height: 44px;
          border: 1px solid #eae9e3;
          border-radius: 10px;
          padding: 0 12px;
          background: #fffefb;
          font-size: 13px;
          outline: none;
          transition: border-color 0.2s;
        }

        .form-input:focus {
          border-color: #78936e;
        }
      `}</style>
    </div>
  );
}

function StatCard({
  title,
  value,
  icon,
}: {
  title: string;
  value: number;
  icon: ReactNode;
}) {
  return (
    <div className="rounded-2xl border border-[#eae9e3] bg-white p-4">
      <div className="flex items-center justify-between">
        <span className="text-sm text-gray-500">{title}</span>
        <span className="rounded-xl bg-[#edf4e9] p-2 text-[#52744d]">
          {icon}
        </span>
      </div>
      <p className="mt-3 text-2xl font-bold text-[#123f35]">
        {value.toLocaleString("fa-IR")}
      </p>
    </div>
  );
}

function MenuItemRow({
  item,
  nested = false,
  onEdit,
  onDelete,
  onToggle,
  onMoveUp,
  onMoveDown,
  canMoveUp,
  canMoveDown,
}: {
  item: AdminMenuItem;
  nested?: boolean;
  onEdit: () => void;
  onDelete: () => void;
  onToggle: () => void;
  onMoveUp: () => void;
  onMoveDown: () => void;
  canMoveUp: boolean;
  canMoveDown: boolean;
}) {
  return (
    <div
      className={`flex flex-col gap-3 p-3 sm:flex-row sm:items-center sm:justify-between ${
        nested ? "rounded-xl border border-[#eae9e3] bg-white" : ""
      }`}
    >
      <div className="flex min-w-0 items-center gap-3">
        {nested ? (
          <div className="mr-3 h-5 w-5 shrink-0 rounded-bl-lg border-b-2 border-r-2 border-[#d8ddd3]" />
        ) : (
          <GripVertical size={17} className="shrink-0 text-gray-300" />
        )}

        <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#edf4e9] text-[#52744d]">
          {item.type === "external" ? (
            <ExternalLink size={18} />
          ) : (
            <Link2 size={18} />
          )}
        </div>

        <div className="min-w-0">
          <div className="flex flex-wrap items-center gap-2">
            <span className="text-sm font-semibold text-gray-800">
              {item.title}
            </span>

            <span
              className={`rounded-full px-2 py-0.5 text-[10px] ${
                item.isActive
                  ? "bg-green-50 text-green-700"
                  : "bg-gray-100 text-gray-500"
              }`}
            >
              {item.isActive ? "فعال" : "غیرفعال"}
            </span>

            {item.type === "external" && (
              <span className="rounded-full bg-blue-50 px-2 py-0.5 text-[10px] text-blue-600">
                خارجی
              </span>
            )}
          </div>

          <p
            dir="ltr"
            className="mt-1 truncate text-right text-xs text-gray-400"
          >
            {item.url}
          </p>
        </div>
      </div>

      <div className="flex items-center justify-end gap-1 border-t border-gray-100 pt-2 sm:border-0 sm:pt-0">
        <button
          onClick={onMoveUp}
          disabled={!canMoveUp}
          title="انتقال به بالا"
          className="rounded-lg p-2 text-gray-400 transition hover:bg-gray-100 hover:text-gray-700 disabled:opacity-25"
        >
          <ChevronUp size={17} />
        </button>

        <button
          onClick={onMoveDown}
          disabled={!canMoveDown}
          title="انتقال به پایین"
          className="rounded-lg p-2 text-gray-400 transition hover:bg-gray-100 hover:text-gray-700 disabled:opacity-25"
        >
          <ChevronDown size={17} />
        </button>

        <button
          onClick={onToggle}
          title={item.isActive ? "غیرفعال کردن" : "فعال کردن"}
          className="rounded-lg p-2 text-gray-400 transition hover:bg-gray-100 hover:text-[#52744d]"
        >
          {item.isActive ? <Eye size={17} /> : <EyeOff size={17} />}
        </button>

        <button
          onClick={onEdit}
          title="ویرایش"
          className="rounded-lg p-2 text-gray-400 transition hover:bg-blue-50 hover:text-blue-600"
        >
          <Pencil size={17} />
        </button>

        <button
          onClick={onDelete}
          title="حذف"
          className="rounded-lg p-2 text-gray-400 transition hover:bg-red-50 hover:text-red-600"
        >
          <Trash2 size={17} />
        </button>
      </div>
    </div>
  );
}

function FormField({
  label,
  children,
}: {
  label: string;
  children: ReactNode;
}) {
  return (
    <div className="space-y-2">
      <label className="block text-sm font-medium text-gray-700">{label}</label>
      {children}
    </div>
  );
}

function ToggleField({
  label,
  checked,
  onChange,
}: {
  label: string;
  checked: boolean;
  onChange: (value: boolean) => void;
}) {
  return (
    <label className="flex cursor-pointer items-center justify-between gap-3">
      <span className="text-sm text-gray-700">{label}</span>

      <button
        type="button"
        role="switch"
        aria-checked={checked}
        onClick={() => onChange(!checked)}
        className={`relative h-6 w-11 shrink-0 rounded-full transition ${
          checked ? "bg-[#52744d]" : "bg-gray-300"
        }`}
      >
        <span
          className={`absolute top-1 h-4 w-4 rounded-full bg-white transition ${
            checked ? "right-1" : "right-6"
          }`}
        />
      </button>
    </label>
  );
}
