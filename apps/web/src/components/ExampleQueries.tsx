import { Chip, Stack, Typography, Paper } from "@mui/material";
import CodeIcon from "@mui/icons-material/Code";
import WarningIcon from "@mui/icons-material/Warning";
import LoopIcon from "@mui/icons-material/Loop";
import CalculateIcon from "@mui/icons-material/Calculate";
import StorageIcon from "@mui/icons-material/Storage";

interface Example {
    label: string;
    icon: React.ReactElement;
    sql: string;
    color?: "default" | "primary" | "secondary" | "error" | "info" | "success" | "warning";
}

const EXAMPLES: Example[] = [
    {
        label: "Simple Update",
        icon: <StorageIcon />,
        color: "primary",
        sql: `CREATE OR REPLACE PROCEDURE update_user_status(IN p_user_id integer, IN p_is_active boolean)
LANGUAGE plpgsql
AS $$
BEGIN
  UPDATE users
  SET is_active = p_is_active
  WHERE id = p_user_id;
END;
$$;`
    },
    {
        label: "Conditional Logic (IF)",
        icon: <CodeIcon />,
        color: "info",
        sql: `CREATE PROCEDURE check_score(p_score int, p_player_id int)
LANGUAGE plpgsql
AS $$
BEGIN
  IF p_score > 100 THEN
    UPDATE players SET level = level + 1 WHERE id = p_player_id;
  ELSE
    UPDATE players SET xp = xp + 10 WHERE id = p_player_id;
  END IF;
END;
$$;`
    },
    {
        label: "While Loop",
        icon: <LoopIcon />,
        color: "secondary",
        sql: `CREATE PROCEDURE calculate_sum(p_max int)
LANGUAGE plpgsql
AS $$
BEGIN
  WHILE p_max > 0 LOOP
    UPDATE totals SET value = value + p_max;
    p_max := p_max - 1;
  END LOOP;
END;
$$;`
    },
    {
        label: "Math Operations",
        icon: <CalculateIcon />,
        color: "success",
        sql: `CREATE PROCEDURE math_demo(a int, b int)
LANGUAGE plpgsql
AS $$
BEGIN
  UPDATE results 
  SET 
    sum_val = a + b,
    diff_val = a - b,
    prod_val = a * b,
    div_val = a / b
  WHERE id = 1;
END;
$$;`
    },
    {
        label: "Unsupported Syntax",
        icon: <WarningIcon />,
        color: "warning",
        sql: `CREATE PROCEDURE unsupported_demo()
LANGUAGE plpgsql
AS $$
DECLARE
  v_cursor CURSOR FOR SELECT * FROM users; -- Cursors not supported yet
BEGIN
  OPEN v_cursor;
  -- ...
END;
$$;`
    }
];

interface ExampleQueriesProps {
    onSelect: (sql: string) => void;
}

export function ExampleQueries({ onSelect }: ExampleQueriesProps) {
    return (
        <Paper variant="outlined" sx={{ p: 2, mb: 2, bgcolor: 'background.default' }}>
            <Typography variant="subtitle2" gutterBottom color="text.secondary">
                Try an example:
            </Typography>
            <Stack direction="row" spacing={1} flexWrap="wrap" rowGap={1}>
                {EXAMPLES.map((ex) => (
                    <Chip
                        key={ex.label}
                        icon={ex.icon}
                        label={ex.label}
                        color={ex.color || "default"}
                        variant="outlined"
                        onClick={() => onSelect(ex.sql)}
                        clickable
                        sx={{ fontWeight: 500 }}
                    />
                ))}
            </Stack>
        </Paper>
    );
}
