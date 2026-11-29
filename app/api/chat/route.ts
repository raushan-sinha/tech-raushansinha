import { SYSTEM_PROMPT } from "@/lib/profile";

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

        // Send to Gemini Server -
        const response = await fetch(`https://generativelanguage.googleapis.com/v1beta/models/${process.env.GEMINI_MODEL}:generateContent`,
            {
                method: "POST",
                headers: {
                    "Content-Type": "application/json",
                    "x-goog-api-key": process.env.GEMINI_API_KEY!
                },
                body: JSON.stringify({
                    systemInstruction: {
                        parts: [{ text: SYSTEM_PROMPT }]
                    },

                    contents: messages.slice(-4).map((message: any) => ({
                        role: message.role === 'assistant' ? 'model' : 'user',
                        parts: [{ text: message.content }]
                    })),

                    generationConfig: {
                        temperature: 0.3,
                        maxOutputTokens: 200
                    },
                }),
            }
        );

        // Check Gemini API Errors -
        if (!response.ok) {
            const error = await response.text();
            console.log("Gemini Error", error);
            return Response.json(
                {
                    reply: "Gemini API request failed.",
                    error: error
                },
                {
                    status: response.status
                }
            )
        }

        // Get response from Gemini -
        const data = await response.json();
        const reply = data.candidates?.[0]?.content?.parts?.[0]?.text;

        // Send response to frontend -
        return Response.json({
            reply: reply || "Sorry I can`t response!"
        })
    } catch (error) {
        console.log("Error", error);

        return Response.json({
            reply: "Something went wrong. Please try again later."
        })
    }
}