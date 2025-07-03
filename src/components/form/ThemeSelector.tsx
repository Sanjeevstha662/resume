import { useResume } from '@/context/ResumeContext';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Palette, Check } from 'lucide-react';
import { motion } from 'framer-motion';

const themes = [
  {
    id: 'modern' as const,
    name: 'Modern',
    description: 'Clean and contemporary design with subtle colors',
    preview: 'bg-gradient-to-br from-blue-50 to-indigo-100 border-blue-200',
    accent: 'bg-blue-500',
  },
  {
    id: 'classic' as const,
    name: 'Classic',
    description: 'Traditional professional layout with serif fonts',
    preview: 'bg-gradient-to-br from-gray-50 to-gray-100 border-gray-300',
    accent: 'bg-gray-700',
  },
  {
    id: 'minimal' as const,
    name: 'Minimal',
    description: 'Ultra-clean design with maximum white space',
    preview: 'bg-white border-gray-200',
    accent: 'bg-black',
  },
  {
    id: 'creative' as const,
    name: 'Creative',
    description: 'Bold and colorful design for creative professionals',
    preview: 'bg-gradient-to-br from-purple-50 to-pink-100 border-purple-200',
    accent: 'bg-purple-500',
  },
];

export function ThemeSelector() {
  const { resumeData, dispatch } = useResume();

  const handleThemeChange = (themeId: typeof resumeData.theme) => {
    dispatch({ type: 'UPDATE_THEME', payload: themeId });
  };

  return (
    <Card>
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <Palette className="h-5 w-5" />
          Resume Theme
        </CardTitle>
      </CardHeader>
      <CardContent>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {themes.map((theme) => (
            <motion.div
              key={theme.id}
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
            >
              <Button
                variant="outline"
                className={`h-auto p-0 w-full overflow-hidden ${
                  resumeData.theme === theme.id
                    ? 'ring-2 ring-primary ring-offset-2'
                    : ''
                }`}
                onClick={() => handleThemeChange(theme.id)}
              >
                <div className="w-full">
                  {/* Theme Preview */}
                  <div className={`h-20 w-full ${theme.preview} relative`}>
                    <div className={`absolute top-2 left-2 w-2 h-2 rounded-full ${theme.accent}`} />
                    <div className="absolute top-2 left-6 w-8 h-1 bg-gray-400 rounded" />
                    <div className="absolute top-4 left-6 w-12 h-1 bg-gray-300 rounded" />
                    <div className="absolute bottom-2 left-2 w-16 h-1 bg-gray-300 rounded" />
                    <div className="absolute bottom-4 left-2 w-20 h-1 bg-gray-400 rounded" />
                    
                    {resumeData.theme === theme.id && (
                      <div className="absolute top-2 right-2 bg-primary text-primary-foreground rounded-full p-1">
                        <Check className="h-3 w-3" />
                      </div>
                    )}
                  </div>
                  
                  {/* Theme Info */}
                  <div className="p-3 text-left">
                    <h3 className="font-medium text-sm">{theme.name}</h3>
                    <p className="text-xs text-muted-foreground mt-1">
                      {theme.description}
                    </p>
                  </div>
                </div>
              </Button>
            </motion.div>
          ))}
        </div>
      </CardContent>
    </Card>
  );
}