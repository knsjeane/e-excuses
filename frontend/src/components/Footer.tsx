import { Shield, Lock, FileCheck } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="border-t bg-slate-50 py-12">
      <div className="container mx-auto px-4">
        <div className="grid gap-8 md:grid-cols-3">
          <div>
            <h3 className="mb-4 text-lg font-semibold text-slate-900">E-Excuses Platform</h3>
            <p className="text-sm text-slate-600">
              Secure electronic medical excuse transmission system for K-12 schools and healthcare providers.
            </p>
          </div>

          <div>
            <h3 className="mb-4 text-lg font-semibold text-slate-900">Compliance & Security</h3>
            <div className="space-y-3">
              <div className="flex items-center space-x-2">
                <Shield className="h-5 w-5 text-green-600" />
                <span className="text-sm text-slate-700">HIPAA Compliant</span>
              </div>
              <div className="flex items-center space-x-2">
                <FileCheck className="h-5 w-5 text-green-600" />
                <span className="text-sm text-slate-700">FERPA Compliant</span>
              </div>
              <div className="flex items-center space-x-2">
                <Lock className="h-5 w-5 text-green-600" />
                <span className="text-sm text-slate-700">AES-256 Encryption</span>
              </div>
            </div>
          </div>

          <div>
            <h3 className="mb-4 text-lg font-semibold text-slate-900">Contact</h3>
            <p className="text-sm text-slate-600">
              For support or inquiries:<br />
              Email: support@e-excuses.com<br />
              Phone: (555) 000-0000
            </p>
          </div>
        </div>

        <div className="mt-8 border-t pt-8 text-center text-sm text-slate-500">
          <p>&copy; 2024 E-Excuses. All rights reserved. | Privacy Policy | Terms of Service</p>
        </div>
      </div>
    </footer>
  );
}