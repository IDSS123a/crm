import fetch from 'node-fetch';

const BASE_URL = 'http://localhost:5000/api';

async function testEndpoints() {
  const results = [];

  try {
    // Test health
    const healthRes = await fetch(`${BASE_URL}/health`);
    results.push(`[HEALTH] ${healthRes.status} ${await healthRes.text()}`);

    // Test login
    const loginRes = await fetch(`${BASE_URL}/auth/login`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ email: 'admin@idss.com', password: 'password123' })
    });
    results.push(`[LOGIN] ${loginRes.status} ${JSON.stringify(await loginRes.json())}`);

    // Test GET leads
    const leadsRes = await fetch(`${BASE_URL}/leads`);
    results.push(`[GET LEADS] ${leadsRes.status} ${JSON.stringify(await leadsRes.json())}`);

    // Test GET campaigns
    const campaignsRes = await fetch(`${BASE_URL}/campaigns`);
    results.push(`[GET CAMPAIGNS] ${campaignsRes.status} ${JSON.stringify(await campaignsRes.json())}`);

    // Test GET analytics
    const analyticsRes = await fetch(`${BASE_URL}/analytics`);
    results.push(`[GET ANALYTICS] ${analyticsRes.status} ${JSON.stringify(await analyticsRes.json())}`);

  } catch (error) {
    results.push(`ERROR: ${error.message}`);
  }

  console.log(results.join('\n'));
}

testEndpoints();
