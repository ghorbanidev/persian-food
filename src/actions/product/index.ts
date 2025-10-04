"use server"

import { readData } from "@/core/http-service/http-service";
import { serverActionWrapper } from "../server-action-wrapper";
import { ProductData } from "@/app/(products)/menu/_components/_types/products-list.type";
import { CategoryItem } from "@/app/(products)/menu/_components/_types/categoriy.type";


async function getProducts(params: string) {
    return serverActionWrapper(
        async () => await readData<ProductData>(`menu?${params}`)
    );
}

async function getCategories() {
    return serverActionWrapper(
        async () => await readData<CategoryItem[]>("categories")
    );
}


export { getProducts,getCategories }