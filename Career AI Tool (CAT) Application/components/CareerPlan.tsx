import React, { useState } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from './ui/card';
import { Button } from './ui/button';
import { Badge } from './ui/badge';
import { Progress } from './ui/progress';
import { Tabs, TabsContent, TabsList, TabsTrigger } from './ui/tabs';
import { 
  Target, 
  TrendingUp, 
  Calendar, 
  Award, 
  Book, 
  Users,
  CheckCircle,
  Clock,
  DollarSign,
  MapPin,
  ArrowRight,
  Plus
} from 'lucide-react';

export function CareerPlan() {
  const [selectedPath, setSelectedPath] = useState('senior-engineer');

  const careerPaths = [
    {
      id: 'senior-engineer',
      title: 'Senior Software Engineer',
      currentRole: 'Software Engineer',
      timeline: '2-3 years',
      salaryRange: '$120k - $180k',
      probability: 85,
      requirements: [
        'Advanced React/TypeScript skills',
        'System design knowledge',
        'Leadership experience',
        'Cloud platform expertise'
      ]
    },
    {
      id: 'tech-lead',
      title: 'Technical Lead',
      currentRole: 'Software Engineer',
      timeline: '3-4 years',
      salaryRange: '$140k - $200k',
      probability: 72,
      requirements: [
        'Team leadership skills',
        'Architecture design',
        'Mentoring experience',
        'Project management'
      ]
    },
    {
      id: 'product-manager',
      title: 'Product Manager',
      currentRole: 'Software Engineer',
      timeline: '2-3 years',
      salaryRange: '$110k - $160k',
      probability: 68,
      requirements: [
        'Product strategy knowledge',
        'User research skills',
        'Data analysis',
        'Business acumen'
      ]
    }
  ];

  const skillGaps = [
    {
      skill: 'System Design',
      currentLevel: 3,
      targetLevel: 5,
      priority: 'High',
      timeToAcquire: '6 months',
      resources: ['System Design Interview Book', 'Online Courses', 'Practice Problems']
    },
    {
      skill: 'Leadership',
      currentLevel: 2,
      targetLevel: 4,
      priority: 'High',
      timeToAcquire: '8 months',
      resources: ['Leadership Training', 'Mentoring Others', 'Leading Small Projects']
    },
    {
      skill: 'Cloud Architecture',
      currentLevel: 2,
      targetLevel: 4,
      priority: 'Medium',
      timeToAcquire: '4 months',
      resources: ['AWS Certification', 'Hands-on Projects', 'Documentation']
    }
  ];

  const roadmapSteps = [
    {
      phase: 'Phase 1 (Months 1-6)',
      title: 'Foundation Building',
      status: 'in-progress',
      tasks: [
        { task: 'Complete System Design Course', completed: true },
        { task: 'Lead a small team project', completed: false },
        { task: 'Get AWS Certification', completed: false },
        { task: 'Start mentoring junior developers', completed: true }
      ]
    },
    {
      phase: 'Phase 2 (Months 7-12)',
      title: 'Skill Development',
      status: 'upcoming',
      tasks: [
        { task: 'Design and implement major feature', completed: false },
        { task: 'Present at team tech talks', completed: false },
        { task: 'Complete leadership training', completed: false },
        { task: 'Contribute to architecture decisions', completed: false }
      ]
    },
    {
      phase: 'Phase 3 (Months 13-18)',
      title: 'Leadership & Impact',
      status: 'upcoming',
      tasks: [
        { task: 'Lead cross-functional project', completed: false },
        { task: 'Interview and hire team members', completed: false },
        { task: 'Drive technical strategy', completed: false },
        { task: 'Seek promotion to Senior Engineer', completed: false }
      ]
    }
  ];

  const getPriorityColor = (priority: string) => {
    switch (priority) {
      case 'High': return 'bg-red-100 text-red-800 border-red-200';
      case 'Medium': return 'bg-yellow-100 text-yellow-800 border-yellow-200';
      case 'Low': return 'bg-green-100 text-green-800 border-green-200';
      default: return 'bg-gray-100 text-gray-800 border-gray-200';
    }
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'in-progress': return 'text-blue-600';
      case 'completed': return 'text-green-600';
      case 'upcoming': return 'text-gray-600';
      default: return 'text-gray-600';
    }
  };

  return (
    <div className="space-y-6">
      <Tabs defaultValue="paths" className="space-y-6">
        <TabsList className="grid w-full grid-cols-4">
          <TabsTrigger value="paths">Career Paths</TabsTrigger>
          <TabsTrigger value="skills">Skill Gaps</TabsTrigger>
          <TabsTrigger value="roadmap">Roadmap</TabsTrigger>
          <TabsTrigger value="progress">Progress</TabsTrigger>
        </TabsList>

        <TabsContent value="paths" className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle>Recommended Career Paths</CardTitle>
              <CardDescription>
                AI-powered career path recommendations based on your profile
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {careerPaths.map((path) => (
                  <Card 
                    key={path.id} 
                    className={`cursor-pointer transition-all ${selectedPath === path.id ? 'ring-2 ring-primary' : ''}`}
                    onClick={() => setSelectedPath(path.id)}
                  >
                    <CardContent className="p-6">
                      <div className="flex justify-between items-start mb-4">
                        <div>
                          <h3 className="font-semibold text-lg">{path.title}</h3>
                          <p className="text-sm text-muted-foreground">
                            From {path.currentRole}
                          </p>
                        </div>
                        <Badge variant="secondary" className="text-green-700 border-green-200">
                          {path.probability}% Match
                        </Badge>
                      </div>

                      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-4">
                        <div className="flex items-center space-x-2">
                          <Calendar className="h-4 w-4 text-muted-foreground" />
                          <span className="text-sm">{path.timeline}</span>
                        </div>
                        <div className="flex items-center space-x-2">
                          <DollarSign className="h-4 w-4 text-muted-foreground" />
                          <span className="text-sm">{path.salaryRange}</span>
                        </div>
                        <div className="flex items-center space-x-2">
                          <Target className="h-4 w-4 text-muted-foreground" />
                          <span className="text-sm">{path.requirements.length} skills needed</span>
                        </div>
                      </div>

                      <div>
                        <p className="text-sm font-medium mb-2">Key Requirements:</p>
                        <div className="flex flex-wrap gap-2">
                          {path.requirements.slice(0, 3).map((req, index) => (
                            <Badge key={index} variant="outline" className="text-xs">
                              {req}
                            </Badge>
                          ))}
                          {path.requirements.length > 3 && (
                            <Badge variant="outline" className="text-xs">
                              +{path.requirements.length - 3} more
                            </Badge>
                          )}
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="skills" className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle>Skill Gap Analysis</CardTitle>
              <CardDescription>
                Skills you need to develop for your target role
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-6">
                {skillGaps.map((skill, index) => (
                  <div key={index} className="border rounded-lg p-4">
                    <div className="flex justify-between items-start mb-4">
                      <div>
                        <h3 className="font-medium">{skill.skill}</h3>
                        <p className="text-sm text-muted-foreground">
                          Current: Level {skill.currentLevel} → Target: Level {skill.targetLevel}
                        </p>
                      </div>
                      <div className="flex space-x-2">
                        <Badge className={getPriorityColor(skill.priority)}>
                          {skill.priority}
                        </Badge>
                        <Badge variant="outline">
                          <Clock className="h-3 w-3 mr-1" />
                          {skill.timeToAcquire}
                        </Badge>
                      </div>
                    </div>

                    <div className="mb-4">
                      <div className="flex justify-between text-sm mb-1">
                        <span>Progress</span>
                        <span>{skill.currentLevel}/{skill.targetLevel}</span>
                      </div>
                      <Progress value={(skill.currentLevel / skill.targetLevel) * 100} />
                    </div>

                    <div>
                      <p className="text-sm font-medium mb-2">Learning Resources:</p>
                      <div className="flex flex-wrap gap-2">
                        {skill.resources.map((resource, idx) => (
                          <Badge key={idx} variant="outline" className="text-xs">
                            <Book className="h-3 w-3 mr-1" />
                            {resource}
                          </Badge>
                        ))}
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="roadmap" className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle>Development Roadmap</CardTitle>
              <CardDescription>
                Your personalized path to Senior Software Engineer
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-6">
                {roadmapSteps.map((phase, index) => (
                  <div key={index} className="relative">
                    {index < roadmapSteps.length - 1 && (
                      <div className="absolute left-4 top-12 w-0.5 h-16 bg-border" />
                    )}
                    
                    <div className="flex items-start space-x-4">
                      <div className={`w-8 h-8 rounded-full border-2 flex items-center justify-center ${
                        phase.status === 'completed' ? 'bg-green-500 border-green-500' :
                        phase.status === 'in-progress' ? 'bg-blue-500 border-blue-500' :
                        'bg-background border-border'
                      }`}>
                        {phase.status === 'completed' ? (
                          <CheckCircle className="h-4 w-4 text-white" />
                        ) : (
                          <span className={`text-xs font-bold ${getStatusColor(phase.status)}`}>
                            {index + 1}
                          </span>
                        )}
                      </div>

                      <div className="flex-1">
                        <div className="flex justify-between items-center mb-2">
                          <h3 className="font-medium">{phase.title}</h3>
                          <Badge variant="outline">{phase.phase}</Badge>
                        </div>

                        <div className="space-y-2">
                          {phase.tasks.map((task, taskIndex) => (
                            <div key={taskIndex} className="flex items-center space-x-2 text-sm">
                              <CheckCircle 
                                className={`h-4 w-4 ${
                                  task.completed ? 'text-green-500' : 'text-gray-300'
                                }`} 
                              />
                              <span className={task.completed ? 'line-through text-muted-foreground' : ''}>
                                {task.task}
                              </span>
                            </div>
                          ))}
                        </div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="progress" className="space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <Card>
              <CardHeader>
                <CardTitle>Overall Progress</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  <div className="text-center">
                    <div className="text-3xl font-bold text-blue-600">32%</div>
                    <p className="text-sm text-muted-foreground">Complete</p>
                    <Progress value={32} className="mt-2" />
                  </div>

                  <div className="space-y-3">
                    <div className="flex justify-between">
                      <span className="text-sm">Skills Developed</span>
                      <span className="text-sm font-medium">3/8</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-sm">Milestones Achieved</span>
                      <span className="text-sm font-medium">2/12</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-sm">Estimated Time Remaining</span>
                      <span className="text-sm font-medium">14 months</span>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>Recent Achievements</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  <div className="flex items-center space-x-3">
                    <Award className="h-4 w-4 text-yellow-500" />
                    <div>
                      <p className="text-sm font-medium">Completed System Design Course</p>
                      <p className="text-xs text-muted-foreground">2 days ago</p>
                    </div>
                  </div>
                  <div className="flex items-center space-x-3">
                    <Users className="h-4 w-4 text-blue-500" />
                    <div>
                      <p className="text-sm font-medium">Started Mentoring Program</p>
                      <p className="text-xs text-muted-foreground">1 week ago</p>
                    </div>
                  </div>
                  <div className="flex items-center space-x-3">
                    <TrendingUp className="h-4 w-4 text-green-500" />
                    <div>
                      <p className="text-sm font-medium">Increased Technical Skills Rating</p>
                      <p className="text-xs text-muted-foreground">2 weeks ago</p>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>

          <Card>
            <CardHeader>
              <CardTitle>Next Steps</CardTitle>
              <CardDescription>
                Recommended actions to accelerate your career growth
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                <div className="flex items-center justify-between p-4 border rounded-lg">
                  <div className="flex items-center space-x-3">
                    <Target className="h-5 w-5 text-primary" />
                    <div>
                      <h3 className="font-medium">Lead a team project</h3>
                      <p className="text-sm text-muted-foreground">
                        Volunteer to lead the next sprint planning
                      </p>
                    </div>
                  </div>
                  <Button size="sm">
                    Start
                    <ArrowRight className="h-3 w-3 ml-1" />
                  </Button>
                </div>

                <div className="flex items-center justify-between p-4 border rounded-lg">
                  <div className="flex items-center space-x-3">
                    <Book className="h-5 w-5 text-primary" />
                    <div>
                      <h3 className="font-medium">Get AWS Certification</h3>
                      <p className="text-sm text-muted-foreground">
                        Sign up for AWS Solutions Architect course
                      </p>
                    </div>
                  </div>
                  <Button size="sm" variant="outline">
                    Learn More
                  </Button>
                </div>
              </div>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  );
}