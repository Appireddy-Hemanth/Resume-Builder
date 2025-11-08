import { Mail, Phone, MapPin, ExternalLink } from 'lucide-react';
import { Resume } from '../../lib/supabase';

type Props = {
  data: Resume;
  colors?: { primary: string; secondary: string; accent: string };
};

export default function MinimalTemplate({ data, colors = { primary: '#1e40af', secondary: '#64748b', accent: '#0ea5e9' } }: Props) {
  const { personal_info, education, experience, projects, skills, achievements } = data;

  return (
    <div className="bg-white p-8 max-w-[210mm] mx-auto shadow-lg" id="resume-preview">
      <div className="text-center mb-6 pb-4" style={{ borderBottom: `1px solid ${colors.primary}` }}>
        <h1 className="text-3xl font-light text-gray-900 mb-2">{personal_info.name || 'Your Name'}</h1>
        <div className="flex justify-center flex-wrap gap-3 text-sm text-gray-600">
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
          <p className="text-gray-700 leading-relaxed text-center italic">{personal_info.summary}</p>
        </div>
      )}

      {experience.length > 0 && (
        <div className="mb-6">
          <h2 className="text-sm font-semibold text-gray-900 mb-3 tracking-widest uppercase">Experience</h2>
          <div className="space-y-4">
            {experience.map((exp) => (
              <div key={exp.id} className="pl-4 border-l-2" style={{ borderColor: colors.accent }}>
                <div className="flex justify-between items-start mb-1">
                  <div>
                    <h3 className="font-semibold text-gray-900">{exp.position}</h3>
                    <p className="text-gray-600 text-sm">{exp.company}</p>
                  </div>
                  <span className="text-xs text-gray-500">
                    {exp.startDate} - {exp.current ? 'Present' : exp.endDate}
                  </span>
                </div>
                {exp.description && <p className="text-gray-700 text-sm leading-relaxed">{exp.description}</p>}
              </div>
            ))}
          </div>
        </div>
      )}

      {education.length > 0 && (
        <div className="mb-6">
          <h2 className="text-sm font-semibold text-gray-900 mb-3 tracking-widest uppercase">Education</h2>
          <div className="space-y-4">
            {education.map((edu) => (
              <div key={edu.id} className="pl-4 border-l-2" style={{ borderColor: colors.accent }}>
                <div className="flex justify-between items-start mb-1">
                  <div>
                    <h3 className="font-semibold text-gray-900">{edu.institution}</h3>
                    <p className="text-gray-600 text-sm">
                      {edu.degree} {edu.field && `in ${edu.field}`}
                    </p>
                  </div>
                  <span className="text-xs text-gray-500">
                    {edu.startDate} - {edu.current ? 'Present' : edu.endDate}
                  </span>
                </div>
                {edu.description && <p className="text-gray-700 text-sm leading-relaxed">{edu.description}</p>}
              </div>
            ))}
          </div>
        </div>
      )}

      {projects.length > 0 && (
        <div className="mb-6">
          <h2 className="text-sm font-semibold text-gray-900 mb-3 tracking-widest uppercase">Projects</h2>
          <div className="space-y-4">
            {projects.map((proj) => (
              <div key={proj.id} className="pl-4 border-l-2" style={{ borderColor: colors.accent }}>
                <div className="flex items-start justify-between mb-1">
                  <h3 className="font-semibold text-gray-900">{proj.name}</h3>
                  {proj.link && (
                    <a href={proj.link} className="text-xs flex items-center gap-1" style={{ color: colors.primary }}>
                      <ExternalLink size={10} />
                    </a>
                  )}
                </div>
                {proj.description && <p className="text-gray-700 text-sm leading-relaxed mb-1">{proj.description}</p>}
                {proj.technologies && (
                  <p className="text-xs text-gray-600">
                    <span className="font-semibold">Tech:</span> {proj.technologies}
                  </p>
                )}
              </div>
            ))}
          </div>
        </div>
      )}

      {skills.length > 0 && (
        <div className="mb-6">
          <h2 className="text-sm font-semibold text-gray-900 mb-3 tracking-widest uppercase">Skills</h2>
          <p className="text-gray-700 text-sm leading-relaxed">{skills.join(', ')}</p>
        </div>
      )}

      {achievements.length > 0 && (
        <div>
          <h2 className="text-sm font-semibold text-gray-900 mb-3 tracking-widest uppercase">Achievements</h2>
          <ul className="space-y-1">
            {achievements.map((achievement, idx) => (
              <li key={idx} className="text-gray-700 text-sm leading-relaxed pl-4 border-l-2" style={{ borderColor: colors.accent }}>
                {achievement}
              </li>
            ))}
          </ul>
        </div>
      )}
    </div>
  );
}
