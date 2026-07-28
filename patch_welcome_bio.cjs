const fs = require('fs');
let content = fs.readFileSync('src/components/WelcomeView.tsx', 'utf-8');

// Add User to lucide-react imports if not there
if (!content.includes('User,')) {
  content = content.replace(
    "import { BookOpen, MapPin",
    "import { BookOpen, MapPin, User"
  );
}

const bioSection = `          {/* Section: About the Developer */}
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

          {/* Section 5: Conclusion & CTA */}`;

content = content.replace(
  "{/* Section 5: Conclusion & CTA */}",
  bioSection
);

fs.writeFileSync('src/components/WelcomeView.tsx', content);
console.log('Patched WelcomeView to include developer bio');
