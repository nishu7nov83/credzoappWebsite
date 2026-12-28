// The worked example on the home page. The rupee amount is the fall in available limit between the two SMS,
// which is exactly how Credzo finds it; scripts/home.test.mjs checks the figures still add up.
export const FOREX_EXAMPLE = {
  before: { merchant: 'BIGBASKET', amount: 640, availableLimit: 192000, time: '10:42' },
  foreign: { merchant: 'OPENAI', amount: 'USD 48.00', availableLimit: 187929, time: '11:05' },
  billedInr: 4071,
};

export const formatInr = (n) =>
  n.toLocaleString('en-IN', { minimumFractionDigits: 2, maximumFractionDigits: 2 });
