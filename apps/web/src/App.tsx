import { useMemo, useState } from "react";
import {
  Alert,
  Box,
  Button,
  Chip,
  CircularProgress,
  Container,
  Paper,
  Stack,
  TextField,
  Typography
} from "@mui/material";
import { trpc } from "./trpc";
import { ExampleQueries } from "./components/ExampleQueries";

const SAMPLE_PROCEDURE = `CREATE OR REPLACE PROCEDURE public.update_user_status(IN p_user_id integer, IN p_is_active boolean)
LANGUAGE plpgsql
AS $$
BEGIN
  UPDATE users
  SET is_active = p_is_active
  WHERE id = p_user_id;
END;
$$;`;

export default function App() {
  const [sourceSql, setSourceSql] = useState(SAMPLE_PROCEDURE);
  const convertMutation = trpc.convertProcedure.useMutation();

  const result = convertMutation.data;
  const diagnostics = result?.diagnostics ?? [];
  const hasError = diagnostics.some((item) => item.severity === "error");

  const statusChip = useMemo(() => {
    if (convertMutation.isPending) {
      return <Chip color="info" label="Converting..." size="small" />;
    }
    if (!result) {
      return <Chip label="Idle" size="small" />;
    }
    if (result.supported && !hasError) {
      return <Chip color="success" label="Converted" size="small" />;
    }
    return <Chip color="error" label="Blocked" size="small" />;
  }, [convertMutation.isPending, hasError, result]);

  const onConvert = async () => {
    await convertMutation.mutateAsync({ source: sourceSql });
  };

  return (
    <Container maxWidth="xl" sx={{ py: 4 }}>
      <Stack spacing={2}>
        <Box>
          <Typography variant="h4" gutterBottom sx={{ fontWeight: 'bold', letterSpacing: '-0.5px' }}>
            SQL Converter <Chip label="v1.0" color="primary" size="small" sx={{ verticalAlign: 'middle', ml: 1 }} />
          </Typography>
          <Typography color="text.secondary" variant="body1">
            Convert PostgreSQL stored procedures to T-SQL (SQL Server) with static analysis.
          </Typography>
        </Box>

        <ExampleQueries onSelect={setSourceSql} />

        <Stack direction="row" spacing={2} alignItems="center">
          <Button
            variant="contained"
            size="large"
            onClick={onConvert}
            disabled={convertMutation.isPending}
            startIcon={convertMutation.isPending ? <CircularProgress size={20} color="inherit" /> : null}
            sx={{ px: 4 }}
          >
            {convertMutation.isPending ? "Converting..." : "Convert SQL"}
          </Button>
          {statusChip}
        </Stack>

        <Box
          sx={{
            display: "grid",
            gridTemplateColumns: { xs: "1fr", md: "1fr 1fr" },
            gap: 2
          }}
        >
          <Box>
            <Paper variant="outlined" sx={{ p: 2 }}>
              <Typography gutterBottom variant="subtitle1">
                PostgreSQL Input
              </Typography>
              <TextField
                fullWidth
                multiline
                minRows={24}
                value={sourceSql}
                onChange={(event) => setSourceSql(event.target.value)}
              />
            </Paper>
          </Box>

          <Box>
            <Paper variant="outlined" sx={{ p: 2 }}>
              <Typography gutterBottom variant="subtitle1">
                SQL Server Output
              </Typography>
              <TextField
                fullWidth
                multiline
                minRows={24}
                value={result?.targetSql ?? ""}
                placeholder="Converted SQL Server procedure appears here"
                slotProps={{ input: { readOnly: true } }}
              />
            </Paper>
          </Box>
        </Box>

        <Paper variant="outlined" sx={{ p: 2 }}>
          <Typography gutterBottom variant="subtitle1">
            Diagnostics
          </Typography>
          <Stack spacing={1}>
            {convertMutation.error ? (
              <Alert severity="error">{convertMutation.error.message}</Alert>
            ) : null}
            {diagnostics.length === 0 ? (
              <Typography color="text.secondary" variant="body2">
                No diagnostics yet.
              </Typography>
            ) : (
              diagnostics.map((item, idx) => (
                <Alert
                  key={`${item.code}-${idx}`}
                  severity={item.severity === "error" ? "error" : item.severity === "warning" ? "warning" : "info"}
                >
                  <strong>{item.code}</strong>: {item.message}
                </Alert>
              ))
            )}
          </Stack>
        </Paper>
      </Stack>
      <Box sx={{ pt: 2 }}>
        <Typography color="text.secondary" variant="caption">
          v1 scope intentionally limited to safe static rules.
        </Typography>
      </Box>
    </Container>
  );
}
