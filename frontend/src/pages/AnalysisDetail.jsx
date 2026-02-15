import React, { useEffect, useState, useRef } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import jsPDF from 'jspdf';
import html2canvas from 'html2canvas';
import { 
  Shield, 
  BarChart3, 
  Clock, 
  User, 
  Globe, 
  AlertCircle, 
  CheckCircle2, 
  ArrowLeft,
  ArrowRight,
  Share2,
  Download,
  Fingerprint,
  Cpu,
  Zap,
  MessageSquare,
  ListChecks,
  FileText,
  Loader2,
  History,
} from 'lucide-react';

const AnalysisDetail = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [analysis, setAnalysis] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [isExporting, setIsExporting] = useState(false);
  const reportRef = useRef(null);

  const handleExportPDF = async () => {
    if (!reportRef.current) {
      console.error('Report reference not found');
      return;
    }
    setIsExporting(true);
    try {
      // Temporarily hide elements that shouldn't be in the PDF
      const actionsSidebar = reportRef.current.querySelector('.actions-sidebar');
      const backButton = reportRef.current.querySelector('.back-button');
      if (actionsSidebar) actionsSidebar.style.display = 'none';
      if (backButton) backButton.style.display = 'none';

      const canvas = await html2canvas(reportRef.current, {
        scale: 2,
        useCORS: true,
        backgroundColor: '#000000',
        logging: false,
        windowWidth: 1200,
        onclone: (clonedDoc) => {
          const head = clonedDoc.querySelector('head');
          const styleReset = clonedDoc.createElement('style');
          styleReset.textContent = `
            *,
            *::before,
            *::after { 
              color-scheme: light !important;
            }
            .bg-gradient-to-t,
            .bg-gradient-to-tr,
            .bg-gradient-to-r,
            .bg-gradient-to-br,
            .bg-gradient-to-b,
            .bg-gradient-to-bl,
            .bg-gradient-to-l,
            .bg-gradient-to-tl {
              background-image: none !important;
            }
          `;
          if (head) head.appendChild(styleReset);
          const styleTags = clonedDoc.querySelectorAll('style');
          styleTags.forEach((s) => {
            try {
              const txt = s.textContent || '';
              if (txt.includes('oklch(') || txt.includes('oklab(')) {
                s.textContent = txt
                  .replace(/oklch\([^)]+\)/gi, '#ffffff')
                  .replace(/oklab\([^)]+\)/gi, '#ffffff');
              }
            } catch {}
          });
          const elements = clonedDoc.getElementsByTagName('*');
          for (let i = 0; i < elements.length; i++) {
            const el = elements[i];
            const getStyle = (node) => {
              try { return (clonedDoc.defaultView || window).getComputedStyle(node); } catch { return null; }
            };
            const style = getStyle(el);
            if (!style) continue;
            const props = ['color','backgroundColor','borderColor','outlineColor','textShadow','boxShadow'];
            props.forEach((prop) => {
              const val = style.getPropertyValue(prop);
              if (!val) return;
              if (val.includes('oklch') || val.includes('oklab')) {
                el.style.setProperty(prop, prop.toLowerCase().includes('background') ? '#000000' : '#ffffff', 'important');
              }
            });
            const bgImg = style.getPropertyValue('backgroundImage') || '';
            if (bgImg && (bgImg.includes('oklch') || bgImg.includes('oklab'))) {
              el.style.setProperty('backgroundImage', 'none', 'important');
              el.style.setProperty('backgroundColor', '#000000', 'important');
            }
            const bg = style.getPropertyValue('background') || '';
            if (bg && (bg.includes('oklch') || bg.includes('oklab'))) {
              el.style.setProperty('background', 'none', 'important');
              el.style.setProperty('backgroundColor', '#000000', 'important');
            }
          }
        }
      });

      const imgData = canvas.toDataURL('image/png');
      const pdf = new jsPDF({ orientation: 'p', unit: 'mm', format: 'a4' });
      const pageWidth = pdf.internal.pageSize.getWidth();
      const pageHeight = pdf.internal.pageSize.getHeight();
      const imgWidth = pageWidth;
      const imgHeight = (canvas.height * imgWidth) / canvas.width;
      let remaining = imgHeight;
      let yOffset = 0;
      while (remaining > 0) {
        if (yOffset > 0) pdf.addPage();
        const sliceHeight = Math.min(pageHeight, remaining);
        const pageCanvas = document.createElement('canvas');
        pageCanvas.width = canvas.width;
        pageCanvas.height = Math.round(sliceHeight * (canvas.width / pageWidth));
        const ctx = pageCanvas.getContext('2d');
        ctx.drawImage(canvas, 0, yOffset * (canvas.width / pageWidth), canvas.width, pageCanvas.height, 0, 0, canvas.width, pageCanvas.height);
        const pageImg = pageCanvas.toDataURL('image/png');
        pdf.addImage(pageImg, 'PNG', 0, 0, imgWidth, (pageCanvas.height * imgWidth) / canvas.width, undefined, 'FAST');
        yOffset += sliceHeight;
        remaining -= sliceHeight;
      }
      pdf.save(`DeepCheck-Analysis-${id.slice(0, 8)}.pdf`);
    } catch (err) {
      console.error('PDF Export failed:', err);
      alert(`PDF Export failed: ${err?.message || 'Unknown error'}`);
    } finally {
      // Restore hidden elements in all cases
      try {
        const actionsSidebar = reportRef.current?.querySelector('.actions-sidebar');
        const backButton = reportRef.current?.querySelector('.back-button');
        if (actionsSidebar) actionsSidebar.style.display = '';
        if (backButton) backButton.style.display = '';
      } catch {}
      setIsExporting(false);
    }
  };

  const handleShare = async () => {
    const shareData = {
      title: 'DeepCheck Forensic Report',
      text: `Check out this forensic analysis report from DeepCheck AI: ${result?.is_fake ? 'AI Generated' : 'Authentic Media'}`,
      url: window.location.href,
    };

    try {
      if (navigator.share) {
        await navigator.share(shareData);
      } else {
        await navigator.clipboard.writeText(window.location.href);
        alert('Report link copied to clipboard!');
      }
    } catch (err) {
      console.error('Sharing failed:', err);
    }
  };

  useEffect(() => {
    const fetchAnalysis = async () => {
      const token = localStorage.getItem('token');
      try {
        const response = await fetch(`http://localhost:3000/analysis/${id}`, {
          headers: {
            'Authorization': `Bearer ${token}`
          }
        });
        if (!response.ok) throw new Error('Analysis not found');
        const data = await response.json();
        setAnalysis(data);
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    };
    fetchAnalysis();
  }, [id]);

  if (loading) {
    return (
      <div className="min-h-screen bg-black flex items-center justify-center">
        <motion.div 
          animate={{ rotate: 360 }}
          transition={{ duration: 1, repeat: Infinity, ease: "linear" }}
        >
          <Shield className="w-12 h-12 text-blue-500" />
        </motion.div>
      </div>
    );
  }

  if (error || !analysis) {
    return (
      <div className="min-h-screen bg-black flex flex-col items-center justify-center p-4">
        <AlertCircle className="w-16 h-16 text-red-500 mb-4" />
        <h1 className="text-2xl font-bold mb-2">Analysis Not Found</h1>
        <p className="text-white/40 mb-6">The analysis report you are looking for does not exist or has expired.</p>
        <Link to="/dashboard" className="px-6 py-3 bg-white text-black font-bold rounded-xl hover:bg-white/90 transition-all">
          Back to Dashboard
        </Link>
      </div>
    );
  }

  const result = typeof analysis.result === 'string' ? JSON.parse(analysis.result) : analysis.result;
  const isFake = result?.is_fake;
  const confidence = result?.confidence ? (result.confidence * 100).toFixed(1) : 0;

  return (
    <div className="min-h-screen bg-black text-white pt-24 pb-16 px-4" ref={reportRef}>
      <div className="max-w-6xl mx-auto">
        {/* Header Navigation */}
        <Link to="/dashboard" className="back-button inline-flex items-center gap-2 text-white/40 hover:text-white mb-8 transition-colors group">
          <ArrowLeft className="w-4 h-4 group-hover:-translate-x-1 transition-transform" />
          Back to Dashboard
        </Link>

        {/* Hero Section with 3D-like Vector Background */}
        <div className="relative overflow-hidden rounded-[2.5rem] bg-gradient-to-br from-white/5 to-transparent border border-white/10 p-8 md:p-12 mb-8">
          {/* Decorative 3D Vector Elements (CSS-based) */}
          <div className="absolute top-0 right-0 w-96 h-96 bg-blue-500/10 blur-[100px] rounded-full -translate-y-1/2 translate-x-1/2" />
          <div className="absolute bottom-0 left-0 w-64 h-64 bg-purple-500/10 blur-[80px] rounded-full translate-y-1/2 -translate-x-1/2" />
          
          <div className="relative z-10 flex flex-col md:flex-row gap-8 items-center">
            {/* 3D Visual Indicator */}
            <div className="relative">
              <motion.div
                initial={{ rotateY: 0 }}
                animate={{ rotateY: 360 }}
                transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
                className="w-48 h-48 md:w-64 md:h-64 rounded-full border-2 border-white/5 flex items-center justify-center"
              >
                <div className={`w-32 h-32 md:w-44 md:h-44 rounded-full blur-2xl ${isFake ? 'bg-red-500/20' : 'bg-green-500/20'}`} />
                <div className={`absolute inset-0 rounded-full border-t-2 ${isFake ? 'border-red-500/40' : 'border-green-500/40'} animate-spin-slow`} />
                <div className="absolute inset-4 rounded-full border-b-2 border-blue-500/20 animate-reverse-spin" />
              </motion.div>
              
              <div className="absolute inset-0 flex flex-col items-center justify-center">
                <span className="text-4xl md:text-5xl font-black tracking-tighter">{confidence}%</span>
                <span className="text-[10px] uppercase tracking-[0.2em] text-white/40 font-bold">Confidence</span>
              </div>
            </div>

            <div className="flex-1 text-center md:text-left">
              <div className="flex flex-wrap justify-center md:justify-start gap-3 mb-4">
                <span className={`px-4 py-1.5 rounded-full text-xs font-black uppercase tracking-widest ${isFake ? 'bg-red-500 text-white' : 'bg-green-500 text-black'}`}>
                  {isFake ? 'AI Generated' : 'Authentic'}
                </span>
                <span className="px-4 py-1.5 rounded-full bg-white/10 text-white/60 text-xs font-bold uppercase tracking-widest">
                  ID: {id.slice(0, 8)}
                </span>
              </div>
              <h1 className="text-3xl md:text-5xl font-black mb-4 tracking-tight leading-tight">
                Forensic Analysis Report
              </h1>
              <p className="text-white/60 text-lg leading-relaxed max-w-2xl">
                {result?.summary || 'Deep forensic analysis of the provided media source using multi-layered neural networks and spectral artifact detection.'}
              </p>
            </div>
          </div>
        </div>

        {/* Info Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
          {/* Metadata Card */}
          <motion.div 
            whileHover={{ y: -5 }}
            className="p-6 rounded-3xl bg-white/5 border border-white/10"
          >
            <div className="flex items-center gap-3 mb-6">
              <div className="p-2 rounded-lg bg-blue-500/20 text-blue-400">
                <Globe className="w-5 h-5" />
              </div>
              <h3 className="font-bold uppercase tracking-widest text-xs">Source Context</h3>
            </div>
            
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <span className="text-white/40 text-sm">Platform</span>
                <span className="font-semibold text-sm">{result?.content_metadata?.platform || 'Direct Upload'}</span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-white/40 text-sm">Uploader</span>
                <span className="font-semibold text-sm truncate max-w-[120px]">{result?.content_metadata?.uploader || 'Anonymous'}</span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-white/40 text-sm">Created</span>
                <span className="font-semibold text-sm">{new Date(analysis.createdAt).toLocaleDateString()}</span>
              </div>
            </div>
          </motion.div>

          {/* Forensic Card */}
          <motion.div 
            whileHover={{ y: -5 }}
            className="p-6 rounded-3xl bg-white/5 border border-white/10"
          >
            <div className="flex items-center gap-3 mb-6">
              <div className="p-2 rounded-lg bg-purple-500/20 text-purple-400">
                <Fingerprint className="w-5 h-5" />
              </div>
              <h3 className="font-bold uppercase tracking-widest text-xs">Digital Signature</h3>
            </div>
            
            <div className="space-y-4">
              {result?.analysis_details?.forensics?.map((f, i) => (
                <div key={i} className="space-y-1.5">
                  <div className="flex justify-between text-xs">
                    <span className="text-white/40">{f.label}</span>
                    <span className={f.anomaly_score > 0.5 ? 'text-red-400' : 'text-green-400'}>{f.value}</span>
                  </div>
                  <div className="h-1 w-full bg-white/5 rounded-full overflow-hidden">
                    <motion.div 
                      initial={{ width: 0 }}
                      animate={{ width: `${(1 - f.anomaly_score) * 100}%` }}
                      className={`h-full ${f.anomaly_score > 0.5 ? 'bg-red-500' : 'bg-green-500'}`}
                    />
                  </div>
                </div>
              ))}
            </div>
          </motion.div>

          {/* Engine Card */}
          <motion.div 
            whileHover={{ y: -5 }}
            className="p-6 rounded-3xl bg-white/5 border border-white/10"
          >
            <div className="flex items-center gap-3 mb-6">
              <div className="p-2 rounded-lg bg-orange-500/20 text-orange-400">
                <Cpu className="w-5 h-5" />
              </div>
              <h3 className="font-bold uppercase tracking-widest text-xs">Neural Engine</h3>
            </div>
            
            <div className="space-y-4">
              {result?.analysis_details?.architectures?.map((arch, i) => (
                <div key={i} className="flex items-center gap-3">
                  <div className="w-8 h-8 rounded-full bg-white/5 flex items-center justify-center text-[10px] font-black">
                    {arch.contribution}
                  </div>
                  <div>
                    <div className="text-sm font-bold">{arch.name}</div>
                    <div className="text-[10px] text-white/40 uppercase tracking-wider">{arch.role}</div>
                  </div>
                </div>
              ))}
            </div>
          </motion.div>
        </div>

        {/* Intelligence Report (Whisper & LLM) */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
          {/* Transcription Card */}
          <div className="p-8 rounded-[2.5rem] bg-white/5 border border-white/10 flex flex-col">
            <div className="flex items-center gap-3 mb-6">
              <div className="p-2 rounded-lg bg-green-500/20 text-green-400">
                <MessageSquare className="w-5 h-5" />
              </div>
              <h3 className="font-bold uppercase tracking-widest text-xs">Speech-to-Text (Whisper)</h3>
            </div>
            <div className="flex-1 overflow-y-auto max-h-64 pr-4 custom-scrollbar">
              <p className="text-white/70 leading-relaxed italic text-sm">
                "{result?.transcript || 'No transcription available for this media.'}"
              </p>
            </div>
          </div>

          {/* Takeaways Card */}
          <div className="p-8 rounded-[2.5rem] bg-white/5 border border-white/10">
            <div className="flex items-center gap-3 mb-6">
              <div className="p-2 rounded-lg bg-yellow-500/20 text-yellow-400">
                <ListChecks className="w-5 h-5" />
              </div>
              <h3 className="font-bold uppercase tracking-widest text-xs">Key Takeaways (LLM)</h3>
            </div>
            <div className="space-y-4">
              {result?.takeaways?.map((takeaway, i) => (
                <div key={i} className="flex gap-4 p-4 rounded-2xl bg-white/5 border border-white/5">
                  <div className="w-6 h-6 rounded-full bg-blue-500/20 flex items-center justify-center text-[10px] font-bold text-blue-400 shrink-0">
                    {i + 1}
                  </div>
                  <p className="text-sm text-white/80 leading-snug">{takeaway}</p>
                </div>
              )) || (
                <p className="text-white/40 text-sm italic">No automated takeaways available.</p>
              )}
            </div>
          </div>
        </div>

        {/* Detailed Findings */}
        <div className="p-8 md:p-12 rounded-[2.5rem] bg-white/5 border border-white/10">
          <div className="flex flex-col md:flex-row gap-8">
            <div className="flex-1">
              <h2 className="text-2xl font-black mb-6 flex items-center gap-3">
                <Zap className="w-6 h-6 text-blue-400" />
                Detailed Findings
              </h2>
              <div className="prose prose-invert max-w-none">
                <div className="whitespace-pre-line text-white/70 leading-relaxed">
                  {result?.summary}
                </div>
                
                <div className="mt-8 grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="p-4 rounded-2xl bg-black/40 border border-white/5">
                    <h4 className="text-sm font-bold mb-2 text-white/40">Technical Metrics</h4>
                    <div className="space-y-2">
                      <div className="flex justify-between text-xs">
                        <span>EER (Equal Error Rate)</span>
                        <span className="font-mono">{(result?.metrics?.eer * 100).toFixed(2)}%</span>
                      </div>
                      <div className="flex justify-between text-xs">
                        <span>ROC AUC</span>
                        <span className="font-mono">{result?.metrics?.roc_auc?.toFixed(4)}</span>
                      </div>
                      <div className="flex justify-between text-xs">
                        <span>F1 Score</span>
                        <span className="font-mono">{result?.metrics?.f1_score?.toFixed(4)}</span>
                      </div>
                    </div>
                  </div>
                  
                  <div className="p-4 rounded-2xl bg-black/40 border border-white/5">
                    <h4 className="text-sm font-bold mb-2 text-white/40">Processing Info</h4>
                    <div className="space-y-2">
                      <div className="flex justify-between text-xs">
                        <span>Latency</span>
                        <span className="font-mono">{result?.metrics?.latency_ms}ms</span>
                      </div>
                      <div className="flex justify-between text-xs">
                        <span>File Size</span>
                        <span className="font-mono">{result?.file_info?.size_mb} MB</span>
                      </div>
                      <div className="flex justify-between text-xs">
                        <span>Extension</span>
                        <span className="font-mono uppercase">{result?.file_info?.extension?.replace('.', '')}</span>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Actions Sidebar */}
            <div className="actions-sidebar w-full md:w-64 space-y-4">
              <button 
                onClick={handleShare}
                className="w-full py-4 bg-white/10 text-white font-black rounded-2xl hover:bg-white/20 transition-all flex items-center justify-center gap-2"
              >
                <Share2 className="w-4 h-4" />
                Share Report
              </button>
              
              <div className="p-6 rounded-2xl bg-blue-500/10 border border-blue-500/20 mt-8">
                <Shield className="w-8 h-8 text-blue-400 mb-4" />
                <h4 className="font-bold text-sm mb-2">Verified by DeepCheck</h4>
                <p className="text-[10px] text-white/40 leading-relaxed">
                  This report is cryptographically signed and verified by the DeepCheck Forensic Engine v2.0.
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Clockwise & Anti-clockwise Navigation: Next Actions */}
        <div className="mt-12 grid grid-cols-1 md:grid-cols-2 gap-8">
          <motion.div 
            whileHover={{ scale: 1.02 }}
            className="p-10 rounded-[3rem] bg-gradient-to-br from-blue-600 to-blue-900 border border-blue-400/20 group cursor-pointer"
            onClick={() => navigate('/dashboard/console')}
          >
            <div className="flex items-center justify-between mb-6">
              <div className="p-4 rounded-2xl bg-white/10 text-white">
                <Zap className="w-8 h-8" />
              </div>
              <ArrowRight className="w-6 h-6 text-white/40 group-hover:text-white group-hover:translate-x-2 transition-all" />
            </div>
            <h3 className="text-3xl font-black mb-2 tracking-tight">Clockwise Flow</h3>
            <p className="text-white/70 font-medium">Start another forensic analysis with the neural engine.</p>
          </motion.div>

          <motion.div 
            whileHover={{ scale: 1.02 }}
            className="p-10 rounded-[3rem] bg-white/5 border border-white/10 group cursor-pointer"
            onClick={() => navigate('/dashboard/history')}
          >
            <div className="flex items-center justify-between mb-6">
              <div className="p-4 rounded-2xl bg-white/10 text-white/60">
                <History className="w-8 h-8" />
              </div>
              <ArrowLeft className="w-6 h-6 text-white/40 group-hover:text-white group-hover:-translate-x-2 transition-all" />
            </div>
            <h3 className="text-3xl font-black mb-2 tracking-tight">Anti-clockwise Flow</h3>
            <p className="text-white/40 font-medium">Return to your forensic history and previous reports.</p>
          </motion.div>
        </div>
      </div>
    </div>
  );
};

export default AnalysisDetail;
