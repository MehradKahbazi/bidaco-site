/**
 * Displays loading, error or empty states for inventory sections.
 */
export default function InventoryDataState({
  loading,
  error,
  empty,
}: {
  loading: boolean;
  error?: string;
  empty: string;
}) {
  if (loading) {
    return (
      <div className="px-5 py-12 text-center text-sm text-gray-400">
        در حال دریافت اطلاعات...
      </div>
    );
  }

  if (error) {
    return (
      <div role="alert" className="px-5 py-12 text-center text-sm text-red-500">
        {error}
      </div>
    );
  }

  return (
    <div className="px-5 py-12 text-center text-sm text-gray-400">{empty}</div>
  );
}
