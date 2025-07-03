import { forwardRef } from 'react';
import { useResume } from '@/context/ResumeContext';
import { format } from 'date-fns';
import { Mail, Phone, MapPin, Globe, Linkedin, Github, ExternalLink } from 'lucide-react';

export const ResumeTemplate = forwardRef<HTMLDivElement>((props, ref) => {
  const { resumeData } = useResume();

  const formatDate = (dateString: string) => {
    if (!dateString) return '';
    try {
      const date = new Date(dateString + '-01');
      return format(date, 'MMM yyyy');
    } catch {
      return dateString;
    }
  };

  const formatBulletPoints = (text: string) => {
    return text.split('\n').map((line, index) => {
      const trimmedLine = line.trim();
      if (trimmedLine.startsWith('•') || trimmedLine.startsWith('-')) {
        return (
          <li key={index} className="ml-4 list-disc">
            {trimmedLine.substring(1).trim()}
          </li>
        );
      }
      return trimmedLine ? <p key={index} className="mb-1">{trimmedLine}</p> : null;
    });
  };

  const getThemeStyles = () => {
    switch (resumeData.theme) {
      case 'classic':
        return {
          container: 'font-serif',
          header: 'border-b-2 border-gray-800',
          sectionTitle: 'text-xl font-bold text-gray-900 border-b-2 border-gray-800 pb-2 mb-3',
          accent: 'text-gray-800',
          background: 'bg-white',
        };
      case 'minimal':
        return {
          container: 'font-sans',
          header: 'border-b border-gray-200',
          sectionTitle: 'text-lg font-light text-gray-900 border-b border-gray-200 pb-2 mb-4',
          accent: 'text-gray-600',
          background: 'bg-white',
        };
      case 'creative':
        return {
          container: 'font-sans',
          header: 'border-b-2 border-purple-500 bg-gradient-to-r from-purple-50 to-pink-50',
          sectionTitle: 'text-xl font-semibold text-purple-900 border-b-2 border-purple-300 pb-2 mb-3',
          accent: 'text-purple-700',
          background: 'bg-gradient-to-br from-purple-25 to-pink-25',
        };
      default: // modern
        return {
          container: 'font-sans',
          header: 'border-b-2 border-blue-500 bg-gradient-to-r from-blue-50 to-indigo-50',
          sectionTitle: 'text-xl font-semibold text-blue-900 border-b border-blue-300 pb-2 mb-3',
          accent: 'text-blue-700',
          background: 'bg-white',
        };
    }
  };

  const styles = getThemeStyles();

  return (
    <div ref={ref} className={`${styles.background} text-gray-900 min-h-[11in] w-[8.5in] p-8 ${styles.container} leading-relaxed`}>
      {/* Header */}
      <header className={`${styles.header} pb-6 mb-6`}>
        <div className="flex items-start gap-6">
          {/* Profile Image */}
          {resumeData.personalInfo.profileImage && (
            <div className="flex-shrink-0">
              <img
                src={resumeData.personalInfo.profileImage}
                alt="Profile"
                className="w-24 h-24 rounded-full object-cover border-2 border-gray-200"
              />
            </div>
          )}
          
          {/* Header Content */}
          <div className="flex-1">
            <h1 className={`text-3xl font-bold ${styles.accent} mb-3 tracking-tight`}>
              {resumeData.personalInfo.fullName || 'Your Name'}
            </h1>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-2 text-sm text-gray-600 mb-2">
              {resumeData.personalInfo.email && (
                <div className="flex items-center gap-1">
                  <Mail className="h-4 w-4" />
                  <span>{resumeData.personalInfo.email}</span>
                </div>
              )}
              {resumeData.personalInfo.phone && (
                <div className="flex items-center gap-1">
                  <Phone className="h-4 w-4" />
                  <span>{resumeData.personalInfo.phone}</span>
                </div>
              )}
              {resumeData.personalInfo.location && (
                <div className="flex items-center gap-1">
                  <MapPin className="h-4 w-4" />
                  <span>{resumeData.personalInfo.location}</span>
                </div>
              )}
              {resumeData.personalInfo.portfolio && (
                <div className="flex items-center gap-1">
                  <Globe className="h-4 w-4" />
                  <span className="break-all">{resumeData.personalInfo.portfolio.replace(/^https?:\/\//, '')}</span>
                </div>
              )}
              {resumeData.personalInfo.linkedin && (
                <div className="flex items-center gap-1">
                  <Linkedin className="h-4 w-4" />
                  <span className="break-all">{resumeData.personalInfo.linkedin.replace(/^https?:\/\//, '')}</span>
                </div>
              )}
              {resumeData.personalInfo.github && (
                <div className="flex items-center gap-1">
                  <Github className="h-4 w-4" />
                  <span className="break-all">{resumeData.personalInfo.github.replace(/^https?:\/\//, '')}</span>
                </div>
              )}
            </div>
          </div>
        </div>
      </header>

      {/* Professional Summary */}
      {resumeData.summary && (
        <section className="mb-6">
          <h2 className={styles.sectionTitle}>
            Professional Summary
          </h2>
          <p className="text-gray-700 leading-relaxed text-justify">{resumeData.summary}</p>
        </section>
      )}

      {/* Experience */}
      {resumeData.experience.length > 0 && (
        <section className="mb-6">
          <h2 className={styles.sectionTitle}>
            Professional Experience
          </h2>
          {resumeData.experience.map((exp, index) => (
            <div key={exp.id} className={`mb-5 ${index !== resumeData.experience.length - 1 ? 'pb-3' : ''}`}>
              <div className="flex justify-between items-start mb-2">
                <div className="flex-1">
                  <h3 className={`font-semibold text-lg ${styles.accent}`}>{exp.position}</h3>
                  <p className="text-gray-700 font-medium">{exp.company}</p>
                  {exp.location && <p className="text-gray-600 text-sm">{exp.location}</p>}
                </div>
                <div className="text-right text-sm text-gray-600 ml-4">
                  <p className="font-medium">
                    {formatDate(exp.startDate)} - {exp.current ? 'Present' : formatDate(exp.endDate)}
                  </p>
                </div>
              </div>
              {exp.description && (
                <div className="text-gray-700 text-sm mt-2">
                  <ul className="space-y-1">
                    {formatBulletPoints(exp.description)}
                  </ul>
                </div>
              )}
            </div>
          ))}
        </section>
      )}

      {/* Education */}
      {resumeData.education.length > 0 && (
        <section className="mb-6">
          <h2 className={styles.sectionTitle}>
            Education
          </h2>
          {resumeData.education.map((edu) => (
            <div key={edu.id} className="mb-4">
              <div className="flex justify-between items-start">
                <div className="flex-1">
                  <h3 className={`font-semibold ${styles.accent}`}>
                    {edu.degree} in {edu.field}
                  </h3>
                  <p className="text-gray-700">{edu.institution}</p>
                  {edu.gpa && <p className="text-gray-600 text-sm">GPA: {edu.gpa}</p>}
                </div>
                <div className="text-right text-sm text-gray-600 ml-4">
                  <p className="font-medium">{formatDate(edu.startDate)} - {formatDate(edu.endDate)}</p>
                </div>
              </div>
              {edu.description && (
                <p className="text-gray-700 text-sm mt-2">{edu.description}</p>
              )}
            </div>
          ))}
        </section>
      )}

      {/* Skills */}
      {resumeData.skills.length > 0 && (
        <section className="mb-6">
          <h2 className={styles.sectionTitle}>
            Technical Skills
          </h2>
          <div className="flex flex-wrap gap-2">
            {resumeData.skills.map((skill) => (
              <span
                key={skill}
                className={`px-3 py-1 rounded-full text-sm border font-medium ${
                  resumeData.theme === 'creative' 
                    ? 'bg-purple-100 text-purple-800 border-purple-200'
                    : resumeData.theme === 'modern'
                    ? 'bg-blue-100 text-blue-800 border-blue-200'
                    : 'bg-gray-100 text-gray-800 border-gray-300'
                }`}
              >
                {skill}
              </span>
            ))}
          </div>
        </section>
      )}

      {/* Projects */}
      {resumeData.projects.length > 0 && (
        <section className="mb-6">
          <h2 className={styles.sectionTitle}>
            Projects
          </h2>
          {resumeData.projects.map((project) => (
            <div key={project.id} className="mb-4">
              <div className="flex justify-between items-start mb-2">
                <div className="flex-1">
                  <div className="flex items-center gap-2">
                    <h3 className={`font-semibold ${styles.accent}`}>{project.name}</h3>
                    {project.link && <ExternalLink className="h-3 w-3 text-gray-500" />}
                  </div>
                  {project.technologies && (
                    <p className="text-gray-600 text-sm italic mt-1">{project.technologies}</p>
                  )}
                </div>
                {(project.startDate || project.endDate) && (
                  <div className="text-right text-sm text-gray-600 ml-4">
                    <p className="font-medium">
                      {formatDate(project.startDate)} - {formatDate(project.endDate)}
                    </p>
                  </div>
                )}
              </div>
              {project.description && (
                <div className="text-gray-700 text-sm mt-2">
                  <ul className="space-y-1">
                    {formatBulletPoints(project.description)}
                  </ul>
                </div>
              )}
            </div>
          ))}
        </section>
      )}
    </div>
  );
});

ResumeTemplate.displayName = 'ResumeTemplate';