export class PlPgSqlParser {
    tokens = [];
    current = 0;
    parse(body) {
        // Simple tokenization: separate by spaces and special chars, keeping strings intact would be better
        // For v1, let's just split by whitespace and refine later or use a better tokenizer
        // This is a placeholder for a real tokenizer
        this.tokens = this.tokenize(body);
        this.current = 0;
        return this.parseBlock();
    }
    tokenize(body) {
        // Basic tokenizer that preserves quoted strings and special chars
        // This is a very simplified version
        return body
            .replace(/;/g, " ; ")
            .replace(/\{/g, " { ") // simple chars
            .replace(/\}/g, " } ")
            .split(/\s+/)
            .filter((t) => t.length > 0);
    }
    parseBlock() {
        const statements = [];
        // Expect BEGIN
        if (this.match("BEGIN")) {
            while (!this.check("END") && !this.isAtEnd()) {
                statements.push(this.parseStatement());
            }
            this.consume("END");
            this.match(";"); // Optional match for END;
        }
        else {
            // If no BEGIN, maybe it's just a list of statements (but typically body has BEGIN)
            // Or maybe this method is called recursively for blocks
            while (!this.check("END") && !this.check("ELSE") && !this.check("ELSIF") && !this.isAtEnd()) {
                statements.push(this.parseStatement());
            }
        }
        return {
            kind: "Block",
            statements
        };
    }
    parseStatement() {
        if (this.match("IF"))
            return this.parseIf();
        if (this.match("WHILE"))
            return this.parseWhile();
        if (this.match("LOOP"))
            return this.parseLoop();
        if (this.match("RETURN"))
            return this.parseReturn();
        if (this.match("RAISE"))
            return this.parseRaise();
        // Assignment or SQL
        // Look ahead or check common SQL starts
        if (this.checkSqlStart()) {
            return this.parseSqlStatement();
        }
        // Default to assignment if we see :=, or unknown
        return this.parseAssignmentOrUnknown();
    }
    parseIf() {
        // IF condition THEN ...
        // Simplified parsing
        const condition = this.parseExpression(); // consume until THEN
        this.consume("THEN");
        const thenBlock = this.parseBlock();
        const elseIfs = [];
        let elseBlock;
        while (this.match("ELSIF")) {
            const cond = this.parseExpression();
            this.consume("THEN");
            elseIfs.push({ condition: cond, block: this.parseBlock() });
        }
        if (this.match("ELSE")) {
            elseBlock = this.parseBlock();
        }
        this.consume("END");
        this.match("IF");
        this.match(";");
        return {
            kind: "If",
            condition,
            thenBlock,
            elseIfs,
            elseBlock
        };
    }
    parseWhile() {
        const condition = this.parseExpression(); // consume until LOOP
        this.consume("LOOP");
        const body = this.parseBlock();
        this.consume("END");
        this.match("LOOP");
        this.match(";");
        return { kind: "While", condition, body };
    }
    parseLoop() {
        const body = this.parseBlock();
        this.consume("END");
        this.match("LOOP");
        this.match(";");
        return { kind: "Loop", body };
    }
    parseReturn() {
        // RETURN expr;
        const expr = this.parseExpression(); // consume until ;
        this.consume(";");
        return { kind: "Return", value: expr };
    }
    parseRaise() {
        // RAISE EXCEPTION 'msg';
        this.match("EXCEPTION"); // optional in some contexts but usually RAISE EXCEPTION
        // Parse message
        const msgToken = this.advance();
        this.match(";");
        return { kind: "Throw", message: msgToken };
    }
    parseSqlStatement() {
        // Consume until ;
        let sql = "";
        const type = this.advance().toUpperCase(); // Consume the SQL start token (SELECT, INSERT...)
        sql += type;
        while (!this.check(";") && !this.isAtEnd()) {
            sql += " " + this.advance();
        }
        this.consume(";");
        // Validate with ast-postgres (optional for now, but good for verification)
        // try { parseSql(sql); } catch (e) { console.warn("Invalid SQL in body", sql); }
        return { kind: "Sql", sql, type };
    }
    parseAssignmentOrUnknown() {
        // target := value;
        // This is weak, assumes first token is target
        const target = this.previous(); // Using previous() if we consumed something? Need to manage token pointer carefully.
        // Actually parseStatement didn't consume target yet if it fell through.
        // Let's assume current token is target.
        const t = this.advance();
        if (this.match(":=") || this.match("=")) {
            const value = this.parseExpression();
            this.consume(";");
            return { kind: "Assignment", target: t, value };
        }
        // If not assignment, treat as SQL (maybe generic?)
        return { kind: "Sql", sql: t + " ...", type: "SELECT" };
    }
    checkSqlStart() {
        const t = this.peek().toUpperCase();
        return ["SELECT", "INSERT", "UPDATE", "DELETE"].includes(t);
    }
    parseExpression() {
        // consumes until finding a keyword that ends expression (THEN, LOOP, ;, etc)
        // Very naive
        let raw = "";
        while (!this.isAtExprEnd() && !this.isAtEnd()) {
            raw += this.advance() + " ";
        }
        return { kind: "Raw", sql: raw.trim() };
    }
    isAtExprEnd() {
        const t = this.peek().toUpperCase();
        return ["THEN", "LOOP", ";", "DO"].includes(t);
    }
    // Helper methods
    match(expected) {
        if (this.check(expected)) {
            this.advance();
            return true;
        }
        return false;
    }
    check(expected) {
        if (this.isAtEnd())
            return false;
        return this.peek().toUpperCase() === expected.toUpperCase();
    }
    advance() {
        if (!this.isAtEnd())
            this.current++;
        return this.previous();
    }
    isAtEnd() {
        return this.current >= this.tokens.length;
    }
    peek() {
        return this.tokens[this.current];
    }
    previous() {
        return this.tokens[this.current - 1];
    }
    consume(expected) {
        if (this.check(expected)) {
            return this.advance();
        }
        throw new Error(`Expected ${expected} but found ${this.peek()}`);
    }
}
