/**
 * Parser functions for FakeStore API responses
 */

/**
 * Parse products response from FakeStore API
 * @param {array} response - API response (array of products)
 * @returns {array} Parsed products array
 */
export const parseProductsResponse = (response) => {
  if (!response || !Array.isArray(response)) {
    return []
  }

  return response.map(product => ({
    id: product.id,
    name: product.title || '',
    category: product.category || 'Uncategorized',
    price: parseFloat(product.price) || 0,
    image: product.image || '/placeholder.jpg',
    description: product.description || '',
    inStock: true, // FakeStore API doesn't provide stock info
    rating: product.rating?.rate ? parseFloat(product.rating.rate) : 0,
    reviews: product.rating?.count ? parseInt(product.rating.count) : 0
  }))
}

/**
 * Parse single product response from FakeStore API
 * @param {object} response - API response (single product object)
 * @returns {object} Parsed product object
 */
export const parseProductResponse = (response) => {
  if (!response) {
    return null
  }

  return {
    id: response.id,
    name: response.title || '',
    category: response.category || 'Uncategorized',
    price: parseFloat(response.price) || 0,
    image: response.image || '/placeholder.jpg',
    images: [response.image],
    description: response.description || '',
    longDescription: response.description || '',
    inStock: true,
    rating: response.rating?.rate ? parseFloat(response.rating.rate) : 0,
    reviews: response.rating?.count ? parseInt(response.rating.count) : 0,
    specifications: {},
    tags: []
  }
}

/**
 * Parse categories response from FakeStore API
 * @param {array} response - API response (array of category strings)
 * @returns {array} Parsed categories array with proper structure
 */
export const parseCategoriesResponse = (response) => {
  if (!response || !Array.isArray(response)) {
    return []
  }

  return response.map((categoryName, index) => ({
    id: index + 1,
    name: categoryName.charAt(0).toUpperCase() + categoryName.slice(1), // Capitalize first letter
    slug: categoryName,
    count: 0, // Will be calculated dynamically in the component
    image: '/placeholder.jpg'
  }))
}

export default {
  parseProductsResponse,
  parseProductResponse,
  parseCategoriesResponse
}

