
import NextAuth from "next-auth/next";
import CredentialsProvider from "next-auth/providers/credentials"

const handler = NextAuth({
    providers: [
        CredentialsProvider({
            name: "Credentials",
            credentials: {
                email: { label: "Email", placeholder: "enter your email" },
                password: {}
            },

            async authorize(credentials, req) {
                const res = await fetch(`${process.env.NEXT_API}/auth/signin`, {
                    method: "POST",
                    body: JSON.stringify({
                        email: credentials?.email,
                        password: credentials?.password
                    }),
                    headers: { "Content-Type": "application/json" }
                });

                const payload = await res.json();

                if (payload.message == 'success') {
                    return {
                        user: payload.user,
                        token: payload.token,
                        id: payload.user.email
                    }
                } else {
                    throw new Error(payload.message)
                }
            },
        })
    ], pages: {
        signIn: '/login/',
        error: '/login/'
    },
    secret: process.env.AUTH_SECRET,
    callbacks: {
        jwt: ({ token, user }) => {
            if (user) {
                token.user = user.user;
                token.token = user.token;
            }

            return token

        },
        session: ({ session, token }) => {
            session.user = token.user;

            return (session)

        }

    }
})

export { handler as POST, handler as GET };
