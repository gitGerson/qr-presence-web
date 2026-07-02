import { getPresenceList } from "@/lib/google-sheets";

export async function GET() {
  try {
    const users = await getPresenceList();
    return Response.json({
      success: true,
      data: users,
    });
  } catch {
    return Response.json(
      {
        success: false,
        error: "Unable to load registered users.",
        code: "SHEETS_ERROR",
      },
      { status: 502 },
    );
  }
}
