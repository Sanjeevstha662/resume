import { ResumeProvider } from '@/context/ResumeContext';
import { ThemeProvider } from '@/components/ThemeProvider';
import { ResumeBuilder } from '@/components/ResumeBuilder';
import { Toaster } from '@/components/ui/toaster';
import './App.css';

function App() {
  return (
    <ThemeProvider defaultTheme="light" storageKey="resume-builder-theme">
      <ResumeProvider>
        <ResumeBuilder />
        <Toaster />
      </ResumeProvider>
    </ThemeProvider>
  );
}

export default App;