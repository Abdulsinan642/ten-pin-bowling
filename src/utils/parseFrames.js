export function parseFrames(game) {
  const frames = [];
  let i = 0;

  for (let frame = 1; frame <= 10 && i < game.length; frame++) {
    if (frame < 10) {
      if (game[i] === "X") {
        frames.push([game[i]]);
        i++;
      } else {
        frames.push([game[i], game[i + 1]]);
        i += 2;
      }
    } else {
      frames.push(
        [game[i], game[i + 1], game[i + 2]].filter(Boolean)
      );
    }
  }

  return frames;
}
