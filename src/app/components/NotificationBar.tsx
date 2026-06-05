import { Bell, X } from "lucide-react";
import { useState } from "react";

export function NotificationBar() {
  const [isVisible, setIsVisible] = useState(true);

  if (!isVisible) return null;

  return (
    <div className="bg-gradient-to-r from-blue-600 to-blue-700 text-white py-2.5 px-4 relative">
      <div className="max-w-7xl mx-auto flex items-center justify-center gap-2">
        <Bell className="w-4 h-4 flex-shrink-0" />
        <p className="text-sm text-center">
          <span className="font-medium">New Announcement:</span> Enroll in our Professional Skills Program - Limited Seats Available!
        </p>
        <button
          onClick={() => setIsVisible(false)}
          className="absolute right-4 p-1 hover:bg-white/10 rounded transition-colors"
          aria-label="Close notification"
        >
          <X className="w-4 h-4" />
        </button>
      </div>
    </div>
  );
}
