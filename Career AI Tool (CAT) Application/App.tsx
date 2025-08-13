import React, { useState } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from './components/ui/card';
import { Button } from './components/ui/button';
import { Badge } from './components/ui/badge';
import { Progress } from './components/ui/progress';
import { Avatar, AvatarFallback, AvatarImage } from './components/ui/avatar';
import { 
  Search, 
  User, 
  FileText, 
  MessageSquare, 
  Target, 
  Briefcase,
  Star,
  MapPin,
  Clock,
  DollarSign,
  TrendingUp,
  BookOpen,
  CheckCircle,
  Bell,
  Settings
} from 'lucide-react';
import { JobSearch } from './components/JobSearch';
import { Profile } from './components/Profile';
import { ResumeAnalysis } from './components/ResumeAnalysis';
import { InterviewPrep } from './components/InterviewPrep';
import { CareerPlan } from './components/CareerPlan';

export default function App() {
  const [activeTab, setActiveTab] = useState('dashboard');

  const mockJobs = [
    {
      id: 1,
      title: 'Senior Software Engineer',
      company: 'TechCorp',
      location: 'San Francisco, CA',
      salary: '$120k - $180k',
      type: 'Full-time',
      match: 92,
      posted: '2 days ago',
      description: 'We are looking for a senior software engineer to join our growing team...'
    },
    {
      id: 2,
      title: 'Product Manager',
      company: 'StartupXYZ',
      location: 'Remote',
      salary: '$100k - $140k',
      type: 'Full-time',
      match: 87,
      posted: '1 week ago',
      description: 'Lead product strategy and development for our mobile application...'
    },
    {
      id: 3,
      title: 'UX Designer',
      company: 'Design Studio',
      location: 'New York, NY',
      salary: '$80k - $120k',
      type: 'Contract',
      match: 78,
      posted: '3 days ago',
      description: 'Create beautiful and intuitive user experiences for web and mobile...'
    }
  ];

  const userProfile = {
    name: 'Alex Johnson',
    title: 'Software Engineer',
    location: 'San Francisco, CA',
    email: 'alex.johnson@email.com',
    avatar: '',
    skills: ['React', 'JavaScript', 'Python', 'Node.js', 'AWS'],
    experience: '5 years',
    profileCompletion: 85
  };

  const renderContent = () => {
    switch (activeTab) {
      case 'jobs':
        return <JobSearch jobs={mockJobs} />;
      case 'profile':
        return <Profile profile={userProfile} />;
      case 'resume':
        return <ResumeAnalysis />;
      case 'interview':
        return <InterviewPrep />;
      case 'career':
        return <CareerPlan />;
      default:
        return (
          <div className="space-y-4">
            {/* Welcome Section */}
            <div className="bg-gradient-to-r from-blue-500 to-purple-600 rounded-xl p-6 text-white">
              <div className="flex items-center justify-between mb-4">
                <div>
                  <h1 className="text-xl font-semibold">Good morning, Alex! 👋</h1>
                  <p className="text-blue-100 text-sm">Ready to advance your career?</p>
                </div>
                <Button variant="secondary" size="sm" className="bg-white/20 text-white border-white/30 hover:bg-white/30">
                  <Bell className="h-4 w-4" />
                </Button>
              </div>
              
              <div className="bg-white/20 rounded-lg p-4">
                <div className="flex justify-between items-center mb-2">
                  <span className="text-sm">Profile Strength</span>
                  <span className="text-sm font-medium">{userProfile.profileCompletion}%</span>
                </div>
                <Progress value={userProfile.profileCompletion} className="bg-white/30" />
              </div>
            </div>

            {/* Stats Cards */}
            <div className="grid grid-cols-2 gap-3">
              <Card className="bg-gradient-to-br from-green-50 to-green-100 border-green-200">
                <CardContent className="p-4 text-center">
                  <div className="text-2xl font-bold text-green-600 mb-1">24</div>
                  <div className="text-xs text-green-700">Job Matches</div>
                </CardContent>
              </Card>
              
              <Card className="bg-gradient-to-br from-blue-50 to-blue-100 border-blue-200">
                <CardContent className="p-4 text-center">
                  <div className="text-2xl font-bold text-blue-600 mb-1">8</div>
                  <div className="text-xs text-blue-700">Applications</div>
                </CardContent>
              </Card>
            </div>

            {/* Top Job Matches */}
            <Card>
              <CardHeader className="pb-3">
                <div className="flex justify-between items-center">
                  <CardTitle className="text-lg">Top Matches</CardTitle>
                  <Button variant="ghost" size="sm" onClick={() => setActiveTab('jobs')}>
                    View All
                  </Button>
                </div>
              </CardHeader>
              <CardContent className="pt-0">
                <div className="space-y-3">
                  {mockJobs.slice(0, 2).map((job) => (
                    <Card key={job.id} className="border border-border/50">
                      <CardContent className="p-4">
                        <div className="flex justify-between items-start mb-3">
                          <div className="flex-1 mr-3">
                            <h3 className="font-medium text-base leading-tight mb-1">{job.title}</h3>
                            <p className="text-sm text-muted-foreground mb-2">{job.company}</p>
                            <div className="flex items-center space-x-3 text-xs text-muted-foreground">
                              <span className="flex items-center space-x-1">
                                <MapPin className="h-3 w-3" />
                                <span>{job.location}</span>
                              </span>
                              <span className="flex items-center space-x-1">
                                <DollarSign className="h-3 w-3" />
                                <span>$120k+</span>
                              </span>
                            </div>
                          </div>
                          <div className="text-right">
                            <Badge variant="secondary" className="mb-2 text-xs">
                              <Star className="h-3 w-3 mr-1" />
                              {job.match}%
                            </Badge>
                            <div className="text-xs text-muted-foreground">{job.posted}</div>
                          </div>
                        </div>
                        <Button size="sm" className="w-full">
                          View Details
                        </Button>
                      </CardContent>
                    </Card>
                  ))}
                </div>
              </CardContent>
            </Card>

            {/* Quick Actions */}
            <Card>
              <CardHeader className="pb-3">
                <CardTitle className="text-lg">Quick Actions</CardTitle>
              </CardHeader>
              <CardContent className="pt-0">
                <div className="grid grid-cols-2 gap-3">
                  <Button 
                    variant="outline" 
                    className="h-20 flex flex-col space-y-2 bg-gradient-to-br from-purple-50 to-purple-100 border-purple-200"
                    onClick={() => setActiveTab('resume')}
                  >
                    <FileText className="h-6 w-6 text-purple-600" />
                    <span className="text-xs text-purple-700">Resume Check</span>
                  </Button>

                  <Button 
                    variant="outline" 
                    className="h-20 flex flex-col space-y-2 bg-gradient-to-br from-orange-50 to-orange-100 border-orange-200"
                    onClick={() => setActiveTab('interview')}
                  >
                    <MessageSquare className="h-6 w-6 text-orange-600" />
                    <span className="text-xs text-orange-700">Interview Prep</span>
                  </Button>

                  <Button 
                    variant="outline" 
                    className="h-20 flex flex-col space-y-2 bg-gradient-to-br from-teal-50 to-teal-100 border-teal-200"
                    onClick={() => setActiveTab('career')}
                  >
                    <Target className="h-6 w-6 text-teal-600" />
                    <span className="text-xs text-teal-700">Career Path</span>
                  </Button>

                  <Button 
                    variant="outline" 
                    className="h-20 flex flex-col space-y-2 bg-gradient-to-br from-indigo-50 to-indigo-100 border-indigo-200"
                    onClick={() => setActiveTab('profile')}
                  >
                    <User className="h-6 w-6 text-indigo-600" />
                    <span className="text-xs text-indigo-700">Edit Profile</span>
                  </Button>
                </div>
              </CardContent>
            </Card>

            {/* Recent Activity */}
            <Card>
              <CardHeader className="pb-3">
                <CardTitle className="text-lg">Recent Activity</CardTitle>
              </CardHeader>
              <CardContent className="pt-0">
                <div className="space-y-3">
                  <div className="flex items-center space-x-3">
                    <div className="w-8 h-8 bg-green-100 rounded-full flex items-center justify-center">
                      <CheckCircle className="h-4 w-4 text-green-600" />
                    </div>
                    <div className="flex-1">
                      <p className="text-sm font-medium">Profile updated</p>
                      <p className="text-xs text-muted-foreground">Added 3 new skills</p>
                    </div>
                    <span className="text-xs text-muted-foreground">2h ago</span>
                  </div>
                  
                  <div className="flex items-center space-x-3">
                    <div className="w-8 h-8 bg-blue-100 rounded-full flex items-center justify-center">
                      <FileText className="h-4 w-4 text-blue-600" />
                    </div>
                    <div className="flex-1">
                      <p className="text-sm font-medium">Resume analyzed</p>
                      <p className="text-xs text-muted-foreground">Score improved by 8%</p>
                    </div>
                    <span className="text-xs text-muted-foreground">1d ago</span>
                  </div>
                  
                  <div className="flex items-center space-x-3">
                    <div className="w-8 h-8 bg-purple-100 rounded-full flex items-center justify-center">
                      <Star className="h-4 w-4 text-purple-600" />
                    </div>
                    <div className="flex-1">
                      <p className="text-sm font-medium">New job match</p>
                      <p className="text-xs text-muted-foreground">92% compatibility</p>
                    </div>
                    <span className="text-xs text-muted-foreground">2d ago</span>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        );
    }
  };

  const getTabIcon = (tab: string) => {
    switch (tab) {
      case 'dashboard': return TrendingUp;
      case 'jobs': return Search;
      case 'resume': return FileText;
      case 'interview': return MessageSquare;
      case 'career': return Target;
      case 'profile': return User;
      default: return TrendingUp;
    }
  };

  const getTabLabel = (tab: string) => {
    switch (tab) {
      case 'dashboard': return 'Home';
      case 'jobs': return 'Jobs';
      case 'resume': return 'Resume';
      case 'interview': return 'Interview';
      case 'career': return 'Career';
      case 'profile': return 'Profile';
      default: return 'Home';
    }
  };

  return (
    <div className="min-h-screen bg-background">
      {/* iPhone-style Status Bar */}
      <div className="h-11 bg-black flex justify-center items-center">
        <div className="text-white text-sm font-medium">9:41</div>
      </div>

      {/* Navigation Bar */}
      <header className="bg-card border-b border-border/50 px-4 py-3">
        <div className="flex justify-between items-center">
          <div className="flex items-center space-x-3">
            <div className="bg-primary text-primary-foreground rounded-xl p-2">
              <Briefcase className="h-5 w-5" />
            </div>
            <div>
              <h1 className="text-lg font-semibold">Career AI</h1>
              <p className="text-xs text-muted-foreground">Your career guide</p>
            </div>
          </div>
          <div className="flex items-center space-x-2">
            <Button variant="ghost" size="sm" className="p-2">
              <Bell className="h-5 w-5" />
            </Button>
            <Avatar className="h-8 w-8">
              <AvatarFallback className="text-xs">
                {userProfile.name.split(' ').map(n => n[0]).join('')}
              </AvatarFallback>
            </Avatar>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="pb-20">
        <div className="p-4">
          {renderContent()}
        </div>
      </main>

      {/* Bottom Tab Navigation */}
      <div className="fixed bottom-0 left-0 right-0 bg-card border-t border-border/50">
        <div className="safe-area-inset-bottom">
          <div className="flex justify-around items-center py-2">
            {['dashboard', 'jobs', 'resume', 'interview', 'career', 'profile'].map((tab) => {
              const Icon = getTabIcon(tab);
              const isActive = activeTab === tab;
              
              return (
                <button
                  key={tab}
                  onClick={() => setActiveTab(tab)}
                  className={`flex flex-col items-center justify-center py-2 px-3 rounded-lg min-w-0 transition-colors ${
                    isActive 
                      ? 'text-primary bg-primary/10' 
                      : 'text-muted-foreground hover:text-foreground'
                  }`}
                >
                  <Icon className="h-5 w-5 mb-1" />
                  <span className="text-xs font-medium truncate">
                    {getTabLabel(tab)}
                  </span>
                </button>
              );
            })}
          </div>
        </div>
      </div>

      {/* iOS-style Home Indicator */}
      <div className="fixed bottom-1 left-1/2 transform -translate-x-1/2 w-32 h-1 bg-black/30 rounded-full"></div>
    </div>
  );
}