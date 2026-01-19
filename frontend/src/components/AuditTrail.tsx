import { AuditLog } from '@/types';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { CheckCircle2, Send, Mail, FileCheck } from 'lucide-react';

interface AuditTrailProps {
  logs: AuditLog[];
}

export default function AuditTrail({ logs }: AuditTrailProps) {
  const getIcon = (action: string) => {
    if (action.includes('Created')) return FileCheck;
    if (action.includes('Transmitted')) return Send;
    if (action.includes('Received')) return Mail;
    if (action.includes('Verified')) return CheckCircle2;
    return FileCheck;
  };

  const formatDate = (dateString: string) => {
    const date = new Date(dateString);
    return date.toLocaleString('en-US', {
      month: 'short',
      day: 'numeric',
      year: 'numeric',
      hour: '2-digit',
      minute: '2-digit',
    });
  };

  return (
    <Card>
      <CardHeader>
        <CardTitle className="text-lg">Audit Trail</CardTitle>
      </CardHeader>
      <CardContent>
        <div className="space-y-4">
          {logs.map((log, index) => {
            const Icon = getIcon(log.action);
            return (
              <div key={log.id} className="flex space-x-4">
                <div className="relative">
                  <div className="flex h-10 w-10 items-center justify-center rounded-full bg-blue-100">
                    <Icon className="h-5 w-5 text-blue-600" />
                  </div>
                  {index < logs.length - 1 && (
                    <div className="absolute left-5 top-10 h-full w-0.5 bg-slate-200" />
                  )}
                </div>
                <div className="flex-1 pb-4">
                  <p className="font-semibold text-slate-900">{log.action}</p>
                  <p className="text-sm text-slate-600">{log.details}</p>
                  <div className="mt-1 flex items-center space-x-4 text-xs text-slate-500">
                    <span>{log.performedBy}</span>
                    <span>•</span>
                    <span>{formatDate(log.performedAt)}</span>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </CardContent>
    </Card>
  );
}