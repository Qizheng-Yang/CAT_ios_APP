import React, { useState } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from './ui/card';
import { Button } from './ui/button';
import { Input } from './ui/input';
import { Badge } from './ui/badge';
import { Progress } from './ui/progress';
import { Avatar, AvatarFallback, AvatarImage } from './ui/avatar';
import { 
  User, 
  Mail, 
  MapPin, 
  Phone, 
  Edit3, 
  Plus, 
  X,
  Upload,
  Calendar,
  Award,
  Briefcase,
  ChevronRight,
  Camera
} from 'lucide-react';

interface UserProfile {
  name: string;
  title: string;
  location: string;
  email: string;
  avatar: string;
  skills: string[];
  experience: string;
  profileCompletion: number;
}

interface ProfileProps {
  profile: UserProfile;
}

export function Profile({ profile: initialProfile }: ProfileProps) {
  const [profile, setProfile] = useState(initialProfile);
  const [isEditing, setIsEditing] = useState(false);
  const [newSkill, setNewSkill] = useState('');

  const addSkill = () => {
    if (newSkill.trim() && !profile.skills.includes(newSkill.trim())) {
      setProfile(prev => ({
        ...prev,
        skills: [...prev.skills, newSkill.trim()]
      }));
      setNewSkill('');
    }
  };

  const removeSkill = (skillToRemove: string) => {
    setProfile(prev => ({
      ...prev,
      skills: prev.skills.filter(skill => skill !== skillToRemove)
    }));
  };

  const experiences = [
    {
      title: 'Senior Software Engineer',
      company: 'Tech Company Inc.',
      duration: '2021 - Present',
      description: 'Led development of web applications using React and Node.js'
    },
    {
      title: 'Software Engineer',
      company: 'StartupXYZ',
      duration: '2019 - 2021',
      description: 'Developed and maintained mobile applications'
    }
  ];

  return (
    <div className="space-y-4">
      {/* Profile Header */}
      <Card className="border-border/50">
        <CardContent className="p-6">
          <div className="flex flex-col items-center text-center space-y-4">
            <div className="relative">
              <Avatar className="h-20 w-20">
                <AvatarImage src={profile.avatar} />
                <AvatarFallback className="text-lg">
                  {profile.name.split(' ').map(n => n[0]).join('')}
                </AvatarFallback>
              </Avatar>
              <Button
                size="sm"
                variant="secondary"
                className="absolute -bottom-1 -right-1 h-7 w-7 rounded-full p-0 shadow-sm"
              >
                <Camera className="h-3 w-3" />
              </Button>
            </div>

            <div className="space-y-1">
              <h2 className="text-xl font-semibold">{profile.name}</h2>
              <p className="text-muted-foreground">{profile.title}</p>
              <div className="flex items-center justify-center space-x-4 text-sm text-muted-foreground mt-2">
                <span className="flex items-center space-x-1">
                  <MapPin className="h-3 w-3" />
                  <span>{profile.location}</span>
                </span>
                <span className="flex items-center space-x-1">
                  <Mail className="h-3 w-3" />
                  <span>Contact</span>
                </span>
              </div>
            </div>

            <Button
              variant="outline"
              onClick={() => setIsEditing(!isEditing)}
              className="w-full"
            >
              <Edit3 className="h-4 w-4 mr-2" />
              {isEditing ? 'Save Changes' : 'Edit Profile'}
            </Button>
          </div>
        </CardContent>
      </Card>

      {/* Profile Completion */}
      <Card className="border-border/50">
        <CardContent className="p-4">
          <div className="flex items-center justify-between mb-3">
            <h3 className="font-medium">Profile Strength</h3>
            <span className="text-sm text-muted-foreground">{profile.profileCompletion}%</span>
          </div>
          <Progress value={profile.profileCompletion} className="mb-3" />
          <div className="flex flex-wrap gap-2">
            <Badge variant="secondary" className="text-xs">✓ Basic Info</Badge>
            <Badge variant="secondary" className="text-xs">✓ Skills</Badge>
            <Badge variant="outline" className="text-xs">+ Portfolio</Badge>
            <Badge variant="outline" className="text-xs">+ Certifications</Badge>
          </div>
        </CardContent>
      </Card>

      {/* Profile Sections */}
      <div className="space-y-4">
        {/* Skills */}
        <Card className="border-border/50">
          <CardHeader className="pb-3">
            <div className="flex justify-between items-center">
              <CardTitle className="text-base flex items-center space-x-2">
                <Award className="h-4 w-4" />
                <span>Skills</span>
              </CardTitle>
              {isEditing && (
                <Button variant="ghost" size="sm" className="p-1">
                  <Plus className="h-4 w-4" />
                </Button>
              )}
            </div>
          </CardHeader>
          <CardContent className="pt-0">
            <div className="flex flex-wrap gap-2">
              {profile.skills.map((skill) => (
                <Badge 
                  key={skill} 
                  variant="secondary" 
                  className="flex items-center space-x-1 text-xs"
                >
                  <span>{skill}</span>
                  {isEditing && (
                    <button 
                      onClick={() => removeSkill(skill)}
                      className="ml-1 hover:text-destructive"
                    >
                      <X className="h-3 w-3" />
                    </button>
                  )}
                </Badge>
              ))}
            </div>

            {isEditing && (
              <div className="flex space-x-2 mt-3">
                <Input
                  placeholder="Add a skill"
                  value={newSkill}
                  onChange={(e) => setNewSkill(e.target.value)}
                  onKeyPress={(e) => e.key === 'Enter' && addSkill()}
                  className="text-sm"
                />
                <Button onClick={addSkill} size="sm">
                  Add
                </Button>
              </div>
            )}
          </CardContent>
        </Card>

        {/* Experience */}
        <Card className="border-border/50">
          <CardHeader className="pb-3">
            <div className="flex justify-between items-center">
              <CardTitle className="text-base flex items-center space-x-2">
                <Briefcase className="h-4 w-4" />
                <span>Experience</span>
              </CardTitle>
              <Button variant="ghost" size="sm" className="p-1">
                <Plus className="h-4 w-4" />
              </Button>
            </div>
          </CardHeader>
          <CardContent className="pt-0">
            <div className="space-y-4">
              {experiences.map((exp, index) => (
                <div key={index} className="border-l-2 border-muted pl-4 pb-4">
                  <div className="flex justify-between items-start">
                    <div className="flex-1">
                      <h3 className="font-medium text-sm">{exp.title}</h3>
                      <p className="text-sm text-muted-foreground">{exp.company}</p>
                      <p className="text-xs text-muted-foreground flex items-center mt-1">
                        <Calendar className="h-3 w-3 mr-1" />
                        {exp.duration}
                      </p>
                      <p className="text-xs mt-2 text-muted-foreground">{exp.description}</p>
                    </div>
                    {isEditing && (
                      <Button variant="ghost" size="sm" className="p-1">
                        <Edit3 className="h-3 w-3" />
                      </Button>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* Profile Menu Items */}
        <div className="space-y-2">
          <Card className="border-border/50">
            <CardContent className="p-0">
              <button className="w-full flex items-center justify-between p-4 hover:bg-muted/50 transition-colors">
                <div className="flex items-center space-x-3">
                  <div className="w-8 h-8 bg-blue-100 rounded-full flex items-center justify-center">
                    <Award className="h-4 w-4 text-blue-600" />
                  </div>
                  <span className="font-medium text-sm">Certifications</span>
                </div>
                <ChevronRight className="h-4 w-4 text-muted-foreground" />
              </button>
            </CardContent>
          </Card>

          <Card className="border-border/50">
            <CardContent className="p-0">
              <button className="w-full flex items-center justify-between p-4 hover:bg-muted/50 transition-colors">
                <div className="flex items-center space-x-3">
                  <div className="w-8 h-8 bg-green-100 rounded-full flex items-center justify-center">
                    <User className="h-4 w-4 text-green-600" />
                  </div>
                  <span className="font-medium text-sm">Education</span>
                </div>
                <ChevronRight className="h-4 w-4 text-muted-foreground" />
              </button>
            </CardContent>
          </Card>

          <Card className="border-border/50">
            <CardContent className="p-0">
              <button className="w-full flex items-center justify-between p-4 hover:bg-muted/50 transition-colors">
                <div className="flex items-center space-x-3">
                  <div className="w-8 h-8 bg-purple-100 rounded-full flex items-center justify-center">
                    <Briefcase className="h-4 w-4 text-purple-600" />
                  </div>
                  <span className="font-medium text-sm">Portfolio</span>
                </div>
                <ChevronRight className="h-4 w-4 text-muted-foreground" />
              </button>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}