// Generated from src/grammar/TSqlParser.g4 by ANTLR 4.9.0-SNAPSHOT


import { ParseTreeVisitor } from "antlr4ts/tree/ParseTreeVisitor";

import { Tsql_fileContext } from "./TSqlParser";
import { BatchContext } from "./TSqlParser";
import { Create_procedure_stmtContext } from "./TSqlParser";
import { Name_refContext } from "./TSqlParser";
import { Param_listContext } from "./TSqlParser";
import { ParamContext } from "./TSqlParser";
import { Data_typeContext } from "./TSqlParser";
import { BlockContext } from "./TSqlParser";
import { StatementContext } from "./TSqlParser";
import { Set_nocount_stmtContext } from "./TSqlParser";
import { Assignment_stmtContext } from "./TSqlParser";
import { If_stmtContext } from "./TSqlParser";
import { While_stmtContext } from "./TSqlParser";
import { Return_stmtContext } from "./TSqlParser";
import { Throw_stmtContext } from "./TSqlParser";
import { Dml_stmtContext } from "./TSqlParser";
import { Select_stmtContext } from "./TSqlParser";
import { Select_listContext } from "./TSqlParser";
import { Table_sourceContext } from "./TSqlParser";
import { Insert_stmtContext } from "./TSqlParser";
import { Column_listContext } from "./TSqlParser";
import { Expression_listContext } from "./TSqlParser";
import { Update_stmtContext } from "./TSqlParser";
import { Assignment_listContext } from "./TSqlParser";
import { Raw_assignmentContext } from "./TSqlParser";
import { Delete_stmtContext } from "./TSqlParser";
import { ExpressionContext } from "./TSqlParser";
import { LiteralContext } from "./TSqlParser";


/**
 * This interface defines a complete generic visitor for a parse tree produced
 * by `TSqlParser`.
 *
 * @param <Result> The return type of the visit operation. Use `void` for
 * operations with no return type.
 */
export interface TSqlParserVisitor<Result> extends ParseTreeVisitor<Result> {
	/**
	 * Visit a parse tree produced by `TSqlParser.tsql_file`.
	 * @param ctx the parse tree
	 * @return the visitor result
	 */
	visitTsql_file?: (ctx: Tsql_fileContext) => Result;

	/**
	 * Visit a parse tree produced by `TSqlParser.batch`.
	 * @param ctx the parse tree
	 * @return the visitor result
	 */
	visitBatch?: (ctx: BatchContext) => Result;

	/**
	 * Visit a parse tree produced by `TSqlParser.create_procedure_stmt`.
	 * @param ctx the parse tree
	 * @return the visitor result
	 */
	visitCreate_procedure_stmt?: (ctx: Create_procedure_stmtContext) => Result;

	/**
	 * Visit a parse tree produced by `TSqlParser.name_ref`.
	 * @param ctx the parse tree
	 * @return the visitor result
	 */
	visitName_ref?: (ctx: Name_refContext) => Result;

	/**
	 * Visit a parse tree produced by `TSqlParser.param_list`.
	 * @param ctx the parse tree
	 * @return the visitor result
	 */
	visitParam_list?: (ctx: Param_listContext) => Result;

	/**
	 * Visit a parse tree produced by `TSqlParser.param`.
	 * @param ctx the parse tree
	 * @return the visitor result
	 */
	visitParam?: (ctx: ParamContext) => Result;

	/**
	 * Visit a parse tree produced by `TSqlParser.data_type`.
	 * @param ctx the parse tree
	 * @return the visitor result
	 */
	visitData_type?: (ctx: Data_typeContext) => Result;

	/**
	 * Visit a parse tree produced by `TSqlParser.block`.
	 * @param ctx the parse tree
	 * @return the visitor result
	 */
	visitBlock?: (ctx: BlockContext) => Result;

	/**
	 * Visit a parse tree produced by `TSqlParser.statement`.
	 * @param ctx the parse tree
	 * @return the visitor result
	 */
	visitStatement?: (ctx: StatementContext) => Result;

	/**
	 * Visit a parse tree produced by `TSqlParser.set_nocount_stmt`.
	 * @param ctx the parse tree
	 * @return the visitor result
	 */
	visitSet_nocount_stmt?: (ctx: Set_nocount_stmtContext) => Result;

	/**
	 * Visit a parse tree produced by `TSqlParser.assignment_stmt`.
	 * @param ctx the parse tree
	 * @return the visitor result
	 */
	visitAssignment_stmt?: (ctx: Assignment_stmtContext) => Result;

	/**
	 * Visit a parse tree produced by `TSqlParser.if_stmt`.
	 * @param ctx the parse tree
	 * @return the visitor result
	 */
	visitIf_stmt?: (ctx: If_stmtContext) => Result;

	/**
	 * Visit a parse tree produced by `TSqlParser.while_stmt`.
	 * @param ctx the parse tree
	 * @return the visitor result
	 */
	visitWhile_stmt?: (ctx: While_stmtContext) => Result;

	/**
	 * Visit a parse tree produced by `TSqlParser.return_stmt`.
	 * @param ctx the parse tree
	 * @return the visitor result
	 */
	visitReturn_stmt?: (ctx: Return_stmtContext) => Result;

	/**
	 * Visit a parse tree produced by `TSqlParser.throw_stmt`.
	 * @param ctx the parse tree
	 * @return the visitor result
	 */
	visitThrow_stmt?: (ctx: Throw_stmtContext) => Result;

	/**
	 * Visit a parse tree produced by `TSqlParser.dml_stmt`.
	 * @param ctx the parse tree
	 * @return the visitor result
	 */
	visitDml_stmt?: (ctx: Dml_stmtContext) => Result;

	/**
	 * Visit a parse tree produced by `TSqlParser.select_stmt`.
	 * @param ctx the parse tree
	 * @return the visitor result
	 */
	visitSelect_stmt?: (ctx: Select_stmtContext) => Result;

	/**
	 * Visit a parse tree produced by `TSqlParser.select_list`.
	 * @param ctx the parse tree
	 * @return the visitor result
	 */
	visitSelect_list?: (ctx: Select_listContext) => Result;

	/**
	 * Visit a parse tree produced by `TSqlParser.table_source`.
	 * @param ctx the parse tree
	 * @return the visitor result
	 */
	visitTable_source?: (ctx: Table_sourceContext) => Result;

	/**
	 * Visit a parse tree produced by `TSqlParser.insert_stmt`.
	 * @param ctx the parse tree
	 * @return the visitor result
	 */
	visitInsert_stmt?: (ctx: Insert_stmtContext) => Result;

	/**
	 * Visit a parse tree produced by `TSqlParser.column_list`.
	 * @param ctx the parse tree
	 * @return the visitor result
	 */
	visitColumn_list?: (ctx: Column_listContext) => Result;

	/**
	 * Visit a parse tree produced by `TSqlParser.expression_list`.
	 * @param ctx the parse tree
	 * @return the visitor result
	 */
	visitExpression_list?: (ctx: Expression_listContext) => Result;

	/**
	 * Visit a parse tree produced by `TSqlParser.update_stmt`.
	 * @param ctx the parse tree
	 * @return the visitor result
	 */
	visitUpdate_stmt?: (ctx: Update_stmtContext) => Result;

	/**
	 * Visit a parse tree produced by `TSqlParser.assignment_list`.
	 * @param ctx the parse tree
	 * @return the visitor result
	 */
	visitAssignment_list?: (ctx: Assignment_listContext) => Result;

	/**
	 * Visit a parse tree produced by `TSqlParser.raw_assignment`.
	 * @param ctx the parse tree
	 * @return the visitor result
	 */
	visitRaw_assignment?: (ctx: Raw_assignmentContext) => Result;

	/**
	 * Visit a parse tree produced by `TSqlParser.delete_stmt`.
	 * @param ctx the parse tree
	 * @return the visitor result
	 */
	visitDelete_stmt?: (ctx: Delete_stmtContext) => Result;

	/**
	 * Visit a parse tree produced by `TSqlParser.expression`.
	 * @param ctx the parse tree
	 * @return the visitor result
	 */
	visitExpression?: (ctx: ExpressionContext) => Result;

	/**
	 * Visit a parse tree produced by `TSqlParser.literal`.
	 * @param ctx the parse tree
	 * @return the visitor result
	 */
	visitLiteral?: (ctx: LiteralContext) => Result;
}

