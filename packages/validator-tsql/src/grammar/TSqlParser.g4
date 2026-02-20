parser grammar TSqlParser;

options { tokenVocab=TSqlLexer; }

tsql_file: batch* EOF;

batch: create_procedure_stmt | statement;

create_procedure_stmt: 
    CREATE (OR ALTER)? (PROCEDURE | PROC) name_ref 
    param_list? 
    AS 
    block;

name_ref: 
    (ID | BRACKET_ID) (DOT (ID | BRACKET_ID))? (DOT (ID | BRACKET_ID))?;

param_list: param (COMMA param)*;
param: VAR data_type (OUTPUT | OUT)?;

data_type: 
    (INT | BIGINT | FLOAT | REAL | BIT | DATE | DATETIME2 | DATETIMEOFFSET | UNIQUEIDENTIFIER)
    | (DECIMAL | NUMERIC) LPAREN DECIMAL_LITERAL (COMMA DECIMAL_LITERAL)? RPAREN
    | (NVARCHAR | VARCHAR | CHAR | VARBINARY) LPAREN (DECIMAL_LITERAL | MAX) RPAREN;


block: BEGIN statement* END;

statement: 
    block
    | set_nocount_stmt
    | assignment_stmt
    | if_stmt
    | while_stmt
    | return_stmt
    | throw_stmt
    | dml_stmt
    | SEMICOLON;

set_nocount_stmt: SET NOCOUNT (ON | OFF);

assignment_stmt: SET VAR EQ expression;

if_stmt: IF expression block (ELSE block)?;

while_stmt: WHILE expression block;

return_stmt: RETURN expression?;

throw_stmt: THROW (DECIMAL_LITERAL | VAR | expression) COMMA STRING_LITERAL COMMA DECIMAL_LITERAL;

dml_stmt: select_stmt | insert_stmt | update_stmt | delete_stmt;

select_stmt: SELECT select_list (FROM table_source)? (WHERE expression)?;
select_list: STAR | expression (AS? ID)?; // Simplified
table_source: name_ref;

insert_stmt: INSERT INTO? name_ref (LPAREN column_list RPAREN)? VALUES LPAREN expression_list RPAREN;
column_list: name_ref (COMMA name_ref)*;
expression_list: expression (COMMA expression)*;

update_stmt: UPDATE name_ref SET assignment_list (WHERE expression)?;
assignment_list: raw_assignment (COMMA raw_assignment)*;
raw_assignment: name_ref EQ expression;

delete_stmt: DELETE FROM? name_ref (WHERE expression)?;

expression: 
    literal
    | VAR
    | name_ref
    | LPAREN expression RPAREN
    | expression (PLUS | MINUS | STAR | SLASH | PERCENT_SIGN) expression
    | expression (EQ | NE | LT | GT | LE | GE) expression
    | expression (AND | OR) expression // Using identifiers as operators if needed, or modify lexer
    ;

literal: DECIMAL_LITERAL | FLOAT_LITERAL | STRING_LITERAL | NSTRING_LITERAL | NULL;
