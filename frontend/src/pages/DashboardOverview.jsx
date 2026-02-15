import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import { Shield, Upload, Link as LinkIcon, Folder, BarChart3, CheckCircle2, AlertCircle, Loader2, ArrowRight } from 'lucide-react';

const DashboardOverview = () => {
  const navigate = useNavigate();
  const [input, setInput] = useState('');
  const [file, setFile] = useState(null);
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [analysisStatus, setAnalysisStatus] = useState(''); // New state for status feedback
  const [result, setResult] = useState(null);
  const [previewMetadata, setPreviewMetadata] = useState(null);
  const [isFetchingMetadata, setIsFetchingMetadata] = useState(false);

  const fetchMetadata = async (url) => {
    if (!url || !url.includes('http')) return;
    setIsFetchingMetadata(true);
    const token = localStorage.getItem('token');
    try {
      const response = await fetch('http://localhost:3000/analysis/metadata', {
        method: 'POST',
        headers: { 
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${token}`
        },
        body: JSON.stringify({ url: url.trim() }),
      });
      if (!response.ok) {
        // Log body text for debugging but don't break UI
        const errorText = await response.text();
        console.error('Metadata response not OK:', response.status, errorText);
        return;
      }
      const text = await response.text();
      if (!text) {
        // Empty body – nothing to parse
        console.warn('Metadata response body is empty.');
        return;
      }

      try {
        const data = JSON.parse(text);
        // Only show preview if we have meaningful fields
        if (data && (data.title || data.thumbnail || data.uploader)) {
          setPreviewMetadata(data);
        } else {
          setPreviewMetadata(null);
        }
      } catch (parseErr) {
        console.error('Failed to parse metadata JSON:', parseErr);
      }
    } catch (error) {
      console.error('Metadata fetch failed:', error);
    } finally {
      setIsFetchingMetadata(false);
    }
  };

  const handleAnalyze = async (mode = 'url') => {
    if (mode === 'url' && !input) return;
    if (mode === 'file' && !file) return;

    const token = localStorage.getItem('token');
    console.log('Analysis started. Token present:', !!token);
    
    if (!token) {
      setResult({ error: 'Please login to perform analysis' });
      return;
    }

    // Robust Media Validation
    if (mode === 'file') {
      const allowedTypes = ['audio/mpeg', 'audio/wav', 'video/mp4', 'video/quicktime'];
      if (!allowedTypes.includes(file.type)) {
        setResult({ error: 'Unsupported file type. Please upload MP3, WAV, or MP4.' });
        return;
      }
      if (file.size > 100 * 1024 * 1024) { // Increased to 100MB
        setResult({ error: 'File size too large. Maximum limit is 100MB.' });
        return;
      }
    }

    setIsAnalyzing(true);
    setAnalysisStatus('Initializing...');
    setResult(null);
    const startTime = Date.now();
    try {
      let response;
      if (mode === 'url') {
        // Task: Support direct video file links and social links
        response = await fetch('http://localhost:3000/analysis', {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            'Authorization': `Bearer ${token}`
          },
          body: JSON.stringify({
            type: 'url',
            source: input.trim(),
          }),
        });
      } else {
        const formData = new FormData();
        formData.append('file', file);
        formData.append('type', 'file');
        
        response = await fetch('http://localhost:3000/analysis/upload', {
          method: 'POST',
          headers: {
            'Authorization': `Bearer ${token}`
          },
          body: formData,
        });
      }
      
      if (response.status === 401) {
        localStorage.removeItem('token');
        localStorage.removeItem('user');
        navigate('/login');
        return;
      }

      const data = await response.json();
      
      if (!response.ok) {
        throw new Error(data.message || 'Failed to start analysis');
      }
      
      // Poll for completion with exponential backoff or steady interval
      const pollInterval = setInterval(async () => {
        try {
          // Frontend timeout (15 minutes for very long videos)
          if (Date.now() - startTime > 900000) {
            clearInterval(pollInterval);
            setIsAnalyzing(false);
            setAnalysisStatus('');
            setResult({ error: 'Analysis timed out. Long videos may take up to 10 minutes to process. Please check back later.' });
            return;
          }

          const statusRes = await fetch(`http://localhost:3000/analysis/${data.id}`, {
            headers: {
              'Authorization': `Bearer ${token}`
            }
          });
          if (!statusRes.ok) throw new Error('Failed to fetch status');
          
          const statusData = await statusRes.json();
          
          // Dynamic status updates from backend if available, else generic
          const displayStatus = statusData.status.charAt(0).toUpperCase() + statusData.status.slice(1);
          setAnalysisStatus(`${displayStatus}...`);
          
          if (statusData.status === 'completed') {
            clearInterval(pollInterval);
            setResult({ ...statusData.result, id: data.id });
            setIsAnalyzing(false);
            setAnalysisStatus('');
          } else if (statusData.status === 'failed') {
            clearInterval(pollInterval);
            const errorMsg = typeof statusData.result === 'string' 
              ? JSON.parse(statusData.result).error 
              : statusData.result?.error || 'Analysis failed';
            setResult({ error: errorMsg });
            setIsAnalyzing(false);
            setAnalysisStatus('');
          }
        } catch (pollError) {
          console.error('Polling error:', pollError);
        }
      }, 3000); // Increased to 3s to reduce server load

    } catch (error) {
      console.error('Error:', error);
      setIsAnalyzing(false);
      setResult({ error: error.message || 'Failed to connect to backend' });
    }
  };

  return (
    <div className="relative pt-32 pb-20 px-6 max-w-6xl mx-auto">
      {/* Hero Section */}
      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="text-center mb-16"
      >
        <h1 className="text-5xl md:text-7xl font-bold mb-6 bg-gradient-to-b from-white to-white/40 bg-clip-text text-transparent tracking-tighter">
          Analysis Console
        </h1>
        <p className="text-white/60 text-lg max-w-2xl mx-auto">
          State-of-the-art detection for synthetic media.
        </p>
      </motion.div>

      {/* Input Section */}
      <div className="grid md:grid-cols-2 gap-8 mb-16">
        <motion.div 
          whileHover={{ scale: 1.01 }}
          className="p-8 rounded-3xl bg-white/5 border border-white/10 hover:border-white/20 transition-all group"
        >
          <div className="flex items-center gap-4 mb-6">
            <div className="p-3 rounded-xl bg-white/10 group-hover:bg-white/20 transition-colors">
              <LinkIcon className="w-6 h-6" />
            </div>
            <div>
              <h3 className="text-xl font-semibold">Remote Link</h3>
              <p className="text-sm text-white/40">Analyze from URL</p>
            </div>
          </div>
          <div className="relative">
            <input 
              type="text" 
              placeholder="Paste YouTube or Instagram link here..."
              className="w-full bg-black border border-white/10 rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-white/40 transition-colors mb-4"
              value={input}
              onChange={(e) => {
                setInput(e.target.value);
                if (e.target.value.length > 15) {
                  fetchMetadata(e.target.value);
                }
              }}
            />
            {isFetchingMetadata && (
              <div className="absolute right-3 top-3">
                <Loader2 className="h-4 w-4 text-white/40 animate-spin" />
              </div>
            )}
          </div>

          {/* Metadata Preview */}
          <AnimatePresence>
            {previewMetadata && !result && (
              <motion.div
                initial={{ opacity: 0, y: 5 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0 }}
                className="mb-4 p-3 bg-white/5 border border-white/10 rounded-xl flex gap-3"
              >
                {previewMetadata.thumbnail && (
                  <img 
                    src={previewMetadata.thumbnail} 
                    alt="Thumbnail" 
                    className="w-16 h-16 rounded-lg object-cover bg-black/20"
                  />
                )}
                <div className="flex-1 min-w-0">
                  <h4 className="text-sm font-semibold text-white truncate">{previewMetadata.title}</h4>
                  <p className="text-xs text-white/40">
                    {previewMetadata.uploader} • {previewMetadata.platform}
                  </p>
                </div>
              </motion.div>
            )}
          </AnimatePresence>

          <button 
            onClick={() => handleAnalyze('url')}
            disabled={!input || isAnalyzing}
            className="w-full bg-white text-black font-bold py-3 rounded-xl hover:bg-white/90 disabled:opacity-50 disabled:cursor-not-allowed transition-all flex items-center justify-center gap-2"
          >
            {isAnalyzing ? <Loader2 className="w-4 h-4 animate-spin" /> : <Shield className="w-4 h-4" />}
            {isAnalyzing ? analysisStatus : 'Start Analysis'}
          </button>
        </motion.div>

        <motion.div 
          whileHover={{ scale: 1.01 }}
          className="p-8 rounded-3xl bg-white/5 border border-white/10 hover:border-white/20 transition-all group relative overflow-hidden"
        >
          <div className="flex items-center gap-4 mb-6">
            <div className="p-3 rounded-xl bg-white/10 group-hover:bg-white/20 transition-colors">
              <Upload className="w-6 h-6" />
            </div>
            <div>
              <h3 className="text-xl font-semibold">Upload File</h3>
              <p className="text-sm text-white/40">Analyze local media</p>
            </div>
          </div>
          
          <label className="block w-full cursor-pointer">
            <input 
              type="file" 
              className="hidden" 
              accept="audio/*,video/*"
              onChange={(e) => setFile(e.target.files[0])}
            />
            <div className="border-2 border-dashed border-white/10 rounded-2xl p-6 text-center hover:border-white/20 transition-colors mb-4">
              {file ? (
                <div className="flex items-center justify-center gap-2 text-white">
                  <CheckCircle2 className="w-5 h-5 text-green-500" />
                  <span className="text-sm truncate max-w-[200px]">{file.name}</span>
                </div>
              ) : (
                <>
                  <Upload className="w-8 h-8 mx-auto mb-2 text-white/40" />
                  <p className="text-sm text-white/40">Click to select file</p>
                </>
              )}
            </div>
          </label>

          <button 
            onClick={() => handleAnalyze('file')}
            disabled={!file || isAnalyzing}
            className="w-full bg-white/10 text-white font-bold py-3 rounded-xl hover:bg-white/20 disabled:opacity-50 disabled:cursor-not-allowed transition-all flex items-center justify-center gap-2"
          >
            {isAnalyzing ? <Loader2 className="w-4 h-4 animate-spin" /> : <Shield className="w-4 h-4" />}
            {isAnalyzing ? analysisStatus : 'Analyze File'}
          </button>
        </motion.div>
      </div>

      {/* Results Section */}
      <div style={{ position: 'relative' }}>
        <AnimatePresence mode="wait">
        {result && (
          <motion.div 
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.95 }}
            className="p-8 rounded-3xl bg-white/5 border border-white/10"
          >
            {result.error ? (
              <div className="flex items-center gap-4 p-6 rounded-2xl bg-red-500/10 border border-red-500/20 text-red-500">
                <AlertCircle className="w-8 h-8" />
                <div>
                  <h3 className="font-bold">Analysis Failed</h3>
                  <p className="text-sm opacity-80">{result.error}</p>
                </div>
              </div>
            ) : (
              <div className="flex flex-col md:flex-row gap-8 items-center md:items-start">
                <div className="flex-1">
                  <div className="flex items-center gap-3 mb-4">
                    <BarChart3 className="w-5 h-5 text-white/60" />
                    <h2 className="text-2xl font-bold tracking-tight">Analysis Result</h2>
                  </div>
                  
                  {result.content_metadata && (
                  <div className="mb-8 p-6 rounded-2xl bg-blue-500/5 border border-blue-500/20">
                    <div className="flex gap-4 items-start mb-4">
                      {result.content_metadata.thumbnail && (
                        <img 
                          src={result.content_metadata.thumbnail} 
                          alt="Thumbnail" 
                          className="w-32 aspect-video rounded-lg object-cover border border-white/10"
                        />
                      )}
                      <div>
                        <h3 className="text-lg font-bold text-white mb-1 line-clamp-2">
                          {result.content_metadata.title}
                        </h3>
                        <p className="text-sm text-white/60">
                          by {result.content_metadata.uploader} • {result.content_metadata.view_count?.toLocaleString()} views • {result.content_metadata.platform}
                        </p>
                      </div>
                    </div>
                    <div className="grid grid-cols-2 gap-4 text-xs text-white/40">
                      <div>
                        <span className="font-bold text-white/60">Upload Date:</span> {result.content_metadata.upload_date}
                      </div>
                      <div>
                        <span className="font-bold text-white/60">Duration:</span> {Math.floor(result.content_metadata.duration / 60)}:{(result.content_metadata.duration % 60).toString().padStart(2, '0')}
                      </div>
                    </div>
                    {result.content_metadata.description && (
                      <p className="mt-4 text-xs text-white/40 line-clamp-2 italic">
                        {result.content_metadata.description}
                      </p>
                    )}
                  </div>
                )}

                  <div className={`p-6 rounded-2xl mb-6 ${result.is_fake ? 'bg-red-500/10 border border-red-500/20' : 'bg-green-500/10 border border-green-500/20'}`}>
                  <div className="flex items-center gap-4 mb-4">
                    {result.is_fake ? <AlertCircle className="w-10 h-10 text-red-500" /> : <CheckCircle2 className="w-10 h-10 text-green-500" />}
                    <div>
                      <h4 className="text-xl font-bold">{result.is_fake ? 'DEEPFAKE DETECTED' : 'AUTHENTIC MEDIA'}</h4>
                      <p className="text-sm opacity-60">Confidence Score: {(result.confidence * 100).toFixed(2)}%</p>
                    </div>
                  </div>
                  <div className="pt-4 border-t border-white/5">
                    <div className="text-sm leading-relaxed text-white/80 whitespace-pre-line">
                      {result.summary}
                    </div>
                  </div>
                </div>

                <div className="grid grid-cols-3 gap-4 mb-6">
                  <div className="p-4 rounded-xl bg-white/5 border border-white/10 text-center">
                    <p className="text-[10px] text-white/40 mb-1 uppercase font-bold tracking-wider">EER Score</p>
                    <p className="text-lg font-mono text-white/90">{(result.metrics?.eer * 100).toFixed(2)}%</p>
                  </div>
                  <div className="p-4 rounded-xl bg-white/5 border border-white/10 text-center">
                    <p className="text-[10px] text-white/40 mb-1 uppercase font-bold tracking-wider">ROC-AUC</p>
                    <p className="text-lg font-mono text-white/90">{result.metrics?.roc_auc?.toFixed(3)}</p>
                  </div>
                  <div className="p-4 rounded-xl bg-white/5 border border-white/10 text-center">
                    <p className="text-[10px] text-white/40 mb-1 uppercase font-bold tracking-wider">Latency</p>
                    <p className="text-lg font-mono text-white/90">{result.metrics?.latency_ms}ms</p>
                  </div>
                </div>

                {result.analysis_details?.forensics && (
                  <div className="mb-8">
                    <h3 className="text-xs font-bold text-white/40 mb-4 uppercase tracking-widest">Digital Forensic Markers</h3>
                    <div className="grid gap-3">
                      {result.analysis_details.forensics.map((marker, i) => (
                        <div key={i} className="p-4 rounded-xl bg-white/5 border border-white/5">
                          <div className="flex justify-between items-center mb-2">
                            <span className="text-sm font-medium">{marker.label}</span>
                            <span className={`text-[10px] font-bold px-2 py-0.5 rounded-full ${marker.anomaly_score > 0.5 ? 'bg-red-500/20 text-red-500' : 'bg-green-500/20 text-green-500'}`}>
                              {marker.value}
                            </span>
                          </div>
                          <div className="w-full bg-white/5 h-1.5 rounded-full overflow-hidden">
                            <motion.div 
                              initial={{ width: 0 }}
                              animate={{ width: `${marker.anomaly_score * 100}%` }}
                              className={`h-full ${marker.anomaly_score > 0.5 ? 'bg-red-500' : 'bg-green-500'}`}
                            />
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                )}

                {result.analysis_details?.architectures && (
                  <div className="space-y-4">
                    <h3 className="text-sm font-semibold text-white/40 uppercase tracking-wider">Analysis Pipeline</h3>
                    <div className="grid gap-2">
                      {result.analysis_details.architectures.map((arch, i) => (
                        <div key={i} className="flex items-center justify-between p-3 rounded-lg bg-white/5 border border-white/5">
                          <div>
                            <p className="text-sm font-medium">{arch.name}</p>
                            <p className="text-xs text-white/40">{arch.role}</p>
                          </div>
                          <div className="flex items-center gap-2">
                            <span className="text-[10px] text-white/40 mr-2">Impact: {arch.contribution}</span>
                            <div className="w-1.5 h-1.5 rounded-full bg-green-500 animate-pulse" />
                            <span className="text-[10px] text-green-500 uppercase font-bold">{arch.status}</span>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                )}
              </div>

              <div className="w-full md:w-1/3 space-y-6">
                <button 
                  onClick={() => navigate(`/analysis/${result.id}`)}
                  className="w-full py-4 bg-white text-black font-black rounded-2xl hover:bg-white/90 transition-all flex items-center justify-center gap-2 group"
                >
                  View Full Report
                  <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                </button>

                <div className="aspect-square rounded-2xl bg-black border border-white/10 flex items-center justify-center relative overflow-hidden">
                   <div className="absolute inset-0 flex items-center justify-around px-4">
                      {[...Array(20)].map((_, i) => (
                        <motion.div 
                          key={i}
                          animate={{ height: [20, Math.random() * 80 + 20, 20] }}
                          transition={{ duration: 1.5, repeat: Infinity, delay: i * 0.1 }}
                          className="w-1 bg-white/20 rounded-full"
                        />
                      ))}
                   </div>
                   <p className="relative z-10 text-xs text-white/40 bg-black/80 px-2 py-1 rounded">Spectrogram Visualization</p>
                </div>

                {result.analysis_details?.features && (
                  <div className="p-4 rounded-xl bg-white/5 border border-white/10">
                    <h4 className="text-xs font-bold text-white/40 mb-3 uppercase">Extracted Features</h4>
                    <div className="space-y-2">
                      <div className="flex justify-between text-xs">
                        <span className="text-white/40">Duration</span>
                        <span>{result.analysis_details.features.duration?.toFixed(2)}s</span>
                      </div>
                      <div className="flex justify-between text-xs">
                        <span className="text-white/40">Sample Rate</span>
                        <span>{result.analysis_details.features.sampling_rate} Hz</span>
                      </div>
                      <div className="flex justify-between text-xs">
                        <span className="text-white/40">Spectral Centroid</span>
                        <span>{result.analysis_details.features.spectral_centroid_mean?.toFixed(0)}</span>
                      </div>
                    </div>
                  </div>
                )}
              </div>
            </div>
          )}
        </motion.div>
      )}
    </AnimatePresence>
  </div>
</div>
  );
};

export default DashboardOverview;
