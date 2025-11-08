import { Download, FileText } from 'lucide-react';
import { generatePDF } from '../utils/pdfGenerator';
import { Resume } from '../lib/supabase';

type Props = {
  data: Resume;
};

export default function ExportOptions({ data }: Props) {
  const downloadPDF = async () => {
    try {
      const filename = `${data.personal_info.name || 'resume'}.pdf`.replace(/\s+/g, '_');
      await generatePDF(filename);
    } catch (error) {
      alert('Failed to generate PDF');
    }
  };

  const downloadTXT = () => {
    const txt = formatAsText(data);
    const element = document.createElement('a');
    element.setAttribute('href', 'data:text/plain;charset=utf-8,' + encodeURIComponent(txt));
    element.setAttribute('download', `${data.personal_info.name || 'resume'}.txt`);
    element.style.display = 'none';
    document.body.appendChild(element);
    element.click();
    document.body.removeChild(element);
  };

  const formatAsText = (resume: Resume): string => {
    const { personal_info, experience, education, projects, skills, achievements } = resume;
    let text = '';

    text += personal_info.name.toUpperCase() + '\n';
    text += '='.repeat(50) + '\n\n';

    if (personal_info.email || personal_info.phone || personal_info.location) {
      text += [personal_info.email, personal_info.phone, personal_info.location].filter(Boolean).join(' | ') + '\n\n';
    }

    if (personal_info.summary) {
      text += 'PROFESSIONAL SUMMARY\n';
      text += '-'.repeat(30) + '\n';
      text += personal_info.summary + '\n\n';
    }

    if (experience.length > 0) {
      text += 'EXPERIENCE\n';
      text += '-'.repeat(30) + '\n';
      experience.forEach((exp) => {
        text += exp.position + ' at ' + exp.company + '\n';
        text += exp.startDate + ' - ' + (exp.current ? 'Present' : exp.endDate) + '\n';
        text += exp.description + '\n\n';
      });
    }

    if (education.length > 0) {
      text += 'EDUCATION\n';
      text += '-'.repeat(30) + '\n';
      education.forEach((edu) => {
        text += edu.institution + '\n';
        text += edu.degree + ' in ' + edu.field + '\n';
        text += edu.startDate + ' - ' + (edu.current ? 'Present' : edu.endDate) + '\n';
        if (edu.description) text += edu.description + '\n';
        text += '\n';
      });
    }

    if (projects.length > 0) {
      text += 'PROJECTS\n';
      text += '-'.repeat(30) + '\n';
      projects.forEach((proj) => {
        text += proj.name + '\n';
        text += proj.description + '\n';
        if (proj.technologies) text += 'Technologies: ' + proj.technologies + '\n';
        if (proj.link) text += 'Link: ' + proj.link + '\n';
        text += '\n';
      });
    }

    if (skills.length > 0) {
      text += 'SKILLS\n';
      text += '-'.repeat(30) + '\n';
      text += skills.join(', ') + '\n\n';
    }

    if (achievements.length > 0) {
      text += 'ACHIEVEMENTS & AWARDS\n';
      text += '-'.repeat(30) + '\n';
      achievements.forEach((achievement) => {
        text += '• ' + achievement + '\n';
      });
    }

    return text;
  };

  return (
    <div className="flex gap-2">
      <button
        onClick={downloadPDF}
        className="flex items-center gap-2 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition"
        title="Export as PDF"
      >
        <Download size={18} />
        PDF
      </button>
      <button
        onClick={downloadTXT}
        className="flex items-center gap-2 px-4 py-2 bg-gray-600 text-white rounded-lg hover:bg-gray-700 transition"
        title="Export as Text"
      >
        <FileText size={18} />
        TXT
      </button>
    </div>
  );
}
