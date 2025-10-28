"use client"

import { useSearchParams } from "next/navigation";
import { ProductSort } from "./_types/product-sort.type";
import { SearchParams } from "../_types/menu-page-search-params.type";
import { useQuery } from "@tanstack/react-query";
import { getProducts } from "@/actions/product";
import { Loading } from "@/app/_components/ui/loading/loading";
import { ProductCard } from "@/app/_components/features/product-card";
import { Pagination } from "./pagination";
import { ProductData } from "./_types/products-list.type";
import { OperationResult } from "@/types/operation-result";


export const ProductList = ({ products }: { products: OperationResult<ProductData> }) => {

    const searchParams = useSearchParams();
    const queryString = searchParams.toString();

    const rawParams = Object.fromEntries(searchParams.entries());

    const { page, category, sortBy, search } = {
        page: rawParams.page,
        category: rawParams.category,
        sortBy: rawParams.sortBy as ProductSort,
        search: rawParams.search,
    } satisfies SearchParams;

    const { data, isLoading } = useQuery({
        queryKey: ["products", { page, category, sortBy, ...(search ? { search } : {}) }],
        // queryKey: ["products", queryString],
        queryFn: () => getProducts(queryString),
        initialData: products,
        initialDataUpdatedAt: 0,
        staleTime: search ? 1000 * 30 : 1000 * 60 * 5,
        gcTime: search ? 0 : 1000 * 60 * 10,
    })


    return (
        <div className="md:col-span-4 grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6 w-full">
            {isLoading ? (
                <div className="col-span-full text-center text-secondary">
                    <Loading variant="primary" />
                </div>
            ) : data?.response?.products?.length === 0 ? (
                <p className="col-span-full text-center text-secondary">
                    محصولی یافت نشد
                </p>
            ) : (
                data?.response?.products.map((product) => (
                    <ProductCard key={product.id} product={product} />
                ))
            )}
            {/* Pagination */}
            {data?.response?.meta?.links && (
                <div className="col-span-full flex justify-center mt-4">
                    <Pagination links={data?.response?.meta.links} />
                </div>
            )}
        </div>
    )
}