import { NextResponse } from "next/server";
import { BLOG_POSTS } from "@/data/store";
export async function GET() { return NextResponse.json({ posts: BLOG_POSTS, mode: "static-demo" }); }
