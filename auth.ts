import NextAuth from "next-auth";
import google from "next-auth/providers/google";
import { PrismaAdapter } from "@auth/prisma-adapter";
import { awardFreeCreditsToUser } from "./lib/user";
import prisma from "@/lib/prisma";
import { Role } from "@prisma/client";

export const { handlers, signIn, signOut, auth } = NextAuth({
  adapter: PrismaAdapter(prisma),
  providers: [google],
  pages: {
    signIn: "/login",
    signOut: "/login",
  },
  session: {
    strategy: "jwt",
  },
  callbacks: {
    session({ session, token, user }) {
      console.log({ session });
      if (token) {
        session.user.id = token.id as string;
        session.user.role = token.role as Role;
      }
      return session;
    },
    async jwt({ token, user }) {
      if (user) {
        token.id = user?.id;
        token.role = user?.role;
      }
      return token;
    },
  },
  events: {
    createUser: async ({ user }) => {
      if (user.id) {
        await awardFreeCreditsToUser(user.id);
      }
    },
  },
});
