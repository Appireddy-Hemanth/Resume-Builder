import { Mail, Phone, MapPin, ExternalLink } from 'lucide-react';
import { Resume } from '../../lib/supabase';

type Props = {
  data: Resume;
  colors?: { primary: string; secondary: string; accent: string };
};

export default function ProfessionalTemplate({ data, colors = { primary: '#1e40af', secondary: '#64748b', accent: '#0ea5e9' } }: Props) {
  const { personal_info, education, experience, projects, skills, achievements } = data;

  return (
    <div className="bg-white p-8 max-w-[210mm] mx-auto shadow-lg" id="resume-preview">
      <div className="text-white -mx-8 -mt-8 px-8 py-6 mb-6" style={{ backgroundColor: colors.primary }}>
        <h1 className="text-3xl font-bold mb-2">{personal_info.name || 'Your Name'}</h1>
        <div className="flex flex-wrap gap-4 text-sm">
          {personal_info.email && (
            <div className="flex items-center gap-1">
              <Mail size={14} />
              {personal_info.email}
            </div>
          )}
          {personal_info.phone && (
            <div className="flex items-center gap-1">
              <Phone size={14} />
              {personal_info.phone}
            </div>
          )}
          {personal_info.location && (
            <div className="flex items-center gap-1">
              <MapPin size={14} />
              {personal_info.location}
            </div>
          )}
        </div>
      </div>

      {personal_info.summary && (
        <div className="mb-6">
          <h2 className="text-lg font-bold mb-2 pb-1 border-b-2" style={{ color: colors.primary, borderColor: colors.accent }}>SUMMARY</h2>
          <p className="text-gray-700 leading-relaxed">{personal_info.summary}</p>
        </div>
      )}

      {experience.length > 0 && (
        <div className="mb-6">
          <h2 className="text-lg font-bold mb-2 pb-1 border-b-2" style={{ color: colors.primary, borderColor: colors.accent }}>PROFESSIONAL EXPERIENCE</h2>
          <div className="space-y-4">
            {experience.map((exp) => (
              <div key={exp.id}>
                <div className="flex justify-between items-start">
                  <div>
                    <h3 className="font-bold text-gray-900 text-base">{exp.position}</h3>
                    <p className="text-gray-700 italic">{exp.company}</p>
                  </div>
                  <span className="text-sm text-gray-600 whitespace-nowrap">
                    {exp.startDate} - {exp.current ? 'Present' : exp.endDate}
                  </span>
                </div>
                {exp.description && (
                  <p className="text-gray-700 text-sm mt-1 leading-relaxed">{exp.description}</p>
                )}
              </div>
            ))}
          </div>
        </div>
      )}

      {education.length > 0 && (
        <div className="mb-6">
          <h2 className="text-lg font-bold mb-2 pb-1 border-b-2" style={{ color: colors.primary, borderColor: colors.accent }}>EDUCATION</h2>
          <div className="space-y-4">
            {education.map((edu) => (
              <div key={edu.id}>
                <div className="flex justify-between items-start">
                  <div>
                    <h3 className="font-bold text-gray-900 text-base">{edu.institution}</h3>
                    <p className="text-gray-700">
                      {edu.degree} {edu.field && `in ${edu.field}`}
                    </p>
                  </div>
                  <span className="text-sm text-gray-600 whitespace-nowrap">
                    {edu.startDate} - {edu.current ? 'Present' : edu.endDate}
                  </span>
                </div>
                {edu.description && (
                  <p className="text-gray-700 text-sm mt-1 leading-relaxed">{edu.description}</p>
                )}
              </div>
            ))}
          </div>
        </div>
      )}

      {projects.length > 0 && (
        <div className="mb-6">
          <h2 className="text-lg font-bold mb-2 pb-1 border-b-2" style={{ color: colors.primary, borderColor: colors.accent }}>PROJECTS</h2>
          <div className="space-y-4">
            {projects.map((proj) => (
              <div key={proj.id}>
                <div className="flex items-start justify-between">
                  <h3 className="font-bold text-gray-900 text-base">{proj.name}</h3>
                  {proj.link && (
                    <a href={proj.link} className="text-sm flex items-center gap-1" style={{ color: colors.primary }}>
                      <ExternalLink size={12} />
                      View
                    </a>
                  )}
                </div>
                {proj.description && (
                  <p className="text-gray-700 text-sm mt-1 leading-relaxed">{proj.description}</p>
                )}
                {proj.technologies && (
                  <p className="text-sm text-gray-600 mt-1">
                    <span className="font-semibold">Tech Stack:</span> {proj.technologies}
                  </p>
                )}
              </div>
            ))}
          </div>
        </div>
      )}

      {skills.length > 0 && (
        <div className="mb-6">
          <h2 className="text-lg font-bold mb-2 pb-1 border-b-2" style={{ color: colors.primary, borderColor: colors.accent }}>SKILLS</h2>
          <p className="text-gray-700">{skills.join(' • ')}</p>
        </div>
      )}

      {achievements.length > 0 && (
        <div>
          <h2 className="text-lg font-bold mb-2 pb-1 border-b-2" style={{ color: colors.primary, borderColor: colors.accent }}>ACHIEVEMENTS & AWARDS</h2>
          <ul className="list-disc list-inside space-y-1">
            {achievements.map((achievement, idx) => (
              <li key={idx} className="text-gray-700 text-sm leading-relaxed">
                {achievement}
              </li>
            ))}
          </ul>
        </div>
      )}
    </div>
  );
}
