import {NextRequest, NextResponse} from "next/server";
import {auth} from "@/lib/auth";
import {headers} from "next/headers";
import {rateLimit} from "@/lib/rateLimit";

export const proxy = async (request:NextRequest, response:NextResponse) => {
    const ip = request.headers.get('x-forwarded-for') ?? 'anonymous'

    const {success}= await rateLimit.limit(ip)
    if(!success){
        return new NextResponse('Too many requests', { status: 429 })
    }
    const session = await auth.api.getSession({
        headers:await headers()
    })
    if(!session){
        return NextResponse.redirect(new URL('/sign-in', request.url))
    }
    return NextResponse.next();
};

export const config = {
    matcher:['/((?!api|_next/static|_next/image|favicon.ico|sign-in|assets).*)']
}