export interface ProductImage {
    id: number;
    product_id: number;
    image: string;
}

export interface ProductType {
    id: number;
    name: string;
    slug: string;
    category: string;
    category_id: number;
    primary_image: string;
    status_value: number;
    status: string;
    price: number;
    quantity: number;
    qty: number;
    description: string;
    is_sale: boolean;
    sale_price: number;
    date_on_sale_from: string;
    date_on_sale_from_gregorian: string | null;
    date_on_sale_to: string;
    date_on_sale_to_gregorian: string | null;
    images: ProductImage[];
}

export type ProductSummary = Pick<ProductType, "primary_image" | "name" | "id" | "description" | "price">;