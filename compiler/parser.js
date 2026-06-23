export function parser(tokens) {
  let pos = 0;
  const ast = [];

  function consume(expected) {
    if (tokens[pos]?.type === expected) return tokens[pos++];
    throw new Error(`Syntax Error: Expected ${expected}`);
  }

  function parseStatement() {
    const token = tokens[pos];

    if (token.type === "MOVE") {
      pos++;
      const dirToken = tokens[pos++];
      if (dirToken.type !== "DIRECTION") throw new Error("Syntax Error: Expected direction");
      const dir = dirToken.value;

      const stepsToken = tokens[pos++];
      if (stepsToken.type !== "NUMBER") throw new Error("Syntax Error: Expected number");
      const steps = stepsToken.value;

      consume("SEMICOLON");
      return { type: "MOVE", dir, steps };
    }

    if (token.type === "TURN") {
      pos++;
      const dirToken = tokens[pos++];
      if (dirToken.type !== "DIRECTION") throw new Error("Syntax Error: Expected direction");
      const dir = dirToken.value;

      consume("SEMICOLON");
      return { type: "TURN", dir };
    }

    if (token.type === "ATTACK") {
      pos++;
      const targetToken = tokens[pos++];
      if (targetToken.type !== "IDENTIFIER") throw new Error("Syntax Error: Expected enemy identifier");
      const target = targetToken.value;

      consume("SEMICOLON");
      return { type: "ATTACK", target };
    }

    throw new Error(`Syntax Error: Unexpected token ${token.type}`);
  }

  while (pos < tokens.length) {
    ast.push(parseStatement());
  }

  return ast;
}
