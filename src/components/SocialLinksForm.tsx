import { Link as LinkIcon, Github, Linkedin, Globe, Mail } from 'lucide-react';

type SocialLinks = {
  linkedin?: string;
  github?: string;
  portfolio?: string;
  website?: string;
  email?: string;
};

type Props = {
  data: SocialLinks;
  onChange: (data: SocialLinks) => void;
};

const socialPlatforms = [
  { key: 'linkedin', label: 'LinkedIn Profile', icon: Linkedin, placeholder: 'https://linkedin.com/in/yourprofile' },
  { key: 'github', label: 'GitHub Profile', icon: Github, placeholder: 'https://github.com/yourprofile' },
  { key: 'portfolio', label: 'Portfolio Website', icon: Globe, placeholder: 'https://yourportfolio.com' },
  { key: 'website', label: 'Personal Website', icon: Globe, placeholder: 'https://yourwebsite.com' },
  { key: 'email', label: 'Email Address', icon: Mail, placeholder: 'your.email@example.com' },
];

export default function SocialLinksForm({ data, onChange }: Props) {
  const updateLink = (key: keyof SocialLinks, value: string) => {
    onChange({ ...data, [key]: value });
  };

  return (
    <div className="space-y-4">
      <div className="flex items-center gap-2">
        <LinkIcon className="text-green-600" size={24} />
        <h2 className="text-xl font-semibold text-gray-800">Social & Portfolio Links</h2>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {socialPlatforms.map(({ key, label, icon: Icon, placeholder }) => (
          <div key={key}>
            <label className="flex items-center gap-2 text-sm font-medium text-gray-700 mb-2">
              <Icon size={16} className="text-green-600" />
              {label}
            </label>
            <input
              type={key === 'email' ? 'email' : 'url'}
              placeholder={placeholder}
              value={data[key as keyof SocialLinks] || ''}
              onChange={(e) => updateLink(key as keyof SocialLinks, e.target.value)}
              className="w-full px-3 py-2 border border-green-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent"
            />
          </div>
        ))}
      </div>

      <div className="p-3 bg-green-50 border border-green-200 rounded-lg">
        <p className="text-sm text-green-800">
          <span className="font-semibold">Tip:</span> Adding social links and portfolio helps recruiters learn more about you. Include links to projects, GitHub, and your portfolio website.
        </p>
      </div>
    </div>
  );
}
