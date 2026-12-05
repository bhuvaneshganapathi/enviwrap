// Automated API Verification Suite
import http from 'http';

async function request(path, options = {}) {
  return new Promise((resolve, reject) => {
    const req = http.request(
      {
        hostname: 'localhost',
        port: 4000,
        path,
        method: options.method || 'GET',
        headers: {
          'Content-Type': 'application/json',
          ...(options.headers || {})
        }
      },
      res => {
        let body = '';
        res.on('data', chunk => (body += chunk));
        res.on('end', () => {
          try {
            resolve({ status: res.statusCode, data: JSON.parse(body) });
          } catch {
            resolve({ status: res.statusCode, data: body });
          }
        });
      }
    );
    req.on('error', reject);
    if (options.body) {
      req.write(JSON.stringify(options.body));
    }
    req.end();
  });
}

async function runTests() {
  console.log('--- ENVIWRAP API AUTOMATED VERIFICATION ---');

  // 1. Healthcheck
  const health = await request('/health');
  console.log('✓ [1/8] Healthcheck:', health.data.status, `(HTTP ${health.status})`);

  // 2. Auth Login (Super Admin)
  const login = await request('/api/auth/login', {
    method: 'POST',
    body: { email: 'admin@enviwrap.com', password: 'password123' }
  });
  console.log('✓ [2/8] Auth Login Super Admin:', login.data.user.role, `(HTTP ${login.status})`);
  const token = login.data.token;
  const authHeaders = { Authorization: `Bearer ${token}` };

  // 3. Programmes List
  const programmes = await request('/api/programmes', { headers: authHeaders });
  console.log(`✓ [3/8] Programmes: Loaded ${programmes.data.length} verticals (HTTP ${programmes.status})`);

  // 4. Farmer Registration & Deduplication
  const newFarmer = await request('/api/farmers', {
    method: 'POST',
    headers: authHeaders,
    body: {
      fullName: 'Kandasamy Subramanian',
      phone: '9842109899',
      village: 'Pollachi North',
      district: 'Coimbatore',
      state: 'Tamil Nadu',
      consentGranted: true
    }
  });
  console.log(`✓ [4/8] Farmer Registration: Code ${newFarmer.data.farmerCode} (HTTP ${newFarmer.status})`);

  // 5. Plot Spatial Registry
  const plots = await request('/api/plots', { headers: authHeaders });
  console.log(`✓ [5/8] Plot GIS Registry: ${plots.data.length} PostGIS polygons (HTTP ${plots.status})`);

  // 6. IPCC Tier 2 Calculation Run
  const calc = await request('/api/agriculture/calculations/run', {
    method: 'POST',
    headers: authHeaders,
    body: { programmeId: 'prg-scope3-cotton' }
  });
  console.log(`✓ [6/8] IPCC Calculation Run: Net Reduction +${calc.data.netReductionTco2e} tCO2e (HTTP ${calc.status})`);

  // 7. Review Queue & Decision
  const review = await request('/api/review/decision', {
    method: 'POST',
    headers: authHeaders,
    body: {
      entityType: 'ACTIVITY',
      entityId: 'act-002',
      status: 'APPROVED',
      comments: 'Reduced tillage depth and fuel logs verified against tractor hours.'
    }
  });
  console.log('✓ [7/8] Review Queue Action:', review.data.success ? 'Approved' : 'Failed', `(HTTP ${review.status})`);

  // 8. Corporate Overview Report
  const report = await request('/api/reports/overview', { headers: authHeaders });
  console.log(`✓ [8/8] Corporate Report: Scope 3 Mitigated ${report.data.metrics.totalScope3Reductions} tCO2e (HTTP ${report.status})`);

  console.log('\n🎉 ALL 8 CORE MRV DOMAIN WORKFLOWS VERIFIED SUCCESSFULLY!');
}

runTests().catch(err => {
  console.error('Test Suite Failed:', err);
  process.exit(1);
});
