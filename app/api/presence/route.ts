import { recordPresence } from "@/lib/attendance-service";
import { getPresenceList } from "@/lib/google-sheets";
import { presenceScanSchema } from "@/lib/validation";

export async function GET() {
  try {
    const list = await getPresenceList();
    return Response.json({
      success: true,
      data: list,
    });
  } catch {
    return Response.json(
      {
        success: false,
        error: "Unable to load attendance data.",
        code: "SHEETS_ERROR",
      },
      { status: 502 },
    );
  }
}

export async function POST(request: Request) {
  try {
    const parsed = presenceScanSchema.safeParse(await request.json());

    if (!parsed.success) {
      return Response.json(
        {
          success: false,
          error: "Invalid QR code.",
          code: "VALIDATION_ERROR",
        },
        { status: 400 },
      );
    }

    const result = await recordPresence(parsed.data.uniqueCode);
    if (result.status === "invalid") {
      return Response.json(
        { success: false, error: "Invalid QR code.", code: "INVALID_QR" },
        { status: 404 },
      );
    }

    return Response.json({
      success: true,
      data: result.record,
      message: "Presence recorded successfully.",
    });
  } catch {
    return Response.json(
      {
        success: false,
        error: "Unable to save attendance data.",
        code: "SHEETS_ERROR",
      },
      { status: 502 },
    );
  }
}
