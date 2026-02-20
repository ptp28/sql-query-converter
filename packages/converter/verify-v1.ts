import { convertPgProcedureToSqlServer } from "./src/index.js";

const sql = `
CREATE OR REPLACE PROCEDURE update_user(p_id int, p_name text)
LANGUAGE plpgsql
AS $$
BEGIN
  UPDATE users SET name = p_name WHERE id = p_id;
END;
$$;
`;

(async () => {
    try {
        const result = await convertPgProcedureToSqlServer(sql);
        console.log("Supported:", result.supported);
        console.log("Diagnostics:", JSON.stringify(result.diagnostics, null, 2));
        console.log("Target SQL:\n", result.targetSql);
    } catch (e) {
        console.error("Conversion failed:", e);
    }
})();
