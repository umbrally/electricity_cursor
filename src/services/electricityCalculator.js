const { PRICES } = require('../constants/prices');

const roundToSingleDecimal = (value) => Number(value.toFixed(1));

const calculateTierCharge = (startRead, endRead) => {
  let total = 0;
  let previousMax = 0;

  for (const tier of PRICES) {
    const tierUpperBound = tier.max;
    const overlapStart = Math.max(startRead, previousMax);
    const overlapEnd = Math.min(endRead, tierUpperBound);

    if (overlapEnd > overlapStart) {
      total += (overlapEnd - overlapStart) * tier.price;
    }

    if (endRead <= tierUpperBound) {
      break;
    }

    previousMax = tierUpperBound;
  }

  return total;
};

const calculateElectricityCharge = (startRead, endRead) => {
  if (typeof startRead !== 'number' || typeof endRead !== 'number') {
    throw new TypeError('Readings must be numbers');
  }

  const usage = endRead - startRead;

  if (usage <= 0) {
    throw new RangeError('endRead must be greater than startRead');
  }

  const totalCharge = calculateTierCharge(startRead, endRead);

  return {
    startRead: roundToSingleDecimal(startRead),
    endRead: roundToSingleDecimal(endRead),
    usage: roundToSingleDecimal(usage),
    price: roundToSingleDecimal(totalCharge)
  };
};

module.exports = {
  calculateElectricityCharge,
  roundToSingleDecimal
};

