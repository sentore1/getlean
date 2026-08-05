// Polar.sh Integration for Payments and Subscriptions

const POLAR_API_URL = import.meta.env.VITE_POLAR_API_URL || 'https://api.polar.sh'
const POLAR_ACCESS_TOKEN = import.meta.env.VITE_POLAR_ACCESS_TOKEN
const POLAR_ORGANIZATION_ID = import.meta.env.VITE_POLAR_ORGANIZATION_ID

// Demo mode - set this to true to test without Polar configured
const DEMO_MODE = !POLAR_ACCESS_TOKEN || !POLAR_ORGANIZATION_ID || 
                  POLAR_ACCESS_TOKEN.includes('your_') || 
                  POLAR_ORGANIZATION_ID.includes('your_') ||
                  POLAR_ORGANIZATION_ID === ''

if (DEMO_MODE) {
  console.warn('🎭 POLAR DEMO MODE: Running without real Polar integration')
  console.warn('To enable real payments:')
  console.warn('1. Set VITE_POLAR_ORGANIZATION_ID in .env.local')
  console.warn('2. Set valid VITE_POLAR_ACCESS_TOKEN in .env.local')
  console.warn('3. Restart dev server')
}

/**
 * Polar API client for making authenticated requests
 */
const polarFetch = async (endpoint, options = {}) => {
  // Validate configuration
  if (!POLAR_ACCESS_TOKEN || POLAR_ACCESS_TOKEN.includes('your_')) {
    throw new Error('Polar access token is not configured. Please check your .env.local file.')
  }
  
  if (!POLAR_ORGANIZATION_ID || POLAR_ORGANIZATION_ID.includes('your_') || POLAR_ORGANIZATION_ID === '') {
    throw new Error('Polar organization ID is not configured. Please check your .env.local file.')
  }

  try {
    const url = `${POLAR_API_URL}${endpoint}`
    console.log('Polar API Request:', url)
    
    const response = await fetch(url, {
      ...options,
      headers: {
        'Authorization': `Bearer ${POLAR_ACCESS_TOKEN}`,
        'Content-Type': 'application/json',
        ...options.headers,
      },
    })

    if (!response.ok) {
      const errorText = await response.text()
      console.error('Polar API Error Response:', errorText)
      throw new Error(`Polar API error (${response.status}): ${response.statusText} - ${errorText}`)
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
  // Demo mode - return mock products
  if (DEMO_MODE) {
    return {
      products: [
        {
          id: 'demo_starter',
          name: 'Starter',
          description: 'Perfect for beginners',
          price: 1500, // $15 in cents
        },
        {
          id: 'demo_essential',
          name: 'Essential',
          description: 'Get workout or nutrition guidance',
          price: 2900, // $29 in cents
        },
        {
          id: 'demo_premium',
          name: 'Premium',
          description: 'Complete fitness solution',
          price: 3900, // $39 in cents
        },
        {
          id: 'demo_elite',
          name: 'Elite',
          description: 'Everything included',
          price: 4900, // $49 in cents
        }
      ]
    }
  }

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
  // Demo mode - simulate checkout
  if (DEMO_MODE) {
    console.log('🎭 DEMO MODE: Simulating checkout...')
    console.log('Product:', productId)
    console.log('Customer:', customerInfo)
    
    // Show demo message
    alert(`🎭 DEMO MODE: Polar is not configured yet!\n\nTo enable real payments:\n1. Get your Organization ID from https://polar.sh/dashboard\n2. Add it to .env.local\n3. Get a valid access token\n4. Restart dev server\n\nFor now, simulating successful checkout...`)
    
    // Simulate redirect to success page
    setTimeout(() => {
      window.location.href = successUrl
    }, 1500)
    
    return {
      url: successUrl,
      demo: true
    }
  }

  try {
    const payload = {
      product_price_id: productId, // Polar uses product_price_id
      success_url: successUrl,
      customer_email: customerInfo.email,
    }
    
    // Add optional fields if provided
    if (customerInfo.name) {
      payload.customer_name = customerInfo.name
    }
    
    if (customerInfo.metadata) {
      payload.metadata = customerInfo.metadata
    }
    
    console.log('Creating checkout with payload:', payload)
    
    const data = await polarFetch('/v1/checkouts/custom', {
      method: 'POST',
      body: JSON.stringify(payload),
    })
    
    console.log('Checkout created:', data)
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
  isConfigured: !DEMO_MODE,
  demoMode: DEMO_MODE,
}
