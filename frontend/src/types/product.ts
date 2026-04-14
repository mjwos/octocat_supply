export interface Product {
  productId: number;
  name: string;
  description: string;
  price: number;
  imgName: string;
  sku: string;
  unit: string;
  supplierId: number;
  discount?: number;
}

export type WishlistItem = Pick<
  Product,
  "productId" | "name" | "description" | "price" | "imgName" | "discount"
>;

export function toWishlistItem(product: WishlistItem): WishlistItem {
  return {
    productId: product.productId,
    name: product.name,
    description: product.description,
    price: product.price,
    imgName: product.imgName,
    discount: product.discount,
  };
}
