import SearchPageView from "@/features/products/components/search/SearchPageView";
import { getProductSearchPageData } from "@/features/products/services/product-search-page.service";
import type { ProductSearchPageParams } from "@/features/products/utils/product-search.utils";

/**
 * Properties accepted by the Next.js search route.
 */
interface SearchPageProps {
  searchParams: Promise<ProductSearchPageParams>;
}

/**
 * Loads and renders the storefront product search page.
 *
 * @param props - Next.js route properties.
 * @returns The prepared search page.
 */
export default async function SearchPage({ searchParams }: SearchPageProps) {
  const params = await searchParams;
  const data = await getProductSearchPageData(params);

  return <SearchPageView data={data} />;
}
