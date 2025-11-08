import { useState, useEffect } from 'react';
import { Share2, Copy, Check, Lock, Unlock } from 'lucide-react';
import { supabase } from '../lib/supabase';

type Props = {
  resumeId: string;
  userName: string;
};

export default function ShareResume({ resumeId, userName }: Props) {
  const [isOpen, setIsOpen] = useState(false);
  const [isPublic, setIsPublic] = useState(false);
  const [shareToken, setShareToken] = useState<string | null>(null);
  const [copied, setCopied] = useState(false);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    loadShareSettings();
  }, [resumeId]);

  const loadShareSettings = async () => {
    const { data } = await supabase
      .from('resume_shares')
      .select('*')
      .eq('resume_id', resumeId)
      .maybeSingle();

    if (data) {
      setIsPublic(data.is_public);
      setShareToken(data.share_token);
    }
  };

  const togglePublicShare = async () => {
    setLoading(true);
    try {
      if (shareToken) {
        const { error } = await supabase
          .from('resume_shares')
          .update({ is_public: !isPublic })
          .eq('share_token', shareToken);

        if (!error) {
          setIsPublic(!isPublic);
        }
      } else {
        const newToken = Math.random().toString(36).substring(2, 15) + Math.random().toString(36).substring(2, 15);
        const { data, error } = await supabase
          .from('resume_shares')
          .insert({
            resume_id: resumeId,
            share_token: newToken,
            is_public: true,
          })
          .select()
          .single();

        if (!error && data) {
          setShareToken(data.share_token);
          setIsPublic(true);
        }
      }
    } finally {
      setLoading(false);
    }
  };

  const shareUrl = shareToken ? `${window.location.origin}/resume/${shareToken}` : '';

  const copyToClipboard = () => {
    if (shareUrl) {
      navigator.clipboard.writeText(shareUrl);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    }
  };

  return (
    <div className="relative">
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="flex items-center gap-2 px-4 py-2 bg-gray-100 text-gray-700 rounded-lg hover:bg-gray-200 transition"
      >
        <Share2 size={18} />
        Share
      </button>

      {isOpen && (
        <div className="absolute top-full right-0 mt-2 bg-white border border-gray-200 rounded-lg shadow-lg p-4 z-50 w-80">
          <h3 className="font-semibold text-gray-900 mb-4">Share Your Resume</h3>

          <div className="space-y-4">
            <div className="flex items-center gap-3 p-3 bg-gray-50 rounded-lg">
              <input
                type="checkbox"
                id="public-share"
                checked={isPublic}
                onChange={togglePublicShare}
                disabled={loading}
                className="w-4 h-4 cursor-pointer"
              />
              <label htmlFor="public-share" className="flex-1 cursor-pointer">
                <p className="font-medium text-gray-900">Make Public</p>
                <p className="text-xs text-gray-600">Anyone with the link can view your resume</p>
              </label>
              {isPublic ? (
                <Unlock className="text-green-600" size={18} />
              ) : (
                <Lock className="text-gray-400" size={18} />
              )}
            </div>

            {isPublic && shareToken && (
              <div className="space-y-2">
                <label className="block text-sm font-medium text-gray-700">Share Link</label>
                <div className="flex gap-2">
                  <input
                    type="text"
                    value={shareUrl}
                    readOnly
                    className="flex-1 px-3 py-2 text-sm bg-gray-50 border border-gray-300 rounded"
                  />
                  <button
                    onClick={copyToClipboard}
                    className="flex items-center gap-1 px-3 py-2 bg-blue-600 text-white rounded hover:bg-blue-700 transition"
                  >
                    {copied ? <Check size={16} /> : <Copy size={16} />}
                    {copied ? 'Copied!' : 'Copy'}
                  </button>
                </div>
                <p className="text-xs text-gray-600">
                  Share this link to let others view your resume
                </p>
              </div>
            )}

            <div className="p-3 bg-blue-50 rounded-lg">
              <p className="text-sm text-blue-800">
                {isPublic ? (
                  <>
                    Your resume is <strong>publicly visible</strong>. Anyone with the link can view it.
                  </>
                ) : (
                  <>Your resume is <strong>private</strong>. Only you can access it.</>
                )}
              </p>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
