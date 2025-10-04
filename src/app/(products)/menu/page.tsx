"use client"

import { getProducts } from "@/actions/product";
import { ProductCard } from "@/app/_components/features/product-card"
import { Loading } from "@/app/_components/ui/loading";
import { useQuery } from "@tanstack/react-query";
import { useSearchParams } from "next/navigation";
import Search from "./_components/search";
import { CategoriesList } from "./_components/categoriesList";
import Sort from "./_components/sort";
import { Pagination } from "./_components/pagination";
import { SearchParams } from "./_types/menu-page-search-params.type";
import { ProductSort } from "./_components/_types/product-sort.type";


const ProductMenuPage = () => {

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
        queryFn: () => getProducts(queryString),
        staleTime: search ? 1000 * 30 : 1000 * 60 * 5,
        gcTime: search ? 0 : 1000 * 60 * 10,
    })


    return (
        <div className="relative min-h-screen flex items-center justify-center bg-secondary overflow-hidden">
            <div className="my-32 relative z-10 backdrop-blur-2xl bg-white min-h-screen w-full p-10 space-y-6 text-secondary">
                <div className="md:container">
                    <div className="grid grid-cols-1 md:grid-cols-5 gap-6 w-full">
                        <div className="md:col-span-1">
                            <Search />
                            {/* <hr /> */}
                            <CategoriesList />
                            <hr className="text-primary" />
                            <Sort />
                        </div>

                        {/* Products List */}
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
                                    <Pagination links={data.response.meta.links} />
                                </div>
                            )}
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default ProductMenuPage;