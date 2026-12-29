import "server-only";
import { createHash, randomBytes, randomUUID, scryptSync, timingSafeEqual } from "node:crypto";
import { mkdirSync, readFileSync, renameSync, writeFileSync, existsSync } from "node:fs";
import path from "node:path";

export type ClientUser = {
  id: string;
  name: string;
  email: string;
  phone: string;
  company?: string;
  role: "CLIENT" | "ADMIN";
  passwordHash: string;
  createdAt: string;
};

export type ContractStatus = "DRAFT" | "SENT" | "ACCEPTED" | "PAID" | "CANCELLED";

export type ClientContract = {
  id: string;
  contractNumber: string;
  clientId: string;
  clientName: string;
  clientEmail: string;
  clientPhone: string;
  projectTitle: string;
  scopeSummary: string;
  terms: string[];
  totalAmountSar: number;
  currency: "SAR";
  status: ContractStatus;
  createdAt: string;
  acceptedAt: string | null;
  acceptedByIp: string | null;
  paidAt: string | null;
  paymentReference: string | null;
};

export type ClientSession = {
  tokenHash: string;
  userId: string;
  expiresAt: string;
};

type StoreData = {
  users: ClientUser[];
  contracts: ClientContract[];
  sessions: ClientSession[];
};

const DATA_DIR = path.join(process.cwd(), "data");
const STORE_PATH = path.join(DATA_DIR, "neomasterys-store.json");

function readStore(): StoreData {
  if (!existsSync(STORE_PATH)) {
    mkdirSync(DATA_DIR, { recursive: true });
    const initial: StoreData = { users: [], contracts: [], sessions: [] };
    writeFileSync(STORE_PATH, JSON.stringify(initial, null, 2), "utf8");
    return initial;
  }
  return JSON.parse(readFileSync(STORE_PATH, "utf8")) as StoreData;
}

function writeStore(data: StoreData): void {
  mkdirSync(DATA_DIR, { recursive: true, mode: 0o700 });
  const tmp = `${STORE_PATH}.${randomBytes(4).toString("hex")}.tmp`;
  writeFileSync(tmp, JSON.stringify(data, null, 2), { encoding: "utf8", mode: 0o600 });
  renameSync(tmp, STORE_PATH);
}

export function hashPassword(password: string): string {
  const salt = randomBytes(16).toString("hex");
  const derived = scryptSync(password, salt, 64).toString("hex");
  return `scrypt:${salt}:${derived}`;
}

export function verifyPassword(password: string, stored: string): boolean {
  if (stored.startsWith("scrypt:")) {
    const [, salt, expectedHex] = stored.split(":");
    if (!salt || !expectedHex) return false;
    const actual = scryptSync(password, salt, 64);
    const expected = Buffer.from(expectedHex, "hex");
    return actual.length === expected.length && timingSafeEqual(actual, expected);
  }
  const [salt, expected] = stored.split(":");
  if (!salt || !expected) return false;
  const actual = createHash("sha256").update(`${salt}:${password}`).digest("hex");
  return actual.length === expected.length && timingSafeEqual(Buffer.from(actual), Buffer.from(expected));
}

export function hashToken(token: string): string {
  return createHash("sha256").update(token).digest("hex");
}

export function createClientUser(input: {
  name: string;
  email: string;
  phone: string;
  company?: string;
  password: string;
  role?: "CLIENT" | "ADMIN";
}): ClientUser {
  const store = readStore();
  const email = input.email.trim().toLowerCase();
  if (store.users.some((u) => u.email === email)) {
    throw new Error("البريد الإلكتروني مسجّل مسبقاً.");
  }
  const user: ClientUser = {
    id: randomUUID(),
    name: input.name.trim(),
    email,
    phone: input.phone.trim(),
    company: input.company?.trim() || undefined,
    role: input.role ?? (store.users.length === 0 ? "ADMIN" : "CLIENT"),
    passwordHash: hashPassword(input.password),
    createdAt: new Date().toISOString(),
  };
  store.users.push(user);
  writeStore(store);
  return user;
}

export function authenticateUser(emailRaw: string, password: string): ClientUser | null {
  const store = readStore();
  const email = emailRaw.trim().toLowerCase();
  const user = store.users.find((u) => u.email === email);
  if (!user || !verifyPassword(password, user.passwordHash)) return null;
  return user;
}

export function createSession(userId: string): string {
  const store = readStore();
  const raw = randomBytes(24).toString("hex");
  const expiresAt = new Date(Date.now() + 14 * 86_400_000).toISOString();
  store.sessions.push({ tokenHash: hashToken(raw), userId, expiresAt });
  writeStore(store);
  return raw;
}

export function getUserBySessionToken(rawToken: string | undefined): ClientUser | null {
  if (!rawToken) return null;
  const store = readStore();
  const th = hashToken(rawToken);
  const now = Date.now();
  const sess = store.sessions.find((s) => s.tokenHash === th && new Date(s.expiresAt).getTime() > now);
  if (!sess) return null;
  return store.users.find((u) => u.id === sess.userId) ?? null;
}

export function deleteSession(rawToken: string | undefined): void {
  if (!rawToken) return;
  const store = readStore();
  const th = hashToken(rawToken);
  store.sessions = store.sessions.filter((s) => s.tokenHash !== th);
  writeStore(store);
}

export function listClients(): ClientUser[] {
  return readStore().users.filter((u) => u.role === "CLIENT");
}

export function listContractsForUser(user: ClientUser): ClientContract[] {
  const store = readStore();
  if (user.role === "ADMIN") {
    return [...store.contracts].sort((a, b) => b.createdAt.localeCompare(a.createdAt));
  }
  return store.contracts
    .filter((c) => c.clientId === user.id || c.clientEmail === user.email)
    .sort((a, b) => b.createdAt.localeCompare(a.createdAt));
}

export function createContract(input: {
  clientEmail: string;
  clientName?: string;
  clientPhone?: string;
  projectTitle: string;
  scopeSummary: string;
  terms: string[];
  totalAmountSar: number;
}): ClientContract {
  const store = readStore();
  const email = input.clientEmail.trim().toLowerCase();
  const client = store.users.find((u) => u.email === email);
  const id = randomUUID();
  const now = new Date();
  const contractNumber = `NM-${now.getUTCFullYear()}${String(now.getUTCMonth() + 1).padStart(2, "0")}${String(now.getUTCDate()).padStart(2, "0")}-${id.slice(0, 6).toUpperCase()}`;

  const contract: ClientContract = {
    id,
    contractNumber,
    clientId: client?.id ?? "",
    clientName: client?.name || input.clientName?.trim() || email,
    clientEmail: email,
    clientPhone: client?.phone || input.clientPhone?.trim() || "",
    projectTitle: input.projectTitle.trim(),
    scopeSummary: input.scopeSummary.trim(),
    terms: input.terms.map((t) => t.trim()).filter(Boolean),
    totalAmountSar: Math.max(0, Math.round(input.totalAmountSar)),
    currency: "SAR",
    status: "SENT",
    createdAt: now.toISOString(),
    acceptedAt: null,
    acceptedByIp: null,
    paidAt: null,
    paymentReference: null,
  };
  store.contracts.push(contract);
  writeStore(store);
  return contract;
}

export function acceptContract(input: { contractId: string; user: ClientUser; ip: string }): ClientContract {
  const store = readStore();
  const c = store.contracts.find((x) => x.id === input.contractId);
  if (!c) throw new Error("الاتفاق غير موجود.");
  if (c.clientId !== input.user.id && c.clientEmail !== input.user.email) {
    throw new Error("غير مصرح لك بالمصادقة على هذا الاتفاق.");
  }
  if (c.status !== "SENT") throw new Error("تمت معالجة هذا الاتفاق مسبقاً.");
  c.clientId = input.user.id;
  c.clientPhone = c.clientPhone || input.user.phone;
  c.status = "ACCEPTED";
  c.acceptedAt = new Date().toISOString();
  c.acceptedByIp = input.ip;
  writeStore(store);
  return c;
}

export function markContractPaid(input: { contractId: string; paymentReference: string }): ClientContract {
  const store = readStore();
  const c = store.contracts.find((x) => x.id === input.contractId);
  if (!c) throw new Error("الاتفاق غير موجود.");
  c.status = "PAID";
  c.paidAt = new Date().toISOString();
  c.paymentReference = input.paymentReference.trim();
  writeStore(store);
  return c;
}
