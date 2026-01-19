import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from '@/components/ui/dialog';
import { Calendar, User, Stethoscope, FileText, CheckCircle2, GraduationCap, Printer, Eye, Home } from 'lucide-react';
import { Link } from 'react-router-dom';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import StatusBadge from '@/components/StatusBadge';
import SecurityIndicator from '@/components/SecurityIndicator';
import AuditTrail from '@/components/AuditTrail';
import { mockExcuses, getStudentById, getDoctorById, getSchoolById, getAuditLogsByExcuseId } from '@/data/mockData';
import { Excuse, Student } from '@/types';

export default function SchoolPortal() {
  const [selectedExcuse, setSelectedExcuse] = useState<Excuse | null>(null);
  const [selectedStudent, setSelectedStudent] = useState<Student | null>(null);
  const [excuses, setExcuses] = useState(mockExcuses);

  const handleVerify = (excuseId: string) => {
    setExcuses(excuses.map(excuse => 
      excuse.id === excuseId 
        ? { ...excuse, status: 'verified' as const, verifiedAt: new Date().toISOString(), verifiedBy: 'School Administrator' }
        : excuse
    ));
    setSelectedExcuse(null);
  };

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString('en-US', {
      month: 'short',
      day: 'numeric',
      year: 'numeric',
    });
  };

  const formatDateLong = (dateString: string) => {
    return new Date(dateString).toLocaleDateString('en-US', {
      month: 'long',
      day: 'numeric',
      year: 'numeric',
    });
  };

  const getStudentExcuseHistory = (studentId: string) => {
    return excuses.filter(excuse => excuse.studentId === studentId);
  };

  const handlePrint = () => {
    window.print();
  };

  const ExcuseCard = ({ excuse }: { excuse: Excuse }) => {
    const student = getStudentById(excuse.studentId);
    const doctor = getDoctorById(excuse.doctorId);

    if (!student || !doctor) return null;

    return (
      <Card 
        className="cursor-pointer transition-all hover:border-blue-500 hover:shadow-md"
        onClick={() => setSelectedExcuse(excuse)}
      >
        <CardContent className="p-6">
          <div className="mb-4 flex items-start justify-between">
            <div>
              <h3 
                className="text-lg font-semibold text-blue-600 hover:text-blue-800 hover:underline"
                onClick={(e) => {
                  e.stopPropagation();
                  setSelectedStudent(student);
                }}
              >
                {student.firstName} {student.lastName}
              </h3>
              <p className="text-sm text-slate-600">{student.id} • {student.grade}</p>
            </div>
            <StatusBadge status={excuse.status} />
          </div>

          <div className="space-y-2 text-sm">
            <div className="flex items-center space-x-2 text-slate-600">
              <Calendar className="h-4 w-4" />
              <span>
                {formatDate(excuse.absenceStartDate)} - {formatDate(excuse.absenceEndDate)}
              </span>
            </div>
            <div className="flex items-center space-x-2 text-slate-600">
              <Stethoscope className="h-4 w-4" />
              <span>Dr. {doctor.firstName} {doctor.lastName}, {doctor.specialty}</span>
            </div>
            {excuse.activityRestrictions && (
              <div className="flex items-center space-x-2 text-slate-600">
                <FileText className="h-4 w-4" />
                <span className="line-clamp-1">{excuse.activityRestrictions}</span>
              </div>
            )}
          </div>

          <div className="mt-4 flex items-center justify-between border-t pt-4">
            <span className="text-xs text-slate-500">
              Submitted: {formatDate(excuse.submittedAt)}
            </span>
            <Button variant="ghost" size="sm">View Details</Button>
          </div>
        </CardContent>
      </Card>
    );
  };

  const allExcuses = excuses;
  const pendingExcuses = excuses.filter(e => e.status === 'pending' || e.status === 'received');
  const verifiedExcuses = excuses.filter(e => e.status === 'verified');

  return (
    <div className="min-h-screen bg-slate-50">
      <Header />

      <div className="container mx-auto px-4 py-8">
        <div className="mb-8 flex items-center justify-between">
          <div>
            <h1 className="mb-2 text-3xl font-bold text-slate-900">School Portal</h1>
            <p className="text-slate-600">Manage and verify medical excuses</p>
          </div>
          <Button asChild variant="outline">
            <Link to="/">
              <Home className="mr-2 h-4 w-4" />
              Return to Home
            </Link>
          </Button>
        </div>

        <Tabs defaultValue="all" className="space-y-6">
          <TabsList>
            <TabsTrigger value="all">
              All Excuses ({allExcuses.length})
            </TabsTrigger>
            <TabsTrigger value="pending">
              Pending Review ({pendingExcuses.length})
            </TabsTrigger>
            <TabsTrigger value="verified">
              Verified ({verifiedExcuses.length})
            </TabsTrigger>
          </TabsList>

          <TabsContent value="all" className="space-y-4">
            <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
              {allExcuses.map(excuse => (
                <ExcuseCard key={excuse.id} excuse={excuse} />
              ))}
            </div>
          </TabsContent>

          <TabsContent value="pending" className="space-y-4">
            <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
              {pendingExcuses.map(excuse => (
                <ExcuseCard key={excuse.id} excuse={excuse} />
              ))}
            </div>
          </TabsContent>

          <TabsContent value="verified" className="space-y-4">
            <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
              {verifiedExcuses.map(excuse => (
                <ExcuseCard key={excuse.id} excuse={excuse} />
              ))}
            </div>
          </TabsContent>
        </Tabs>
      </div>

      {/* Student Information Modal */}
      <Dialog open={!!selectedStudent} onOpenChange={() => setSelectedStudent(null)}>
        <DialogContent className="max-h-[90vh] max-w-4xl overflow-y-auto">
          {selectedStudent && (() => {
            const school = getSchoolById(selectedStudent.schoolId);
            const studentExcuses = getStudentExcuseHistory(selectedStudent.id);

            return (
              <>
                <DialogHeader>
                  <DialogTitle className="text-2xl">Student Information</DialogTitle>
                  <DialogDescription>
                    Complete profile and excuse history
                  </DialogDescription>
                </DialogHeader>

                <div className="space-y-6">
                  {/* Student Demographics */}
                  <Card>
                    <CardHeader>
                      <CardTitle className="flex items-center space-x-2">
                        <User className="h-5 w-5" />
                        <span>Personal Information</span>
                      </CardTitle>
                    </CardHeader>
                    <CardContent>
                      <div className="grid gap-4 md:grid-cols-2">
                        <div>
                          <p className="text-sm text-slate-600">Full Name</p>
                          <p className="font-semibold text-slate-900">
                            {selectedStudent.firstName} {selectedStudent.lastName}
                          </p>
                        </div>
                        <div>
                          <p className="text-sm text-slate-600">Student ID</p>
                          <p className="font-semibold text-slate-900">{selectedStudent.id}</p>
                        </div>
                        <div>
                          <p className="text-sm text-slate-600">Date of Birth</p>
                          <p className="font-semibold text-slate-900">{formatDate(selectedStudent.dateOfBirth)}</p>
                        </div>
                        <div>
                          <p className="text-sm text-slate-600">Age</p>
                          <p className="font-semibold text-slate-900">
                            {new Date().getFullYear() - new Date(selectedStudent.dateOfBirth).getFullYear()} years old
                          </p>
                        </div>
                      </div>
                    </CardContent>
                  </Card>

                  {/* School Information */}
                  <Card>
                    <CardHeader>
                      <CardTitle className="flex items-center space-x-2">
                        <GraduationCap className="h-5 w-5" />
                        <span>Enrollment Information</span>
                      </CardTitle>
                    </CardHeader>
                    <CardContent>
                      <div className="grid gap-4 md:grid-cols-2">
                        <div>
                          <p className="text-sm text-slate-600">Current Grade</p>
                          <p className="font-semibold text-slate-900">{selectedStudent.grade}</p>
                        </div>
                        <div>
                          <p className="text-sm text-slate-600">School</p>
                          <p className="font-semibold text-slate-900">{selectedStudent.school}</p>
                        </div>
                        {school && (
                          <>
                            <div>
                              <p className="text-sm text-slate-600">District</p>
                              <p className="font-semibold text-slate-900">{school.district}</p>
                            </div>
                            <div>
                              <p className="text-sm text-slate-600">Principal</p>
                              <p className="font-semibold text-slate-900">{school.principalName}</p>
                            </div>
                          </>
                        )}
                      </div>
                    </CardContent>
                  </Card>

                  {/* Excuse History */}
                  <Card>
                    <CardHeader>
                      <CardTitle className="flex items-center justify-between">
                        <div className="flex items-center space-x-2">
                          <FileText className="h-5 w-5" />
                          <span>Medical Excuse History</span>
                        </div>
                        <span className="text-sm font-normal text-slate-600">
                          {studentExcuses.length} {studentExcuses.length === 1 ? 'excuse' : 'excuses'}
                        </span>
                      </CardTitle>
                    </CardHeader>
                    <CardContent>
                      {studentExcuses.length > 0 ? (
                        <div className="space-y-4">
                          {studentExcuses.map((excuse) => {
                            const doctor = getDoctorById(excuse.doctorId);
                            return (
                              <Card 
                                key={excuse.id}
                                className="cursor-pointer transition-all hover:border-blue-500"
                                onClick={() => {
                                  setSelectedStudent(null);
                                  setSelectedExcuse(excuse);
                                }}
                              >
                                <CardContent className="p-4">
                                  <div className="flex items-start justify-between">
                                    <div className="flex-1">
                                      <div className="mb-2 flex items-center justify-between">
                                        <p className="font-semibold text-slate-900">Medical Excuse</p>
                                        <StatusBadge status={excuse.status} />
                                      </div>
                                      <div className="space-y-1 text-sm text-slate-600">
                                        <div className="flex items-center space-x-2">
                                          <Calendar className="h-3 w-3" />
                                          <span>
                                            {formatDate(excuse.absenceStartDate)} - {formatDate(excuse.absenceEndDate)}
                                          </span>
                                        </div>
                                        {doctor && (
                                          <div className="flex items-center space-x-2">
                                            <Stethoscope className="h-3 w-3" />
                                            <span>Dr. {doctor.firstName} {doctor.lastName}</span>
                                          </div>
                                        )}
                                        <p className="text-xs text-slate-500">
                                          Submitted: {formatDate(excuse.submittedAt)}
                                        </p>
                                      </div>
                                    </div>
                                  </div>
                                </CardContent>
                              </Card>
                            );
                          })}
                        </div>
                      ) : (
                        <p className="py-8 text-center text-slate-500">No excuse history available</p>
                      )}
                    </CardContent>
                  </Card>
                </div>
              </>
            );
          })()}
        </DialogContent>
      </Dialog>

      {/* Excuse Detail Modal */}
      <Dialog open={!!selectedExcuse} onOpenChange={() => setSelectedExcuse(null)}>
        <DialogContent className="max-h-[90vh] max-w-4xl overflow-y-auto">
          {selectedExcuse && (() => {
            const student = getStudentById(selectedExcuse.studentId);
            const doctor = getDoctorById(selectedExcuse.doctorId);
            const school = getSchoolById(selectedExcuse.schoolId);
            const auditLogs = getAuditLogsByExcuseId(selectedExcuse.id);

            if (!student || !doctor || !school) return null;

            return (
              <>
                <DialogHeader>
                  <div className="flex items-start justify-between">
                    <div>
                      <DialogTitle className="text-2xl">Medical Excuse Details</DialogTitle>
                      <DialogDescription>
                        Transmission ID: {selectedExcuse.transmissionId}
                      </DialogDescription>
                    </div>
                    <StatusBadge status={selectedExcuse.status} />
                  </div>
                </DialogHeader>

                <div className="space-y-6">
                  {/* Student Information */}
                  <Card>
                    <CardHeader>
                      <CardTitle className="flex items-center justify-between">
                        <div className="flex items-center space-x-2">
                          <User className="h-5 w-5" />
                          <span>Student Information</span>
                        </div>
                        <Button
                          variant="link"
                          size="sm"
                          onClick={() => {
                            setSelectedExcuse(null);
                            setSelectedStudent(student);
                          }}
                        >
                          View Full Profile
                        </Button>
                      </CardTitle>
                    </CardHeader>
                    <CardContent>
                      <div className="grid gap-4 md:grid-cols-2">
                        <div>
                          <p className="text-sm text-slate-600">Name</p>
                          <p className="font-semibold">{student.firstName} {student.lastName}</p>
                        </div>
                        <div>
                          <p className="text-sm text-slate-600">Student ID</p>
                          <p className="font-semibold">{student.id}</p>
                        </div>
                        <div>
                          <p className="text-sm text-slate-600">Grade</p>
                          <p className="font-semibold">{student.grade}</p>
                        </div>
                        <div>
                          <p className="text-sm text-slate-600">Date of Birth</p>
                          <p className="font-semibold">{formatDate(student.dateOfBirth)}</p>
                        </div>
                      </div>
                    </CardContent>
                  </Card>

                  {/* Healthcare Provider */}
                  <Card>
                    <CardHeader>
                      <CardTitle className="flex items-center space-x-2">
                        <Stethoscope className="h-5 w-5" />
                        <span>Healthcare Provider</span>
                      </CardTitle>
                    </CardHeader>
                    <CardContent>
                      <div className="grid gap-4 md:grid-cols-2">
                        <div>
                          <p className="text-sm text-slate-600">Provider Name</p>
                          <p className="font-semibold">Dr. {doctor.firstName} {doctor.lastName}</p>
                        </div>
                        <div>
                          <p className="text-sm text-slate-600">NPI Number</p>
                          <p className="font-semibold">{doctor.npi}</p>
                        </div>
                        <div>
                          <p className="text-sm text-slate-600">Specialty</p>
                          <p className="font-semibold">{doctor.specialty}</p>
                        </div>
                        <div>
                          <p className="text-sm text-slate-600">Practice</p>
                          <p className="font-semibold">{doctor.practice}</p>
                        </div>
                        <div>
                          <p className="text-sm text-slate-600">Phone</p>
                          <p className="font-semibold">{doctor.phone}</p>
                        </div>
                        <div>
                          <p className="text-sm text-slate-600">Email</p>
                          <p className="font-semibold">{doctor.email}</p>
                        </div>
                      </div>
                    </CardContent>
                  </Card>

                  {/* Absence Details */}
                  <Card>
                    <CardHeader>
                      <CardTitle className="flex items-center space-x-2">
                        <Calendar className="h-5 w-5" />
                        <span>Absence Details</span>
                      </CardTitle>
                    </CardHeader>
                    <CardContent>
                      <div className="grid gap-4 md:grid-cols-2">
                        <div>
                          <p className="text-sm text-slate-600">Absence Start Date</p>
                          <p className="font-semibold">{formatDate(selectedExcuse.absenceStartDate)}</p>
                        </div>
                        <div>
                          <p className="text-sm text-slate-600">Absence End Date</p>
                          <p className="font-semibold">{formatDate(selectedExcuse.absenceEndDate)}</p>
                        </div>
                        <div className="md:col-span-2">
                          <p className="text-sm text-slate-600">Return to School Date</p>
                          <p className="font-semibold">{formatDate(selectedExcuse.returnToSchoolDate)}</p>
                        </div>
                      </div>
                      {selectedExcuse.activityRestrictions && (
                        <div className="mt-4">
                          <p className="text-sm text-slate-600">Activity Restrictions</p>
                          <p className="font-semibold">{selectedExcuse.activityRestrictions}</p>
                        </div>
                      )}
                      {selectedExcuse.notes && (
                        <div className="mt-4">
                          <p className="text-sm text-slate-600">Additional Notes</p>
                          <p className="font-semibold">{selectedExcuse.notes}</p>
                        </div>
                      )}
                    </CardContent>
                  </Card>

                  {/* Security Verification */}
                  <SecurityIndicator
                    transmissionId={selectedExcuse.transmissionId}
                    encryptionMethod={selectedExcuse.encryptionMethod}
                    digitalSignature={selectedExcuse.digitalSignature}
                  />

                  {/* Audit Trail */}
                  <AuditTrail logs={auditLogs} />

                  {/* View/Print Section */}
                  <Card>
                    <CardHeader>
                      <CardTitle>Excuse Summary</CardTitle>
                      <CardDescription>View or print this excuse for your records</CardDescription>
                    </CardHeader>
                    <CardContent className="space-y-4">
                      <div className="rounded-lg border bg-slate-50 p-4">
                        <h3 className="mb-3 font-semibold text-slate-900">Medical Excuse</h3>
                        <div className="space-y-2 text-sm">
                          <p><span className="font-medium">Student:</span> {student.firstName} {student.lastName}</p>
                          <p><span className="font-medium">Absence Period:</span> {formatDateLong(selectedExcuse.absenceStartDate)} - {formatDateLong(selectedExcuse.absenceEndDate)}</p>
                          <p><span className="font-medium">Return Date:</span> {formatDateLong(selectedExcuse.returnToSchoolDate)}</p>
                          {selectedExcuse.activityRestrictions && (
                            <p><span className="font-medium">Restrictions:</span> {selectedExcuse.activityRestrictions}</p>
                          )}
                          {selectedExcuse.notes && (
                            <p><span className="font-medium">Notes:</span> {selectedExcuse.notes}</p>
                          )}
                          <p><span className="font-medium">Provider:</span> Dr. {doctor.firstName} {doctor.lastName}, {doctor.specialty}</p>
                          <p><span className="font-medium">Transmission ID:</span> {selectedExcuse.transmissionId}</p>
                          <p><span className="font-medium">Status:</span> {selectedExcuse.status.charAt(0).toUpperCase() + selectedExcuse.status.slice(1)}</p>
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

                  {/* Actions */}
                  {selectedExcuse.status !== 'verified' && (
                    <div className="flex gap-4">
                      <Button
                        onClick={() => handleVerify(selectedExcuse.id)}
                        className="flex-1"
                      >
                        <CheckCircle2 className="mr-2 h-4 w-4" />
                        Verify & Approve Excuse
                      </Button>
                    </div>
                  )}

                  {selectedExcuse.status === 'verified' && (
                    <div className="rounded-lg bg-green-50 p-4">
                      <div className="flex items-center space-x-2">
                        <CheckCircle2 className="h-5 w-5 text-green-600" />
                        <div>
                          <p className="font-semibold text-green-900">Excuse Verified</p>
                          <p className="text-sm text-green-700">
                            Verified by {selectedExcuse.verifiedBy} on {selectedExcuse.verifiedAt && formatDate(selectedExcuse.verifiedAt)}
                          </p>
                        </div>
                      </div>
                    </div>
                  )}
                </div>
              </>
            );
          })()}
        </DialogContent>
      </Dialog>

      <Footer />
    </div>
  );
}