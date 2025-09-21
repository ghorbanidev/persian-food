export type CouponType = {
    code: string;
    percent: number
}

export type CouponPropsType = CouponType;

export type SetCouponType = (coupon: CouponPropsType) => void;