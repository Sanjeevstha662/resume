import { useState } from 'react';
import { useResume } from '@/context/ResumeContext';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Badge } from '@/components/ui/badge';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Code, Plus, X } from 'lucide-react';

export function SkillsForm() {
  const { resumeData, dispatch } = useResume();
  const [newSkill, setNewSkill] = useState('');

  const addSkill = () => {
    if (newSkill.trim() && !resumeData.skills.includes(newSkill.trim())) {
      dispatch({
        type: 'UPDATE_SKILLS',
        payload: [...resumeData.skills, newSkill.trim()],
      });
      setNewSkill('');
    }
  };

  const removeSkill = (skillToRemove: string) => {
    dispatch({
      type: 'UPDATE_SKILLS',
      payload: resumeData.skills.filter(skill => skill !== skillToRemove),
    });
  };

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter') {
      e.preventDefault();
      addSkill();
    }
  };

  const commonSkills = [
    'JavaScript', 'TypeScript', 'React', 'Node.js', 'Python', 'HTML/CSS',
    'SQL', 'Git', 'AWS', 'Docker', 'MongoDB', 'PostgreSQL', 'Vue.js',
    'Angular', 'Express.js', 'REST APIs', 'GraphQL', 'Tailwind CSS'
  ];

  const suggestedSkills = commonSkills.filter(skill => 
    !resumeData.skills.includes(skill) && 
    skill.toLowerCase().includes(newSkill.toLowerCase())
  ).slice(0, 6);

  return (
    <Card>
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <Code className="h-5 w-5" />
          Skills
        </CardTitle>
      </CardHeader>
      <CardContent className="space-y-4">
        <div className="flex gap-2">
          <div className="flex-1">
            <Label htmlFor="newSkill" className="sr-only">Add Skill</Label>
            <Input
              id="newSkill"
              value={newSkill}
              onChange={(e) => setNewSkill(e.target.value)}
              onKeyPress={handleKeyPress}
              placeholder="Add a skill (e.g., JavaScript, Python, React)"
            />
          </div>
          <Button onClick={addSkill} size="sm" disabled={!newSkill.trim()}>
            <Plus className="h-4 w-4" />
          </Button>
        </div>

        {/* Suggested Skills */}
        {suggestedSkills.length > 0 && newSkill && (
          <div className="space-y-2">
            <Label className="text-sm text-muted-foreground">Suggestions:</Label>
            <div className="flex flex-wrap gap-2">
              {suggestedSkills.map((skill) => (
                <Button
                  key={skill}
                  variant="outline"
                  size="sm"
                  onClick={() => {
                    dispatch({
                      type: 'UPDATE_SKILLS',
                      payload: [...resumeData.skills, skill],
                    });
                    setNewSkill('');
                  }}
                  className="h-7 text-xs"
                >
                  {skill}
                </Button>
              ))}
            </div>
          </div>
        )}

        {/* Current Skills */}
        <div className="space-y-2">
          <Label>Your Skills ({resumeData.skills.length})</Label>
          {resumeData.skills.length === 0 ? (
            <p className="text-muted-foreground text-sm">
              No skills added yet. Start typing to add your skills.
            </p>
          ) : (
            <div className="flex flex-wrap gap-2">
              {resumeData.skills.map((skill) => (
                <Badge
                  key={skill}
                  variant="secondary"
                  className="flex items-center gap-1 pr-1"
                >
                  {skill}
                  <Button
                    variant="ghost"
                    size="sm"
                    onClick={() => removeSkill(skill)}
                    className="h-auto p-0.5 hover:bg-destructive hover:text-destructive-foreground"
                  >
                    <X className="h-3 w-3" />
                  </Button>
                </Badge>
              ))}
            </div>
          )}
        </div>

        {/* Quick Add Common Skills */}
        {resumeData.skills.length === 0 && !newSkill && (
          <div className="space-y-2">
            <Label className="text-sm text-muted-foreground">Popular Skills:</Label>
            <div className="flex flex-wrap gap-2">
              {commonSkills.slice(0, 8).map((skill) => (
                <Button
                  key={skill}
                  variant="outline"
                  size="sm"
                  onClick={() => {
                    dispatch({
                      type: 'UPDATE_SKILLS',
                      payload: [...resumeData.skills, skill],
                    });
                  }}
                  className="h-7 text-xs"
                >
                  {skill}
                </Button>
              ))}
            </div>
          </div>
        )}
      </CardContent>
    </Card>
  );
}