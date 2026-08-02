// Polar.sh Integration for Payments and Subscriptions

const POLAR_API_URL = import.meta.env.VITE_POLAR_API_URL || 'https://api.polar.sh'
const POLAR_ACCESS_TOKEN = import.meta.env.VITE_POLAR_ACCESS_TOKEN
const POLAR_ORGANIZATION_ID = import.meta.env.VITE_POLAR_ORGANIZATION_ID

/**
 * Polar API client for making authenticated requests
 */
const polarFetch = async (endpoint, options = {}) => {
  try {
    const response = await fetch(`${POLAR_API_URL}${endpoint}`, {
      ...options,
      headers: {
        'Authorization': `Bearer ${POLAR_ACCESS_TOKEN}`,
        'Content-Type': 'application/json',
        ...options.headers,
      },
    })

    if (!response.ok) {
      throw new Error(`Polar API error: ${response.statusText}`)
    }

    return await response.json()
  } catch (error) {
    console.error('Polar API Error:', error)
    throw error
  }
}

/**
 * Get all available products/subscriptions
 */
export const getProducts = async () => {
  try {
    const data = await polarFetch(`/v1/products?organization_id=${POLAR_ORGANIZATION_ID}`)
    return data
  } catch (error) {
    console.error('Error fetching products:', error)
    return { products: [] }
  }
}

/**
 * Get a specific product by ID
 */
export const getProduct = async (productId) => {
  try {
    const data = await polarFetch(`/v1/products/${productId}`)
    return data
  } catch (error) {
    console.error('Error fetching product:', error)
    return null
  }
}

/**
 * Create a checkout session for a product
 * @param {string} productId - The Polar product ID
 * @param {string} successUrl - URL to redirect after successful payment
 * @param {object} customerInfo - Customer information (email, name, etc.)
 */
export const createCheckoutSession = async (productId, successUrl, customerInfo = {}) => {
  try {
    const data = await polarFetch('/v1/checkouts', {
      method: 'POST',
      body: JSON.stringify({
        product_id: productId,
        success_url: successUrl,
        customer_email: customerInfo.email,
        customer_name: customerInfo.name,
        metadata: customerInfo.metadata || {},
      }),
    })
    return data
  } catch (error) {
    console.error('Error creating checkout session:', error)
    throw error
  }
}

/**
 * Get customer subscriptions
 * @param {string} customerId - The customer ID
 */
export const getCustomerSubscriptions = async (customerId) => {
  try {
    const data = await polarFetch(`/v1/subscriptions?customer_id=${customerId}`)
    return data
  } catch (error) {
    console.error('Error fetching subscriptions:', error)
    return { subscriptions: [] }
  }
}

/**
 * Cancel a subscription
 * @param {string} subscriptionId - The subscription ID to cancel
 */
export const cancelSubscription = async (subscriptionId) => {
  try {
    const data = await polarFetch(`/v1/subscriptions/${subscriptionId}/cancel`, {
      method: 'POST',
    })
    return data
  } catch (error) {
    console.error('Error canceling subscription:', error)
    throw error
  }
}

/**
 * Get customer portal URL
 * @param {string} customerId - The customer ID
 */
export const getCustomerPortalUrl = async (customerId) => {
  try {
    const data = await polarFetch(`/v1/customers/${customerId}/portal`)
    return data.url
  } catch (error) {
    console.error('Error getting customer portal URL:', error)
    return null
  }
}

/**
 * Verify webhook signature (for backend use)
 * @param {string} payload - The raw request body
 * @param {string} signature - The webhook signature from headers
 * @param {string} secret - Your webhook secret
 */
export const verifyWebhookSignature = (payload, signature, secret) => {
  // Implement webhook signature verification
  // This should typically be done on the backend
  console.warn('Webhook verification should be done on the backend')
  return true
}

/**
 * Initialize Polar checkout widget
 * @param {string} checkoutId - The checkout session ID
 * @param {HTMLElement} container - The container element to render checkout
 */
export const initializeCheckout = (checkoutId, container) => {
  // Load Polar checkout widget
  const script = document.createElement('script')
  script.src = 'https://polar.sh/checkout.js'
  script.async = true
  
  script.onload = () => {
    if (window.Polar) {
      window.Polar.checkout({
        checkoutId,
        container,
      })
    }
  }
  
  document.body.appendChild(script)
}

// Export configuration for use in components
export const polarConfig = {
  apiUrl: POLAR_API_URL,
  organizationId: POLAR_ORGANIZATION_ID,
  isConfigured: !!(POLAR_ACCESS_TOKEN && POLAR_ORGANIZATION_ID),
}
