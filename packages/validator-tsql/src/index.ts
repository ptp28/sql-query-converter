import { CharStreams, CommonTokenStream } from "antlr4ts";
import { TSqlLexer } from "./grammar/TSqlLexer";
import { TSqlParser } from "./grammar/TSqlParser";
import { ParseTreeListener } from "antlr4ts/tree/ParseTreeListener";
import { ErrorNode } from "antlr4ts/tree/ErrorNode";
import { Recognizer } from "antlr4ts/Recognizer";
import { RecognitionException } from "antlr4ts/RecognitionException";
import { Token } from "antlr4ts/Token";

export interface ValidationError {
    line: number;
    column: number;
    message: string;
}

class ErrorListener implements ParseTreeListener {
    errors: ValidationError[] = [];

    visitErrorNode(node: ErrorNode) {
        const token = node.symbol;
        this.errors.push({
            line: token.line,
            column: token.charPositionInLine,
            message: `Unexpected token: ${token.text}`
        });
    }

    enterEveryRule() { }
    exitEveryRule() { }
    visitTerminal() { }
}

export function validateTSql(sql: string): ValidationError[] {
    const chars = CharStreams.fromString(sql);
    const lexer = new TSqlLexer(chars);
    const tokens = new CommonTokenStream(lexer);
    const parser = new TSqlParser(tokens);

    // Remove default listeners
    parser.removeErrorListeners();
    // Add custom error listener (for syntax errors caught by ANTLR)
    const errors: ValidationError[] = [];
    parser.addErrorListener({
        syntaxError: (
            recognizer: Recognizer<Token, any>,
            offendingSymbol: Token | undefined,
            line: number,
            charPositionInLine: number,
            msg: string,
            e: RecognitionException | undefined
        ) => {
            errors.push({
                line,
                column: charPositionInLine,
                message: msg
            });
        }
    });

    parser.tsql_file(); // Start parsing from root rule

    return errors;
}
