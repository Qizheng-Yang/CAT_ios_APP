import React, { useState } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from './ui/card';
import { Button } from './ui/button';
import { Progress } from './ui/progress';
import { Badge } from './ui/badge';
import { Tabs, TabsContent, TabsList, TabsTrigger } from './ui/tabs';
import { Alert, AlertDescription } from './ui/alert';
import { 
  Upload, 
  FileText, 
  CheckCircle, 
  AlertTriangle, 
  Target, 
  Download,
  RefreshCw,
  TrendingUp,
  Eye,
  Award
} from 'lucide-react';

export function ResumeAnalysis() {
  const [resumeUploaded, setResumeUploaded] = useState(false);
  const [analyzing, setAnalyzing] = useState(false);
  const [analysisComplete, setAnalysisComplete] = useState(false);

  const handleUpload = () => {
    setAnalyzing(true);
    // Simulate analysis
    setTimeout(() => {
      setAnalyzing(false);
      setResumeUploaded(true);
      setAnalysisComplete(true);
    }, 3000);
  };

  const analysisResults = {
    overallScore: 78,
    atsScore: 85,
    readabilityScore: 72,
    sections: {
      contact: { score: 95, status: 'excellent' },
      summary: { score: 80, status: 'good' },
      experience: { score: 75, status: 'good' },
      skills: { score: 70, status: 'needs-improvement' },
      education: { score: 90, status: 'excellent' }
    }
  };

  const suggestions = [
    {
      type: 'critical',
      title: 'Add Quantifiable Achievements',
      description: 'Include specific numbers, percentages, or metrics in your experience section.',
      impact: 'High'
    },
    {
      type: 'important',
      title: 'Optimize Keywords',
      description: 'Add more industry-relevant keywords to improve ATS compatibility.',
      impact: 'Medium'
    },
    {
      type: 'improvement',
      title: 'Improve Skills Section',
      description: 'Organize skills by category and include proficiency levels.',
      impact: 'Medium'
    },
    {
      type: 'suggestion',
      title: 'Professional Summary',
      description: 'Make your summary more compelling with stronger action words.',
      impact: 'Low'
    }
  ];

  const getScoreColor = (score: number) => {
    if (score >= 80) return 'text-green-600';
    if (score >= 60) return 'text-yellow-600';
    return 'text-red-600';
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'excellent': return 'bg-green-100 text-green-800 border-green-200';
      case 'good': return 'bg-blue-100 text-blue-800 border-blue-200';
      case 'needs-improvement': return 'bg-yellow-100 text-yellow-800 border-yellow-200';
      default: return 'bg-gray-100 text-gray-800 border-gray-200';
    }
  };

  if (!resumeUploaded) {
    return (
      <div className="space-y-6">
        <Card>
          <CardHeader>
            <CardTitle>Resume Analysis</CardTitle>
            <CardDescription>
              Upload your resume to get AI-powered feedback and optimization suggestions
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="border-2 border-dashed border-muted-foreground/25 rounded-lg p-8 text-center">
              <Upload className="h-12 w-12 mx-auto mb-4 text-muted-foreground" />
              <h3 className="text-lg font-medium mb-2">Upload Your Resume</h3>
              <p className="text-sm text-muted-foreground mb-4">
                Supports PDF, DOC, and DOCX files up to 10MB
              </p>
              <Button onClick={handleUpload} className="mb-4">
                {analyzing ? (
                  <>
                    <RefreshCw className="h-4 w-4 mr-2 animate-spin" />
                    Analyzing...
                  </>
                ) : (
                  <>
                    <Upload className="h-4 w-4 mr-2" />
                    Choose File
                  </>
                )}
              </Button>
              <p className="text-xs text-muted-foreground">
                Your resume is processed securely and never stored permanently
              </p>
            </div>
          </CardContent>
        </Card>

        {/* Feature Preview */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <Card>
            <CardContent className="p-6 text-center">
              <Target className="h-8 w-8 mx-auto mb-3 text-primary" />
              <h3 className="font-medium mb-2">ATS Optimization</h3>
              <p className="text-sm text-muted-foreground">
                Ensure your resume passes Applicant Tracking Systems
              </p>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="p-6 text-center">
              <TrendingUp className="h-8 w-8 mx-auto mb-3 text-primary" />
              <h3 className="font-medium mb-2">Impact Analysis</h3>
              <p className="text-sm text-muted-foreground">
                Get suggestions to make your achievements more compelling
              </p>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="p-6 text-center">
              <Award className="h-8 w-8 mx-auto mb-3 text-primary" />
              <h3 className="font-medium mb-2">Industry Insights</h3>
              <p className="text-sm text-muted-foreground">
                Receive feedback tailored to your industry and role
              </p>
            </CardContent>
          </Card>
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      {/* Analysis Results Header */}
      <Card>
        <CardHeader>
          <div className="flex justify-between items-start">
            <div>
              <CardTitle className="flex items-center space-x-2">
                <FileText className="h-5 w-5" />
                <span>Resume Analysis Results</span>
              </CardTitle>
              <CardDescription>
                AI-powered analysis of your resume
              </CardDescription>
            </div>
            <div className="flex space-x-2">
              <Button variant="outline" size="sm">
                <Download className="h-4 w-4 mr-2" />
                Download Report
              </Button>
              <Button variant="outline" size="sm">
                <Upload className="h-4 w-4 mr-2" />
                Upload New
              </Button>
            </div>
          </div>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="text-center">
              <div className={`text-3xl font-bold ${getScoreColor(analysisResults.overallScore)}`}>
                {analysisResults.overallScore}
              </div>
              <p className="text-sm text-muted-foreground">Overall Score</p>
              <Progress value={analysisResults.overallScore} className="mt-2" />
            </div>
            <div className="text-center">
              <div className={`text-3xl font-bold ${getScoreColor(analysisResults.atsScore)}`}>
                {analysisResults.atsScore}
              </div>
              <p className="text-sm text-muted-foreground">ATS Compatibility</p>
              <Progress value={analysisResults.atsScore} className="mt-2" />
            </div>
            <div className="text-center">
              <div className={`text-3xl font-bold ${getScoreColor(analysisResults.readabilityScore)}`}>
                {analysisResults.readabilityScore}
              </div>
              <p className="text-sm text-muted-foreground">Readability</p>
              <Progress value={analysisResults.readabilityScore} className="mt-2" />
            </div>
          </div>
        </CardContent>
      </Card>

      <Tabs defaultValue="overview" className="space-y-6">
        <TabsList className="grid w-full grid-cols-3">
          <TabsTrigger value="overview">Overview</TabsTrigger>
          <TabsTrigger value="suggestions">Suggestions</TabsTrigger>
          <TabsTrigger value="keywords">Keywords</TabsTrigger>
        </TabsList>

        <TabsContent value="overview" className="space-y-6">
          {/* Section Breakdown */}
          <Card>
            <CardHeader>
              <CardTitle>Section Analysis</CardTitle>
              <CardDescription>
                Detailed breakdown of each resume section
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {Object.entries(analysisResults.sections).map(([section, data]) => (
                  <div key={section} className="flex items-center justify-between p-4 border rounded-lg">
                    <div className="flex items-center space-x-3">
                      <div className={`w-3 h-3 rounded-full ${data.status === 'excellent' ? 'bg-green-500' : data.status === 'good' ? 'bg-blue-500' : 'bg-yellow-500'}`} />
                      <span className="font-medium capitalize">{section.replace('-', ' ')}</span>
                    </div>
                    <div className="flex items-center space-x-3">
                      <Badge className={getStatusColor(data.status)}>
                        {data.status.replace('-', ' ')}
                      </Badge>
                      <span className={`font-semibold ${getScoreColor(data.score)}`}>
                        {data.score}%
                      </span>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>

          {/* Key Insights */}
          <Card>
            <CardHeader>
              <CardTitle>Key Insights</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-3">
                <Alert>
                  <CheckCircle className="h-4 w-4" />
                  <AlertDescription>
                    Your resume has strong technical skills representation and good formatting.
                  </AlertDescription>
                </Alert>
                <Alert>
                  <AlertTriangle className="h-4 w-4" />
                  <AlertDescription>
                    Consider adding more quantifiable achievements to strengthen your experience section.
                  </AlertDescription>
                </Alert>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="suggestions" className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle>Improvement Suggestions</CardTitle>
              <CardDescription>
                Prioritized recommendations to enhance your resume
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {suggestions.map((suggestion, index) => (
                  <div key={index} className="border rounded-lg p-4">
                    <div className="flex items-start justify-between mb-2">
                      <div className="flex items-center space-x-2">
                        {suggestion.type === 'critical' && <AlertTriangle className="h-4 w-4 text-red-500" />}
                        {suggestion.type === 'important' && <AlertTriangle className="h-4 w-4 text-yellow-500" />}
                        {suggestion.type === 'improvement' && <Target className="h-4 w-4 text-blue-500" />}
                        {suggestion.type === 'suggestion' && <Eye className="h-4 w-4 text-gray-500" />}
                        <h3 className="font-medium">{suggestion.title}</h3>
                      </div>
                      <Badge variant="outline" className="text-xs">
                        {suggestion.impact} Impact
                      </Badge>
                    </div>
                    <p className="text-sm text-muted-foreground mb-3">
                      {suggestion.description}
                    </p>
                    <Button size="sm" variant="outline">
                      Apply Suggestion
                    </Button>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="keywords" className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle>Keyword Analysis</CardTitle>
              <CardDescription>
                Optimize your resume for Applicant Tracking Systems
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-6">
                <div>
                  <h3 className="font-medium mb-3">Keywords Found</h3>
                  <div className="flex flex-wrap gap-2">
                    <Badge variant="secondary">React</Badge>
                    <Badge variant="secondary">JavaScript</Badge>
                    <Badge variant="secondary">Node.js</Badge>
                    <Badge variant="secondary">AWS</Badge>
                    <Badge variant="secondary">Python</Badge>
                  </div>
                </div>

                <div>
                  <h3 className="font-medium mb-3">Missing Keywords</h3>
                  <div className="flex flex-wrap gap-2">
                    <Badge variant="outline">TypeScript</Badge>
                    <Badge variant="outline">Docker</Badge>
                    <Badge variant="outline">Kubernetes</Badge>
                    <Badge variant="outline">CI/CD</Badge>
                  </div>
                </div>

                <div>
                  <h3 className="font-medium mb-3">Industry-Specific Terms</h3>
                  <div className="flex flex-wrap gap-2">
                    <Badge variant="secondary">Agile</Badge>
                    <Badge variant="outline">Scrum</Badge>
                    <Badge variant="outline">DevOps</Badge>
                    <Badge variant="secondary">Git</Badge>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  );
}