/**
 * The four steps of a mission and their public prices, as on the Services page. Shown on the home page
 * and the sector pages: prices up front reassure more than a speech. The Audit Stack is a standalone
 * written review, not a step, and is mentioned apart from this list.
 */
export interface MethodStep {
  name: string;
  price: string;
  line: string;
}

export const methodSteps: MethodStep[] = [
  { name: 'Pré-audit', price: 'Gratuit', line: '30 minutes en visio pour repérer 3 points de friction dans vos outils.' },
  { name: 'Diagnostic opérationnel', price: '2 500 €', line: '2 à 3 semaines. Un plan chiffré, avec le gain attendu.' },
  { name: 'Mise en œuvre', price: 'À partir de 5 500 €', line: '4 à 10 semaines pour installer le système et former votre équipe.' },
  { name: 'Gardien du système', price: '400 à 1 500 €/mois', line: "On surveille le système et on l'adapte quand votre boîte change." },
];

/** Entry price of each step, in euros, and the lowest monthly fee of the Gardien. */
const ENTRY = { diagnostic: 2500, build: 5500, guardianPerMonth: 400 };

/** « 12 800 € », with plain non-breaking spaces whatever the runtime, so an amount never splits over two lines. */
const euros = (amount: number) => `${amount.toLocaleString('fr-FR')} €`.replace(/\s/g, '\u00a0');

const setUp = ENTRY.diagnostic + ENTRY.build;
const guardianPerYear = 12 * ENTRY.guardianPerMonth;

/**
 * What a company of about ten people pays over two years at the entry prices. The Services page and llms.txt
 * both read it, so the totals are worked out once and always agree. `setUp` is also the total without the Gardien.
 */
export const priceExample = {
  diagnostic: euros(ENTRY.diagnostic),
  build: euros(ENTRY.build),
  guardianPerMonth: euros(ENTRY.guardianPerMonth),
  guardianPerYear: euros(guardianPerYear),
  setUp: euros(setUp),
  firstYear: euros(setUp + guardianPerYear),
  twoYears: euros(setUp + 2 * guardianPerYear),
};
