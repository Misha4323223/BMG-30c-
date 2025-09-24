import { useEffect, useState } from "react";
import { Bot } from "lucide-react";

interface AIHologramProps {
  isStreaming?: boolean;
  isListening?: boolean;
  chatType?: "general" | "private" | "design" | "wholesale";
}

export default function AIHologram({ 
  isStreaming = false, 
  isListening = false,
  chatType = "wholesale" 
}: AIHologramProps) {
  const [lipAnimation, setLipAnimation] = useState<"idle" | "speaking" | "listening">("idle");

  // Update animation state based on props
  useEffect(() => {
    if (isStreaming) {
      setLipAnimation("speaking");
    } else if (isListening) {
      setLipAnimation("listening");
    } else {
      setLipAnimation("idle");
    }
  }, [isStreaming, isListening]);

  // Get static classes for chat type
  const getThemeClasses = () => {
    switch (chatType) {
      case "wholesale":
        return "theme-wholesale";
      case "design":
        return "theme-design";
      case "private":
        return "theme-private";
      default:
        return "theme-general";
    }
  };

  const themeClass = getThemeClasses();

  return (
    <div className={`ai-hologram-container w-full h-full flex flex-col items-center justify-center p-4 ${themeClass}`}>
      {/* Holographic Frame */}
      <div className="relative w-48 h-64 border-2 holographic-frame rounded-lg holographic backdrop-blur-sm">
        {/* Corner Decorations */}
        <div className="absolute -top-2 -left-2 w-4 h-4 border-l-2 border-t-2 holographic-corner"></div>
        <div className="absolute -top-2 -right-2 w-4 h-4 border-r-2 border-t-2 holographic-corner"></div>
        <div className="absolute -bottom-2 -left-2 w-4 h-4 border-l-2 border-b-2 holographic-corner"></div>
        <div className="absolute -bottom-2 -right-2 w-4 h-4 border-r-2 border-b-2 holographic-corner"></div>

        {/* Scanning Lines */}
        <div className="absolute inset-0 scan-lines"></div>

        {/* AI Head */}
        <div className="relative w-full h-full flex flex-col items-center justify-center">
          {/* Head Shape */}
          <div className="w-20 h-24 holographic-head rounded-full relative animate-pulse">
            
            {/* Eyes */}
            <div className="absolute top-6 left-3 w-3 h-3 rounded-full holographic-eye animate-pulse"></div>
            <div className="absolute top-6 right-3 w-3 h-3 rounded-full holographic-eye animate-pulse"></div>
            
            {/* Nose Area */}
            <div className="absolute top-10 left-1/2 transform -translate-x-1/2 w-1 h-2 holographic-nose rounded-full"></div>
            
            {/* Mouth - Animated Lips */}
            <div className={`absolute bottom-6 left-1/2 transform -translate-x-1/2 transition-all duration-300 holographic-mouth ${
              lipAnimation === 'speaking' ? 'lip-speaking' : 
              lipAnimation === 'listening' ? 'lip-listening' : 
              'lip-idle'
            }`}>
              <div className={`w-6 h-2 holographic-lip rounded-full transition-transform duration-200 ${
                lipAnimation === 'speaking' ? 'scale-110' : 'scale-100'
              }`}></div>
            </div>
          </div>

          {/* Status Indicator */}
          <div className="mt-4 flex items-center space-x-2">
            <Bot className={`h-4 w-4 holographic-icon ${isStreaming ? 'animate-pulse' : ''}`} />
            <span className="text-xs holographic-text font-mono">
              {isStreaming ? 'ГОВОРИТ' : isListening ? 'СЛУШАЕТ' : 'ГОТОВ'}
            </span>
          </div>

          {/* Data Streams */}
          {isStreaming && (
            <div className="absolute -right-8 top-1/2 transform -translate-y-1/2">
              <div className="flex flex-col space-y-1">
                <div className="w-12 h-0.5 data-stream data-stream-1 animate-pulse"></div>
                <div className="w-8 h-0.5 data-stream data-stream-2 animate-pulse"></div>
                <div className="w-10 h-0.5 data-stream data-stream-3 animate-pulse"></div>
              </div>
            </div>
          )}
        </div>

        {/* Power Core */}
        <div className="absolute bottom-2 left-1/2 transform -translate-x-1/2 w-2 h-2 rounded-full power-core"></div>
      </div>

      {/* Base Platform */}
      <div className="w-52 h-2 holographic-base rounded-full mt-2"></div>

    </div>
  );
}