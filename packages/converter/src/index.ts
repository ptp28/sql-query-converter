import { Transformer } from "./transformer.js";
import { TSqlEmitter } from "./emitter.js";
import * as validator from "@wm/validator-tsql";

export type DiagnosticSeverity = "error" | "warning" | "info";

export interface ConversionDiagnostic {
  severity: DiagnosticSeverity;
  code: string;
  message: string;
}

export interface ConversionResult {
  sourceDialect: "postgres";
  targetDialect: "sqlserver";
  supported: boolean;
  diagnostics: ConversionDiagnostic[];
  targetSql: string;
}

export async function convertPgProcedureToSqlServer(source: string): Promise<ConversionResult> {
  const diagnostics: ConversionDiagnostic[] = [];

  try {
    if (!source.trim()) {
      throw new Error("Input is empty");
    }

    const transformer = new Transformer();
    const emitter = new TSqlEmitter();

    const ir = await transformer.transform(source);
    const sql = emitter.emit(ir);

    // 1. Validation Layer (ANTLR)
    // Handle CJS/ESM interop
    const validateFn = (validator as any).validateTSql || (validator as any).default?.validateTSql;
    const validationErrors = validateFn ? validateFn(sql) : [];

    // Fallback if validator fails to load (shouldn't happen with correct build)
    if (!validateFn) {
      console.warn("Warning: T-SQL Validator function not found. Skipping validation.");
    }

    let semanticErrors = false;

    if (validationErrors.length > 0) {
      semanticErrors = true;
      validationErrors.forEach((err) => {
        diagnostics.push({
          severity: "error",
          code: "VALIDATION_ERROR",
          message: `Line ${err.line}:${err.column} - ${err.message}`
        });
      });
    }

    // 2. Check for Unsupported Features (marked by Emitter)
    if (sql.includes("-- Unsupported statement:")) {
      semanticErrors = true;
      diagnostics.push({
        severity: "error",
        code: "UNSUPPORTED_FEATURE",
        message: "Generated SQL contains unsupported syntax. Check output for details."
      });
    }

    diagnostics.push({
      severity: semanticErrors ? "warning" : "info",
      code: "CONVERTED_V1",
      message: semanticErrors
        ? "Procedure converted with errors."
        : "Procedure converted successfully."
    });

    return {
      sourceDialect: "postgres",
      targetDialect: "sqlserver",
      supported: !semanticErrors,
      diagnostics,
      targetSql: sql
    };

  } catch (error: any) {
    // Improve error handling to extract line numbers if possible
    diagnostics.push({
      severity: "error",
      code: "CONVERSION_ERROR",
      message: error.message || String(error)
    });

    if (error.sqlDetails) {
      diagnostics.push({
        severity: "error",
        code: "PARSER_ERROR",
        message: `Line ${error.sqlDetails.lineNumber}: ${error.sqlDetails.message}`
      });
    }

    return {
      sourceDialect: "postgres",
      targetDialect: "sqlserver",
      supported: false,
      diagnostics,
      targetSql: ""
    };
  }
}
