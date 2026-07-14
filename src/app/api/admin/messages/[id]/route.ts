import { NextRequest, NextResponse } from "next/server";
import { connectToDatabase } from "@/lib/mongodb";
import Message from "@/models/Message";
import { verifyAdminAuth } from "@/lib/auth";

export const dynamic = "force-dynamic";

// PATCH: Update status
export async function PATCH(
  req: NextRequest,
  { params }: { params: { id: string } }
) {
  try {
    if (!verifyAdminAuth(req)) {
      return NextResponse.json(
        { success: false, message: "Unauthorized." },
        { status: 401 }
      );
    }

    const { id } = params;
    const body = await req.json();
    const { status } = body;

    if (!status || !["unread", "read", "replied"].includes(status)) {
      return NextResponse.json(
        { success: false, message: "Invalid or missing status." },
        { status: 400 }
      );
    }

    await connectToDatabase();

    const updatedMessage = await Message.findByIdAndUpdate(
      id,
      { status },
      { new: true }
    );

    if (!updatedMessage) {
      return NextResponse.json(
        { success: false, message: "Message not found." },
        { status: 404 }
      );
    }

    return NextResponse.json(
      { success: true, message: `Status updated to ${status}.`, updatedMessage },
      { status: 200 }
    );
  } catch (error) {
    console.error("Error in PATCH /api/admin/messages/[id]:", error);
    return NextResponse.json(
      { success: false, message: "Failed to update status." },
      { status: 500 }
    );
  }
}

// DELETE: Remove message
export async function DELETE(
  req: NextRequest,
  { params }: { params: { id: string } }
) {
  try {
    if (!verifyAdminAuth(req)) {
      return NextResponse.json(
        { success: false, message: "Unauthorized." },
        { status: 401 }
      );
    }

    const { id } = params;

    await connectToDatabase();

    const deletedMessage = await Message.findByIdAndDelete(id);

    if (!deletedMessage) {
      return NextResponse.json(
        { success: false, message: "Message not found." },
        { status: 404 }
      );
    }

    return NextResponse.json(
      { success: true, message: "Message deleted successfully." },
      { status: 200 }
    );
  } catch (error) {
    console.error("Error in DELETE /api/admin/messages/[id]:", error);
    return NextResponse.json(
      { success: false, message: "Failed to delete message." },
      { status: 500 }
    );
  }
}
