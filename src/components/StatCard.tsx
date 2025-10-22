import { Card } from "@/components/ui/card";
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from "@/components/ui/tooltip";
import { Info } from "lucide-react";

interface StatCardProps {
  titleEn: string;
  titleHi: string;
  value: string;
  tooltipEn: string;
  tooltipHi: string;
  icon: React.ReactNode;
  language: 'en' | 'hi';
}

export const StatCard = ({ titleEn, titleHi, value, tooltipEn, tooltipHi, icon, language }: StatCardProps) => {
  return (
    <Card className="p-6 border-2 hover:border-primary transition-all duration-300 bg-card shadow-lg">
      <div className="flex items-start justify-between mb-4">
        <div className="p-3 rounded-lg bg-primary/10 text-primary">
          {icon}
        </div>
        <TooltipProvider>
          <Tooltip>
            <TooltipTrigger asChild>
              <button className="p-1 hover:bg-muted rounded-full transition-colors">
                <Info className="w-5 h-5 text-muted-foreground" />
              </button>
            </TooltipTrigger>
            <TooltipContent className="max-w-xs text-base">
              <p>{language === 'hi' ? tooltipHi : tooltipEn}</p>
            </TooltipContent>
          </Tooltip>
        </TooltipProvider>
      </div>
      <h3 className="text-xl font-semibold mb-2">
        {language === 'hi' ? titleHi : titleEn}
      </h3>
      <p className="text-4xl font-bold text-primary">{value}</p>
    </Card>
  );
};
