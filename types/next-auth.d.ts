import 'next-auth';
import 'next-auth/jwt';

declare module 'next-auth' {
  interface Session {
    user: {
      id: string;
      email: string;
      name: string;
      image?: string;
      phone_number?: string;
      total_listings?: number; // Tambahkan ? untuk optional
      reputation_score?: number;
    };
  }
}

declare module 'next-auth/jwt' {
  interface JWT {
    id?: string;
    total_listings?: number;
    reputation_score?: number;
  }
}