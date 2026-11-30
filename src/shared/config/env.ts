import { z } from 'zod';

const envSchema = z.object({
  BACKEND_URL: z.string().url()
});

const parsedEnv = envSchema.safeParse(process.env);

if (!parsedEnv.success) {
  console.error(
    'Invalid server environment variables:',
    parsedEnv.error.flatten().fieldErrors
  );

  throw new Error('Invalid server environment variables');
}

export const env = parsedEnv.data;
