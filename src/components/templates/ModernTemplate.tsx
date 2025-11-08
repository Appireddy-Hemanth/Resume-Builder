import { Mail, Phone, MapPin, ExternalLink } from 'lucide-react';
import { Resume } from '../../lib/supabase';

type Props = {
  data: Resume;
  colors?: { primary: string; secondary: string; accent: string };
};

export default function ModernTemplate({ data, colors = { primary: '#1e40af', secondary: '#64748b', accent: '#0ea5e9' } }: Props) {
  const { personal_info, education, experience, projects, skills, achievements } = data;

  return (
    <div className="bg-white p-8 max-w-[210mm] mx-auto shadow-lg" id="resume-preview">
      <div className="border-b-4 pb-6 mb-6" style={{ borderColor: colors.primary }}>
        <h1 className="text-4xl font-bold text-gray-900 mb-2">{personal_info.name || 'Your Name'}</h1>
        <div className="flex flex-wrap gap-4 text-sm text-gray-600">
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
          <h2 className="text-xl font-bold mb-3 uppercase tracking-wide" style={{ color: colors.primary }}>Professional Summary</h2>
          <p className="text-gray-700 leading-relaxed">{personal_info.summary}</p>
        </div>
      )}

      {experience.length > 0 && (
        <div className="mb-6">
          <h2 className="text-xl font-bold mb-3 uppercase tracking-wide" style={{ color: colors.primary }}>Experience</h2>
          <div className="space-y-4">
            {experience.map((exp) => (
              <div key={exp.id}>
                <div className="flex justify-between items-start mb-1">
                  <div>
                    <h3 className="font-bold text-gray-900">{exp.position}</h3>
                    <p className="text-gray-700">{exp.company}</p>
                  </div>
                  <span className="text-sm text-gray-600">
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
          <h2 className="text-xl font-bold mb-3 uppercase tracking-wide" style={{ color: colors.primary }}>Education</h2>
          <div className="space-y-4">
            {education.map((edu) => (
              <div key={edu.id}>
                <div className="flex justify-between items-start mb-1">
                  <div>
                    <h3 className="font-bold text-gray-900">{edu.institution}</h3>
                    <p className="text-gray-700">
                      {edu.degree} {edu.field && `in ${edu.field}`}
                    </p>
                  </div>
                  <span className="text-sm text-gray-600">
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
          <h2 className="text-xl font-bold mb-3 uppercase tracking-wide" style={{ color: colors.primary }}>Projects</h2>
          <div className="space-y-4">
            {projects.map((proj) => (
              <div key={proj.id}>
                <div className="flex items-start justify-between mb-1">
                  <h3 className="font-bold text-gray-900">{proj.name}</h3>
                  {proj.link && (
                    <a href={proj.link} className="text-blue-600 text-sm flex items-center gap-1">
                      <ExternalLink size={12} />
                      Link
                    </a>
                  )}
                </div>
                {proj.description && <p className="text-gray-700 text-sm leading-relaxed mb-1">{proj.description}</p>}
                {proj.technologies && (
                  <p className="text-sm text-gray-600">
                    <span className="font-semibold">Technologies:</span> {proj.technologies}
                  </p>
                )}
              </div>
            ))}
          </div>
        </div>
      )}

      {skills.length > 0 && (
        <div className="mb-6">
          <h2 className="text-xl font-bold text-gray-900 mb-3 uppercase tracking-wide">Skills</h2>
          <div className="flex flex-wrap gap-2">
            {skills.map((skill, idx) => (
              <span key={idx} className="px-3 py-1 text-gray-800 text-sm rounded" style={{ backgroundColor: colors.accent + '20', color: colors.primary }}>
                {skill}
              </span>
            ))}
          </div>
        </div>
      )}

      {achievements.length > 0 && (
        <div>
          <h2 className="text-xl font-bold mb-3 uppercase tracking-wide" style={{ color: colors.primary }}>Achievements & Awards</h2>
          <ul className="list-disc list-inside space-y-1 text-gray-700">
            {achievements.map((achievement, idx) => (
              <li key={idx} className="text-sm leading-relaxed">
                {achievement}
              </li>
            ))}
          </ul>
        </div>
      )}
    </div>
  );
}
