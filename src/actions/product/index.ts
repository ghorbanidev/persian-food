"use server"

import { readData } from "@/core/http-service/http-service";
import { serverActionWrapper } from "../server-action-wrapper";
import { ProductData } from "@/app/(products)/menu/_components/_types/products-list.type";
import { CategoryItem } from "@/app/(products)/menu/_components/_types/categoriy.type";
import { ApiResponse } from "@/types/operation-result";


async function getProducts(params?: string) {
    return serverActionWrapper(
        async () => await readData<{ data: ApiResponse<ProductData> }>(`menu?${params}`)
    );
}

async function getCategories() {
    return serverActionWrapper(
        async () => await readData<{ data: ApiResponse<CategoryItem[]> }>("categories")
    );
}


export { getProducts, getCategories };