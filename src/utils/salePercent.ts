export const salePercent = (price: number, salePrice: number) => {
    return Math.round(((price - salePrice) / price) * 100)
}