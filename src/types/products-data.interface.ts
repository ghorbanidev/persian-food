import { ProductType } from "./product.interface";
import { Status } from "./status.type";

export interface ProductsData {
    tabList: string[];
    tabPanel: ProductType[][];
}

export interface ProductsResponse {
    status: Status
    message: string | null;
    data: ProductsData
}