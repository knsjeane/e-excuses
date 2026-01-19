import { Link, useLocation } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import { Shield, Home } from 'lucide-react';

export default function Header() {
  const location = useLocation();

  return (
    <header className="sticky top-0 z-50 w-full border-b bg-white shadow-sm">
      <div className="container mx-auto flex h-16 items-center justify-between px-4">
        <Link to="/" className="flex items-center space-x-3">
          <img src="/assets/elogo.JPEG" alt="E-Excuses Logo" className="h-10 w-auto" />
          <div className="flex flex-col">
            <span className="text-xl font-bold text-[#0066CC]">E-Excuses</span>
            <span className="text-xs text-slate-500">Secure Medical Excuse Platform</span>
          </div>
        </Link>

        <nav className="flex items-center space-x-4">
          {location.pathname !== '/' && (
            <Button asChild variant="ghost" size="sm">
              <Link to="/">
                <Home className="mr-2 h-4 w-4" />
                Home
              </Link>
            </Button>
          )}
          
          {location.pathname !== '/doctor-portal' && (
            <Button asChild variant="outline" size="sm">
              <Link to="/doctor-portal">Doctor Portal</Link>
            </Button>
          )}
          
          {location.pathname !== '/school-portal' && (
            <Button asChild variant="outline" size="sm">
              <Link to="/school-portal">School Portal</Link>
            </Button>
          )}

          <div className="flex items-center space-x-2 border-l pl-4">
            <Shield className="h-4 w-4 text-green-600" />
            <span className="text-xs font-semibold text-slate-600">HIPAA & FERPA Compliant</span>
          </div>
        </nav>
      </div>
    </header>
  );
}