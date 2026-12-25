/**
 * Netlify Function: /api/create-checkout
 * Prismal er stengt for nye kunder (des. 2026) — ingen nye betalingsøkter opprettes.
 * Tidligere Stripe-kode ligger i git-historikken.
 */
exports.handler = async () => ({
  statusCode: 410,
  headers: { 'Content-Type': 'application/json' },
  body: JSON.stringify({ feil: 'Prismal er stengt for nye kunder' }),
})
