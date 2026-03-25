// src/lib/auth.ts
import { NextAuthOptions } from "next-auth";
import GithubProvider from "next-auth/providers/github";
import { PrismaAdapter } from "@next-auth/prisma-adapter";
import { prisma } from "@/lib/db";

export const authOptions: NextAuthOptions = {
  adapter: PrismaAdapter(prisma),
  providers: [
    GithubProvider({
      clientId: process.env.GITHUB_ID!,
      clientSecret: process.env.GITHUB_SECRET!,
    }),
  ],

callbacks: {
  async signIn({ user }) {
    console.log("LOGGING IN AS:", user.email); 

    const allowedEmails = ["kanyanatsuwanmanee27@gmail.com"]; // เช็คว่าสะกดตรงเป๊ะไหม
    return user.email ? allowedEmails.includes(user.email) : false;
  },
},
  secret: process.env.NEXTAUTH_SECRET,

  pages: {
    signIn: '/api/auth/signin',
  },
};