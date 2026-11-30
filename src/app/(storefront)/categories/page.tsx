import { Suspense } from "react";

import CategoriesPageContent from "@/features/categories/components/CategoriesPageContent";
import CategoriesPageSkeleton from "@/features/categories/components/CategoriesPageSkeleton";

/**
 * Renders the categories landing page.
 *
 * @returns Categories page with a loading boundary.
 */
export default function CategoriesPage() {
  return (
    <Suspense fallback={<CategoriesPageSkeleton />}>
      <CategoriesPageContent />
    </Suspense>
  );
}
