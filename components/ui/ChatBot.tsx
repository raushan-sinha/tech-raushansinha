"use client";

import { useState } from "react";
import { FaRobot } from "react-icons/fa";

export default function ChatBot() {
    const [question, setQuestion] = useState<string>("");
    const [answer, setAnswer] = useState<string>("");
    const [loading, setLoading] = useState<boolean>(false);
    const [error, setError] = useState<string>("");
    const [isOpen, setIsOpen] = useState<boolean>(false);

    const testBackend = async () => {
        if (!question.trim()) {
            setError('Please Enter a question');
            return;
        }
        setLoading(true);
        setAnswer("");
        setError("");

        // API handling with backend -
        try {
            const response = await fetch("/api/chat", {
                method: "POST",
                headers: {
                    "Content-Type": "application/json"
                },
                body: JSON.stringify({
                    messages: [
                        {
                            role: "user",
                            content: question
                        }
                    ]
                })
            });

            const data = await response.json();

            if (!response.ok) {
                throw new Error(data.reply || "API response is not working.")
            }

            setAnswer(data.reply);
        } catch (error) {
            console.error("Error", error);
            setError("Getting Error while responding!")
        } finally {
            setLoading(false);
        }
    }

    return (
        <>
            {/* Floating Robot Button */}
            <button
                onClick={() => setIsOpen(!isOpen)}
                aria-label="Open AI chatbot"
                className="fixed bottom-6 right-6 z-50 flex h-14 w-14 items-center justify-center rounded-full bg-white text-black text-3xl shadow-xl transition-all duration-300 hover:scale-110 sm:h-16 sm:w-16 cursor-pointer"
            >
                <FaRobot />
            </button>

            {/* Chatbot Modal */}
            {isOpen && (
                <div className="fixed inset-0 z-40 flex items-center justify-center bg-black/50 p-3 backdrop-blur-sm sm:p-6">

                    <div className="flex h-[85vh] max-h-[650px] w-full max-w-lg flex-col overflow-hidden rounded-2xl border border-gray-200 bg-white shadow-2xl dark:border-gray-700 dark:bg-gray-900 sm:h-[600px]">

                        {/* Header */}
                        <div className="flex items-center justify-between bg-blue-600 px-5 py-4 text-white">
                            <div className="flex items-center gap-3">
                                <div className="flex h-11 w-11 items-center justify-center rounded-full bg-white/20 text-2xl">
                                    🤖
                                </div>

                                <div>
                                    <h2 className="font-semibold">
                                        AI Assistant
                                    </h2>
                                    <p className="text-xs text-blue-100">
                                        Ask me anything about my portfolio
                                    </p>
                                </div>
                            </div>

                            <button
                                onClick={() => setIsOpen(false)}
                                aria-label="Close chatbot"
                                className="rounded-lg px-3 py-2 text-xl transition hover:bg-white/20"
                            >
                                ✕
                            </button>
                        </div>

                        {/* Chat Body */}
                        <div className="flex flex-1 flex-col gap-4 overflow-y-auto bg-gray-50 p-4 dark:bg-gray-950 sm:p-5">

                            {/* Welcome Message */}
                            <div className="max-w-[85%] self-start rounded-2xl rounded-tl-none bg-white p-4 text-sm text-gray-700 shadow-sm dark:bg-gray-800 dark:text-gray-200">
                                <p className="mb-1 font-semibold">
                                    Hello! 👋
                                </p>
                                I'm your AI Portfolio Assistant. Ask me about my skills, projects, experience, or technologies.
                            </div>

                            {/* User Question */}
                            {question && (loading || answer || error) && (
                                <div className="max-w-[85%] self-end rounded-2xl rounded-tr-none bg-blue-600 p-4 text-sm text-white shadow-sm">
                                    {question}
                                </div>
                            )}

                            {/* Loading */}
                            {loading && (
                                <div className="max-w-[85%] self-start rounded-2xl bg-white p-4 text-sm text-gray-600 shadow-sm dark:bg-gray-800 dark:text-gray-300">
                                    <span className="animate-pulse">
                                        AI is thinking...
                                    </span>
                                </div>
                            )}

                            {/* Gemini Response */}
                            {answer && (
                                <div className="max-w-[85%] self-start whitespace-pre-wrap rounded-2xl rounded-tl-none bg-white p-4 text-sm leading-6 text-gray-700 shadow-sm dark:bg-gray-800 dark:text-gray-200">
                                    {answer}
                                </div>
                            )}

                            {/* Error */}
                            {error && (
                                <div className="max-w-[85%] self-start rounded-xl bg-red-100 p-3 text-sm text-red-600 dark:bg-red-950 dark:text-red-300">
                                    {error}
                                </div>
                            )}
                        </div>

                        {/* Input Area */}
                        <div className="border-t border-gray-200 bg-white p-4 dark:border-gray-700 dark:bg-gray-900">
                            <div className="flex items-center gap-2 rounded-xl border border-gray-300 bg-gray-50 p-2 focus-within:border-blue-500 dark:border-gray-700 dark:bg-gray-800">

                                <input
                                    type="text"
                                    value={question}
                                    onChange={(e) => setQuestion(e.target.value)}
                                    onKeyDown={(e) => {
                                        if (e.key === "Enter" && !loading) {
                                            testBackend();
                                        }
                                    }}
                                    placeholder="Ask me something..."
                                    className="min-w-0 flex-1 bg-transparent px-2 py-2 text-sm text-gray-800 outline-none placeholder:text-gray-400 dark:text-white"
                                />

                                <button
                                    onClick={testBackend}
                                    disabled={loading}
                                    aria-label="Send message"
                                    className="rounded-lg bg-blue-600 px-4 py-2 text-sm font-medium text-white transition hover:bg-blue-700 disabled:cursor-not-allowed disabled:opacity-50"
                                >
                                    {loading ? "..." : "Send"}
                                </button>
                            </div>

                            <p className="mt-2 text-center text-xs text-gray-400">
                                Powered by Gemini AI
                            </p>
                        </div>

                    </div>
                </div>
            )}
        </>
    );
}