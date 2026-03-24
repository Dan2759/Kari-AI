import React, { useState } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle, CardFooter } from '@/src/components/ui/card';
import { Button } from '@/src/components/ui/button';
import { Input } from '@/src/components/ui/input';
import { Label } from '@/src/components/ui/label';
import { Progress } from '@/src/components/ui/progress';
import { Loader2, Sparkles, ArrowRight, CheckCircle2 } from 'lucide-react';

const questions = [
  { id: 'interests', label: "What activities do you lose track of time doing?", placeholder: "e.g., organizing files, helping people, writing, analyzing data..." },
  { id: 'personality', label: "How do you prefer to solve problems?", placeholder: "e.g., alone with data, brainstorming with a team, researching online..." },
  { id: 'education', label: "What is your highest level of education, and what was your favorite subject?", placeholder: "e.g., High School - Math, College - Psychology..." },
  { id: 'logic', label: "Logic Test: If you have a complex task with a tight deadline, how do you break it down?", placeholder: "e.g., I list all steps, prioritize the hardest, and set mini-deadlines..." },
  { id: 'workstyle', label: "Work-style Test: Do you prefer strict instructions or creative freedom?", placeholder: "e.g., I like clear guidelines but room to suggest improvements..." },
];

export function SkillDiscovery() {
  const [step, setStep] = useState(0);
  const [answers, setAnswers] = useState<Record<string, string>>({});
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [result, setResult] = useState<any>(null);

  const handleNext = () => {
    if (step < questions.length - 1) {
      setStep(step + 1);
    } else {
      analyzeSkills();
    }
  };

  const analyzeSkills = async () => {
    setIsAnalyzing(true);
    try {
      const response = await fetch('/api/discover-skills', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ answers }),
      });
      
      if (!response.ok) throw new Error('Failed to analyze');
      
      const data = await response.json();
      setResult(data);
    } catch (error) {
      console.error(error);
      // Fallback for demo if API fails
      setResult({
        skillProfile: {
          hardSkills: [{ name: "Data Analysis", level: "Beginner" }],
          softSkills: [{ name: "Problem Solving", level: "Intermediate" }],
          summary: "Based on your answers, you show a strong aptitude for analytical thinking and structured problem-solving."
        },
        careerRecommendations: [
          { title: "Data Entry Specialist", matchPercentage: 85, estimatedSalaryRange: "$35k - $50k", marketDemand: "High", reason: "Matches your preference for structured tasks." }
        ]
      });
    } finally {
      setIsAnalyzing(false);
    }
  };

  if (result) {
    return (
      <div className="space-y-8 animate-in fade-in zoom-in-95 duration-500">
        <div className="text-center max-w-2xl mx-auto space-y-4">
          <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-indigo-100 dark:bg-indigo-900/30 text-indigo-600 dark:text-indigo-400 mb-4">
            <Sparkles className="w-8 h-8" />
          </div>
          <h1 className="text-3xl font-bold tracking-tight text-zinc-900 dark:text-zinc-50">Your AI Skill Profile is Ready!</h1>
          <p className="text-zinc-500 dark:text-zinc-400 text-lg">
            We've analyzed your responses and mapped them to high-demand global careers.
          </p>
        </div>

        <Card className="border-indigo-200 dark:border-indigo-900/50 shadow-lg shadow-indigo-500/5">
          <CardHeader className="bg-indigo-50/50 dark:bg-indigo-900/10 border-b border-indigo-100 dark:border-indigo-900/30">
            <CardTitle>Profile Summary</CardTitle>
          </CardHeader>
          <CardContent className="pt-6">
            <p className="text-zinc-700 dark:text-zinc-300 text-lg leading-relaxed">
              {result.skillProfile.summary}
            </p>
            
            <div className="grid md:grid-cols-2 gap-8 mt-8">
              <div>
                <h3 className="font-semibold text-zinc-900 dark:text-zinc-50 mb-4 flex items-center gap-2">
                  <CheckCircle2 className="w-5 h-5 text-indigo-500" /> Hard Skills Discovered
                </h3>
                <div className="space-y-3">
                  {result.skillProfile.hardSkills.map((skill: any, i: number) => (
                    <div key={i} className="flex items-center justify-between p-3 rounded-lg bg-zinc-50 dark:bg-zinc-900 border border-zinc-100 dark:border-zinc-800">
                      <span className="font-medium text-zinc-700 dark:text-zinc-300">{skill.name}</span>
                      <span className="text-xs font-semibold px-2.5 py-1 bg-indigo-100 dark:bg-indigo-900/50 text-indigo-700 dark:text-indigo-300 rounded-full">{skill.level}</span>
                    </div>
                  ))}
                </div>
              </div>
              
              <div>
                <h3 className="font-semibold text-zinc-900 dark:text-zinc-50 mb-4 flex items-center gap-2">
                  <CheckCircle2 className="w-5 h-5 text-indigo-500" /> Soft Skills Discovered
                </h3>
                <div className="space-y-3">
                  {result.skillProfile.softSkills.map((skill: any, i: number) => (
                    <div key={i} className="flex items-center justify-between p-3 rounded-lg bg-zinc-50 dark:bg-zinc-900 border border-zinc-100 dark:border-zinc-800">
                      <span className="font-medium text-zinc-700 dark:text-zinc-300">{skill.name}</span>
                      <span className="text-xs font-semibold px-2.5 py-1 bg-indigo-100 dark:bg-indigo-900/50 text-indigo-700 dark:text-indigo-300 rounded-full">{skill.level}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </CardContent>
        </Card>

        <h2 className="text-2xl font-bold tracking-tight text-zinc-900 dark:text-zinc-50 mt-12 mb-6">Recommended Career Paths</h2>
        <div className="grid md:grid-cols-2 gap-6">
          {result.careerRecommendations.map((career: any, i: number) => (
            <Card key={i} className="hover:border-indigo-300 dark:hover:border-indigo-700 transition-colors">
              <CardHeader>
                <div className="flex justify-between items-start">
                  <div>
                    <CardTitle className="text-xl">{career.title}</CardTitle>
                    <CardDescription className="mt-1 text-indigo-600 dark:text-indigo-400 font-medium">
                      {career.estimatedSalaryRange} &bull; Demand: {career.marketDemand}
                    </CardDescription>
                  </div>
                  <div className="flex flex-col items-center justify-center w-14 h-14 rounded-full bg-green-50 dark:bg-green-900/20 text-green-600 dark:text-green-400 border border-green-200 dark:border-green-900/50">
                    <span className="text-lg font-bold leading-none">{career.matchPercentage}%</span>
                    <span className="text-[10px] uppercase tracking-wider mt-0.5">Match</span>
                  </div>
                </div>
              </CardHeader>
              <CardContent>
                <p className="text-sm text-zinc-600 dark:text-zinc-400">
                  {career.reason}
                </p>
              </CardContent>
              <CardFooter>
                <Button className="w-full gap-2">View Training Path <ArrowRight className="w-4 h-4" /></Button>
              </CardFooter>
            </Card>
          ))}
        </div>
      </div>
    );
  }

  if (isAnalyzing) {
    return (
      <div className="flex flex-col items-center justify-center min-h-[60vh] space-y-6 animate-in fade-in duration-500">
        <div className="relative">
          <div className="absolute inset-0 rounded-full blur-xl bg-indigo-500/20 animate-pulse"></div>
          <Loader2 className="w-16 h-16 text-indigo-600 dark:text-indigo-400 animate-spin relative z-10" />
        </div>
        <div className="text-center space-y-2">
          <h2 className="text-2xl font-bold tracking-tight text-zinc-900 dark:text-zinc-50">Analyzing Your Profile</h2>
          <p className="text-zinc-500 dark:text-zinc-400 max-w-md mx-auto">
            Kari AI is mapping your answers to global skill demands and finding your perfect career matches...
          </p>
        </div>
      </div>
    );
  }

  const currentQuestion = questions[step];
  const progress = ((step + 1) / questions.length) * 100;

  return (
    <div className="max-w-2xl mx-auto mt-12 animate-in fade-in slide-in-from-bottom-4 duration-500">
      <div className="mb-8 space-y-4">
        <h1 className="text-3xl font-bold tracking-tight text-zinc-900 dark:text-zinc-50">Discover Your Skills</h1>
        <p className="text-zinc-500 dark:text-zinc-400">
          Answer a few questions honestly. Don't worry if you have no experience&mdash;we're looking for your natural abilities.
        </p>
        <div className="flex items-center gap-4">
          <Progress value={progress} className="flex-1" />
          <span className="text-sm font-medium text-zinc-500 dark:text-zinc-400 w-12 text-right">
            {step + 1} / {questions.length}
          </span>
        </div>
      </div>

      <Card className="border-zinc-200 dark:border-zinc-800 shadow-sm">
        <CardHeader>
          <CardTitle className="text-xl leading-relaxed">{currentQuestion.label}</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            <Label htmlFor={currentQuestion.id} className="sr-only">Your Answer</Label>
            <textarea
              id={currentQuestion.id}
              className="flex min-h-[150px] w-full rounded-md border border-zinc-200 bg-white px-4 py-3 text-base ring-offset-white placeholder:text-zinc-400 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500 focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50 dark:border-zinc-800 dark:bg-zinc-950 dark:ring-offset-zinc-950 dark:placeholder:text-zinc-500 dark:focus-visible:ring-indigo-500 resize-none"
              placeholder={currentQuestion.placeholder}
              value={answers[currentQuestion.id] || ''}
              onChange={(e) => setAnswers({ ...answers, [currentQuestion.id]: e.target.value })}
              autoFocus
            />
          </div>
        </CardContent>
        <CardFooter className="flex justify-between border-t border-zinc-100 dark:border-zinc-800/50 pt-6">
          <Button 
            variant="ghost" 
            onClick={() => setStep(Math.max(0, step - 1))}
            disabled={step === 0}
          >
            Back
          </Button>
          <Button 
            onClick={handleNext}
            disabled={!answers[currentQuestion.id]?.trim()}
            className="gap-2 bg-indigo-600 hover:bg-indigo-700 text-white dark:bg-indigo-600 dark:hover:bg-indigo-700"
          >
            {step === questions.length - 1 ? 'Analyze My Skills' : 'Next Question'} 
            {step !== questions.length - 1 && <ArrowRight className="w-4 h-4" />}
          </Button>
        </CardFooter>
      </Card>
    </div>
  );
}
