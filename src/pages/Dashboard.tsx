import React from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/src/components/ui/card';
import { Progress } from '@/src/components/ui/progress';
import { Button } from '@/src/components/ui/button';
import { Link } from 'react-router-dom';
import { Briefcase, GraduationCap, CheckCircle2, ChevronRight } from 'lucide-react';

export function Dashboard() {
  // Mock data for the dashboard
  const skillProfile = {
    hardSkills: [
      { name: 'Data Entry', level: 'Intermediate' },
      { name: 'Customer Support', level: 'Advanced' },
    ],
    softSkills: [
      { name: 'Communication', level: 'Advanced' },
      { name: 'Problem Solving', level: 'Intermediate' },
    ],
    summary: "You have strong communication and organizational skills, making you a great fit for customer-facing and administrative roles."
  };

  const recommendedJobs = [
    { title: 'Virtual Assistant', match: 90, salary: '$40k - $55k' },
    { title: 'Customer Success Rep', match: 85, salary: '$45k - $60k' },
  ];

  return (
    <div className="space-y-8 animate-in fade-in duration-500">
      <div className="flex justify-between items-end">
        <div>
          <h1 className="text-3xl font-bold tracking-tight text-zinc-900 dark:text-zinc-50">Welcome back, Alex!</h1>
          <p className="text-zinc-500 dark:text-zinc-400 mt-2">Here's your career progress at a glance.</p>
        </div>
        <Link to="/discover">
          <Button variant="outline" className="gap-2">
            Retake Skill Discovery <ChevronRight className="w-4 h-4" />
          </Button>
        </Link>
      </div>

      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {/* Skill Profile Summary */}
        <Card className="col-span-1 lg:col-span-2">
          <CardHeader>
            <CardTitle>Your Skill Profile</CardTitle>
            <CardDescription>Based on your latest AI analysis</CardDescription>
          </CardHeader>
          <CardContent>
            <p className="text-sm text-zinc-600 dark:text-zinc-300 mb-6 bg-indigo-50 dark:bg-indigo-500/10 p-4 rounded-lg border border-indigo-100 dark:border-indigo-500/20">
              {skillProfile.summary}
            </p>
            
            <div className="grid sm:grid-cols-2 gap-6">
              <div>
                <h4 className="font-medium text-sm text-zinc-900 dark:text-zinc-50 mb-3 flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-green-500" /> Hard Skills
                </h4>
                <ul className="space-y-2">
                  {skillProfile.hardSkills.map(skill => (
                    <li key={skill.name} className="flex justify-between items-center text-sm">
                      <span className="text-zinc-600 dark:text-zinc-400">{skill.name}</span>
                      <span className="text-xs font-medium px-2 py-1 bg-zinc-100 dark:bg-zinc-800 rounded-full">{skill.level}</span>
                    </li>
                  ))}
                </ul>
              </div>
              <div>
                <h4 className="font-medium text-sm text-zinc-900 dark:text-zinc-50 mb-3 flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-green-500" /> Soft Skills
                </h4>
                <ul className="space-y-2">
                  {skillProfile.softSkills.map(skill => (
                    <li key={skill.name} className="flex justify-between items-center text-sm">
                      <span className="text-zinc-600 dark:text-zinc-400">{skill.name}</span>
                      <span className="text-xs font-medium px-2 py-1 bg-zinc-100 dark:bg-zinc-800 rounded-full">{skill.level}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Training Progress */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <GraduationCap className="w-5 h-5 text-indigo-500" />
              Bootcamp Progress
            </CardTitle>
            <CardDescription>30 Day Job Ready Program</CardDescription>
          </CardHeader>
          <CardContent className="space-y-6">
            <div>
              <div className="flex justify-between text-sm mb-2">
                <span className="font-medium">Day 12 of 30</span>
                <span className="text-zinc-500">40%</span>
              </div>
              <Progress value={40} className="h-2" />
            </div>
            
            <div className="space-y-3">
              <h4 className="text-sm font-medium">Up Next:</h4>
              <div className="p-3 rounded-md bg-zinc-50 dark:bg-zinc-800/50 border border-zinc-100 dark:border-zinc-800">
                <p className="text-sm font-medium">Mastering Email Etiquette</p>
                <p className="text-xs text-zinc-500 mt-1">Estimated time: 45 mins</p>
              </div>
            </div>
            
            <Link to="/bootcamp" className="block">
              <Button className="w-full">Continue Learning</Button>
            </Link>
          </CardContent>
        </Card>

        {/* Recommended Jobs */}
        <Card className="col-span-1 lg:col-span-3">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Briefcase className="w-5 h-5 text-indigo-500" />
              Top Career Matches
            </CardTitle>
            <CardDescription>Based on your skills and market demand</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="grid sm:grid-cols-2 gap-4">
              {recommendedJobs.map(job => (
                <div key={job.title} className="flex items-center justify-between p-4 rounded-lg border border-zinc-200 dark:border-zinc-800 hover:border-indigo-300 dark:hover:border-indigo-500/50 transition-colors">
                  <div>
                    <h4 className="font-medium text-zinc-900 dark:text-zinc-50">{job.title}</h4>
                    <p className="text-sm text-zinc-500 dark:text-zinc-400 mt-1">{job.salary}</p>
                  </div>
                  <div className="text-right">
                    <div className="inline-flex items-center justify-center w-12 h-12 rounded-full bg-green-50 dark:bg-green-500/10 text-green-600 dark:text-green-400 font-bold text-sm border border-green-200 dark:border-green-500/20">
                      {job.match}%
                    </div>
                    <p className="text-xs text-zinc-500 mt-1">Match</p>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
