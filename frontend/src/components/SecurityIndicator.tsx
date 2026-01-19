import { Shield, Lock, FileCheck, Key } from 'lucide-react';
import { Card, CardContent } from '@/components/ui/card';

interface SecurityIndicatorProps {
  transmissionId: string;
  encryptionMethod: string;
  digitalSignature: string;
}

export default function SecurityIndicator({
  transmissionId,
  encryptionMethod,
  digitalSignature,
}: SecurityIndicatorProps) {
  return (
    <Card className="border-green-200 bg-green-50">
      <CardContent className="pt-6">
        <div className="mb-4 flex items-center space-x-2">
          <Shield className="h-5 w-5 text-green-600" />
          <h3 className="font-semibold text-slate-900">Security Verification</h3>
        </div>

        <div className="space-y-3">
          <div className="flex items-start space-x-3">
            <Lock className="mt-0.5 h-4 w-4 text-green-600" />
            <div>
              <p className="text-sm font-medium text-slate-700">Encryption</p>
              <p className="text-sm text-slate-600">{encryptionMethod}</p>
            </div>
          </div>

          <div className="flex items-start space-x-3">
            <Key className="mt-0.5 h-4 w-4 text-green-600" />
            <div>
              <p className="text-sm font-medium text-slate-700">Digital Signature</p>
              <p className="break-all text-xs font-mono text-slate-600">{digitalSignature}</p>
            </div>
          </div>

          <div className="flex items-start space-x-3">
            <FileCheck className="mt-0.5 h-4 w-4 text-green-600" />
            <div>
              <p className="text-sm font-medium text-slate-700">Transmission ID</p>
              <p className="text-sm font-mono text-slate-600">{transmissionId}</p>
            </div>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}