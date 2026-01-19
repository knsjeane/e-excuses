import { Link } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Shield, Clock, Lock, FileCheck, Stethoscope, School, ArrowRight, CheckCircle2 } from 'lucide-react';
import Header from '@/components/Header';
import Footer from '@/components/Footer';

export default function Index() {
  return (
    <div className="min-h-screen bg-gradient-to-b from-slate-50 to-white">
      <Header />

      {/* Hero Section */}
      <section className="relative overflow-hidden bg-gradient-to-br from-blue-600 to-blue-800 py-20 text-white">
        <div className="container mx-auto px-4">
          <div className="grid items-center gap-12 lg:grid-cols-2">
            <div className="space-y-6">
              <h1 className="text-5xl font-bold leading-tight">
                Secure Electronic Medical Excuse Transmission
              </h1>
              <p className="text-xl text-blue-100">
                E-Excuses streamlines the process of submitting medical excuses from healthcare providers to K-12 schools, 
                combating fraud and reducing administrative burden.
              </p>
              <div className="flex flex-wrap gap-4">
                <Button asChild size="lg" className="bg-white text-blue-600 hover:bg-blue-50">
                  <Link to="/doctor-portal">
                    <Stethoscope className="mr-2 h-5 w-5" />
                    Doctor Portal
                  </Link>
                </Button>
                <Button asChild size="lg" variant="outline" className="border-white bg-transparent text-white hover:bg-white/10">
                  <Link to="/school-portal">
                    <School className="mr-2 h-5 w-5" />
                    School Portal
                  </Link>
                </Button>
              </div>
            </div>
            <div className="relative">
              <img
                src="https://mgx-backend-cdn.metadl.com/generate/images/919649/2026-01-19/60a0d06b-dbe2-4c77-985f-187f692bfc7c.png"
                alt="Healthcare Security"
                className="rounded-lg shadow-2xl"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Why E-Excuses Section */}
      <section className="py-20">
        <div className="container mx-auto px-4">
          <div className="mb-12 text-center">
            <h2 className="mb-4 text-4xl font-bold text-slate-900">Why E-Excuses?</h2>
            <p className="text-xl text-slate-600">
              Transforming medical excuse management for the digital age
            </p>
          </div>

          <div className="grid gap-8 md:grid-cols-3">
            <Card className="border-blue-200 bg-blue-50/50">
              <CardHeader>
                <Shield className="mb-2 h-12 w-12 text-blue-600" />
                <CardTitle>Fraud Prevention</CardTitle>
                <CardDescription>
                  Digital signatures and provider verification eliminate forged excuses and ensure authenticity
                </CardDescription>
              </CardHeader>
            </Card>

            <Card className="border-green-200 bg-green-50/50">
              <CardHeader>
                <Clock className="mb-2 h-12 w-12 text-green-600" />
                <CardTitle>Time Savings</CardTitle>
                <CardDescription>
                  Instant electronic transmission replaces manual faxing, mailing, and phone calls
                </CardDescription>
              </CardHeader>
            </Card>

            <Card className="border-purple-200 bg-purple-50/50">
              <CardHeader>
                <Lock className="mb-2 h-12 w-12 text-purple-600" />
                <CardTitle>Enterprise Security</CardTitle>
                <CardDescription>
                  AES-256 encryption and HIPAA/FERPA compliance protect sensitive health and education data
                </CardDescription>
              </CardHeader>
            </Card>
          </div>
        </div>
      </section>

      {/* How It Works Section */}
      <section className="bg-slate-50 py-20">
        <div className="container mx-auto px-4">
          <div className="mb-12 text-center">
            <h2 className="mb-4 text-4xl font-bold text-slate-900">How It Works</h2>
            <p className="text-xl text-slate-600">
              Simple, secure, and efficient in four easy steps
            </p>
          </div>

          <div className="grid gap-8 md:grid-cols-4">
            <div className="text-center">
              <div className="mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-full bg-blue-600 text-2xl font-bold text-white">
                1
              </div>
              <h3 className="mb-2 text-xl font-semibold text-slate-900">Doctor Creates Excuse</h3>
              <p className="text-slate-600">
                Healthcare provider creates and digitally signs the medical excuse
              </p>
            </div>

            <div className="text-center">
              <div className="mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-full bg-blue-600 text-2xl font-bold text-white">
                2
              </div>
              <h3 className="mb-2 text-xl font-semibold text-slate-900">Secure Transmission</h3>
              <p className="text-slate-600">
                Excuse is encrypted and transmitted through secure channels
              </p>
            </div>

            <div className="text-center">
              <div className="mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-full bg-blue-600 text-2xl font-bold text-white">
                3
              </div>
              <h3 className="mb-2 text-xl font-semibold text-slate-900">School Receives</h3>
              <p className="text-slate-600">
                School administrator receives and reviews the excuse instantly
              </p>
            </div>

            <div className="text-center">
              <div className="mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-full bg-blue-600 text-2xl font-bold text-white">
                4
              </div>
              <h3 className="mb-2 text-xl font-semibold text-slate-900">Verification Complete</h3>
              <p className="text-slate-600">
                Provider credentials verified, excuse approved with audit trail
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Security Features Section */}
      <section className="py-20">
        <div className="container mx-auto px-4">
          <div className="mb-12 text-center">
            <h2 className="mb-4 text-4xl font-bold text-slate-900">Enterprise-Grade Security</h2>
            <p className="text-xl text-slate-600">
              Built with the highest standards of data protection and compliance
            </p>
          </div>

          <div className="grid gap-8 lg:grid-cols-2">
            <div>
              <img
                src="https://mgx-backend-cdn.metadl.com/generate/images/919649/2026-01-19/0dccd454-283a-4620-876f-9507ffbd90c2.png"
                alt="Security Encryption"
                className="rounded-lg shadow-lg"
              />
            </div>

            <div className="space-y-6">
              <div className="flex items-start space-x-4">
                <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-green-100">
                  <Lock className="h-6 w-6 text-green-600" />
                </div>
                <div>
                  <h3 className="mb-2 text-xl font-semibold text-slate-900">AES-256 Encryption</h3>
                  <p className="text-slate-600">
                    Military-grade encryption protects all data in transit and at rest
                  </p>
                </div>
              </div>

              <div className="flex items-start space-x-4">
                <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-green-100">
                  <FileCheck className="h-6 w-6 text-green-600" />
                </div>
                <div>
                  <h3 className="mb-2 text-xl font-semibold text-slate-900">Digital Signatures</h3>
                  <p className="text-slate-600">
                    Cryptographic signatures verify provider identity and prevent tampering
                  </p>
                </div>
              </div>

              <div className="flex items-start space-x-4">
                <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-green-100">
                  <Shield className="h-6 w-6 text-green-600" />
                </div>
                <div>
                  <h3 className="mb-2 text-xl font-semibold text-slate-900">Immutable Audit Trails</h3>
                  <p className="text-slate-600">
                    Complete logging of all actions for compliance and accountability
                  </p>
                </div>
              </div>

              <div className="flex items-start space-x-4">
                <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-green-100">
                  <CheckCircle2 className="h-6 w-6 text-green-600" />
                </div>
                <div>
                  <h3 className="mb-2 text-xl font-semibold text-slate-900">Two-Factor Authentication</h3>
                  <p className="text-slate-600">
                    Additional security layer for healthcare provider access
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Compliance Section */}
      <section className="bg-slate-50 py-20">
        <div className="container mx-auto px-4">
          <div className="mx-auto max-w-4xl text-center">
            <h2 className="mb-6 text-4xl font-bold text-slate-900">HIPAA & FERPA Compliant</h2>
            <p className="mb-8 text-xl text-slate-600">
              E-Excuses meets all regulatory requirements for handling protected health information (PHI) 
              and student education records, ensuring legal compliance for both healthcare providers and schools.
            </p>
            <div className="flex flex-wrap justify-center gap-8">
              <div className="flex items-center space-x-3 rounded-lg border-2 border-green-600 bg-white px-6 py-4">
                <Shield className="h-8 w-8 text-green-600" />
                <span className="text-lg font-semibold text-slate-900">HIPAA Certified</span>
              </div>
              <div className="flex items-center space-x-3 rounded-lg border-2 border-green-600 bg-white px-6 py-4">
                <FileCheck className="h-8 w-8 text-green-600" />
                <span className="text-lg font-semibold text-slate-900">FERPA Compliant</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="bg-blue-600 py-20 text-white">
        <div className="container mx-auto px-4 text-center">
          <h2 className="mb-4 text-4xl font-bold">Ready to Get Started?</h2>
          <p className="mb-8 text-xl text-blue-100">
            Join healthcare providers and schools using E-Excuses to streamline medical excuse management
          </p>
          <div className="flex flex-wrap justify-center gap-4">
            <Button asChild size="lg" className="bg-white text-blue-600 hover:bg-blue-50">
              <Link to="/doctor-portal">
                Access Doctor Portal
                <ArrowRight className="ml-2 h-5 w-5" />
              </Link>
            </Button>
            <Button asChild size="lg" variant="outline" className="border-white bg-transparent text-white hover:bg-white/10">
              <Link to="/school-portal">
                Access School Portal
                <ArrowRight className="ml-2 h-5 w-5" />
              </Link>
            </Button>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}