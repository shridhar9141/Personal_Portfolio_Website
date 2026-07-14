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
        { success: false, message: "Unauthorized." },
        { status: 401 }
      );
    }

    // 2. Connect to Database
    await connectToDatabase();

    // 3. Compute Dates
    // Today (local or generic system midnight)
    const startOfToday = new Date();
    startOfToday.setHours(0, 0, 0, 0);

    // This Month
    const startOfMonth = new Date();
    startOfMonth.setDate(1);
    startOfMonth.setHours(0, 0, 0, 0);

    // 4. Run Count Queries Parallelly
    const [total, unread, replied, today, thisMonth] = await Promise.all([
      Message.countDocuments({}),
      Message.countDocuments({ status: "unread" }),
      Message.countDocuments({ status: "replied" }),
      Message.countDocuments({ createdAt: { $gte: startOfToday } }),
      Message.countDocuments({ createdAt: { $gte: startOfMonth } }),
    ]);

    return NextResponse.json(
      {
        success: true,
        stats: {
          total,
          unread,
          replied,
          today,
          thisMonth,
        },
      },
      { status: 200 }
    );
  } catch (error) {
    console.error("Error in GET /api/admin/stats:", error);
    return NextResponse.json(
      { success: false, message: "Failed to fetch stats." },
      { status: 500 }
    );
  }
}
