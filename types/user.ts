export interface User {
  id: string;
  username: string;
  avatar: string;
  email?: string;
  bio?: string;
  followers?: number;
  following?: number;
}
