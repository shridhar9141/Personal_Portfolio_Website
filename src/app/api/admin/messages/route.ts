import { NextRequest, NextResponse } from "next/server";
import { connectToDatabase } from "@/lib/mongodb";
import Message from "@/models/Message";
import { verifyAdminAuth } from "@/lib/auth";

export const dynamic = "force-dynamic";

export async function GET(req: NextRequest) {
  try {
    // 1. Authenticate Admin
    if (!verifyAdminAuth(req)) {
      return NextResponse.json(
        { success: false, message: "Unauthorized. Please log in." },
        { status: 401 }
      );
    }

    // 2. Connect to Database
    await connectToDatabase();

    // 3. Extract query params
    const { searchParams } = new URL(req.url);
    const search = searchParams.get("search") || "";
    const filter = searchParams.get("filter") || "all";
    const sort = searchParams.get("sort") || "newest";

    // 4. Build query object
    const query: Record<string, unknown> = {};

    // Search filter
    if (search.trim()) {
      const searchRegex = new RegExp(search.trim(), "i");
      query.$or = [
        { name: searchRegex },
        { email: searchRegex },
        { subject: searchRegex },
        { message: searchRegex },
      ];
    }

    // Status filter
    if (filter !== "all" && ["unread", "read", "replied"].includes(filter)) {
      query.status = filter;
    }

    // 5. Build sort object
    const sortOrder = sort === "oldest" ? 1 : -1;

    // 6. Fetch messages
    const messages = await Message.find(query)
      .sort({ createdAt: sortOrder })
      .lean();

    return NextResponse.json({ success: true, messages }, { status: 200 });
  } catch (error) {
    console.error("Error in GET /api/admin/messages:", error);
    return NextResponse.json(
      { success: false, message: "Failed to fetch messages." },
      { status: 500 }
    );
  }
}
