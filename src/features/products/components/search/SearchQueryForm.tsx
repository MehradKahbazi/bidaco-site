import { Search } from "lucide-react";

/**
 * Properties for the search query form.
 */
interface SearchQueryFormProps {
  /** Current search phrase. */
  query: string;
}

/**
 * Renders the search input form.
 *
 * @param props - Search form properties.
 * @returns Search input and submit button.
 */
export default function SearchQueryForm({ query }: SearchQueryFormProps) {
  return (
    <form
      action="/search"
      method="GET"
      className="mb-8 flex flex-col gap-3 sm:flex-row"
    >
      <div className="relative flex-1">
        <Search
          size={19}
          className="absolute right-4 top-1/2 -translate-y-1/2 text-[#78936e]"
        />

        <input
          type="search"
          name="q"
          defaultValue={query}
          placeholder="نام محصول موردنظرت رو وارد کن..."
          className="h-12 w-full rounded-xl border border-[#eae9e3] bg-white pr-11 pl-4 text-sm outline-none transition focus:border-[#78936e]"
        />
      </div>

      <button
        type="submit"
        className="h-12 rounded-xl bg-[#123f35] px-8 text-sm font-bold text-white transition hover:bg-[#1b5b45]"
      >
        جستجو
      </button>
    </form>
  );
}
