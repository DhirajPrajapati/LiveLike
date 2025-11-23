/**
 * Product utility functions for discount calculations and product operations
 */

/**
 * Calculate discount percentage based on category
 * @param {string} category - Product category
 * @returns {number} Discount percentage (0-100)
 */
export const calculateDiscount = (category) => {
  if (!category) return 0
  
  const categoryLower = category.toLowerCase()
  
  // Men's clothing: 30% discount
  if (categoryLower.includes("men's clothing")) {
    return 30
  }
  
  // Jewelery: 10% discount
  if (categoryLower.includes('jewelery') || categoryLower.includes('jewelry')) {
    return 10
  }
  
  // All other categories: 0% discount
  return 0
}

/**
 * Get discounted price for a product
 * @param {number} price - Original price
 * @param {string} category - Product category
 * @returns {number} Discounted price
 */
export const getDiscountedPrice = (price, category) => {
  const discount = calculateDiscount(category)
  if (discount === 0) return price
  
  const discountAmount = (price * discount) / 100
  return price - discountAmount
}

/**
 * Get original price (for display purposes)
 * @param {number} price - Original price
 * @param {string} category - Product category
 * @returns {number} Original price
 */
export const getOriginalPrice = (price, category) => {
  return price
}

/**
 * Format discount percentage for display
 * @param {number} percentage - Discount percentage
 * @returns {string} Formatted discount string (e.g., "30% OFF")
 */
export const formatDiscount = (percentage) => {
  if (!percentage || percentage === 0) return ''
  return `${percentage}% OFF`
}

/**
 * Check if product has discount
 * @param {string} category - Product category
 * @returns {boolean} True if product has discount
 */
export const hasDiscount = (category) => {
  return calculateDiscount(category) > 0
}

/**
 * Calculate savings amount
 * @param {number} price - Original price
 * @param {string} category - Product category
 * @returns {number} Savings amount
 */
export const calculateSavings = (price, category) => {
  const discount = calculateDiscount(category)
  if (discount === 0) return 0
  
  return (price * discount) / 100
}

/**
 * Get product display price info
 * @param {number} price - Original price
 * @param {string} category - Product category
 * @returns {object} Object with price info
 */
export const getProductPriceInfo = (price, category) => {
  const discount = calculateDiscount(category)
  const hasDiscountFlag = discount > 0
  const discountedPrice = getDiscountedPrice(price, category)
  const savings = calculateSavings(price, category)
  
  return {
    originalPrice: price,
    finalPrice: discountedPrice,
    discount,
    hasDiscount: hasDiscountFlag,
    savings,
    discountLabel: formatDiscount(discount)
  }
}

export default {
  calculateDiscount,
  getDiscountedPrice,
  getOriginalPrice,
  formatDiscount,
  hasDiscount,
  calculateSavings,
  getProductPriceInfo
}

