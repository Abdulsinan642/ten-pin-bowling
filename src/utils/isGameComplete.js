export function isGameComplete(game) {
  let frame = 1;
  let i = 0;

  while (frame <= 10 && i < game.length) {
    if (frame < 10) {
      if (game[i] === "X") i += 1;
      else i += 2;
    } else {
      if (game[i] === "X") return game.length >= i + 3;
      if (game[i + 1] === "/") return game.length >= i + 3;
      return game.length >= i + 2;
    }
    frame++;
  }

  return false;
}
