import React from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle, CardFooter } from '@/src/components/ui/card';
import { Button } from '@/src/components/ui/button';
import { Input } from '@/src/components/ui/input';
import { Search, MapPin, DollarSign, Briefcase, Filter, ExternalLink } from 'lucide-react';

export function Jobs() {
  const jobs = [
    {
      id: 1,
      title: 'Virtual Assistant',
      company: 'GlobalTech Solutions',
      location: 'Remote (Worldwide)',
      salary: '$40k - $55k',
      type: 'Full-time',
      match: 95,
      skills: ['Communication', 'Organization', 'Data Entry'],
      posted: '2 days ago'
    },
    {
      id: 2,
      title: 'Customer Success Representative',
      company: 'SaaS Innovators',
      location: 'Remote (US/EU Timezones)',
      salary: '$45k - $60k',
      type: 'Full-time',
      match: 88,
      skills: ['Customer Support', 'Problem Solving', 'CRM'],
      posted: '5 hours ago'
    },
    {
      id: 3,
      title: 'Data Entry Clerk',
      company: 'DataFlow Inc',
      location: 'Remote (Worldwide)',
      salary: '$30k - $45k',
      type: 'Contract',
      match: 82,
      skills: ['Typing', 'Attention to Detail', 'Excel'],
      posted: '1 week ago'
    },
    {
      id: 4,
      title: 'Junior Digital Marketer',
      company: 'Creative Agency X',
      location: 'Remote (Worldwide)',
      salary: '$45k - $65k',
      type: 'Full-time',
      match: 75,
      skills: ['Social Media', 'Content Creation', 'SEO Basics'],
      posted: '3 days ago'
    }
  ];

  return (
    <div className="space-y-8 animate-in fade-in duration-500">
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold tracking-tight text-zinc-900 dark:text-zinc-50">Global Job Finder</h1>
          <p className="text-zinc-500 dark:text-zinc-400 mt-2">Discover remote opportunities matched to your skill profile.</p>
        </div>
        <div className="flex items-center gap-2">
          <div className="relative w-full md:w-64">
            <Search className="absolute left-2.5 top-2.5 h-4 w-4 text-zinc-500 dark:text-zinc-400" />
            <Input type="search" placeholder="Search jobs..." className="pl-9 bg-white dark:bg-zinc-950" />
          </div>
          <Button variant="outline" size="icon">
            <Filter className="h-4 w-4" />
          </Button>
        </div>
      </div>

      <div className="grid gap-6">
        {jobs.map((job) => (
          <Card key={job.id} className="hover:border-indigo-300 dark:hover:border-indigo-700 transition-colors">
            <CardHeader className="pb-4">
              <div className="flex flex-col md:flex-row md:items-start justify-between gap-4">
                <div>
                  <CardTitle className="text-xl text-zinc-900 dark:text-zinc-50">{job.title}</CardTitle>
                  <CardDescription className="text-base font-medium text-indigo-600 dark:text-indigo-400 mt-1">
                    {job.company}
                  </CardDescription>
                </div>
                <div className="flex items-center gap-2">
                  <span className="inline-flex items-center rounded-full bg-green-50 px-2.5 py-0.5 text-xs font-semibold text-green-600 dark:bg-green-500/10 dark:text-green-400 border border-green-200 dark:border-green-500/20">
                    {job.match}% Match
                  </span>
                  <span className="inline-flex items-center rounded-full bg-zinc-100 px-2.5 py-0.5 text-xs font-semibold text-zinc-600 dark:bg-zinc-800 dark:text-zinc-400">
                    {job.posted}
                  </span>
                </div>
              </div>
            </CardHeader>
            <CardContent>
              <div className="flex flex-wrap gap-4 text-sm text-zinc-600 dark:text-zinc-400 mb-4">
                <div className="flex items-center gap-1.5">
                  <MapPin className="h-4 w-4" />
                  {job.location}
                </div>
                <div className="flex items-center gap-1.5">
                  <DollarSign className="h-4 w-4" />
                  {job.salary}
                </div>
                <div className="flex items-center gap-1.5">
                  <Briefcase className="h-4 w-4" />
                  {job.type}
                </div>
              </div>
              <div className="flex flex-wrap gap-2">
                {job.skills.map(skill => (
                  <span key={skill} className="inline-flex items-center rounded-md bg-zinc-50 px-2 py-1 text-xs font-medium text-zinc-600 ring-1 ring-inset ring-zinc-500/10 dark:bg-zinc-900 dark:text-zinc-400 dark:ring-zinc-400/20">
                    {skill}
                  </span>
                ))}
              </div>
            </CardContent>
            <CardFooter className="pt-0 flex justify-end">
              <Button className="gap-2 bg-indigo-600 hover:bg-indigo-700 text-white">
                Apply Now <ExternalLink className="h-4 w-4" />
              </Button>
            </CardFooter>
          </Card>
        ))}
      </div>
    </div>
  );
}
