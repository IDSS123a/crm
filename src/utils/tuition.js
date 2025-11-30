// Tuition calculation utility
const TUITION_RATES = {
  domestic: {
    enrollment: 1000,
    deposit: 1500,
    extendedStay: 2000,
    grades1to4: 9700,
    grades5to9: 11030
  },
  foreign: {
    enrollment: 1500,
    deposit: 1500,
    extendedStay: 2000,
    grades1to4: 11970,
    grades5to9: 13700
  }
};

const DISCOUNTS = {
  secondChild: 0.10,
  thirdChild: 0.15
};

function calculateTuition(country, gradeLevel, childNumber = 1, includeExtendedStay = false) {
  const isDomestic = country === 'Bosnia and Herzegovina' || country === 'Bosna i Hercegovina';
  const rates = isDomestic ? TUITION_RATES.domestic : TUITION_RATES.foreign;
  
  let baseTuition = gradeLevel <= 4 ? rates.grades1to4 : rates.grades5to9;
  
  // Apply discounts
  if (childNumber === 2) {
    baseTuition = baseTuition * (1 - DISCOUNTS.secondChild);
  } else if (childNumber >= 3) {
    baseTuition = baseTuition * (1 - DISCOUNTS.thirdChild);
  }
  
  let total = rates.enrollment + baseTuition;
  
  if (includeExtendedStay) {
    total += rates.extendedStay;
  }
  
  return {
    enrollment: rates.enrollment,
    deposit: rates.deposit,
    extendedStay: includeExtendedStay ? rates.extendedStay : 0,
    tuition: Math.round(baseTuition),
    total: Math.round(total),
    isDomestic
  };
}

function getTuitionPlans(country) {
  const isDomestic = country === 'Bosnia and Herzegovina' || country === 'Bosna i Hercegovina';
  const rates = isDomestic ? TUITION_RATES.domestic : TUITION_RATES.foreign;
  
  return [
    {
      id: 'grades1to4_first',
      name: `Grades 1-4 (First Child) - ${rates.grades1to4} KM`,
      value: rates.enrollment + rates.grades1to4
    },
    {
      id: 'grades1to4_second',
      name: `Grades 1-4 (Second Child, 10% discount) - ${Math.round(rates.grades1to4 * 0.9)} KM`,
      value: rates.enrollment + Math.round(rates.grades1to4 * 0.9)
    },
    {
      id: 'grades1to4_third',
      name: `Grades 1-4 (Third Child, 15% discount) - ${Math.round(rates.grades1to4 * 0.85)} KM`,
      value: rates.enrollment + Math.round(rates.grades1to4 * 0.85)
    },
    {
      id: 'grades5to9_first',
      name: `Grades 5-9 (First Child) - ${rates.grades5to9} KM`,
      value: rates.enrollment + rates.grades5to9
    },
    {
      id: 'grades5to9_second',
      name: `Grades 5-9 (Second Child, 10% discount) - ${Math.round(rates.grades5to9 * 0.9)} KM`,
      value: rates.enrollment + Math.round(rates.grades5to9 * 0.9)
    },
    {
      id: 'grades5to9_third',
      name: `Grades 5-9 (Third Child, 15% discount) - ${Math.round(rates.grades5to9 * 0.85)} KM`,
      value: rates.enrollment + Math.round(rates.grades5to9 * 0.85)
    }
  ];
}

// Export globally
window.calculateTuition = calculateTuition;
window.getTuitionPlans = getTuitionPlans;
window.TUITION_RATES = TUITION_RATES;