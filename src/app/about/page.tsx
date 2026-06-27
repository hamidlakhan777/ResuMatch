export default function About() {
  return (
    <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8 py-16">
      <div className="bg-slate-900/40 p-8 md:p-12 rounded-3xl border border-slate-800 shadow-xl">
        <h1 className="text-3xl md:text-4xl font-bold text-white mb-6">
          About <span className="bg-gradient-to-r from-indigo-400 to-emerald-400 bg-clip-text text-transparent">ResuMatch AI</span>
        </h1>
        
        <div className="space-y-6 text-slate-300 leading-relaxed">
          <p className="text-lg text-slate-200 font-medium">
            80% of resumes are filtered out by automated Applicant Tracking Systems (ATS) before they ever reach a human recruiter.
          </p>
          
          <p>
            ResuMatch AI is built to level the playing field. By leveraging the advanced capabilities of the Groq Cloud API, 
            our platform analyzes your resume against any job description in seconds, acting just like the ATS algorithms used by top companies.
          </p>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-12">
            <div className="bg-slate-950 p-6 rounded-2xl border border-slate-800">
              <div className="w-12 h-12 bg-indigo-500/10 text-indigo-400 rounded-xl flex items-center justify-center mb-4 text-xl">⚡</div>
              <h3 className="text-white font-semibold mb-2">Lightning Fast</h3>
              <p className="text-sm text-slate-400">Powered by Groq's LPU technology for instantaneous analysis.</p>
            </div>
            
            <div className="bg-slate-950 p-6 rounded-2xl border border-slate-800">
              <div className="w-12 h-12 bg-emerald-500/10 text-emerald-400 rounded-xl flex items-center justify-center mb-4 text-xl">🎯</div>
              <h3 className="text-white font-semibold mb-2">Precision Matching</h3>
              <p className="text-sm text-slate-400">Identifies the exact missing keywords holding your resume back.</p>
            </div>
            
            <div className="bg-slate-950 p-6 rounded-2xl border border-slate-800">
              <div className="w-12 h-12 bg-orange-500/10 text-orange-400 rounded-xl flex items-center justify-center mb-4 text-xl">💡</div>
              <h3 className="text-white font-semibold mb-2">Actionable Tips</h3>
              <p className="text-sm text-slate-400">Get specific, tailored advice on how to rewrite your bullet points.</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
