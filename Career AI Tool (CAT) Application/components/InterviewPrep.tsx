import React, { useState } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from './ui/card';
import { Button } from './ui/button';
import { Badge } from './ui/badge';
import { Progress } from './ui/progress';
import { Tabs, TabsContent, TabsList, TabsTrigger } from './ui/tabs';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from './ui/select';
import { 
  Play, 
  Pause, 
  RotateCcw, 
  MessageSquare, 
  Clock, 
  Star,
  Mic,
  Video,
  CheckCircle,
  Target,
  TrendingUp,
  BookOpen
} from 'lucide-react';

export function InterviewPrep() {
  const [selectedRole, setSelectedRole] = useState('');
  const [selectedLevel, setSelectedLevel] = useState('');
  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [isRecording, setIsRecording] = useState(false);
  const [sessionActive, setSessionActive] = useState(false);

  const interviewQuestions = {
    behavioral: [
      {
        question: "Tell me about a time when you had to work with a difficult team member.",
        tips: "Use the STAR method: Situation, Task, Action, Result",
        difficulty: "Medium",
        category: "Teamwork"
      },
      {
        question: "Describe a challenging project you've worked on and how you overcame obstacles.",
        tips: "Focus on problem-solving skills and your specific contributions",
        difficulty: "Medium",
        category: "Problem Solving"
      },
      {
        question: "Why do you want to work for our company?",
        tips: "Research the company values and connect them to your career goals",
        difficulty: "Easy",
        category: "Motivation"
      }
    ],
    technical: [
      {
        question: "Explain the difference between React hooks and class components.",
        tips: "Cover lifecycle methods, state management, and performance implications",
        difficulty: "Medium",
        category: "React"
      },
      {
        question: "How would you optimize a slow database query?",
        tips: "Discuss indexing, query optimization, and caching strategies",
        difficulty: "Hard",
        category: "Database"
      },
      {
        question: "What is the time complexity of common sorting algorithms?",
        tips: "Compare merge sort, quick sort, and bubble sort with examples",
        difficulty: "Medium",
        category: "Algorithms"
      }
    ],
    situational: [
      {
        question: "How would you handle a situation where you disagree with your manager's technical decision?",
        tips: "Show diplomacy while maintaining technical integrity",
        difficulty: "Hard",
        category: "Leadership"
      },
      {
        question: "What would you do if you discovered a security vulnerability in production?",
        tips: "Outline immediate response, communication, and prevention steps",
        difficulty: "Hard",
        category: "Crisis Management"
      }
    ]
  };

  const mockSessions = [
    {
      date: '2024-01-15',
      role: 'Senior Software Engineer',
      duration: '45 min',
      score: 82,
      questions: 12
    },
    {
      date: '2024-01-10',
      role: 'Product Manager',
      duration: '30 min',
      score: 75,
      questions: 8
    }
  ];

  const startSession = () => {
    setSessionActive(true);
    setCurrentQuestion(0);
  };

  const nextQuestion = () => {
    setCurrentQuestion(prev => prev + 1);
  };

  const toggleRecording = () => {
    setIsRecording(!isRecording);
  };

  const getDifficultyColor = (difficulty: string) => {
    switch (difficulty) {
      case 'Easy': return 'bg-green-100 text-green-800 border-green-200';
      case 'Medium': return 'bg-yellow-100 text-yellow-800 border-yellow-200';
      case 'Hard': return 'bg-red-100 text-red-800 border-red-200';
      default: return 'bg-gray-100 text-gray-800 border-gray-200';
    }
  };

  return (
    <div className="space-y-6">
      <Tabs defaultValue="practice" className="space-y-6">
        <TabsList className="grid w-full grid-cols-4">
          <TabsTrigger value="practice">Practice</TabsTrigger>
          <TabsTrigger value="questions">Question Bank</TabsTrigger>
          <TabsTrigger value="sessions">Mock Sessions</TabsTrigger>
          <TabsTrigger value="analytics">Analytics</TabsTrigger>
        </TabsList>

        <TabsContent value="practice" className="space-y-6">
          {!sessionActive ? (
            <>
              {/* Setup Interview Session */}
              <Card>
                <CardHeader>
                  <CardTitle>Practice Interview</CardTitle>
                  <CardDescription>
                    Set up a personalized interview practice session
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-6">
                    <div>
                      <label className="text-sm font-medium mb-2 block">Job Role</label>
                      <Select value={selectedRole} onValueChange={setSelectedRole}>
                        <SelectTrigger>
                          <SelectValue placeholder="Select job role" />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="software-engineer">Software Engineer</SelectItem>
                          <SelectItem value="product-manager">Product Manager</SelectItem>
                          <SelectItem value="data-scientist">Data Scientist</SelectItem>
                          <SelectItem value="designer">UX Designer</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>

                    <div>
                      <label className="text-sm font-medium mb-2 block">Experience Level</label>
                      <Select value={selectedLevel} onValueChange={setSelectedLevel}>
                        <SelectTrigger>
                          <SelectValue placeholder="Select level" />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="entry">Entry Level</SelectItem>
                          <SelectItem value="mid">Mid Level</SelectItem>
                          <SelectItem value="senior">Senior Level</SelectItem>
                          <SelectItem value="lead">Lead/Principal</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
                    <Card className="p-4 cursor-pointer hover:shadow-md transition-shadow border-primary">
                      <div className="text-center">
                        <MessageSquare className="h-8 w-8 mx-auto mb-2 text-primary" />
                        <h3 className="font-medium">Behavioral</h3>
                        <p className="text-sm text-muted-foreground">8 questions</p>
                      </div>
                    </Card>

                    <Card className="p-4 cursor-pointer hover:shadow-md transition-shadow">
                      <div className="text-center">
                        <Target className="h-8 w-8 mx-auto mb-2 text-muted-foreground" />
                        <h3 className="font-medium">Technical</h3>
                        <p className="text-sm text-muted-foreground">12 questions</p>
                      </div>
                    </Card>

                    <Card className="p-4 cursor-pointer hover:shadow-md transition-shadow">
                      <div className="text-center">
                        <TrendingUp className="h-8 w-8 mx-auto mb-2 text-muted-foreground" />
                        <h3 className="font-medium">Situational</h3>
                        <p className="text-sm text-muted-foreground">6 questions</p>
                      </div>
                    </Card>
                  </div>

                  <Button 
                    onClick={startSession} 
                    className="w-full"
                    disabled={!selectedRole || !selectedLevel}
                  >
                    <Play className="h-4 w-4 mr-2" />
                    Start Practice Session
                  </Button>
                </CardContent>
              </Card>

              {/* Recent Sessions */}
              <Card>
                <CardHeader>
                  <CardTitle>Recent Practice Sessions</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-3">
                    {mockSessions.map((session, index) => (
                      <div key={index} className="flex items-center justify-between p-3 border rounded-lg">
                        <div>
                          <h3 className="font-medium">{session.role}</h3>
                          <div className="flex items-center space-x-4 text-sm text-muted-foreground">
                            <span>{session.date}</span>
                            <span className="flex items-center space-x-1">
                              <Clock className="h-3 w-3" />
                              <span>{session.duration}</span>
                            </span>
                            <span>{session.questions} questions</span>
                          </div>
                        </div>
                        <div className="flex items-center space-x-3">
                          <Badge variant="secondary">{session.score}% Score</Badge>
                          <Button variant="outline" size="sm">Review</Button>
                        </div>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            </>
          ) : (
            /* Active Interview Session */
            <Card>
              <CardHeader>
                <div className="flex justify-between items-center">
                  <div>
                    <CardTitle>Interview in Progress</CardTitle>
                    <CardDescription>Question {currentQuestion + 1} of 8</CardDescription>
                  </div>
                  <Badge variant="outline">{selectedRole}</Badge>
                </div>
                <Progress value={(currentQuestion + 1) / 8 * 100} className="mt-2" />
              </CardHeader>
              <CardContent>
                <div className="text-center mb-8">
                  <h2 className="text-xl font-semibold mb-4">
                    {interviewQuestions.behavioral[currentQuestion]?.question}
                  </h2>
                  <div className="flex justify-center space-x-2 mb-4">
                    <Badge className={getDifficultyColor(interviewQuestions.behavioral[currentQuestion]?.difficulty)}>
                      {interviewQuestions.behavioral[currentQuestion]?.difficulty}
                    </Badge>
                    <Badge variant="outline">
                      {interviewQuestions.behavioral[currentQuestion]?.category}
                    </Badge>
                  </div>
                  <p className="text-sm text-muted-foreground max-w-md mx-auto">
                    {interviewQuestions.behavioral[currentQuestion]?.tips}
                  </p>
                </div>

                <div className="flex justify-center space-x-4 mb-6">
                  <Button
                    variant={isRecording ? "destructive" : "default"}
                    onClick={toggleRecording}
                    className="flex items-center space-x-2"
                  >
                    {isRecording ? <Pause className="h-4 w-4" /> : <Mic className="h-4 w-4" />}
                    <span>{isRecording ? 'Stop Recording' : 'Start Recording'}</span>
                  </Button>
                  <Button variant="outline">
                    <Video className="h-4 w-4 mr-2" />
                    Video Mode
                  </Button>
                </div>

                <div className="flex justify-center space-x-4">
                  <Button variant="outline" onClick={() => setSessionActive(false)}>
                    <RotateCcw className="h-4 w-4 mr-2" />
                    End Session
                  </Button>
                  <Button onClick={nextQuestion}>
                    Next Question
                  </Button>
                </div>
              </CardContent>
            </Card>
          )}
        </TabsContent>

        <TabsContent value="questions" className="space-y-6">
          <Tabs defaultValue="behavioral" className="space-y-4">
            <TabsList>
              <TabsTrigger value="behavioral">Behavioral</TabsTrigger>
              <TabsTrigger value="technical">Technical</TabsTrigger>
              <TabsTrigger value="situational">Situational</TabsTrigger>
            </TabsList>

            {Object.entries(interviewQuestions).map(([category, questions]) => (
              <TabsContent key={category} value={category}>
                <div className="space-y-4">
                  {questions.map((q, index) => (
                    <Card key={index}>
                      <CardContent className="p-4">
                        <div className="flex justify-between items-start mb-2">
                          <h3 className="font-medium pr-4">{q.question}</h3>
                          <div className="flex space-x-2">
                            <Badge className={getDifficultyColor(q.difficulty)}>
                              {q.difficulty}
                            </Badge>
                            <Badge variant="outline">{q.category}</Badge>
                          </div>
                        </div>
                        <p className="text-sm text-muted-foreground">{q.tips}</p>
                      </CardContent>
                    </Card>
                  ))}
                </div>
              </TabsContent>
            ))}
          </Tabs>
        </TabsContent>

        <TabsContent value="sessions">
          <Card>
            <CardHeader>
              <CardTitle>Mock Interview Sessions</CardTitle>
              <CardDescription>
                Full-length practice interviews with AI feedback
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="text-center py-8">
                <BookOpen className="h-12 w-12 mx-auto mb-4 text-muted-foreground" />
                <h3 className="text-lg font-medium mb-2">Coming Soon</h3>
                <p className="text-sm text-muted-foreground">
                  Full mock interview sessions will be available in Version 2.0
                </p>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="analytics">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <Card>
              <CardHeader>
                <CardTitle>Performance Overview</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  <div className="flex justify-between items-center">
                    <span>Average Score</span>
                    <span className="font-semibold">78%</span>
                  </div>
                  <Progress value={78} />
                  
                  <div className="flex justify-between items-center">
                    <span>Sessions Completed</span>
                    <span className="font-semibold">12</span>
                  </div>
                  
                  <div className="flex justify-between items-center">
                    <span>Total Practice Time</span>
                    <span className="font-semibold">6h 30m</span>
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>Improvement Areas</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  <div className="flex items-center justify-between">
                    <span>Technical Questions</span>
                    <Badge variant="outline">Focus Area</Badge>
                  </div>
                  <div className="flex items-center justify-between">
                    <span>Communication Clarity</span>
                    <Badge variant="secondary">Good</Badge>
                  </div>
                  <div className="flex items-center justify-between">
                    <span>Problem Solving</span>
                    <Badge variant="secondary">Excellent</Badge>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </TabsContent>
      </Tabs>
    </div>
  );
}