'use client';

import { useState } from 'react';
import { QuestionForm } from '@/components/question-form';
import { AnalysisResultComponent } from '@/components/analysis-result';
import { QuestionBank } from '@/components/question-bank';
import { AnalysisResult, GREQuestion } from '@/types/question';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { GraduationCap } from 'lucide-react';

export default function Home() {
  const [analysisResult, setAnalysisResult] = useState<(AnalysisResult & { questionText: string }) | null>(null);
  const [activeTab, setActiveTab] = useState('analyze');

  const handleAnalysisComplete = (result: AnalysisResult & { questionText: string }) => {
    setAnalysisResult(result);
  };

  const saveQuestion = async () => {
    if (!analysisResult) return;

    const questionData: Omit<GREQuestion, 'id' | 'created_at'> = {
      question_text: analysisResult.questionText,
      subject: analysisResult.subject,
      topic: analysisResult.topic,
      solution: analysisResult.solution,
      user_mistake: analysisResult.user_mistake,
      difficulty: analysisResult.difficulty,
    };

    try {
      const response = await fetch('/api/questions', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(questionData),
      });

      if (response.ok) {
        // Switch to question bank tab after saving
        setActiveTab('bank');
        // Clear the analysis result
        setAnalysisResult(null);
      } else {
        throw new Error('Failed to save question');
      }
    } catch (error) {
      console.error('Error saving question:', error);
      alert('Failed to save question. Please try again.');
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-emerald-50">
      <div className="container mx-auto px-4 py-8">
        {/* Header */}
        <div className="text-center mb-8">
          <div className="flex items-center justify-center gap-3 mb-4">
            <div className="p-3 bg-gradient-to-r from-blue-500 to-emerald-500 rounded-full">
              <GraduationCap className="h-8 w-8 text-white" />
            </div>
            <h1 className="text-4xl font-bold bg-gradient-to-r from-blue-600 to-emerald-600 bg-clip-text text-transparent">
              GRE Question Analyzer
            </h1>
          </div>
          <p className="text-gray-600 text-lg max-w-2xl mx-auto">
            Analyze your GRE questions with AI-powered insights. Get detailed solutions, identify common mistakes, 
            and build your personalized question bank.
          </p>
        </div>

        {/* Main Content */}
        <div className="max-w-4xl mx-auto">
          <Tabs value={activeTab} onValueChange={setActiveTab} className="w-full">
            <TabsList className="grid w-full grid-cols-2 mb-6">
              <TabsTrigger value="analyze">Analyze Question</TabsTrigger>
              <TabsTrigger value="bank">Question Bank</TabsTrigger>
            </TabsList>
            
            <TabsContent value="analyze" className="space-y-6">
              <QuestionForm onAnalysisComplete={handleAnalysisComplete} />
              
              {analysisResult && (
                <AnalysisResultComponent 
                  result={analysisResult} 
                  onSave={saveQuestion}
                />
              )}
            </TabsContent>
            
            <TabsContent value="bank">
              <QuestionBank />
            </TabsContent>
          </Tabs>
        </div>
      </div>
    </div>
  );
}