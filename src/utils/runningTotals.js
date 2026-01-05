export function calculateRunningTotals(game) {
  const rolls = [];

  for (let char of game) {
    if (char === "X") rolls.push(10);
    else if (char === "/") rolls.push(10 - rolls[rolls.length - 1]);
    else if (char === "-") rolls.push(0);
    else rolls.push(Number(char));
  }

  const totals = [];
  let score = 0;
  let rollIndex = 0;

  for (let frame = 0; frame < 10; frame++) {
    if (rolls[rollIndex] === undefined) break;

    if (rolls[rollIndex] === 10) {
      score += 10 + (rolls[rollIndex + 1] ?? 0) + (rolls[rollIndex + 2] ?? 0);
      rollIndex += 1;
    } else if (rolls[rollIndex] + (rolls[rollIndex + 1] ?? 0) === 10) {
      score += 10 + (rolls[rollIndex + 2] ?? 0);
      rollIndex += 2;
    } else {
      score += (rolls[rollIndex] ?? 0) + (rolls[rollIndex + 1] ?? 0);
      rollIndex += 2;
    }

    totals.push(score);
  }

  return totals;
}
