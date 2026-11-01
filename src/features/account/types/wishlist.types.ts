export type WishlistProduct = {
  id: string;
  slug: string;
  title: string;
  image: string;
  price: number;
  previousPrice?: number;
  inStock: boolean;
};
