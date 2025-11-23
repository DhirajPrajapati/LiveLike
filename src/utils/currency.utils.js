/**
 * Currency utility functions for formatting and parsing monetary values
 */

/**
 * Format a number as currency (USD)
 * @param {number} amount - The amount to format
 * @param {string} currency - Currency code (default: USD)
 * @returns {string} Formatted currency string
 */
export const formatCurrency = (amount, currency = 'USD') => {
  if (amount === null || amount === undefined || isNaN(amount)) {
    return '$0.00'
  }

  return new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: currency,
    minimumFractionDigits: 2,
    maximumFractionDigits: 2
  }).format(amount)
}

/**
 * Parse currency string to number
 * @param {string} value - Currency string to parse
 * @returns {number} Parsed number
 */
export const parseCurrency = (value) => {
  if (!value) return 0
  
  // Remove currency symbols and commas
  const cleaned = value.toString().replace(/[₹$,\s]/g, '')
  const parsed = parseFloat(cleaned)
  
  return isNaN(parsed) ? 0 : parsed
}

/**
 * Format amount in compact notation (e.g., 1.2K, 3.5M)
 * @param {number} amount - Amount to format
 * @returns {string} Formatted compact string
 */
export const formatCompactCurrency = (amount) => {
  if (amount === null || amount === undefined || isNaN(amount)) {
    return '$0'
  }

  return new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: 'USD',
    notation: 'compact',
    maximumFractionDigits: 1
  }).format(amount)
}

/**
 * Format percentage value
 * @param {number} value - Percentage value
 * @param {number} decimals - Number of decimal places
 * @returns {string} Formatted percentage string
 */
export const formatPercentage = (value, decimals = 2) => {
  if (value === null || value === undefined || isNaN(value)) {
    return '0.00%'
  }

  return `${value.toFixed(decimals)}%`
}

/**
 * Calculate percentage change
 * @param {number} oldValue - Original value
 * @param {number} newValue - New value
 * @returns {number} Percentage change
 */
export const calculatePercentageChange = (oldValue, newValue) => {
  if (!oldValue || oldValue === 0) return 0
  
  return ((newValue - oldValue) / oldValue) * 100
}

/**
 * Validate currency input
 * @param {string} value - Input value to validate
 * @returns {boolean} True if valid
 */
export const isValidCurrencyInput = (value) => {
  const currencyRegex = /^\d+(\.\d{0,2})?$/
  return currencyRegex.test(value)
}

export default {
  formatCurrency,
  parseCurrency,
  formatCompactCurrency,
  formatPercentage,
  calculatePercentageChange,
  isValidCurrencyInput
}

