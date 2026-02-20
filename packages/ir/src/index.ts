export type DataType =
    | "int"
    | "bigint"
    | "decimal"
    | "float"
    | "nvarchar"
    | "varchar"
    | "bit"
    | "date"
    | "datetime2"
    | "datetimeoffset"
    | "uniqueidentifier"
    | "binary";

export interface ParamNode {
    kind: "Param";
    name: string;
    type: DataType;
    mode: "IN" | "OUT" | "INOUT";
}

export interface BlockNode {
    kind: "Block";
    statements: StatementNode[];
}

export type StatementNode =
    | IfStatement
    | AssignmentStatement
    | SqlStatement
    | LoopStatement
    | WhileStatement
    | ReturnStatement
    | ThrowStatement;

export interface IfStatement {
    kind: "If";
    condition: ExpressionNode;
    thenBlock: BlockNode;
    elseIfs: { condition: ExpressionNode; block: BlockNode }[];
    elseBlock?: BlockNode;
}

export interface AssignmentStatement {
    kind: "Assignment";
    target: string;
    value: ExpressionNode;
}

export interface SqlStatement {
    kind: "Sql";
    sql: string; // For v1, we might just preserve supported SQL or parse fully
    type: "SELECT" | "INSERT" | "UPDATE" | "DELETE";
}

export interface LoopStatement {
    kind: "Loop";
    body: BlockNode;
    label?: string;
}

export interface WhileStatement {
    kind: "While";
    condition: ExpressionNode;
    body: BlockNode;
    label?: string;
}

export interface ReturnStatement {
    kind: "Return";
    value?: ExpressionNode;
}

export interface ThrowStatement {
    kind: "Throw";
    message: string;
    code?: number | string;
}

export type ExpressionNode =
    | LiteralExpression
    | IdentifierExpression
    | BinaryExpression
    | UnaryExpression
    | LiteralExpression
    | IdentifierExpression
    | BinaryExpression
    | UnaryExpression
    | CallExpression
    | RawExpression;

export interface RawExpression {
    kind: "Raw";
    sql: string;
}

export interface LiteralExpression {
    kind: "Literal";
    value: string | number | boolean | null;
    type: DataType;
}

export interface IdentifierExpression {
    kind: "Identifier";
    name: string;
}

export interface BinaryExpression {
    kind: "Binary";
    left: ExpressionNode;
    operator: string;
    right: ExpressionNode;
}

export interface UnaryExpression {
    kind: "Unary";
    operator: string;
    operand: ExpressionNode;
}

export interface CallExpression {
    kind: "Call";
    functionName: string;
    args: ExpressionNode[];
}

export interface ProcedureNode {
    kind: "Procedure";
    name: string;
    schema: string;
    params: ParamNode[];
    body: BlockNode;
}
