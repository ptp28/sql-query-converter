# SQL Converter: PostgreSQL to T-SQL

A deterministic, rule-based converter for migrating PostgreSQL stored procedures to SQL Server (T-SQL).

## 🚀 Status: v1 Beta

The project has migrated to a robust **AST-based architecture**. It successfully parses PostgreSQL procedures, transforms them into an intermediate representation, and emits valid T-SQL.

**Current Capabilities:**
-   **Full AST Parsing**: Uses `libpg-query` (wasm) for PostgreSQL and a custom recursive descent parser for PL/pgSQL control flow.
-   **Control Flow**: Supports `IF`, `ELSE IF`, `ELSE`, `WHILE`, and `LOOP`.
-   **Static Analysis**: Deterministic variable replacement in SQL strings.
-   **Validation**: Built-in T-SQL validator (ANTLR4) ensures output correctness.

---

## 📜 Technical Architecture (v1)

### 1. Core Principles
-   **Deterministic**: No guessing. Rules are explicit.
-   **Pipeline**: `Parse (PG) -> Transform (IR) -> Emit (T-SQL) -> Validate`.
-   **Safety**: Invalid or unsupported logic results in explicit diagnostic errors.

### 2. Pipeline
1.  **Parse**:
    -   `@wm/ast-postgres`: Parses general SQL structure.
    -   `@wm/ast-plpgsql`: Parses procedural control flow (BEGIN/END, IF, assignment).
2.  **Transform**:
    -   `@wm/converter`: Maps AST nodes to a dialect-neutral **Intermediate Representation (IR)**.
    -   Performs type mapping and parameter substitution (e.g., `p_id` -> `@p_id`).
3.  **Emit**:
    -   Generates T-SQL code from the IR.
4.  **Validate**:
    -   `@wm/validator-tsql`: Uses ANTLR4 to verify the generated T-SQL syntax.

### 3. Repository Structure

| Package | Purpose |
|---------|---------|
| `apps/web` | React frontend with Material UI and real-time conversion. |
| `apps/api` | Node.js (Express/TRPC) backend service. |
| `packages/ast-postgres` | PostgreSQL parser (libpg-query wrapper). |
| `packages/ast-plpgsql` | Custom parser for PL/pgSQL bodies. |
| `packages/ir` | Intermediate Representation type definitions. |
| `packages/converter` | Core transformation logic and T-SQL emitter. |
| `packages/validator-tsql` | ANTLR4-based T-SQL validator. |
| `packages/api-contract` | Shared TRPC router and types. |

### 4. Implemented Features
-   **Procedures**: `CREATE PROCEDURE`, IN/OUT parameters.
-   **Control Flow**: `IF/THEN/ELSE`, `WHILE`, `LOOP` (mapped to `WHILE 1=1`).
-   **Statements**: `UPDATE`, `INSERT`, `DELETE`, `SELECT`, `RETURN`, `THROW`.
-   **Type Mapping**: `int`, `text`, `boolean`, `timestamp` -> T-SQL equivalents.
-   **Variable Handling**: Automatic `@` prefixing for variables in T-SQL.

**Explicitly Unsupported (Future Work)**:
-   Cursors (`DECLARE CURSOR`).
-   Dynamic SQL (`EXECUTE`).
-   Complex Triggers.
-   `SELECT INTO`.

---

## 🚀 Getting Started

### Prerequisites
-   Node.js (LTS)
-   npm (v11+)

### Installation

```bash
# Install dependencies
npm install

# Start development server (Frontend + Backend)
npm run dev
```

The web application will run at `http://localhost:5173` and the API at `http://localhost:4000`.

## 🤝 Contributing

See `AGENTS.md` for guidelines on architectural standards and implementation details for AI agents.
