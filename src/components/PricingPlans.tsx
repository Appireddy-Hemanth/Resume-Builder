import { useState } from 'react';
import { Check } from 'lucide-react';
import { useSubscription } from '../hooks/useSubscription';
import { useAuth } from '../hooks/useAuth';

type PlanFeature = {
  text: string;
  included: boolean;
};

type PricingPlan = {
  name: string;
  price: number;
  period: string;
  features: PlanFeature[];
  buttonText: string;
  popular?: boolean;
};

const plans: PricingPlan[] = [
  {
    name: 'Free',
    price: 0,
    period: 'forever',
    features: [
      { text: 'Basic Resume Templates', included: true },
      { text: 'Download as PDF', included: true },
      { text: 'Up to 2 Resumes', included: true },
      { text: 'Basic Analytics', included: true },
      { text: 'AI Resume Review', included: false },
      { text: 'Premium Templates', included: false },
      { text: 'Custom Themes', included: false },
      { text: 'Priority Support', included: false },
      { text: 'Team Collaboration', included: false },
      { text: 'Custom Color Themes', included: false },
      { text: 'Priority Support', included: false },
    ],
    buttonText: 'Get Started',
  },
  {
    name: 'Premium',
    price: 10,
    period: 'month',
    features: [
      { text: 'Basic Resume Templates', included: true },
      { text: 'Download as PDF', included: true },
      { text: 'Unlimited Resumes', included: true },
      { text: 'Advanced Analytics', included: true },
      { text: 'AI Resume Review', included: true },
      { text: 'Premium Templates', included: true },
      { text: 'Custom Color Themes', included: true },
      { text: 'Priority Support', included: true },
    ],
    buttonText: 'Upgrade Now',
    popular: true,
  },
  {
    name: 'Pro',
    price: 99,
    period: 'year',
    features: [
      { text: 'All Premium Features', included: true },
      { text: 'Download as PDF', included: true },
      { text: 'Unlimited Resumes', included: true },
      { text: 'Advanced Analytics', included: true },
      { text: 'AI Resume Review', included: true },
      { text: 'Premium Templates', included: true },
      { text: 'Custom Color Themes', included: true },
      { text: 'Priority Support', included: true },
    ],
    buttonText: 'Get Pro',
  },
];

export default function PricingPlans() {
  const { upgradeSubscription } = useSubscription();
  const { user } = useAuth();
  const [loading, setLoading] = useState(false);

  const handleUpgrade = async (plan: PricingPlan) => {
    try {
      setLoading(true);

      if (!user) {
        const signInFirst = window.confirm(
          'You need to be signed in to upgrade your subscription. Would you like to sign in now?'
        );
        if (signInFirst) {
          window.location.href = '/auth';
        }
        return;
      }

      const tier = plan.name.toLowerCase() as 'free' | 'premium' | 'pro';
      
      // Show detailed confirmation with feature list
      const featuresList = plan.features
        .filter(f => f.included)
        .map(f => `\n• ${f.text}`)
        .join('');

      const shouldProceed = window.confirm(
        `Upgrade to ${plan.name} Plan\n\n` +
        `Price: ${plan.price > 0 ? `$${plan.price}/${plan.period}` : 'Free'}\n\n` +
        `Features included:${featuresList}\n\n` +
        `In a real application, this would redirect to a secure payment processor. ` +
        `Would you like to proceed with the upgrade?`
      );
      
      if (!shouldProceed) {
        setLoading(false);
        return;
      }

      const { error } = await upgradeSubscription(tier);
      
      if (error) {
        alert(
          'Failed to upgrade your subscription. Please try again or contact support if the problem persists.\n\n' +
          `Error: ${error.message}`
        );
        console.error('Failed to upgrade:', error);
      } else {
        alert(
          `🎉 Successfully upgraded to ${plan.name}!\n\n` +
          'Your account has been upgraded and you now have access to all the features included in your new plan.\n\n' +
          'The page will refresh to apply the changes.'
        );
        console.log(`Successfully upgraded to ${plan.name}`);
        // Refresh to update UI with new subscription status
        window.location.reload();
      }
    } catch (err) {
      console.error('Unexpected error:', err);
      alert(
        'An unexpected error occurred while processing your upgrade.\n\n' +
        'Please try again or contact our support team if the problem persists.'
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="py-12 bg-gradient-to-br from-gray-50 to-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center">
          <h2 className="text-3xl font-extrabold text-gray-900 sm:text-4xl">
            Choose Your Plan
          </h2>
          <p className="mt-4 text-xl text-gray-600">
            Select the perfect plan for your resume building needs
          </p>
        </div>

        <div className="mt-12 space-y-4 sm:mt-16 sm:space-y-0 sm:grid sm:grid-cols-2 sm:gap-6 lg:max-w-4xl lg:mx-auto xl:max-w-none xl:grid-cols-3">
          {plans.map((plan) => (
            <div
              key={plan.name}
              className={`rounded-lg shadow-lg divide-y divide-gray-200 ${
                plan.popular
                  ? 'border-2 border-blue-500 relative'
                  : 'border border-gray-200'
              }`}
            >
              {plan.popular && (
                <div className="absolute top-0 right-0 -mr-1 -mt-1 w-36 h-36 overflow-hidden">
                  <div className="absolute transform rotate-45 bg-blue-500 text-white text-center text-sm font-semibold py-1 right-[-40px] top-[32px] w-[170px]">
                    Popular
                  </div>
                </div>
              )}

              <div className="p-6">
                <h3 className="text-2xl font-semibold text-gray-900">{plan.name}</h3>
                <p className="mt-8">
                  <span className="text-4xl font-extrabold text-gray-900">
                    ${plan.price}
                  </span>
                  <span className="text-base font-medium text-gray-500">
                    /{plan.period}
                  </span>
                </p>
                <button
                  onClick={() => handleUpgrade(plan)}
                  className={`btn ${
                    plan.popular ? 'btn-primary' : 'btn-outlined'
                  } mt-8 block w-full`}
                  disabled={loading}
                >
                  {loading ? 'Processing...' : plan.buttonText}
                </button>
              </div>

              <div className="pt-6 pb-8 px-6">
                <h4 className="text-sm font-medium text-gray-900 tracking-wide">
                  What's included
                </h4>
                <ul className="mt-6 space-y-4">
                  {plan.features.map((feature, index) => (
                    <li key={index} className="flex space-x-3">
                      <Check
                        className={`flex-shrink-0 h-5 w-5 ${
                          feature.included ? 'text-green-500' : 'text-gray-300'
                        }`}
                      />
                      <span
                        className={`text-sm ${
                          feature.included ? 'text-gray-900' : 'text-gray-300'
                        }`}
                      >
                        {feature.text}
                      </span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}