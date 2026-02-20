# AGENTS.md

## 🤖 Mission Control

**Protocol for AI Agents:**
1.  **Read this file first** before starting any task.
2.  **Check `task.md`** for the current active task list.
3.  **Adhere to the Technical Spec** defined in `README.md`. The architecture is strict: `Parser -> IR -> Emit`.
4.  **No Shortcuts**: Do not use regex for parsing complex SQL. Use the defined parsers (`libpg-query`, ANTLR).

## 🏗️ Architecture & Standards

### Core Pipeline (v1 Implemented)
1.  **Parse**:
    -   `@wm/ast-postgres`: Parses the overall SQL statement.
    -   `@wm/ast-plpgsql`: Parses the procedural body (recursive descent).
2.  **Intermediate Representation (IR)**:
    -   `@wm/ir`: Defines the schema for Procedures, Blocks, Statements, and Expressions.
    -   `@wm/converter`: Transformation logic (Postgres AST -> IR).
3.  **Emit**:
    -   `@wm/converter`: Generates T-SQL from IR, handling formatting and variable prefixes (`@`).
4.  **Validate**:
    -   `@wm/validator-tsql`: ANTLR4-based parser checks the generated T-SQL for syntax errors.

### Non-Negotiables
-   **No Regex for Parsing**: Do not revert to regex for parsing logic. Use the AST.
-   **Strict Typing**: Maintain full type safety across the pipeline.
-   **Validation**: All new features must include golden tests (`packages/converter/test/golden-tests.ts`).

## 🗺️ Roadmap & Current Status

**Current Phase:** `v1 Beta` (Core Architecture Complete)

The v1 architecture is live. The focus is now on **expanding coverage** and **polishing**.

### Next Steps for Agents
1.  **Expand Statement Support**: Implement `SELECT INTO`, `CASE`, `FOR` loops (integer ranges).
2.  **Advanced Features**: Add support for Cursors and complex Exception Handling.
3.  **Frontend**: Enhance the UI with diff views or file upload capabilities.

## 📂 Repository Structure

-   `/apps/web`: React frontend (Vite, MUI, TRPC)
-   `/apps/api`: Node.js backend (Express, TRPC)
-   `/packages/ast-postgres`: PostgreSQL parser wrapper
-   `/packages/ast-plpgsql`: PL/pgSQL parser implementation
-   `/packages/ir`: Shared IR type definitions
-   `/packages/converter`: Core conversion library (Transform + Emit)
-   `/packages/validator-tsql`: T-SQL Validator (ANTLR4)
-   `/packages/api-contract`: Shared API types

