# Contributing to SQL Converter

Thank you for your interest in contributing! This project aims to provide a robust, deterministic tool for converting PostgreSQL stored procedures to T-SQL.

## 🚀 Getting Started

1.  **Fork the Repository**: Create your own fork and clone it effectively.
2.  **Install Dependencies**:
    ```bash
    npm install
    ```
3.  **Run Development Environment**:
    ```bash
    npm run dev
    ```
    This starts both the React frontend (locahost:5173) and the Node.js API (localhost:4000).

    Alternatively, run with Docker:
    ```bash
    npm run dev:docker
    ```

## 🏗️ Architecture

The project is a Monorepo using npm workspaces.

-   `apps/web`: React Frontend.
-   `apps/api`: Node Backend.
-   `packages/converter`: Core logic (AST -> IR -> Emit).
-   `packages/validator-tsql`: ANTLR4-based validator.

**Code Flow:**
1.  **Parse**: Input SQL is parsed into AST (`@wm/ast-postgres`, `@wm/ast-plpgsql`).
2.  **Transform**: AST is converted to a neutral Intermediate Representation (`@wm/ir`).
3.  **Emit**: IR is transformed into T-SQL string (`@wm/converter`).
4.  **Validate**: Generated T-SQL is validated (`@wm/validator-tsql`).

## 🧪 Testing

We rely on **Golden Tests** to ensure stability.

-   **Run Tests**:
    ```bash
    npx tsx packages/converter/test/golden-tests.ts
    ```
-   **Add a Test**: Open `packages/converter/test/golden-tests.ts` and add a new case to the `testCases` array.

## 📝 Coding Standards

-   **Strict Typing**: No `any`. Seriously.
-   **No Regex Parsing**: Use the AST parsers. If the parser is missing support, extend the parser.
-   **Comments**: Explain *why*, not just *what*.

## 🤝 Submitting a Pull Request

1.  Create a feature branch.
2.  Commit your changes with clear messages.
3.  Run tests locally.
4.  Open a PR describing your changes.

Happy Coding!
