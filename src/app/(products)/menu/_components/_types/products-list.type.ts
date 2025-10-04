import { Links, Meta } from "@/types/pagination.type";
import { ProductType } from "@/types/product.interface";

export type ProductData = {
  products: ProductType[];
  links: Links;
  meta: Meta;
};