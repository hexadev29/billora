export type AuthenticatedUser = {
  userId: string;
  email?: string;
  name?: string;
  role: string;
  storeId?: string;
};
