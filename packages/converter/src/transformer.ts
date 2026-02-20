import { ProcedureNode, ParamNode, BlockNode, DataType } from "@wm/ir";
import { parseSql, init as initParser, deparseSql } from "@wm/ast-postgres";
import { PlPgSqlParser } from "@wm/ast-plpgsql";

export class Transformer {
    private parser: PlPgSqlParser;

    constructor() {
        this.parser = new PlPgSqlParser();
    }

    async transform(sql: string): Promise<ProcedureNode> {
        await initParser();
        const result = parseSql(sql);

        if (result.error) {
            throw result.error;
        }

        // Assume first statement is CreateFunctionStmt (Postgres often parses PROCEDURE as FunctionStmt with is_procedure=true)
        const stmt = result.ast?.stmts?.[0]?.stmt?.CreateFunctionStmt;
        if (!stmt) {
            throw new Error("Expected CREATE PROCEDURE statement");
        }

        const name = stmt.funcname[stmt.funcname.length - 1].String.str;
        const schema = stmt.funcname.length > 1 ? stmt.funcname[0].String.str : "public";

        const params = (stmt.parameters || []).map((p: any) => this.transformParam(p.FunctionParameter));

        // Extract body from options
        const asOption = stmt.options.find((o: any) => o.DefElem.defname === "as");
        if (!asOption) {
            throw new Error("Procedure body not found");
        }

        // Body is in DefElem.arg.List.items[0].String.str, or directly if it's a string literal?
        // Based on debug output: arg: { List: { items: [ { String: { str: "..." } } ] } }
        let bodyStr = "";
        if (asOption.DefElem.arg.List) {
            bodyStr = asOption.DefElem.arg.List.items[0].String.str;
        } else {
            // Fallback or other structure
            console.warn("Unexpected body structure", JSON.stringify(asOption));
        }

        const bodyBlock = this.parser.parse(bodyStr);

        // Refine body block to fix variable references in SQL
        this.refineBlock(bodyBlock, params);

        return {
            kind: "Procedure",
            name,
            schema,
            params,
            body: bodyBlock
        };
    }

    private refineBlock(block: BlockNode, params: ParamNode[]) {
        for (const stmt of block.statements) {
            if (stmt.kind === "Sql") {
                // Parse the SQL
                const result = parseSql(stmt.sql);
                if (result.ast) {
                    // Walk AST and replace params
                    this.replaceParamsInAst(result.ast, params);
                    try {
                        let deparsed = deparseSql(result.ast);
                        // Fix quoted variables
                        deparsed = deparsed.replace(/"@(\w+)"/g, "@$1");
                        stmt.sql = deparsed;
                    } catch (e) {
                        console.warn("Failed to deparse", e);
                    }
                }
            } else if (stmt.kind === "If") {
                this.refineBlock(stmt.thenBlock, params);
                if (stmt.elseBlock) this.refineBlock(stmt.elseBlock, params);
                stmt.elseIfs.forEach(e => this.refineBlock(e.block, params));
            } else if (stmt.kind === "While") {
                this.refineBlock(stmt.body, params);
            } else if (stmt.kind === "Loop") {
                this.refineBlock(stmt.body, params);
            }
        }
    }

    private replaceParamsInAst(ast: any, params: ParamNode[]) {
        // proper AST traversal is complex. For now, we do a simple recursive walk on objects
        if (!ast) return;
        if (typeof ast !== "object") return;

        if (Array.isArray(ast)) {
            ast.forEach(c => this.replaceParamsInAst(c, params));
            return;
        }

        // Check for ColumnRef (identifiers in queries)
        // Structure: ColumnRef: { fields: [ { String: { str: "p_id" } } ], location: ... }
        if (ast.ColumnRef) {
            const fields = ast.ColumnRef.fields;
            if (fields && fields.length === 1 && fields[0].String) {
                const name = fields[0].String.str;
                if (params.some(p => p.name === name)) {
                    // It's a param! Rename to @name
                    // BUT, T-SQL uses @ for variables.
                    // libpg-query might not handle @ in identifiers gracefully during deparse if it thinks it's Postgres.
                    // Postgres doesn't use @ for vars.
                    // If we change it to "@p_id", deparser might quote it: "@p_id" which is invalid T-SQL var.
                    // Or it might be fine.
                    // Alternative: Replace with a placeholder and do string replace later?
                    // Or just assume/hope deparser handles it.
                    // Let's try changing the string.
                    fields[0].String.str = "@" + name;
                }
            }
        }

        for (const key in ast) {
            this.replaceParamsInAst(ast[key], params);
        }
    }

    private transformParam(p: any): ParamNode {
        const name = p.name;
        const mode = p.mode === "FUNC_PARAM_INOUT" ? "INOUT" : p.mode === "FUNC_PARAM_OUT" ? "OUT" : "IN";
        const pgType = p.argType.names[p.argType.names.length - 1].String.str;

        return {
            kind: "Param",
            name,
            mode,
            type: this.mapType(pgType)
        };
    }

    private mapType(pgType: string): DataType {
        // Simplified mapping
        switch (pgType.toLowerCase()) {
            case "int":
            case "int4":
            case "integer": return "int";
            case "text":
            case "varchar": return "nvarchar";
            case "bool":
            case "boolean": return "bit";
            default: return "nvarchar"; // Default fallback
        }
    }
}
