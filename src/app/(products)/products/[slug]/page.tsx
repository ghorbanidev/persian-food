import { numberFormat } from "@/utils/numberFormat"
import { salePercent } from "@/utils/salePercent"
import { API_URL } from "@/configs/global"
import { ProductCard } from "@/app/_components/features/product-card"
import { ImageSlider } from "./_components/slider"
import { AddToCart } from "./_components/add-to-cart"
import { ProductType } from "@/types/product.interface"

async function getSingleProduct(slug: string): Promise<ProductType> {
    const res = await fetch(`${API_URL}/products/${slug}`, { cache: "no-store" })
    if (!res.ok) throw new Error(`مشکل در دریافت اطلاعات کد ${res.status}`)
    const data = await res.json()
    return data.data
}

async function getRandomProduct(): Promise<ProductType[]> {
    const res = await fetch(`${API_URL}/random-products?count=4`,
        {
            next: {
                revalidate: 60 * 5 // 5 Min
            }
        })
    if (!res.ok) throw new Error(`مشکل در دریافت اطلاعات کد ${res.status}`)
    const data = await res.json()
    return data.data
}

export default async function ProductPage({
    params,
}: {
    params: Promise<{ slug: string }>
}) {

    const { slug } = await params

    const singleProduct = await getSingleProduct(slug)
    const randomProduct = await getRandomProduct()


    return (
        <div className="relative min-h-screen flex items-center justify-center bg-secondary overflow-hidden">
            <div className="my-28 relative z-10 backdrop-blur-2xl bg-white w-full p-6 sm:p-10 md:p-16 text-secondary">
                <div className="lg:container mx-auto space-y-10">
                    {/* Product Section */}
                    <section className="py-10 md:py-16 shadow-sm rounded-3xl">
                        <div className="container mx-auto px-4 sm:px-6 lg:px-12">
                            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-14 items-start">
                                {/* Product Info */}
                                <div className="flex flex-col gap-5 lg:order-1">
                                    <h1 className="text-xl sm:text-2xl md:text-3xl font-bold leading-snug border-b border-primary pb-3">
                                        {singleProduct.name}
                                    </h1>

                                    <div className="flex flex-wrap items-center gap-3">
                                        {singleProduct.is_sale ? (
                                            <>
                                                <span className="text-xl sm:text-2xl font-semibold text-secondary">
                                                    {numberFormat(singleProduct.sale_price)}
                                                </span>
                                                <del className="text-secondary text-lg">
                                                    {numberFormat(singleProduct.price)}
                                                </del>
                                                <span className="text-error text-xs sm:text-sm font-medium px-2 py-1 rounded-lg">
                                                    {salePercent(singleProduct.price, singleProduct.sale_price)}% تخفیف
                                                </span>
                                            </>
                                        ) : (
                                            <span className="text-xl sm:text-2xl font-semibold text-secondary">
                                                {numberFormat(singleProduct.price)} تومان
                                            </span>
                                        )}

                                    </div>
                                    <span className="text-secondary text-xs sm:text-sm font-medium rounded-lg">
                                        تعداد : {singleProduct.quantity} عدد
                                    </span>

                                    <p className="text-secondary leading-relaxed text-base sm:text-lg">
                                        {singleProduct.description}
                                    </p>

                                    <AddToCart product={singleProduct} />
                                </div>

                                {/* Product Image */}
                                <div className="space-y-4 order-2 lg:order-1">
                                    <div className="relative aspect-3/2 rounded-2xl overflow-hidden shadow-md">
                                        <ImageSlider images={singleProduct.images} primaryImage={singleProduct.primary_image} />
                                    </div>
                                </div>
                            </div>
                        </div>
                    </section>

                    {/* Related Products */}
                    <section className="py-12 bg-white">
                        <div className="container mx-auto px-4 sm:px-6 lg:px-12">
                            <h2 className="text-xl sm:text-2xl md:text-3xl font-semibold mb-8 text-secondary border-b border-primary pb-3 w-fit">
                                محصولات مشابه
                            </h2>
                            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-5 sm:gap-6">
                                {randomProduct.map((product, index) => (
                                    <ProductCard key={index} product={product} />
                                ))}
                            </div>
                        </div>
                    </section>
                </div>
            </div>
        </div>
    )
}
