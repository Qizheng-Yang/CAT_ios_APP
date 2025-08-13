import React, { useState } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from './ui/card';
import { Button } from './ui/button';
import { Input } from './ui/input';
import { Badge } from './ui/badge';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from './ui/select';
import { 
  Search, 
  MapPin, 
  DollarSign, 
  Clock, 
  Star, 
  Filter,
  Bookmark,
  ExternalLink,
  SlidersHorizontal
} from 'lucide-react';

interface Job {
  id: number;
  title: string;
  company: string;
  location: string;
  salary: string;
  type: string;
  match: number;
  posted: string;
  description: string;
}

interface JobSearchProps {
  jobs: Job[];
}

export function JobSearch({ jobs }: JobSearchProps) {
  const [searchTerm, setSearchTerm] = useState('');
  const [locationFilter, setLocationFilter] = useState('');
  const [jobTypeFilter, setJobTypeFilter] = useState('');
  const [savedJobs, setSavedJobs] = useState<number[]>([]);
  const [showFilters, setShowFilters] = useState(false);

  const filteredJobs = jobs.filter(job => {
    const matchesSearch = job.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         job.company.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesLocation = !locationFilter || job.location.includes(locationFilter);
    const matchesType = !jobTypeFilter || job.type === jobTypeFilter;
    
    return matchesSearch && matchesLocation && matchesType;
  });

  const toggleSaveJob = (jobId: number) => {
    setSavedJobs(prev => 
      prev.includes(jobId) 
        ? prev.filter(id => id !== jobId)
        : [...prev, jobId]
    );
  };

  const getMatchColor = (match: number) => {
    if (match >= 90) return 'text-green-600 border-green-200 bg-green-50';
    if (match >= 80) return 'text-blue-600 border-blue-200 bg-blue-50';
    if (match >= 70) return 'text-yellow-600 border-yellow-200 bg-yellow-50';
    return 'text-gray-600 border-gray-200 bg-gray-50';
  };

  return (
    <div className="space-y-4">
      {/* Search Bar */}
      <div className="sticky top-0 bg-background/80 backdrop-blur-sm pb-4 -mx-4 px-4 pt-4 z-10">
        <div className="relative mb-3">
          <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" />
          <Input
            placeholder="Search jobs or companies..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="pl-10 pr-12 bg-card"
          />
          <Button
            variant="ghost"
            size="sm"
            className="absolute right-2 top-1/2 transform -translate-y-1/2 p-1"
            onClick={() => setShowFilters(!showFilters)}
          >
            <SlidersHorizontal className="h-4 w-4" />
          </Button>
        </div>

        {/* Filters */}
        {showFilters && (
          <div className="space-y-2">
            <Select value={locationFilter} onValueChange={setLocationFilter}>
              <SelectTrigger className="bg-card">
                <SelectValue placeholder="Location" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="">All Locations</SelectItem>
                <SelectItem value="San Francisco">San Francisco</SelectItem>
                <SelectItem value="New York">New York</SelectItem>
                <SelectItem value="Remote">Remote</SelectItem>
                <SelectItem value="Seattle">Seattle</SelectItem>
              </SelectContent>
            </Select>

            <Select value={jobTypeFilter} onValueChange={setJobTypeFilter}>
              <SelectTrigger className="bg-card">
                <SelectValue placeholder="Job Type" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="">All Types</SelectItem>
                <SelectItem value="Full-time">Full-time</SelectItem>
                <SelectItem value="Part-time">Part-time</SelectItem>
                <SelectItem value="Contract">Contract</SelectItem>
                <SelectItem value="Freelance">Freelance</SelectItem>
              </SelectContent>
            </Select>
          </div>
        )}

        <div className="flex justify-between items-center mt-3">
          <p className="text-sm text-muted-foreground">
            {filteredJobs.length} jobs found
          </p>
          <Select defaultValue="match">
            <SelectTrigger className="w-32 bg-card">
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="match">Best Match</SelectItem>
              <SelectItem value="recent">Most Recent</SelectItem>
              <SelectItem value="salary">Highest Salary</SelectItem>
            </SelectContent>
          </Select>
        </div>
      </div>

      {/* Job Results */}
      <div className="space-y-4">
        {filteredJobs.map((job) => (
          <Card key={job.id} className="hover:shadow-md transition-shadow border-border/50">
            <CardContent className="p-4">
              {/* Job Header */}
              <div className="flex justify-between items-start mb-3">
                <div className="flex-1 mr-3">
                  <div className="flex items-start justify-between mb-2">
                    <h3 className="font-semibold text-base leading-tight">{job.title}</h3>
                    <Button
                      variant="ghost"
                      size="sm"
                      onClick={() => toggleSaveJob(job.id)}
                      className={`p-1 ${savedJobs.includes(job.id) ? 'text-blue-600' : 'text-muted-foreground'}`}
                    >
                      <Bookmark className={`h-4 w-4 ${savedJobs.includes(job.id) ? 'fill-current' : ''}`} />
                    </Button>
                  </div>
                  
                  <p className="text-sm text-muted-foreground mb-3">{job.company}</p>
                  
                  <div className="flex items-center space-x-1 mb-2">
                    <Badge 
                      variant="outline" 
                      className={`text-xs ${getMatchColor(job.match)}`}
                    >
                      <Star className="h-3 w-3 mr-1" />
                      {job.match}% Match
                    </Badge>
                    <Badge variant="outline" className="text-xs">{job.type}</Badge>
                  </div>
                </div>
              </div>

              {/* Job Details */}
              <div className="grid grid-cols-2 gap-2 text-xs text-muted-foreground mb-4">
                <div className="flex items-center space-x-1">
                  <MapPin className="h-3 w-3" />
                  <span className="truncate">{job.location}</span>
                </div>
                <div className="flex items-center space-x-1">
                  <Clock className="h-3 w-3" />
                  <span>{job.posted}</span>
                </div>
                <div className="flex items-center space-x-1 col-span-2">
                  <DollarSign className="h-3 w-3" />
                  <span>{job.salary}</span>
                </div>
              </div>
              
              <p className="text-sm text-muted-foreground line-clamp-2 mb-4">
                {job.description}
              </p>

              {/* Skills Match */}
              <div className="mb-4">
                <p className="text-xs text-muted-foreground mb-2">Skills Match:</p>
                <div className="flex flex-wrap gap-1">
                  <Badge variant="secondary" className="text-xs">React</Badge>
                  <Badge variant="secondary" className="text-xs">JavaScript</Badge>
                  <Badge variant="outline" className="text-xs">Python</Badge>
                  <Badge variant="outline" className="text-xs">AWS</Badge>
                </div>
              </div>

              {/* Action Buttons */}
              <div className="flex space-x-2">
                <Button size="sm" className="flex-1">
                  Apply Now
                </Button>
                <Button size="sm" variant="outline" className="px-3">
                  <ExternalLink className="h-4 w-4" />
                </Button>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      {/* Load More */}
      <div className="text-center py-4">
        <Button variant="outline" className="w-full">
          Load More Jobs
        </Button>
      </div>
    </div>
  );
}