const fs = require('fs');
const content = fs.readFileSync('src/components/Navbar.tsx', 'utf-8');

const newContent = content.replace(
  `        {navItems.map((item) => {
          const isActive = activeTab === item.id;
          return (
            <button
              key={item.id}
              id={\`nav-tab-\${item.id}\`}
              onClick={() => setActiveTab(item.id)}
              className={\`flex items-center gap-2 px-3.5 py-2.5 rounded-t-xl text-xs sm:text-sm font-extrabold transition-all whitespace-nowrap border-b-2 \${
                isActive
                  ? 'bg-slate-900 text-red-400 border-red-500 shadow-md'
                  : 'text-slate-400 hover:text-slate-200 hover:bg-slate-900/60 border-transparent'
              }\`}
            >`,
  `        {navItems.map((item) => {
          const isActive = activeTab === item.id;
          const isSubscribed = student?.subscriptionStatus === 'active';
          const isLocked = !isSubscribed && !student?.isAdmin && item.id !== 'syllabus' && item.id !== 'admin';
          return (
            <button
              key={item.id}
              id={\`nav-tab-\${item.id}\`}
              onClick={() => setActiveTab(item.id)}
              className={\`flex flex-col sm:flex-row sm:items-center gap-1 sm:gap-2 px-3.5 py-2.5 rounded-t-xl text-xs sm:text-sm font-extrabold transition-all whitespace-nowrap border-b-2 \${
                isActive
                  ? 'bg-slate-900 text-red-400 border-red-500 shadow-md'
                  : 'text-slate-400 hover:text-slate-200 hover:bg-slate-900/60 border-transparent'
              }\`}
            >
              <div className="flex items-center gap-2">
                {isLocked ? <Lock className="w-4 h-4 text-slate-500" /> : item.icon}
                <span>{item.label}</span>
              </div>`
).replace(
  `              {item.badge && (
                <span className={\`text-[10px] px-1.5 py-0.5 rounded font-black \${
                  isActive ? 'bg-red-600 text-white' : 'bg-slate-800 text-slate-300'
                }\`}>
                  {item.badge}
                </span>
              )}
            </button>`,
  `              {isLocked ? (
                <span className="bg-slate-800 text-slate-400 px-1.5 py-0.5 rounded text-[9px] font-bold uppercase tracking-wider">
                  Subscription Required
                </span>
              ) : item.badge && (
                <span className={\`text-[10px] px-1.5 py-0.5 rounded font-black \${
                  isActive ? 'bg-red-600 text-white' : 'bg-slate-800 text-slate-300'
                }\`}>
                  {item.badge}
                </span>
              )}
            </button>`
);
fs.writeFileSync('src/components/Navbar.tsx', newContent);
