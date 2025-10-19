import { ProductType } from "@/types/product.interface";
import { ProductsData } from "@/types/products-data.interface";

export type TabNavigationProps = Omit<ProductsData, "tabPanel"> & {
  // tabPanel: ProductSummary[][];
  tabPanel: ProductType[][];
};