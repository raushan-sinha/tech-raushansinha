// Check Backend running health -
export async function GET() {
    return Response.json({
        success: true,
        message: "AI Portfolio is running in Backend server,",
        status: 200
    });
}


// Logic to Connect with Gemini API Backend -
export async function POST(req: Request) {
    try {
        // Get messages from User(Frontend) -
        const { messages } = await req.json();
    } catch (error) {

    }
}