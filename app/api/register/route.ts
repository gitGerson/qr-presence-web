import { registerUser } from "@/lib/attendance-service";
import { registerUserSchema } from "@/lib/validation";

export async function POST(request: Request) {
  try {
    const parsed = registerUserSchema.safeParse(await request.json());

    if (!parsed.success) {
      return Response.json(
        {
          success: false,
          error: parsed.error.issues[0]?.message ?? "Name is invalid.",
          code: "VALIDATION_ERROR",
        },
        { status: 400 },
      );
    }

    const user = await registerUser(parsed.data.name);
    return Response.json(
      {
        success: true,
        data: user,
        message: "Your QR code is ready.",
      },
      { status: 201 },
    );
  } catch {
    return Response.json(
      {
        success: false,
        error: "Unable to register your data.",
        code: "SHEETS_ERROR",
      },
      { status: 502 },
    );
  }
}
