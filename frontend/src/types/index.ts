export interface Student {
  id: string;
  firstName: string;
  lastName: string;
  grade: string;
  school: string;
  schoolId: string;
  dateOfBirth: string;
}

export interface Doctor {
  id: string;
  firstName: string;
  lastName: string;
  npi: string;
  specialty: string;
  practice: string;
  phone: string;
  email: string;
}

export interface School {
  id: string;
  name: string;
  district: string;
  address: string;
  phone: string;
  principalName: string;
}

export interface Excuse {
  id: string;
  transmissionId: string;
  studentId: string;
  doctorId: string;
  schoolId: string;
  absenceStartDate: string;
  absenceEndDate: string;
  returnToSchoolDate: string;
  activityRestrictions?: string;
  notes?: string;
  status: 'pending' | 'received' | 'verified';
  digitalSignature: string;
  encryptionMethod: string;
  submittedAt: string;
  verifiedAt?: string;
  verifiedBy?: string;
}

export interface AuditLog {
  id: string;
  excuseId: string;
  action: string;
  performedBy: string;
  performedAt: string;
  details: string;
}