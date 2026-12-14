import { createNeonAuth } from "@neon/auth/next/server";

export const auth = createNeonAuth({
  baseUrl: process.env.NEON_AUTH_BASE_URL!,
  cookies: { secret: process.env.NEON_AUTH_COOKIE_SECRET! },
});

export const isAuthConfigured = Boolean(process.env.NEON_AUTH_BASE_URL);

// The Neon Auth server proxy exposes Better Auth's admin endpoints at
// runtime (admin/create-user, admin/list-users, admin/set-role, ...),
// but the bundled types mark `auth.admin` as unknown. This typed view
// matches the underlying /api/auth/admin/* REST contract.
interface AuthResult<T> {
  data: T | null;
  error: { message?: string; status?: number; statusText?: string; code?: string } | null;
}

export interface AdminUserRecord {
  id: string;
  email: string;
  name: string;
  role?: string | null;
  banned?: boolean | null;
  banReason?: string | null;
  emailVerified?: boolean | null;
  createdAt?: string | Date | null;
  updatedAt?: string | Date | null;
}

export interface AdminApi {
  listUsers(args?: {
    query?: {
      limit?: number | string;
      offset?: number | string;
      sortBy?: string;
      sortDirection?: "asc" | "desc";
      searchValue?: string;
      searchField?: "email" | "name";
      searchOperator?: "contains" | "starts_with" | "ends_with";
    };
  }): Promise<AuthResult<{ users: AdminUserRecord[]; total: number; limit: number; offset: number }>>;
  createUser(args: {
    name: string;
    email: string;
    password: string;
    role?: string | string[];
  }): Promise<AuthResult<{ user: AdminUserRecord }>>;
  setRole(args: { userId: string; role: string | string[] }): Promise<AuthResult<{ user: AdminUserRecord }>>;
  removeUser(args: { userId: string }): Promise<AuthResult<{ success?: boolean }>>;
  banUser(args: { userId: string; banReason?: string; banExpiresIn?: number }): Promise<AuthResult<unknown>>;
  unbanUser(args: { userId: string }): Promise<AuthResult<unknown>>;
}

export const authAdmin: AdminApi = (auth as unknown as { admin: AdminApi }).admin;
