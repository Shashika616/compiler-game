import { lexer } from "./compiler/lexer.js";
import { parser } from "./compiler/parser.js";
import { semantic } from "./compiler/semantic.js";
import { execute } from "./compiler/executor.js";
import { renderGrid } from "./game/renderer.js";

document.getElementById("runBtn").onclick = () => {
  const code = document.getElementById("code").value;
  const errorBox = document.getElementById("errors");
  errorBox.textContent = "";

  try {
    const tokens = lexer(code);
    const ast = parser(tokens);

    for (const node of ast) {
      semantic([node]); // dynamic semantic check
      execute([node]);  // execute immediately
    }

    renderGrid();
  } catch (e) {
    errorBox.textContent = e.message;
  }
};

renderGrid();
