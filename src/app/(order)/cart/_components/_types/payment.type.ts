import { ProductType } from "@/types/product.interface";
import { CouponType } from "./coupon-props.type";

export type PaymentType = {
    cart: ProductType[];
    coupon: CouponType | null;
    address_id: string | undefined
}

export type PaymentState = Omit<PaymentType,"coupon"> & {
    coupon: string | null
}

export type PaymentPropsType = PaymentType;
