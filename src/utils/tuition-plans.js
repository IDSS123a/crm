// TUITION PLANS - STRICT COMPLIANCE WITH RULEBOOK.md v2.0
function getTuitionPlans(country) {
  // FIX-02: TUITION PLAN FALLBACK BUG - Enhanced country validation
  // RULEBOOK v2.0: Domestic = tačno i samo: "Bosnia and Herzegovina"
  const isDomestic = country === 'Bosnia and Herzegovina';
  
  // RULEBOOK.md: Pricing Structure 2025/26 - EXACT VALUES
  const plans = [
    // I–IV Grades (RULEBOOK.md compliant)
    { id: 'grades1to4_first', name: `I–IV Grades – First Child – ${isDomestic ? 'Domestic' : 'Foreign'} (${isDomestic ? '9,700' : '11,970'} KM)`, value: isDomestic ? 9700 : 11970 },
    { id: 'grades1to4_second', name: `I–IV Grades – Second Child – ${isDomestic ? 'Domestic' : 'Foreign'} (${isDomestic ? '8,730' : '10,773'} KM)`, value: isDomestic ? 8730 : 10773 },
    { id: 'grades1to4_third', name: `I–IV Grades – Third Child – ${isDomestic ? 'Domestic' : 'Foreign'} (${isDomestic ? '8,245' : '10,175'} KM)`, value: isDomestic ? 8245 : 10175 },
    
    // V–IX Grades (RULEBOOK.md compliant)
    { id: 'grades5to9_first', name: `V–IX Grades – First Child – ${isDomestic ? 'Domestic' : 'Foreign'} (${isDomestic ? '11,030' : '13,700'} KM)`, value: isDomestic ? 11030 : 13700 },
    { id: 'grades5to9_second', name: `V–IX Grades – Second Child – ${isDomestic ? 'Domestic' : 'Foreign'} (${isDomestic ? '9,927' : '12,330'} KM)`, value: isDomestic ? 9927 : 12330 },
    { id: 'grades5to9_third', name: `V–IX Grades – Third Child – ${isDomestic ? 'Domestic' : 'Foreign'} (${isDomestic ? '9,376' : '11,645'} KM)`, value: isDomestic ? 9376 : 11645 }
  ];
  
  return plans;
}

// FIX-02: Validate if tuitionPlan is compatible with current country
function validateTuitionPlanForCountry(tuitionPlanId, country) {
  if (!tuitionPlanId || !country) return false;
  
  const isDomestic = country === 'Bosnia and Herzegovina';
  const plans = getTuitionPlans(country);
  
  // Check if the tuitionPlanId exists in current country's plans
  return plans.some(plan => plan.id === tuitionPlanId);
}

// FIX-02: Get fallback tuition plan for country (first available)
function getFallbackTuitionPlan(country) {
  const plans = getTuitionPlans(country);
  return plans.length > 0 ? plans[0].id : null;
}

window.getTuitionPlans = getTuitionPlans;
window.validateTuitionPlanForCountry = validateTuitionPlanForCountry;
window.getFallbackTuitionPlan = getFallbackTuitionPlan;