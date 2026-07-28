import React from 'react';
import { BookOpen, MapPin, User, Target, Sparkles, TrendingUp, GraduationCap, ArrowRight, ShieldCheck, Trophy, Brain } from 'lucide-react';

interface WelcomeViewProps {
  onContinue: () => void;
}

export const WelcomeView: React.FC<WelcomeViewProps> = ({ onContinue }) => {
  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 flex flex-col font-sans selection:bg-red-600 selection:text-white">
      {/* Top Navbar */}
      <header className="px-6 py-4 border-b border-slate-800 bg-slate-950/80 backdrop-blur-md sticky top-0 z-50 flex items-center justify-between">
        <div className="flex items-center gap-2">
          <div className="w-10 h-10 bg-red-600 rounded-xl flex items-center justify-center shadow-lg shadow-red-900/50">
            <GraduationCap className="w-6 h-6 text-white" />
          </div>
          <div>
            <h1 className="text-xl font-black text-white tracking-tight">Balochistan MDCAT</h1>
            <p className="text-[10px] text-red-400 font-bold uppercase tracking-wider">Premium Preparation Portal</p>
          </div>
        </div>
      </header>

      <main className="flex-1 overflow-y-auto">
        <div className="max-w-4xl mx-auto px-6 py-12 space-y-16">
          
          {/* Section 1: Hero */}
          <section className="text-center space-y-6">
            <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-red-500/10 border border-red-500/20 text-red-400 font-bold text-sm mb-4">
              <Sparkles className="w-4 h-4" />
              Welcome to Your Smartest MDCAT Investment
            </div>
            <h2 className="text-4xl sm:text-5xl md:text-6xl font-black text-white leading-tight">
              Your Dream Doesn't Need an <span className="text-transparent bg-clip-text bg-gradient-to-r from-red-500 to-rose-400">Expensive Academy</span><br />
              <span className="text-3xl sm:text-4xl text-slate-300">—It Needs the Right Strategy.</span>
            </h2>
            <p className="text-lg sm:text-xl text-slate-400 max-w-3xl mx-auto leading-relaxed">
              Every year, thousands of brilliant students from Balochistan dream of wearing the white coat. Many believe that success is possible only by paying high fees to coaching academies. The reality is that <strong>consistent practice, quality questions, and smart revision</strong> make the biggest difference.
            </p>
            <p className="text-lg text-slate-300 max-w-3xl mx-auto font-medium">
              This platform was built to ensure that <span className="text-white font-bold bg-red-500/20 px-2 py-0.5 rounded">every student, regardless of financial background or district, has access to high-quality MDCAT preparation.</span>
            </p>
          </section>

          {/* Section 2: Why this platform */}
          <section className="bg-slate-900 rounded-3xl p-8 sm:p-12 border border-slate-800 shadow-2xl">
            <h3 className="text-2xl font-black text-white mb-6 flex items-center gap-3">
              <Target className="w-6 h-6 text-red-500" />
              Why This Platform?
            </h3>
            <p className="text-slate-400 mb-8 leading-relaxed text-lg">
              Instead of spending a large amount on coaching, long-distance travel, accommodation, and printed materials, you can prepare through one complete digital platform that includes:
            </p>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-slate-300">
              {[
                "Official MDCAT Pattern Practice",
                "Full-Length 180 MCQ Mock Tests",
                "Thousands of Chapter-wise MCQs",
                "Previous MDCAT Style Questions",
                "High-Yield Revision Notes",
                "AI-Based Performance Analysis",
                "Personalized Study Recommendations",
                "Real Exam Simulation",
                "Progress Tracking",
                "Available Anytime, Anywhere"
              ].map((feature, idx) => (
                <div key={idx} className="flex items-center gap-3 bg-slate-950 p-4 rounded-xl border border-slate-800">
                  <ShieldCheck className="w-5 h-5 text-red-500 shrink-0" />
                  <span className="font-semibold text-sm">{feature}</span>
                </div>
              ))}
            </div>
            <p className="text-center text-white font-bold text-lg mt-8 bg-slate-800 py-3 rounded-xl border border-slate-700">
              Everything you need is available in one place.
            </p>
          </section>

          {/* Section 3: For everyone */}
          <section className="text-center space-y-6">
            <div className="w-16 h-16 bg-slate-900 rounded-full flex items-center justify-center mx-auto border border-slate-800 shadow-xl">
              <MapPin className="w-8 h-8 text-rose-500" />
            </div>
            <h3 className="text-3xl font-black text-white">Designed for Every Student in Balochistan</h3>
            <p className="text-lg text-slate-400 max-w-3xl mx-auto leading-relaxed">
              Whether you belong to Quetta, Gwadar, Turbat, Khuzdar, Naseerabad, Zhob, Sibi, Loralai, Chaman, Dera Bugti, Washuk, Panjgur, or any other district, this platform brings structured MDCAT preparation directly to your device.
            </p>
            <p className="text-xl text-rose-400 font-bold bg-rose-950/30 inline-block px-6 py-2 rounded-xl border border-rose-900/50">
              Your location should never limit your opportunity to prepare well.
            </p>
          </section>

          {/* Section 4: Learn Smarter */}
          <section className="grid grid-cols-1 md:grid-cols-2 gap-8 items-center bg-slate-900 rounded-3xl p-8 sm:p-12 border border-slate-800">
            <div className="space-y-6">
              <h3 className="text-2xl font-black text-white flex items-center gap-3">
                <Brain className="w-6 h-6 text-red-500" />
                Learn Smarter, Not Just Harder
              </h3>
              <p className="text-slate-400 leading-relaxed text-lg">
                Success in MDCAT is built through:
              </p>
              <ul className="space-y-4">
                {[
                  "Consistent daily practice",
                  "Learning from mistakes",
                  "Improving weak topics",
                  "Managing exam time",
                  "Building confidence through realistic mock tests"
                ].map((item, idx) => (
                  <li key={idx} className="flex items-center gap-3 text-slate-300 font-medium">
                    <div className="w-2 h-2 rounded-full bg-red-500"></div>
                    {item}
                  </li>
                ))}
              </ul>
              <p className="text-white font-bold mt-4">This platform is designed to support those habits.</p>
            </div>
            <div className="bg-slate-950 p-6 rounded-2xl border border-slate-800 flex flex-col items-center justify-center text-center space-y-4 shadow-xl">
              <Trophy className="w-16 h-16 text-yellow-500 mb-2" />
              <h4 className="text-xl font-black text-white">Our Mission</h4>
              <p className="text-slate-400 text-sm leading-relaxed">
                Our goal is to make quality MDCAT preparation <strong className="text-white">more accessible and affordable</strong> for students across Balochistan by providing a comprehensive online learning platform that reduces many of the costs associated with traditional coaching while maintaining high academic standards.
              </p>
            </div>
          </section>

                    {/* Section: About the Developer */}
          <section className="bg-slate-900 rounded-3xl p-8 sm:p-12 border border-slate-800 shadow-2xl relative overflow-hidden">
            <div className="absolute top-0 right-0 p-8 opacity-5 pointer-events-none">
              <User className="w-48 h-48 text-red-500" />
            </div>
            <div className="relative z-10 flex flex-col md:flex-row gap-8 items-center md:items-start">
              <div className="w-24 h-24 sm:w-32 sm:h-32 bg-slate-950 rounded-full flex items-center justify-center border-4 border-slate-800 shrink-0 shadow-xl overflow-hidden">
                <User className="w-12 h-12 text-slate-500" />
              </div>
              <div className="space-y-4 text-center md:text-left">
                <div>
                  <h3 className="text-2xl font-black text-white">About the Developer</h3>
                  <div className="text-xl font-bold text-red-400 mt-2">Dr. Zain</div>
                  <div className="text-sm font-semibold text-slate-400 mt-2 inline-block bg-slate-950 px-3 py-1.5 rounded-full border border-slate-800">
                    MBBS Final Year Student | USMLE Step 1 Passed
                  </div>
                </div>
                <p className="text-slate-300 leading-relaxed text-sm sm:text-base max-w-2xl">
                  This platform has been developed by Dr. Zain, an MBBS Final Year student who successfully passed USMLE Step 1. Having personally experienced the challenges of medical entrance examinations and medical education, the goal behind this project is to make quality MDCAT preparation more accessible for students across Balochistan.
                </p>
                <p className="text-slate-400 leading-relaxed text-sm sm:text-base max-w-2xl">
                  The platform is designed to provide structured practice, high-yield resources, realistic mock examinations, and performance analysis to help aspirants prepare efficiently and confidently.
                </p>
              </div>
            </div>
          </section>

          {/* Section 5: Conclusion & CTA */}
          <section className="text-center space-y-8 bg-gradient-to-b from-red-950/20 to-slate-950 py-12 rounded-3xl border-t border-red-900/20">
            <h3 className="text-3xl font-black text-white">Your Journey Starts Here</h3>
            <div className="space-y-4 text-lg text-slate-400 max-w-2xl mx-auto font-medium">
              <p>Every practice session brings you one step closer to becoming more prepared.</p>
              <p>Every mock test helps you understand where you stand.</p>
              <p>Every improvement increases your confidence.</p>
            </div>
            <p className="text-xl text-white font-black max-w-2xl mx-auto leading-relaxed bg-slate-900/50 p-6 rounded-2xl border border-slate-800">
              Invest in your preparation. Believe in your effort. Let this platform help you make the most of the time remaining before MDCAT.
            </p>
            
            <div className="pt-8">
              <button
                onClick={onContinue}
                className="group relative inline-flex items-center justify-center gap-3 px-8 py-5 bg-gradient-to-r from-red-600 to-rose-600 hover:from-red-500 hover:to-rose-500 text-white font-black rounded-2xl text-lg shadow-2xl shadow-red-900/40 transition-all hover:scale-105 active:scale-95"
              >
                <span>Continue to Subscription <br/> <span className="text-xs font-bold text-red-100 opacity-90 uppercase tracking-wider">Unlock Your Complete Preparation Platform</span></span>
                <ArrowRight className="w-6 h-6 group-hover:translate-x-1 transition-transform" />
              </button>
            </div>
          </section>

        </div>
      </main>
    </div>
  );
};
