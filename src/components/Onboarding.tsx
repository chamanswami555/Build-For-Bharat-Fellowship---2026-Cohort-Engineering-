import { X } from "lucide-react";
import { Button } from "@/components/ui/button";

interface OnboardingProps {
  language: 'en' | 'hi';
  onClose: () => void;
}

export const Onboarding = ({ language, onClose }: OnboardingProps) => {
  const content = {
    en: {
      title: "Welcome to MGNREGA Dashboard",
      step1: "Click the 'Detect My District' button to automatically find your district using your location.",
      step2: "Once your district is selected, you will see live data about MGNREGA work in your area.",
      button: "Got it!"
    },
    hi: {
      title: "मनरेगा डैशबोर्ड में आपका स्वागत है",
      step1: "'मेरा जिला पहचानें' बटन दबाएं और आपका जिला अपने आप मिल जाएगा।",
      step2: "जिला चुनने के बाद, आपको अपने क्षेत्र में मनरेगा काम की जानकारी दिखेगी।",
      button: "समझ गया!"
    }
  };

  const t = content[language];

  return (
    <div className="fixed inset-0 bg-black/60 flex items-center justify-center p-4 z-50 animate-in fade-in duration-300">
      <div className="bg-card rounded-xl p-8 max-w-md w-full shadow-2xl border-2 border-primary/20 animate-in slide-in-from-bottom duration-300">
        <div className="flex justify-between items-start mb-6">
          <h2 className="text-2xl font-bold text-primary">{t.title}</h2>
          <button 
            onClick={onClose}
            className="p-1 hover:bg-muted rounded-full transition-colors"
            aria-label="Close"
          >
            <X className="w-6 h-6" />
          </button>
        </div>
        <div className="space-y-4 mb-6">
          <div className="flex gap-3">
            <div className="flex-shrink-0 w-8 h-8 rounded-full bg-primary text-primary-foreground flex items-center justify-center font-bold">
              1
            </div>
            <p className="text-lg">{t.step1}</p>
          </div>
          <div className="flex gap-3">
            <div className="flex-shrink-0 w-8 h-8 rounded-full bg-primary text-primary-foreground flex items-center justify-center font-bold">
              2
            </div>
            <p className="text-lg">{t.step2}</p>
          </div>
        </div>
        <Button 
          onClick={onClose}
          className="w-full text-lg py-6"
          size="lg"
        >
          {t.button}
        </Button>
      </div>
    </div>
  );
};
