import { defineConfig, loadEnv } from "@medusajs/framework/utils";

loadEnv(process.env.NODE_ENV || "development", process.cwd());

const env = process.env;
const redisUrl = env.REDIS_URL;
const modules = [];

if (Boolean(env.RESEND_API_KEY) !== Boolean(env.ORDER_EMAIL_FROM)) {
  throw new Error("Set RESEND_API_KEY and ORDER_EMAIL_FROM together.");
}

if (redisUrl) {
  modules.push(
    {
      resolve: "@medusajs/medusa/caching",
      options: {
        providers: [{
          resolve: "@medusajs/caching-redis",
          id: "redis",
          is_default: true,
          options: { redisUrl },
        }],
      },
    },
    { resolve: "@medusajs/medusa/event-bus-redis", options: { redisUrl } },
    { resolve: "@medusajs/medusa/workflow-engine-redis", options: { redis: { redisUrl } } },
    {
      resolve: "@medusajs/medusa/locking",
      options: {
        providers: [{
          resolve: "@medusajs/medusa/locking-redis",
          id: "redis",
          is_default: true,
          options: { redisUrl },
        }],
      },
    },
  );
}

if (env.S3_BUCKET) {
  for (const key of ["S3_FILE_URL", "S3_REGION", "S3_ACCESS_KEY_ID", "S3_SECRET_ACCESS_KEY"]) {
    if (!env[key]) throw new Error(`Missing ${key} for object storage`);
  }

  modules.push({
    resolve: "@medusajs/medusa/file",
    options: {
      providers: [{
        resolve: "@medusajs/file-s3",
        id: "s3",
        options: {
          file_url: env.S3_FILE_URL,
          endpoint: env.S3_ENDPOINT,
          region: env.S3_REGION,
          bucket: env.S3_BUCKET,
          access_key_id: env.S3_ACCESS_KEY_ID,
          secret_access_key: env.S3_SECRET_ACCESS_KEY,
          additional_client_config: env.S3_ENDPOINT ? { forcePathStyle: true } : {},
        },
      }],
    },
  });
}

function secret(name: string) {
  const value = env[name];
  if (env.RENDER === "true" && (!value || value.length < 32 || value.startsWith("carton-local-"))) {
    throw new Error(`Set a strong ${name} before deploying`);
  }
  return value ?? `carton-local-${name}-change-before-deploy`;
}

module.exports = defineConfig({
  projectConfig: {
    databaseUrl: env.DATABASE_URL,
    redisUrl,
    workerMode: env.MEDUSA_WORKER_MODE as "shared" | "worker" | "server" | undefined,
    http: {
      storeCors: env.STORE_CORS ?? "http://localhost:4321",
      adminCors: env.ADMIN_CORS ?? "http://localhost:9000",
      authCors: env.AUTH_CORS ?? "http://localhost:9000",
      jwtSecret: secret("JWT_SECRET"),
      cookieSecret: secret("COOKIE_SECRET"),
    },
  },
  admin: {
    disable: env.DISABLE_MEDUSA_ADMIN === "true",
  },
  modules,
});
