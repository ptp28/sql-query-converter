import { parseSync, loadModule, deparseSync } from "pgsql-parser";
// ... (existing code)
export function deparseSql(ast) {
    if (!initialized) {
        throw new Error("Parser not initialized. Call init() first.");
    }
    try {
        return deparseSync(ast);
    }
    catch (error) {
        throw error;
    }
}
let initialized = false;
export async function init() {
    if (initialized)
        return;
    await loadModule();
    initialized = true;
}
export function parseSql(sql) {
    if (!initialized) {
        throw new Error("Parser not initialized. Call init() first.");
    }
    try {
        const ast = parseSync(sql);
        return { ast };
    }
    catch (error) {
        return { ast: null, error: error };
    }
}
