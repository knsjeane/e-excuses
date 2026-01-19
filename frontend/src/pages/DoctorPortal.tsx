import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { Search, Calendar, CheckCircle2, Send, Building2, Home, Printer, Eye } from 'lucide-react';
import { Link } from 'react-router-dom';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import { mockStudents, mockDoctors, mockSchools, getSchoolById } from '@/data/mockData';
import { Student, School } from '@/types';

type Step = 'selectSchool' | 'search' | 'form' | 'review' | 'success';

export default function DoctorPortal() {
  const [step, setStep] = useState<Step>('selectSchool');
  const [schoolSearchQuery, setSchoolSearchQuery] = useState('');
  const [selectedSchool, setSelectedSchool] = useState<School | null>(null);
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedStudent, setSelectedStudent] = useState<Student | null>(null);
  const [formData, setFormData] = useState({
    absenceStartDate: '',
    absenceEndDate: '',
    returnToSchoolDate: '',
    activityRestrictions: '',
    notes: '',
  });
  const [transmissionId] = useState(`TXN-2024-${Math.floor(Math.random() * 1000)}-${Math.random().toString(36).substring(2, 7).toUpperCase()}`);

  const doctor = mockDoctors[0];

  const filteredSchools = mockSchools.filter(
    (school) =>
      school.name.toLowerCase().includes(schoolSearchQuery.toLowerCase()) ||
      school.district.toLowerCase().includes(schoolSearchQuery.toLowerCase())
  );

  const enrolledStudents = selectedSchool 
    ? mockStudents.filter((student) => student.schoolId === selectedSchool.id)
    : [];

  const filteredStudents = enrolledStudents.filter(
    (student) =>
      student.firstName.toLowerCase().includes(searchQuery.toLowerCase()) ||
      student.lastName.toLowerCase().includes(searchQuery.toLowerCase()) ||
      student.id.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const handleSchoolSelect = (school: School) => {
    setSelectedSchool(school);
    setSchoolSearchQuery('');
    setStep('search');
  };

  const handleStudentSelect = (student: Student) => {
    setSelectedStudent(student);
    setStep('form');
  };

  const handleFormSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setStep('review');
  };

  const handleSend = () => {
    setStep('success');
  };

  const setToday = () => {
    const today = new Date().toISOString().split('T')[0];
    setFormData({ ...formData, absenceStartDate: today });
  };

  const resetFlow = () => {
    setStep('selectSchool');
    setSelectedSchool(null);
    setSelectedStudent(null);
    setSearchQuery('');
    setSchoolSearchQuery('');
    setFormData({
      absenceStartDate: '',
      absenceEndDate: '',
      returnToSchoolDate: '',
      activityRestrictions: '',
      notes: '',
    });
  };

  const handlePrint = () => {
    window.print();
  };

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString('en-US', {
      month: 'long',
      day: 'numeric',
      year: 'numeric',
    });
  };

  return (
    <div className="min-h-screen bg-slate-50">
      <Header />

      <div className="container mx-auto px-4 py-8">
        <div className="mb-8">
          <h1 className="mb-2 text-3xl font-bold text-slate-900">Doctor Portal</h1>
          <p className="text-slate-600">Welcome, Dr. {doctor.firstName} {doctor.lastName}</p>
          {selectedSchool && (
            <div className="mt-2 flex items-center space-x-2 text-sm text-slate-600">
              <Building2 className="h-4 w-4" />
              <span>Selected School: <span className="font-semibold">{selectedSchool.name}</span></span>
              {step !== 'selectSchool' && (
                <Button variant="link" size="sm" onClick={() => setStep('selectSchool')} className="h-auto p-0">
                  (Change School)
                </Button>
              )}
            </div>
          )}
        </div>

        {/* Step: Select School */}
        {step === 'selectSchool' && (
          <Card className="mx-auto max-w-3xl">
            <CardHeader>
              <CardTitle>Select School</CardTitle>
              <CardDescription>Choose the school where the student is enrolled</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="mb-6">
                <Label htmlFor="schoolSearch">School Name or District</Label>
                <div className="relative mt-2">
                  <Search className="absolute left-3 top-3 h-5 w-5 text-slate-400" />
                  <Input
                    id="schoolSearch"
                    placeholder="Start typing to search schools..."
                    value={schoolSearchQuery}
                    onChange={(e) => setSchoolSearchQuery(e.target.value)}
                    className="pl-10"
                  />
                </div>
              </div>

              {schoolSearchQuery && (
                <div className="space-y-2">
                  {filteredSchools.length > 0 ? (
                    filteredSchools.map((school) => (
                      <Card
                        key={school.id}
                        className="cursor-pointer transition-all hover:border-blue-500 hover:shadow-md"
                        onClick={() => handleSchoolSelect(school)}
                      >
                        <CardContent className="flex items-center justify-between p-4">
                          <div>
                            <p className="font-semibold text-slate-900">{school.name}</p>
                            <p className="text-sm text-slate-600">
                              {school.district} • Principal: {school.principalName}
                            </p>
                            <p className="text-xs text-slate-500">{school.address}</p>
                          </div>
                          <Button variant="ghost" size="sm">Select</Button>
                        </CardContent>
                      </Card>
                    ))
                  ) : (
                    <p className="py-8 text-center text-slate-500">No schools found</p>
                  )}
                </div>
              )}

              {!schoolSearchQuery && (
                <div className="space-y-2">
                  <p className="mb-4 text-sm text-slate-600">All Schools in District:</p>
                  {mockSchools.map((school) => (
                    <Card
                      key={school.id}
                      className="cursor-pointer transition-all hover:border-blue-500 hover:shadow-md"
                      onClick={() => handleSchoolSelect(school)}
                    >
                      <CardContent className="flex items-center justify-between p-4">
                        <div>
                          <p className="font-semibold text-slate-900">{school.name}</p>
                          <p className="text-sm text-slate-600">
                            {school.district} • Principal: {school.principalName}
                          </p>
                        </div>
                        <Button variant="ghost" size="sm">Select</Button>
                      </CardContent>
                    </Card>
                  ))}
                </div>
              )}
            </CardContent>
          </Card>
        )}

        {/* Step: Search Student */}
        {step === 'search' && selectedSchool && (
          <Card className="mx-auto max-w-3xl">
            <CardHeader>
              <CardTitle>Search for Student at {selectedSchool.name}</CardTitle>
              <CardDescription>Find the enrolled student by name or ID to create a medical excuse</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="mb-6">
                <Label htmlFor="search">Student Name or ID</Label>
                <div className="relative mt-2">
                  <Search className="absolute left-3 top-3 h-5 w-5 text-slate-400" />
                  <Input
                    id="search"
                    placeholder="Start typing to search students..."
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    className="pl-10"
                  />
                </div>
              </div>

              {searchQuery && (
                <div className="space-y-2">
                  {filteredStudents.length > 0 ? (
                    filteredStudents.map((student) => (
                      <Card
                        key={student.id}
                        className="cursor-pointer transition-all hover:border-blue-500 hover:shadow-md"
                        onClick={() => handleStudentSelect(student)}
                      >
                        <CardContent className="flex items-center justify-between p-4">
                          <div>
                            <p className="font-semibold text-slate-900">
                              {student.firstName} {student.lastName}
                            </p>
                            <p className="text-sm text-slate-600">
                              {student.id} • {student.grade}
                            </p>
                          </div>
                          <Button variant="ghost" size="sm">Select</Button>
                        </CardContent>
                      </Card>
                    ))
                  ) : (
                    <p className="py-8 text-center text-slate-500">No students found at this school</p>
                  )}
                </div>
              )}

              {!searchQuery && enrolledStudents.length > 0 && (
                <div className="space-y-2">
                  <p className="mb-4 text-sm text-slate-600">All Students Enrolled at {selectedSchool.name}:</p>
                  {enrolledStudents.map((student) => (
                    <Card
                      key={student.id}
                      className="cursor-pointer transition-all hover:border-blue-500 hover:shadow-md"
                      onClick={() => handleStudentSelect(student)}
                    >
                      <CardContent className="flex items-center justify-between p-4">
                        <div>
                          <p className="font-semibold text-slate-900">
                            {student.firstName} {student.lastName}
                          </p>
                          <p className="text-sm text-slate-600">
                            {student.id} • {student.grade}
                          </p>
                        </div>
                        <Button variant="ghost" size="sm">Select</Button>
                      </CardContent>
                    </Card>
                  ))}
                </div>
              )}

              <div className="mt-6">
                <Button variant="outline" onClick={() => setStep('selectSchool')}>
                  Back to School Selection
                </Button>
              </div>
            </CardContent>
          </Card>
        )}

        {/* Step: Create Excuse Form */}
        {step === 'form' && selectedStudent && (
          <div className="mx-auto max-w-3xl space-y-6">
            <Card>
              <CardHeader>
                <CardTitle>Student Information</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="grid gap-4 md:grid-cols-2">
                  <div>
                    <p className="text-sm text-slate-600">Name</p>
                    <p className="font-semibold">{selectedStudent.firstName} {selectedStudent.lastName}</p>
                  </div>
                  <div>
                    <p className="text-sm text-slate-600">Student ID</p>
                    <p className="font-semibold">{selectedStudent.id}</p>
                  </div>
                  <div>
                    <p className="text-sm text-slate-600">Grade</p>
                    <p className="font-semibold">{selectedStudent.grade}</p>
                  </div>
                  <div>
                    <p className="text-sm text-slate-600">School</p>
                    <p className="font-semibold">{selectedStudent.school}</p>
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>Medical Excuse Details</CardTitle>
              </CardHeader>
              <CardContent>
                <form onSubmit={handleFormSubmit} className="space-y-6">
                  <div className="grid gap-6 md:grid-cols-2">
                    <div>
                      <Label htmlFor="absenceStartDate">Absence Start Date *</Label>
                      <div className="mt-2 flex gap-2">
                        <Input
                          id="absenceStartDate"
                          type="date"
                          required
                          value={formData.absenceStartDate}
                          onChange={(e) => setFormData({ ...formData, absenceStartDate: e.target.value })}
                        />
                        <Button type="button" variant="outline" onClick={setToday}>
                          <Calendar className="mr-2 h-4 w-4" />
                          Today
                        </Button>
                      </div>
                    </div>

                    <div>
                      <Label htmlFor="absenceEndDate">Absence End Date *</Label>
                      <Input
                        id="absenceEndDate"
                        type="date"
                        required
                        value={formData.absenceEndDate}
                        onChange={(e) => setFormData({ ...formData, absenceEndDate: e.target.value })}
                        className="mt-2"
                      />
                    </div>
                  </div>

                  <div>
                    <Label htmlFor="returnToSchoolDate">Return to School Date *</Label>
                    <Input
                      id="returnToSchoolDate"
                      type="date"
                      required
                      value={formData.returnToSchoolDate}
                      onChange={(e) => setFormData({ ...formData, returnToSchoolDate: e.target.value })}
                      className="mt-2"
                    />
                  </div>

                  <div>
                    <Label htmlFor="activityRestrictions">Activity Restrictions (Optional)</Label>
                    <Textarea
                      id="activityRestrictions"
                      placeholder="e.g., No physical education for 3 days, No contact sports"
                      value={formData.activityRestrictions}
                      onChange={(e) => setFormData({ ...formData, activityRestrictions: e.target.value })}
                      className="mt-2"
                      rows={3}
                    />
                  </div>

                  <div>
                    <Label htmlFor="notes">Additional Notes (Optional)</Label>
                    <Textarea
                      id="notes"
                      placeholder="e.g., Student should rest and stay hydrated. Follow up if symptoms persist."
                      value={formData.notes}
                      onChange={(e) => setFormData({ ...formData, notes: e.target.value })}
                      className="mt-2"
                      rows={3}
                    />
                    <p className="mt-1 text-xs text-slate-500">
                      These notes will be visible to school administrators
                    </p>
                  </div>

                  <div className="flex gap-4">
                    <Button type="button" variant="outline" onClick={() => setStep('search')}>
                      Back
                    </Button>
                    <Button type="submit" className="flex-1">
                      Review & Continue
                    </Button>
                  </div>
                </form>
              </CardContent>
            </Card>
          </div>
        )}

        {/* Step: Review & Confirm */}
        {step === 'review' && selectedStudent && selectedSchool && (
          <div className="mx-auto max-w-3xl space-y-6">
            <Card>
              <CardHeader>
                <CardTitle>Review Excuse Details</CardTitle>
                <CardDescription>Please verify all information before sending</CardDescription>
              </CardHeader>
              <CardContent className="space-y-6">
                <div>
                  <h3 className="mb-3 font-semibold text-slate-900">Student Information</h3>
                  <div className="grid gap-3 md:grid-cols-2">
                    <div>
                      <p className="text-sm text-slate-600">Name</p>
                      <p className="font-medium">{selectedStudent.firstName} {selectedStudent.lastName}</p>
                    </div>
                    <div>
                      <p className="text-sm text-slate-600">Student ID</p>
                      <p className="font-medium">{selectedStudent.id}</p>
                    </div>
                    <div>
                      <p className="text-sm text-slate-600">Grade</p>
                      <p className="font-medium">{selectedStudent.grade}</p>
                    </div>
                    <div>
                      <p className="text-sm text-slate-600">School</p>
                      <p className="font-medium">{selectedSchool.name}</p>
                    </div>
                  </div>
                </div>

                <div className="border-t pt-6">
                  <h3 className="mb-3 font-semibold text-slate-900">Absence Details</h3>
                  <div className="grid gap-3 md:grid-cols-2">
                    <div>
                      <p className="text-sm text-slate-600">Absence Start Date</p>
                      <p className="font-medium">{formatDate(formData.absenceStartDate)}</p>
                    </div>
                    <div>
                      <p className="text-sm text-slate-600">Absence End Date</p>
                      <p className="font-medium">{formatDate(formData.absenceEndDate)}</p>
                    </div>
                    <div className="md:col-span-2">
                      <p className="text-sm text-slate-600">Return to School Date</p>
                      <p className="font-medium">{formatDate(formData.returnToSchoolDate)}</p>
                    </div>
                  </div>
                  {formData.activityRestrictions && (
                    <div className="mt-3">
                      <p className="text-sm text-slate-600">Activity Restrictions</p>
                      <p className="font-medium">{formData.activityRestrictions}</p>
                    </div>
                  )}
                  {formData.notes && (
                    <div className="mt-3">
                      <p className="text-sm text-slate-600">Additional Notes</p>
                      <p className="font-medium">{formData.notes}</p>
                    </div>
                  )}
                </div>

                <div className="border-t pt-6">
                  <h3 className="mb-3 font-semibold text-slate-900">Provider Information</h3>
                  <div className="grid gap-3 md:grid-cols-2">
                    <div>
                      <p className="text-sm text-slate-600">Provider Name</p>
                      <p className="font-medium">Dr. {doctor.firstName} {doctor.lastName}</p>
                    </div>
                    <div>
                      <p className="text-sm text-slate-600">NPI Number</p>
                      <p className="font-medium">{doctor.npi}</p>
                    </div>
                    <div>
                      <p className="text-sm text-slate-600">Specialty</p>
                      <p className="font-medium">{doctor.specialty}</p>
                    </div>
                    <div>
                      <p className="text-sm text-slate-600">Practice</p>
                      <p className="font-medium">{doctor.practice}</p>
                    </div>
                  </div>
                </div>

                <div className="rounded-lg bg-blue-50 p-4">
                  <div className="flex items-start space-x-3">
                    <CheckCircle2 className="mt-0.5 h-5 w-5 text-blue-600" />
                    <div>
                      <p className="font-semibold text-blue-900">Digital Signature</p>
                      <p className="text-sm text-blue-700">
                        This excuse will be digitally signed with your provider credentials and transmitted securely using AES-256 encryption.
                      </p>
                    </div>
                  </div>
                </div>

                <div className="flex gap-4">
                  <Button type="button" variant="outline" onClick={() => setStep('form')}>
                    Back to Edit
                  </Button>
                  <Button onClick={handleSend} className="flex-1">
                    <Send className="mr-2 h-4 w-4" />
                    Sign & Send Excuse
                  </Button>
                </div>
              </CardContent>
            </Card>
          </div>
        )}

        {/* Step: Success Confirmation */}
        {step === 'success' && selectedStudent && selectedSchool && (
          <div className="mx-auto max-w-3xl space-y-6">
            <Card className="border-green-200 bg-green-50">
              <CardContent className="pt-6">
                <div className="text-center">
                  <div className="mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-full bg-green-600">
                    <CheckCircle2 className="h-8 w-8 text-white" />
                  </div>
                  <h2 className="mb-2 text-2xl font-bold text-slate-900">Excuse Sent Successfully!</h2>
                  <p className="mb-6 text-slate-600">
                    The medical excuse has been securely transmitted to {selectedSchool.name}
                  </p>

                  <div className="mb-6 space-y-4 rounded-lg bg-white p-6 text-left">
                    <div>
                      <p className="text-sm text-slate-600">Transmission ID</p>
                      <p className="font-mono text-sm font-semibold text-slate-900">{transmissionId}</p>
                    </div>
                    <div>
                      <p className="text-sm text-slate-600">Student</p>
                      <p className="font-semibold text-slate-900">
                        {selectedStudent.firstName} {selectedStudent.lastName} ({selectedStudent.id})
                      </p>
                    </div>
                    <div>
                      <p className="text-sm text-slate-600">School</p>
                      <p className="font-semibold text-slate-900">{selectedSchool.name}</p>
                    </div>
                    <div>
                      <p className="text-sm text-slate-600">Transmission Time</p>
                      <p className="font-semibold text-slate-900">{new Date().toLocaleString()}</p>
                    </div>
                    <div>
                      <p className="text-sm text-slate-600">Encryption</p>
                      <p className="font-semibold text-slate-900">AES-256, TLS 1.2</p>
                    </div>
                    <div>
                      <p className="text-sm text-slate-600">Digital Signature</p>
                      <p className="break-all font-mono text-xs text-slate-900">
                        SHA256:{Math.random().toString(36).substring(2, 15)}...
                      </p>
                    </div>
                  </div>

                  <div className="flex flex-col gap-3">
                    <Button onClick={resetFlow} className="w-full">
                      Create Another Excuse
                    </Button>
                    <Button asChild variant="outline" className="w-full">
                      <Link to="/">
                        <Home className="mr-2 h-4 w-4" />
                        Return to Home
                      </Link>
                    </Button>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* View/Print Excuse Card */}
            <Card>
              <CardHeader>
                <CardTitle>Excuse Summary</CardTitle>
                <CardDescription>View or print this excuse for your records</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="rounded-lg border bg-slate-50 p-4">
                  <h3 className="mb-3 font-semibold text-slate-900">Medical Excuse</h3>
                  <div className="space-y-2 text-sm">
                    <p><span className="font-medium">Student:</span> {selectedStudent.firstName} {selectedStudent.lastName}</p>
                    <p><span className="font-medium">Absence Period:</span> {formatDate(formData.absenceStartDate)} - {formatDate(formData.absenceEndDate)}</p>
                    <p><span className="font-medium">Return Date:</span> {formatDate(formData.returnToSchoolDate)}</p>
                    {formData.activityRestrictions && (
                      <p><span className="font-medium">Restrictions:</span> {formData.activityRestrictions}</p>
                    )}
                    {formData.notes && (
                      <p><span className="font-medium">Notes:</span> {formData.notes}</p>
                    )}
                    <p><span className="font-medium">Provider:</span> Dr. {doctor.firstName} {doctor.lastName}, {doctor.specialty}</p>
                    <p><span className="font-medium">Transmission ID:</span> {transmissionId}</p>
                  </div>
                </div>
                <div className="flex gap-3">
                  <Button variant="outline" className="flex-1" onClick={handlePrint}>
                    <Printer className="mr-2 h-4 w-4" />
                    Print Excuse
                  </Button>
                  <Button variant="outline" className="flex-1">
                    <Eye className="mr-2 h-4 w-4" />
                    View Full Details
                  </Button>
                </div>
              </CardContent>
            </Card>
          </div>
        )}
      </div>

      <Footer />
    </div>
  );
}