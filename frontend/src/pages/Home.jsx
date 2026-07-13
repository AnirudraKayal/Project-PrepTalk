import { Link } from 'react-router-dom';
import { ArrowRight, FileText, CheckCircle, Brain } from 'lucide-react';

const Home = () => {
    return (
        <div className="w-full max-w-[92%] mx-auto px-4 sm:px-6 lg:px-8 pt-20 pb-16 text-center">
            <h1 className="text-5xl md:text-7xl font-extrabold tracking-tight mb-8 text-gray-900">
                Master Your Next Interview with <br className="hidden md:block" />
                <span className="text-gray-900">
                    AI-Powered Insights
                </span>
            </h1>
            
            <p className="mt-4 text-xl text-gray-700 font-medium max-w-3xl mx-auto mb-10">
                Upload your resume, paste the job description, and let our GenAI engine identify skill gaps, generate tailored interview questions, and build an ATS-optimized resume.
            </p>
            
            <div className="flex justify-center gap-4 mb-20">
                <Link to="/register" className="bg-gray-900 hover:bg-black text-white font-semibold py-3 px-8 rounded-full transition-all hover:scale-105 flex items-center gap-2 shadow-xl border border-gray-700">
                    Get Started <ArrowRight size={20} />
                </Link>
                <Link to="/login" className="glass-panel text-gray-100 font-bold py-3 px-8 rounded-full transition-all hover:bg-black/60">
                    Log In
                </Link>
            </div>

            <div className="grid md:grid-cols-3 gap-8 mt-16 text-left">
                <div className="glass-panel p-8 rounded-2xl text-gray-200">
                    <div className="bg-gray-800 p-3 rounded-lg w-fit mb-6 shadow-sm border border-gray-700">
                        <FileText className="text-amber-500" size={32} />
                    </div>
                    <h3 className="text-xl font-bold mb-3 text-gray-100">Resume Parsing</h3>
                    <p className="text-gray-300">We analyze your existing resume to understand your background and current skill set.</p>
                </div>
                
                <div className="glass-panel p-8 rounded-2xl text-gray-200">
                    <div className="bg-gray-800 p-3 rounded-lg w-fit mb-6 shadow-sm border border-gray-700">
                        <CheckCircle className="text-amber-500" size={32} />
                    </div>
                    <h3 className="text-xl font-bold mb-3 text-gray-100">Gap Detection</h3>
                    <p className="text-gray-300">Match your skills against the job description to find missing keywords and requirements.</p>
                </div>
                
                <div className="glass-panel p-8 rounded-2xl text-gray-200">
                    <div className="bg-gray-800 p-3 rounded-lg w-fit mb-6 shadow-sm border border-gray-700">
                        <Brain className="text-amber-500" size={32} />
                    </div>
                    <h3 className="text-xl font-bold mb-3 text-gray-100">AI Mock Questions</h3>
                    <p className="text-gray-300">Get highly targeted interview questions generated specifically for the job you are applying for.</p>
                </div>
            </div>
        </div>
    );
};

export default Home;
