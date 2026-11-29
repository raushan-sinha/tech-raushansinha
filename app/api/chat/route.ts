// Check Backend running health -
export async function GET() {
    return Response.json({
        success: true,
        message: "AI Portfolio is running in Backend server,",
        status: 200
    });
}