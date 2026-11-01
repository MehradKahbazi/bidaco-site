export default function AuthUnavailable() {
  return (
    <div className="rounded-2xl border border-[#eae9e3] bg-white p-6 text-center">
      <p className="font-semibold text-gray-800">
        در حال حاضر روش ورود فعالی وجود ندارد.
      </p>

      <p className="mt-2 text-sm text-gray-500">
        لطفاً بعداً دوباره تلاش کنید.
      </p>
    </div>
  );
}