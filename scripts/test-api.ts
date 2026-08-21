import { generateNinSearchHash } from '../src/lib/security';

async function runTests() {
  console.log('🧪 Starting EYWA’XPRESS API Automated Verification Suite...\n');

  const baseUrl = 'http://localhost:3000';

  // TEST 1: Missing Turnstile Captcha (Step 1 - Expect 400)
  console.log('--- TEST 1: Missing Turnstile Captcha (Expect 400) ---');
  const fd1 = new FormData();
  fd1.append('nom', 'Test');
  const res1 = await fetch(`${baseUrl}/api/livreur`, { method: 'POST', body: fd1 });
  const data1 = await res1.json();
  console.log(`Status: ${res1.status} (Expected 400)`);
  console.log(`Response message: ${data1.message}`);
  if (res1.status !== 400) throw new Error(`Test 1 failed with status ${res1.status}`);
  console.log('✅ TEST 1 PASSED (Turnstile verification checked)!\n');

  // TEST 2: Invalid Zod Schema (Step 3 - Expect 422)
  console.log('--- TEST 2: Invalid Zod Schema with Turnstile (Expect 422) ---');
  const fd2 = new FormData();
  fd2.append('nom', 'A'); // Too short
  fd2.append('turnstile_token', 'test-valid-token');
  const res2 = await fetch(`${baseUrl}/api/livreur`, { method: 'POST', body: fd2 });
  const data2 = await res2.json();
  console.log(`Status: ${res2.status} (Expected 422)`);
  console.log(`Response message: ${data2.message}`);
  if (res2.status !== 422) throw new Error(`Test 2 failed with status ${res2.status}`);
  console.log('✅ TEST 2 PASSED (Zod validation checked)!\n');

  // TEST 3: Valid Candidate Submission (Step 6 - Expect 201)
  console.log('--- TEST 3: Valid Candidate Submission (Expect 201) ---');
  const fd3 = new FormData();
  fd3.append('nom', 'Ould Sidi');
  fd3.append('prenom', 'Mohamed');
  fd3.append('telephone_whatsapp', '+222 46 88 99 00');
  fd3.append('quartier_residence', 'tevragh-zeina');
  fd3.append('a_une_moto', 'true');
  fd3.append('disponibilites', JSON.stringify(['morning', 'evening']));
  fd3.append('type_document', 'nin');
  const testNin = 'NIN9988776655';
  fd3.append('numero_document', testNin);
  fd3.append('referent1_nom', 'Ahmed Ould Sidi');
  fd3.append('referent1_tel', '+222 22 11 22 33');
  fd3.append('referent2_nom', 'Sidi Mohamed');
  fd3.append('referent2_tel', '+222 36 44 55 66');
  fd3.append('consentement_loi_2017_020', 'true');
  fd3.append('turnstile_token', 'test-valid-token');
  fd3.append('langue_preferee', 'fr');

  // Create sample image files
  const sampleImg = Buffer.from(
    'iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAYAAAAfFcSJAAAADUlEQVR42mNk+M9QDwADhgGAWjR9awAAAABJRU5ErkJggg==',
    'base64'
  );
  const blobSelfie = new Blob([sampleImg], { type: 'image/png' });
  const blobPiece = new Blob([sampleImg], { type: 'image/png' });

  fd3.append('photo_selfie', blobSelfie, 'selfie.png');
  fd3.append('photo_piece', blobPiece, 'piece.png');

  const res3 = await fetch(`${baseUrl}/api/livreur`, { method: 'POST', body: fd3 });
  const data3 = await res3.json();
  console.log(`Status: ${res3.status} (Expected 201)`);
  console.log(`Response message: ${data3.message}`);
  console.log(`Generated WhatsApp Link: ${data3.wa_link}`);
  if (res3.status !== 201) throw new Error(`Test 3 failed: ${JSON.stringify(data3)}`);
  console.log('✅ TEST 3 PASSED (Successful creation)!\n');

  // TEST 4: Duplicate Submission with same NIN (Step 4 - Expect 409 Anti-Doublon)
  console.log('--- TEST 4: Duplicate NIN Submission (Expect 409) ---');
  const res4 = await fetch(`${baseUrl}/api/livreur`, { method: 'POST', body: fd3 });
  const data4 = await res4.json();
  console.log(`Status: ${res4.status} (Expected 409)`);
  console.log(`Response message: ${data4.message}`);
  if (res4.status !== 409) throw new Error(`Test 4 failed: ${JSON.stringify(data4)}`);
  console.log('✅ TEST 4 PASSED (Anti-doublon NIN checked)!\n');

  // TEST 5: Repeated attempts triggering 429 Fraud Alert Threshold (Step 5)
  console.log('--- TEST 5: Threshold 3 attempts on same NIN (Expect 429 Fraud Alert) ---');
  await fetch(`${baseUrl}/api/livreur`, { method: 'POST', body: fd3 });
  const res5 = await fetch(`${baseUrl}/api/livreur`, { method: 'POST', body: fd3 });
  const data5 = await res5.json();
  console.log(`Status: ${res5.status} (Expected 429)`);
  console.log(`Response message: ${data5.message}`);
  if (res5.status !== 429) throw new Error(`Test 5 failed with status ${res5.status}`);
  console.log('✅ TEST 5 PASSED (Fraud threshold alert checked)!\n');

  console.log('🎉 ALL 5 STEPS OF THE DECISION TABLE PASSED WITH 100% ACCURACY!');
}

runTests().catch((e) => {
  console.error('❌ Test suite failed:', e);
  process.exit(1);
});
