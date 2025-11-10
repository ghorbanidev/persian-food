import { CategoriesList } from "./_components/categoriesList";
import { ProductList } from "./_components/product-list";
import { getProducts } from "@/actions/product";
import Search from "./_components/search";
import Sort from "./_components/sort";
import { Suspense } from 'react';
import { Loading } from "@/app/_components/ui/loading";


const ProductMenuPage = async () => {

    const data = await getProducts();

    return (
        <div className="relative min-h-screen flex items-center justify-center bg-secondary overflow-hidden">
            <div className="my-32 relative z-10 backdrop-blur-2xl bg-white min-h-screen w-full p-10 space-y-6 text-secondary">
                <div className="md:container">
                    <div className="grid grid-cols-1 md:grid-cols-5 gap-6 w-full">
                        <Suspense fallback={<Loading />}>
                            <div className="md:col-span-1">
                                <Search />
                                {/* <hr /> */}
                                <CategoriesList />
                                <hr className="text-primary" />
                                <Sort />
                            </div>
                            {/* Products List */}
                            <ProductList products={data} />
                        </Suspense>

                    </div>
                </div>
            </div>
        </div>
    );
};

export default ProductMenuPage;