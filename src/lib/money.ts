/**
 * Mehwar Integer Money Utility
 * 
 * Strict enterprise rules:
 * 1. All monetary values from the backend are integer piastres (1 EGP = 100 piastres / qirsh).
 * 2. NEVER use floating-point math for calculations. All arithmetic is integer-based.
 * 3. Formatting converts piastres to EGP for display only, enforcing tabular-nums and Western digits (0-9).
 * 4. Largest Remainder (Hamilton method) guarantees exact apportionment without rounding loss.
 */

export type MinorUnits = number; // Integer piastres

export interface MoneyFormatOptions {
  showCurrency?: boolean;
  currencyPosition?: 'start' | 'end';
  minimumFractionDigits?: number;
  maximumFractionDigits?: number;
}

/**
 * Formats integer piastres to EGP for display.
 * Western digits (0-9) are enforced across both AR and EN locales.
 *
 * @param amountMinor - Amount in integer piastres (e.g. 150000 for 1,500.00 EGP)
 * @param locale - 'ar' or 'en'
 * @param options - Formatting options
 */
export function formatEGP(
  amountMinor: MinorUnits,
  locale: 'ar' | 'en' | string = 'ar',
  options: MoneyFormatOptions = {}
): string {
  if (!Number.isFinite(amountMinor)) {
    return '0.00';
  }

  const {
    showCurrency = true,
    currencyPosition = 'end',
    minimumFractionDigits = 2,
    maximumFractionDigits = 2,
  } = options;

  const isNegative = amountMinor < 0;
  const absMinor = Math.abs(Math.trunc(amountMinor));
  const pounds = Math.floor(absMinor / 100);
  const piastres = absMinor % 100;

  // Format pounds with standard thousands comma grouping using Western digits
  const poundsFormatted = pounds.toLocaleString('en-US');

  // Format fraction according to min/max fraction digits
  const piastresPadded = piastres.toString().padStart(2, '0');
  let fractionPart = piastresPadded;

  if (maximumFractionDigits === 0) {
    fractionPart = '';
  } else if (maximumFractionDigits < 2) {
    fractionPart = fractionPart.slice(0, maximumFractionDigits);
  }

  if (fractionPart.length < minimumFractionDigits) {
    fractionPart = fractionPart.padEnd(minimumFractionDigits, '0');
  }

  const numericString = fractionPart.length > 0 
    ? `${poundsFormatted}.${fractionPart}`
    : poundsFormatted;

  const signedNumeric = isNegative ? `-${numericString}` : numericString;

  if (!showCurrency) {
    return signedNumeric;
  }

  const currencySymbol = locale === 'ar' ? 'ج.م' : 'EGP';

  if (currencyPosition === 'start') {
    return `${currencySymbol} ${signedNumeric}`;
  }

  return `${signedNumeric} ${currencySymbol}`;
}

/**
 * Parses user input (e.g. "1500.50", "1,500", "1500") into exact integer piastres.
 * Avoids IEEE-754 precision issues by using string decomposition instead of multiplying floats.
 */
export function parseEGPToMinor(input: string | number): MinorUnits {
  if (typeof input === 'number') {
    if (!Number.isFinite(input)) return 0;
    // Split on decimal to prevent float multiplication inaccuracies
    const stringVal = input.toString();
    return parseEGPToMinor(stringVal);
  }

  if (!input || typeof input !== 'string') {
    return 0;
  }

  // Clean string: remove thousands commas, currency symbols, whitespace
  const sanitized = input
    .trim()
    .replace(/[,\s]/g, '')
    .replace(/ج\.م|EGP|LE|L\.E\./gi, '');

  if (!sanitized) return 0;

  const isNegative = sanitized.startsWith('-');
  const cleanNumber = isNegative ? sanitized.slice(1) : sanitized;

  const parts = cleanNumber.split('.');
  const poundsPart = parts[0] || '0';
  const piastresPart = (parts[1] || '').padEnd(2, '0').slice(0, 2);

  const parsedPounds = parseInt(poundsPart, 10);
  const parsedPiastres = parseInt(piastresPart, 10);

  if (Number.isNaN(parsedPounds) || Number.isNaN(parsedPiastres)) {
    return 0;
  }

  const totalMinor = parsedPounds * 100 + parsedPiastres;
  return isNegative ? -totalMinor : totalMinor;
}

/**
 * Alias for parseEGPToMinor (1 EGP = 100 piastres / qirsh).
 */
export const parseEGPToPiastres = parseEGPToMinor;

/**
 * Adds integer minor units safely.
 */
export function addMoney(...amounts: MinorUnits[]): MinorUnits {
  return amounts.reduce((total, amount) => total + Math.trunc(amount || 0), 0);
}

/**
 * Subtracts integer minor units safely from a base amount.
 */
export function subtractMoney(base: MinorUnits, ...subtrahends: MinorUnits[]): MinorUnits {
  const sumSubtrahends = subtrahends.reduce((total, amt) => total + Math.trunc(amt || 0), 0);
  return Math.trunc(base || 0) - sumSubtrahends;
}

/**
 * Multiplies minor units by an integer factor or percentage basis points,
 * rounding to the nearest integer piastre (Half-Up rounding).
 */
export function multiplyMoney(amountMinor: MinorUnits, factor: number): MinorUnits {
  return Math.round(Math.trunc(amountMinor || 0) * factor);
}

/**
 * Calculates basis points (1 bp = 0.01% = 0.0001) of an integer minor amount.
 * Example: 250 bps on 100,000 piastres (1,000 EGP) = 2,500 piastres (25 EGP).
 */
export function calculateBasisPoints(amountMinor: MinorUnits, bps: number): MinorUnits {
  return Math.round((Math.trunc(amountMinor || 0) * Math.trunc(bps)) / 10000);
}

/**
 * Largest Remainder Method (Hamilton Method)
 * 
 * Apportions an exact total integer piastre budget among multiple recipients
 * according to given proportional weights/ratios, with a mathematical guarantee
 * that sum(allocated) === totalMinor.
 * 
 * Example:
 * Splitting 1,000,000 piastres (EGP 10,000) with ratios [3, 2, 2]:
 * 1,000,000 * 3/7 = 428,571.4285... -> 428,571
 * 1,000,000 * 2/7 = 285,714.2857... -> 285,714
 * 1,000,000 * 2/7 = 285,714.2857... -> 285,714
 * Sum of floors = 999,999 (shortfall of 1 piastre).
 * Remainder for item 0 is 0.4285, items 1 and 2 are 0.2857.
 * Largest remainder item 0 receives the extra 1 piastre.
 * Final: [428,572, 285,714, 285,714] => exact sum 1,000,000 piastres.
 */
export function allocateLargestRemainder(
  totalMinor: MinorUnits,
  ratios: number[]
): MinorUnits[] {
  const total = Math.trunc(totalMinor);
  if (ratios.length === 0) return [];
  if (ratios.length === 1) return [total];
  if (total === 0) return ratios.map(() => 0);

  const sumRatios = ratios.reduce((acc, r) => acc + Math.max(0, r), 0);
  if (sumRatios === 0) {
    // If all weights are 0, allocate evenly with remainder to first elements
    const baseShare = Math.floor(total / ratios.length);
    let remainder = total - baseShare * ratios.length;
    return ratios.map(() => {
      if (remainder > 0) {
        remainder -= 1;
        return baseShare + 1;
      }
      return baseShare;
    });
  }

  // Calculate base integer shares and fractional remainders
  const allocations: number[] = new Array(ratios.length).fill(0);
  const remainders: Array<{ index: number; remainder: number }> = [];

  let allocatedSum = 0;

  for (let i = 0; i < ratios.length; i++) {
    const ratio = Math.max(0, ratios[i]);
    const exactShare = (total * ratio) / sumRatios;
    const baseShare = Math.floor(exactShare);

    allocations[i] = baseShare;
    allocatedSum += baseShare;

    remainders.push({
      index: i,
      remainder: exactShare - baseShare,
    });
  }

  // Sort remainders descending. Stable sort preserves order on exact ties.
  remainders.sort((a, b) => b.remainder - a.remainder);

  let difference = total - allocatedSum;

  // Distribute remaining piastres 1-by-1 to the highest remainders
  let pointer = 0;
  while (difference > 0 && pointer < remainders.length) {
    allocations[remainders[pointer].index] += 1;
    difference -= 1;
    pointer += 1;
  }

  return allocations;
}
