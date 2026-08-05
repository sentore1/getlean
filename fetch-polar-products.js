// Script to fetch your Polar products and their pricing
// Run this with: node fetch-polar-products.js

const POLAR_ACCESS_TOKEN = 'polar_oat_d8D3AepMdFMIKZOI2OEqEabjbwwEWa6d7GnOH1QV1c7';
const POLAR_ORGANIZATION_ID = '896a8581-7b4c-4cb3-8b83-602c0bbc46a5';
const POLAR_API_URL = 'https://api.polar.sh';

async function fetchProducts() {
  try {
    console.log('🔍 Fetching products from Polar...\n');
    
    const response = await fetch(
      `${POLAR_API_URL}/v1/products?organization_id=${POLAR_ORGANIZATION_ID}`,
      {
        headers: {
          'Authorization': `Bearer ${POLAR_ACCESS_TOKEN}`,
          'Content-Type': 'application/json',
        },
      }
    );

    if (!response.ok) {
      const errorText = await response.text();
      throw new Error(`HTTP ${response.status}: ${errorText}`);
    }

    const data = await response.json();
    
    console.log('✅ Success! Found products:\n');
    console.log(JSON.stringify(data, null, 2));
    
    if (data.items && data.items.length > 0) {
      console.log('\n═══════════════════════════════════════════════════════');
      console.log('📋 YOUR PRODUCTS:');
      console.log('═══════════════════════════════════════════════════════\n');
      
      data.items.forEach((product, index) => {
        console.log(`${index + 1}. ${product.name}`);
        console.log(`   Product ID: ${product.id}`);
        console.log(`   Description: ${product.description || 'N/A'}`);
        
        if (product.prices && product.prices.length > 0) {
          console.log(`   Prices:`);
          product.prices.forEach(price => {
            const amount = price.price_amount / 100;
            const currency = price.price_currency || 'USD';
            console.log(`     - ${currency} $${amount} (${price.type})`);
            console.log(`       Price ID: ${price.id}`);
          });
        }
        console.log('');
      });
      
      console.log('═══════════════════════════════════════════════════════');
      console.log('📝 NEXT STEPS:');
      console.log('═══════════════════════════════════════════════════════');
      console.log('1. Copy the Price IDs (they look like: prcp_xxxxx)');
      console.log('2. Open src/pages/Pricing.jsx');
      console.log('3. Update the polarProductId for each plan');
      console.log('4. Restart your dev server (Ctrl+C then npm run dev)');
      console.log('═══════════════════════════════════════════════════════\n');
      
    } else {
      console.log('⚠️  No products found!');
      console.log('\n📝 To create products:');
      console.log('1. Go to https://polar.sh/dashboard');
      console.log('2. Click "Products" in sidebar');
      console.log('3. Click "Create Product"');
      console.log('4. Create your subscription products');
      console.log('5. Run this script again\n');
    }
    
  } catch (error) {
    console.error('❌ Error:', error.message);
    console.log('\n🔧 Troubleshooting:');
    console.log('• Check your access token is valid');
    console.log('• Check your organization ID is correct');
    console.log('• Make sure you have products created in Polar dashboard');
    console.log('• Try generating a new access token with proper permissions\n');
  }
}

fetchProducts();
