'use client';

import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Textarea } from '@/components/ui/textarea';
import { Label } from '@/components/ui/label';
import { Loader2, Sparkles } from 'lucide-react';
import { AnalysisResult } from '@/types/question';

const questionSchema = z.object({
  questionText: z.string().min(10, 'Question must be at least 10 characters long'),
  userAnswer: z.string().optional(),
});

type FormData = z.infer<typeof questionSchema>;

interface QuestionFormProps {
  onAnalysisComplete: (result: AnalysisResult & { questionText: string }) => void;
}

export function QuestionForm({ onAnalysisComplete }: QuestionFormProps) {
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const {
    register,
    handleSubmit,
    formState: { errors },
    reset,
  } = useForm<FormData>({
    resolver: zodResolver(questionSchema),
  });

  const analyzeQuestion = async (data: FormData) => {
    setIsAnalyzing(true);
    setError(null);

    try {
      const response = await fetch('/api/analyze-question', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(data),
      });

      if (!response.ok) {
        throw new Error('Failed to analyze question');
      }

      const result = await response.json();
      onAnalysisComplete({ ...result, questionText: data.questionText });
      reset();
    } catch (err) {
      setError('Failed to analyze question. Please try again.');
      console.error('Error:', err);
    } finally {
      setIsAnalyzing(false);
    }
  };

  return (
    <Card className="w-full">
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <Sparkles className="h-5 w-5 text-blue-500" />
          GRE Question Analyzer
        </CardTitle>
        <CardDescription>
          Paste your GRE question below and get comprehensive analysis powered by AI
        </CardDescription>
      </CardHeader>
      <CardContent>
        <form onSubmit={handleSubmit(analyzeQuestion)} className="space-y-6">
          <div className="space-y-2">
            <Label htmlFor="questionText">GRE Question *</Label>
            <Textarea
              id="questionText"
              {...register('questionText')}
              placeholder="Enter your GRE question here..."
              className="min-h-[120px] resize-none"
              disabled={isAnalyzing}
            />
            {errors.questionText && (
              <p className="text-sm text-red-500">{errors.questionText.message}</p>
            )}
          </div>

          <div className="space-y-2">
            <Label htmlFor="userAnswer">Your Answer (Optional)</Label>
            <Textarea
              id="userAnswer"
              {...register('userAnswer')}
              placeholder="Enter your answer to get personalized feedback..."
              className="min-h-[80px] resize-none"
              disabled={isAnalyzing}
            />
          </div>

          {error && (
            <div className="p-3 rounded-md bg-red-50 border border-red-200">
              <p className="text-sm text-red-600">{error}</p>
            </div>
          )}

          <Button
            type="submit"
            disabled={isAnalyzing}
            className="w-full bg-gradient-to-r from-blue-500 to-blue-600 hover:from-blue-600 hover:to-blue-700"
          >
            {isAnalyzing ? (
              <>
                <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                Analyzing Question...
              </>
            ) : (
              <>
                <Sparkles className="mr-2 h-4 w-4" />
                Analyze Question
              </>
            )}
          </Button>
        </form>
      </CardContent>
    </Card>
  );
}