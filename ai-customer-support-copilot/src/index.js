// AI Customer Support Copilot — core logic
function routeIntent(text) {
  if(/refund|chargeback/i.test(text)) return 'billing'; if(/login|password/i.test(text)) return 'account'; return 'general';
}
module.exports = { routeIntent };
