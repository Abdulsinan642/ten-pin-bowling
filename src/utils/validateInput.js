export function validateBowlingInput(value) {

   if (/[x]/.test(value)) {
     return "Use only uppercase 'X' for a strike.";
   }
   
  if (!/^[X0-9/-]*$/.test(value)) {
    return "Use only X, /, -, or digits 0–9.";
  }

  let i = 0;
  let frame = 1;

  while (frame <= 10) {
    if (i >= value.length) return true;

    const roll1 = value[i];

    // ---------- FRAMES 1–9 ----------
    if (frame < 10) {
      // Strike
      if (roll1 === "X") {
        i += 1;
        frame += 1;
        continue;
      }

      // First roll must be number or miss
      if (roll1 === "/") {
        return "A spare (/) cannot be the first roll of a frame.";
      }

      const v1 = roll1 === "-" ? 0 : Number(roll1);
      if (v1 > 9) return "Invalid roll value.";

      const roll2 = value[i + 1];
      if (!roll2) return true;

     
      if (roll2 === "/") {
        i += 2;
        frame += 1;
        continue;
      }

      if (roll2 === "X") {
        return "Strike cannot be the second roll of a frame.";
      }

      const v2 = roll2 === "-" ? 0 : Number(roll2);
      if (v1 + v2 > 9) {
        return "Two rolls in a frame cannot exceed 9 unless it's a spare (/).";
      }

      if (v1 + v2 === 9) {
        i += 2;
        frame += 1;
        continue;
      }

      if (v1 + v2 === 10) {
        return "Use '/' for a spare (e.g., 5/).";
      }

      i += 2;
      frame += 1;
      continue;
    }
const r1 = value[i];
const r2 = value[i + 1];
const r3 = value[i + 2];

if (r1 === "/") {
  return "A spare (/) cannot be the first roll of the 10th frame.";
}

if (!r2) return true;

if (r1 === "X") {

  if (r2 === "/") {
    return "Spare cannot directly follow a strike.";
  }
if (r3 === "/" && r2 === "X") {
  return "A spare cannot follow a strike in the 10th frame.";
}
  // Waiting for 3rd roll
  if (!r3) return true;

  // Third roll rules after strike
  if (r2 !== "X" && r3 === "/") {
    const v2 = r2 === "-" ? 0 : Number(r2);
    if (v2 >= 10) {
      return "Invalid spare in bonus roll.";
    }
  }

  return true;
}

// ---------- NUMBER OR MISS ON FIRST ROLL ----------
const v1 = r1 === "-" ? 0 : Number(r1);
if (v1 > 9) return "Invalid roll value.";

// ---------- SPARE ON SECOND ROLL ----------
if (r2 === "/") {
  // Bonus roll exists
  if (!r3) return true;

  // ❌ After spare, bonus roll CANNOT be X or /
  if (r3 === "X" || r3 === "/") {
    return "Bonus roll after a spare must be a number or miss (-).";
  }

  return true;
}

// ---------- STRIKE ON SECOND ROLL (INVALID) ----------
if (r2 === "X") {
  return "Strike cannot be the second roll of the 10th frame.";
}

const v2 = r2 === "-" ? 0 : Number(r2);
if (v2 > 9) return "Invalid roll value.";

// ❌ Force spare if sum is 10
if (v1 + v2 === 10) {
  return "Use '/' for a spare (e.g., 6/).";
}

// ❌ No third roll for open frame
if (v1 + v2 < 10 && r3) {
  return "No third roll allowed without a strike or spare in the 10th frame.";
}

return true;


  }

  return true;
}
