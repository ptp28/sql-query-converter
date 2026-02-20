import { convertPgProcedureToSqlServer } from "../src/index.js";
import * as validator from "@wm/validator-tsql";
const validateTSql = (validator as any).validateTSql || (validator as any).default?.validateTSql;
import assert from "assert";

// Simple test runner since we don't have a full test harness yet
async function runTests() {
    console.log("Running Golden Tests...");
    let passed = 0;
    let failed = 0;

    const testCases = [
        {
            name: "Simple Update",
            input: `
CREATE PROCEDURE update_user(p_id int, p_name text)
LANGUAGE plpgsql
AS $$
BEGIN
  UPDATE users SET name = p_name WHERE id = p_id;
END;
$$;
            `,
            expectedContains: [
                "CREATE OR ALTER PROCEDURE [public].[update_user]",
                "@p_id int",
                "@p_name nvarchar(max)",
                "UPDATE users SET name = @p_name WHERE id = @p_id"
            ]
        },
        {
            name: "IF Statement",
            input: `
CREATE PROCEDURE check_value(p_val int)
LANGUAGE plpgsql
AS $$
BEGIN
  IF p_val > 10 THEN
    UPDATE stats SET high = high + 1;
  ELSE
    UPDATE stats SET low = low + 1;
  END IF;
END;
$$;
            `,
            expectedContains: [
                "IF @p_val > 10 BEGIN",
                "UPDATE stats SET high = high + 1",
                "ELSE BEGIN",
                "UPDATE stats SET low = low + 1"
            ]
        },
        {
            name: "WHILE Loop",
            input: `
CREATE PROCEDURE loop_test(p_count int)
LANGUAGE plpgsql
AS $$
BEGIN
  WHILE p_count > 0 LOOP
    UPDATE counter SET val = val + 1;
    p_count := p_count - 1;
  END LOOP;
END;
$$;
             `,
            expectedContains: [
                "WHILE @p_count > 0 BEGIN",
                "UPDATE counter SET val = val + 1",
                "SET @p_count = @p_count - 1"
            ]
        }
    ];

    for (const test of testCases) {
        console.log(`\nTest: ${test.name}`);
        try {
            const result = await convertPgProcedureToSqlServer(test.input);
            if (!result.supported) {
                throw new Error("Conversion not supported: " + JSON.stringify(result.diagnostics));
            }

            // 1. Check expected content
            for (const expected of test.expectedContains) {
                if (!result.targetSql.includes(expected)) {
                    throw new Error(`Expected output to contain: "${expected}"\nActual:\n${result.targetSql}`);
                }
            }

            // 2. Validate T-SQL
            const errors = validateTSql(result.targetSql);
            if (errors.length > 0) {
                // Filter out some known issues if necessary (e.g. strictness of grammar)
                // For now, fail on any error
                console.warn("Validation Errors:", errors);
                throw new Error(`Generated SQL is invalid: ${errors.map(e => e.message).join(", ")}`);
            }

            console.log("✅ Passed");
            passed++;
        } catch (e: any) {
            console.error("❌ Failed:", e.message);
            failed++;
        }
    }

    console.log(`\nSummary: ${passed} passed, ${failed} failed.`);
    if (failed > 0) process.exit(1);
}

runTests();
