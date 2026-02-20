import { parseSql, init } from "./src/index.js";

// Initialize the parser
await init();

const sql = `UPDATE users SET name = p_name WHERE id = p_id;`;
import { deparseSync } from "pgsql-parser";
const result = parseSql(sql);
if (result.ast) {
  // Manually modify AST to test deparsing with @
  const stmts = result.ast.stmts;
  // Drill down to p_name
  stmts[0].stmt.UpdateStmt.targetList[0].ResTarget.val.ColumnRef.fields[0].String.str = "@p_name";

  const back = deparseSync(result.ast);
  console.log("Deparsed:", back);
}

if (result.error) {
  console.error("Error:", result.error);
  // Log specific properties if it's not a standard Error
  console.error("Error Message:", result.error.message);
  console.error("Error String:", String(result.error));
} else {
  console.log("Result:", JSON.stringify(result, null, 2));
}
