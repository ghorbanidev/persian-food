export const salePercent = (price, salePrice) => {
    return Math.round(((price - salePrice) / price) * 100)
}