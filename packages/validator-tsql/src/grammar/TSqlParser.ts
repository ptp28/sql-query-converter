// Generated from src/grammar/TSqlParser.g4 by ANTLR 4.9.0-SNAPSHOT


import { ATN } from "antlr4ts/atn/ATN";
import { ATNDeserializer } from "antlr4ts/atn/ATNDeserializer";
import { FailedPredicateException } from "antlr4ts/FailedPredicateException";
import { NotNull } from "antlr4ts/Decorators";
import { NoViableAltException } from "antlr4ts/NoViableAltException";
import { Override } from "antlr4ts/Decorators";
import { Parser } from "antlr4ts/Parser";
import { ParserRuleContext } from "antlr4ts/ParserRuleContext";
import { ParserATNSimulator } from "antlr4ts/atn/ParserATNSimulator";
import { ParseTreeListener } from "antlr4ts/tree/ParseTreeListener";
import { ParseTreeVisitor } from "antlr4ts/tree/ParseTreeVisitor";
import { RecognitionException } from "antlr4ts/RecognitionException";
import { RuleContext } from "antlr4ts/RuleContext";
//import { RuleVersion } from "antlr4ts/RuleVersion";
import { TerminalNode } from "antlr4ts/tree/TerminalNode";
import { Token } from "antlr4ts/Token";
import { TokenStream } from "antlr4ts/TokenStream";
import { Vocabulary } from "antlr4ts/Vocabulary";
import { VocabularyImpl } from "antlr4ts/VocabularyImpl";

import * as Utils from "antlr4ts/misc/Utils";

import { TSqlParserListener } from "./TSqlParserListener";
import { TSqlParserVisitor } from "./TSqlParserVisitor";


export class TSqlParser extends Parser {
	public static readonly CREATE = 1;
	public static readonly OR = 2;
	public static readonly ALTER = 3;
	public static readonly PROCEDURE = 4;
	public static readonly PROC = 5;
	public static readonly AS = 6;
	public static readonly BEGIN = 7;
	public static readonly END = 8;
	public static readonly IF = 9;
	public static readonly ELSE = 10;
	public static readonly WHILE = 11;
	public static readonly SET = 12;
	public static readonly RETURN = 13;
	public static readonly THROW = 14;
	public static readonly SELECT = 15;
	public static readonly INSERT = 16;
	public static readonly UPDATE = 17;
	public static readonly DELETE = 18;
	public static readonly FROM = 19;
	public static readonly WHERE = 20;
	public static readonly INTO = 21;
	public static readonly VALUES = 22;
	public static readonly NOCOUNT = 23;
	public static readonly ON = 24;
	public static readonly OFF = 25;
	public static readonly ABORT_AFTER_WAIT = 26;
	public static readonly BLOCKERS = 27;
	public static readonly BREAK = 28;
	public static readonly CASE = 29;
	public static readonly CATCH = 30;
	public static readonly CHECK = 31;
	public static readonly COMMIT = 32;
	public static readonly CONSTRAINT = 33;
	public static readonly CONTINUE = 34;
	public static readonly CROSS = 35;
	public static readonly DATE = 36;
	public static readonly DATETIME2 = 37;
	public static readonly DATETIMEOFFSET = 38;
	public static readonly DECLARE = 39;
	public static readonly DEFAULT = 40;
	public static readonly DISTINCT = 41;
	public static readonly DROP = 42;
	public static readonly EXEC = 43;
	public static readonly EXECUTE = 44;
	public static readonly EXISTS = 45;
	public static readonly EXIT = 46;
	public static readonly FAST_FORWARD = 47;
	public static readonly FETCH = 48;
	public static readonly FOR = 49;
	public static readonly FORWARD_ONLY = 50;
	public static readonly FUNCTION = 51;
	public static readonly GLOBAL = 52;
	public static readonly GO = 53;
	public static readonly GOTO = 54;
	public static readonly GROUP = 55;
	public static readonly HAVING = 56;
	public static readonly INNER = 57;
	public static readonly INT = 58;
	public static readonly BIGINT = 59;
	public static readonly DECIMAL = 60;
	public static readonly NUMERIC = 61;
	public static readonly FLOAT = 62;
	public static readonly REAL = 63;
	public static readonly NVARCHAR = 64;
	public static readonly VARCHAR = 65;
	public static readonly CHAR = 66;
	public static readonly BIT = 67;
	public static readonly IS = 68;
	public static readonly JOIN = 69;
	public static readonly KEY = 70;
	public static readonly LEFT = 71;
	public static readonly LIKE = 72;
	public static readonly LOCAL = 73;
	public static readonly MERGE = 74;
	public static readonly NEXT = 75;
	public static readonly NOT = 76;
	public static readonly NULL = 77;
	public static readonly OF = 78;
	public static readonly OPEN = 79;
	public static readonly ORDER = 80;
	public static readonly OUT = 81;
	public static readonly OUTPUT = 82;
	public static readonly PARTITION = 83;
	public static readonly PERCENT = 84;
	public static readonly PLAN = 85;
	public static readonly PRECISION = 86;
	public static readonly PRIMARY = 87;
	public static readonly PRINT = 88;
	public static readonly PRODUCTION = 89;
	public static readonly RAISERROR = 90;
	public static readonly READ = 91;
	public static readonly READ_ONLY = 92;
	public static readonly RECONFIGURE = 93;
	public static readonly REFERENCES = 94;
	public static readonly REPLICATION = 95;
	public static readonly RESTORE = 96;
	public static readonly RESTRICT = 97;
	public static readonly REVOKE = 98;
	public static readonly RIGHT = 99;
	public static readonly ROLLBACK = 100;
	public static readonly ROW = 101;
	public static readonly ROWCOUNT = 102;
	public static readonly ROWGUIDCOL = 103;
	public static readonly RULE = 104;
	public static readonly SAVE = 105;
	public static readonly SCHEMA = 106;
	public static readonly SCROLL = 107;
	public static readonly SCROLL_LOCKS = 108;
	public static readonly SECTION = 109;
	public static readonly SEMANTICSIMILARITYDETAILSTABLE = 110;
	public static readonly SEMANTICSIMILARITYTABLE = 111;
	public static readonly SEMANTICKEYPHRASETABLE = 112;
	public static readonly SESSION_USER = 113;
	public static readonly SETUSER = 114;
	public static readonly SHUTDOWN = 115;
	public static readonly SOME = 116;
	public static readonly STATIC = 117;
	public static readonly STATISTICS = 118;
	public static readonly SYSTEM_USER = 119;
	public static readonly TABLE = 120;
	public static readonly TABLESAMPLE = 121;
	public static readonly TEXTSIZE = 122;
	public static readonly THEN = 123;
	public static readonly TO = 124;
	public static readonly TOP = 125;
	public static readonly TRAN = 126;
	public static readonly TRANSACTION = 127;
	public static readonly TRIGGER = 128;
	public static readonly TRUNCATE = 129;
	public static readonly TRY = 130;
	public static readonly TSEQUAL = 131;
	public static readonly UNION = 132;
	public static readonly UNIQUE = 133;
	public static readonly UNIQUEIDENTIFIER = 134;
	public static readonly UNPIVOT = 135;
	public static readonly UPDATETEXT = 136;
	public static readonly USE = 137;
	public static readonly USER = 138;
	public static readonly VARBINARY = 139;
	public static readonly VARYING = 140;
	public static readonly VIEW = 141;
	public static readonly WAITFOR = 142;
	public static readonly WHEN = 143;
	public static readonly WITH = 144;
	public static readonly WRITETEXT = 145;
	public static readonly EQ = 146;
	public static readonly NE = 147;
	public static readonly LT = 148;
	public static readonly GT = 149;
	public static readonly LE = 150;
	public static readonly GE = 151;
	public static readonly PLUS = 152;
	public static readonly MINUS = 153;
	public static readonly STAR = 154;
	public static readonly SLASH = 155;
	public static readonly PERCENT_SIGN = 156;
	public static readonly AND = 157;
	public static readonly MAX = 158;
	public static readonly DECIMAL_LITERAL = 159;
	public static readonly FLOAT_LITERAL = 160;
	public static readonly STRING_LITERAL = 161;
	public static readonly NSTRING_LITERAL = 162;
	public static readonly ID = 163;
	public static readonly VAR = 164;
	public static readonly BRACKET_ID = 165;
	public static readonly COMMA = 166;
	public static readonly SEMICOLON = 167;
	public static readonly LPAREN = 168;
	public static readonly RPAREN = 169;
	public static readonly DOT = 170;
	public static readonly WS = 171;
	public static readonly COMMENT = 172;
	public static readonly BLOCK_COMMENT = 173;
	public static readonly RULE_tsql_file = 0;
	public static readonly RULE_batch = 1;
	public static readonly RULE_create_procedure_stmt = 2;
	public static readonly RULE_name_ref = 3;
	public static readonly RULE_param_list = 4;
	public static readonly RULE_param = 5;
	public static readonly RULE_data_type = 6;
	public static readonly RULE_block = 7;
	public static readonly RULE_statement = 8;
	public static readonly RULE_set_nocount_stmt = 9;
	public static readonly RULE_assignment_stmt = 10;
	public static readonly RULE_if_stmt = 11;
	public static readonly RULE_while_stmt = 12;
	public static readonly RULE_return_stmt = 13;
	public static readonly RULE_throw_stmt = 14;
	public static readonly RULE_dml_stmt = 15;
	public static readonly RULE_select_stmt = 16;
	public static readonly RULE_select_list = 17;
	public static readonly RULE_table_source = 18;
	public static readonly RULE_insert_stmt = 19;
	public static readonly RULE_column_list = 20;
	public static readonly RULE_expression_list = 21;
	public static readonly RULE_update_stmt = 22;
	public static readonly RULE_assignment_list = 23;
	public static readonly RULE_raw_assignment = 24;
	public static readonly RULE_delete_stmt = 25;
	public static readonly RULE_expression = 26;
	public static readonly RULE_literal = 27;
	// tslint:disable:no-trailing-whitespace
	public static readonly ruleNames: string[] = [
		"tsql_file", "batch", "create_procedure_stmt", "name_ref", "param_list", 
		"param", "data_type", "block", "statement", "set_nocount_stmt", "assignment_stmt", 
		"if_stmt", "while_stmt", "return_stmt", "throw_stmt", "dml_stmt", "select_stmt", 
		"select_list", "table_source", "insert_stmt", "column_list", "expression_list", 
		"update_stmt", "assignment_list", "raw_assignment", "delete_stmt", "expression", 
		"literal",
	];

	private static readonly _LITERAL_NAMES: Array<string | undefined> = [
		undefined, "'CREATE'", "'OR'", "'ALTER'", "'PROCEDURE'", "'PROC'", "'AS'", 
		"'BEGIN'", "'END'", "'IF'", "'ELSE'", "'WHILE'", "'SET'", "'RETURN'", 
		"'THROW'", "'SELECT'", "'INSERT'", "'UPDATE'", "'DELETE'", "'FROM'", "'WHERE'", 
		"'INTO'", "'VALUES'", "'NOCOUNT'", "'ON'", "'OFF'", "'ABORT_AFTER_WAIT'", 
		"'BLOCKERS'", "'BREAK'", "'CASE'", "'CATCH'", "'CHECK'", "'COMMIT'", "'CONSTRAINT'", 
		"'CONTINUE'", "'CROSS'", "'DATE'", "'DATETIME2'", "'DATETIMEOFFSET'", 
		"'DECLARE'", "'DEFAULT'", "'DISTINCT'", "'DROP'", "'EXEC'", "'EXECUTE'", 
		"'EXISTS'", "'EXIT'", "'FAST_FORWARD'", "'FETCH'", "'FOR'", "'FORWARD_ONLY'", 
		"'FUNCTION'", "'GLOBAL'", "'GO'", "'GOTO'", "'GROUP'", "'HAVING'", "'INNER'", 
		undefined, undefined, undefined, undefined, undefined, undefined, undefined, 
		undefined, undefined, undefined, "'IS'", "'JOIN'", "'KEY'", "'LEFT'", 
		"'LIKE'", "'LOCAL'", "'MERGE'", "'NEXT'", "'NOT'", "'NULL'", "'OF'", "'OPEN'", 
		"'ORDER'", "'OUT'", "'OUTPUT'", "'PARTITION'", "'PERCENT'", "'PLAN'", 
		"'PRECISION'", "'PRIMARY'", "'PRINT'", "'PRODUCTION'", "'RAISERROR'", 
		"'READ'", "'READ_ONLY'", "'RECONFIGURE'", "'REFERENCES'", "'REPLICATION'", 
		"'RESTORE'", "'RESTRICT'", "'REVOKE'", "'RIGHT'", "'ROLLBACK'", "'ROW'", 
		"'ROWCOUNT'", "'ROWGUIDCOL'", "'RULE'", "'SAVE'", "'SCHEMA'", "'SCROLL'", 
		"'SCROLL_LOCKS'", "'SECTION'", "'SEMANTICSIMILARITYDETAILSTABLE'", "'SEMANTICSIMILARITYTABLE'", 
		"'SEMANTICKEYPHRASETABLE'", "'SESSION_USER'", "'SETUSER'", "'SHUTDOWN'", 
		"'SOME'", "'STATIC'", "'STATISTICS'", "'SYSTEM_USER'", "'TABLE'", "'TABLESAMPLE'", 
		"'TEXTSIZE'", "'THEN'", "'TO'", "'TOP'", "'TRAN'", "'TRANSACTION'", "'TRIGGER'", 
		"'TRUNCATE'", "'TRY'", "'TSEQUAL'", "'UNION'", "'UNIQUE'", undefined, 
		"'UNPIVOT'", "'UPDATETEXT'", "'USE'", "'USER'", undefined, "'VARYING'", 
		"'VIEW'", "'WAITFOR'", "'WHEN'", "'WITH'", "'WRITETEXT'", "'='", undefined, 
		"'<'", "'>'", "'<='", "'>='", "'+'", "'-'", "'*'", "'/'", "'%'", "'AND'", 
		undefined, undefined, undefined, undefined, undefined, undefined, undefined, 
		undefined, "','", "';'", "'('", "')'", "'.'",
	];
	private static readonly _SYMBOLIC_NAMES: Array<string | undefined> = [
		undefined, "CREATE", "OR", "ALTER", "PROCEDURE", "PROC", "AS", "BEGIN", 
		"END", "IF", "ELSE", "WHILE", "SET", "RETURN", "THROW", "SELECT", "INSERT", 
		"UPDATE", "DELETE", "FROM", "WHERE", "INTO", "VALUES", "NOCOUNT", "ON", 
		"OFF", "ABORT_AFTER_WAIT", "BLOCKERS", "BREAK", "CASE", "CATCH", "CHECK", 
		"COMMIT", "CONSTRAINT", "CONTINUE", "CROSS", "DATE", "DATETIME2", "DATETIMEOFFSET", 
		"DECLARE", "DEFAULT", "DISTINCT", "DROP", "EXEC", "EXECUTE", "EXISTS", 
		"EXIT", "FAST_FORWARD", "FETCH", "FOR", "FORWARD_ONLY", "FUNCTION", "GLOBAL", 
		"GO", "GOTO", "GROUP", "HAVING", "INNER", "INT", "BIGINT", "DECIMAL", 
		"NUMERIC", "FLOAT", "REAL", "NVARCHAR", "VARCHAR", "CHAR", "BIT", "IS", 
		"JOIN", "KEY", "LEFT", "LIKE", "LOCAL", "MERGE", "NEXT", "NOT", "NULL", 
		"OF", "OPEN", "ORDER", "OUT", "OUTPUT", "PARTITION", "PERCENT", "PLAN", 
		"PRECISION", "PRIMARY", "PRINT", "PRODUCTION", "RAISERROR", "READ", "READ_ONLY", 
		"RECONFIGURE", "REFERENCES", "REPLICATION", "RESTORE", "RESTRICT", "REVOKE", 
		"RIGHT", "ROLLBACK", "ROW", "ROWCOUNT", "ROWGUIDCOL", "RULE", "SAVE", 
		"SCHEMA", "SCROLL", "SCROLL_LOCKS", "SECTION", "SEMANTICSIMILARITYDETAILSTABLE", 
		"SEMANTICSIMILARITYTABLE", "SEMANTICKEYPHRASETABLE", "SESSION_USER", "SETUSER", 
		"SHUTDOWN", "SOME", "STATIC", "STATISTICS", "SYSTEM_USER", "TABLE", "TABLESAMPLE", 
		"TEXTSIZE", "THEN", "TO", "TOP", "TRAN", "TRANSACTION", "TRIGGER", "TRUNCATE", 
		"TRY", "TSEQUAL", "UNION", "UNIQUE", "UNIQUEIDENTIFIER", "UNPIVOT", "UPDATETEXT", 
		"USE", "USER", "VARBINARY", "VARYING", "VIEW", "WAITFOR", "WHEN", "WITH", 
		"WRITETEXT", "EQ", "NE", "LT", "GT", "LE", "GE", "PLUS", "MINUS", "STAR", 
		"SLASH", "PERCENT_SIGN", "AND", "MAX", "DECIMAL_LITERAL", "FLOAT_LITERAL", 
		"STRING_LITERAL", "NSTRING_LITERAL", "ID", "VAR", "BRACKET_ID", "COMMA", 
		"SEMICOLON", "LPAREN", "RPAREN", "DOT", "WS", "COMMENT", "BLOCK_COMMENT",
	];
	public static readonly VOCABULARY: Vocabulary = new VocabularyImpl(TSqlParser._LITERAL_NAMES, TSqlParser._SYMBOLIC_NAMES, []);

	// @Override
	// @NotNull
	public get vocabulary(): Vocabulary {
		return TSqlParser.VOCABULARY;
	}
	// tslint:enable:no-trailing-whitespace

	// @Override
	public get grammarFileName(): string { return "TSqlParser.g4"; }

	// @Override
	public get ruleNames(): string[] { return TSqlParser.ruleNames; }

	// @Override
	public get serializedATN(): string { return TSqlParser._serializedATN; }

	protected createFailedPredicateException(predicate?: string, message?: string): FailedPredicateException {
		return new FailedPredicateException(this, predicate, message);
	}

	constructor(input: TokenStream) {
		super(input);
		this._interp = new ParserATNSimulator(TSqlParser._ATN, this);
	}
	// @RuleVersion(0)
	public tsql_file(): Tsql_fileContext {
		let _localctx: Tsql_fileContext = new Tsql_fileContext(this._ctx, this.state);
		this.enterRule(_localctx, 0, TSqlParser.RULE_tsql_file);
		let _la: number;
		try {
			this.enterOuterAlt(_localctx, 1);
			{
			this.state = 59;
			this._errHandler.sync(this);
			_la = this._input.LA(1);
			while ((((_la) & ~0x1F) === 0 && ((1 << _la) & ((1 << TSqlParser.CREATE) | (1 << TSqlParser.BEGIN) | (1 << TSqlParser.IF) | (1 << TSqlParser.WHILE) | (1 << TSqlParser.SET) | (1 << TSqlParser.RETURN) | (1 << TSqlParser.THROW) | (1 << TSqlParser.SELECT) | (1 << TSqlParser.INSERT) | (1 << TSqlParser.UPDATE) | (1 << TSqlParser.DELETE))) !== 0) || _la === TSqlParser.SEMICOLON) {
				{
				{
				this.state = 56;
				this.batch();
				}
				}
				this.state = 61;
				this._errHandler.sync(this);
				_la = this._input.LA(1);
			}
			this.state = 62;
			this.match(TSqlParser.EOF);
			}
		}
		catch (re) {
			if (re instanceof RecognitionException) {
				_localctx.exception = re;
				this._errHandler.reportError(this, re);
				this._errHandler.recover(this, re);
			} else {
				throw re;
			}
		}
		finally {
			this.exitRule();
		}
		return _localctx;
	}
	// @RuleVersion(0)
	public batch(): BatchContext {
		let _localctx: BatchContext = new BatchContext(this._ctx, this.state);
		this.enterRule(_localctx, 2, TSqlParser.RULE_batch);
		try {
			this.state = 66;
			this._errHandler.sync(this);
			switch (this._input.LA(1)) {
			case TSqlParser.CREATE:
				this.enterOuterAlt(_localctx, 1);
				{
				this.state = 64;
				this.create_procedure_stmt();
				}
				break;
			case TSqlParser.BEGIN:
			case TSqlParser.IF:
			case TSqlParser.WHILE:
			case TSqlParser.SET:
			case TSqlParser.RETURN:
			case TSqlParser.THROW:
			case TSqlParser.SELECT:
			case TSqlParser.INSERT:
			case TSqlParser.UPDATE:
			case TSqlParser.DELETE:
			case TSqlParser.SEMICOLON:
				this.enterOuterAlt(_localctx, 2);
				{
				this.state = 65;
				this.statement();
				}
				break;
			default:
				throw new NoViableAltException(this);
			}
		}
		catch (re) {
			if (re instanceof RecognitionException) {
				_localctx.exception = re;
				this._errHandler.reportError(this, re);
				this._errHandler.recover(this, re);
			} else {
				throw re;
			}
		}
		finally {
			this.exitRule();
		}
		return _localctx;
	}
	// @RuleVersion(0)
	public create_procedure_stmt(): Create_procedure_stmtContext {
		let _localctx: Create_procedure_stmtContext = new Create_procedure_stmtContext(this._ctx, this.state);
		this.enterRule(_localctx, 4, TSqlParser.RULE_create_procedure_stmt);
		let _la: number;
		try {
			this.enterOuterAlt(_localctx, 1);
			{
			this.state = 68;
			this.match(TSqlParser.CREATE);
			this.state = 71;
			this._errHandler.sync(this);
			_la = this._input.LA(1);
			if (_la === TSqlParser.OR) {
				{
				this.state = 69;
				this.match(TSqlParser.OR);
				this.state = 70;
				this.match(TSqlParser.ALTER);
				}
			}

			this.state = 73;
			_la = this._input.LA(1);
			if (!(_la === TSqlParser.PROCEDURE || _la === TSqlParser.PROC)) {
			this._errHandler.recoverInline(this);
			} else {
				if (this._input.LA(1) === Token.EOF) {
					this.matchedEOF = true;
				}

				this._errHandler.reportMatch(this);
				this.consume();
			}
			this.state = 74;
			this.name_ref();
			this.state = 76;
			this._errHandler.sync(this);
			_la = this._input.LA(1);
			if (_la === TSqlParser.VAR) {
				{
				this.state = 75;
				this.param_list();
				}
			}

			this.state = 78;
			this.match(TSqlParser.AS);
			this.state = 79;
			this.block();
			}
		}
		catch (re) {
			if (re instanceof RecognitionException) {
				_localctx.exception = re;
				this._errHandler.reportError(this, re);
				this._errHandler.recover(this, re);
			} else {
				throw re;
			}
		}
		finally {
			this.exitRule();
		}
		return _localctx;
	}
	// @RuleVersion(0)
	public name_ref(): Name_refContext {
		let _localctx: Name_refContext = new Name_refContext(this._ctx, this.state);
		this.enterRule(_localctx, 6, TSqlParser.RULE_name_ref);
		let _la: number;
		try {
			this.enterOuterAlt(_localctx, 1);
			{
			this.state = 81;
			_la = this._input.LA(1);
			if (!(_la === TSqlParser.ID || _la === TSqlParser.BRACKET_ID)) {
			this._errHandler.recoverInline(this);
			} else {
				if (this._input.LA(1) === Token.EOF) {
					this.matchedEOF = true;
				}

				this._errHandler.reportMatch(this);
				this.consume();
			}
			this.state = 84;
			this._errHandler.sync(this);
			switch ( this.interpreter.adaptivePredict(this._input, 4, this._ctx) ) {
			case 1:
				{
				this.state = 82;
				this.match(TSqlParser.DOT);
				this.state = 83;
				_la = this._input.LA(1);
				if (!(_la === TSqlParser.ID || _la === TSqlParser.BRACKET_ID)) {
				this._errHandler.recoverInline(this);
				} else {
					if (this._input.LA(1) === Token.EOF) {
						this.matchedEOF = true;
					}

					this._errHandler.reportMatch(this);
					this.consume();
				}
				}
				break;
			}
			this.state = 88;
			this._errHandler.sync(this);
			switch ( this.interpreter.adaptivePredict(this._input, 5, this._ctx) ) {
			case 1:
				{
				this.state = 86;
				this.match(TSqlParser.DOT);
				this.state = 87;
				_la = this._input.LA(1);
				if (!(_la === TSqlParser.ID || _la === TSqlParser.BRACKET_ID)) {
				this._errHandler.recoverInline(this);
				} else {
					if (this._input.LA(1) === Token.EOF) {
						this.matchedEOF = true;
					}

					this._errHandler.reportMatch(this);
					this.consume();
				}
				}
				break;
			}
			}
		}
		catch (re) {
			if (re instanceof RecognitionException) {
				_localctx.exception = re;
				this._errHandler.reportError(this, re);
				this._errHandler.recover(this, re);
			} else {
				throw re;
			}
		}
		finally {
			this.exitRule();
		}
		return _localctx;
	}
	// @RuleVersion(0)
	public param_list(): Param_listContext {
		let _localctx: Param_listContext = new Param_listContext(this._ctx, this.state);
		this.enterRule(_localctx, 8, TSqlParser.RULE_param_list);
		let _la: number;
		try {
			this.enterOuterAlt(_localctx, 1);
			{
			this.state = 90;
			this.param();
			this.state = 95;
			this._errHandler.sync(this);
			_la = this._input.LA(1);
			while (_la === TSqlParser.COMMA) {
				{
				{
				this.state = 91;
				this.match(TSqlParser.COMMA);
				this.state = 92;
				this.param();
				}
				}
				this.state = 97;
				this._errHandler.sync(this);
				_la = this._input.LA(1);
			}
			}
		}
		catch (re) {
			if (re instanceof RecognitionException) {
				_localctx.exception = re;
				this._errHandler.reportError(this, re);
				this._errHandler.recover(this, re);
			} else {
				throw re;
			}
		}
		finally {
			this.exitRule();
		}
		return _localctx;
	}
	// @RuleVersion(0)
	public param(): ParamContext {
		let _localctx: ParamContext = new ParamContext(this._ctx, this.state);
		this.enterRule(_localctx, 10, TSqlParser.RULE_param);
		let _la: number;
		try {
			this.enterOuterAlt(_localctx, 1);
			{
			this.state = 98;
			this.match(TSqlParser.VAR);
			this.state = 99;
			this.data_type();
			this.state = 101;
			this._errHandler.sync(this);
			_la = this._input.LA(1);
			if (_la === TSqlParser.OUT || _la === TSqlParser.OUTPUT) {
				{
				this.state = 100;
				_la = this._input.LA(1);
				if (!(_la === TSqlParser.OUT || _la === TSqlParser.OUTPUT)) {
				this._errHandler.recoverInline(this);
				} else {
					if (this._input.LA(1) === Token.EOF) {
						this.matchedEOF = true;
					}

					this._errHandler.reportMatch(this);
					this.consume();
				}
				}
			}

			}
		}
		catch (re) {
			if (re instanceof RecognitionException) {
				_localctx.exception = re;
				this._errHandler.reportError(this, re);
				this._errHandler.recover(this, re);
			} else {
				throw re;
			}
		}
		finally {
			this.exitRule();
		}
		return _localctx;
	}
	// @RuleVersion(0)
	public data_type(): Data_typeContext {
		let _localctx: Data_typeContext = new Data_typeContext(this._ctx, this.state);
		this.enterRule(_localctx, 12, TSqlParser.RULE_data_type);
		let _la: number;
		try {
			this.state = 116;
			this._errHandler.sync(this);
			switch (this._input.LA(1)) {
			case TSqlParser.DATE:
			case TSqlParser.DATETIME2:
			case TSqlParser.DATETIMEOFFSET:
			case TSqlParser.INT:
			case TSqlParser.BIGINT:
			case TSqlParser.FLOAT:
			case TSqlParser.REAL:
			case TSqlParser.BIT:
			case TSqlParser.UNIQUEIDENTIFIER:
				this.enterOuterAlt(_localctx, 1);
				{
				this.state = 103;
				_la = this._input.LA(1);
				if (!(((((_la - 36)) & ~0x1F) === 0 && ((1 << (_la - 36)) & ((1 << (TSqlParser.DATE - 36)) | (1 << (TSqlParser.DATETIME2 - 36)) | (1 << (TSqlParser.DATETIMEOFFSET - 36)) | (1 << (TSqlParser.INT - 36)) | (1 << (TSqlParser.BIGINT - 36)) | (1 << (TSqlParser.FLOAT - 36)) | (1 << (TSqlParser.REAL - 36)) | (1 << (TSqlParser.BIT - 36)))) !== 0) || _la === TSqlParser.UNIQUEIDENTIFIER)) {
				this._errHandler.recoverInline(this);
				} else {
					if (this._input.LA(1) === Token.EOF) {
						this.matchedEOF = true;
					}

					this._errHandler.reportMatch(this);
					this.consume();
				}
				}
				break;
			case TSqlParser.DECIMAL:
			case TSqlParser.NUMERIC:
				this.enterOuterAlt(_localctx, 2);
				{
				this.state = 104;
				_la = this._input.LA(1);
				if (!(_la === TSqlParser.DECIMAL || _la === TSqlParser.NUMERIC)) {
				this._errHandler.recoverInline(this);
				} else {
					if (this._input.LA(1) === Token.EOF) {
						this.matchedEOF = true;
					}

					this._errHandler.reportMatch(this);
					this.consume();
				}
				this.state = 105;
				this.match(TSqlParser.LPAREN);
				this.state = 106;
				this.match(TSqlParser.DECIMAL_LITERAL);
				this.state = 109;
				this._errHandler.sync(this);
				_la = this._input.LA(1);
				if (_la === TSqlParser.COMMA) {
					{
					this.state = 107;
					this.match(TSqlParser.COMMA);
					this.state = 108;
					this.match(TSqlParser.DECIMAL_LITERAL);
					}
				}

				this.state = 111;
				this.match(TSqlParser.RPAREN);
				}
				break;
			case TSqlParser.NVARCHAR:
			case TSqlParser.VARCHAR:
			case TSqlParser.CHAR:
			case TSqlParser.VARBINARY:
				this.enterOuterAlt(_localctx, 3);
				{
				this.state = 112;
				_la = this._input.LA(1);
				if (!(((((_la - 64)) & ~0x1F) === 0 && ((1 << (_la - 64)) & ((1 << (TSqlParser.NVARCHAR - 64)) | (1 << (TSqlParser.VARCHAR - 64)) | (1 << (TSqlParser.CHAR - 64)))) !== 0) || _la === TSqlParser.VARBINARY)) {
				this._errHandler.recoverInline(this);
				} else {
					if (this._input.LA(1) === Token.EOF) {
						this.matchedEOF = true;
					}

					this._errHandler.reportMatch(this);
					this.consume();
				}
				this.state = 113;
				this.match(TSqlParser.LPAREN);
				this.state = 114;
				_la = this._input.LA(1);
				if (!(_la === TSqlParser.MAX || _la === TSqlParser.DECIMAL_LITERAL)) {
				this._errHandler.recoverInline(this);
				} else {
					if (this._input.LA(1) === Token.EOF) {
						this.matchedEOF = true;
					}

					this._errHandler.reportMatch(this);
					this.consume();
				}
				this.state = 115;
				this.match(TSqlParser.RPAREN);
				}
				break;
			default:
				throw new NoViableAltException(this);
			}
		}
		catch (re) {
			if (re instanceof RecognitionException) {
				_localctx.exception = re;
				this._errHandler.reportError(this, re);
				this._errHandler.recover(this, re);
			} else {
				throw re;
			}
		}
		finally {
			this.exitRule();
		}
		return _localctx;
	}
	// @RuleVersion(0)
	public block(): BlockContext {
		let _localctx: BlockContext = new BlockContext(this._ctx, this.state);
		this.enterRule(_localctx, 14, TSqlParser.RULE_block);
		let _la: number;
		try {
			this.enterOuterAlt(_localctx, 1);
			{
			this.state = 118;
			this.match(TSqlParser.BEGIN);
			this.state = 122;
			this._errHandler.sync(this);
			_la = this._input.LA(1);
			while ((((_la) & ~0x1F) === 0 && ((1 << _la) & ((1 << TSqlParser.BEGIN) | (1 << TSqlParser.IF) | (1 << TSqlParser.WHILE) | (1 << TSqlParser.SET) | (1 << TSqlParser.RETURN) | (1 << TSqlParser.THROW) | (1 << TSqlParser.SELECT) | (1 << TSqlParser.INSERT) | (1 << TSqlParser.UPDATE) | (1 << TSqlParser.DELETE))) !== 0) || _la === TSqlParser.SEMICOLON) {
				{
				{
				this.state = 119;
				this.statement();
				}
				}
				this.state = 124;
				this._errHandler.sync(this);
				_la = this._input.LA(1);
			}
			this.state = 125;
			this.match(TSqlParser.END);
			}
		}
		catch (re) {
			if (re instanceof RecognitionException) {
				_localctx.exception = re;
				this._errHandler.reportError(this, re);
				this._errHandler.recover(this, re);
			} else {
				throw re;
			}
		}
		finally {
			this.exitRule();
		}
		return _localctx;
	}
	// @RuleVersion(0)
	public statement(): StatementContext {
		let _localctx: StatementContext = new StatementContext(this._ctx, this.state);
		this.enterRule(_localctx, 16, TSqlParser.RULE_statement);
		try {
			this.state = 136;
			this._errHandler.sync(this);
			switch ( this.interpreter.adaptivePredict(this._input, 11, this._ctx) ) {
			case 1:
				this.enterOuterAlt(_localctx, 1);
				{
				this.state = 127;
				this.block();
				}
				break;

			case 2:
				this.enterOuterAlt(_localctx, 2);
				{
				this.state = 128;
				this.set_nocount_stmt();
				}
				break;

			case 3:
				this.enterOuterAlt(_localctx, 3);
				{
				this.state = 129;
				this.assignment_stmt();
				}
				break;

			case 4:
				this.enterOuterAlt(_localctx, 4);
				{
				this.state = 130;
				this.if_stmt();
				}
				break;

			case 5:
				this.enterOuterAlt(_localctx, 5);
				{
				this.state = 131;
				this.while_stmt();
				}
				break;

			case 6:
				this.enterOuterAlt(_localctx, 6);
				{
				this.state = 132;
				this.return_stmt();
				}
				break;

			case 7:
				this.enterOuterAlt(_localctx, 7);
				{
				this.state = 133;
				this.throw_stmt();
				}
				break;

			case 8:
				this.enterOuterAlt(_localctx, 8);
				{
				this.state = 134;
				this.dml_stmt();
				}
				break;

			case 9:
				this.enterOuterAlt(_localctx, 9);
				{
				this.state = 135;
				this.match(TSqlParser.SEMICOLON);
				}
				break;
			}
		}
		catch (re) {
			if (re instanceof RecognitionException) {
				_localctx.exception = re;
				this._errHandler.reportError(this, re);
				this._errHandler.recover(this, re);
			} else {
				throw re;
			}
		}
		finally {
			this.exitRule();
		}
		return _localctx;
	}
	// @RuleVersion(0)
	public set_nocount_stmt(): Set_nocount_stmtContext {
		let _localctx: Set_nocount_stmtContext = new Set_nocount_stmtContext(this._ctx, this.state);
		this.enterRule(_localctx, 18, TSqlParser.RULE_set_nocount_stmt);
		let _la: number;
		try {
			this.enterOuterAlt(_localctx, 1);
			{
			this.state = 138;
			this.match(TSqlParser.SET);
			this.state = 139;
			this.match(TSqlParser.NOCOUNT);
			this.state = 140;
			_la = this._input.LA(1);
			if (!(_la === TSqlParser.ON || _la === TSqlParser.OFF)) {
			this._errHandler.recoverInline(this);
			} else {
				if (this._input.LA(1) === Token.EOF) {
					this.matchedEOF = true;
				}

				this._errHandler.reportMatch(this);
				this.consume();
			}
			}
		}
		catch (re) {
			if (re instanceof RecognitionException) {
				_localctx.exception = re;
				this._errHandler.reportError(this, re);
				this._errHandler.recover(this, re);
			} else {
				throw re;
			}
		}
		finally {
			this.exitRule();
		}
		return _localctx;
	}
	// @RuleVersion(0)
	public assignment_stmt(): Assignment_stmtContext {
		let _localctx: Assignment_stmtContext = new Assignment_stmtContext(this._ctx, this.state);
		this.enterRule(_localctx, 20, TSqlParser.RULE_assignment_stmt);
		try {
			this.enterOuterAlt(_localctx, 1);
			{
			this.state = 142;
			this.match(TSqlParser.SET);
			this.state = 143;
			this.match(TSqlParser.VAR);
			this.state = 144;
			this.match(TSqlParser.EQ);
			this.state = 145;
			this.expression(0);
			}
		}
		catch (re) {
			if (re instanceof RecognitionException) {
				_localctx.exception = re;
				this._errHandler.reportError(this, re);
				this._errHandler.recover(this, re);
			} else {
				throw re;
			}
		}
		finally {
			this.exitRule();
		}
		return _localctx;
	}
	// @RuleVersion(0)
	public if_stmt(): If_stmtContext {
		let _localctx: If_stmtContext = new If_stmtContext(this._ctx, this.state);
		this.enterRule(_localctx, 22, TSqlParser.RULE_if_stmt);
		let _la: number;
		try {
			this.enterOuterAlt(_localctx, 1);
			{
			this.state = 147;
			this.match(TSqlParser.IF);
			this.state = 148;
			this.expression(0);
			this.state = 149;
			this.block();
			this.state = 152;
			this._errHandler.sync(this);
			_la = this._input.LA(1);
			if (_la === TSqlParser.ELSE) {
				{
				this.state = 150;
				this.match(TSqlParser.ELSE);
				this.state = 151;
				this.block();
				}
			}

			}
		}
		catch (re) {
			if (re instanceof RecognitionException) {
				_localctx.exception = re;
				this._errHandler.reportError(this, re);
				this._errHandler.recover(this, re);
			} else {
				throw re;
			}
		}
		finally {
			this.exitRule();
		}
		return _localctx;
	}
	// @RuleVersion(0)
	public while_stmt(): While_stmtContext {
		let _localctx: While_stmtContext = new While_stmtContext(this._ctx, this.state);
		this.enterRule(_localctx, 24, TSqlParser.RULE_while_stmt);
		try {
			this.enterOuterAlt(_localctx, 1);
			{
			this.state = 154;
			this.match(TSqlParser.WHILE);
			this.state = 155;
			this.expression(0);
			this.state = 156;
			this.block();
			}
		}
		catch (re) {
			if (re instanceof RecognitionException) {
				_localctx.exception = re;
				this._errHandler.reportError(this, re);
				this._errHandler.recover(this, re);
			} else {
				throw re;
			}
		}
		finally {
			this.exitRule();
		}
		return _localctx;
	}
	// @RuleVersion(0)
	public return_stmt(): Return_stmtContext {
		let _localctx: Return_stmtContext = new Return_stmtContext(this._ctx, this.state);
		this.enterRule(_localctx, 26, TSqlParser.RULE_return_stmt);
		let _la: number;
		try {
			this.enterOuterAlt(_localctx, 1);
			{
			this.state = 158;
			this.match(TSqlParser.RETURN);
			this.state = 160;
			this._errHandler.sync(this);
			_la = this._input.LA(1);
			if (_la === TSqlParser.NULL || ((((_la - 159)) & ~0x1F) === 0 && ((1 << (_la - 159)) & ((1 << (TSqlParser.DECIMAL_LITERAL - 159)) | (1 << (TSqlParser.FLOAT_LITERAL - 159)) | (1 << (TSqlParser.STRING_LITERAL - 159)) | (1 << (TSqlParser.NSTRING_LITERAL - 159)) | (1 << (TSqlParser.ID - 159)) | (1 << (TSqlParser.VAR - 159)) | (1 << (TSqlParser.BRACKET_ID - 159)) | (1 << (TSqlParser.LPAREN - 159)))) !== 0)) {
				{
				this.state = 159;
				this.expression(0);
				}
			}

			}
		}
		catch (re) {
			if (re instanceof RecognitionException) {
				_localctx.exception = re;
				this._errHandler.reportError(this, re);
				this._errHandler.recover(this, re);
			} else {
				throw re;
			}
		}
		finally {
			this.exitRule();
		}
		return _localctx;
	}
	// @RuleVersion(0)
	public throw_stmt(): Throw_stmtContext {
		let _localctx: Throw_stmtContext = new Throw_stmtContext(this._ctx, this.state);
		this.enterRule(_localctx, 28, TSqlParser.RULE_throw_stmt);
		try {
			this.enterOuterAlt(_localctx, 1);
			{
			this.state = 162;
			this.match(TSqlParser.THROW);
			this.state = 166;
			this._errHandler.sync(this);
			switch ( this.interpreter.adaptivePredict(this._input, 14, this._ctx) ) {
			case 1:
				{
				this.state = 163;
				this.match(TSqlParser.DECIMAL_LITERAL);
				}
				break;

			case 2:
				{
				this.state = 164;
				this.match(TSqlParser.VAR);
				}
				break;

			case 3:
				{
				this.state = 165;
				this.expression(0);
				}
				break;
			}
			this.state = 168;
			this.match(TSqlParser.COMMA);
			this.state = 169;
			this.match(TSqlParser.STRING_LITERAL);
			this.state = 170;
			this.match(TSqlParser.COMMA);
			this.state = 171;
			this.match(TSqlParser.DECIMAL_LITERAL);
			}
		}
		catch (re) {
			if (re instanceof RecognitionException) {
				_localctx.exception = re;
				this._errHandler.reportError(this, re);
				this._errHandler.recover(this, re);
			} else {
				throw re;
			}
		}
		finally {
			this.exitRule();
		}
		return _localctx;
	}
	// @RuleVersion(0)
	public dml_stmt(): Dml_stmtContext {
		let _localctx: Dml_stmtContext = new Dml_stmtContext(this._ctx, this.state);
		this.enterRule(_localctx, 30, TSqlParser.RULE_dml_stmt);
		try {
			this.state = 177;
			this._errHandler.sync(this);
			switch (this._input.LA(1)) {
			case TSqlParser.SELECT:
				this.enterOuterAlt(_localctx, 1);
				{
				this.state = 173;
				this.select_stmt();
				}
				break;
			case TSqlParser.INSERT:
				this.enterOuterAlt(_localctx, 2);
				{
				this.state = 174;
				this.insert_stmt();
				}
				break;
			case TSqlParser.UPDATE:
				this.enterOuterAlt(_localctx, 3);
				{
				this.state = 175;
				this.update_stmt();
				}
				break;
			case TSqlParser.DELETE:
				this.enterOuterAlt(_localctx, 4);
				{
				this.state = 176;
				this.delete_stmt();
				}
				break;
			default:
				throw new NoViableAltException(this);
			}
		}
		catch (re) {
			if (re instanceof RecognitionException) {
				_localctx.exception = re;
				this._errHandler.reportError(this, re);
				this._errHandler.recover(this, re);
			} else {
				throw re;
			}
		}
		finally {
			this.exitRule();
		}
		return _localctx;
	}
	// @RuleVersion(0)
	public select_stmt(): Select_stmtContext {
		let _localctx: Select_stmtContext = new Select_stmtContext(this._ctx, this.state);
		this.enterRule(_localctx, 32, TSqlParser.RULE_select_stmt);
		let _la: number;
		try {
			this.enterOuterAlt(_localctx, 1);
			{
			this.state = 179;
			this.match(TSqlParser.SELECT);
			this.state = 180;
			this.select_list();
			this.state = 183;
			this._errHandler.sync(this);
			_la = this._input.LA(1);
			if (_la === TSqlParser.FROM) {
				{
				this.state = 181;
				this.match(TSqlParser.FROM);
				this.state = 182;
				this.table_source();
				}
			}

			this.state = 187;
			this._errHandler.sync(this);
			_la = this._input.LA(1);
			if (_la === TSqlParser.WHERE) {
				{
				this.state = 185;
				this.match(TSqlParser.WHERE);
				this.state = 186;
				this.expression(0);
				}
			}

			}
		}
		catch (re) {
			if (re instanceof RecognitionException) {
				_localctx.exception = re;
				this._errHandler.reportError(this, re);
				this._errHandler.recover(this, re);
			} else {
				throw re;
			}
		}
		finally {
			this.exitRule();
		}
		return _localctx;
	}
	// @RuleVersion(0)
	public select_list(): Select_listContext {
		let _localctx: Select_listContext = new Select_listContext(this._ctx, this.state);
		this.enterRule(_localctx, 34, TSqlParser.RULE_select_list);
		let _la: number;
		try {
			this.state = 197;
			this._errHandler.sync(this);
			switch (this._input.LA(1)) {
			case TSqlParser.STAR:
				this.enterOuterAlt(_localctx, 1);
				{
				this.state = 189;
				this.match(TSqlParser.STAR);
				}
				break;
			case TSqlParser.NULL:
			case TSqlParser.DECIMAL_LITERAL:
			case TSqlParser.FLOAT_LITERAL:
			case TSqlParser.STRING_LITERAL:
			case TSqlParser.NSTRING_LITERAL:
			case TSqlParser.ID:
			case TSqlParser.VAR:
			case TSqlParser.BRACKET_ID:
			case TSqlParser.LPAREN:
				this.enterOuterAlt(_localctx, 2);
				{
				this.state = 190;
				this.expression(0);
				this.state = 195;
				this._errHandler.sync(this);
				_la = this._input.LA(1);
				if (_la === TSqlParser.AS || _la === TSqlParser.ID) {
					{
					this.state = 192;
					this._errHandler.sync(this);
					_la = this._input.LA(1);
					if (_la === TSqlParser.AS) {
						{
						this.state = 191;
						this.match(TSqlParser.AS);
						}
					}

					this.state = 194;
					this.match(TSqlParser.ID);
					}
				}

				}
				break;
			default:
				throw new NoViableAltException(this);
			}
		}
		catch (re) {
			if (re instanceof RecognitionException) {
				_localctx.exception = re;
				this._errHandler.reportError(this, re);
				this._errHandler.recover(this, re);
			} else {
				throw re;
			}
		}
		finally {
			this.exitRule();
		}
		return _localctx;
	}
	// @RuleVersion(0)
	public table_source(): Table_sourceContext {
		let _localctx: Table_sourceContext = new Table_sourceContext(this._ctx, this.state);
		this.enterRule(_localctx, 36, TSqlParser.RULE_table_source);
		try {
			this.enterOuterAlt(_localctx, 1);
			{
			this.state = 199;
			this.name_ref();
			}
		}
		catch (re) {
			if (re instanceof RecognitionException) {
				_localctx.exception = re;
				this._errHandler.reportError(this, re);
				this._errHandler.recover(this, re);
			} else {
				throw re;
			}
		}
		finally {
			this.exitRule();
		}
		return _localctx;
	}
	// @RuleVersion(0)
	public insert_stmt(): Insert_stmtContext {
		let _localctx: Insert_stmtContext = new Insert_stmtContext(this._ctx, this.state);
		this.enterRule(_localctx, 38, TSqlParser.RULE_insert_stmt);
		let _la: number;
		try {
			this.enterOuterAlt(_localctx, 1);
			{
			this.state = 201;
			this.match(TSqlParser.INSERT);
			this.state = 203;
			this._errHandler.sync(this);
			_la = this._input.LA(1);
			if (_la === TSqlParser.INTO) {
				{
				this.state = 202;
				this.match(TSqlParser.INTO);
				}
			}

			this.state = 205;
			this.name_ref();
			this.state = 210;
			this._errHandler.sync(this);
			_la = this._input.LA(1);
			if (_la === TSqlParser.LPAREN) {
				{
				this.state = 206;
				this.match(TSqlParser.LPAREN);
				this.state = 207;
				this.column_list();
				this.state = 208;
				this.match(TSqlParser.RPAREN);
				}
			}

			this.state = 212;
			this.match(TSqlParser.VALUES);
			this.state = 213;
			this.match(TSqlParser.LPAREN);
			this.state = 214;
			this.expression_list();
			this.state = 215;
			this.match(TSqlParser.RPAREN);
			}
		}
		catch (re) {
			if (re instanceof RecognitionException) {
				_localctx.exception = re;
				this._errHandler.reportError(this, re);
				this._errHandler.recover(this, re);
			} else {
				throw re;
			}
		}
		finally {
			this.exitRule();
		}
		return _localctx;
	}
	// @RuleVersion(0)
	public column_list(): Column_listContext {
		let _localctx: Column_listContext = new Column_listContext(this._ctx, this.state);
		this.enterRule(_localctx, 40, TSqlParser.RULE_column_list);
		let _la: number;
		try {
			this.enterOuterAlt(_localctx, 1);
			{
			this.state = 217;
			this.name_ref();
			this.state = 222;
			this._errHandler.sync(this);
			_la = this._input.LA(1);
			while (_la === TSqlParser.COMMA) {
				{
				{
				this.state = 218;
				this.match(TSqlParser.COMMA);
				this.state = 219;
				this.name_ref();
				}
				}
				this.state = 224;
				this._errHandler.sync(this);
				_la = this._input.LA(1);
			}
			}
		}
		catch (re) {
			if (re instanceof RecognitionException) {
				_localctx.exception = re;
				this._errHandler.reportError(this, re);
				this._errHandler.recover(this, re);
			} else {
				throw re;
			}
		}
		finally {
			this.exitRule();
		}
		return _localctx;
	}
	// @RuleVersion(0)
	public expression_list(): Expression_listContext {
		let _localctx: Expression_listContext = new Expression_listContext(this._ctx, this.state);
		this.enterRule(_localctx, 42, TSqlParser.RULE_expression_list);
		let _la: number;
		try {
			this.enterOuterAlt(_localctx, 1);
			{
			this.state = 225;
			this.expression(0);
			this.state = 230;
			this._errHandler.sync(this);
			_la = this._input.LA(1);
			while (_la === TSqlParser.COMMA) {
				{
				{
				this.state = 226;
				this.match(TSqlParser.COMMA);
				this.state = 227;
				this.expression(0);
				}
				}
				this.state = 232;
				this._errHandler.sync(this);
				_la = this._input.LA(1);
			}
			}
		}
		catch (re) {
			if (re instanceof RecognitionException) {
				_localctx.exception = re;
				this._errHandler.reportError(this, re);
				this._errHandler.recover(this, re);
			} else {
				throw re;
			}
		}
		finally {
			this.exitRule();
		}
		return _localctx;
	}
	// @RuleVersion(0)
	public update_stmt(): Update_stmtContext {
		let _localctx: Update_stmtContext = new Update_stmtContext(this._ctx, this.state);
		this.enterRule(_localctx, 44, TSqlParser.RULE_update_stmt);
		let _la: number;
		try {
			this.enterOuterAlt(_localctx, 1);
			{
			this.state = 233;
			this.match(TSqlParser.UPDATE);
			this.state = 234;
			this.name_ref();
			this.state = 235;
			this.match(TSqlParser.SET);
			this.state = 236;
			this.assignment_list();
			this.state = 239;
			this._errHandler.sync(this);
			_la = this._input.LA(1);
			if (_la === TSqlParser.WHERE) {
				{
				this.state = 237;
				this.match(TSqlParser.WHERE);
				this.state = 238;
				this.expression(0);
				}
			}

			}
		}
		catch (re) {
			if (re instanceof RecognitionException) {
				_localctx.exception = re;
				this._errHandler.reportError(this, re);
				this._errHandler.recover(this, re);
			} else {
				throw re;
			}
		}
		finally {
			this.exitRule();
		}
		return _localctx;
	}
	// @RuleVersion(0)
	public assignment_list(): Assignment_listContext {
		let _localctx: Assignment_listContext = new Assignment_listContext(this._ctx, this.state);
		this.enterRule(_localctx, 46, TSqlParser.RULE_assignment_list);
		let _la: number;
		try {
			this.enterOuterAlt(_localctx, 1);
			{
			this.state = 241;
			this.raw_assignment();
			this.state = 246;
			this._errHandler.sync(this);
			_la = this._input.LA(1);
			while (_la === TSqlParser.COMMA) {
				{
				{
				this.state = 242;
				this.match(TSqlParser.COMMA);
				this.state = 243;
				this.raw_assignment();
				}
				}
				this.state = 248;
				this._errHandler.sync(this);
				_la = this._input.LA(1);
			}
			}
		}
		catch (re) {
			if (re instanceof RecognitionException) {
				_localctx.exception = re;
				this._errHandler.reportError(this, re);
				this._errHandler.recover(this, re);
			} else {
				throw re;
			}
		}
		finally {
			this.exitRule();
		}
		return _localctx;
	}
	// @RuleVersion(0)
	public raw_assignment(): Raw_assignmentContext {
		let _localctx: Raw_assignmentContext = new Raw_assignmentContext(this._ctx, this.state);
		this.enterRule(_localctx, 48, TSqlParser.RULE_raw_assignment);
		try {
			this.enterOuterAlt(_localctx, 1);
			{
			this.state = 249;
			this.name_ref();
			this.state = 250;
			this.match(TSqlParser.EQ);
			this.state = 251;
			this.expression(0);
			}
		}
		catch (re) {
			if (re instanceof RecognitionException) {
				_localctx.exception = re;
				this._errHandler.reportError(this, re);
				this._errHandler.recover(this, re);
			} else {
				throw re;
			}
		}
		finally {
			this.exitRule();
		}
		return _localctx;
	}
	// @RuleVersion(0)
	public delete_stmt(): Delete_stmtContext {
		let _localctx: Delete_stmtContext = new Delete_stmtContext(this._ctx, this.state);
		this.enterRule(_localctx, 50, TSqlParser.RULE_delete_stmt);
		let _la: number;
		try {
			this.enterOuterAlt(_localctx, 1);
			{
			this.state = 253;
			this.match(TSqlParser.DELETE);
			this.state = 255;
			this._errHandler.sync(this);
			_la = this._input.LA(1);
			if (_la === TSqlParser.FROM) {
				{
				this.state = 254;
				this.match(TSqlParser.FROM);
				}
			}

			this.state = 257;
			this.name_ref();
			this.state = 260;
			this._errHandler.sync(this);
			_la = this._input.LA(1);
			if (_la === TSqlParser.WHERE) {
				{
				this.state = 258;
				this.match(TSqlParser.WHERE);
				this.state = 259;
				this.expression(0);
				}
			}

			}
		}
		catch (re) {
			if (re instanceof RecognitionException) {
				_localctx.exception = re;
				this._errHandler.reportError(this, re);
				this._errHandler.recover(this, re);
			} else {
				throw re;
			}
		}
		finally {
			this.exitRule();
		}
		return _localctx;
	}

	public expression(): ExpressionContext;
	public expression(_p: number): ExpressionContext;
	// @RuleVersion(0)
	public expression(_p?: number): ExpressionContext {
		if (_p === undefined) {
			_p = 0;
		}

		let _parentctx: ParserRuleContext = this._ctx;
		let _parentState: number = this.state;
		let _localctx: ExpressionContext = new ExpressionContext(this._ctx, _parentState);
		let _prevctx: ExpressionContext = _localctx;
		let _startState: number = 52;
		this.enterRecursionRule(_localctx, 52, TSqlParser.RULE_expression, _p);
		let _la: number;
		try {
			let _alt: number;
			this.enterOuterAlt(_localctx, 1);
			{
			this.state = 270;
			this._errHandler.sync(this);
			switch (this._input.LA(1)) {
			case TSqlParser.NULL:
			case TSqlParser.DECIMAL_LITERAL:
			case TSqlParser.FLOAT_LITERAL:
			case TSqlParser.STRING_LITERAL:
			case TSqlParser.NSTRING_LITERAL:
				{
				this.state = 263;
				this.literal();
				}
				break;
			case TSqlParser.VAR:
				{
				this.state = 264;
				this.match(TSqlParser.VAR);
				}
				break;
			case TSqlParser.ID:
			case TSqlParser.BRACKET_ID:
				{
				this.state = 265;
				this.name_ref();
				}
				break;
			case TSqlParser.LPAREN:
				{
				this.state = 266;
				this.match(TSqlParser.LPAREN);
				this.state = 267;
				this.expression(0);
				this.state = 268;
				this.match(TSqlParser.RPAREN);
				}
				break;
			default:
				throw new NoViableAltException(this);
			}
			this._ctx._stop = this._input.tryLT(-1);
			this.state = 283;
			this._errHandler.sync(this);
			_alt = this.interpreter.adaptivePredict(this._input, 31, this._ctx);
			while (_alt !== 2 && _alt !== ATN.INVALID_ALT_NUMBER) {
				if (_alt === 1) {
					if (this._parseListeners != null) {
						this.triggerExitRuleEvent();
					}
					_prevctx = _localctx;
					{
					this.state = 281;
					this._errHandler.sync(this);
					switch ( this.interpreter.adaptivePredict(this._input, 30, this._ctx) ) {
					case 1:
						{
						_localctx = new ExpressionContext(_parentctx, _parentState);
						this.pushNewRecursionContext(_localctx, _startState, TSqlParser.RULE_expression);
						this.state = 272;
						if (!(this.precpred(this._ctx, 3))) {
							throw this.createFailedPredicateException("this.precpred(this._ctx, 3)");
						}
						this.state = 273;
						_la = this._input.LA(1);
						if (!(((((_la - 152)) & ~0x1F) === 0 && ((1 << (_la - 152)) & ((1 << (TSqlParser.PLUS - 152)) | (1 << (TSqlParser.MINUS - 152)) | (1 << (TSqlParser.STAR - 152)) | (1 << (TSqlParser.SLASH - 152)) | (1 << (TSqlParser.PERCENT_SIGN - 152)))) !== 0))) {
						this._errHandler.recoverInline(this);
						} else {
							if (this._input.LA(1) === Token.EOF) {
								this.matchedEOF = true;
							}

							this._errHandler.reportMatch(this);
							this.consume();
						}
						this.state = 274;
						this.expression(4);
						}
						break;

					case 2:
						{
						_localctx = new ExpressionContext(_parentctx, _parentState);
						this.pushNewRecursionContext(_localctx, _startState, TSqlParser.RULE_expression);
						this.state = 275;
						if (!(this.precpred(this._ctx, 2))) {
							throw this.createFailedPredicateException("this.precpred(this._ctx, 2)");
						}
						this.state = 276;
						_la = this._input.LA(1);
						if (!(((((_la - 146)) & ~0x1F) === 0 && ((1 << (_la - 146)) & ((1 << (TSqlParser.EQ - 146)) | (1 << (TSqlParser.NE - 146)) | (1 << (TSqlParser.LT - 146)) | (1 << (TSqlParser.GT - 146)) | (1 << (TSqlParser.LE - 146)) | (1 << (TSqlParser.GE - 146)))) !== 0))) {
						this._errHandler.recoverInline(this);
						} else {
							if (this._input.LA(1) === Token.EOF) {
								this.matchedEOF = true;
							}

							this._errHandler.reportMatch(this);
							this.consume();
						}
						this.state = 277;
						this.expression(3);
						}
						break;

					case 3:
						{
						_localctx = new ExpressionContext(_parentctx, _parentState);
						this.pushNewRecursionContext(_localctx, _startState, TSqlParser.RULE_expression);
						this.state = 278;
						if (!(this.precpred(this._ctx, 1))) {
							throw this.createFailedPredicateException("this.precpred(this._ctx, 1)");
						}
						this.state = 279;
						_la = this._input.LA(1);
						if (!(_la === TSqlParser.OR || _la === TSqlParser.AND)) {
						this._errHandler.recoverInline(this);
						} else {
							if (this._input.LA(1) === Token.EOF) {
								this.matchedEOF = true;
							}

							this._errHandler.reportMatch(this);
							this.consume();
						}
						this.state = 280;
						this.expression(2);
						}
						break;
					}
					}
				}
				this.state = 285;
				this._errHandler.sync(this);
				_alt = this.interpreter.adaptivePredict(this._input, 31, this._ctx);
			}
			}
		}
		catch (re) {
			if (re instanceof RecognitionException) {
				_localctx.exception = re;
				this._errHandler.reportError(this, re);
				this._errHandler.recover(this, re);
			} else {
				throw re;
			}
		}
		finally {
			this.unrollRecursionContexts(_parentctx);
		}
		return _localctx;
	}
	// @RuleVersion(0)
	public literal(): LiteralContext {
		let _localctx: LiteralContext = new LiteralContext(this._ctx, this.state);
		this.enterRule(_localctx, 54, TSqlParser.RULE_literal);
		let _la: number;
		try {
			this.enterOuterAlt(_localctx, 1);
			{
			this.state = 286;
			_la = this._input.LA(1);
			if (!(_la === TSqlParser.NULL || ((((_la - 159)) & ~0x1F) === 0 && ((1 << (_la - 159)) & ((1 << (TSqlParser.DECIMAL_LITERAL - 159)) | (1 << (TSqlParser.FLOAT_LITERAL - 159)) | (1 << (TSqlParser.STRING_LITERAL - 159)) | (1 << (TSqlParser.NSTRING_LITERAL - 159)))) !== 0))) {
			this._errHandler.recoverInline(this);
			} else {
				if (this._input.LA(1) === Token.EOF) {
					this.matchedEOF = true;
				}

				this._errHandler.reportMatch(this);
				this.consume();
			}
			}
		}
		catch (re) {
			if (re instanceof RecognitionException) {
				_localctx.exception = re;
				this._errHandler.reportError(this, re);
				this._errHandler.recover(this, re);
			} else {
				throw re;
			}
		}
		finally {
			this.exitRule();
		}
		return _localctx;
	}

	public sempred(_localctx: RuleContext, ruleIndex: number, predIndex: number): boolean {
		switch (ruleIndex) {
		case 26:
			return this.expression_sempred(_localctx as ExpressionContext, predIndex);
		}
		return true;
	}
	private expression_sempred(_localctx: ExpressionContext, predIndex: number): boolean {
		switch (predIndex) {
		case 0:
			return this.precpred(this._ctx, 3);

		case 1:
			return this.precpred(this._ctx, 2);

		case 2:
			return this.precpred(this._ctx, 1);
		}
		return true;
	}

	public static readonly _serializedATN: string =
		"\x03\uC91D\uCABA\u058D\uAFBA\u4F53\u0607\uEA8B\uC241\x03\xAF\u0123\x04" +
		"\x02\t\x02\x04\x03\t\x03\x04\x04\t\x04\x04\x05\t\x05\x04\x06\t\x06\x04" +
		"\x07\t\x07\x04\b\t\b\x04\t\t\t\x04\n\t\n\x04\v\t\v\x04\f\t\f\x04\r\t\r" +
		"\x04\x0E\t\x0E\x04\x0F\t\x0F\x04\x10\t\x10\x04\x11\t\x11\x04\x12\t\x12" +
		"\x04\x13\t\x13\x04\x14\t\x14\x04\x15\t\x15\x04\x16\t\x16\x04\x17\t\x17" +
		"\x04\x18\t\x18\x04\x19\t\x19\x04\x1A\t\x1A\x04\x1B\t\x1B\x04\x1C\t\x1C" +
		"\x04\x1D\t\x1D\x03\x02\x07\x02<\n\x02\f\x02\x0E\x02?\v\x02\x03\x02\x03" +
		"\x02\x03\x03\x03\x03\x05\x03E\n\x03\x03\x04\x03\x04\x03\x04\x05\x04J\n" +
		"\x04\x03\x04\x03\x04\x03\x04\x05\x04O\n\x04\x03\x04\x03\x04\x03\x04\x03" +
		"\x05\x03\x05\x03\x05\x05\x05W\n\x05\x03\x05\x03\x05\x05\x05[\n\x05\x03" +
		"\x06\x03\x06\x03\x06\x07\x06`\n\x06\f\x06\x0E\x06c\v\x06\x03\x07\x03\x07" +
		"\x03\x07\x05\x07h\n\x07\x03\b\x03\b\x03\b\x03\b\x03\b\x03\b\x05\bp\n\b" +
		"\x03\b\x03\b\x03\b\x03\b\x03\b\x05\bw\n\b\x03\t\x03\t\x07\t{\n\t\f\t\x0E" +
		"\t~\v\t\x03\t\x03\t\x03\n\x03\n\x03\n\x03\n\x03\n\x03\n\x03\n\x03\n\x03" +
		"\n\x05\n\x8B\n\n\x03\v\x03\v\x03\v\x03\v\x03\f\x03\f\x03\f\x03\f\x03\f" +
		"\x03\r\x03\r\x03\r\x03\r\x03\r\x05\r\x9B\n\r\x03\x0E\x03\x0E\x03\x0E\x03" +
		"\x0E\x03\x0F\x03\x0F\x05\x0F\xA3\n\x0F\x03\x10\x03\x10\x03\x10\x03\x10" +
		"\x05\x10\xA9\n\x10\x03\x10\x03\x10\x03\x10\x03\x10\x03\x10\x03\x11\x03" +
		"\x11\x03\x11\x03\x11\x05\x11\xB4\n\x11\x03\x12\x03\x12\x03\x12\x03\x12" +
		"\x05\x12\xBA\n\x12\x03\x12\x03\x12\x05\x12\xBE\n\x12\x03\x13\x03\x13\x03" +
		"\x13\x05\x13\xC3\n\x13\x03\x13\x05\x13\xC6\n\x13\x05\x13\xC8\n\x13\x03" +
		"\x14\x03\x14\x03\x15\x03\x15\x05\x15\xCE\n\x15\x03\x15\x03\x15\x03\x15" +
		"\x03\x15\x03\x15\x05\x15\xD5\n\x15\x03\x15\x03\x15\x03\x15\x03\x15\x03" +
		"\x15\x03\x16\x03\x16\x03\x16\x07\x16\xDF\n\x16\f\x16\x0E\x16\xE2\v\x16" +
		"\x03\x17\x03\x17\x03\x17\x07\x17\xE7\n\x17\f\x17\x0E\x17\xEA\v\x17\x03" +
		"\x18\x03\x18\x03\x18\x03\x18\x03\x18\x03\x18\x05\x18\xF2\n\x18\x03\x19" +
		"\x03\x19\x03\x19\x07\x19\xF7\n\x19\f\x19\x0E\x19\xFA\v\x19\x03\x1A\x03" +
		"\x1A\x03\x1A\x03\x1A\x03\x1B\x03\x1B\x05\x1B\u0102\n\x1B\x03\x1B\x03\x1B" +
		"\x03\x1B\x05\x1B\u0107\n\x1B\x03\x1C\x03\x1C\x03\x1C\x03\x1C\x03\x1C\x03" +
		"\x1C\x03\x1C\x03\x1C\x05\x1C\u0111\n\x1C\x03\x1C\x03\x1C\x03\x1C\x03\x1C" +
		"\x03\x1C\x03\x1C\x03\x1C\x03\x1C\x03\x1C\x07\x1C\u011C\n\x1C\f\x1C\x0E" +
		"\x1C\u011F\v\x1C\x03\x1D\x03\x1D\x03\x1D\x02\x02\x036\x1E\x02\x02\x04" +
		"\x02\x06\x02\b\x02\n\x02\f\x02\x0E\x02\x10\x02\x12\x02\x14\x02\x16\x02" +
		"\x18\x02\x1A\x02\x1C\x02\x1E\x02 \x02\"\x02$\x02&\x02(\x02*\x02,\x02." +
		"\x020\x022\x024\x026\x028\x02\x02\x0E\x03\x02\x06\x07\x04\x02\xA5\xA5" +
		"\xA7\xA7\x03\x02ST\x07\x02&(<=@AEE\x88\x88\x03\x02>?\x04\x02BD\x8D\x8D" +
		"\x03\x02\xA0\xA1\x03\x02\x1A\x1B\x03\x02\x9A\x9E\x03\x02\x94\x99\x04\x02" +
		"\x04\x04\x9F\x9F\x04\x02OO\xA1\xA4\x02\u0134\x02=\x03\x02\x02\x02\x04" +
		"D\x03\x02\x02\x02\x06F\x03\x02\x02\x02\bS\x03\x02\x02\x02\n\\\x03\x02" +
		"\x02\x02\fd\x03\x02\x02\x02\x0Ev\x03\x02\x02\x02\x10x\x03\x02\x02\x02" +
		"\x12\x8A\x03\x02\x02\x02\x14\x8C\x03\x02\x02\x02\x16\x90\x03\x02\x02\x02" +
		"\x18\x95\x03\x02\x02\x02\x1A\x9C\x03\x02\x02\x02\x1C\xA0\x03\x02\x02\x02" +
		"\x1E\xA4\x03\x02\x02\x02 \xB3\x03\x02\x02\x02\"\xB5\x03\x02\x02\x02$\xC7" +
		"\x03\x02\x02\x02&\xC9\x03\x02\x02\x02(\xCB\x03\x02\x02\x02*\xDB\x03\x02" +
		"\x02\x02,\xE3\x03\x02\x02\x02.\xEB\x03\x02\x02\x020\xF3\x03\x02\x02\x02" +
		"2\xFB\x03\x02\x02\x024\xFF\x03\x02\x02\x026\u0110\x03\x02\x02\x028\u0120" +
		"\x03\x02\x02\x02:<\x05\x04\x03\x02;:\x03\x02\x02\x02<?\x03\x02\x02\x02" +
		"=;\x03\x02\x02\x02=>\x03\x02\x02\x02>@\x03\x02\x02\x02?=\x03\x02\x02\x02" +
		"@A\x07\x02\x02\x03A\x03\x03\x02\x02\x02BE\x05\x06\x04\x02CE\x05\x12\n" +
		"\x02DB\x03\x02\x02\x02DC\x03\x02\x02\x02E\x05\x03\x02\x02\x02FI\x07\x03" +
		"\x02\x02GH\x07\x04\x02\x02HJ\x07\x05\x02\x02IG\x03\x02\x02\x02IJ\x03\x02" +
		"\x02\x02JK\x03\x02\x02\x02KL\t\x02\x02\x02LN\x05\b\x05\x02MO\x05\n\x06" +
		"\x02NM\x03\x02\x02\x02NO\x03\x02\x02\x02OP\x03\x02\x02\x02PQ\x07\b\x02" +
		"\x02QR\x05\x10\t\x02R\x07\x03\x02\x02\x02SV\t\x03\x02\x02TU\x07\xAC\x02" +
		"\x02UW\t\x03\x02\x02VT\x03\x02\x02\x02VW\x03\x02\x02\x02WZ\x03\x02\x02" +
		"\x02XY\x07\xAC\x02\x02Y[\t\x03\x02\x02ZX\x03\x02\x02\x02Z[\x03\x02\x02" +
		"\x02[\t\x03\x02\x02\x02\\a\x05\f\x07\x02]^\x07\xA8\x02\x02^`\x05\f\x07" +
		"\x02_]\x03\x02\x02\x02`c\x03\x02\x02\x02a_\x03\x02\x02\x02ab\x03\x02\x02" +
		"\x02b\v\x03\x02\x02\x02ca\x03\x02\x02\x02de\x07\xA6\x02\x02eg\x05\x0E" +
		"\b\x02fh\t\x04\x02\x02gf\x03\x02\x02\x02gh\x03\x02\x02\x02h\r\x03\x02" +
		"\x02\x02iw\t\x05\x02\x02jk\t\x06\x02\x02kl\x07\xAA\x02\x02lo\x07\xA1\x02" +
		"\x02mn\x07\xA8\x02\x02np\x07\xA1\x02\x02om\x03\x02\x02\x02op\x03\x02\x02" +
		"\x02pq\x03\x02\x02\x02qw\x07\xAB\x02\x02rs\t\x07\x02\x02st\x07\xAA\x02" +
		"\x02tu\t\b\x02\x02uw\x07\xAB\x02\x02vi\x03\x02\x02\x02vj\x03\x02\x02\x02" +
		"vr\x03\x02\x02\x02w\x0F\x03\x02\x02\x02x|\x07\t\x02\x02y{\x05\x12\n\x02" +
		"zy\x03\x02\x02\x02{~\x03\x02\x02\x02|z\x03\x02\x02\x02|}\x03\x02\x02\x02" +
		"}\x7F\x03\x02\x02\x02~|\x03\x02\x02\x02\x7F\x80\x07\n\x02\x02\x80\x11" +
		"\x03\x02\x02\x02\x81\x8B\x05\x10\t\x02\x82\x8B\x05\x14\v\x02\x83\x8B\x05" +
		"\x16\f\x02\x84\x8B\x05\x18\r\x02\x85\x8B\x05\x1A\x0E\x02\x86\x8B\x05\x1C" +
		"\x0F\x02\x87\x8B\x05\x1E\x10\x02\x88\x8B\x05 \x11\x02\x89\x8B\x07\xA9" +
		"\x02\x02\x8A\x81\x03\x02\x02\x02\x8A\x82\x03\x02\x02\x02\x8A\x83\x03\x02" +
		"\x02\x02\x8A\x84\x03\x02\x02\x02\x8A\x85\x03\x02\x02\x02\x8A\x86\x03\x02" +
		"\x02\x02\x8A\x87\x03\x02\x02\x02\x8A\x88\x03\x02\x02\x02\x8A\x89\x03\x02" +
		"\x02\x02\x8B\x13\x03\x02\x02\x02\x8C\x8D\x07\x0E\x02\x02\x8D\x8E\x07\x19" +
		"\x02\x02\x8E\x8F\t\t\x02\x02\x8F\x15\x03\x02\x02\x02\x90\x91\x07\x0E\x02" +
		"\x02\x91\x92\x07\xA6\x02\x02\x92\x93\x07\x94\x02\x02\x93\x94\x056\x1C" +
		"\x02\x94\x17\x03\x02\x02\x02\x95\x96\x07\v\x02\x02\x96\x97\x056\x1C\x02" +
		"\x97\x9A\x05\x10\t\x02\x98\x99\x07\f\x02\x02\x99\x9B\x05\x10\t\x02\x9A" +
		"\x98\x03\x02\x02\x02\x9A\x9B\x03\x02\x02\x02\x9B\x19\x03\x02\x02\x02\x9C" +
		"\x9D\x07\r\x02\x02\x9D\x9E\x056\x1C\x02\x9E\x9F\x05\x10\t\x02\x9F\x1B" +
		"\x03\x02\x02\x02\xA0\xA2\x07\x0F\x02\x02\xA1\xA3\x056\x1C\x02\xA2\xA1" +
		"\x03\x02\x02\x02\xA2\xA3\x03\x02\x02\x02\xA3\x1D\x03\x02\x02\x02\xA4\xA8" +
		"\x07\x10\x02\x02\xA5\xA9\x07\xA1\x02\x02\xA6\xA9\x07\xA6\x02\x02\xA7\xA9" +
		"\x056\x1C\x02\xA8\xA5\x03\x02\x02\x02\xA8\xA6\x03\x02\x02\x02\xA8\xA7" +
		"\x03\x02\x02\x02\xA9\xAA\x03\x02\x02\x02\xAA\xAB\x07\xA8\x02\x02\xAB\xAC" +
		"\x07\xA3\x02\x02\xAC\xAD\x07\xA8\x02\x02\xAD\xAE\x07\xA1\x02\x02\xAE\x1F" +
		"\x03\x02\x02\x02\xAF\xB4\x05\"\x12\x02\xB0\xB4\x05(\x15\x02\xB1\xB4\x05" +
		".\x18\x02\xB2\xB4\x054\x1B\x02\xB3\xAF\x03\x02\x02\x02\xB3\xB0\x03\x02" +
		"\x02\x02\xB3\xB1\x03\x02\x02\x02\xB3\xB2\x03\x02\x02\x02\xB4!\x03\x02" +
		"\x02\x02\xB5\xB6\x07\x11\x02\x02\xB6\xB9\x05$\x13\x02\xB7\xB8\x07\x15" +
		"\x02\x02\xB8\xBA\x05&\x14\x02\xB9\xB7\x03\x02\x02\x02\xB9\xBA\x03\x02" +
		"\x02\x02\xBA\xBD\x03\x02\x02\x02\xBB\xBC\x07\x16\x02\x02\xBC\xBE\x056" +
		"\x1C\x02\xBD\xBB\x03\x02\x02\x02\xBD\xBE\x03\x02\x02\x02\xBE#\x03\x02" +
		"\x02\x02\xBF\xC8\x07\x9C\x02\x02\xC0\xC5\x056\x1C\x02\xC1\xC3\x07\b\x02" +
		"\x02\xC2\xC1\x03\x02\x02\x02\xC2\xC3\x03\x02\x02\x02\xC3\xC4\x03\x02\x02" +
		"\x02\xC4\xC6\x07\xA5\x02\x02\xC5\xC2\x03\x02\x02\x02\xC5\xC6\x03\x02\x02" +
		"\x02\xC6\xC8\x03\x02\x02\x02\xC7\xBF\x03\x02\x02\x02\xC7\xC0\x03\x02\x02" +
		"\x02\xC8%\x03\x02\x02\x02\xC9\xCA\x05\b\x05\x02\xCA\'\x03\x02\x02\x02" +
		"\xCB\xCD\x07\x12\x02\x02\xCC\xCE\x07\x17\x02\x02\xCD\xCC\x03\x02\x02\x02" +
		"\xCD\xCE\x03\x02\x02\x02\xCE\xCF\x03\x02\x02\x02\xCF\xD4\x05\b\x05\x02" +
		"\xD0\xD1\x07\xAA\x02\x02\xD1\xD2\x05*\x16\x02\xD2\xD3\x07\xAB\x02\x02" +
		"\xD3\xD5\x03\x02\x02\x02\xD4\xD0\x03\x02\x02\x02\xD4\xD5\x03\x02\x02\x02" +
		"\xD5\xD6\x03\x02\x02\x02\xD6\xD7\x07\x18\x02\x02\xD7\xD8\x07\xAA\x02\x02" +
		"\xD8\xD9\x05,\x17\x02\xD9\xDA\x07\xAB\x02\x02\xDA)\x03\x02\x02\x02\xDB" +
		"\xE0\x05\b\x05\x02\xDC\xDD\x07\xA8\x02\x02\xDD\xDF\x05\b\x05\x02\xDE\xDC" +
		"\x03\x02\x02\x02\xDF\xE2\x03\x02\x02\x02\xE0\xDE\x03\x02\x02\x02\xE0\xE1" +
		"\x03\x02\x02\x02\xE1+\x03\x02\x02\x02\xE2\xE0\x03\x02\x02\x02\xE3\xE8" +
		"\x056\x1C\x02\xE4\xE5\x07\xA8\x02\x02\xE5\xE7\x056\x1C\x02\xE6\xE4\x03" +
		"\x02\x02\x02\xE7\xEA\x03\x02\x02\x02\xE8\xE6\x03\x02\x02\x02\xE8\xE9\x03" +
		"\x02\x02\x02\xE9-\x03\x02\x02\x02\xEA\xE8\x03\x02\x02\x02\xEB\xEC\x07" +
		"\x13\x02\x02\xEC\xED\x05\b\x05\x02\xED\xEE\x07\x0E\x02\x02\xEE\xF1\x05" +
		"0\x19\x02\xEF\xF0\x07\x16\x02\x02\xF0\xF2\x056\x1C\x02\xF1\xEF\x03\x02" +
		"\x02\x02\xF1\xF2\x03\x02\x02\x02\xF2/\x03\x02\x02\x02\xF3\xF8\x052\x1A" +
		"\x02\xF4\xF5\x07\xA8\x02\x02\xF5\xF7\x052\x1A\x02\xF6\xF4\x03\x02\x02" +
		"\x02\xF7\xFA\x03\x02\x02\x02\xF8\xF6\x03\x02\x02\x02\xF8\xF9\x03\x02\x02" +
		"\x02\xF91\x03\x02\x02\x02\xFA\xF8\x03\x02\x02\x02\xFB\xFC\x05\b\x05\x02" +
		"\xFC\xFD\x07\x94\x02\x02\xFD\xFE\x056\x1C\x02\xFE3\x03\x02\x02\x02\xFF" +
		"\u0101\x07\x14\x02\x02\u0100\u0102\x07\x15\x02\x02\u0101\u0100\x03\x02" +
		"\x02\x02\u0101\u0102\x03\x02\x02\x02\u0102\u0103\x03\x02\x02\x02\u0103" +
		"\u0106\x05\b\x05\x02\u0104\u0105\x07\x16\x02\x02\u0105\u0107\x056\x1C" +
		"\x02\u0106\u0104\x03\x02\x02\x02\u0106\u0107\x03\x02\x02\x02\u01075\x03" +
		"\x02\x02\x02\u0108\u0109\b\x1C\x01\x02\u0109\u0111\x058\x1D\x02\u010A" +
		"\u0111\x07\xA6\x02\x02\u010B\u0111\x05\b\x05\x02\u010C\u010D\x07\xAA\x02" +
		"\x02\u010D\u010E\x056\x1C\x02\u010E\u010F\x07\xAB\x02\x02\u010F\u0111" +
		"\x03\x02\x02\x02\u0110\u0108\x03\x02\x02\x02\u0110\u010A\x03\x02\x02\x02" +
		"\u0110\u010B\x03\x02\x02\x02\u0110\u010C\x03\x02\x02\x02\u0111\u011D\x03" +
		"\x02\x02\x02\u0112\u0113\f\x05\x02\x02\u0113\u0114\t\n\x02\x02\u0114\u011C" +
		"\x056\x1C\x06\u0115\u0116\f\x04\x02\x02\u0116\u0117\t\v\x02\x02\u0117" +
		"\u011C\x056\x1C\x05\u0118\u0119\f\x03\x02\x02\u0119\u011A\t\f\x02\x02" +
		"\u011A\u011C\x056\x1C\x04\u011B\u0112\x03\x02\x02\x02\u011B\u0115\x03" +
		"\x02\x02\x02\u011B\u0118\x03\x02\x02\x02\u011C\u011F\x03\x02\x02\x02\u011D" +
		"\u011B\x03\x02\x02\x02\u011D\u011E\x03\x02\x02\x02\u011E7\x03\x02\x02" +
		"\x02\u011F\u011D\x03\x02\x02\x02\u0120\u0121\t\r\x02\x02\u01219\x03\x02" +
		"\x02\x02\"=DINVZagov|\x8A\x9A\xA2\xA8\xB3\xB9\xBD\xC2\xC5\xC7\xCD\xD4" +
		"\xE0\xE8\xF1\xF8\u0101\u0106\u0110\u011B\u011D";
	public static __ATN: ATN;
	public static get _ATN(): ATN {
		if (!TSqlParser.__ATN) {
			TSqlParser.__ATN = new ATNDeserializer().deserialize(Utils.toCharArray(TSqlParser._serializedATN));
		}

		return TSqlParser.__ATN;
	}

}

export class Tsql_fileContext extends ParserRuleContext {
	public EOF(): TerminalNode { return this.getToken(TSqlParser.EOF, 0); }
	public batch(): BatchContext[];
	public batch(i: number): BatchContext;
	public batch(i?: number): BatchContext | BatchContext[] {
		if (i === undefined) {
			return this.getRuleContexts(BatchContext);
		} else {
			return this.getRuleContext(i, BatchContext);
		}
	}
	constructor(parent: ParserRuleContext | undefined, invokingState: number) {
		super(parent, invokingState);
	}
	// @Override
	public get ruleIndex(): number { return TSqlParser.RULE_tsql_file; }
	// @Override
	public enterRule(listener: TSqlParserListener): void {
		if (listener.enterTsql_file) {
			listener.enterTsql_file(this);
		}
	}
	// @Override
	public exitRule(listener: TSqlParserListener): void {
		if (listener.exitTsql_file) {
			listener.exitTsql_file(this);
		}
	}
	// @Override
	public accept<Result>(visitor: TSqlParserVisitor<Result>): Result {
		if (visitor.visitTsql_file) {
			return visitor.visitTsql_file(this);
		} else {
			return visitor.visitChildren(this);
		}
	}
}


export class BatchContext extends ParserRuleContext {
	public create_procedure_stmt(): Create_procedure_stmtContext | undefined {
		return this.tryGetRuleContext(0, Create_procedure_stmtContext);
	}
	public statement(): StatementContext | undefined {
		return this.tryGetRuleContext(0, StatementContext);
	}
	constructor(parent: ParserRuleContext | undefined, invokingState: number) {
		super(parent, invokingState);
	}
	// @Override
	public get ruleIndex(): number { return TSqlParser.RULE_batch; }
	// @Override
	public enterRule(listener: TSqlParserListener): void {
		if (listener.enterBatch) {
			listener.enterBatch(this);
		}
	}
	// @Override
	public exitRule(listener: TSqlParserListener): void {
		if (listener.exitBatch) {
			listener.exitBatch(this);
		}
	}
	// @Override
	public accept<Result>(visitor: TSqlParserVisitor<Result>): Result {
		if (visitor.visitBatch) {
			return visitor.visitBatch(this);
		} else {
			return visitor.visitChildren(this);
		}
	}
}


export class Create_procedure_stmtContext extends ParserRuleContext {
	public CREATE(): TerminalNode { return this.getToken(TSqlParser.CREATE, 0); }
	public name_ref(): Name_refContext {
		return this.getRuleContext(0, Name_refContext);
	}
	public AS(): TerminalNode { return this.getToken(TSqlParser.AS, 0); }
	public block(): BlockContext {
		return this.getRuleContext(0, BlockContext);
	}
	public PROCEDURE(): TerminalNode | undefined { return this.tryGetToken(TSqlParser.PROCEDURE, 0); }
	public PROC(): TerminalNode | undefined { return this.tryGetToken(TSqlParser.PROC, 0); }
	public OR(): TerminalNode | undefined { return this.tryGetToken(TSqlParser.OR, 0); }
	public ALTER(): TerminalNode | undefined { return this.tryGetToken(TSqlParser.ALTER, 0); }
	public param_list(): Param_listContext | undefined {
		return this.tryGetRuleContext(0, Param_listContext);
	}
	constructor(parent: ParserRuleContext | undefined, invokingState: number) {
		super(parent, invokingState);
	}
	// @Override
	public get ruleIndex(): number { return TSqlParser.RULE_create_procedure_stmt; }
	// @Override
	public enterRule(listener: TSqlParserListener): void {
		if (listener.enterCreate_procedure_stmt) {
			listener.enterCreate_procedure_stmt(this);
		}
	}
	// @Override
	public exitRule(listener: TSqlParserListener): void {
		if (listener.exitCreate_procedure_stmt) {
			listener.exitCreate_procedure_stmt(this);
		}
	}
	// @Override
	public accept<Result>(visitor: TSqlParserVisitor<Result>): Result {
		if (visitor.visitCreate_procedure_stmt) {
			return visitor.visitCreate_procedure_stmt(this);
		} else {
			return visitor.visitChildren(this);
		}
	}
}


export class Name_refContext extends ParserRuleContext {
	public ID(): TerminalNode[];
	public ID(i: number): TerminalNode;
	public ID(i?: number): TerminalNode | TerminalNode[] {
		if (i === undefined) {
			return this.getTokens(TSqlParser.ID);
		} else {
			return this.getToken(TSqlParser.ID, i);
		}
	}
	public BRACKET_ID(): TerminalNode[];
	public BRACKET_ID(i: number): TerminalNode;
	public BRACKET_ID(i?: number): TerminalNode | TerminalNode[] {
		if (i === undefined) {
			return this.getTokens(TSqlParser.BRACKET_ID);
		} else {
			return this.getToken(TSqlParser.BRACKET_ID, i);
		}
	}
	public DOT(): TerminalNode[];
	public DOT(i: number): TerminalNode;
	public DOT(i?: number): TerminalNode | TerminalNode[] {
		if (i === undefined) {
			return this.getTokens(TSqlParser.DOT);
		} else {
			return this.getToken(TSqlParser.DOT, i);
		}
	}
	constructor(parent: ParserRuleContext | undefined, invokingState: number) {
		super(parent, invokingState);
	}
	// @Override
	public get ruleIndex(): number { return TSqlParser.RULE_name_ref; }
	// @Override
	public enterRule(listener: TSqlParserListener): void {
		if (listener.enterName_ref) {
			listener.enterName_ref(this);
		}
	}
	// @Override
	public exitRule(listener: TSqlParserListener): void {
		if (listener.exitName_ref) {
			listener.exitName_ref(this);
		}
	}
	// @Override
	public accept<Result>(visitor: TSqlParserVisitor<Result>): Result {
		if (visitor.visitName_ref) {
			return visitor.visitName_ref(this);
		} else {
			return visitor.visitChildren(this);
		}
	}
}


export class Param_listContext extends ParserRuleContext {
	public param(): ParamContext[];
	public param(i: number): ParamContext;
	public param(i?: number): ParamContext | ParamContext[] {
		if (i === undefined) {
			return this.getRuleContexts(ParamContext);
		} else {
			return this.getRuleContext(i, ParamContext);
		}
	}
	public COMMA(): TerminalNode[];
	public COMMA(i: number): TerminalNode;
	public COMMA(i?: number): TerminalNode | TerminalNode[] {
		if (i === undefined) {
			return this.getTokens(TSqlParser.COMMA);
		} else {
			return this.getToken(TSqlParser.COMMA, i);
		}
	}
	constructor(parent: ParserRuleContext | undefined, invokingState: number) {
		super(parent, invokingState);
	}
	// @Override
	public get ruleIndex(): number { return TSqlParser.RULE_param_list; }
	// @Override
	public enterRule(listener: TSqlParserListener): void {
		if (listener.enterParam_list) {
			listener.enterParam_list(this);
		}
	}
	// @Override
	public exitRule(listener: TSqlParserListener): void {
		if (listener.exitParam_list) {
			listener.exitParam_list(this);
		}
	}
	// @Override
	public accept<Result>(visitor: TSqlParserVisitor<Result>): Result {
		if (visitor.visitParam_list) {
			return visitor.visitParam_list(this);
		} else {
			return visitor.visitChildren(this);
		}
	}
}


export class ParamContext extends ParserRuleContext {
	public VAR(): TerminalNode { return this.getToken(TSqlParser.VAR, 0); }
	public data_type(): Data_typeContext {
		return this.getRuleContext(0, Data_typeContext);
	}
	public OUTPUT(): TerminalNode | undefined { return this.tryGetToken(TSqlParser.OUTPUT, 0); }
	public OUT(): TerminalNode | undefined { return this.tryGetToken(TSqlParser.OUT, 0); }
	constructor(parent: ParserRuleContext | undefined, invokingState: number) {
		super(parent, invokingState);
	}
	// @Override
	public get ruleIndex(): number { return TSqlParser.RULE_param; }
	// @Override
	public enterRule(listener: TSqlParserListener): void {
		if (listener.enterParam) {
			listener.enterParam(this);
		}
	}
	// @Override
	public exitRule(listener: TSqlParserListener): void {
		if (listener.exitParam) {
			listener.exitParam(this);
		}
	}
	// @Override
	public accept<Result>(visitor: TSqlParserVisitor<Result>): Result {
		if (visitor.visitParam) {
			return visitor.visitParam(this);
		} else {
			return visitor.visitChildren(this);
		}
	}
}


export class Data_typeContext extends ParserRuleContext {
	public INT(): TerminalNode | undefined { return this.tryGetToken(TSqlParser.INT, 0); }
	public BIGINT(): TerminalNode | undefined { return this.tryGetToken(TSqlParser.BIGINT, 0); }
	public FLOAT(): TerminalNode | undefined { return this.tryGetToken(TSqlParser.FLOAT, 0); }
	public REAL(): TerminalNode | undefined { return this.tryGetToken(TSqlParser.REAL, 0); }
	public BIT(): TerminalNode | undefined { return this.tryGetToken(TSqlParser.BIT, 0); }
	public DATE(): TerminalNode | undefined { return this.tryGetToken(TSqlParser.DATE, 0); }
	public DATETIME2(): TerminalNode | undefined { return this.tryGetToken(TSqlParser.DATETIME2, 0); }
	public DATETIMEOFFSET(): TerminalNode | undefined { return this.tryGetToken(TSqlParser.DATETIMEOFFSET, 0); }
	public UNIQUEIDENTIFIER(): TerminalNode | undefined { return this.tryGetToken(TSqlParser.UNIQUEIDENTIFIER, 0); }
	public LPAREN(): TerminalNode | undefined { return this.tryGetToken(TSqlParser.LPAREN, 0); }
	public DECIMAL_LITERAL(): TerminalNode[];
	public DECIMAL_LITERAL(i: number): TerminalNode;
	public DECIMAL_LITERAL(i?: number): TerminalNode | TerminalNode[] {
		if (i === undefined) {
			return this.getTokens(TSqlParser.DECIMAL_LITERAL);
		} else {
			return this.getToken(TSqlParser.DECIMAL_LITERAL, i);
		}
	}
	public RPAREN(): TerminalNode | undefined { return this.tryGetToken(TSqlParser.RPAREN, 0); }
	public DECIMAL(): TerminalNode | undefined { return this.tryGetToken(TSqlParser.DECIMAL, 0); }
	public NUMERIC(): TerminalNode | undefined { return this.tryGetToken(TSqlParser.NUMERIC, 0); }
	public COMMA(): TerminalNode | undefined { return this.tryGetToken(TSqlParser.COMMA, 0); }
	public NVARCHAR(): TerminalNode | undefined { return this.tryGetToken(TSqlParser.NVARCHAR, 0); }
	public VARCHAR(): TerminalNode | undefined { return this.tryGetToken(TSqlParser.VARCHAR, 0); }
	public CHAR(): TerminalNode | undefined { return this.tryGetToken(TSqlParser.CHAR, 0); }
	public VARBINARY(): TerminalNode | undefined { return this.tryGetToken(TSqlParser.VARBINARY, 0); }
	public MAX(): TerminalNode | undefined { return this.tryGetToken(TSqlParser.MAX, 0); }
	constructor(parent: ParserRuleContext | undefined, invokingState: number) {
		super(parent, invokingState);
	}
	// @Override
	public get ruleIndex(): number { return TSqlParser.RULE_data_type; }
	// @Override
	public enterRule(listener: TSqlParserListener): void {
		if (listener.enterData_type) {
			listener.enterData_type(this);
		}
	}
	// @Override
	public exitRule(listener: TSqlParserListener): void {
		if (listener.exitData_type) {
			listener.exitData_type(this);
		}
	}
	// @Override
	public accept<Result>(visitor: TSqlParserVisitor<Result>): Result {
		if (visitor.visitData_type) {
			return visitor.visitData_type(this);
		} else {
			return visitor.visitChildren(this);
		}
	}
}


export class BlockContext extends ParserRuleContext {
	public BEGIN(): TerminalNode { return this.getToken(TSqlParser.BEGIN, 0); }
	public END(): TerminalNode { return this.getToken(TSqlParser.END, 0); }
	public statement(): StatementContext[];
	public statement(i: number): StatementContext;
	public statement(i?: number): StatementContext | StatementContext[] {
		if (i === undefined) {
			return this.getRuleContexts(StatementContext);
		} else {
			return this.getRuleContext(i, StatementContext);
		}
	}
	constructor(parent: ParserRuleContext | undefined, invokingState: number) {
		super(parent, invokingState);
	}
	// @Override
	public get ruleIndex(): number { return TSqlParser.RULE_block; }
	// @Override
	public enterRule(listener: TSqlParserListener): void {
		if (listener.enterBlock) {
			listener.enterBlock(this);
		}
	}
	// @Override
	public exitRule(listener: TSqlParserListener): void {
		if (listener.exitBlock) {
			listener.exitBlock(this);
		}
	}
	// @Override
	public accept<Result>(visitor: TSqlParserVisitor<Result>): Result {
		if (visitor.visitBlock) {
			return visitor.visitBlock(this);
		} else {
			return visitor.visitChildren(this);
		}
	}
}


export class StatementContext extends ParserRuleContext {
	public block(): BlockContext | undefined {
		return this.tryGetRuleContext(0, BlockContext);
	}
	public set_nocount_stmt(): Set_nocount_stmtContext | undefined {
		return this.tryGetRuleContext(0, Set_nocount_stmtContext);
	}
	public assignment_stmt(): Assignment_stmtContext | undefined {
		return this.tryGetRuleContext(0, Assignment_stmtContext);
	}
	public if_stmt(): If_stmtContext | undefined {
		return this.tryGetRuleContext(0, If_stmtContext);
	}
	public while_stmt(): While_stmtContext | undefined {
		return this.tryGetRuleContext(0, While_stmtContext);
	}
	public return_stmt(): Return_stmtContext | undefined {
		return this.tryGetRuleContext(0, Return_stmtContext);
	}
	public throw_stmt(): Throw_stmtContext | undefined {
		return this.tryGetRuleContext(0, Throw_stmtContext);
	}
	public dml_stmt(): Dml_stmtContext | undefined {
		return this.tryGetRuleContext(0, Dml_stmtContext);
	}
	public SEMICOLON(): TerminalNode | undefined { return this.tryGetToken(TSqlParser.SEMICOLON, 0); }
	constructor(parent: ParserRuleContext | undefined, invokingState: number) {
		super(parent, invokingState);
	}
	// @Override
	public get ruleIndex(): number { return TSqlParser.RULE_statement; }
	// @Override
	public enterRule(listener: TSqlParserListener): void {
		if (listener.enterStatement) {
			listener.enterStatement(this);
		}
	}
	// @Override
	public exitRule(listener: TSqlParserListener): void {
		if (listener.exitStatement) {
			listener.exitStatement(this);
		}
	}
	// @Override
	public accept<Result>(visitor: TSqlParserVisitor<Result>): Result {
		if (visitor.visitStatement) {
			return visitor.visitStatement(this);
		} else {
			return visitor.visitChildren(this);
		}
	}
}


export class Set_nocount_stmtContext extends ParserRuleContext {
	public SET(): TerminalNode { return this.getToken(TSqlParser.SET, 0); }
	public NOCOUNT(): TerminalNode { return this.getToken(TSqlParser.NOCOUNT, 0); }
	public ON(): TerminalNode | undefined { return this.tryGetToken(TSqlParser.ON, 0); }
	public OFF(): TerminalNode | undefined { return this.tryGetToken(TSqlParser.OFF, 0); }
	constructor(parent: ParserRuleContext | undefined, invokingState: number) {
		super(parent, invokingState);
	}
	// @Override
	public get ruleIndex(): number { return TSqlParser.RULE_set_nocount_stmt; }
	// @Override
	public enterRule(listener: TSqlParserListener): void {
		if (listener.enterSet_nocount_stmt) {
			listener.enterSet_nocount_stmt(this);
		}
	}
	// @Override
	public exitRule(listener: TSqlParserListener): void {
		if (listener.exitSet_nocount_stmt) {
			listener.exitSet_nocount_stmt(this);
		}
	}
	// @Override
	public accept<Result>(visitor: TSqlParserVisitor<Result>): Result {
		if (visitor.visitSet_nocount_stmt) {
			return visitor.visitSet_nocount_stmt(this);
		} else {
			return visitor.visitChildren(this);
		}
	}
}


export class Assignment_stmtContext extends ParserRuleContext {
	public SET(): TerminalNode { return this.getToken(TSqlParser.SET, 0); }
	public VAR(): TerminalNode { return this.getToken(TSqlParser.VAR, 0); }
	public EQ(): TerminalNode { return this.getToken(TSqlParser.EQ, 0); }
	public expression(): ExpressionContext {
		return this.getRuleContext(0, ExpressionContext);
	}
	constructor(parent: ParserRuleContext | undefined, invokingState: number) {
		super(parent, invokingState);
	}
	// @Override
	public get ruleIndex(): number { return TSqlParser.RULE_assignment_stmt; }
	// @Override
	public enterRule(listener: TSqlParserListener): void {
		if (listener.enterAssignment_stmt) {
			listener.enterAssignment_stmt(this);
		}
	}
	// @Override
	public exitRule(listener: TSqlParserListener): void {
		if (listener.exitAssignment_stmt) {
			listener.exitAssignment_stmt(this);
		}
	}
	// @Override
	public accept<Result>(visitor: TSqlParserVisitor<Result>): Result {
		if (visitor.visitAssignment_stmt) {
			return visitor.visitAssignment_stmt(this);
		} else {
			return visitor.visitChildren(this);
		}
	}
}


export class If_stmtContext extends ParserRuleContext {
	public IF(): TerminalNode { return this.getToken(TSqlParser.IF, 0); }
	public expression(): ExpressionContext {
		return this.getRuleContext(0, ExpressionContext);
	}
	public block(): BlockContext[];
	public block(i: number): BlockContext;
	public block(i?: number): BlockContext | BlockContext[] {
		if (i === undefined) {
			return this.getRuleContexts(BlockContext);
		} else {
			return this.getRuleContext(i, BlockContext);
		}
	}
	public ELSE(): TerminalNode | undefined { return this.tryGetToken(TSqlParser.ELSE, 0); }
	constructor(parent: ParserRuleContext | undefined, invokingState: number) {
		super(parent, invokingState);
	}
	// @Override
	public get ruleIndex(): number { return TSqlParser.RULE_if_stmt; }
	// @Override
	public enterRule(listener: TSqlParserListener): void {
		if (listener.enterIf_stmt) {
			listener.enterIf_stmt(this);
		}
	}
	// @Override
	public exitRule(listener: TSqlParserListener): void {
		if (listener.exitIf_stmt) {
			listener.exitIf_stmt(this);
		}
	}
	// @Override
	public accept<Result>(visitor: TSqlParserVisitor<Result>): Result {
		if (visitor.visitIf_stmt) {
			return visitor.visitIf_stmt(this);
		} else {
			return visitor.visitChildren(this);
		}
	}
}


export class While_stmtContext extends ParserRuleContext {
	public WHILE(): TerminalNode { return this.getToken(TSqlParser.WHILE, 0); }
	public expression(): ExpressionContext {
		return this.getRuleContext(0, ExpressionContext);
	}
	public block(): BlockContext {
		return this.getRuleContext(0, BlockContext);
	}
	constructor(parent: ParserRuleContext | undefined, invokingState: number) {
		super(parent, invokingState);
	}
	// @Override
	public get ruleIndex(): number { return TSqlParser.RULE_while_stmt; }
	// @Override
	public enterRule(listener: TSqlParserListener): void {
		if (listener.enterWhile_stmt) {
			listener.enterWhile_stmt(this);
		}
	}
	// @Override
	public exitRule(listener: TSqlParserListener): void {
		if (listener.exitWhile_stmt) {
			listener.exitWhile_stmt(this);
		}
	}
	// @Override
	public accept<Result>(visitor: TSqlParserVisitor<Result>): Result {
		if (visitor.visitWhile_stmt) {
			return visitor.visitWhile_stmt(this);
		} else {
			return visitor.visitChildren(this);
		}
	}
}


export class Return_stmtContext extends ParserRuleContext {
	public RETURN(): TerminalNode { return this.getToken(TSqlParser.RETURN, 0); }
	public expression(): ExpressionContext | undefined {
		return this.tryGetRuleContext(0, ExpressionContext);
	}
	constructor(parent: ParserRuleContext | undefined, invokingState: number) {
		super(parent, invokingState);
	}
	// @Override
	public get ruleIndex(): number { return TSqlParser.RULE_return_stmt; }
	// @Override
	public enterRule(listener: TSqlParserListener): void {
		if (listener.enterReturn_stmt) {
			listener.enterReturn_stmt(this);
		}
	}
	// @Override
	public exitRule(listener: TSqlParserListener): void {
		if (listener.exitReturn_stmt) {
			listener.exitReturn_stmt(this);
		}
	}
	// @Override
	public accept<Result>(visitor: TSqlParserVisitor<Result>): Result {
		if (visitor.visitReturn_stmt) {
			return visitor.visitReturn_stmt(this);
		} else {
			return visitor.visitChildren(this);
		}
	}
}


export class Throw_stmtContext extends ParserRuleContext {
	public THROW(): TerminalNode { return this.getToken(TSqlParser.THROW, 0); }
	public COMMA(): TerminalNode[];
	public COMMA(i: number): TerminalNode;
	public COMMA(i?: number): TerminalNode | TerminalNode[] {
		if (i === undefined) {
			return this.getTokens(TSqlParser.COMMA);
		} else {
			return this.getToken(TSqlParser.COMMA, i);
		}
	}
	public STRING_LITERAL(): TerminalNode { return this.getToken(TSqlParser.STRING_LITERAL, 0); }
	public DECIMAL_LITERAL(): TerminalNode[];
	public DECIMAL_LITERAL(i: number): TerminalNode;
	public DECIMAL_LITERAL(i?: number): TerminalNode | TerminalNode[] {
		if (i === undefined) {
			return this.getTokens(TSqlParser.DECIMAL_LITERAL);
		} else {
			return this.getToken(TSqlParser.DECIMAL_LITERAL, i);
		}
	}
	public VAR(): TerminalNode | undefined { return this.tryGetToken(TSqlParser.VAR, 0); }
	public expression(): ExpressionContext | undefined {
		return this.tryGetRuleContext(0, ExpressionContext);
	}
	constructor(parent: ParserRuleContext | undefined, invokingState: number) {
		super(parent, invokingState);
	}
	// @Override
	public get ruleIndex(): number { return TSqlParser.RULE_throw_stmt; }
	// @Override
	public enterRule(listener: TSqlParserListener): void {
		if (listener.enterThrow_stmt) {
			listener.enterThrow_stmt(this);
		}
	}
	// @Override
	public exitRule(listener: TSqlParserListener): void {
		if (listener.exitThrow_stmt) {
			listener.exitThrow_stmt(this);
		}
	}
	// @Override
	public accept<Result>(visitor: TSqlParserVisitor<Result>): Result {
		if (visitor.visitThrow_stmt) {
			return visitor.visitThrow_stmt(this);
		} else {
			return visitor.visitChildren(this);
		}
	}
}


export class Dml_stmtContext extends ParserRuleContext {
	public select_stmt(): Select_stmtContext | undefined {
		return this.tryGetRuleContext(0, Select_stmtContext);
	}
	public insert_stmt(): Insert_stmtContext | undefined {
		return this.tryGetRuleContext(0, Insert_stmtContext);
	}
	public update_stmt(): Update_stmtContext | undefined {
		return this.tryGetRuleContext(0, Update_stmtContext);
	}
	public delete_stmt(): Delete_stmtContext | undefined {
		return this.tryGetRuleContext(0, Delete_stmtContext);
	}
	constructor(parent: ParserRuleContext | undefined, invokingState: number) {
		super(parent, invokingState);
	}
	// @Override
	public get ruleIndex(): number { return TSqlParser.RULE_dml_stmt; }
	// @Override
	public enterRule(listener: TSqlParserListener): void {
		if (listener.enterDml_stmt) {
			listener.enterDml_stmt(this);
		}
	}
	// @Override
	public exitRule(listener: TSqlParserListener): void {
		if (listener.exitDml_stmt) {
			listener.exitDml_stmt(this);
		}
	}
	// @Override
	public accept<Result>(visitor: TSqlParserVisitor<Result>): Result {
		if (visitor.visitDml_stmt) {
			return visitor.visitDml_stmt(this);
		} else {
			return visitor.visitChildren(this);
		}
	}
}


export class Select_stmtContext extends ParserRuleContext {
	public SELECT(): TerminalNode { return this.getToken(TSqlParser.SELECT, 0); }
	public select_list(): Select_listContext {
		return this.getRuleContext(0, Select_listContext);
	}
	public FROM(): TerminalNode | undefined { return this.tryGetToken(TSqlParser.FROM, 0); }
	public table_source(): Table_sourceContext | undefined {
		return this.tryGetRuleContext(0, Table_sourceContext);
	}
	public WHERE(): TerminalNode | undefined { return this.tryGetToken(TSqlParser.WHERE, 0); }
	public expression(): ExpressionContext | undefined {
		return this.tryGetRuleContext(0, ExpressionContext);
	}
	constructor(parent: ParserRuleContext | undefined, invokingState: number) {
		super(parent, invokingState);
	}
	// @Override
	public get ruleIndex(): number { return TSqlParser.RULE_select_stmt; }
	// @Override
	public enterRule(listener: TSqlParserListener): void {
		if (listener.enterSelect_stmt) {
			listener.enterSelect_stmt(this);
		}
	}
	// @Override
	public exitRule(listener: TSqlParserListener): void {
		if (listener.exitSelect_stmt) {
			listener.exitSelect_stmt(this);
		}
	}
	// @Override
	public accept<Result>(visitor: TSqlParserVisitor<Result>): Result {
		if (visitor.visitSelect_stmt) {
			return visitor.visitSelect_stmt(this);
		} else {
			return visitor.visitChildren(this);
		}
	}
}


export class Select_listContext extends ParserRuleContext {
	public STAR(): TerminalNode | undefined { return this.tryGetToken(TSqlParser.STAR, 0); }
	public expression(): ExpressionContext | undefined {
		return this.tryGetRuleContext(0, ExpressionContext);
	}
	public ID(): TerminalNode | undefined { return this.tryGetToken(TSqlParser.ID, 0); }
	public AS(): TerminalNode | undefined { return this.tryGetToken(TSqlParser.AS, 0); }
	constructor(parent: ParserRuleContext | undefined, invokingState: number) {
		super(parent, invokingState);
	}
	// @Override
	public get ruleIndex(): number { return TSqlParser.RULE_select_list; }
	// @Override
	public enterRule(listener: TSqlParserListener): void {
		if (listener.enterSelect_list) {
			listener.enterSelect_list(this);
		}
	}
	// @Override
	public exitRule(listener: TSqlParserListener): void {
		if (listener.exitSelect_list) {
			listener.exitSelect_list(this);
		}
	}
	// @Override
	public accept<Result>(visitor: TSqlParserVisitor<Result>): Result {
		if (visitor.visitSelect_list) {
			return visitor.visitSelect_list(this);
		} else {
			return visitor.visitChildren(this);
		}
	}
}


export class Table_sourceContext extends ParserRuleContext {
	public name_ref(): Name_refContext {
		return this.getRuleContext(0, Name_refContext);
	}
	constructor(parent: ParserRuleContext | undefined, invokingState: number) {
		super(parent, invokingState);
	}
	// @Override
	public get ruleIndex(): number { return TSqlParser.RULE_table_source; }
	// @Override
	public enterRule(listener: TSqlParserListener): void {
		if (listener.enterTable_source) {
			listener.enterTable_source(this);
		}
	}
	// @Override
	public exitRule(listener: TSqlParserListener): void {
		if (listener.exitTable_source) {
			listener.exitTable_source(this);
		}
	}
	// @Override
	public accept<Result>(visitor: TSqlParserVisitor<Result>): Result {
		if (visitor.visitTable_source) {
			return visitor.visitTable_source(this);
		} else {
			return visitor.visitChildren(this);
		}
	}
}


export class Insert_stmtContext extends ParserRuleContext {
	public INSERT(): TerminalNode { return this.getToken(TSqlParser.INSERT, 0); }
	public name_ref(): Name_refContext {
		return this.getRuleContext(0, Name_refContext);
	}
	public VALUES(): TerminalNode { return this.getToken(TSqlParser.VALUES, 0); }
	public LPAREN(): TerminalNode[];
	public LPAREN(i: number): TerminalNode;
	public LPAREN(i?: number): TerminalNode | TerminalNode[] {
		if (i === undefined) {
			return this.getTokens(TSqlParser.LPAREN);
		} else {
			return this.getToken(TSqlParser.LPAREN, i);
		}
	}
	public expression_list(): Expression_listContext {
		return this.getRuleContext(0, Expression_listContext);
	}
	public RPAREN(): TerminalNode[];
	public RPAREN(i: number): TerminalNode;
	public RPAREN(i?: number): TerminalNode | TerminalNode[] {
		if (i === undefined) {
			return this.getTokens(TSqlParser.RPAREN);
		} else {
			return this.getToken(TSqlParser.RPAREN, i);
		}
	}
	public INTO(): TerminalNode | undefined { return this.tryGetToken(TSqlParser.INTO, 0); }
	public column_list(): Column_listContext | undefined {
		return this.tryGetRuleContext(0, Column_listContext);
	}
	constructor(parent: ParserRuleContext | undefined, invokingState: number) {
		super(parent, invokingState);
	}
	// @Override
	public get ruleIndex(): number { return TSqlParser.RULE_insert_stmt; }
	// @Override
	public enterRule(listener: TSqlParserListener): void {
		if (listener.enterInsert_stmt) {
			listener.enterInsert_stmt(this);
		}
	}
	// @Override
	public exitRule(listener: TSqlParserListener): void {
		if (listener.exitInsert_stmt) {
			listener.exitInsert_stmt(this);
		}
	}
	// @Override
	public accept<Result>(visitor: TSqlParserVisitor<Result>): Result {
		if (visitor.visitInsert_stmt) {
			return visitor.visitInsert_stmt(this);
		} else {
			return visitor.visitChildren(this);
		}
	}
}


export class Column_listContext extends ParserRuleContext {
	public name_ref(): Name_refContext[];
	public name_ref(i: number): Name_refContext;
	public name_ref(i?: number): Name_refContext | Name_refContext[] {
		if (i === undefined) {
			return this.getRuleContexts(Name_refContext);
		} else {
			return this.getRuleContext(i, Name_refContext);
		}
	}
	public COMMA(): TerminalNode[];
	public COMMA(i: number): TerminalNode;
	public COMMA(i?: number): TerminalNode | TerminalNode[] {
		if (i === undefined) {
			return this.getTokens(TSqlParser.COMMA);
		} else {
			return this.getToken(TSqlParser.COMMA, i);
		}
	}
	constructor(parent: ParserRuleContext | undefined, invokingState: number) {
		super(parent, invokingState);
	}
	// @Override
	public get ruleIndex(): number { return TSqlParser.RULE_column_list; }
	// @Override
	public enterRule(listener: TSqlParserListener): void {
		if (listener.enterColumn_list) {
			listener.enterColumn_list(this);
		}
	}
	// @Override
	public exitRule(listener: TSqlParserListener): void {
		if (listener.exitColumn_list) {
			listener.exitColumn_list(this);
		}
	}
	// @Override
	public accept<Result>(visitor: TSqlParserVisitor<Result>): Result {
		if (visitor.visitColumn_list) {
			return visitor.visitColumn_list(this);
		} else {
			return visitor.visitChildren(this);
		}
	}
}


export class Expression_listContext extends ParserRuleContext {
	public expression(): ExpressionContext[];
	public expression(i: number): ExpressionContext;
	public expression(i?: number): ExpressionContext | ExpressionContext[] {
		if (i === undefined) {
			return this.getRuleContexts(ExpressionContext);
		} else {
			return this.getRuleContext(i, ExpressionContext);
		}
	}
	public COMMA(): TerminalNode[];
	public COMMA(i: number): TerminalNode;
	public COMMA(i?: number): TerminalNode | TerminalNode[] {
		if (i === undefined) {
			return this.getTokens(TSqlParser.COMMA);
		} else {
			return this.getToken(TSqlParser.COMMA, i);
		}
	}
	constructor(parent: ParserRuleContext | undefined, invokingState: number) {
		super(parent, invokingState);
	}
	// @Override
	public get ruleIndex(): number { return TSqlParser.RULE_expression_list; }
	// @Override
	public enterRule(listener: TSqlParserListener): void {
		if (listener.enterExpression_list) {
			listener.enterExpression_list(this);
		}
	}
	// @Override
	public exitRule(listener: TSqlParserListener): void {
		if (listener.exitExpression_list) {
			listener.exitExpression_list(this);
		}
	}
	// @Override
	public accept<Result>(visitor: TSqlParserVisitor<Result>): Result {
		if (visitor.visitExpression_list) {
			return visitor.visitExpression_list(this);
		} else {
			return visitor.visitChildren(this);
		}
	}
}


export class Update_stmtContext extends ParserRuleContext {
	public UPDATE(): TerminalNode { return this.getToken(TSqlParser.UPDATE, 0); }
	public name_ref(): Name_refContext {
		return this.getRuleContext(0, Name_refContext);
	}
	public SET(): TerminalNode { return this.getToken(TSqlParser.SET, 0); }
	public assignment_list(): Assignment_listContext {
		return this.getRuleContext(0, Assignment_listContext);
	}
	public WHERE(): TerminalNode | undefined { return this.tryGetToken(TSqlParser.WHERE, 0); }
	public expression(): ExpressionContext | undefined {
		return this.tryGetRuleContext(0, ExpressionContext);
	}
	constructor(parent: ParserRuleContext | undefined, invokingState: number) {
		super(parent, invokingState);
	}
	// @Override
	public get ruleIndex(): number { return TSqlParser.RULE_update_stmt; }
	// @Override
	public enterRule(listener: TSqlParserListener): void {
		if (listener.enterUpdate_stmt) {
			listener.enterUpdate_stmt(this);
		}
	}
	// @Override
	public exitRule(listener: TSqlParserListener): void {
		if (listener.exitUpdate_stmt) {
			listener.exitUpdate_stmt(this);
		}
	}
	// @Override
	public accept<Result>(visitor: TSqlParserVisitor<Result>): Result {
		if (visitor.visitUpdate_stmt) {
			return visitor.visitUpdate_stmt(this);
		} else {
			return visitor.visitChildren(this);
		}
	}
}


export class Assignment_listContext extends ParserRuleContext {
	public raw_assignment(): Raw_assignmentContext[];
	public raw_assignment(i: number): Raw_assignmentContext;
	public raw_assignment(i?: number): Raw_assignmentContext | Raw_assignmentContext[] {
		if (i === undefined) {
			return this.getRuleContexts(Raw_assignmentContext);
		} else {
			return this.getRuleContext(i, Raw_assignmentContext);
		}
	}
	public COMMA(): TerminalNode[];
	public COMMA(i: number): TerminalNode;
	public COMMA(i?: number): TerminalNode | TerminalNode[] {
		if (i === undefined) {
			return this.getTokens(TSqlParser.COMMA);
		} else {
			return this.getToken(TSqlParser.COMMA, i);
		}
	}
	constructor(parent: ParserRuleContext | undefined, invokingState: number) {
		super(parent, invokingState);
	}
	// @Override
	public get ruleIndex(): number { return TSqlParser.RULE_assignment_list; }
	// @Override
	public enterRule(listener: TSqlParserListener): void {
		if (listener.enterAssignment_list) {
			listener.enterAssignment_list(this);
		}
	}
	// @Override
	public exitRule(listener: TSqlParserListener): void {
		if (listener.exitAssignment_list) {
			listener.exitAssignment_list(this);
		}
	}
	// @Override
	public accept<Result>(visitor: TSqlParserVisitor<Result>): Result {
		if (visitor.visitAssignment_list) {
			return visitor.visitAssignment_list(this);
		} else {
			return visitor.visitChildren(this);
		}
	}
}


export class Raw_assignmentContext extends ParserRuleContext {
	public name_ref(): Name_refContext {
		return this.getRuleContext(0, Name_refContext);
	}
	public EQ(): TerminalNode { return this.getToken(TSqlParser.EQ, 0); }
	public expression(): ExpressionContext {
		return this.getRuleContext(0, ExpressionContext);
	}
	constructor(parent: ParserRuleContext | undefined, invokingState: number) {
		super(parent, invokingState);
	}
	// @Override
	public get ruleIndex(): number { return TSqlParser.RULE_raw_assignment; }
	// @Override
	public enterRule(listener: TSqlParserListener): void {
		if (listener.enterRaw_assignment) {
			listener.enterRaw_assignment(this);
		}
	}
	// @Override
	public exitRule(listener: TSqlParserListener): void {
		if (listener.exitRaw_assignment) {
			listener.exitRaw_assignment(this);
		}
	}
	// @Override
	public accept<Result>(visitor: TSqlParserVisitor<Result>): Result {
		if (visitor.visitRaw_assignment) {
			return visitor.visitRaw_assignment(this);
		} else {
			return visitor.visitChildren(this);
		}
	}
}


export class Delete_stmtContext extends ParserRuleContext {
	public DELETE(): TerminalNode { return this.getToken(TSqlParser.DELETE, 0); }
	public name_ref(): Name_refContext {
		return this.getRuleContext(0, Name_refContext);
	}
	public FROM(): TerminalNode | undefined { return this.tryGetToken(TSqlParser.FROM, 0); }
	public WHERE(): TerminalNode | undefined { return this.tryGetToken(TSqlParser.WHERE, 0); }
	public expression(): ExpressionContext | undefined {
		return this.tryGetRuleContext(0, ExpressionContext);
	}
	constructor(parent: ParserRuleContext | undefined, invokingState: number) {
		super(parent, invokingState);
	}
	// @Override
	public get ruleIndex(): number { return TSqlParser.RULE_delete_stmt; }
	// @Override
	public enterRule(listener: TSqlParserListener): void {
		if (listener.enterDelete_stmt) {
			listener.enterDelete_stmt(this);
		}
	}
	// @Override
	public exitRule(listener: TSqlParserListener): void {
		if (listener.exitDelete_stmt) {
			listener.exitDelete_stmt(this);
		}
	}
	// @Override
	public accept<Result>(visitor: TSqlParserVisitor<Result>): Result {
		if (visitor.visitDelete_stmt) {
			return visitor.visitDelete_stmt(this);
		} else {
			return visitor.visitChildren(this);
		}
	}
}


export class ExpressionContext extends ParserRuleContext {
	public literal(): LiteralContext | undefined {
		return this.tryGetRuleContext(0, LiteralContext);
	}
	public VAR(): TerminalNode | undefined { return this.tryGetToken(TSqlParser.VAR, 0); }
	public name_ref(): Name_refContext | undefined {
		return this.tryGetRuleContext(0, Name_refContext);
	}
	public LPAREN(): TerminalNode | undefined { return this.tryGetToken(TSqlParser.LPAREN, 0); }
	public expression(): ExpressionContext[];
	public expression(i: number): ExpressionContext;
	public expression(i?: number): ExpressionContext | ExpressionContext[] {
		if (i === undefined) {
			return this.getRuleContexts(ExpressionContext);
		} else {
			return this.getRuleContext(i, ExpressionContext);
		}
	}
	public RPAREN(): TerminalNode | undefined { return this.tryGetToken(TSqlParser.RPAREN, 0); }
	public PLUS(): TerminalNode | undefined { return this.tryGetToken(TSqlParser.PLUS, 0); }
	public MINUS(): TerminalNode | undefined { return this.tryGetToken(TSqlParser.MINUS, 0); }
	public STAR(): TerminalNode | undefined { return this.tryGetToken(TSqlParser.STAR, 0); }
	public SLASH(): TerminalNode | undefined { return this.tryGetToken(TSqlParser.SLASH, 0); }
	public PERCENT_SIGN(): TerminalNode | undefined { return this.tryGetToken(TSqlParser.PERCENT_SIGN, 0); }
	public EQ(): TerminalNode | undefined { return this.tryGetToken(TSqlParser.EQ, 0); }
	public NE(): TerminalNode | undefined { return this.tryGetToken(TSqlParser.NE, 0); }
	public LT(): TerminalNode | undefined { return this.tryGetToken(TSqlParser.LT, 0); }
	public GT(): TerminalNode | undefined { return this.tryGetToken(TSqlParser.GT, 0); }
	public LE(): TerminalNode | undefined { return this.tryGetToken(TSqlParser.LE, 0); }
	public GE(): TerminalNode | undefined { return this.tryGetToken(TSqlParser.GE, 0); }
	public AND(): TerminalNode | undefined { return this.tryGetToken(TSqlParser.AND, 0); }
	public OR(): TerminalNode | undefined { return this.tryGetToken(TSqlParser.OR, 0); }
	constructor(parent: ParserRuleContext | undefined, invokingState: number) {
		super(parent, invokingState);
	}
	// @Override
	public get ruleIndex(): number { return TSqlParser.RULE_expression; }
	// @Override
	public enterRule(listener: TSqlParserListener): void {
		if (listener.enterExpression) {
			listener.enterExpression(this);
		}
	}
	// @Override
	public exitRule(listener: TSqlParserListener): void {
		if (listener.exitExpression) {
			listener.exitExpression(this);
		}
	}
	// @Override
	public accept<Result>(visitor: TSqlParserVisitor<Result>): Result {
		if (visitor.visitExpression) {
			return visitor.visitExpression(this);
		} else {
			return visitor.visitChildren(this);
		}
	}
}


export class LiteralContext extends ParserRuleContext {
	public DECIMAL_LITERAL(): TerminalNode | undefined { return this.tryGetToken(TSqlParser.DECIMAL_LITERAL, 0); }
	public FLOAT_LITERAL(): TerminalNode | undefined { return this.tryGetToken(TSqlParser.FLOAT_LITERAL, 0); }
	public STRING_LITERAL(): TerminalNode | undefined { return this.tryGetToken(TSqlParser.STRING_LITERAL, 0); }
	public NSTRING_LITERAL(): TerminalNode | undefined { return this.tryGetToken(TSqlParser.NSTRING_LITERAL, 0); }
	public NULL(): TerminalNode | undefined { return this.tryGetToken(TSqlParser.NULL, 0); }
	constructor(parent: ParserRuleContext | undefined, invokingState: number) {
		super(parent, invokingState);
	}
	// @Override
	public get ruleIndex(): number { return TSqlParser.RULE_literal; }
	// @Override
	public enterRule(listener: TSqlParserListener): void {
		if (listener.enterLiteral) {
			listener.enterLiteral(this);
		}
	}
	// @Override
	public exitRule(listener: TSqlParserListener): void {
		if (listener.exitLiteral) {
			listener.exitLiteral(this);
		}
	}
	// @Override
	public accept<Result>(visitor: TSqlParserVisitor<Result>): Result {
		if (visitor.visitLiteral) {
			return visitor.visitLiteral(this);
		} else {
			return visitor.visitChildren(this);
		}
	}
}


