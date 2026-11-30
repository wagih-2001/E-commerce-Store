import { z } from 'zod';

const envSchema = z.object({
  BACKEND_URL: z.string().url(),
  NEXT_PUBLIC_API_URL: z.string().min(1)
});

const parsedEnv = envSchema.safeParse(process.env);

if (!parsedEnv.success) {
  console.error(
    'Invalid environment variables:',
    parsedEnv.error.flatten().fieldErrors
  );

  throw new Error('Invalid environment variables');
}

export const env = parsedEnv.data;
