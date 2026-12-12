
"use client";

import { useEffect, useRef, useState } from "react";
import {
  X,
  Send,
  Minimize2,
  Maximize2,
} from "lucide-react";

import { findFAQ, suggestedQuestions } from "@/data/faqData";

const VEDA_IMAGE =
  "https://res.cloudinary.com/qii92ztd/image/upload/v1786945842/professionals/xJAMWGooyHN3jC2tlqaYf0TXzeS2/profile/w1swjiiw8zlglhdgl1pu.png";

type Message = {
  id: number;
  text: string;
  sender: "bot" | "user";
};

export default function Chatbot() {
  const [isOpen, setIsOpen] = useState(false);
  const [isMinimized, setIsMinimized] = useState(false);
  const [input, setInput] = useState("");

  const [messages, setMessages] = useState<Message[]>([
    {
      id: 1,
      text: "Hello! Welcome to SOI Global. 👋 I'm Veda, your virtual assistant. How can I help you today?",
      sender: "bot",
    },
  ]);

  const messagesEndRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({
      behavior: "smooth",
    });
  }, [messages, isOpen, isMinimized]);

  // Bot response logic
  const getBotResponse = (message: string): string => {
    const normalizedMessage = message.toLowerCase().trim();

    if (
      /^(hi|hello|hey|hii|good morning|good afternoon|good evening)\b/.test(
        normalizedMessage
      )
    ) {
      return "Hello! 👋 Welcome to SOI Global. I'm Veda. How can I help you today?";
    }

    if (
      /\b(thank you|thanks|thankyou|thx)\b/.test(normalizedMessage)
    ) {
      return "You're most welcome! 😊 Is there anything else I can help you with?";
    }

    if (/\b(bye|goodbye|see you)\b/.test(normalizedMessage)) {
      return "Goodbye! 👋 Thank you for visiting SOI Global. Have a great day!";
    }

    const faq = findFAQ(message);

    if (faq) {
      return faq.answer;
    }

    return "I'm sorry, I couldn't find an exact answer to your question. You can contact our team at info@soiglobal.in, and they'll be happy to help you. 😊";
  };

  // Send message
  const sendMessage = (text?: string) => {
    const messageText = (text || input).trim();

    if (!messageText) return;

    const userMessage: Message = {
      id: Date.now(),
      text: messageText,
      sender: "user",
    };

    setMessages((previous) => [...previous, userMessage]);
    setInput("");

    const response = getBotResponse(messageText);

    setTimeout(() => {
      setMessages((previous) => [
        ...previous,
        {
          id: Date.now() + 1,
          text: response,
          sender: "bot",
        },
      ]);
    }, 500);
  };

  return (
    <>
      {/* FLOATING VEDA CHAT BUTTON */}
      {!isOpen && (
        <button
          onClick={() => {
            setIsOpen(true);
            setIsMinimized(false);
          }}
          aria-label="Chat with Veda"
          className="fixed bottom-6 right-6 z-[9999] h-16 w-16 overflow-visible rounded-full border-2 border-white bg-white p-0 shadow-xl transition-transform duration-300 hover:scale-105"
        >
          {/* Veda Image */}
          <span className="relative block h-full w-full overflow-hidden rounded-full">
            <img
              src={VEDA_IMAGE}
              alt="Veda"
              className="h-full w-full rounded-full object-cover"
            />
          </span>

          {/* Blinking Green Indicator */}
          <span className="absolute -bottom-0.5 -right-0.5 z-20 flex h-5 w-5 items-center justify-center">
            <span className="absolute h-full w-full animate-ping rounded-full bg-green-400 opacity-75" />

            <span className="relative h-4 w-4 rounded-full border-[3px] border-white bg-green-500 shadow-sm" />
          </span>
        </button>
      )}

      {/* CHAT WINDOW */}
      {isOpen && (
        <div
          className={`fixed bottom-6 right-6 z-[9999] flex w-[calc(100vw-32px)] max-w-[380px] flex-col overflow-hidden rounded-2xl border border-gray-200 bg-white shadow-2xl transition-all duration-300 ${
            isMinimized
              ? "h-[72px]"
              : "h-[560px] max-h-[80vh]"
          }`}
        >
          {/* HEADER */}
          <div className="flex items-center justify-between bg-[#102A43] px-4 py-3 text-white">
            <div className="flex items-center gap-3">
              {/* Veda Avatar */}
              <div className="relative h-11 w-11 flex-shrink-0">
                <div className="h-full w-full overflow-hidden rounded-full border-2 border-white/30 bg-white">
                  <img
                    src={VEDA_IMAGE}
                    alt="Veda"
                    className="h-full w-full object-cover"
                  />
                </div>

                {/* Header Green Indicator */}
                <span className="absolute -bottom-0.5 -right-0.5 z-20 flex h-4 w-4 items-center justify-center">
                  <span className="absolute h-full w-full animate-ping rounded-full bg-green-400 opacity-75" />

                  <span className="relative h-3 w-3 rounded-full border-2 border-[#102A43] bg-green-400" />
                </span>
              </div>

              {/* Name and Online Status */}
              <div>
                <h3 className="font-semibold">Veda</h3>

                <p className="flex items-center gap-1.5 text-xs text-green-300">
                  <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-green-400" />
                  Online
                </p>
              </div>
            </div>

            {/* Header Controls */}
            <div className="flex items-center gap-2">
              <button
                onClick={() => setIsMinimized(!isMinimized)}
                aria-label={
                  isMinimized ? "Maximize chat" : "Minimize chat"
                }
                className="rounded-full p-2 transition hover:bg-white/10"
              >
                {isMinimized ? (
                  <Maximize2 size={18} />
                ) : (
                  <Minimize2 size={18} />
                )}
              </button>

              <button
                onClick={() => setIsOpen(false)}
                aria-label="Close chat"
                className="rounded-full p-2 transition hover:bg-white/10"
              >
                <X size={19} />
              </button>
            </div>
          </div>

          {!isMinimized && (
            <>
              {/* CHAT MESSAGES */}
              <div className="flex-1 space-y-4 overflow-y-auto bg-gray-50 p-4">
                {messages.map((message) => (
                  <div
                    key={message.id}
                    className={`flex items-end gap-2 ${
                      message.sender === "user"
                        ? "justify-end"
                        : "justify-start"
                    }`}
                  >
                    {/* Veda Message Avatar */}
                    {message.sender === "bot" && (
                      <div className="h-8 w-8 flex-shrink-0 overflow-hidden rounded-full border border-gray-200 bg-white">
                        <img
                          src={VEDA_IMAGE}
                          alt="Veda"
                          className="h-full w-full object-cover"
                        />
                      </div>
                    )}

                    {/* Message Bubble */}
                    <div
                      className={`max-w-[80%] whitespace-pre-wrap break-words rounded-2xl px-4 py-3 text-sm leading-relaxed ${
                        message.sender === "user"
                          ? "rounded-br-sm bg-[#1677C8] text-white"
                          : "rounded-bl-sm border border-gray-100 bg-white text-gray-800 shadow-sm"
                      }`}
                    >
                      {message.text.includes("info@soiglobal.in") ? (
                        <>
                          {message.text.split("info@soiglobal.in")[0]}

                          <a
                            href="mailto:info@soiglobal.in"
                            className="font-semibold text-blue-600 underline"
                          >
                            info@soiglobal.in
                          </a>

                          {message.text.split("info@soiglobal.in")[1]}
                        </>
                      ) : (
                        message.text
                      )}
                    </div>
                  </div>
                ))}

                <div ref={messagesEndRef} />
              </div>

              {/* SUGGESTED QUESTIONS */}
              {messages.length === 1 && (
                <div className="border-t border-gray-100 bg-white px-4 py-3">
                  <p className="mb-2 text-xs font-semibold text-gray-500">
                    SUGGESTED QUESTIONS
                  </p>

                  <div className="flex flex-wrap gap-2">
                    {suggestedQuestions.map((question, index) => (
                      <button
                        key={index}
                        onClick={() => sendMessage(question)}
                        className="rounded-full border border-blue-200 bg-blue-50 px-3 py-2 text-left text-xs text-[#1677C8] transition hover:bg-blue-100"
                      >
                        {question}
                      </button>
                    ))}
                  </div>
                </div>
              )}

              {/* MESSAGE INPUT */}
              <form
                onSubmit={(event) => {
                  event.preventDefault();
                  sendMessage();
                }}
                className="flex items-center gap-2 border-t border-gray-200 bg-white p-3"
              >
                <input
                  type="text"
                  value={input}
                  onChange={(event) => setInput(event.target.value)}
                  placeholder="Type your message..."
                  className="min-w-0 flex-1 rounded-full border border-gray-200 bg-gray-50 px-4 py-3 text-sm text-gray-800 outline-none transition focus:border-blue-400 focus:bg-white"
                />

                <button
                  type="submit"
                  disabled={!input.trim()}
                  aria-label="Send message"
                  className="flex h-11 w-11 flex-shrink-0 items-center justify-center rounded-full bg-[#1677C8] text-white transition hover:bg-[#1265AA] disabled:cursor-not-allowed disabled:opacity-50"
                >
                  <Send size={18} />
                </button>
              </form>

              {/* FOOTER */}
              <div className="bg-white pb-2 text-center">
                <p className="text-[10px] text-gray-400">
                  Powered by SOI Global
                </p>
              </div>
            </>
          )}
        </div>
      )}
    </>
  );
}
