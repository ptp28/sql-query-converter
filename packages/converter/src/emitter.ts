import {
    ProcedureNode,
    BlockNode,
    StatementNode,
    ExpressionNode,
    DataType,
    ParamNode
} from "@wm/ir";

export class TSqlEmitter {
    emit(ir: ProcedureNode): string {
        const header = `CREATE OR ALTER PROCEDURE [${ir.schema}].[${ir.name}]`;
        const params = ir.params.map((p) => this.emitParam(p)).join(",\n");
        const body = this.emitBlock(ir.body);

        return [
            header,
            params,
            "AS",
            "BEGIN",
            "  SET NOCOUNT ON;",
            body,
            "END;"
        ].filter(Boolean).join("\n");
    }

    private emitParam(param: ParamNode): string {
        const type = this.emitType(param.type);
        const out = param.mode === "OUT" || param.mode === "INOUT" ? " OUTPUT" : "";
        return `@${param.name} ${type}${out}`;
    }

    private emitType(type: DataType): string {
        switch (type) {
            case "int": return "int";
            case "bigint": return "bigint";
            case "decimal": return "decimal(18, 6)";
            case "float": return "float"; // SQL Server float is double precision
            case "nvarchar": return "nvarchar(max)";
            case "varchar": return "varchar(255)";
            case "bit": return "bit";
            case "date": return "date";
            case "datetime2": return "datetime2";
            case "datetimeoffset": return "datetimeoffset";
            case "uniqueidentifier": return "uniqueidentifier";
            case "binary": return "varbinary(max)";
            default: return "nvarchar(max)";
        }
    }

    private emitBlock(block: BlockNode): string {
        return block.statements.map((stmt) => this.emitStatement(stmt)).join("\n");
    }

    private emitStatement(stmt: StatementNode): string {
        switch (stmt.kind) {
            case "Assignment":
                return `  SET @${stmt.target} = ${this.emitExpression(stmt.value)};`;
            case "While":
                return this.emitWhile(stmt);
            case "Loop":
                return this.emitLoop(stmt);
            case "If":
                return this.emitIf(stmt);
            case "Return":
                return `  RETURN ${stmt.value ? this.emitExpression(stmt.value) : ""};`;
            case "Throw":
                return `  THROW ${stmt.code || 50000}, '${stmt.message}', 1;`;
            case "Sql":
                return `  ${stmt.sql}`;
            // TODO: Implement other statement types like CASE, FOR loops (integer range), etc.
            // Currently, unsupported statements fall through to default.
            default:
                // Cast to any to access 'kind' safely if TypeScript's exhaustiveness check
                // thinks we covered all cases defined in the StatementNode union.
                // This serves as a runtime fallback for unsupported nodes.
                const unknownStmt = stmt as any;
                return `  -- Unsupported statement: ${unknownStmt.kind}`;
        }
    }

    private emitIf(stmt: StatementNode & { kind: "If" }): string {
        let sql = `  IF ${this.emitExpression(stmt.condition)} BEGIN\n${this.emitBlock(stmt.thenBlock)}\n  END`;

        for (const elseIf of stmt.elseIfs) {
            sql += `\n  ELSE IF ${this.emitExpression(elseIf.condition)} BEGIN\n${this.emitBlock(elseIf.block)}\n  END`;
        }

        if (stmt.elseBlock) {
            sql += `\n  ELSE BEGIN\n${this.emitBlock(stmt.elseBlock)}\n  END`;
        }

        return sql;
    }

    private emitWhile(stmt: StatementNode & { kind: "While" }): string {
        return `  WHILE ${this.emitExpression(stmt.condition)} BEGIN\n${this.emitBlock(stmt.body)}\n  END`;
    }

    private emitLoop(stmt: StatementNode & { kind: "Loop" }): string {
        // T-SQL doesn't have a simple LOOP, so we use WHILE 1=1
        return `  WHILE 1=1 BEGIN\n${this.emitBlock(stmt.body)}\n  END`;
    }

    private emitExpression(expr: ExpressionNode): string {
        switch (expr.kind) {
            case "Literal":
                if (typeof expr.value === "string") return `'${expr.value}'`;
                if (expr.value === null) return "NULL";
                if (typeof expr.value === "boolean") return expr.value ? "1" : "0";
                return String(expr.value);
            case "Identifier":
                return `@${expr.name}`;
            case "Binary":
                return `${this.emitExpression(expr.left)} ${expr.operator} ${this.emitExpression(expr.right)}`;
            case "Raw":
                // Basic variable replacement for raw expressions (p_name -> @p_name)
                // This is a naive heuristic for v1
                return expr.sql.replace(/\b([a-zA-Z_]\w*)\b/g, (match) => {
                    // Check if it's likely a variable (passed in params? we don't have scope here easily)
                    // For now, assume anything starting with p_ is a param
                    if (match.startsWith("p_")) return "@" + match;
                    return match;
                });
            // TODO: Implement other expression types
            default:
                return "NULL";
        }
    }
}
