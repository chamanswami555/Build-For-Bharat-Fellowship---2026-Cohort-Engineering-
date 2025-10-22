import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { ArrowLeft, User, CreditCard, Calendar, CheckCircle, Clock, IndianRupee } from "lucide-react";
import { Badge } from "@/components/ui/badge";

const Details = () => {
  const navigate = useNavigate();
  const [language, setLanguage] = useState<'en' | 'hi'>('hi');

  const content = {
    en: {
      title: "Your Work Details",
      subtitle: "Complete information about your MGNREGA work",
      back: "Back to Home",
      personalInfo: "Personal Information",
      name: "Name",
      jobCard: "Job Card Number",
      district: "District",
      workStatus: "Current Work Status",
      activeWork: "Active Work",
      workName: "Road Construction - Village Road",
      daysWorked: "Days Worked",
      days: "days",
      wagesPending: "Wages Pending",
      paymentHistory: "Payment History",
      recentPayments: "Recent Payments",
      date: "Date",
      amount: "Amount",
      status: "Status",
      paid: "Paid",
      pending: "Pending",
      workHistory: "Work History",
      duration: "Duration",
      totalEarned: "Total Earned"
    },
    hi: {
      title: "आपके काम का विवरण",
      subtitle: "आपके मनरेगा काम की पूरी जानकारी",
      back: "घर वापस जाएं",
      personalInfo: "व्यक्तिगत जानकारी",
      name: "नाम",
      jobCard: "जॉब कार्ड नंबर",
      district: "जिला",
      workStatus: "वर्तमान काम की स्थिति",
      activeWork: "चालू काम",
      workName: "सड़क निर्माण - गाँव की सड़क",
      daysWorked: "काम के दिन",
      days: "दिन",
      wagesPending: "बकाया मजदूरी",
      paymentHistory: "भुगतान का इतिहास",
      recentPayments: "हाल के भुगतान",
      date: "तारीख",
      amount: "राशि",
      status: "स्थिति",
      paid: "भुगतान हो गया",
      pending: "बकाया",
      workHistory: "काम का इतिहास",
      duration: "अवधि",
      totalEarned: "कुल कमाई"
    }
  };

  const t = content[language];

  const dummyData = {
    name: language === 'hi' ? 'रामलाल शर्मा' : 'Ramlal Sharma',
    jobCard: 'RJ-07-001-123-456-789',
    district: language === 'hi' ? 'जयपुर' : 'Jaipur',
    currentWork: {
      name: t.workName,
      daysWorked: 18,
      wagesPending: '₹3,240'
    },
    payments: [
      { date: '15 Jan 2025', amount: '₹5,400', status: 'paid' as const },
      { date: '28 Dec 2024', amount: '₹4,800', status: 'paid' as const },
      { date: '10 Dec 2024', amount: '₹2,700', status: 'pending' as const }
    ],
    workHistory: [
      { 
        name: language === 'hi' ? 'तालाब खुदाई' : 'Pond Excavation', 
        duration: language === 'hi' ? '20 दिन' : '20 days',
        earned: '₹6,000'
      },
      { 
        name: language === 'hi' ? 'वृक्षारोपण' : 'Tree Plantation', 
        duration: language === 'hi' ? '12 दिन' : '12 days',
        earned: '₹3,600'
      }
    ]
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-background via-background to-secondary/20">
      <header className="border-b-2 border-border bg-card/80 backdrop-blur-sm sticky top-0 z-40 shadow-sm">
        <div className="container mx-auto px-4 py-4">
          <Button
            variant="ghost"
            size="lg"
            onClick={() => navigate('/')}
            className="gap-2"
          >
            <ArrowLeft className="w-5 h-5" />
            {t.back}
          </Button>
        </div>
      </header>

      <main className="container mx-auto px-4 py-8 max-w-4xl">
        <div className="text-center mb-8">
          <h1 className="mb-2 text-primary">{t.title}</h1>
          <p className="text-xl text-muted-foreground">{t.subtitle}</p>
        </div>

        {/* Personal Information */}
        <Card className="p-6 mb-6 border-2">
          <h2 className="mb-4 flex items-center gap-2">
            <User className="w-7 h-7 text-primary" />
            {t.personalInfo}
          </h2>
          <div className="grid md:grid-cols-3 gap-4">
            <div>
              <p className="text-muted-foreground mb-1">{t.name}</p>
              <p className="text-xl font-semibold">{dummyData.name}</p>
            </div>
            <div>
              <p className="text-muted-foreground mb-1">{t.jobCard}</p>
              <p className="text-xl font-semibold">{dummyData.jobCard}</p>
            </div>
            <div>
              <p className="text-muted-foreground mb-1">{t.district}</p>
              <p className="text-xl font-semibold">{dummyData.district}</p>
            </div>
          </div>
        </Card>

        {/* Current Work Status */}
        <Card className="p-6 mb-6 border-2 bg-accent/5">
          <h2 className="mb-4 flex items-center gap-2">
            <Clock className="w-7 h-7 text-accent" />
            {t.workStatus}
          </h2>
          <div className="space-y-4">
            <div>
              <Badge className="mb-2 text-base px-3 py-1">{t.activeWork}</Badge>
              <p className="text-xl font-semibold">{dummyData.currentWork.name}</p>
            </div>
            <div className="grid md:grid-cols-2 gap-4">
              <div className="bg-card p-4 rounded-lg border-2">
                <p className="text-muted-foreground mb-1">{t.daysWorked}</p>
                <p className="text-3xl font-bold text-primary">
                  {dummyData.currentWork.daysWorked} <span className="text-lg">{t.days}</span>
                </p>
              </div>
              <div className="bg-card p-4 rounded-lg border-2">
                <p className="text-muted-foreground mb-1">{t.wagesPending}</p>
                <p className="text-3xl font-bold text-accent">
                  {dummyData.currentWork.wagesPending}
                </p>
              </div>
            </div>
          </div>
        </Card>

        {/* Payment History */}
        <Card className="p-6 mb-6 border-2">
          <h2 className="mb-4 flex items-center gap-2">
            <CreditCard className="w-7 h-7 text-primary" />
            {t.paymentHistory}
          </h2>
          <p className="text-muted-foreground mb-4 text-lg">{t.recentPayments}</p>
          <div className="space-y-3">
            {dummyData.payments.map((payment, index) => (
              <div key={index} className="flex items-center justify-between p-4 bg-muted/50 rounded-lg border">
                <div className="flex items-center gap-3">
                  <Calendar className="w-6 h-6 text-muted-foreground" />
                  <div>
                    <p className="font-semibold text-lg">{payment.date}</p>
                    <p className="text-muted-foreground">{t.amount}: <span className="font-bold text-foreground">{payment.amount}</span></p>
                  </div>
                </div>
                <Badge variant={payment.status === 'paid' ? 'default' : 'secondary'} className="text-base px-3 py-1">
                  {payment.status === 'paid' ? (
                    <span className="flex items-center gap-1">
                      <CheckCircle className="w-4 h-4" />
                      {t.paid}
                    </span>
                  ) : (
                    t.pending
                  )}
                </Badge>
              </div>
            ))}
          </div>
        </Card>

        {/* Work History */}
        <Card className="p-6 border-2">
          <h2 className="mb-4 flex items-center gap-2">
            <IndianRupee className="w-7 h-7 text-primary" />
            {t.workHistory}
          </h2>
          <div className="space-y-3">
            {dummyData.workHistory.map((work, index) => (
              <div key={index} className="flex items-center justify-between p-4 bg-muted/50 rounded-lg border">
                <div>
                  <p className="font-semibold text-lg mb-1">{work.name}</p>
                  <p className="text-muted-foreground">{t.duration}: {work.duration}</p>
                </div>
                <div className="text-right">
                  <p className="text-sm text-muted-foreground">{t.totalEarned}</p>
                  <p className="text-2xl font-bold text-primary">{work.earned}</p>
                </div>
              </div>
            ))}
          </div>
        </Card>
      </main>
    </div>
  );
};

export default Details;
