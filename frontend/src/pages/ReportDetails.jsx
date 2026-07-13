import { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import api from '../services/api';
import { Loader2, ArrowLeft, Download, CheckCircle, AlertTriangle, HelpCircle } from 'lucide-react';

const ReportDetails = () => {
    const { id } = useParams();
    const [report, setReport] = useState(null);
    const [loading, setLoading] = useState(true);
    const [downloading, setDownloading] = useState(false);
    const [error, setError] = useState('');

    useEffect(() => {
        const fetchReport = async () => {
            try {
                const res = await api.get(`/reports/${id}`);
                setReport(res.data);
            } catch (err) {
                setError('Failed to fetch report details.');
            } finally {
                setLoading(false);
            }
        };
        fetchReport();
    }, [id]);

    const handleDownloadPdf = () => {
        setDownloading(true);
        try {
            const printWindow = window.open('', '_blank');
            printWindow.document.write(`
                <html>
                    <head>
                        <title>ATS Optimized Resume</title>
                        <style>
                            body { 
                                font-family: 'Helvetica Neue', Helvetica, Arial, sans-serif; 
                                color: #333;
                                line-height: 1.6;
                                padding: 40px;
                                max-width: 800px;
                                margin: 0 auto;
                            }
                            h1, h2, h3 { color: #111; border-bottom: 1px solid #eee; padding-bottom: 5px; }
                            @media print {
                                body { padding: 0; }
                                @page { margin: 1in; }
                            }
                        </style>
                    </head>
                    <body>
                        ${report.optimizedResumeHTML}
                        <script>
                            window.onload = () => {
                                window.print();
                                setTimeout(() => window.close(), 500);
                            };
                        </script>
                    </body>
                </html>
            `);
            printWindow.document.close();
        } catch (err) {
            console.error("Failed to generate PDF", err);
        } finally {
            setDownloading(false);
        }
    };

    if (loading) {
        return <div className="min-h-[80vh] flex items-center justify-center"><Loader2 className="animate-spin text-blue-500" size={48} /></div>;
    }

    if (error || !report) {
        return <div className="text-center text-red-400 mt-20">{error}</div>;
    }

    return (
        <div className="w-full max-w-[92%] mx-auto px-4 sm:px-6 lg:px-8 py-10 pb-20">
            <div className="flex items-center justify-between mb-8">
                <Link to="/dashboard" className="text-gray-700 hover:text-gray-900 font-semibold flex items-center gap-2 transition-colors">
                    <ArrowLeft size={20} /> Back to Dashboard
                </Link>
                <button 
                    onClick={handleDownloadPdf}
                    disabled={downloading}
                    className="bg-emerald-600 hover:bg-emerald-700 text-white font-semibold py-2 px-6 rounded-lg transition-colors flex items-center gap-2 disabled:opacity-70"
                >
                    {downloading ? <Loader2 className="animate-spin" size={20} /> : <Download size={20} />}
                    Download ATS Resume (PDF)
                </button>
            </div>

            <div className="grid lg:grid-cols-3 gap-8">
                <div className="lg:col-span-1 space-y-8">
                    {/* Match Score */}
                    {report.matchScore !== undefined && (
                        <div className="glass-panel p-6 rounded-2xl flex items-center justify-between">
                            <div>
                                <h3 className="text-xl font-bold flex items-center gap-2 mb-1 text-blue-400">
                                    Match Score
                                </h3>
                                <p className="text-sm text-gray-300">Resume alignment</p>
                            </div>
                            <div className={`w-16 h-16 rounded-full flex items-center justify-center text-2xl font-bold text-white shadow-lg ${report.matchScore >= 80 ? 'bg-emerald-500' : report.matchScore >= 50 ? 'bg-yellow-500' : 'bg-red-500'}`}>
                                {report.matchScore}
                            </div>
                        </div>
                    )}

                    {/* Skills Match */}
                    <div className="glass-panel p-6 rounded-2xl">
                        <h3 className="text-xl font-bold flex items-center gap-2 mb-4 text-emerald-400">
                            <CheckCircle /> Skills Matched
                        </h3>
                        <div className="flex flex-wrap gap-2">
                            {report.extractedSkills.map((skill, index) => (
                                <span key={index} className="bg-emerald-500/20 text-emerald-300 px-3 py-1 rounded-full text-sm font-medium">
                                    {skill}
                                </span>
                            ))}
                            {report.extractedSkills.length === 0 && <p className="text-gray-300 text-sm">No specific skills extracted.</p>}
                        </div>
                    </div>

                    {/* Skill Gaps */}
                    <div className="glass-panel p-6 rounded-2xl">
                        <h3 className="text-xl font-bold flex items-center gap-2 mb-4 text-orange-400">
                            <AlertTriangle /> Skill Gaps Identified
                        </h3>
                        <div className="flex flex-wrap gap-2">
                            {report.skillGaps.map((gap, index) => (
                                <span key={index} className="bg-orange-500/20 text-orange-300 px-3 py-1 rounded-full text-sm font-medium">
                                    {gap}
                                </span>
                            ))}
                            {report.skillGaps.length === 0 && <p className="text-gray-300 text-sm">Great job! No major skill gaps found.</p>}
                        </div>
                    </div>
                </div>

                {/* Right Column: Interview Questions */}
                <div className="lg:col-span-2">
                    <div className="glass-panel p-8 rounded-2xl h-full">
                        <h3 className="text-2xl font-bold flex items-center gap-2 mb-6 text-blue-400">
                            <HelpCircle size={28} /> AI Generated Interview Questions
                        </h3>
                        <p className="text-gray-300 font-medium mb-6">Based on your resume and the job description, here are potential questions you might be asked:</p>
                        
                        <div className="space-y-4">
                            {report.interviewQuestions.map((q, index) => {
                                const questionText = typeof q === 'string' ? q : q.question;
                                const answerText = typeof q === 'string' ? null : q.answer;
                                
                                return (
                                    <div key={index} className="bg-gray-800 p-5 rounded-xl border border-gray-700">
                                        <div className="flex gap-4">
                                            <div className="flex-shrink-0 w-8 h-8 rounded-full bg-blue-500/20 text-blue-400 flex items-center justify-center font-bold">
                                                {index + 1}
                                            </div>
                                            <div className="pt-1">
                                                <p className="text-gray-100 text-lg font-medium">{questionText}</p>
                                                {answerText && (
                                                    <div className="mt-4 bg-blue-900/30 p-4 rounded-lg border border-blue-800">
                                                        <p className="text-sm font-semibold text-blue-300 mb-1 flex items-center gap-2">
                                                            <HelpCircle size={16} /> Suggested Answer:
                                                        </p>
                                                        <p className="text-gray-300 text-sm leading-relaxed">{answerText}</p>
                                                    </div>
                                                )}
                                            </div>
                                        </div>
                                    </div>
                                );
                            })}
                        </div>
                    </div>
                </div>
            </div>
            
            {/* HTML Preview */}
            <div className="mt-12 glass-panel p-8 rounded-2xl">
                 <h3 className="text-2xl font-bold flex items-center gap-2 mb-6 text-gray-100">
                    ATS Resume Preview
                </h3>
                <div className="bg-white text-black p-8 rounded-lg overflow-auto max-h-[600px] border border-gray-300" dangerouslySetInnerHTML={{__html: report.optimizedResumeHTML}}>
                </div>
            </div>
        </div>
    );
};

export default ReportDetails;
