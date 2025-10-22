import { AlertCircle, WifiOff } from "lucide-react";
import { Alert, AlertDescription } from "@/components/ui/alert";

interface ErrorMessageProps {
  type: 'error' | 'offline';
  language: 'en' | 'hi';
}

export const ErrorMessage = ({ type, language }: ErrorMessageProps) => {
  const content = {
    error: {
      en: {
        title: "Something went wrong",
        message: "Please try again. If the problem continues, check back later."
      },
      hi: {
        title: "कुछ गड़बड़ हो गई",
        message: "कृपया फिर से कोशिश करें। अगर समस्या बनी रहे, तो बाद में देखें।"
      }
    },
    offline: {
      en: {
        title: "No internet connection",
        message: "Please check your internet and try again."
      },
      hi: {
        title: "इंटरनेट नहीं है",
        message: "कृपया अपना इंटरनेट चेक करें और फिर कोशिश करें।"
      }
    }
  };

  const t = content[type][language];
  const Icon = type === 'offline' ? WifiOff : AlertCircle;

  return (
    <Alert variant="destructive" className="border-2">
      <div className="flex items-start gap-3">
        <Icon className="w-6 h-6 flex-shrink-0 mt-1" />
        <div>
          <AlertDescription className="text-lg font-semibold mb-1">
            {t.title}
          </AlertDescription>
          <AlertDescription className="text-base">
            {t.message}
          </AlertDescription>
        </div>
      </div>
    </Alert>
  );
};
