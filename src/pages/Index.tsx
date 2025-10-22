import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { StatCard } from "@/components/StatCard";
import { Onboarding } from "@/components/Onboarding";
import { ErrorMessage } from "@/components/ErrorMessage";
import { Home, IndianRupee, Hammer, MapPin, Languages } from "lucide-react";
import { toast } from "sonner";

const Index = () => {
  const navigate = useNavigate();
  const [language, setLanguage] = useState<'en' | 'hi'>('hi');
  const [showOnboarding, setShowOnboarding] = useState(true);
  const [showError, setShowError] = useState(false);
  const [isOffline, setIsOffline] = useState(!navigator.onLine);
  const [district, setDistrict] = useState<string>("");

  useEffect(() => {
    const handleOnline = () => setIsOffline(false);
    const handleOffline = () => setIsOffline(true);

    window.addEventListener('online', handleOnline);
    window.addEventListener('offline', handleOffline);

    return () => {
      window.removeEventListener('online', handleOnline);
      window.removeEventListener('offline', handleOffline);
    };
  }, []);

  const toggleLanguage = () => {
    setLanguage(prev => prev === 'en' ? 'hi' : 'en');
  };

  const detectDistrict = () => {
    if (navigator.geolocation) {
      toast.info(language === 'hi' ? 'आपका जिला खोज रहे हैं...' : 'Detecting your district...');
      
      navigator.geolocation.getCurrentPosition(
        (position) => {
          // Simulating district detection
          setDistrict(language === 'hi' ? 'जयपुर' : 'Jaipur');
          toast.success(language === 'hi' ? 'जिला मिल गया!' : 'District detected!');
        },
        (error) => {
          setShowError(true);
          toast.error(language === 'hi' ? 'जिला नहीं मिल पाया' : 'Could not detect district');
        }
      );
    }
  };

  const headlines = {
    variant1: {
      en: "MGNREGA Work in Your District",
      hi: "आपके जिले में मनरेगा का काम"
    },
    variant2: {
      en: "Track Rural Employment Near You",
      hi: "अपने पास रोजगार की जानकारी देखें"
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-background via-background to-secondary/20">
      {showOnboarding && (
        <Onboarding language={language} onClose={() => setShowOnboarding(false)} />
      )}

      <header className="border-b-2 border-border bg-card/80 backdrop-blur-sm sticky top-0 z-40 shadow-sm">
        <div className="container mx-auto px-4 py-4 flex justify-between items-center">
          <div className="flex items-center gap-3">
            <div className="p-2 bg-primary rounded-lg">
              <Home className="w-6 h-6 text-primary-foreground" />
            </div>
            <h1 className="text-2xl font-bold text-primary">
              {language === 'hi' ? 'मनरेगा' : 'MGNREGA'}
            </h1>
          </div>
          <Button
            variant="outline"
            size="lg"
            onClick={toggleLanguage}
            className="gap-2 border-2"
          >
            <Languages className="w-5 h-5" />
            {language === 'hi' ? 'English' : 'हिंदी'}
          </Button>
        </div>
      </header>

      <main className="container mx-auto px-4 py-8 max-w-6xl">
        <div className="text-center mb-12">
          <h2 className="mb-4 text-primary">
            {headlines.variant1[language]}
          </h2>
          <p className="text-xl text-muted-foreground mb-6">
            {language === 'hi' 
              ? 'अपने क्षेत्र में काम और मजदूरी की पूरी जानकारी'
              : 'Complete information about work and wages in your area'
            }
          </p>
          
          <Button
            size="lg"
            onClick={detectDistrict}
            className="gap-2 text-lg px-8 py-6 shadow-lg hover:shadow-xl transition-all"
          >
            <MapPin className="w-6 h-6" />
            {language === 'hi' ? 'मेरा जिला पहचानें' : 'Detect My District'}
          </Button>

          {district && (
            <p className="mt-4 text-lg font-semibold text-primary">
              {language === 'hi' ? 'चुना गया जिला: ' : 'Selected District: '}
              <span className="text-accent">{district}</span>
            </p>
          )}
        </div>

        {isOffline && (
          <div className="mb-8">
            <ErrorMessage type="offline" language={language} />
          </div>
        )}

        {showError && (
          <div className="mb-8">
            <ErrorMessage type="error" language={language} />
          </div>
        )}

        <div className="grid md:grid-cols-3 gap-6 mb-12">
          <StatCard
            titleEn="Households"
            titleHi="परिवार"
            value="45,234"
            tooltipEn="Total number of households registered for MGNREGA work in your district"
            tooltipHi="आपके जिले में मनरेगा काम के लिए पंजीकृत कुल परिवार"
            icon={<Home className="w-8 h-8" />}
            language={language}
          />
          <StatCard
            titleEn="Total Wages"
            titleHi="कुल मजदूरी"
            value="₹2.4 Cr"
            tooltipEn="Total wages paid to workers this year for MGNREGA work"
            tooltipHi="इस साल मनरेगा काम के लिए मजदूरों को दी गई कुल मजदूरी"
            icon={<IndianRupee className="w-8 h-8" />}
            language={language}
          />
          <StatCard
            titleEn="Active Works"
            titleHi="चालू काम"
            value="127"
            tooltipEn="Number of MGNREGA projects currently ongoing in your district"
            tooltipHi="आपके जिले में अभी चल रहे मनरेगा परियोजनाओं की संख्या"
            icon={<Hammer className="w-8 h-8" />}
            language={language}
          />
        </div>

        <div className="bg-accent/10 border-2 border-accent/20 rounded-xl p-8 text-center">
          <h3 className="mb-4 text-accent">
            {language === 'hi' ? 'आपका हक़, आपकी जानकारी' : 'Your Right, Your Information'}
          </h3>
          <p className="text-lg mb-6">
            {language === 'hi' 
              ? 'काम की स्थिति, मजदूरी का भुगतान और अन्य ज़रूरी विवरण यहाँ देखें। हम आपके साथ हैं।'
              : 'Check work status, wage payments and other important details here. We are with you.'
            }
          </p>
          <Button 
            variant="secondary" 
            size="lg" 
            className="text-lg px-8 py-6"
            onClick={() => navigate('/details')}
          >
            {language === 'hi' ? 'जानकारी देखें' : 'View Details'}
          </Button>
        </div>
      </main>

      <footer className="border-t-2 border-border bg-card mt-12 py-6">
        <div className="container mx-auto px-4 text-center text-muted-foreground">
          <p className="text-lg">
            {language === 'hi' 
              ? 'राजस्थान सरकार | ग्रामीण विकास विभाग'
              : 'Government of Rajasthan | Rural Development Department'
            }
          </p>
        </div>
      </footer>
    </div>
  );
};

export default Index;
