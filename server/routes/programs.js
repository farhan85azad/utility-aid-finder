const express = require('express');
const router = express.Router();
const programsData = require('../data/programs.json');

// US State abbreviation mapping
const STATE_ABBREVIATIONS = {
  'alabama': 'AL', 'alaska': 'AK', 'arizona': 'AZ', 'arkansas': 'AR',
  'california': 'CA', 'colorado': 'CO', 'connecticut': 'CT', 'delaware': 'DE',
  'florida': 'FL', 'georgia': 'GA', 'hawaii': 'HI', 'idaho': 'ID',
  'illinois': 'IL', 'indiana': 'IN', 'iowa': 'IA', 'kansas': 'KS',
  'kentucky': 'KY', 'louisiana': 'LA', 'maine': 'ME', 'maryland': 'MD',
  'massachusetts': 'MA', 'michigan': 'MI', 'minnesota': 'MN', 'mississippi': 'MS',
  'missouri': 'MO', 'montana': 'MT', 'nebraska': 'NE', 'nevada': 'NV',
  'new hampshire': 'NH', 'new jersey': 'NJ', 'new mexico': 'NM', 'new york': 'NY',
  'north carolina': 'NC', 'north dakota': 'ND', 'ohio': 'OH', 'oklahoma': 'OK',
  'oregon': 'OR', 'pennsylvania': 'PA', 'rhode island': 'RI', 'south carolina': 'SC',
  'south dakota': 'SD', 'tennessee': 'TN', 'texas': 'TX', 'utah': 'UT',
  'vermont': 'VT', 'virginia': 'VA', 'washington': 'WA', 'west virginia': 'WV',
  'wisconsin': 'WI', 'wyoming': 'WY', 'district of columbia': 'DC'
};

// ─── 2025 Federal Poverty Level Guidelines ────────────────────
// Source: https://aspe.hhs.gov/poverty-guidelines
const FPL_BASE = {
  1: 15060, 2: 20440, 3: 25820, 4: 31200,
  5: 36580, 6: 41960, 7: 47340, 8: 52720
};
const FPL_ALASKA = {
  1: 18810, 2: 25540, 3: 32270, 4: 39000,
  5: 45730, 6: 52460, 7: 59190, 8: 65920
};
const FPL_HAWAII = {
  1: 17310, 2: 23500, 3: 29690, 4: 35880,
  5: 42070, 6: 48260, 7: 54450, 8: 60640
};

// For each additional person above 8, add this amount
const FPL_PER_EXTRA = 5380;
const FPL_ALASKA_EXTRA = 6730;
const FPL_HAWAII_EXTRA = 6190;

/**
 * Get the FPL threshold for a given household size, state, and FPL percentage
 */
function getFPLThreshold(householdSize, state, fplPercent) {
  const size = Math.min(Math.max(householdSize, 1), 8);
  let base, extra;
  if (state === 'AK') { base = FPL_ALASKA; extra = FPL_ALASKA_EXTRA; }
  else if (state === 'HI') { base = FPL_HAWAII; extra = FPL_HAWAII_EXTRA; }
  else { base = FPL_BASE; extra = FPL_PER_EXTRA; }

  let amount = base[size];
  // Handle household sizes > 8
  if (householdSize > 8) {
    amount += (householdSize - 8) * extra;
  }
  return Math.round(amount * (fplPercent / 100));
}

/**
 * Try to extract FPL percentage from eligibility text
 * Matches: "150% FPL", "200% of FPL", "at or below 150% of the federal poverty"
 */
function parseFPLPercent(text) {
  if (!text) return null;
  const match = text.match(/(\d{2,3})%\s*(?:of\s*(?:the\s*)?)?(?:FPL|federal poverty|poverty)/i);
  if (match) return parseInt(match[1]);
  // "60% state median income" ≈ 150% FPL (rough conversion)
  const smiMatch = text.match(/(\d{2,3})%\s*(?:of\s*)?state median/i);
  if (smiMatch) return Math.round(parseInt(smiMatch[1]) * 2.5);
  return null;
}

/**
 * Check income eligibility for a program
 * Returns { likelyEligible, incomeThreshold } or null if can't determine
 */
function checkEligibility(program, income, householdSize, state) {
  if (!income || !householdSize) return null;

  // 1. Check explicit FPL lookup table (federal programs have these)
  if (program.eligibility?.incomeGuidelinesFPL) {
    const sizeKey = Math.min(householdSize, 8).toString();
    const threshold = program.eligibility.incomeGuidelinesFPL[sizeKey];
    if (threshold) {
      return { likelyEligible: income <= threshold, incomeThreshold: threshold };
    }
  }

  // 2. Try to parse FPL percentage from text (state programs often say "150% FPL")
  const incomeText = program.eligibility?.income || '';
  const fplPercent = parseFPLPercent(incomeText);
  if (fplPercent) {
    const threshold = getFPLThreshold(householdSize, state, fplPercent);
    return { likelyEligible: income <= threshold, incomeThreshold: threshold };
  }

  // 3. If we can't parse anything, return unknown (not null — we mark it)
  return { likelyEligible: null, incomeThreshold: null };
}

/**
 * GET /api/programs/search?state=XX&city=CityName&householdSize=4&income=35000
 */
router.get('/search', (req, res) => {
  try {
    let { state, city, householdSize, income, utilityType } = req.query;

    if (!state) {
      return res.status(400).json({
        error: 'State is required. Provide a 2-letter state code (e.g., TX, NY, CA).'
      });
    }

    // Normalize state input
    state = state.trim().toUpperCase();
    if (state.length > 2) {
      const normalized = state.toLowerCase();
      state = STATE_ABBREVIATIONS[normalized] || state;
    }

    const hSize = householdSize ? parseInt(householdSize) : null;
    const inc = income ? parseFloat(income) : null;

    // Get federal programs with eligibility check
    let federalPrograms = programsData.federal_programs.map(program => {
      const result = { ...program };
      const eligResult = checkEligibility(program, inc, hSize, state);
      if (eligResult) {
        result.likelyEligible = eligResult.likelyEligible;
        result.incomeThreshold = eligResult.incomeThreshold;
      }
      return result;
    });

    if (utilityType) {
      federalPrograms = federalPrograms.filter(p => {
        if (utilityType === 'energy') return ['energy', 'energy_efficiency'].includes(p.type);
        if (utilityType === 'water') return p.type === 'water';
        if (utilityType === 'telecom') return p.type === 'telecom';
        return true;
      });
    }

    // Get state-specific programs with eligibility check
    const stateData = programsData.state_programs[state];
    let statePrograms = [];
    let disconnectionProtection = null;

    if (stateData) {
      disconnectionProtection = stateData.disconnectionProtection;
      statePrograms = (stateData.programs || []).map(program => {
        const result = { ...program };
        const eligResult = checkEligibility(program, inc, hSize, state);
        if (eligResult) {
          result.likelyEligible = eligResult.likelyEligible;
          result.incomeThreshold = eligResult.incomeThreshold;
        }
        return result;
      });

      if (utilityType) {
        statePrograms = statePrograms.filter(p => {
          if (utilityType === 'energy') return ['energy', 'energy_efficiency'].includes(p.type);
          if (utilityType === 'water') return p.type === 'water';
          if (utilityType === 'telecom') return p.type === 'telecom';
          return true;
        });
      }
    }

    const additionalResources = programsData.additional_resources;

    // Count eligible vs total
    const allPrograms = [...federalPrograms, ...statePrograms];
    const eligibleCount = allPrograms.filter(p => p.likelyEligible === true).length;
    const ineligibleCount = allPrograms.filter(p => p.likelyEligible === false).length;

    res.json({
      query: { state, city: city || null, householdSize: hSize, income: inc, utilityType: utilityType || 'all' },
      stateName: stateData?.stateName || state,
      lastUpdated: programsData.lastUpdated,
      disconnectionProtection,
      totalPrograms: federalPrograms.length + statePrograms.length,
      eligibleCount,
      ineligibleCount,
      federalPrograms,
      statePrograms,
      additionalResources
    });
  } catch (error) {
    console.error('Search error:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
});

router.get('/states', (req, res) => {
  const states = Object.entries(programsData.state_programs).map(([code, data]) => ({
    code, name: data.stateName,
    programCount: (data.programs || []).length,
    hasWinterMoratorium: data.disconnectionProtection?.hasWinterMoratorium || false
  }));
  res.json({ states });
});

router.get('/federal', (req, res) => {
  res.json({ programs: programsData.federal_programs });
});

router.get('/resources', (req, res) => {
  res.json({ resources: programsData.additional_resources });
});

module.exports = router;
