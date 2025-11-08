import { useState, useEffect, useCallback } from 'react';
import { Save, FileText, Eye, EyeOff, Maximize } from 'lucide-react';
import { supabase, Resume, PersonalInfo, Education, Experience, Project, Language, Certification, VolunteerWork, SocialLinks } from '../lib/supabase';
import { useAuth } from '../hooks/useAuth';
import PersonalInfoForm from './PersonalInfoForm';
import EducationForm from './EducationForm';
import ExperienceForm from './ExperienceForm';
import ProjectsForm from './ProjectsForm';
import SkillsForm from './SkillsForm';
import AchievementsForm from './AchievementsForm';

import CollegeProjectsForm from './CollegeProjectsForm';
import CertificationsForm from './CertificationsForm';
import LanguagesForm from './LanguagesForm';
import VolunteerForm from './VolunteerForm';
import SocialLinksForm from './SocialLinksForm';
import ResumeAnalytics from './ResumeAnalytics';
import ModernTemplate from './templates/ModernTemplate';
import ProfessionalTemplate from './templates/ProfessionalTemplate';
import MinimalTemplate from './templates/MinimalTemplate';
import ResumesManager from './ResumesManager';
import ColorCustomizer from './ColorCustomizer';
import ExportOptions from './ExportOptions';
import ShareResume from './ShareResume';
import AIAssistant from './AIAssistant';
import FullscreenPreview from './FullscreenPreview';

type CollegeProject = {
  id: string;
  title: string;
  description: string;
  duration: string;
  teamSize: number;
  technologies: string;
  role: 'lead' | 'contributor' | 'solo';
  outcomes: string[];
  githubLink: string;
  demoLink: string;
  isFeatured: boolean;
};

const convertToCollegeProjects = (projects: Project[]): CollegeProject[] => {
  return projects.map(p => ({
    id: p.id,
    title: p.name,
    description: p.description,
    duration: '',
    teamSize: 1,
    technologies: p.technologies,
    role: 'contributor',
    outcomes: [],
    githubLink: p.link,
    demoLink: '',
    isFeatured: false,
  }));
};

const convertFromCollegeProjects = (projects: CollegeProject[]): Project[] => {
  return projects.map(p => ({
    id: p.id,
    name: p.title,
    description: p.description,
    technologies: p.technologies,
    link: p.githubLink || p.demoLink,
  }));
};

const templates = [
  { id: 'modern', name: 'Modern', component: ModernTemplate },
  { id: 'professional', name: 'Professional', component: ProfessionalTemplate },
  { id: 'minimal', name: 'Minimal', component: MinimalTemplate },
];

export default function ResumeBuilder() {
  const { user } = useAuth();
  const [saving, setSaving] = useState(false);
  const [showPreview, setShowPreview] = useState(false);
  const [showFullscreen, setShowFullscreen] = useState(false);
  const [currentResumeId, setCurrentResumeId] = useState<string | null>(null);
  const [colors, setColors] = useState({ primary: '#1e40af', secondary: '#64748b', accent: '#0ea5e9' });

  const initialResumeState: Omit<Resume, 'id' | 'user_id' | 'created_at' | 'updated_at'> = {
    title: 'My Resume',
    template: 'modern',
    personal_info: { name: '', email: '', phone: '', location: '', summary: '' },
    education: [],
    experience: [],
    projects: [],
    languages: [],
    certifications: [],
    volunteer_work: [],
    social_links: {
      linkedin: '',
      github: '',
      portfolio: '',
      website: '',
      email: ''
    },
    skills: [],
    achievements: []
  };

  const [resumeData, setResumeData] = useState(initialResumeState);

    const loadResumes = useCallback(async () => {
    if (!user) return;

    const { data, error } = await supabase
      .from('resumes')
      .select('*')
      .order('updated_at', { ascending: false })
      .limit(1)
      .maybeSingle();

    if (!error && data) {
      setCurrentResumeId(data.id);
      setResumeData({
        title: data.title,
        template: data.template,
        personal_info: data.personal_info as PersonalInfo,
        education: data.education as Education[],
        experience: data.experience as Experience[],
        projects: data.projects as Project[],
        languages: data.languages || [],
        certifications: data.certifications || [],
        volunteer_work: data.volunteer_work || [],
        social_links: data.social_links || {},
        skills: data.skills as string[],
        achievements: data.achievements as string[]
      });
    }
  }, [user]);

  useEffect(() => {
    if (user) {
      loadResumes();
    }
  }, [user, loadResumes]);

  const saveResume = async () => {
    if (!user) return;

    setSaving(true);
    try {
      if (currentResumeId) {
        const { error } = await supabase
          .from('resumes')
          .update({
            title: resumeData.title,
            template: resumeData.template,
            personal_info: resumeData.personal_info,
            education: resumeData.education,
            experience: resumeData.experience,
            projects: resumeData.projects,
            skills: resumeData.skills,
            achievements: resumeData.achievements,
          })
          .eq('id', currentResumeId);

        if (error) throw error;
      } else {
        const { data, error } = await supabase
          .from('resumes')
          .insert({
            user_id: user.id,
            title: resumeData.title,
            template: resumeData.template,
            personal_info: resumeData.personal_info,
            education: resumeData.education,
            experience: resumeData.experience,
            projects: resumeData.projects,
            skills: resumeData.skills,
            achievements: resumeData.achievements,
          })
          .select()
          .single();

        if (error) throw error;
        if (data) setCurrentResumeId(data.id);
      }
    } catch (error) {
      console.error('Error saving resume:', error);
      alert('Failed to save resume. Please try again.');
    } finally {
      setSaving(false);
    }
  };

  const TemplateComponent = templates.find((t) => t.id === resumeData.template)?.component || ModernTemplate;

  const mockResume: Resume = {
    id: currentResumeId || '',
    user_id: user?.id || '',
    ...resumeData,
    created_at: new Date().toISOString(),
    updated_at: new Date().toISOString(),
  };

  const handleSelectResume = (resume: Resume) => {
    setCurrentResumeId(resume.id);
    setResumeData({
      title: resume.title,
      template: resume.template,
      personal_info: resume.personal_info as PersonalInfo,
      education: resume.education as Education[],
      experience: resume.experience as Experience[],
      projects: resume.projects as Project[],
      languages: resume.languages || [],
      certifications: resume.certifications || [],
      volunteer_work: resume.volunteer_work || [],
      social_links: resume.social_links || [],
      skills: resume.skills as string[],
      achievements: resume.achievements as string[],
    });
  };

  return (
    <div className="min-h-screen bg-gray-50">
      {showFullscreen && currentResumeId && (
        <FullscreenPreview
          resume={mockResume}
          colors={colors}
          onClose={() => setShowFullscreen(false)}
        />
      )}

      <div className="max-w-7xl mx-auto px-4 py-8">
        <div className="flex flex-col lg:flex-row gap-8">
          <div className={`${showPreview ? 'hidden lg:block' : 'block'} lg:w-1/2 space-y-6`}>
            <div className="bg-white rounded-lg shadow-md p-6">
              <div className="flex items-center justify-between mb-4">
                <div className="flex items-center gap-2">
                  <FileText className="text-blue-600" size={24} />
                  <h1 className="text-2xl font-bold text-gray-900">Resume Builder</h1>
                </div>
                <div className="flex gap-2 flex-wrap">
                  <button
                    onClick={() => setShowPreview(!showPreview)}
                    className="lg:hidden p-2 text-gray-600 hover:bg-gray-100 rounded-lg transition"
                  >
                    {showPreview ? <EyeOff size={20} /> : <Eye size={20} />}
                  </button>
                  <button
                    onClick={saveResume}
                    disabled={saving}
                    className="flex items-center gap-2 px-4 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 transition disabled:opacity-50"
                  >
                    <Save size={18} />
                    {saving ? 'Saving...' : 'Save'}
                  </button>
                  <ExportOptions data={mockResume} />
                  {currentResumeId && <ShareResume resumeId={currentResumeId} userName={resumeData.personal_info.name} />}
                  <ColorCustomizer colors={colors} onChange={setColors} />
                  <AIAssistant onApply={() => {}} />
                </div>
              </div>

              <input
                type="text"
                value={resumeData.title}
                onChange={(e) => setResumeData({ ...resumeData, title: e.target.value })}
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent mb-4"
                placeholder="Resume Title"
              />

              <div className="mb-4">
                <label className="block text-sm font-semibold text-gray-700 mb-2">Template</label>
                <div className="grid grid-cols-3 gap-2">
                  {templates.map((template) => (
                    <button
                      key={template.id}
                      onClick={() => setResumeData({ ...resumeData, template: template.id })}
                      className={`px-4 py-2 rounded-lg border-2 transition ${
                        resumeData.template === template.id
                          ? 'border-blue-600 bg-blue-50 text-blue-700'
                          : 'border-gray-300 hover:border-gray-400'
                      }`}
                    >
                      {template.name}
                    </button>
                  ))}
                </div>
              </div>
            </div>

            <div className="bg-white rounded-lg shadow-md p-6">
              <PersonalInfoForm
                data={resumeData.personal_info}
                onChange={(personal_info) => setResumeData({ ...resumeData, personal_info })}
              />
            </div>

            <div className="bg-white rounded-lg shadow-md p-6">
              <ExperienceForm
                data={resumeData.experience}
                onChange={(experience) => setResumeData({ ...resumeData, experience })}
              />
            </div>

            <div className="bg-white rounded-lg shadow-md p-6">
              <EducationForm
                data={resumeData.education}
                onChange={(education) => setResumeData({ ...resumeData, education })}
              />
            </div>

            <div className="bg-white rounded-lg shadow-md p-6">
              <ProjectsForm
                data={resumeData.projects}
                onChange={(projects) => setResumeData({ ...resumeData, projects })}
              />
            </div>

            <div className="bg-white rounded-lg shadow-md p-6">
              <SkillsForm
                data={resumeData.skills}
                onChange={(skills) => setResumeData({ ...resumeData, skills })}
              />
            </div>

            <div className="bg-white rounded-lg shadow-md p-6">
              <AchievementsForm
                data={resumeData.achievements}
                onChange={(achievements) => setResumeData({ ...resumeData, achievements })}
              />
            </div>

            <div className="bg-white rounded-lg shadow-md p-6">
                <CollegeProjectsForm
                  data={convertToCollegeProjects(resumeData.projects)}
                  onChange={(collegeProjects) => setResumeData({ ...resumeData, projects: convertFromCollegeProjects(collegeProjects) })}
                />
            </div>
            
            <div className="bg-white rounded-lg shadow-md p-6">
              <CertificationsForm
                data={resumeData.certifications}
                onChange={(certifications: Certification[]) => setResumeData({ ...resumeData, certifications })}
              />
            </div>

            <div className="bg-white rounded-lg shadow-md p-6">
              <LanguagesForm
                data={resumeData.languages}
                onChange={(languages: Language[]) => setResumeData({ ...resumeData, languages })}
              />
            </div>

            <div className="bg-white rounded-lg shadow-md p-6">
              <VolunteerForm
                data={resumeData.volunteer_work}
                onChange={(volunteer_work: VolunteerWork[]) => setResumeData({ ...resumeData, volunteer_work })}
              />
            </div>

            <div className="bg-white rounded-lg shadow-md p-6">
              <SocialLinksForm
                data={resumeData.social_links}
                onChange={(social_links: SocialLinks) => setResumeData({ ...resumeData, social_links })}
              />
            </div>

            <div className="bg-white rounded-lg shadow-md p-6">
              <ResumesManager onSelectResume={handleSelectResume} currentResumeId={currentResumeId} />
            </div>

            {currentResumeId && (
              <div className="bg-white rounded-lg shadow-md p-6">
                <ResumeAnalytics resumeId={currentResumeId} />
              </div>
            )}
          </div>

          <div className={`${showPreview ? 'block' : 'hidden lg:block'} lg:w-1/2 lg:sticky lg:top-8 lg:h-fit`}>
            <div className="bg-gray-100 rounded-lg p-4 space-y-2">
              <div className="flex items-center justify-between">
                <h2 className="text-lg font-semibold text-gray-900">Live Preview</h2>
                <div className="flex gap-2">
                  <button
                    onClick={() => setShowFullscreen(true)}
                    className="p-2 text-gray-600 hover:bg-white hover:text-gray-900 rounded-lg transition"
                    title="Fullscreen"
                  >
                    <Maximize size={18} />
                  </button>
                  <button
                    onClick={() => setShowPreview(false)}
                    className="lg:hidden p-2 text-gray-600 hover:bg-white hover:text-gray-900 rounded-lg transition"
                  >
                    <EyeOff size={20} />
                  </button>
                </div>
              </div>
              <div className="bg-white rounded-lg overflow-auto max-h-[calc(100vh-12rem)]">
                <TemplateComponent data={mockResume} colors={colors} />
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
