import { mkdir, readFile, rename, writeFile } from "node:fs/promises";
import path from "node:path";
import { BLOG_POSTS, type BlogPost } from "./blog-data";
import { OPEN_ROLES, type CareerRole } from "./careers-data";
import type { EmailRecord } from "./email-templates";

export type LeadStatus = "New" | "Reviewing" | "Replied" | "Scheduled" | "Archived";

export interface LeadRecord {
  id: string;
  referenceId: string;
  type: "enterprise_access" | "talent_network";
  name: string;
  email: string;
  company?: string;
  modelType?: string;
  scope?: string;
  roleInterest?: string;
  portfolio?: string;
  status: LeadStatus;
  notes?: string;
  createdAt: string;
  updatedAt: string;
}

export interface LocalStore {
  leads: LeadRecord[];
  emails: EmailRecord[];
  posts: BlogPost[];
  roles: CareerRole[];
}

const DATA_DIR = path.join(process.cwd(), "data");
const STORE_PATH = path.join(DATA_DIR, "store.json");

function createInitialStore(): LocalStore {
  return {
    leads: [],
    emails: [],
    posts: BLOG_POSTS,
    roles: OPEN_ROLES,
  };
}

let writeQueue: Promise<unknown> = Promise.resolve();

async function ensureStore(): Promise<LocalStore> {
  await mkdir(DATA_DIR, { recursive: true });
  try {
    const raw = await readFile(STORE_PATH, "utf-8");
    const parsed = JSON.parse(raw) as Partial<LocalStore>;
    return {
      leads: Array.isArray(parsed.leads) ? parsed.leads : [],
      emails: Array.isArray(parsed.emails) ? parsed.emails : [],
      posts: Array.isArray(parsed.posts) ? parsed.posts : BLOG_POSTS,
      roles: Array.isArray(parsed.roles) ? parsed.roles : OPEN_ROLES,
    };
  } catch {
    const initial = createInitialStore();
    await persistStore(initial);
    return initial;
  }
}

async function persistStore(store: LocalStore): Promise<void> {
  await mkdir(DATA_DIR, { recursive: true });
  const tmpPath = `${STORE_PATH}.tmp`;
  await writeFile(tmpPath, JSON.stringify(store, null, 2), "utf-8");
  await rename(tmpPath, STORE_PATH);
}

export async function readStore(): Promise<LocalStore> {
  return ensureStore();
}

export async function mutateStore<T>(
  mutator: (store: LocalStore) => T | Promise<T>
): Promise<T> {
  const run = writeQueue.then(async () => {
    const store = await ensureStore();
    const result = await mutator(store);
    await persistStore(store);
    return result;
  });
  writeQueue = run.catch(() => {});
  return run;
}

export async function getPublishedPosts(): Promise<BlogPost[]> {
  const store = await readStore();
  return store.posts;
}

export async function getOpenRoles(): Promise<CareerRole[]> {
  const store = await readStore();
  return store.roles;
}
