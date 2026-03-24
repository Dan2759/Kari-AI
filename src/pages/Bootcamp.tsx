import React from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle, CardFooter } from '@/src/components/ui/card';
import { Button } from '@/src/components/ui/button';
import { Progress } from '@/src/components/ui/progress';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/src/components/ui/tabs';
import { CheckCircle2, Circle, PlayCircle, FileText, Trophy } from 'lucide-react';

export function Bootcamp() {
  const curriculum = [
    { day: 1, title: 'Introduction to Remote Work', status: 'completed', type: 'video', duration: '15 min' },
    { day: 2, title: 'Setting Up Your Workspace', status: 'completed', type: 'reading', duration: '10 min' },
    { day: 3, title: 'Time Management Basics', status: 'completed', type: 'video', duration: '20 min' },
    { day: 4, title: 'Effective Communication', status: 'completed', type: 'task', duration: '30 min' },
    { day: 5, title: 'Mastering Email Etiquette', status: 'current', type: 'task', duration: '45 min' },
    { day: 6, title: 'Using Collaboration Tools', status: 'locked', type: 'video', duration: '25 min' },
    { day: 7, title: 'Week 1 Review & Quiz', status: 'locked', type: 'task', duration: '40 min' },
  ];

  return (
    <div className="space-y-8 animate-in fade-in duration-500">
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold tracking-tight text-zinc-900 dark:text-zinc-50">AI Career Bootcamp</h1>
          <p className="text-zinc-500 dark:text-zinc-400 mt-2">Learn job-ready abilities and build your portfolio.</p>
        </div>
        <div className="flex items-center gap-2">
          <Button variant="outline" className="gap-2">
            <Trophy className="h-4 w-4 text-yellow-500" />
            View Portfolio
          </Button>
        </div>
      </div>

      <Tabs defaultValue="30day" className="w-full">
        <TabsList className="grid w-full grid-cols-3 max-w-md">
          <TabsTrigger value="14day">14 Day Starter</TabsTrigger>
          <TabsTrigger value="30day">30 Day Job Ready</TabsTrigger>
          <TabsTrigger value="90day">90 Day Pro</TabsTrigger>
        </TabsList>
        <TabsContent value="30day" className="mt-6 space-y-6">
          <Card className="border-indigo-200 dark:border-indigo-900/50 shadow-sm">
            <CardHeader className="bg-indigo-50/50 dark:bg-indigo-900/10 border-b border-indigo-100 dark:border-indigo-900/30">
              <div className="flex justify-between items-center mb-2">
                <CardTitle>Your Progress</CardTitle>
                <span className="text-sm font-medium text-indigo-600 dark:text-indigo-400">Day 5 of 30</span>
              </div>
              <Progress value={16.6} className="h-2" />
            </CardHeader>
            <CardContent className="pt-6">
              <div className="space-y-4">
                <h3 className="font-semibold text-lg text-zinc-900 dark:text-zinc-50">Current Module: Foundation Skills</h3>
                <div className="grid gap-3">
                  {curriculum.map((lesson) => (
                    <div 
                      key={lesson.day} 
                      className={`flex items-center justify-between p-4 rounded-lg border ${
                        lesson.status === 'current' 
                          ? 'border-indigo-300 bg-indigo-50 dark:border-indigo-700 dark:bg-indigo-900/20' 
                          : lesson.status === 'completed'
                            ? 'border-zinc-200 bg-white dark:border-zinc-800 dark:bg-zinc-950'
                            : 'border-zinc-100 bg-zinc-50/50 opacity-60 dark:border-zinc-800/50 dark:bg-zinc-900/50'
                      }`}
                    >
                      <div className="flex items-center gap-4">
                        {lesson.status === 'completed' ? (
                          <CheckCircle2 className="h-5 w-5 text-green-500" />
                        ) : lesson.status === 'current' ? (
                          <Circle className="h-5 w-5 text-indigo-500 fill-indigo-100 dark:fill-indigo-900" />
                        ) : (
                          <Circle className="h-5 w-5 text-zinc-300 dark:text-zinc-700" />
                        )}
                        <div>
                          <p className={`font-medium ${lesson.status === 'current' ? 'text-indigo-900 dark:text-indigo-100' : 'text-zinc-900 dark:text-zinc-50'}`}>
                            Day {lesson.day}: {lesson.title}
                          </p>
                          <div className="flex items-center gap-2 mt-1 text-xs text-zinc-500 dark:text-zinc-400">
                            {lesson.type === 'video' && <PlayCircle className="h-3 w-3" />}
                            {lesson.type === 'reading' && <FileText className="h-3 w-3" />}
                            {lesson.type === 'task' && <CheckCircle2 className="h-3 w-3" />}
                            <span className="capitalize">{lesson.type}</span>
                            <span>&bull;</span>
                            <span>{lesson.duration}</span>
                          </div>
                        </div>
                      </div>
                      {lesson.status === 'current' && (
                        <Button size="sm" className="bg-indigo-600 hover:bg-indigo-700 text-white">Start Lesson</Button>
                      )}
                      {lesson.status === 'completed' && (
                        <Button size="sm" variant="ghost" className="text-zinc-500">Review</Button>
                      )}
                    </div>
                  ))}
                </div>
              </div>
            </CardContent>
          </Card>
        </TabsContent>
        <TabsContent value="14day" className="mt-6">
          <Card>
            <CardHeader>
              <CardTitle>14 Day Starter Program</CardTitle>
              <CardDescription>A quick introduction to remote work basics.</CardDescription>
            </CardHeader>
            <CardContent>
              <p className="text-sm text-zinc-500 dark:text-zinc-400">You are currently enrolled in the 30 Day Job Ready program. Switch to this program to change your curriculum.</p>
            </CardContent>
            <CardFooter>
              <Button variant="outline">Switch Program</Button>
            </CardFooter>
          </Card>
        </TabsContent>
        <TabsContent value="90day" className="mt-6">
          <Card>
            <CardHeader>
              <CardTitle>90 Day Professional Program</CardTitle>
              <CardDescription>Comprehensive training for advanced career paths.</CardDescription>
            </CardHeader>
            <CardContent>
              <p className="text-sm text-zinc-500 dark:text-zinc-400">You are currently enrolled in the 30 Day Job Ready program. Switch to this program to change your curriculum.</p>
            </CardContent>
            <CardFooter>
              <Button variant="outline">Switch Program</Button>
            </CardFooter>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  );
}
