// Generated from src/grammar/TSqlParser.g4 by ANTLR 4.9.0-SNAPSHOT


import { ParseTreeListener } from "antlr4ts/tree/ParseTreeListener";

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
 * This interface defines a complete listener for a parse tree produced by
 * `TSqlParser`.
 */
export interface TSqlParserListener extends ParseTreeListener {
	/**
	 * Enter a parse tree produced by `TSqlParser.tsql_file`.
	 * @param ctx the parse tree
	 */
	enterTsql_file?: (ctx: Tsql_fileContext) => void;
	/**
	 * Exit a parse tree produced by `TSqlParser.tsql_file`.
	 * @param ctx the parse tree
	 */
	exitTsql_file?: (ctx: Tsql_fileContext) => void;

	/**
	 * Enter a parse tree produced by `TSqlParser.batch`.
	 * @param ctx the parse tree
	 */
	enterBatch?: (ctx: BatchContext) => void;
	/**
	 * Exit a parse tree produced by `TSqlParser.batch`.
	 * @param ctx the parse tree
	 */
	exitBatch?: (ctx: BatchContext) => void;

	/**
	 * Enter a parse tree produced by `TSqlParser.create_procedure_stmt`.
	 * @param ctx the parse tree
	 */
	enterCreate_procedure_stmt?: (ctx: Create_procedure_stmtContext) => void;
	/**
	 * Exit a parse tree produced by `TSqlParser.create_procedure_stmt`.
	 * @param ctx the parse tree
	 */
	exitCreate_procedure_stmt?: (ctx: Create_procedure_stmtContext) => void;

	/**
	 * Enter a parse tree produced by `TSqlParser.name_ref`.
	 * @param ctx the parse tree
	 */
	enterName_ref?: (ctx: Name_refContext) => void;
	/**
	 * Exit a parse tree produced by `TSqlParser.name_ref`.
	 * @param ctx the parse tree
	 */
	exitName_ref?: (ctx: Name_refContext) => void;

	/**
	 * Enter a parse tree produced by `TSqlParser.param_list`.
	 * @param ctx the parse tree
	 */
	enterParam_list?: (ctx: Param_listContext) => void;
	/**
	 * Exit a parse tree produced by `TSqlParser.param_list`.
	 * @param ctx the parse tree
	 */
	exitParam_list?: (ctx: Param_listContext) => void;

	/**
	 * Enter a parse tree produced by `TSqlParser.param`.
	 * @param ctx the parse tree
	 */
	enterParam?: (ctx: ParamContext) => void;
	/**
	 * Exit a parse tree produced by `TSqlParser.param`.
	 * @param ctx the parse tree
	 */
	exitParam?: (ctx: ParamContext) => void;

	/**
	 * Enter a parse tree produced by `TSqlParser.data_type`.
	 * @param ctx the parse tree
	 */
	enterData_type?: (ctx: Data_typeContext) => void;
	/**
	 * Exit a parse tree produced by `TSqlParser.data_type`.
	 * @param ctx the parse tree
	 */
	exitData_type?: (ctx: Data_typeContext) => void;

	/**
	 * Enter a parse tree produced by `TSqlParser.block`.
	 * @param ctx the parse tree
	 */
	enterBlock?: (ctx: BlockContext) => void;
	/**
	 * Exit a parse tree produced by `TSqlParser.block`.
	 * @param ctx the parse tree
	 */
	exitBlock?: (ctx: BlockContext) => void;

	/**
	 * Enter a parse tree produced by `TSqlParser.statement`.
	 * @param ctx the parse tree
	 */
	enterStatement?: (ctx: StatementContext) => void;
	/**
	 * Exit a parse tree produced by `TSqlParser.statement`.
	 * @param ctx the parse tree
	 */
	exitStatement?: (ctx: StatementContext) => void;

	/**
	 * Enter a parse tree produced by `TSqlParser.set_nocount_stmt`.
	 * @param ctx the parse tree
	 */
	enterSet_nocount_stmt?: (ctx: Set_nocount_stmtContext) => void;
	/**
	 * Exit a parse tree produced by `TSqlParser.set_nocount_stmt`.
	 * @param ctx the parse tree
	 */
	exitSet_nocount_stmt?: (ctx: Set_nocount_stmtContext) => void;

	/**
	 * Enter a parse tree produced by `TSqlParser.assignment_stmt`.
	 * @param ctx the parse tree
	 */
	enterAssignment_stmt?: (ctx: Assignment_stmtContext) => void;
	/**
	 * Exit a parse tree produced by `TSqlParser.assignment_stmt`.
	 * @param ctx the parse tree
	 */
	exitAssignment_stmt?: (ctx: Assignment_stmtContext) => void;

	/**
	 * Enter a parse tree produced by `TSqlParser.if_stmt`.
	 * @param ctx the parse tree
	 */
	enterIf_stmt?: (ctx: If_stmtContext) => void;
	/**
	 * Exit a parse tree produced by `TSqlParser.if_stmt`.
	 * @param ctx the parse tree
	 */
	exitIf_stmt?: (ctx: If_stmtContext) => void;

	/**
	 * Enter a parse tree produced by `TSqlParser.while_stmt`.
	 * @param ctx the parse tree
	 */
	enterWhile_stmt?: (ctx: While_stmtContext) => void;
	/**
	 * Exit a parse tree produced by `TSqlParser.while_stmt`.
	 * @param ctx the parse tree
	 */
	exitWhile_stmt?: (ctx: While_stmtContext) => void;

	/**
	 * Enter a parse tree produced by `TSqlParser.return_stmt`.
	 * @param ctx the parse tree
	 */
	enterReturn_stmt?: (ctx: Return_stmtContext) => void;
	/**
	 * Exit a parse tree produced by `TSqlParser.return_stmt`.
	 * @param ctx the parse tree
	 */
	exitReturn_stmt?: (ctx: Return_stmtContext) => void;

	/**
	 * Enter a parse tree produced by `TSqlParser.throw_stmt`.
	 * @param ctx the parse tree
	 */
	enterThrow_stmt?: (ctx: Throw_stmtContext) => void;
	/**
	 * Exit a parse tree produced by `TSqlParser.throw_stmt`.
	 * @param ctx the parse tree
	 */
	exitThrow_stmt?: (ctx: Throw_stmtContext) => void;

	/**
	 * Enter a parse tree produced by `TSqlParser.dml_stmt`.
	 * @param ctx the parse tree
	 */
	enterDml_stmt?: (ctx: Dml_stmtContext) => void;
	/**
	 * Exit a parse tree produced by `TSqlParser.dml_stmt`.
	 * @param ctx the parse tree
	 */
	exitDml_stmt?: (ctx: Dml_stmtContext) => void;

	/**
	 * Enter a parse tree produced by `TSqlParser.select_stmt`.
	 * @param ctx the parse tree
	 */
	enterSelect_stmt?: (ctx: Select_stmtContext) => void;
	/**
	 * Exit a parse tree produced by `TSqlParser.select_stmt`.
	 * @param ctx the parse tree
	 */
	exitSelect_stmt?: (ctx: Select_stmtContext) => void;

	/**
	 * Enter a parse tree produced by `TSqlParser.select_list`.
	 * @param ctx the parse tree
	 */
	enterSelect_list?: (ctx: Select_listContext) => void;
	/**
	 * Exit a parse tree produced by `TSqlParser.select_list`.
	 * @param ctx the parse tree
	 */
	exitSelect_list?: (ctx: Select_listContext) => void;

	/**
	 * Enter a parse tree produced by `TSqlParser.table_source`.
	 * @param ctx the parse tree
	 */
	enterTable_source?: (ctx: Table_sourceContext) => void;
	/**
	 * Exit a parse tree produced by `TSqlParser.table_source`.
	 * @param ctx the parse tree
	 */
	exitTable_source?: (ctx: Table_sourceContext) => void;

	/**
	 * Enter a parse tree produced by `TSqlParser.insert_stmt`.
	 * @param ctx the parse tree
	 */
	enterInsert_stmt?: (ctx: Insert_stmtContext) => void;
	/**
	 * Exit a parse tree produced by `TSqlParser.insert_stmt`.
	 * @param ctx the parse tree
	 */
	exitInsert_stmt?: (ctx: Insert_stmtContext) => void;

	/**
	 * Enter a parse tree produced by `TSqlParser.column_list`.
	 * @param ctx the parse tree
	 */
	enterColumn_list?: (ctx: Column_listContext) => void;
	/**
	 * Exit a parse tree produced by `TSqlParser.column_list`.
	 * @param ctx the parse tree
	 */
	exitColumn_list?: (ctx: Column_listContext) => void;

	/**
	 * Enter a parse tree produced by `TSqlParser.expression_list`.
	 * @param ctx the parse tree
	 */
	enterExpression_list?: (ctx: Expression_listContext) => void;
	/**
	 * Exit a parse tree produced by `TSqlParser.expression_list`.
	 * @param ctx the parse tree
	 */
	exitExpression_list?: (ctx: Expression_listContext) => void;

	/**
	 * Enter a parse tree produced by `TSqlParser.update_stmt`.
	 * @param ctx the parse tree
	 */
	enterUpdate_stmt?: (ctx: Update_stmtContext) => void;
	/**
	 * Exit a parse tree produced by `TSqlParser.update_stmt`.
	 * @param ctx the parse tree
	 */
	exitUpdate_stmt?: (ctx: Update_stmtContext) => void;

	/**
	 * Enter a parse tree produced by `TSqlParser.assignment_list`.
	 * @param ctx the parse tree
	 */
	enterAssignment_list?: (ctx: Assignment_listContext) => void;
	/**
	 * Exit a parse tree produced by `TSqlParser.assignment_list`.
	 * @param ctx the parse tree
	 */
	exitAssignment_list?: (ctx: Assignment_listContext) => void;

	/**
	 * Enter a parse tree produced by `TSqlParser.raw_assignment`.
	 * @param ctx the parse tree
	 */
	enterRaw_assignment?: (ctx: Raw_assignmentContext) => void;
	/**
	 * Exit a parse tree produced by `TSqlParser.raw_assignment`.
	 * @param ctx the parse tree
	 */
	exitRaw_assignment?: (ctx: Raw_assignmentContext) => void;

	/**
	 * Enter a parse tree produced by `TSqlParser.delete_stmt`.
	 * @param ctx the parse tree
	 */
	enterDelete_stmt?: (ctx: Delete_stmtContext) => void;
	/**
	 * Exit a parse tree produced by `TSqlParser.delete_stmt`.
	 * @param ctx the parse tree
	 */
	exitDelete_stmt?: (ctx: Delete_stmtContext) => void;

	/**
	 * Enter a parse tree produced by `TSqlParser.expression`.
	 * @param ctx the parse tree
	 */
	enterExpression?: (ctx: ExpressionContext) => void;
	/**
	 * Exit a parse tree produced by `TSqlParser.expression`.
	 * @param ctx the parse tree
	 */
	exitExpression?: (ctx: ExpressionContext) => void;

	/**
	 * Enter a parse tree produced by `TSqlParser.literal`.
	 * @param ctx the parse tree
	 */
	enterLiteral?: (ctx: LiteralContext) => void;
	/**
	 * Exit a parse tree produced by `TSqlParser.literal`.
	 * @param ctx the parse tree
	 */
	exitLiteral?: (ctx: LiteralContext) => void;
}

