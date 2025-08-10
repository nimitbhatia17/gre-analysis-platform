'use client';

import { useState } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Separator } from '@/components/ui/separator';
import { AnalysisResult } from '@/types/question';
import { 
  BookOpen, 
  Calculator, 
  CheckCircle, 
  AlertTriangle, 
  Star,
  Save,
  Loader2
} from 'lucide-react';

interface AnalysisResultProps {
  result: AnalysisResult & { questionText: string };
  onSave: () => Promise<void>;
}

export function AnalysisResultComponent({ result, onSave }: AnalysisResultProps) {
  const [isSaving, setIsSaving] = useState(false);

  const handleSave = async () => {
    setIsSaving(true);
    try {
      await onSave();
    } finally {
      setIsSaving(false);
    }
  };

  const getDifficultyColor = (difficulty: string) => {
    switch (difficulty) {
      case 'Easy': return 'bg-green-100 text-green-800 border-green-200';
      case 'Medium': return 'bg-yellow-100 text-yellow-800 border-yellow-200';
      case 'Hard': return 'bg-red-100 text-red-800 border-red-200';
      default: return 'bg-gray-100 text-gray-800 border-gray-200';
    }
  };

  const getSubjectIcon = (subject: string) => {
    return subject === 'Verbal' ? BookOpen : Calculator;
  };

  const SubjectIcon = getSubjectIcon(result.subject);

  return (
    <Card className="w-full">
      <CardHeader>
        <div className="flex items-center justify-between">
          <CardTitle className="flex items-center gap-2">
            <CheckCircle className="h-5 w-5 text-green-500" />
            Analysis Complete
          </CardTitle>
          <Button 
            onClick={handleSave}
            disabled={isSaving}
            className="bg-emerald-500 hover:bg-emerald-600"
          >
            {isSaving ? (
              <>
                <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                Saving...
              </>
            ) : (
              <>
                <Save className="mr-2 h-4 w-4" />
                Save to Question Bank
              </>
            )}
          </Button>
        </div>
        <CardDescription>
          Comprehensive analysis of your GRE question
        </CardDescription>
      </CardHeader>
      <CardContent className="space-y-6">
        {/* Question */}
        <div>
          <h3 className="font-semibold text-sm text-gray-600 uppercase tracking-wide mb-2">
            Original Question
          </h3>
          <p className="text-gray-800 bg-gray-50 p-4 rounded-md border">
            {result.questionText}
          </p>
        </div>

        {/* Classification */}
        <div className="flex flex-wrap gap-4">
          <div className="flex items-center gap-2">
            <SubjectIcon className="h-4 w-4 text-blue-500" />
            <span className="text-sm font-medium">Subject:</span>
            <Badge variant="outline" className="bg-blue-50 text-blue-700 border-blue-200">
              {result.subject}
            </Badge>
          </div>
          
          <div className="flex items-center gap-2">
            <Star className="h-4 w-4 text-orange-500" />
            <span className="text-sm font-medium">Topic:</span>
            <Badge variant="outline" className="bg-orange-50 text-orange-700 border-orange-200">
              {result.topic}
            </Badge>
          </div>

          <div className="flex items-center gap-2">
            <AlertTriangle className="h-4 w-4 text-purple-500" />
            <span className="text-sm font-medium">Difficulty:</span>
            <Badge className={getDifficultyColor(result.difficulty)}>
              {result.difficulty}
            </Badge>
          </div>
        </div>

        <Separator />

        {/* Solution */}
        <div>
          <h3 className="font-semibold text-sm text-gray-600 uppercase tracking-wide mb-3">
            Solution & Explanation
          </h3>
          <div className="prose prose-sm max-w-none">
            <div className="bg-green-50 border border-green-200 rounded-md p-4">
              <p className="text-gray-800 whitespace-pre-wrap leading-relaxed">
                {result.solution}
              </p>
            </div>
          </div>
        </div>

        {/* User Mistake */}
        {result.user_mistake && (
          <div>
            <h3 className="font-semibold text-sm text-gray-600 uppercase tracking-wide mb-3">
              Common Mistakes & Tips
            </h3>
            <div className="bg-amber-50 border border-amber-200 rounded-md p-4">
              <p className="text-gray-800 whitespace-pre-wrap leading-relaxed">
                {result.user_mistake}
              </p>
            </div>
          </div>
        )}
      </CardContent>
    </Card>
  );
}