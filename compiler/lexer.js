const KEYWORDS = ["MOVE", "TURN", "ATTACK"];
const DIRECTIONS = ["NORTH", "SOUTH", "EAST", "WEST"];

export function lexer(input) {
  const tokens = [];
  let i = 0;

  while (i < input.length) {
    const char = input[i];

    if (/\s/.test(char)) { i++; continue; }

    // Numbers
    if (/\d/.test(char)) {
      let num = "";
      while (/\d/.test(input[i])) num += input[i++];
      tokens.push({ type: "NUMBER", value: Number(num) });
      continue;
    }

    // Words (keywords, directions, identifiers)
    if (/[a-zA-Z]/.test(char)) {
      let word = "";
      while (/[a-zA-Z0-9_]/.test(input[i])) word += input[i++];

      const upper = word.toUpperCase();
      if (KEYWORDS.includes(upper)) tokens.push({ type: upper });
      else if (DIRECTIONS.includes(upper)) tokens.push({ type: "DIRECTION", value: upper });
      else tokens.push({ type: "IDENTIFIER", value: word });
      continue;
    }

    // Semicolon
    if (char === ";") { tokens.push({ type: "SEMICOLON" }); i++; continue; }

    throw new Error(`Lexical Error: Invalid character '${char}'`);
  }

  return tokens;
}
