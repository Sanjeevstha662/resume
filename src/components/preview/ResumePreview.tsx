import { useRef } from 'react';
import { useReactToPrint } from 'react-to-print';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { ResumeTemplate } from './ResumeTemplate';
import { Download, Printer, ZoomIn } from 'lucide-react';
import { motion } from 'framer-motion';

export function ResumePreview() {
  const componentRef = useRef<HTMLDivElement>(null);

  const handlePrint = useReactToPrint({
    content: () => componentRef.current,
    documentTitle: 'Resume',
    pageStyle: `
      @page {
        size: A4;
        margin: 0.5in;
      }
      @media print {
        body {
          -webkit-print-color-adjust: exact;
          color-adjust: exact;
        }
        .print-hide {
          display: none !important;
        }
      }
    `,
  });

  return (
    <Card className="h-full">
      <CardHeader className="pb-4">
        <CardTitle className="flex items-center justify-between">
          <span className="flex items-center gap-2">
            <ZoomIn className="h-4 w-4" />
            Live Preview
          </span>
          <div className="flex gap-2">
            <motion.div whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.98 }}>
              <Button onClick={handlePrint} size="sm" variant="default">
                <Download className="h-4 w-4 mr-2" />
                Export PDF
              </Button>
            </motion.div>
          </div>
        </CardTitle>
      </CardHeader>
      <CardContent className="p-2">
        <div className="bg-white border-2 border-dashed border-gray-200 rounded-lg overflow-hidden shadow-lg">
          <div className="aspect-[8.5/11] overflow-auto bg-white">
            <div className="h-full scale-75 origin-top-left transform" style={{ width: '133.33%' }}>
              <ResumeTemplate ref={componentRef} />
            </div>
          </div>
        </div>
        <p className="text-xs text-muted-foreground mt-2 text-center">
          This is a scaled preview. The exported PDF will be full size.
        </p>
      </CardContent>
    </Card>
  );
}