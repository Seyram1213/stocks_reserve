import { useState } from "react";
import { MessageCircle, X } from "lucide-react";
import { Button } from "@/components/ui/button";

export default function ChatWidget() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <div className="fixed bottom-6 right-6 z-50" data-testid="chat-widget">
      {isOpen && (
        <div className="mb-4 bg-white rounded-lg shadow-lg border border-gray-200 w-80 h-96" data-testid="chat-window">
          <div className="bg-brand-blue text-white p-4 rounded-t-lg flex justify-between items-center">
            <h3 className="font-semibold" data-testid="chat-title">Customer Support</h3>
            <button 
              onClick={() => setIsOpen(false)}
              className="text-white hover:text-gray-200"
              data-testid="chat-close-button"
            >
              <X className="h-5 w-5" />
            </button>
          </div>
          <div className="p-4 flex flex-col h-80">
            <div className="flex-1 mb-4" data-testid="chat-messages">
              <div className="bg-gray-100 p-3 rounded-lg mb-2">
                <p className="text-sm">Hello! How can we help you today?</p>
              </div>
            </div>
            <div className="flex gap-2">
              <input 
                type="text" 
                placeholder="Type your message..."
                className="flex-1 px-3 py-2 border border-gray-300 rounded-md text-sm focus:outline-none focus:ring-2 focus:ring-brand-blue"
                data-testid="chat-input"
              />
              <Button size="sm" className="bg-brand-blue hover:bg-blue-700" data-testid="chat-send-button">
                Send
              </Button>
            </div>
          </div>
        </div>
      )}
      
      <button 
        onClick={() => setIsOpen(!isOpen)}
        className="bg-brand-blue hover:bg-blue-700 text-white w-14 h-14 rounded-full shadow-lg flex items-center justify-center transition-colors relative"
        data-testid="chat-toggle-button"
      >
        <MessageCircle className="text-xl" />
        {/* Chat notification badge */}
        <div className="absolute -top-2 -right-2 w-6 h-6 bg-red-500 rounded-full flex items-center justify-center" data-testid="chat-notification-badge">
          <span className="text-white text-xs font-bold">1</span>
        </div>
      </button>
    </div>
  );
}
