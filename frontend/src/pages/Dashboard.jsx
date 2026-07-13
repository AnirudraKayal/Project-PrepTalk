import { useState, useEffect } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import api from '../services/api';
import { FileText, Loader2, Upload, FileSignature, Trash2 } from 'lucide-react';

const Dashboard = () => {
    const [reports, setReports] = useState([]);
    const [loading, setLoading] = useState(true);
    const [generating, setGenerating] = useState(false);
    
    // Form state
    const [jobDescription, setJobDescription] = useState('');
    const [resumeFile, setResumeFile] = useState(null);
    const [error, setError] = useState('');
    const navigate = useNavigate();

    useEffect(() => {
        fetchReports();
    }, []);

    const fetchReports = async () => {
        try {
            const res = await api.get('/reports');
            setReports(res.data);
        } catch (error) {
            console.error("Failed to fetch reports");
        } finally {
            setLoading(false);
        }
    };

    const handleFileChange = (e) => {
        if (e.target.files && e.target.files[0]) {
            setResumeFile(e.target.files[0]);
        }
    };

    const handleGenerate = async (e) => {
        e.preventDefault();
        if (!resumeFile || !jobDescription) {
            setError("Please provide both a resume PDF and a job description.");
            return;
        }

        setError('');
        setGenerating(true);

        const formData = new FormData();
        formData.append('resume', resumeFile);
        formData.append('jobDescription', jobDescription);

        try {
            const res = await api.post('/reports/generate', formData, {
                headers: {
                    'Content-Type': 'multipart/form-data'
                }
            });
            // Navigate to the newly generated report
            navigate(`/report/${res.data._id}`);
        } catch (err) {
            setError(err.response?.data?.message || 'Failed to generate report. Please try again.');
            setGenerating(false);
        }
    };

    const handleDelete = async (e, id) => {
        e.preventDefault(); // Prevent navigating to the report
        if (!window.confirm("Are you sure you want to delete this report?")) {
            return;
        }
        
        try {
            await api.delete(`/reports/${id}`);
            // Remove the deleted report from the UI
            setReports(reports.filter(report => report._id !== id));
        } catch (error) {
            console.error("Failed to delete report");
            alert("Failed to delete report");
        }
    };

    return (
        <div className="w-full max-w-[92%] mx-auto px-4 sm:px-6 lg:px-8 py-10">
            <h1 className="text-3xl font-bold mb-8 text-gray-900">Your Dashboard</h1>
            
            <div className="grid md:grid-cols-2 gap-8">
                {/* Generate New Report Section */}
                <div className="glass-panel p-8 rounded-2xl h-fit">
                    <h2 className="text-xl font-bold mb-6 flex items-center gap-2 text-gray-100">
                        <FileSignature className="text-amber-500" />
                        Create New AI Analysis
                    </h2>
                    
                    {error && <div className="bg-red-500/20 text-red-600 font-medium p-3 rounded mb-4 text-sm">{error}</div>}
                    
                    <form onSubmit={handleGenerate} className="space-y-6">
                        <div>
                            <label className="block text-sm font-medium text-yellow-300 mb-2">Target Job Description</label>
                            <textarea 
                                required
                                rows="6"
                                value={jobDescription}
                                onChange={(e) => setJobDescription(e.target.value)}
                                placeholder="Paste the full job description here..."
                                className="w-full px-4 py-3 bg-white/5 border border-gray-600 rounded-lg focus:outline-none focus:border-amber-500 text-gray-100 placeholder-gray-400 resize-none"
                            ></textarea>
                        </div>
                        
                        <div>
                            <label className="block text-sm font-medium text-yellow-300 mb-2">Upload Resume (PDF)</label>
                            <div className="border-2 border-dashed border-gray-300 rounded-lg p-6 text-center hover:border-amber-500 transition-colors bg-white/5">
                                <input 
                                    type="file" 
                                    accept=".pdf"
                                    onChange={handleFileChange}
                                    className="hidden" 
                                    id="resume-upload" 
                                />
                                <label htmlFor="resume-upload" className="cursor-pointer flex flex-col items-center justify-center">
                                    <Upload size={32} className={resumeFile ? "text-green-600 mb-2" : "text-gray-500 mb-2"} />
                                    <span className={resumeFile ? "text-green-600 font-medium" : "text-gray-600"}>
                                        {resumeFile ? resumeFile.name : "Click to select a PDF file"}
                                    </span>
                                </label>
                            </div>
                        </div>

                        <button 
                            type="submit" 
                            disabled={generating}
                            className="w-full bg-gray-900 hover:bg-black text-white font-semibold py-3 rounded-lg transition-colors flex items-center justify-center gap-2 disabled:opacity-70 disabled:cursor-not-allowed shadow-lg"
                        >
                            {generating ? (
                                <>
                                    <Loader2 className="animate-spin" size={20} />
                                    Analyzing with Gemini AI...
                                </>
                            ) : (
                                "Generate ATS Report & Questions"
                            )}
                        </button>
                    </form>
                </div>

                {/* Recent Reports Section */}
                <div>
                    <h2 className="text-xl font-bold mb-6 flex items-center gap-2 text-gray-900">
                        <FileText className="text-amber-600" />
                        Recent Reports
                    </h2>
                    
                    {loading ? (
                        <div className="flex justify-center py-10"><Loader2 className="animate-spin text-amber-600" size={32} /></div>
                    ) : reports.length === 0 ? (
                        <div className="glass-panel p-8 rounded-2xl text-center text-gray-300 font-medium">
                            You haven't generated any reports yet. Create one to get started!
                        </div>
                    ) : (
                        <div className="space-y-4">
                            {reports.map((report) => (
                                <Link 
                                    key={report._id} 
                                    to={`/report/${report._id}`}
                                    className="block glass-panel p-5 rounded-xl hover:border-amber-500 transition-colors"
                                >
                                    <div className="flex justify-between items-start mb-2">
                                        <h3 className="font-semibold text-lg text-gray-100 truncate max-w-[70%]">
                                            {report.jobDescription.substring(0, 50)}...
                                        </h3>
                                        <div className="flex items-center gap-3">
                                            <span className="text-xs text-gray-700 bg-white/60 px-2 py-1 rounded border border-gray-200">
                                                {new Date(report.createdAt).toLocaleDateString()}
                                            </span>
                                            <button 
                                                onClick={(e) => handleDelete(e, report._id)}
                                                className="text-gray-400 hover:text-red-600 transition-colors bg-white/60 p-1.5 rounded border border-gray-200 hover:border-red-200"
                                                title="Delete Report"
                                            >
                                                <Trash2 size={16} />
                                            </button>
                                        </div>
                                    </div>
                                    <div className="flex gap-4 text-sm mt-3 font-medium">
                                        <span className="text-emerald-400">{report.extractedSkills.length} Skills</span>
                                        <span className="text-gray-400">•</span>
                                        <span className="text-red-400">{report.skillGaps.length} Gaps Found</span>
                                    </div>
                                </Link>
                            ))}
                        </div>
                    )}
                </div>
            </div>
        </div>
    );
};

export default Dashboard;
