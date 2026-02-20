"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.validateTSql = validateTSql;
const antlr4ts_1 = require("antlr4ts");
const TSqlLexer_1 = require("./grammar/TSqlLexer");
const TSqlParser_1 = require("./grammar/TSqlParser");
class ErrorListener {
    errors = [];
    visitErrorNode(node) {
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
function validateTSql(sql) {
    const chars = antlr4ts_1.CharStreams.fromString(sql);
    const lexer = new TSqlLexer_1.TSqlLexer(chars);
    const tokens = new antlr4ts_1.CommonTokenStream(lexer);
    const parser = new TSqlParser_1.TSqlParser(tokens);
    // Remove default listeners
    parser.removeErrorListeners();
    // Add custom error listener (for syntax errors caught by ANTLR)
    const errors = [];
    parser.addErrorListener({
        syntaxError: (recognizer, offendingSymbol, line, charPositionInLine, msg, e) => {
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
