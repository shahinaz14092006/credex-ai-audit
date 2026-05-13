export function calculateSavings(
  plan: string,
  spend: number,
  seats: number
) {
  let recommendation = "Your setup looks good.";

  let savings = 0;

  let optimizedSpend = spend;

  let risk = "Low";

  if (plan === "Team" && seats <= 2) {
    recommendation =
      "You may be overspending on a Team plan for a small team.";

    savings = spend * 0.4;

    optimizedSpend = spend - savings;

    risk = "Medium";
  }

  if (plan === "Enterprise" && seats <= 5) {
    recommendation =
      "Enterprise plans may be unnecessary for your current team size.";

    savings = spend * 0.5;

    optimizedSpend = spend - savings;

    risk = "High";
  }

  if (plan === "Business" && seats <= 3) {
    recommendation =
      "A lower tier plan could likely support your usage.";

    savings = spend * 0.3;

    optimizedSpend = spend - savings;

    risk = "Medium";
  }

  return {
    recommendation,
    savings: Number(savings.toFixed(2)),
    optimizedSpend: Number(
      optimizedSpend.toFixed(2)
    ),
    risk,
  };
}