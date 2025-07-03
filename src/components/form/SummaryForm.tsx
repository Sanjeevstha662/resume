import { useResume } from '@/context/ResumeContext';
import { Textarea } from '@/components/ui/textarea';
import { Label } from '@/components/ui/label';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { FileText } from 'lucide-react';

export function SummaryForm() {
  const { resumeData, dispatch } = useResume();

  const handleChange = (value: string) => {
    dispatch({
      type: 'UPDATE_SUMMARY',
      payload: value,
    });
  };

  return (
    <Card>
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <FileText className="h-5 w-5" />
          Professional Summary
        </CardTitle>
      </CardHeader>
      <CardContent>
        <div className="space-y-2">
          <Label htmlFor="summary">Summary</Label>
          <Textarea
            id="summary"
            value={resumeData.summary}
            onChange={(e) => handleChange(e.target.value)}
            placeholder="Write a brief professional summary highlighting your key skills, experience, and career objectives..."
            rows={4}
            className="resize-none"
          />
          <p className="text-sm text-muted-foreground">
            {resumeData.summary.length}/500 characters
          </p>
        </div>
      </CardContent>
    </Card>
  );
}