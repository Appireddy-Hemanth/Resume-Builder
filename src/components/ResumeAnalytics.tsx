import { BarChart3, Eye, TrendingUp, Calendar } from 'lucide-react';
import { useState, useEffect } from 'react';
import { supabase } from '../lib/supabase';

type Props = {
  resumeId: string;
};

export default function ResumeAnalytics({ resumeId }: Props) {
  const [viewCount, setViewCount] = useState(0);
  const [lastViewed, setLastViewed] = useState<string | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadAnalytics();
  }, [resumeId]);

  const loadAnalytics = async () => {
    setLoading(true);
    const { data } = await supabase
      .from('resumes')
      .select('view_count, last_viewed_at')
      .eq('id', resumeId)
      .maybeSingle();

    if (data) {
      setViewCount(data.view_count || 0);
      setLastViewed(data.last_viewed_at);
    }
    setLoading(false);
  };

  const formatDate = (dateString: string | null) => {
    if (!dateString) return 'Never';
    const date = new Date(dateString);
    return date.toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'short',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit',
    });
  };

  return (
    <div className="bg-gradient-to-br from-blue-50 to-indigo-50 rounded-lg border border-blue-200 p-4">
      <div className="flex items-center gap-2 mb-4">
        <BarChart3 className="text-indigo-600" size={20} />
        <h3 className="font-semibold text-gray-900">Analytics</h3>
      </div>

      {loading ? (
        <div className="text-center py-4">
          <p className="text-sm text-gray-600">Loading...</p>
        </div>
      ) : (
        <div className="grid grid-cols-2 gap-3">
          <div className="bg-white rounded-lg p-3 border border-blue-100">
            <div className="flex items-center gap-2 mb-1">
              <Eye className="text-blue-600" size={16} />
              <p className="text-xs font-medium text-gray-600">Total Views</p>
            </div>
            <p className="text-2xl font-bold text-gray-900">{viewCount}</p>
          </div>

          <div className="bg-white rounded-lg p-3 border border-indigo-100">
            <div className="flex items-center gap-2 mb-1">
              <Calendar className="text-indigo-600" size={16} />
              <p className="text-xs font-medium text-gray-600">Last Viewed</p>
            </div>
            <p className="text-xs text-gray-700 font-semibold">{formatDate(lastViewed)}</p>
          </div>
        </div>
      )}

      <div className="mt-3 p-2 bg-blue-100 rounded text-xs text-blue-800">
        <p>
          <span className="font-semibold">Pro Tip:</span> Share your resume publicly to track views and engagement!
        </p>
      </div>
    </div>
  );
}
