
// import NextAuth from "next-auth";
// import Credentials from "next-auth/providers/credentials";
// import { connectDB } from "@/lib/mongodb";
// import User from "@/models/user";
// import bcrypt from "bcryptjs";

// export const { handlers, signIn, signOut, auth } = NextAuth({
//   session: {
//     strategy: "jwt",
//   },

//   providers: [
//     Credentials({
//       credentials: {
//         email: {
//           label: "Email",
//           type: "email",
//         },
//         password: {
//           label: "Password",
//           type: "password",
//         },
//       },

//       async authorize(credentials) {
//         if (
//           !credentials?.email ||
//           !credentials?.password ||
//           typeof credentials.email !== "string" ||
//           typeof credentials.password !== "string"
//         ) {
//           return null;
//         }

//         await connectDB();

//         const user = await User.findOne({
//           email: credentials.email.toLowerCase().trim(),
//         });

//         if (!user) {
//           return null;
//         }

//         const isPasswordValid = await bcrypt.compare(
//           credentials.password,
//           user.password
//         );

//         if (!isPasswordValid) {
//           return null;
//         }

//         return {
//           id: user._id.toString(),
//           name: `${user.firstName} ${user.lastName}`,
//           email: user.email,
//         };
//       },
//     }),
//   ],
//     callbacks: {
//     async session({ session, token }) {
//       if (session.user && token.sub) {
//         session.user.id = token.sub;
//       }

//       return session;
//     },
//   },
// });


import NextAuth from "next-auth";
import Credentials from "next-auth/providers/credentials";
import { connectDB } from "@/lib/mongodb";
import User from "@/models/user";
import bcrypt from "bcryptjs";

export const { handlers, signIn, signOut, auth } = NextAuth({
  session: {
    strategy: "jwt",
  },

  providers: [
    Credentials({
      credentials: {
        email: {
          label: "Email",
          type: "email",
        },
        password: {
          label: "Password",
          type: "password",
        },
      },

      async authorize(credentials) {
        try {
          if (
            !credentials?.email ||
            !credentials?.password ||
            typeof credentials.email !== "string" ||
            typeof credentials.password !== "string"
          ) {
            console.log("Invalid login credentials");
            return null;
          }

          const email = credentials.email.toLowerCase().trim();

          await connectDB();

          const user = await User.findOne({ email });

          // Temporary debugging
          console.log("LOGIN EMAIL:", email);
          console.log("DATABASE USER:", user?.email);
          console.log("DATABASE USER ID:", user?._id?.toString());

          if (!user) {
            console.log("User not found");
            return null;
          }

          const isPasswordValid = await bcrypt.compare(
            credentials.password,
            user.password
          );

          if (!isPasswordValid) {
            console.log("Incorrect password");
            return null;
          }

          console.log("LOGIN SUCCESS:", user.email);

          return {
            id: user._id.toString(),
            name: `${user.firstName} ${user.lastName}`,
            email: user.email,
          };
        } catch (error) {
          console.error("Authorization error:", error);
          return null;
        }
      },
    }),
  ],

  callbacks: {
    async session({ session, token }) {
      if (session.user && token.sub) {
        session.user.id = token.sub;
      }

      return session;
    },
  },
});
