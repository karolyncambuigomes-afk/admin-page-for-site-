import React from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Users, Plus, UserCheck } from 'lucide-react';
import { Button } from '@/components/ui/button';

export const ModelManagement: React.FC = () => {
  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold">Model Management</h1>
          <p className="text-muted-foreground">
            Manage models, applications, and profiles
          </p>
        </div>
        <Button>
          <Plus className="w-4 h-4 mr-2" />
          Add Model
        </Button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Users className="h-5 w-5" />
              Active Models
            </CardTitle>
            <CardDescription>
              Manage existing model profiles
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="text-center py-8">
              <Users className="h-12 w-12 text-muted-foreground mx-auto mb-4" />
              <h3 className="text-lg font-medium mb-2">No models yet</h3>
              <p className="text-muted-foreground mb-4">
                Add models to get started
              </p>
              <Button>
                <Plus className="w-4 h-4 mr-2" />
                Add Model
              </Button>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <UserCheck className="h-5 w-5" />
              Applications
            </CardTitle>
            <CardDescription>
              Review pending model applications
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="text-center py-8">
              <UserCheck className="h-12 w-12 text-muted-foreground mx-auto mb-4" />
              <h3 className="text-lg font-medium mb-2">No applications</h3>
              <p className="text-muted-foreground">
                Applications will appear here when submitted
              </p>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
};

