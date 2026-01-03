import { z } from "zod";

const EnvSchema = z.object({
  NODE_ENV: z.string().default("development"),
  PORT: z.coerce.number().default(8000),
  LOG_LEVEL: z.enum(["fatal", "error", "warn", "info", "debug", "trace"]),
  DATABASE_URL: z.url(),
  FRONTEND_URL: z.url().default("http://localhost:3000"),
});

export type Environment = z.infer<typeof EnvSchema>;

const { error, data: env } = EnvSchema.safeParse(process.env);

if (error) {
  console.error(z.prettifyError(error));
  process.exit(1);
}

export default env as Environment;
