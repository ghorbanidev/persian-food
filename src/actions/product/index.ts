"use server"

import { readData } from "@/core/http-service/http-service";
import { serverActionWrapper } from "../server-action-wrapper";
import { ProductData } from "@/app/(products)/menu/_components/_types/products-list.type";
import { CategoryItem } from "@/app/(products)/menu/_components/_types/categoriy.type";
import { ProductType } from "@/types/product.interface";
import { ApiResponse } from "@/types/operation-result";


async function getProducts(params: string) {
    return serverActionWrapper(
        async () => await readData<{ data: ApiResponse<ProductData> }>(`menu?${params}`)
    );
}

async function getCategories() {
    return serverActionWrapper(
        async () => await readData<{ data: ApiResponse<CategoryItem[]> }>("categories")
    );
}


async function getSingleProduct(params: { slug: string }) {
    return serverActionWrapper(
        async () => await readData<{ data: ApiResponse<ProductType> }>(`/products/${params.slug}`)
    );
}


async function getRandomProduct() {
    return serverActionWrapper(
        async () => await readData<{ data: ApiResponse<ProductData[]> }>("/random-products?count=4")
    );
}

export { getProducts, getCategories, getSingleProduct, getRandomProduct };