const processPaymentSimulation = ({ amount, paymentType, simulateFailure }) => {
  if (amount <= 0) {
    return { success: false, status: 'failed', reason: 'Invalid amount' };
  }

  if (simulateFailure) {
    return { success: false, status: 'failed', reason: 'Simulated gateway failure' };
  }

  const transactionId = `TXN-${Date.now()}-${Math.floor(Math.random() * 10000)}`;
  return {
    success: true,
    status: paymentType === 'advance' ? 'partially_paid' : 'paid',
    reason: null,
    transactionId
  };
};

module.exports = { processPaymentSimulation };
