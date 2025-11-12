'use client';

import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { aiHealthAssistant } from '@/ai/flows/ai-health-assistant';
import { Loader2, QrCode, Share2 } from 'lucide-react';
import React, { useEffect, useRef, useState } from 'react';
import {
  AlertDialog,
  AlertDialogContent,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogCancel,
} from '@/components/ui/alert-dialog';

// SVGs as React Components
const CHCLogo = () => (
  <svg viewBox="0 0 64 64" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="CHC logo" className="w-[72px] h-[72px] drop-shadow-[0_6px_18px_rgba(11,124,204,0.18)]">
    <rect x="8" y="18" width="48" height="32" rx="6" fill="white" opacity="0.08"/>
    <path d="M20 26h8v8h-8zM36 26h8v8h-8z" fill="#fff" opacity="0.9"/>
    <path d="M32 12v8M28 16h8" stroke="#fff" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
    <circle cx="46" cy="44" r="6" fill="#fff" opacity="0.9"/>
  </svg>
);

const NurseCharacter = () => (
  <svg className="w-60 h-60 animate-floaty" viewBox="0 0 200 200" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Friendly nurse">
    <defs>
      <linearGradient id="g1" x1="0" x2="1">
        <stop offset="0" stopColor="#ffd7e1" />
        <stop offset="1" stopColor="#ffecf2" />
      </linearGradient>
    </defs>
    <rect width="200" height="200" rx="22" fill="transparent" />
    <g transform="translate(20,14)">
      <circle cx="80" cy="54" r="36" fill="#ffefdb" />
      <path d="M62 64c6 6 36 6 42 0" stroke="#1b2b3a" strokeLinecap="round" strokeWidth="3" fill="none" opacity="0.7"/>
      <circle cx="68" cy="50" r="4" fill="#1b2b3a"/>
      <circle cx="92" cy="50" r="4" fill="#1b2b3a"/>
      <rect x="34" y="86" width="92" height="64" rx="14" fill="#e8f6ff" stroke="#d1eefc"/>
      <path d="M60 100h40" stroke="#0b7cff" strokeWidth="4" strokeLinecap="round"/>
      <g transform="translate(8,108)">
        <rect x="36" y="28" width="32" height="10" rx="5" fill="#fff" opacity="0.8"/>
        <text x="56" y="36" textAnchor="middle" fontSize="9" fill="#0b2140" fontWeight="700">CHC</text>
      </g>
    </g>
  </svg>
);


// Page Structure Components
const Header = ({ onShareClick }: { onShareClick: () => void }) => (
  <header className="flex flex-col sm:flex-row gap-5 items-center">
    <div className="w-[110px] h-[110px] bg-gradient-to-br from-primary to-accent rounded-[22px] flex items-center justify-center shadow-[0_10px_30px_rgba(11,124,204,0.15)] shrink-0">
      <CHCLogo />
    </div>
    <div>
      <h1 className="text-2xl font-bold font-headline text-center sm:text-left">CHC PRATAPPUR</h1>
      <p className="mt-1.5 text-muted-foreground text-center sm:text-left">PRATAPPUR, BALIAPAL, BALASORE — Pin - 756083 (Odisha)</p>
      <p className="text-sm text-muted-foreground text-center sm:text-left">Department of Health & Family Welfare — Govt. of Odisha</p>
    </div>
    <div className="ml-auto flex items-center gap-2">
       <Button onClick={onShareClick} variant="outline" className="bg-transparent border-primary/20 hover:bg-primary/10 hidden sm:flex">
          <Share2 className="mr-2" />
          Share
        </Button>
      <div className="hidden lg:block">
        <div className="bg-gradient-to-r from-primary to-accent text-white px-3 py-1.5 rounded-full font-bold inline-block text-sm whitespace-nowrap">
          Community Health Centre
        </div>
      </div>
    </div>
  </header>
);

const Service = ({ name, desc, code, onClick }: { name: string; desc: string; code: string; onClick: () => void; }) => (
  <div onClick={onClick} className="flex gap-2.5 items-center p-3 rounded-xl bg-gradient-to-b from-white/90 to-[rgba(255,255,255,0.65)] dark:from-white/10 dark:to-white/5 cursor-pointer transition-all ease-in-out duration-150 hover:-translate-y-1.5 hover:shadow-[0_12px_30px_rgba(11,124,204,0.09)]">
    <div className="w-11 h-11 rounded-lg bg-gradient-to-br from-primary to-accent flex items-center justify-center text-white font-bold shrink-0">{code}</div>
    <div>
      <div className="font-bold text-card-foreground">{name}</div>
      <div className="text-sm text-muted-foreground">{desc}</div>
    </div>
  </div>
);

const AI_ASSISTANT_INITIAL_MESSAGE = "Hi! Need help? Ask a health question! ✨";
const AI_ASSISTANT_WELCOME_MESSAGE = 'Welcome! Tap a service or request callback.';

const AiAssistant = () => {
    const [bubbleText, setBubbleText] = useState(AI_ASSISTANT_INITIAL_MESSAGE);
    const [isLoading, setIsLoading] = useState(false);
    const formRef = useRef<HTMLFormElement>(null);
    
    useEffect(() => {
        const timer = setTimeout(() => {
            if (bubbleText === AI_ASSISTANT_INITIAL_MESSAGE) {
                setBubbleText(AI_ASSISTANT_WELCOME_MESSAGE);
            }
        }, 7000);
        return () => clearTimeout(timer);
    }, [bubbleText]);

    const handleAiQuery = async (formData: FormData) => {
        const question = formData.get('question') as string;
        if (!question || question.trim().length === 0) return;
        
        setIsLoading(true);
        setBubbleText("Thinking...");
        
        try {
            const result = await aiHealthAssistant({ question });
            setBubbleText(result.answer);
        } catch (e) {
            console.error(e);
            setBubbleText("Sorry, I couldn't answer that. Please try again.");
        }
        
        setIsLoading(false);
        formRef.current?.reset();
    };
    
    return (
        <Card className="flex flex-col items-center justify-center p-4 shadow-[0_8px_30px_rgba(12,35,60,0.07)]">
            <NurseCharacter />
            <div className="bg-card dark:bg-card/50 py-2.5 px-3.5 rounded-full mt-3 shadow-[0_10px_20px_rgba(11,124,204,0.06)] font-semibold text-center max-w-full text-card-foreground">
                {bubbleText}
            </div>
             <form action={handleAiQuery} ref={formRef} className="w-full mt-4">
                <div className="relative">
                    <Input name="question" placeholder="Ask a health question..." className="w-full pr-20 bg-background" disabled={isLoading} />
                    <Button type="submit" className="absolute right-1 top-1/2 -translate-y-1/2 h-8" disabled={isLoading}>
                        {isLoading ? <Loader2 className="animate-spin" /> : "Ask"}
                    </Button>
                </div>
            </form>
        </Card>
    );
};

const QRCodeDialog = ({ isOpen, onOpenChange, url }: { isOpen: boolean, onOpenChange: (open: boolean) => void, url: string }) => {
    const qrCodeUrl = url ? `https://api.qrserver.com/v1/create-qr-code/?data=${encodeURIComponent(url)}&size=200x200&bgcolor=ffffff` : '';

    return (
        <AlertDialog open={isOpen} onOpenChange={onOpenChange}>
            <AlertDialogContent>
                <AlertDialogHeader>
                    <AlertDialogTitle className="flex items-center gap-2">
                        <QrCode /> Scan QR Code
                    </AlertDialogTitle>
                    <AlertDialogDescription>
                        Scan this QR code with your phone's camera to open this website.
                    </AlertDialogDescription>
                </AlertDialogHeader>
                <div className="flex items-center justify-center p-4 bg-white rounded-lg">
                    {qrCodeUrl ? (
                        /* eslint-disable-next-line @next/next/no-img-element */
                        <img src={qrCodeUrl} alt="QR Code" width="200" height="200" />
                    ) : (
                        <div className="w-[200px] h-[200px] flex items-center justify-center">
                            <Loader2 className="animate-spin" />
                        </div>
                    )}
                </div>
                <AlertDialogFooter>
                    <AlertDialogCancel>Close</AlertDialogCancel>
                </AlertDialogFooter>
            </AlertDialogContent>
        </AlertDialog>
    );
};


export default function Home() {
  const [year, setYear] = useState('');
  const mapRef = useRef<HTMLDivElement>(null);
  const nameInputRef = useRef<HTMLInputElement>(null);
  const feedbackInputRef = useRef<HTMLInputElement>(null);
  const contactFormRef = useRef<HTMLFormElement>(null);
  const confettiContainerRef = useRef<HTMLDivElement>(null);
  const [isQrDialogOpen, setIsQrDialogOpen] = useState(false);
  const [pageUrl, setPageUrl] = useState('');

  useEffect(() => {
    setYear(new Date().getFullYear().toString());
    const origin = window.location.origin;
    if (origin.includes('localhost')) {
      // In local dev, window.location.href might be localhost, which isn't phone-accessible.
      // Firebase Studio provides a public URL in an env var.
      const publicUrl = process.env.NEXT_PUBLIC_APP_URL || origin;
      setPageUrl(publicUrl);
    } else {
      setPageUrl(window.location.href);
    }
  }, []);

  const triggerConfetti = () => {
    const container = confettiContainerRef.current;
    if (!container) return;

    const canvas = document.createElement('canvas');
    canvas.style.position = 'fixed';
    canvas.style.top = '0';
    canvas.style.left = '0';
    canvas.style.width = '100%';
    canvas.style.height = '100%';
    canvas.style.pointerEvents = 'none';
    canvas.style.zIndex = '9999';
    container.appendChild(canvas);

    const ctx = canvas.getContext('2d');
    if (!ctx) {
      canvas.remove();
      return;
    }

    const pieces: {x: number, y: number, r: number, vx: number, vy: number, c: string, rot: number}[] = [];
    const colors = ['#0b7cff', '#00bfa6', '#ffd166', '#ff6b6b', '#8ecae6'];
    for (let i = 0; i < 120; i++) {
      pieces.push({ x: Math.random() * canvas.width, y: Math.random() * -canvas.height, r: Math.random() * 8 + 4, vx: (Math.random() - 0.5) * 6, vy: Math.random() * 6 + 2, c: colors[Math.floor(Math.random() * colors.length)], rot: Math.random() * 360 });
    }

    let t = 0;
    function anim() {
      if (!ctx) return;
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      for (const p of pieces) {
        p.x += p.vx; p.y += p.vy; p.vy += 0.05; p.rot += p.vx * 0.2;
        ctx.save();
        ctx.translate(p.x, p.y);
        ctx.rotate(p.rot * Math.PI / 180);
        ctx.fillStyle = p.c;
        ctx.fillRect(-p.r / 2, -p.r / 2, p.r, p.r * 0.6);
        ctx.restore();
      }
      t += 1;
      if (t < 240 && pieces.some(p => p.y < canvas.height)) {
        requestAnimationFrame(anim);
      } else {
        canvas.remove();
      }
    }
    anim();
  };

  const celebrate = (service: string) => {
    alert(service + ' — You clicked it! Our team is happy to help.');
    triggerConfetti();
  };

  const scrollToMap = () => {
    mapRef.current?.scrollIntoView({ behavior: 'smooth', block: 'center' });
    triggerConfetti();
  };

  const openForm = () => {
    nameInputRef.current?.focus();
    triggerConfetti();
  };

  const sendFeedback = () => {
    const feedback = feedbackInputRef.current?.value || '—';
    alert('Thanks for your feedback — "' + feedback + '"');
    if (feedbackInputRef.current) feedbackInputRef.current.value = '';
    triggerConfetti();
  };

  const submitContact = (e: React.FormEvent) => {
    e.preventDefault();
    const name = (e.target as HTMLFormElement).elements.namedItem('name') as HTMLInputElement;
    const phone = (e.target as HTMLFormElement).elements.namedItem('phone') as HTMLInputElement;
    alert('Thanks ' + name.value + ', we will call you at ' + phone.value + ' soon.');
    contactFormRef.current?.reset();
    triggerConfetti();
  };
  
  const services = [
    { name: 'Outpatient (OPD)', desc: 'Consultations & routine care', code: 'OP' },
    { name: 'Maternity', desc: 'Antenatal & delivery support', code: 'MAT' },
    { name: 'Immunisation', desc: 'Child & adult vaccines', code: 'VAC' },
    { name: 'Laboratory', desc: 'Basic blood & urine tests', code: 'LAB' },
    { name: 'Pharmacy', desc: 'Essential medicines available', code: 'MED' },
    { name: 'Community Outreach', desc: 'Health camps & awareness', code: 'COM' },
  ];

  return (
    <>
      <div ref={confettiContainerRef} className="fixed inset-0 pointer-events-none z-[999]" />
      <QRCodeDialog isOpen={isQrDialogOpen} onOpenChange={setIsQrDialogOpen} url={pageUrl} />
      <main className="max-w-[1100px] mx-auto my-9 px-4 sm:px-7">
        <Header onShareClick={() => setIsQrDialogOpen(true)} />

        <div className="grid grid-cols-1 lg:grid-cols-[1fr_380px] gap-4 mt-5 items-start">
          
          <Card className="p-5 sm:p-7 rounded-2xl bg-gradient-to-b from-[rgba(11,124,204,0.06)] to-[rgba(0,191,166,0.03)] shadow-[0_8px_30px_rgba(12,35,60,0.07)]">
            <div className="flex justify-between items-center gap-3 flex-wrap">
              <div>
                <h2 className="text-xl font-bold font-headline m-0">Welcome to CHC Pratappur</h2>
                <p className="text-muted-foreground">A community-first health centre — friendly, caring, and here for you.</p>
              </div>
              <div className="text-right text-sm">
                <p className="text-muted-foreground">Open: Mon — Sat</p>
                <p className="text-muted-foreground">Emergency: <strong className="text-foreground">24x7</strong></p>
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-3 mt-4" aria-label="Services offered">
              {services.map(s => <Service key={s.name} {...s} onClick={() => celebrate(s.name)} />)}
            </div>

            <div className="flex flex-col sm:flex-row gap-3 items-center mt-4 p-3 rounded-xl bg-gradient-to-r from-[rgba(11,124,204,0.06)] to-[rgba(0,191,166,0.03)]">
              <div className="flex-1">
                <strong className="text-foreground">Get help:</strong>
                <div className="text-muted-foreground">Walk-in or call: <strong className="text-foreground">+91 98765 43210</strong></div>
              </div>
              <div className="flex gap-2">
                <Button onClick={openForm}>Book Appointment</Button>
                <Button variant="outline" onClick={scrollToMap} className="bg-transparent border-primary/20 hover:bg-primary/10">Find on Map</Button>
              </div>
            </div>

            <div className="mt-3 flex gap-3 items-end">
              <div className="flex-1">
                <label htmlFor="feedback" className="text-sm text-muted-foreground">Share feedback</label>
                <Input ref={feedbackInputRef} id="feedback" placeholder="Type a quick note..." className="w-full mt-1.5 bg-background" />
              </div>
              <Button onClick={sendFeedback}>Send</Button>
            </div>
          </Card>

          <div className="flex flex-col gap-3">
            <AiAssistant />
            
            <Card ref={mapRef} className="h-[200px] overflow-hidden rounded-xl shadow-[0_8px_30px_rgba(12,35,60,0.07)]">
              <iframe title="CHC Pratappur" src="https://www.google.com/maps?q=Pratappur+Baliapal+Balasore+756083&output=embed" className="w-full h-full border-0"></iframe>
            </Card>

            <Card className="p-5 shadow-[0_8px_30px_rgba(12,35,60,0.07)]">
              <h3 className="mt-0 font-bold font-headline">Quick Contact</h3>
              <p className="text-muted-foreground text-sm">Drop your details & we'll call back</p>
              <form ref={contactFormRef} onSubmit={submitContact}>
                <Input ref={nameInputRef} id="name" name="name" required placeholder="Your name" className="w-full mt-2 bg-background" />
                <Input id="phone" name="phone" required placeholder="Phone number" className="w-full mt-2 bg-background" />
                <Button className="w-full mt-2.5">Request Callback</Button>
              </form>
            </Card>
          </div>
        </div>

        <footer className="mt-7 text-center text-muted-foreground text-sm">
           <div className="flex items-center justify-center sm:hidden mb-4">
               <Button onClick={() => setIsQrDialogOpen(true)} variant="outline" className="bg-transparent border-primary/20 hover:bg-primary/10">
                  <Share2 className="mr-2" />
                  Share this website
                </Button>
           </div>
          © {year} CHC Pratappur — Department of Health & Family Welfare, Govt. of Odisha • Built with care ❤️
        </footer>
      </main>
    </>
  );
}

    