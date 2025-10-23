import { NextResponse } from "next/server";
import connectDb from "@/lib/db";
import Url from "../../models/url";
import { customAlphabet } from "nanoid";
import isURL from "validator/lib/isURL";

const nanoid = customAlphabet("012345678abcdefghijklmnopqrstuvwxyz", 6);

export async function POST(req) {
    try {
        await connectDb();
        const body = await req.json();
        const { url } = body;

        if (!url || typeof url !== "string") {
            return NextResponse.json(
                { error: "URL is required" },
                { status: 400 }
            );
        }

        const valid = isURL(url, { protocols: ["http", "https"], require_protocol: true });
        if (!valid) {
            return NextResponse.json(
                { error: "Invalid URL" },
                { status: 400 }
            );
        }
        let shortCode = null;
        for (let i = 0; i < 6; i++) {
            const potentialCode = nanoid();
            const exists = await Url.findOne({ shortenedUrl: potentialCode });
            if (!exists) {
                shortCode = potentialCode;
                break;
            }
        }

        if (!shortCode) {
            return NextResponse.json(
                { error: "Could not generate unique short code" },
                { status: 500 } 
            );
        }
        const doc = await Url.create({ url: url, shortenedUrl: shortCode });

        return NextResponse.json({
            shortUrl: `${process.env.NEXT_PUBLIC_BASE_URL}/${shortCode}`,
            shortCode: shortCode,
            originalUrl: doc.url
        });
        
    } catch (error) {
        console.error(error);
        return NextResponse.json({ error: "Server error" }, { status: 500 });
    }
}
