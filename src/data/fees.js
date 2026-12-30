// Type your fees here in rupees, numbers only, e.g. 500 or 4500.
// null means "not set yet": the site then shows "Ask us" instead of an amount.

// Fee per month for each class, all subjects together
export const classFees = {
  1: 100,
  2: 100,
  3: 200,
  4: 200,
  5: 250,
  6: 250,
  7: 250,
  8: 300,
  9: 400,
  10: 400,
}

// Fee for the full course
export const courseFees = {
  dca: 3000,
  adca: 5000,
  pgdca: 7000,
  tally: 3000,
  'web-development': null,
  python: 3000,
  java: 3000,
  javascript: 2500,
  'data-structures': 3000,
  rdbms: 2000,
  'c-cpp': 1500,
}

const rupees = (n) => `₹${n.toLocaleString('en-IN')}`
export const classFee = (n) => (classFees[n] ? `${rupees(classFees[n])} per month` : '')
export const courseFee = (id) => (courseFees[id] ? `${rupees(courseFees[id])} full course` : '')

const classGroups = { 'class-1-5': [1, 2, 3, 4, 5], 'class-6-8': [6, 7, 8], 'class-9-10': [9, 10] }
export const classesIn = (id) => classGroups[id]

// Short fee text for a course card or page; empty when no fee is set.
export function feeText(id) {
  if (!classGroups[id]) return courseFee(id)
  const set = classGroups[id].map((n) => classFees[n])
  if (!set.every(Boolean)) return ''
  const low = Math.min(...set), high = Math.max(...set)
  return `${low === high ? rupees(low) : `${rupees(low)} to ${rupees(high)}`} per month`
}
