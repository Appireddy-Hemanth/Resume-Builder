import { createContext, useEffect, useState } from 'react';
import { supabase } from '../lib/supabase';

export type SubscriptionTier = 'free' | 'premium' | 'pro';

type SubscriptionStatus = {
  tier: SubscriptionTier;
  validUntil: Date | null;
  features: string[];
};

type SubscriptionContextType = {
  status: SubscriptionStatus;
  isPremium: boolean;
  isPro: boolean;
  loading: boolean;
  checkFeatureAccess: (feature: string) => boolean;
  upgradeSubscription: (tier: SubscriptionTier) => Promise<{ error: Error | null }>;
};

const defaultStatus: SubscriptionStatus = {
  tier: 'free',
  validUntil: null,
  features: ['basic-templates', 'pdf-export', 'basic-analytics'],
};

const premiumFeatures = [
  ...defaultStatus.features,
  'unlimited-resumes',
  'ai-review',
  'premium-templates',
  'custom-themes',
  'priority-support',
];

const proFeatures = [...premiumFeatures, 'yearly-discount'];

export const SubscriptionContext = createContext<SubscriptionContextType | undefined>(undefined);

export function SubscriptionProvider({ children }: { children: React.ReactNode }) {
  const [status, setStatus] = useState<SubscriptionStatus>(defaultStatus);
  const [loading, setLoading] = useState(true);

  const loadSubscriptionStatus = async () => {
    setLoading(true);
    try {
      // Get the authenticated user
      const { data: { user } } = await supabase.auth.getUser();
      if (!user) {
        setStatus(defaultStatus);
        return;
      }

      // Fetch subscription linked to this user
      const { data: subscription, error } = await supabase
        .from('subscriptions')
        .select('*')
        .eq('user_id', user.id)
        .maybeSingle();

      if (error) throw error;

      if (subscription) {
        setStatus({
          tier: subscription.tier,
          validUntil: subscription.valid_until ? new Date(subscription.valid_until) : null,
          features:
            subscription.tier === 'pro'
              ? proFeatures
              : subscription.tier === 'premium'
              ? premiumFeatures
              : defaultStatus.features,
        });
      } else {
        setStatus(defaultStatus);
      }
    } catch (err) {
      console.error('Error loading subscription:', err);
      setStatus(defaultStatus);
    } finally {
      setLoading(false);
    }
  };

  const checkFeatureAccess = (feature: string) => status.features.includes(feature);

  const upgradeSubscription = async (tier: SubscriptionTier) => {
    try {
      const { data: { user } } = await supabase.auth.getUser();
      if (!user) throw new Error('User not authenticated');

      const validUntil = new Date();
      if (tier === 'pro') validUntil.setMonth(validUntil.getMonth() + 12);
      else if (tier === 'premium') validUntil.setMonth(validUntil.getMonth() + 1);

      const { error } = await supabase
        .from('subscriptions')
        .upsert(
          { user_id: user.id, tier, valid_until: validUntil.toISOString() },
          { onConflict: 'user_id' } // ensures only one row per user
        );

      if (error) throw error;

      setStatus({
        tier,
        validUntil,
        features:
          tier === 'pro'
            ? proFeatures
            : tier === 'premium'
            ? premiumFeatures
            : defaultStatus.features,
      });

      return { error: null };
    } catch (err) {
      console.error('Error upgrading subscription:', err);
      return { error: err as Error };
    }
  };

  useEffect(() => {
    loadSubscriptionStatus();
  }, []);

  return (
    <SubscriptionContext.Provider
      value={{
        status,
        isPremium: status.tier === 'premium' || status.tier === 'pro',
        isPro: status.tier === 'pro',
        loading,
        checkFeatureAccess,
        upgradeSubscription,
      }}
    >
      {children}
    </SubscriptionContext.Provider>
  );
}
