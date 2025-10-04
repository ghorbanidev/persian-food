import { ProductSort } from "../_components/_types/product-sort.type";


type SearchParams = {
    search?: string;
    sortBy?: ProductSort;
    category?: string;
    page?: string;
}

export type { SearchParams }