"use strict";
// Generated from src/grammar/TSqlParser.g4 by ANTLR 4.9.0-SNAPSHOT
var __createBinding = (this && this.__createBinding) || (Object.create ? (function(o, m, k, k2) {
    if (k2 === undefined) k2 = k;
    var desc = Object.getOwnPropertyDescriptor(m, k);
    if (!desc || ("get" in desc ? !m.__esModule : desc.writable || desc.configurable)) {
      desc = { enumerable: true, get: function() { return m[k]; } };
    }
    Object.defineProperty(o, k2, desc);
}) : (function(o, m, k, k2) {
    if (k2 === undefined) k2 = k;
    o[k2] = m[k];
}));
var __setModuleDefault = (this && this.__setModuleDefault) || (Object.create ? (function(o, v) {
    Object.defineProperty(o, "default", { enumerable: true, value: v });
}) : function(o, v) {
    o["default"] = v;
});
var __importStar = (this && this.__importStar) || (function () {
    var ownKeys = function(o) {
        ownKeys = Object.getOwnPropertyNames || function (o) {
            var ar = [];
            for (var k in o) if (Object.prototype.hasOwnProperty.call(o, k)) ar[ar.length] = k;
            return ar;
        };
        return ownKeys(o);
    };
    return function (mod) {
        if (mod && mod.__esModule) return mod;
        var result = {};
        if (mod != null) for (var k = ownKeys(mod), i = 0; i < k.length; i++) if (k[i] !== "default") __createBinding(result, mod, k[i]);
        __setModuleDefault(result, mod);
        return result;
    };
})();
Object.defineProperty(exports, "__esModule", { value: true });
exports.LiteralContext = exports.ExpressionContext = exports.Delete_stmtContext = exports.Raw_assignmentContext = exports.Assignment_listContext = exports.Update_stmtContext = exports.Expression_listContext = exports.Column_listContext = exports.Insert_stmtContext = exports.Table_sourceContext = exports.Select_listContext = exports.Select_stmtContext = exports.Dml_stmtContext = exports.Throw_stmtContext = exports.Return_stmtContext = exports.While_stmtContext = exports.If_stmtContext = exports.Assignment_stmtContext = exports.Set_nocount_stmtContext = exports.StatementContext = exports.BlockContext = exports.Data_typeContext = exports.ParamContext = exports.Param_listContext = exports.Name_refContext = exports.Create_procedure_stmtContext = exports.BatchContext = exports.Tsql_fileContext = exports.TSqlParser = void 0;
const ATN_1 = require("antlr4ts/atn/ATN");
const ATNDeserializer_1 = require("antlr4ts/atn/ATNDeserializer");
const FailedPredicateException_1 = require("antlr4ts/FailedPredicateException");
const NoViableAltException_1 = require("antlr4ts/NoViableAltException");
const Parser_1 = require("antlr4ts/Parser");
const ParserRuleContext_1 = require("antlr4ts/ParserRuleContext");
const ParserATNSimulator_1 = require("antlr4ts/atn/ParserATNSimulator");
const RecognitionException_1 = require("antlr4ts/RecognitionException");
const Token_1 = require("antlr4ts/Token");
const VocabularyImpl_1 = require("antlr4ts/VocabularyImpl");
const Utils = __importStar(require("antlr4ts/misc/Utils"));
class TSqlParser extends Parser_1.Parser {
    static CREATE = 1;
    static OR = 2;
    static ALTER = 3;
    static PROCEDURE = 4;
    static PROC = 5;
    static AS = 6;
    static BEGIN = 7;
    static END = 8;
    static IF = 9;
    static ELSE = 10;
    static WHILE = 11;
    static SET = 12;
    static RETURN = 13;
    static THROW = 14;
    static SELECT = 15;
    static INSERT = 16;
    static UPDATE = 17;
    static DELETE = 18;
    static FROM = 19;
    static WHERE = 20;
    static INTO = 21;
    static VALUES = 22;
    static NOCOUNT = 23;
    static ON = 24;
    static OFF = 25;
    static ABORT_AFTER_WAIT = 26;
    static BLOCKERS = 27;
    static BREAK = 28;
    static CASE = 29;
    static CATCH = 30;
    static CHECK = 31;
    static COMMIT = 32;
    static CONSTRAINT = 33;
    static CONTINUE = 34;
    static CROSS = 35;
    static DATE = 36;
    static DATETIME2 = 37;
    static DATETIMEOFFSET = 38;
    static DECLARE = 39;
    static DEFAULT = 40;
    static DISTINCT = 41;
    static DROP = 42;
    static EXEC = 43;
    static EXECUTE = 44;
    static EXISTS = 45;
    static EXIT = 46;
    static FAST_FORWARD = 47;
    static FETCH = 48;
    static FOR = 49;
    static FORWARD_ONLY = 50;
    static FUNCTION = 51;
    static GLOBAL = 52;
    static GO = 53;
    static GOTO = 54;
    static GROUP = 55;
    static HAVING = 56;
    static INNER = 57;
    static INT = 58;
    static BIGINT = 59;
    static DECIMAL = 60;
    static NUMERIC = 61;
    static FLOAT = 62;
    static REAL = 63;
    static NVARCHAR = 64;
    static VARCHAR = 65;
    static CHAR = 66;
    static BIT = 67;
    static IS = 68;
    static JOIN = 69;
    static KEY = 70;
    static LEFT = 71;
    static LIKE = 72;
    static LOCAL = 73;
    static MERGE = 74;
    static NEXT = 75;
    static NOT = 76;
    static NULL = 77;
    static OF = 78;
    static OPEN = 79;
    static ORDER = 80;
    static OUT = 81;
    static OUTPUT = 82;
    static PARTITION = 83;
    static PERCENT = 84;
    static PLAN = 85;
    static PRECISION = 86;
    static PRIMARY = 87;
    static PRINT = 88;
    static PRODUCTION = 89;
    static RAISERROR = 90;
    static READ = 91;
    static READ_ONLY = 92;
    static RECONFIGURE = 93;
    static REFERENCES = 94;
    static REPLICATION = 95;
    static RESTORE = 96;
    static RESTRICT = 97;
    static REVOKE = 98;
    static RIGHT = 99;
    static ROLLBACK = 100;
    static ROW = 101;
    static ROWCOUNT = 102;
    static ROWGUIDCOL = 103;
    static RULE = 104;
    static SAVE = 105;
    static SCHEMA = 106;
    static SCROLL = 107;
    static SCROLL_LOCKS = 108;
    static SECTION = 109;
    static SEMANTICSIMILARITYDETAILSTABLE = 110;
    static SEMANTICSIMILARITYTABLE = 111;
    static SEMANTICKEYPHRASETABLE = 112;
    static SESSION_USER = 113;
    static SETUSER = 114;
    static SHUTDOWN = 115;
    static SOME = 116;
    static STATIC = 117;
    static STATISTICS = 118;
    static SYSTEM_USER = 119;
    static TABLE = 120;
    static TABLESAMPLE = 121;
    static TEXTSIZE = 122;
    static THEN = 123;
    static TO = 124;
    static TOP = 125;
    static TRAN = 126;
    static TRANSACTION = 127;
    static TRIGGER = 128;
    static TRUNCATE = 129;
    static TRY = 130;
    static TSEQUAL = 131;
    static UNION = 132;
    static UNIQUE = 133;
    static UNIQUEIDENTIFIER = 134;
    static UNPIVOT = 135;
    static UPDATETEXT = 136;
    static USE = 137;
    static USER = 138;
    static VARBINARY = 139;
    static VARYING = 140;
    static VIEW = 141;
    static WAITFOR = 142;
    static WHEN = 143;
    static WITH = 144;
    static WRITETEXT = 145;
    static EQ = 146;
    static NE = 147;
    static LT = 148;
    static GT = 149;
    static LE = 150;
    static GE = 151;
    static PLUS = 152;
    static MINUS = 153;
    static STAR = 154;
    static SLASH = 155;
    static PERCENT_SIGN = 156;
    static AND = 157;
    static MAX = 158;
    static DECIMAL_LITERAL = 159;
    static FLOAT_LITERAL = 160;
    static STRING_LITERAL = 161;
    static NSTRING_LITERAL = 162;
    static ID = 163;
    static VAR = 164;
    static BRACKET_ID = 165;
    static COMMA = 166;
    static SEMICOLON = 167;
    static LPAREN = 168;
    static RPAREN = 169;
    static DOT = 170;
    static WS = 171;
    static COMMENT = 172;
    static BLOCK_COMMENT = 173;
    static RULE_tsql_file = 0;
    static RULE_batch = 1;
    static RULE_create_procedure_stmt = 2;
    static RULE_name_ref = 3;
    static RULE_param_list = 4;
    static RULE_param = 5;
    static RULE_data_type = 6;
    static RULE_block = 7;
    static RULE_statement = 8;
    static RULE_set_nocount_stmt = 9;
    static RULE_assignment_stmt = 10;
    static RULE_if_stmt = 11;
    static RULE_while_stmt = 12;
    static RULE_return_stmt = 13;
    static RULE_throw_stmt = 14;
    static RULE_dml_stmt = 15;
    static RULE_select_stmt = 16;
    static RULE_select_list = 17;
    static RULE_table_source = 18;
    static RULE_insert_stmt = 19;
    static RULE_column_list = 20;
    static RULE_expression_list = 21;
    static RULE_update_stmt = 22;
    static RULE_assignment_list = 23;
    static RULE_raw_assignment = 24;
    static RULE_delete_stmt = 25;
    static RULE_expression = 26;
    static RULE_literal = 27;
    // tslint:disable:no-trailing-whitespace
    static ruleNames = [
        "tsql_file", "batch", "create_procedure_stmt", "name_ref", "param_list",
        "param", "data_type", "block", "statement", "set_nocount_stmt", "assignment_stmt",
        "if_stmt", "while_stmt", "return_stmt", "throw_stmt", "dml_stmt", "select_stmt",
        "select_list", "table_source", "insert_stmt", "column_list", "expression_list",
        "update_stmt", "assignment_list", "raw_assignment", "delete_stmt", "expression",
        "literal",
    ];
    static _LITERAL_NAMES = [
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
    static _SYMBOLIC_NAMES = [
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
    static VOCABULARY = new VocabularyImpl_1.VocabularyImpl(TSqlParser._LITERAL_NAMES, TSqlParser._SYMBOLIC_NAMES, []);
    // @Override
    // @NotNull
    get vocabulary() {
        return TSqlParser.VOCABULARY;
    }
    // tslint:enable:no-trailing-whitespace
    // @Override
    get grammarFileName() { return "TSqlParser.g4"; }
    // @Override
    get ruleNames() { return TSqlParser.ruleNames; }
    // @Override
    get serializedATN() { return TSqlParser._serializedATN; }
    createFailedPredicateException(predicate, message) {
        return new FailedPredicateException_1.FailedPredicateException(this, predicate, message);
    }
    constructor(input) {
        super(input);
        this._interp = new ParserATNSimulator_1.ParserATNSimulator(TSqlParser._ATN, this);
    }
    // @RuleVersion(0)
    tsql_file() {
        let _localctx = new Tsql_fileContext(this._ctx, this.state);
        this.enterRule(_localctx, 0, TSqlParser.RULE_tsql_file);
        let _la;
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
            if (re instanceof RecognitionException_1.RecognitionException) {
                _localctx.exception = re;
                this._errHandler.reportError(this, re);
                this._errHandler.recover(this, re);
            }
            else {
                throw re;
            }
        }
        finally {
            this.exitRule();
        }
        return _localctx;
    }
    // @RuleVersion(0)
    batch() {
        let _localctx = new BatchContext(this._ctx, this.state);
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
                    throw new NoViableAltException_1.NoViableAltException(this);
            }
        }
        catch (re) {
            if (re instanceof RecognitionException_1.RecognitionException) {
                _localctx.exception = re;
                this._errHandler.reportError(this, re);
                this._errHandler.recover(this, re);
            }
            else {
                throw re;
            }
        }
        finally {
            this.exitRule();
        }
        return _localctx;
    }
    // @RuleVersion(0)
    create_procedure_stmt() {
        let _localctx = new Create_procedure_stmtContext(this._ctx, this.state);
        this.enterRule(_localctx, 4, TSqlParser.RULE_create_procedure_stmt);
        let _la;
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
                }
                else {
                    if (this._input.LA(1) === Token_1.Token.EOF) {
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
            if (re instanceof RecognitionException_1.RecognitionException) {
                _localctx.exception = re;
                this._errHandler.reportError(this, re);
                this._errHandler.recover(this, re);
            }
            else {
                throw re;
            }
        }
        finally {
            this.exitRule();
        }
        return _localctx;
    }
    // @RuleVersion(0)
    name_ref() {
        let _localctx = new Name_refContext(this._ctx, this.state);
        this.enterRule(_localctx, 6, TSqlParser.RULE_name_ref);
        let _la;
        try {
            this.enterOuterAlt(_localctx, 1);
            {
                this.state = 81;
                _la = this._input.LA(1);
                if (!(_la === TSqlParser.ID || _la === TSqlParser.BRACKET_ID)) {
                    this._errHandler.recoverInline(this);
                }
                else {
                    if (this._input.LA(1) === Token_1.Token.EOF) {
                        this.matchedEOF = true;
                    }
                    this._errHandler.reportMatch(this);
                    this.consume();
                }
                this.state = 84;
                this._errHandler.sync(this);
                switch (this.interpreter.adaptivePredict(this._input, 4, this._ctx)) {
                    case 1:
                        {
                            this.state = 82;
                            this.match(TSqlParser.DOT);
                            this.state = 83;
                            _la = this._input.LA(1);
                            if (!(_la === TSqlParser.ID || _la === TSqlParser.BRACKET_ID)) {
                                this._errHandler.recoverInline(this);
                            }
                            else {
                                if (this._input.LA(1) === Token_1.Token.EOF) {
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
                switch (this.interpreter.adaptivePredict(this._input, 5, this._ctx)) {
                    case 1:
                        {
                            this.state = 86;
                            this.match(TSqlParser.DOT);
                            this.state = 87;
                            _la = this._input.LA(1);
                            if (!(_la === TSqlParser.ID || _la === TSqlParser.BRACKET_ID)) {
                                this._errHandler.recoverInline(this);
                            }
                            else {
                                if (this._input.LA(1) === Token_1.Token.EOF) {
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
            if (re instanceof RecognitionException_1.RecognitionException) {
                _localctx.exception = re;
                this._errHandler.reportError(this, re);
                this._errHandler.recover(this, re);
            }
            else {
                throw re;
            }
        }
        finally {
            this.exitRule();
        }
        return _localctx;
    }
    // @RuleVersion(0)
    param_list() {
        let _localctx = new Param_listContext(this._ctx, this.state);
        this.enterRule(_localctx, 8, TSqlParser.RULE_param_list);
        let _la;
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
            if (re instanceof RecognitionException_1.RecognitionException) {
                _localctx.exception = re;
                this._errHandler.reportError(this, re);
                this._errHandler.recover(this, re);
            }
            else {
                throw re;
            }
        }
        finally {
            this.exitRule();
        }
        return _localctx;
    }
    // @RuleVersion(0)
    param() {
        let _localctx = new ParamContext(this._ctx, this.state);
        this.enterRule(_localctx, 10, TSqlParser.RULE_param);
        let _la;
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
                        }
                        else {
                            if (this._input.LA(1) === Token_1.Token.EOF) {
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
            if (re instanceof RecognitionException_1.RecognitionException) {
                _localctx.exception = re;
                this._errHandler.reportError(this, re);
                this._errHandler.recover(this, re);
            }
            else {
                throw re;
            }
        }
        finally {
            this.exitRule();
        }
        return _localctx;
    }
    // @RuleVersion(0)
    data_type() {
        let _localctx = new Data_typeContext(this._ctx, this.state);
        this.enterRule(_localctx, 12, TSqlParser.RULE_data_type);
        let _la;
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
                        }
                        else {
                            if (this._input.LA(1) === Token_1.Token.EOF) {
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
                        }
                        else {
                            if (this._input.LA(1) === Token_1.Token.EOF) {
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
                        }
                        else {
                            if (this._input.LA(1) === Token_1.Token.EOF) {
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
                        }
                        else {
                            if (this._input.LA(1) === Token_1.Token.EOF) {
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
                    throw new NoViableAltException_1.NoViableAltException(this);
            }
        }
        catch (re) {
            if (re instanceof RecognitionException_1.RecognitionException) {
                _localctx.exception = re;
                this._errHandler.reportError(this, re);
                this._errHandler.recover(this, re);
            }
            else {
                throw re;
            }
        }
        finally {
            this.exitRule();
        }
        return _localctx;
    }
    // @RuleVersion(0)
    block() {
        let _localctx = new BlockContext(this._ctx, this.state);
        this.enterRule(_localctx, 14, TSqlParser.RULE_block);
        let _la;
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
            if (re instanceof RecognitionException_1.RecognitionException) {
                _localctx.exception = re;
                this._errHandler.reportError(this, re);
                this._errHandler.recover(this, re);
            }
            else {
                throw re;
            }
        }
        finally {
            this.exitRule();
        }
        return _localctx;
    }
    // @RuleVersion(0)
    statement() {
        let _localctx = new StatementContext(this._ctx, this.state);
        this.enterRule(_localctx, 16, TSqlParser.RULE_statement);
        try {
            this.state = 136;
            this._errHandler.sync(this);
            switch (this.interpreter.adaptivePredict(this._input, 11, this._ctx)) {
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
            if (re instanceof RecognitionException_1.RecognitionException) {
                _localctx.exception = re;
                this._errHandler.reportError(this, re);
                this._errHandler.recover(this, re);
            }
            else {
                throw re;
            }
        }
        finally {
            this.exitRule();
        }
        return _localctx;
    }
    // @RuleVersion(0)
    set_nocount_stmt() {
        let _localctx = new Set_nocount_stmtContext(this._ctx, this.state);
        this.enterRule(_localctx, 18, TSqlParser.RULE_set_nocount_stmt);
        let _la;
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
                }
                else {
                    if (this._input.LA(1) === Token_1.Token.EOF) {
                        this.matchedEOF = true;
                    }
                    this._errHandler.reportMatch(this);
                    this.consume();
                }
            }
        }
        catch (re) {
            if (re instanceof RecognitionException_1.RecognitionException) {
                _localctx.exception = re;
                this._errHandler.reportError(this, re);
                this._errHandler.recover(this, re);
            }
            else {
                throw re;
            }
        }
        finally {
            this.exitRule();
        }
        return _localctx;
    }
    // @RuleVersion(0)
    assignment_stmt() {
        let _localctx = new Assignment_stmtContext(this._ctx, this.state);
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
            if (re instanceof RecognitionException_1.RecognitionException) {
                _localctx.exception = re;
                this._errHandler.reportError(this, re);
                this._errHandler.recover(this, re);
            }
            else {
                throw re;
            }
        }
        finally {
            this.exitRule();
        }
        return _localctx;
    }
    // @RuleVersion(0)
    if_stmt() {
        let _localctx = new If_stmtContext(this._ctx, this.state);
        this.enterRule(_localctx, 22, TSqlParser.RULE_if_stmt);
        let _la;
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
            if (re instanceof RecognitionException_1.RecognitionException) {
                _localctx.exception = re;
                this._errHandler.reportError(this, re);
                this._errHandler.recover(this, re);
            }
            else {
                throw re;
            }
        }
        finally {
            this.exitRule();
        }
        return _localctx;
    }
    // @RuleVersion(0)
    while_stmt() {
        let _localctx = new While_stmtContext(this._ctx, this.state);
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
            if (re instanceof RecognitionException_1.RecognitionException) {
                _localctx.exception = re;
                this._errHandler.reportError(this, re);
                this._errHandler.recover(this, re);
            }
            else {
                throw re;
            }
        }
        finally {
            this.exitRule();
        }
        return _localctx;
    }
    // @RuleVersion(0)
    return_stmt() {
        let _localctx = new Return_stmtContext(this._ctx, this.state);
        this.enterRule(_localctx, 26, TSqlParser.RULE_return_stmt);
        let _la;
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
            if (re instanceof RecognitionException_1.RecognitionException) {
                _localctx.exception = re;
                this._errHandler.reportError(this, re);
                this._errHandler.recover(this, re);
            }
            else {
                throw re;
            }
        }
        finally {
            this.exitRule();
        }
        return _localctx;
    }
    // @RuleVersion(0)
    throw_stmt() {
        let _localctx = new Throw_stmtContext(this._ctx, this.state);
        this.enterRule(_localctx, 28, TSqlParser.RULE_throw_stmt);
        try {
            this.enterOuterAlt(_localctx, 1);
            {
                this.state = 162;
                this.match(TSqlParser.THROW);
                this.state = 166;
                this._errHandler.sync(this);
                switch (this.interpreter.adaptivePredict(this._input, 14, this._ctx)) {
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
            if (re instanceof RecognitionException_1.RecognitionException) {
                _localctx.exception = re;
                this._errHandler.reportError(this, re);
                this._errHandler.recover(this, re);
            }
            else {
                throw re;
            }
        }
        finally {
            this.exitRule();
        }
        return _localctx;
    }
    // @RuleVersion(0)
    dml_stmt() {
        let _localctx = new Dml_stmtContext(this._ctx, this.state);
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
                    throw new NoViableAltException_1.NoViableAltException(this);
            }
        }
        catch (re) {
            if (re instanceof RecognitionException_1.RecognitionException) {
                _localctx.exception = re;
                this._errHandler.reportError(this, re);
                this._errHandler.recover(this, re);
            }
            else {
                throw re;
            }
        }
        finally {
            this.exitRule();
        }
        return _localctx;
    }
    // @RuleVersion(0)
    select_stmt() {
        let _localctx = new Select_stmtContext(this._ctx, this.state);
        this.enterRule(_localctx, 32, TSqlParser.RULE_select_stmt);
        let _la;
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
            if (re instanceof RecognitionException_1.RecognitionException) {
                _localctx.exception = re;
                this._errHandler.reportError(this, re);
                this._errHandler.recover(this, re);
            }
            else {
                throw re;
            }
        }
        finally {
            this.exitRule();
        }
        return _localctx;
    }
    // @RuleVersion(0)
    select_list() {
        let _localctx = new Select_listContext(this._ctx, this.state);
        this.enterRule(_localctx, 34, TSqlParser.RULE_select_list);
        let _la;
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
                    throw new NoViableAltException_1.NoViableAltException(this);
            }
        }
        catch (re) {
            if (re instanceof RecognitionException_1.RecognitionException) {
                _localctx.exception = re;
                this._errHandler.reportError(this, re);
                this._errHandler.recover(this, re);
            }
            else {
                throw re;
            }
        }
        finally {
            this.exitRule();
        }
        return _localctx;
    }
    // @RuleVersion(0)
    table_source() {
        let _localctx = new Table_sourceContext(this._ctx, this.state);
        this.enterRule(_localctx, 36, TSqlParser.RULE_table_source);
        try {
            this.enterOuterAlt(_localctx, 1);
            {
                this.state = 199;
                this.name_ref();
            }
        }
        catch (re) {
            if (re instanceof RecognitionException_1.RecognitionException) {
                _localctx.exception = re;
                this._errHandler.reportError(this, re);
                this._errHandler.recover(this, re);
            }
            else {
                throw re;
            }
        }
        finally {
            this.exitRule();
        }
        return _localctx;
    }
    // @RuleVersion(0)
    insert_stmt() {
        let _localctx = new Insert_stmtContext(this._ctx, this.state);
        this.enterRule(_localctx, 38, TSqlParser.RULE_insert_stmt);
        let _la;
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
            if (re instanceof RecognitionException_1.RecognitionException) {
                _localctx.exception = re;
                this._errHandler.reportError(this, re);
                this._errHandler.recover(this, re);
            }
            else {
                throw re;
            }
        }
        finally {
            this.exitRule();
        }
        return _localctx;
    }
    // @RuleVersion(0)
    column_list() {
        let _localctx = new Column_listContext(this._ctx, this.state);
        this.enterRule(_localctx, 40, TSqlParser.RULE_column_list);
        let _la;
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
            if (re instanceof RecognitionException_1.RecognitionException) {
                _localctx.exception = re;
                this._errHandler.reportError(this, re);
                this._errHandler.recover(this, re);
            }
            else {
                throw re;
            }
        }
        finally {
            this.exitRule();
        }
        return _localctx;
    }
    // @RuleVersion(0)
    expression_list() {
        let _localctx = new Expression_listContext(this._ctx, this.state);
        this.enterRule(_localctx, 42, TSqlParser.RULE_expression_list);
        let _la;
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
            if (re instanceof RecognitionException_1.RecognitionException) {
                _localctx.exception = re;
                this._errHandler.reportError(this, re);
                this._errHandler.recover(this, re);
            }
            else {
                throw re;
            }
        }
        finally {
            this.exitRule();
        }
        return _localctx;
    }
    // @RuleVersion(0)
    update_stmt() {
        let _localctx = new Update_stmtContext(this._ctx, this.state);
        this.enterRule(_localctx, 44, TSqlParser.RULE_update_stmt);
        let _la;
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
            if (re instanceof RecognitionException_1.RecognitionException) {
                _localctx.exception = re;
                this._errHandler.reportError(this, re);
                this._errHandler.recover(this, re);
            }
            else {
                throw re;
            }
        }
        finally {
            this.exitRule();
        }
        return _localctx;
    }
    // @RuleVersion(0)
    assignment_list() {
        let _localctx = new Assignment_listContext(this._ctx, this.state);
        this.enterRule(_localctx, 46, TSqlParser.RULE_assignment_list);
        let _la;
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
            if (re instanceof RecognitionException_1.RecognitionException) {
                _localctx.exception = re;
                this._errHandler.reportError(this, re);
                this._errHandler.recover(this, re);
            }
            else {
                throw re;
            }
        }
        finally {
            this.exitRule();
        }
        return _localctx;
    }
    // @RuleVersion(0)
    raw_assignment() {
        let _localctx = new Raw_assignmentContext(this._ctx, this.state);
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
            if (re instanceof RecognitionException_1.RecognitionException) {
                _localctx.exception = re;
                this._errHandler.reportError(this, re);
                this._errHandler.recover(this, re);
            }
            else {
                throw re;
            }
        }
        finally {
            this.exitRule();
        }
        return _localctx;
    }
    // @RuleVersion(0)
    delete_stmt() {
        let _localctx = new Delete_stmtContext(this._ctx, this.state);
        this.enterRule(_localctx, 50, TSqlParser.RULE_delete_stmt);
        let _la;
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
            if (re instanceof RecognitionException_1.RecognitionException) {
                _localctx.exception = re;
                this._errHandler.reportError(this, re);
                this._errHandler.recover(this, re);
            }
            else {
                throw re;
            }
        }
        finally {
            this.exitRule();
        }
        return _localctx;
    }
    // @RuleVersion(0)
    expression(_p) {
        if (_p === undefined) {
            _p = 0;
        }
        let _parentctx = this._ctx;
        let _parentState = this.state;
        let _localctx = new ExpressionContext(this._ctx, _parentState);
        let _prevctx = _localctx;
        let _startState = 52;
        this.enterRecursionRule(_localctx, 52, TSqlParser.RULE_expression, _p);
        let _la;
        try {
            let _alt;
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
                        throw new NoViableAltException_1.NoViableAltException(this);
                }
                this._ctx._stop = this._input.tryLT(-1);
                this.state = 283;
                this._errHandler.sync(this);
                _alt = this.interpreter.adaptivePredict(this._input, 31, this._ctx);
                while (_alt !== 2 && _alt !== ATN_1.ATN.INVALID_ALT_NUMBER) {
                    if (_alt === 1) {
                        if (this._parseListeners != null) {
                            this.triggerExitRuleEvent();
                        }
                        _prevctx = _localctx;
                        {
                            this.state = 281;
                            this._errHandler.sync(this);
                            switch (this.interpreter.adaptivePredict(this._input, 30, this._ctx)) {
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
                                        }
                                        else {
                                            if (this._input.LA(1) === Token_1.Token.EOF) {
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
                                        }
                                        else {
                                            if (this._input.LA(1) === Token_1.Token.EOF) {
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
                                        }
                                        else {
                                            if (this._input.LA(1) === Token_1.Token.EOF) {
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
            if (re instanceof RecognitionException_1.RecognitionException) {
                _localctx.exception = re;
                this._errHandler.reportError(this, re);
                this._errHandler.recover(this, re);
            }
            else {
                throw re;
            }
        }
        finally {
            this.unrollRecursionContexts(_parentctx);
        }
        return _localctx;
    }
    // @RuleVersion(0)
    literal() {
        let _localctx = new LiteralContext(this._ctx, this.state);
        this.enterRule(_localctx, 54, TSqlParser.RULE_literal);
        let _la;
        try {
            this.enterOuterAlt(_localctx, 1);
            {
                this.state = 286;
                _la = this._input.LA(1);
                if (!(_la === TSqlParser.NULL || ((((_la - 159)) & ~0x1F) === 0 && ((1 << (_la - 159)) & ((1 << (TSqlParser.DECIMAL_LITERAL - 159)) | (1 << (TSqlParser.FLOAT_LITERAL - 159)) | (1 << (TSqlParser.STRING_LITERAL - 159)) | (1 << (TSqlParser.NSTRING_LITERAL - 159)))) !== 0))) {
                    this._errHandler.recoverInline(this);
                }
                else {
                    if (this._input.LA(1) === Token_1.Token.EOF) {
                        this.matchedEOF = true;
                    }
                    this._errHandler.reportMatch(this);
                    this.consume();
                }
            }
        }
        catch (re) {
            if (re instanceof RecognitionException_1.RecognitionException) {
                _localctx.exception = re;
                this._errHandler.reportError(this, re);
                this._errHandler.recover(this, re);
            }
            else {
                throw re;
            }
        }
        finally {
            this.exitRule();
        }
        return _localctx;
    }
    sempred(_localctx, ruleIndex, predIndex) {
        switch (ruleIndex) {
            case 26:
                return this.expression_sempred(_localctx, predIndex);
        }
        return true;
    }
    expression_sempred(_localctx, predIndex) {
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
    static _serializedATN = "\x03\uC91D\uCABA\u058D\uAFBA\u4F53\u0607\uEA8B\uC241\x03\xAF\u0123\x04" +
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
    static __ATN;
    static get _ATN() {
        if (!TSqlParser.__ATN) {
            TSqlParser.__ATN = new ATNDeserializer_1.ATNDeserializer().deserialize(Utils.toCharArray(TSqlParser._serializedATN));
        }
        return TSqlParser.__ATN;
    }
}
exports.TSqlParser = TSqlParser;
class Tsql_fileContext extends ParserRuleContext_1.ParserRuleContext {
    EOF() { return this.getToken(TSqlParser.EOF, 0); }
    batch(i) {
        if (i === undefined) {
            return this.getRuleContexts(BatchContext);
        }
        else {
            return this.getRuleContext(i, BatchContext);
        }
    }
    constructor(parent, invokingState) {
        super(parent, invokingState);
    }
    // @Override
    get ruleIndex() { return TSqlParser.RULE_tsql_file; }
    // @Override
    enterRule(listener) {
        if (listener.enterTsql_file) {
            listener.enterTsql_file(this);
        }
    }
    // @Override
    exitRule(listener) {
        if (listener.exitTsql_file) {
            listener.exitTsql_file(this);
        }
    }
    // @Override
    accept(visitor) {
        if (visitor.visitTsql_file) {
            return visitor.visitTsql_file(this);
        }
        else {
            return visitor.visitChildren(this);
        }
    }
}
exports.Tsql_fileContext = Tsql_fileContext;
class BatchContext extends ParserRuleContext_1.ParserRuleContext {
    create_procedure_stmt() {
        return this.tryGetRuleContext(0, Create_procedure_stmtContext);
    }
    statement() {
        return this.tryGetRuleContext(0, StatementContext);
    }
    constructor(parent, invokingState) {
        super(parent, invokingState);
    }
    // @Override
    get ruleIndex() { return TSqlParser.RULE_batch; }
    // @Override
    enterRule(listener) {
        if (listener.enterBatch) {
            listener.enterBatch(this);
        }
    }
    // @Override
    exitRule(listener) {
        if (listener.exitBatch) {
            listener.exitBatch(this);
        }
    }
    // @Override
    accept(visitor) {
        if (visitor.visitBatch) {
            return visitor.visitBatch(this);
        }
        else {
            return visitor.visitChildren(this);
        }
    }
}
exports.BatchContext = BatchContext;
class Create_procedure_stmtContext extends ParserRuleContext_1.ParserRuleContext {
    CREATE() { return this.getToken(TSqlParser.CREATE, 0); }
    name_ref() {
        return this.getRuleContext(0, Name_refContext);
    }
    AS() { return this.getToken(TSqlParser.AS, 0); }
    block() {
        return this.getRuleContext(0, BlockContext);
    }
    PROCEDURE() { return this.tryGetToken(TSqlParser.PROCEDURE, 0); }
    PROC() { return this.tryGetToken(TSqlParser.PROC, 0); }
    OR() { return this.tryGetToken(TSqlParser.OR, 0); }
    ALTER() { return this.tryGetToken(TSqlParser.ALTER, 0); }
    param_list() {
        return this.tryGetRuleContext(0, Param_listContext);
    }
    constructor(parent, invokingState) {
        super(parent, invokingState);
    }
    // @Override
    get ruleIndex() { return TSqlParser.RULE_create_procedure_stmt; }
    // @Override
    enterRule(listener) {
        if (listener.enterCreate_procedure_stmt) {
            listener.enterCreate_procedure_stmt(this);
        }
    }
    // @Override
    exitRule(listener) {
        if (listener.exitCreate_procedure_stmt) {
            listener.exitCreate_procedure_stmt(this);
        }
    }
    // @Override
    accept(visitor) {
        if (visitor.visitCreate_procedure_stmt) {
            return visitor.visitCreate_procedure_stmt(this);
        }
        else {
            return visitor.visitChildren(this);
        }
    }
}
exports.Create_procedure_stmtContext = Create_procedure_stmtContext;
class Name_refContext extends ParserRuleContext_1.ParserRuleContext {
    ID(i) {
        if (i === undefined) {
            return this.getTokens(TSqlParser.ID);
        }
        else {
            return this.getToken(TSqlParser.ID, i);
        }
    }
    BRACKET_ID(i) {
        if (i === undefined) {
            return this.getTokens(TSqlParser.BRACKET_ID);
        }
        else {
            return this.getToken(TSqlParser.BRACKET_ID, i);
        }
    }
    DOT(i) {
        if (i === undefined) {
            return this.getTokens(TSqlParser.DOT);
        }
        else {
            return this.getToken(TSqlParser.DOT, i);
        }
    }
    constructor(parent, invokingState) {
        super(parent, invokingState);
    }
    // @Override
    get ruleIndex() { return TSqlParser.RULE_name_ref; }
    // @Override
    enterRule(listener) {
        if (listener.enterName_ref) {
            listener.enterName_ref(this);
        }
    }
    // @Override
    exitRule(listener) {
        if (listener.exitName_ref) {
            listener.exitName_ref(this);
        }
    }
    // @Override
    accept(visitor) {
        if (visitor.visitName_ref) {
            return visitor.visitName_ref(this);
        }
        else {
            return visitor.visitChildren(this);
        }
    }
}
exports.Name_refContext = Name_refContext;
class Param_listContext extends ParserRuleContext_1.ParserRuleContext {
    param(i) {
        if (i === undefined) {
            return this.getRuleContexts(ParamContext);
        }
        else {
            return this.getRuleContext(i, ParamContext);
        }
    }
    COMMA(i) {
        if (i === undefined) {
            return this.getTokens(TSqlParser.COMMA);
        }
        else {
            return this.getToken(TSqlParser.COMMA, i);
        }
    }
    constructor(parent, invokingState) {
        super(parent, invokingState);
    }
    // @Override
    get ruleIndex() { return TSqlParser.RULE_param_list; }
    // @Override
    enterRule(listener) {
        if (listener.enterParam_list) {
            listener.enterParam_list(this);
        }
    }
    // @Override
    exitRule(listener) {
        if (listener.exitParam_list) {
            listener.exitParam_list(this);
        }
    }
    // @Override
    accept(visitor) {
        if (visitor.visitParam_list) {
            return visitor.visitParam_list(this);
        }
        else {
            return visitor.visitChildren(this);
        }
    }
}
exports.Param_listContext = Param_listContext;
class ParamContext extends ParserRuleContext_1.ParserRuleContext {
    VAR() { return this.getToken(TSqlParser.VAR, 0); }
    data_type() {
        return this.getRuleContext(0, Data_typeContext);
    }
    OUTPUT() { return this.tryGetToken(TSqlParser.OUTPUT, 0); }
    OUT() { return this.tryGetToken(TSqlParser.OUT, 0); }
    constructor(parent, invokingState) {
        super(parent, invokingState);
    }
    // @Override
    get ruleIndex() { return TSqlParser.RULE_param; }
    // @Override
    enterRule(listener) {
        if (listener.enterParam) {
            listener.enterParam(this);
        }
    }
    // @Override
    exitRule(listener) {
        if (listener.exitParam) {
            listener.exitParam(this);
        }
    }
    // @Override
    accept(visitor) {
        if (visitor.visitParam) {
            return visitor.visitParam(this);
        }
        else {
            return visitor.visitChildren(this);
        }
    }
}
exports.ParamContext = ParamContext;
class Data_typeContext extends ParserRuleContext_1.ParserRuleContext {
    INT() { return this.tryGetToken(TSqlParser.INT, 0); }
    BIGINT() { return this.tryGetToken(TSqlParser.BIGINT, 0); }
    FLOAT() { return this.tryGetToken(TSqlParser.FLOAT, 0); }
    REAL() { return this.tryGetToken(TSqlParser.REAL, 0); }
    BIT() { return this.tryGetToken(TSqlParser.BIT, 0); }
    DATE() { return this.tryGetToken(TSqlParser.DATE, 0); }
    DATETIME2() { return this.tryGetToken(TSqlParser.DATETIME2, 0); }
    DATETIMEOFFSET() { return this.tryGetToken(TSqlParser.DATETIMEOFFSET, 0); }
    UNIQUEIDENTIFIER() { return this.tryGetToken(TSqlParser.UNIQUEIDENTIFIER, 0); }
    LPAREN() { return this.tryGetToken(TSqlParser.LPAREN, 0); }
    DECIMAL_LITERAL(i) {
        if (i === undefined) {
            return this.getTokens(TSqlParser.DECIMAL_LITERAL);
        }
        else {
            return this.getToken(TSqlParser.DECIMAL_LITERAL, i);
        }
    }
    RPAREN() { return this.tryGetToken(TSqlParser.RPAREN, 0); }
    DECIMAL() { return this.tryGetToken(TSqlParser.DECIMAL, 0); }
    NUMERIC() { return this.tryGetToken(TSqlParser.NUMERIC, 0); }
    COMMA() { return this.tryGetToken(TSqlParser.COMMA, 0); }
    NVARCHAR() { return this.tryGetToken(TSqlParser.NVARCHAR, 0); }
    VARCHAR() { return this.tryGetToken(TSqlParser.VARCHAR, 0); }
    CHAR() { return this.tryGetToken(TSqlParser.CHAR, 0); }
    VARBINARY() { return this.tryGetToken(TSqlParser.VARBINARY, 0); }
    MAX() { return this.tryGetToken(TSqlParser.MAX, 0); }
    constructor(parent, invokingState) {
        super(parent, invokingState);
    }
    // @Override
    get ruleIndex() { return TSqlParser.RULE_data_type; }
    // @Override
    enterRule(listener) {
        if (listener.enterData_type) {
            listener.enterData_type(this);
        }
    }
    // @Override
    exitRule(listener) {
        if (listener.exitData_type) {
            listener.exitData_type(this);
        }
    }
    // @Override
    accept(visitor) {
        if (visitor.visitData_type) {
            return visitor.visitData_type(this);
        }
        else {
            return visitor.visitChildren(this);
        }
    }
}
exports.Data_typeContext = Data_typeContext;
class BlockContext extends ParserRuleContext_1.ParserRuleContext {
    BEGIN() { return this.getToken(TSqlParser.BEGIN, 0); }
    END() { return this.getToken(TSqlParser.END, 0); }
    statement(i) {
        if (i === undefined) {
            return this.getRuleContexts(StatementContext);
        }
        else {
            return this.getRuleContext(i, StatementContext);
        }
    }
    constructor(parent, invokingState) {
        super(parent, invokingState);
    }
    // @Override
    get ruleIndex() { return TSqlParser.RULE_block; }
    // @Override
    enterRule(listener) {
        if (listener.enterBlock) {
            listener.enterBlock(this);
        }
    }
    // @Override
    exitRule(listener) {
        if (listener.exitBlock) {
            listener.exitBlock(this);
        }
    }
    // @Override
    accept(visitor) {
        if (visitor.visitBlock) {
            return visitor.visitBlock(this);
        }
        else {
            return visitor.visitChildren(this);
        }
    }
}
exports.BlockContext = BlockContext;
class StatementContext extends ParserRuleContext_1.ParserRuleContext {
    block() {
        return this.tryGetRuleContext(0, BlockContext);
    }
    set_nocount_stmt() {
        return this.tryGetRuleContext(0, Set_nocount_stmtContext);
    }
    assignment_stmt() {
        return this.tryGetRuleContext(0, Assignment_stmtContext);
    }
    if_stmt() {
        return this.tryGetRuleContext(0, If_stmtContext);
    }
    while_stmt() {
        return this.tryGetRuleContext(0, While_stmtContext);
    }
    return_stmt() {
        return this.tryGetRuleContext(0, Return_stmtContext);
    }
    throw_stmt() {
        return this.tryGetRuleContext(0, Throw_stmtContext);
    }
    dml_stmt() {
        return this.tryGetRuleContext(0, Dml_stmtContext);
    }
    SEMICOLON() { return this.tryGetToken(TSqlParser.SEMICOLON, 0); }
    constructor(parent, invokingState) {
        super(parent, invokingState);
    }
    // @Override
    get ruleIndex() { return TSqlParser.RULE_statement; }
    // @Override
    enterRule(listener) {
        if (listener.enterStatement) {
            listener.enterStatement(this);
        }
    }
    // @Override
    exitRule(listener) {
        if (listener.exitStatement) {
            listener.exitStatement(this);
        }
    }
    // @Override
    accept(visitor) {
        if (visitor.visitStatement) {
            return visitor.visitStatement(this);
        }
        else {
            return visitor.visitChildren(this);
        }
    }
}
exports.StatementContext = StatementContext;
class Set_nocount_stmtContext extends ParserRuleContext_1.ParserRuleContext {
    SET() { return this.getToken(TSqlParser.SET, 0); }
    NOCOUNT() { return this.getToken(TSqlParser.NOCOUNT, 0); }
    ON() { return this.tryGetToken(TSqlParser.ON, 0); }
    OFF() { return this.tryGetToken(TSqlParser.OFF, 0); }
    constructor(parent, invokingState) {
        super(parent, invokingState);
    }
    // @Override
    get ruleIndex() { return TSqlParser.RULE_set_nocount_stmt; }
    // @Override
    enterRule(listener) {
        if (listener.enterSet_nocount_stmt) {
            listener.enterSet_nocount_stmt(this);
        }
    }
    // @Override
    exitRule(listener) {
        if (listener.exitSet_nocount_stmt) {
            listener.exitSet_nocount_stmt(this);
        }
    }
    // @Override
    accept(visitor) {
        if (visitor.visitSet_nocount_stmt) {
            return visitor.visitSet_nocount_stmt(this);
        }
        else {
            return visitor.visitChildren(this);
        }
    }
}
exports.Set_nocount_stmtContext = Set_nocount_stmtContext;
class Assignment_stmtContext extends ParserRuleContext_1.ParserRuleContext {
    SET() { return this.getToken(TSqlParser.SET, 0); }
    VAR() { return this.getToken(TSqlParser.VAR, 0); }
    EQ() { return this.getToken(TSqlParser.EQ, 0); }
    expression() {
        return this.getRuleContext(0, ExpressionContext);
    }
    constructor(parent, invokingState) {
        super(parent, invokingState);
    }
    // @Override
    get ruleIndex() { return TSqlParser.RULE_assignment_stmt; }
    // @Override
    enterRule(listener) {
        if (listener.enterAssignment_stmt) {
            listener.enterAssignment_stmt(this);
        }
    }
    // @Override
    exitRule(listener) {
        if (listener.exitAssignment_stmt) {
            listener.exitAssignment_stmt(this);
        }
    }
    // @Override
    accept(visitor) {
        if (visitor.visitAssignment_stmt) {
            return visitor.visitAssignment_stmt(this);
        }
        else {
            return visitor.visitChildren(this);
        }
    }
}
exports.Assignment_stmtContext = Assignment_stmtContext;
class If_stmtContext extends ParserRuleContext_1.ParserRuleContext {
    IF() { return this.getToken(TSqlParser.IF, 0); }
    expression() {
        return this.getRuleContext(0, ExpressionContext);
    }
    block(i) {
        if (i === undefined) {
            return this.getRuleContexts(BlockContext);
        }
        else {
            return this.getRuleContext(i, BlockContext);
        }
    }
    ELSE() { return this.tryGetToken(TSqlParser.ELSE, 0); }
    constructor(parent, invokingState) {
        super(parent, invokingState);
    }
    // @Override
    get ruleIndex() { return TSqlParser.RULE_if_stmt; }
    // @Override
    enterRule(listener) {
        if (listener.enterIf_stmt) {
            listener.enterIf_stmt(this);
        }
    }
    // @Override
    exitRule(listener) {
        if (listener.exitIf_stmt) {
            listener.exitIf_stmt(this);
        }
    }
    // @Override
    accept(visitor) {
        if (visitor.visitIf_stmt) {
            return visitor.visitIf_stmt(this);
        }
        else {
            return visitor.visitChildren(this);
        }
    }
}
exports.If_stmtContext = If_stmtContext;
class While_stmtContext extends ParserRuleContext_1.ParserRuleContext {
    WHILE() { return this.getToken(TSqlParser.WHILE, 0); }
    expression() {
        return this.getRuleContext(0, ExpressionContext);
    }
    block() {
        return this.getRuleContext(0, BlockContext);
    }
    constructor(parent, invokingState) {
        super(parent, invokingState);
    }
    // @Override
    get ruleIndex() { return TSqlParser.RULE_while_stmt; }
    // @Override
    enterRule(listener) {
        if (listener.enterWhile_stmt) {
            listener.enterWhile_stmt(this);
        }
    }
    // @Override
    exitRule(listener) {
        if (listener.exitWhile_stmt) {
            listener.exitWhile_stmt(this);
        }
    }
    // @Override
    accept(visitor) {
        if (visitor.visitWhile_stmt) {
            return visitor.visitWhile_stmt(this);
        }
        else {
            return visitor.visitChildren(this);
        }
    }
}
exports.While_stmtContext = While_stmtContext;
class Return_stmtContext extends ParserRuleContext_1.ParserRuleContext {
    RETURN() { return this.getToken(TSqlParser.RETURN, 0); }
    expression() {
        return this.tryGetRuleContext(0, ExpressionContext);
    }
    constructor(parent, invokingState) {
        super(parent, invokingState);
    }
    // @Override
    get ruleIndex() { return TSqlParser.RULE_return_stmt; }
    // @Override
    enterRule(listener) {
        if (listener.enterReturn_stmt) {
            listener.enterReturn_stmt(this);
        }
    }
    // @Override
    exitRule(listener) {
        if (listener.exitReturn_stmt) {
            listener.exitReturn_stmt(this);
        }
    }
    // @Override
    accept(visitor) {
        if (visitor.visitReturn_stmt) {
            return visitor.visitReturn_stmt(this);
        }
        else {
            return visitor.visitChildren(this);
        }
    }
}
exports.Return_stmtContext = Return_stmtContext;
class Throw_stmtContext extends ParserRuleContext_1.ParserRuleContext {
    THROW() { return this.getToken(TSqlParser.THROW, 0); }
    COMMA(i) {
        if (i === undefined) {
            return this.getTokens(TSqlParser.COMMA);
        }
        else {
            return this.getToken(TSqlParser.COMMA, i);
        }
    }
    STRING_LITERAL() { return this.getToken(TSqlParser.STRING_LITERAL, 0); }
    DECIMAL_LITERAL(i) {
        if (i === undefined) {
            return this.getTokens(TSqlParser.DECIMAL_LITERAL);
        }
        else {
            return this.getToken(TSqlParser.DECIMAL_LITERAL, i);
        }
    }
    VAR() { return this.tryGetToken(TSqlParser.VAR, 0); }
    expression() {
        return this.tryGetRuleContext(0, ExpressionContext);
    }
    constructor(parent, invokingState) {
        super(parent, invokingState);
    }
    // @Override
    get ruleIndex() { return TSqlParser.RULE_throw_stmt; }
    // @Override
    enterRule(listener) {
        if (listener.enterThrow_stmt) {
            listener.enterThrow_stmt(this);
        }
    }
    // @Override
    exitRule(listener) {
        if (listener.exitThrow_stmt) {
            listener.exitThrow_stmt(this);
        }
    }
    // @Override
    accept(visitor) {
        if (visitor.visitThrow_stmt) {
            return visitor.visitThrow_stmt(this);
        }
        else {
            return visitor.visitChildren(this);
        }
    }
}
exports.Throw_stmtContext = Throw_stmtContext;
class Dml_stmtContext extends ParserRuleContext_1.ParserRuleContext {
    select_stmt() {
        return this.tryGetRuleContext(0, Select_stmtContext);
    }
    insert_stmt() {
        return this.tryGetRuleContext(0, Insert_stmtContext);
    }
    update_stmt() {
        return this.tryGetRuleContext(0, Update_stmtContext);
    }
    delete_stmt() {
        return this.tryGetRuleContext(0, Delete_stmtContext);
    }
    constructor(parent, invokingState) {
        super(parent, invokingState);
    }
    // @Override
    get ruleIndex() { return TSqlParser.RULE_dml_stmt; }
    // @Override
    enterRule(listener) {
        if (listener.enterDml_stmt) {
            listener.enterDml_stmt(this);
        }
    }
    // @Override
    exitRule(listener) {
        if (listener.exitDml_stmt) {
            listener.exitDml_stmt(this);
        }
    }
    // @Override
    accept(visitor) {
        if (visitor.visitDml_stmt) {
            return visitor.visitDml_stmt(this);
        }
        else {
            return visitor.visitChildren(this);
        }
    }
}
exports.Dml_stmtContext = Dml_stmtContext;
class Select_stmtContext extends ParserRuleContext_1.ParserRuleContext {
    SELECT() { return this.getToken(TSqlParser.SELECT, 0); }
    select_list() {
        return this.getRuleContext(0, Select_listContext);
    }
    FROM() { return this.tryGetToken(TSqlParser.FROM, 0); }
    table_source() {
        return this.tryGetRuleContext(0, Table_sourceContext);
    }
    WHERE() { return this.tryGetToken(TSqlParser.WHERE, 0); }
    expression() {
        return this.tryGetRuleContext(0, ExpressionContext);
    }
    constructor(parent, invokingState) {
        super(parent, invokingState);
    }
    // @Override
    get ruleIndex() { return TSqlParser.RULE_select_stmt; }
    // @Override
    enterRule(listener) {
        if (listener.enterSelect_stmt) {
            listener.enterSelect_stmt(this);
        }
    }
    // @Override
    exitRule(listener) {
        if (listener.exitSelect_stmt) {
            listener.exitSelect_stmt(this);
        }
    }
    // @Override
    accept(visitor) {
        if (visitor.visitSelect_stmt) {
            return visitor.visitSelect_stmt(this);
        }
        else {
            return visitor.visitChildren(this);
        }
    }
}
exports.Select_stmtContext = Select_stmtContext;
class Select_listContext extends ParserRuleContext_1.ParserRuleContext {
    STAR() { return this.tryGetToken(TSqlParser.STAR, 0); }
    expression() {
        return this.tryGetRuleContext(0, ExpressionContext);
    }
    ID() { return this.tryGetToken(TSqlParser.ID, 0); }
    AS() { return this.tryGetToken(TSqlParser.AS, 0); }
    constructor(parent, invokingState) {
        super(parent, invokingState);
    }
    // @Override
    get ruleIndex() { return TSqlParser.RULE_select_list; }
    // @Override
    enterRule(listener) {
        if (listener.enterSelect_list) {
            listener.enterSelect_list(this);
        }
    }
    // @Override
    exitRule(listener) {
        if (listener.exitSelect_list) {
            listener.exitSelect_list(this);
        }
    }
    // @Override
    accept(visitor) {
        if (visitor.visitSelect_list) {
            return visitor.visitSelect_list(this);
        }
        else {
            return visitor.visitChildren(this);
        }
    }
}
exports.Select_listContext = Select_listContext;
class Table_sourceContext extends ParserRuleContext_1.ParserRuleContext {
    name_ref() {
        return this.getRuleContext(0, Name_refContext);
    }
    constructor(parent, invokingState) {
        super(parent, invokingState);
    }
    // @Override
    get ruleIndex() { return TSqlParser.RULE_table_source; }
    // @Override
    enterRule(listener) {
        if (listener.enterTable_source) {
            listener.enterTable_source(this);
        }
    }
    // @Override
    exitRule(listener) {
        if (listener.exitTable_source) {
            listener.exitTable_source(this);
        }
    }
    // @Override
    accept(visitor) {
        if (visitor.visitTable_source) {
            return visitor.visitTable_source(this);
        }
        else {
            return visitor.visitChildren(this);
        }
    }
}
exports.Table_sourceContext = Table_sourceContext;
class Insert_stmtContext extends ParserRuleContext_1.ParserRuleContext {
    INSERT() { return this.getToken(TSqlParser.INSERT, 0); }
    name_ref() {
        return this.getRuleContext(0, Name_refContext);
    }
    VALUES() { return this.getToken(TSqlParser.VALUES, 0); }
    LPAREN(i) {
        if (i === undefined) {
            return this.getTokens(TSqlParser.LPAREN);
        }
        else {
            return this.getToken(TSqlParser.LPAREN, i);
        }
    }
    expression_list() {
        return this.getRuleContext(0, Expression_listContext);
    }
    RPAREN(i) {
        if (i === undefined) {
            return this.getTokens(TSqlParser.RPAREN);
        }
        else {
            return this.getToken(TSqlParser.RPAREN, i);
        }
    }
    INTO() { return this.tryGetToken(TSqlParser.INTO, 0); }
    column_list() {
        return this.tryGetRuleContext(0, Column_listContext);
    }
    constructor(parent, invokingState) {
        super(parent, invokingState);
    }
    // @Override
    get ruleIndex() { return TSqlParser.RULE_insert_stmt; }
    // @Override
    enterRule(listener) {
        if (listener.enterInsert_stmt) {
            listener.enterInsert_stmt(this);
        }
    }
    // @Override
    exitRule(listener) {
        if (listener.exitInsert_stmt) {
            listener.exitInsert_stmt(this);
        }
    }
    // @Override
    accept(visitor) {
        if (visitor.visitInsert_stmt) {
            return visitor.visitInsert_stmt(this);
        }
        else {
            return visitor.visitChildren(this);
        }
    }
}
exports.Insert_stmtContext = Insert_stmtContext;
class Column_listContext extends ParserRuleContext_1.ParserRuleContext {
    name_ref(i) {
        if (i === undefined) {
            return this.getRuleContexts(Name_refContext);
        }
        else {
            return this.getRuleContext(i, Name_refContext);
        }
    }
    COMMA(i) {
        if (i === undefined) {
            return this.getTokens(TSqlParser.COMMA);
        }
        else {
            return this.getToken(TSqlParser.COMMA, i);
        }
    }
    constructor(parent, invokingState) {
        super(parent, invokingState);
    }
    // @Override
    get ruleIndex() { return TSqlParser.RULE_column_list; }
    // @Override
    enterRule(listener) {
        if (listener.enterColumn_list) {
            listener.enterColumn_list(this);
        }
    }
    // @Override
    exitRule(listener) {
        if (listener.exitColumn_list) {
            listener.exitColumn_list(this);
        }
    }
    // @Override
    accept(visitor) {
        if (visitor.visitColumn_list) {
            return visitor.visitColumn_list(this);
        }
        else {
            return visitor.visitChildren(this);
        }
    }
}
exports.Column_listContext = Column_listContext;
class Expression_listContext extends ParserRuleContext_1.ParserRuleContext {
    expression(i) {
        if (i === undefined) {
            return this.getRuleContexts(ExpressionContext);
        }
        else {
            return this.getRuleContext(i, ExpressionContext);
        }
    }
    COMMA(i) {
        if (i === undefined) {
            return this.getTokens(TSqlParser.COMMA);
        }
        else {
            return this.getToken(TSqlParser.COMMA, i);
        }
    }
    constructor(parent, invokingState) {
        super(parent, invokingState);
    }
    // @Override
    get ruleIndex() { return TSqlParser.RULE_expression_list; }
    // @Override
    enterRule(listener) {
        if (listener.enterExpression_list) {
            listener.enterExpression_list(this);
        }
    }
    // @Override
    exitRule(listener) {
        if (listener.exitExpression_list) {
            listener.exitExpression_list(this);
        }
    }
    // @Override
    accept(visitor) {
        if (visitor.visitExpression_list) {
            return visitor.visitExpression_list(this);
        }
        else {
            return visitor.visitChildren(this);
        }
    }
}
exports.Expression_listContext = Expression_listContext;
class Update_stmtContext extends ParserRuleContext_1.ParserRuleContext {
    UPDATE() { return this.getToken(TSqlParser.UPDATE, 0); }
    name_ref() {
        return this.getRuleContext(0, Name_refContext);
    }
    SET() { return this.getToken(TSqlParser.SET, 0); }
    assignment_list() {
        return this.getRuleContext(0, Assignment_listContext);
    }
    WHERE() { return this.tryGetToken(TSqlParser.WHERE, 0); }
    expression() {
        return this.tryGetRuleContext(0, ExpressionContext);
    }
    constructor(parent, invokingState) {
        super(parent, invokingState);
    }
    // @Override
    get ruleIndex() { return TSqlParser.RULE_update_stmt; }
    // @Override
    enterRule(listener) {
        if (listener.enterUpdate_stmt) {
            listener.enterUpdate_stmt(this);
        }
    }
    // @Override
    exitRule(listener) {
        if (listener.exitUpdate_stmt) {
            listener.exitUpdate_stmt(this);
        }
    }
    // @Override
    accept(visitor) {
        if (visitor.visitUpdate_stmt) {
            return visitor.visitUpdate_stmt(this);
        }
        else {
            return visitor.visitChildren(this);
        }
    }
}
exports.Update_stmtContext = Update_stmtContext;
class Assignment_listContext extends ParserRuleContext_1.ParserRuleContext {
    raw_assignment(i) {
        if (i === undefined) {
            return this.getRuleContexts(Raw_assignmentContext);
        }
        else {
            return this.getRuleContext(i, Raw_assignmentContext);
        }
    }
    COMMA(i) {
        if (i === undefined) {
            return this.getTokens(TSqlParser.COMMA);
        }
        else {
            return this.getToken(TSqlParser.COMMA, i);
        }
    }
    constructor(parent, invokingState) {
        super(parent, invokingState);
    }
    // @Override
    get ruleIndex() { return TSqlParser.RULE_assignment_list; }
    // @Override
    enterRule(listener) {
        if (listener.enterAssignment_list) {
            listener.enterAssignment_list(this);
        }
    }
    // @Override
    exitRule(listener) {
        if (listener.exitAssignment_list) {
            listener.exitAssignment_list(this);
        }
    }
    // @Override
    accept(visitor) {
        if (visitor.visitAssignment_list) {
            return visitor.visitAssignment_list(this);
        }
        else {
            return visitor.visitChildren(this);
        }
    }
}
exports.Assignment_listContext = Assignment_listContext;
class Raw_assignmentContext extends ParserRuleContext_1.ParserRuleContext {
    name_ref() {
        return this.getRuleContext(0, Name_refContext);
    }
    EQ() { return this.getToken(TSqlParser.EQ, 0); }
    expression() {
        return this.getRuleContext(0, ExpressionContext);
    }
    constructor(parent, invokingState) {
        super(parent, invokingState);
    }
    // @Override
    get ruleIndex() { return TSqlParser.RULE_raw_assignment; }
    // @Override
    enterRule(listener) {
        if (listener.enterRaw_assignment) {
            listener.enterRaw_assignment(this);
        }
    }
    // @Override
    exitRule(listener) {
        if (listener.exitRaw_assignment) {
            listener.exitRaw_assignment(this);
        }
    }
    // @Override
    accept(visitor) {
        if (visitor.visitRaw_assignment) {
            return visitor.visitRaw_assignment(this);
        }
        else {
            return visitor.visitChildren(this);
        }
    }
}
exports.Raw_assignmentContext = Raw_assignmentContext;
class Delete_stmtContext extends ParserRuleContext_1.ParserRuleContext {
    DELETE() { return this.getToken(TSqlParser.DELETE, 0); }
    name_ref() {
        return this.getRuleContext(0, Name_refContext);
    }
    FROM() { return this.tryGetToken(TSqlParser.FROM, 0); }
    WHERE() { return this.tryGetToken(TSqlParser.WHERE, 0); }
    expression() {
        return this.tryGetRuleContext(0, ExpressionContext);
    }
    constructor(parent, invokingState) {
        super(parent, invokingState);
    }
    // @Override
    get ruleIndex() { return TSqlParser.RULE_delete_stmt; }
    // @Override
    enterRule(listener) {
        if (listener.enterDelete_stmt) {
            listener.enterDelete_stmt(this);
        }
    }
    // @Override
    exitRule(listener) {
        if (listener.exitDelete_stmt) {
            listener.exitDelete_stmt(this);
        }
    }
    // @Override
    accept(visitor) {
        if (visitor.visitDelete_stmt) {
            return visitor.visitDelete_stmt(this);
        }
        else {
            return visitor.visitChildren(this);
        }
    }
}
exports.Delete_stmtContext = Delete_stmtContext;
class ExpressionContext extends ParserRuleContext_1.ParserRuleContext {
    literal() {
        return this.tryGetRuleContext(0, LiteralContext);
    }
    VAR() { return this.tryGetToken(TSqlParser.VAR, 0); }
    name_ref() {
        return this.tryGetRuleContext(0, Name_refContext);
    }
    LPAREN() { return this.tryGetToken(TSqlParser.LPAREN, 0); }
    expression(i) {
        if (i === undefined) {
            return this.getRuleContexts(ExpressionContext);
        }
        else {
            return this.getRuleContext(i, ExpressionContext);
        }
    }
    RPAREN() { return this.tryGetToken(TSqlParser.RPAREN, 0); }
    PLUS() { return this.tryGetToken(TSqlParser.PLUS, 0); }
    MINUS() { return this.tryGetToken(TSqlParser.MINUS, 0); }
    STAR() { return this.tryGetToken(TSqlParser.STAR, 0); }
    SLASH() { return this.tryGetToken(TSqlParser.SLASH, 0); }
    PERCENT_SIGN() { return this.tryGetToken(TSqlParser.PERCENT_SIGN, 0); }
    EQ() { return this.tryGetToken(TSqlParser.EQ, 0); }
    NE() { return this.tryGetToken(TSqlParser.NE, 0); }
    LT() { return this.tryGetToken(TSqlParser.LT, 0); }
    GT() { return this.tryGetToken(TSqlParser.GT, 0); }
    LE() { return this.tryGetToken(TSqlParser.LE, 0); }
    GE() { return this.tryGetToken(TSqlParser.GE, 0); }
    AND() { return this.tryGetToken(TSqlParser.AND, 0); }
    OR() { return this.tryGetToken(TSqlParser.OR, 0); }
    constructor(parent, invokingState) {
        super(parent, invokingState);
    }
    // @Override
    get ruleIndex() { return TSqlParser.RULE_expression; }
    // @Override
    enterRule(listener) {
        if (listener.enterExpression) {
            listener.enterExpression(this);
        }
    }
    // @Override
    exitRule(listener) {
        if (listener.exitExpression) {
            listener.exitExpression(this);
        }
    }
    // @Override
    accept(visitor) {
        if (visitor.visitExpression) {
            return visitor.visitExpression(this);
        }
        else {
            return visitor.visitChildren(this);
        }
    }
}
exports.ExpressionContext = ExpressionContext;
class LiteralContext extends ParserRuleContext_1.ParserRuleContext {
    DECIMAL_LITERAL() { return this.tryGetToken(TSqlParser.DECIMAL_LITERAL, 0); }
    FLOAT_LITERAL() { return this.tryGetToken(TSqlParser.FLOAT_LITERAL, 0); }
    STRING_LITERAL() { return this.tryGetToken(TSqlParser.STRING_LITERAL, 0); }
    NSTRING_LITERAL() { return this.tryGetToken(TSqlParser.NSTRING_LITERAL, 0); }
    NULL() { return this.tryGetToken(TSqlParser.NULL, 0); }
    constructor(parent, invokingState) {
        super(parent, invokingState);
    }
    // @Override
    get ruleIndex() { return TSqlParser.RULE_literal; }
    // @Override
    enterRule(listener) {
        if (listener.enterLiteral) {
            listener.enterLiteral(this);
        }
    }
    // @Override
    exitRule(listener) {
        if (listener.exitLiteral) {
            listener.exitLiteral(this);
        }
    }
    // @Override
    accept(visitor) {
        if (visitor.visitLiteral) {
            return visitor.visitLiteral(this);
        }
        else {
            return visitor.visitChildren(this);
        }
    }
}
exports.LiteralContext = LiteralContext;
