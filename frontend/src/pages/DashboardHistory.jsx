import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Clock, AlertCircle, ArrowRight } from 'lucide-react';

const DashboardHistory = () => {
  const [items, setItems] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const navigate = useNavigate();

  useEffect(() => {
    const fetchHistory = async () => {
      const token = localStorage.getItem('token');
      if (!token) {
        navigate('/login');
        return;
      }
      try {
        const res = await fetch('http://localhost:3000/analysis', {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        });
        if (res.status === 401) {
          localStorage.removeItem('token');
          localStorage.removeItem('user');
          navigate('/login');
          return;
        }
        if (!res.ok) {
          throw new Error('Failed to load history');
        }
        const data = await res.json();
        setItems(data);
      } catch (err) {
        setError(err.message || 'Failed to load history');
      } finally {
        setLoading(false);
      }
    };
    fetchHistory();
  }, [navigate]);

  if (loading) {
    return (
      <div className="pt-24 pb-16 px-6">
        <p className="text-white/60">Loading analysis history...</p>
      </div>
    );
  }

  if (error) {
    return (
      <div className="pt-24 pb-16 px-6">
        <div className="flex items-center gap-3 p-4 rounded-2xl bg-red-500/10 border border-red-500/20 text-red-400">
          <AlertCircle className="w-5 h-5" />
          <p className="text-sm">{error}</p>
        </div>
      </div>
    );
  }

  return (
    <div className="pt-24 pb-16 px-6">
      <div className="flex items-center gap-3 mb-6">
        <Clock className="w-5 h-5 text-white/60" />
        <h1 className="text-2xl font-bold tracking-tight">Analysis History</h1>
      </div>
      <p className="text-white/40 text-sm mb-8">
        Review your recent deepfake analyses and jump back into detailed reports.
      </p>

      {items.length === 0 ? (
        <div className="p-8 rounded-3xl bg-white/5 border border-white/10 text-center">
          <p className="text-white/60 mb-2">No analyses yet.</p>
          <p className="text-white/40 text-sm">
            Run your first analysis from the Overview console to see it appear here.
          </p>
        </div>
      ) : (
        <div className="space-y-4">
          {items.map((item) => (
            <button
              key={item.id}
              onClick={() => navigate(`/analysis/${item.id}`)}
              className="w-full text-left p-5 rounded-2xl bg-white/5 border border-white/10 hover:bg-white/10 transition-all flex items-center justify-between gap-4"
            >
              <div>
                <div className="flex items-center gap-2 mb-1">
                  <span className="text-xs uppercase tracking-widest text-white/40">
                    {item.type === 'file' ? 'File Upload' : 'Remote Link'}
                  </span>
                  <span className="text-[10px] px-2 py-0.5 rounded-full bg-white/10 text-white/60 font-bold uppercase tracking-widest">
                    {item.status}
                  </span>
                </div>
                <p className="text-sm font-medium text-white truncate max-w-xl">
                  {item.source}
                </p>
                <p className="text-xs text-white/40 mt-1">
                  {new Date(item.createdAt).toLocaleString()}
                </p>
              </div>
              <ArrowRight className="w-4 h-4 text-white/50 group-hover:translate-x-1 transition-transform" />
            </button>
          ))}
        </div>
      )}
    </div>
  );
};

export default DashboardHistory;

