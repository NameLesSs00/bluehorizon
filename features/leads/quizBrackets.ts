import { ProjectItem } from "@/models/project";

export interface PricedProject {
  project: ProjectItem;
  price: number;
}

export interface BudgetBracket {
  id: string;
  label: string;
  count: number;
  matches: PricedProject[];
}

export function getProjectMinPrice(
  project: ProjectItem,
  currency: string
): number {
  const matched =
    project.prices?.find(
      (p) => p.currency?.toUpperCase() === currency.toUpperCase()
    ) || project.prices?.[0];
  return Number(matched?.minimumPrice || 0);
}

export function formatQuizMoney(amount: number, currency: string): string {
  const code = currency.toUpperCase();
  const sym =
    code === "USD"
      ? "$"
      : code === "EUR"
        ? "€"
        : code === "GBP"
          ? "£"
          : `${code} `;
  return `${sym}${Math.round(amount).toLocaleString("en-US")}`;
}

export function buildBudgetBrackets(
  projects: ProjectItem[],
  currency: string
): BudgetBracket[] {
  const priced: PricedProject[] = projects
    .map((p) => ({ project: p, price: getProjectMinPrice(p, currency) }))
    .filter((x) => x.price > 0)
    .sort((a, b) => a.price - b.price);

  if (priced.length === 0) {
    return [
      { id: "b1", label: "Under $75,000", count: 0, matches: [] },
      { id: "b2", label: "$75,000 - $150,000", count: 0, matches: [] },
      { id: "b3", label: "$150,000 - $250,000", count: 0, matches: [] },
      { id: "b4", label: "$250,000+", count: 0, matches: [] },
    ];
  }

  const minP = priced[0].price;
  const maxP = priced[priced.length - 1].price;
  const span = Math.max(maxP - minP, 10000);
  const q1 = Math.round((minP + span * 0.25) / 1000) * 1000;
  const q2 = Math.round((minP + span * 0.55) / 1000) * 1000;
  const q3 = Math.round((minP + span * 0.8) / 1000) * 1000;

  const b1 = priced.filter((x) => x.price <= q1);
  const b2 = priced.filter((x) => x.price > q1 && x.price <= q2);
  const b3 = priced.filter((x) => x.price > q2 && x.price <= q3);
  const b4 = priced.filter((x) => x.price > q3);

  return [
    {
      id: "b1",
      label: `${formatQuizMoney(minP, currency)} - ${formatQuizMoney(q1, currency)}`,
      count: b1.length,
      matches: b1,
    },
    {
      id: "b2",
      label: `${formatQuizMoney(q1, currency)} - ${formatQuizMoney(q2, currency)}`,
      count: b2.length,
      matches: b2,
    },
    {
      id: "b3",
      label: `${formatQuizMoney(q2, currency)} - ${formatQuizMoney(q3, currency)}`,
      count: b3.length,
      matches: b3,
    },
    {
      id: "b4",
      label: `${formatQuizMoney(q3, currency)}+`,
      count: b4.length,
      matches: b4,
    },
  ];
}
