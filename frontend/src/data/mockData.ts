import { Student, Doctor, School, Excuse, AuditLog } from '@/types';

export const mockStudents: Student[] = [
  {
    id: 'STU001',
    firstName: 'Emma',
    lastName: 'Johnson',
    grade: '3rd Grade',
    school: 'Lincoln Elementary School',
    schoolId: 'SCH001',
    dateOfBirth: '2016-05-12',
  },
  {
    id: 'STU002',
    firstName: 'Liam',
    lastName: 'Martinez',
    grade: '7th Grade',
    school: 'Washington Middle School',
    schoolId: 'SCH002',
    dateOfBirth: '2012-09-23',
  },
  {
    id: 'STU003',
    firstName: 'Sophia',
    lastName: 'Chen',
    grade: '10th Grade',
    school: 'Roosevelt High School',
    schoolId: 'SCH003',
    dateOfBirth: '2009-03-15',
  },
  {
    id: 'STU004',
    firstName: 'Noah',
    lastName: 'Williams',
    grade: '5th Grade',
    school: 'Lincoln Elementary School',
    schoolId: 'SCH001',
    dateOfBirth: '2014-11-08',
  },
];

export const mockDoctors: Doctor[] = [
  {
    id: 'DOC001',
    firstName: 'Sarah',
    lastName: 'Anderson',
    npi: '1234567890',
    specialty: 'Pediatrics',
    practice: 'Children\'s Health Center',
    phone: '(555) 123-4567',
    email: 'dr.anderson@childrenshealth.com',
  },
  {
    id: 'DOC002',
    firstName: 'Michael',
    lastName: 'Thompson',
    npi: '0987654321',
    specialty: 'Family Medicine',
    practice: 'Community Family Practice',
    phone: '(555) 234-5678',
    email: 'dr.thompson@communityfp.com',
  },
  {
    id: 'DOC003',
    firstName: 'Jennifer',
    lastName: 'Lee',
    npi: '1122334455',
    specialty: 'Urgent Care',
    practice: 'QuickCare Urgent Care',
    phone: '(555) 345-6789',
    email: 'dr.lee@quickcare.com',
  },
];

export const mockSchools: School[] = [
  {
    id: 'SCH001',
    name: 'Lincoln Elementary School',
    district: 'Central School District',
    address: '123 Education Lane, Springfield, ST 12345',
    phone: '(555) 111-2222',
    principalName: 'Dr. Robert Miller',
  },
  {
    id: 'SCH002',
    name: 'Washington Middle School',
    district: 'Central School District',
    address: '456 Learning Avenue, Springfield, ST 12345',
    phone: '(555) 222-3333',
    principalName: 'Ms. Patricia Davis',
  },
  {
    id: 'SCH003',
    name: 'Roosevelt High School',
    district: 'Central School District',
    address: '789 Scholar Drive, Springfield, ST 12345',
    phone: '(555) 333-4444',
    principalName: 'Mr. James Wilson',
  },
];

export const mockExcuses: Excuse[] = [
  {
    id: 'EXC001',
    transmissionId: 'TXN-2024-001-A7B9C',
    studentId: 'STU001',
    doctorId: 'DOC001',
    schoolId: 'SCH001',
    absenceStartDate: '2024-01-15',
    absenceEndDate: '2024-01-17',
    returnToSchoolDate: '2024-01-18',
    activityRestrictions: 'No physical education for 3 days',
    notes: 'Student should rest and stay hydrated. Follow up if symptoms persist.',
    status: 'verified',
    digitalSignature: 'SHA256:a7b9c3d4e5f6g7h8i9j0k1l2m3n4o5p6',
    encryptionMethod: 'AES-256, TLS 1.2',
    submittedAt: '2024-01-15T09:30:00Z',
    verifiedAt: '2024-01-15T10:15:00Z',
    verifiedBy: 'Jane Smith, School Nurse',
  },
  {
    id: 'EXC002',
    transmissionId: 'TXN-2024-002-B8C9D',
    studentId: 'STU002',
    doctorId: 'DOC002',
    schoolId: 'SCH002',
    absenceStartDate: '2024-01-16',
    absenceEndDate: '2024-01-16',
    returnToSchoolDate: '2024-01-17',
    status: 'received',
    digitalSignature: 'SHA256:b8c9d4e5f6g7h8i9j0k1l2m3n4o5p6q7',
    encryptionMethod: 'AES-256, TLS 1.2',
    submittedAt: '2024-01-16T08:45:00Z',
  },
  {
    id: 'EXC003',
    transmissionId: 'TXN-2024-003-C9D0E',
    studentId: 'STU003',
    doctorId: 'DOC003',
    schoolId: 'SCH003',
    absenceStartDate: '2024-01-17',
    absenceEndDate: '2024-01-18',
    returnToSchoolDate: '2024-01-19',
    activityRestrictions: 'No contact sports for 1 week',
    notes: 'Medical clearance required before returning to sports activities.',
    status: 'pending',
    digitalSignature: 'SHA256:c9d0e5f6g7h8i9j0k1l2m3n4o5p6q7r8',
    encryptionMethod: 'AES-256, TLS 1.2',
    submittedAt: '2024-01-17T14:20:00Z',
  },
];

export const mockAuditLogs: AuditLog[] = [
  {
    id: 'AUD001',
    excuseId: 'EXC001',
    action: 'Excuse Created',
    performedBy: 'Dr. Sarah Anderson',
    performedAt: '2024-01-15T09:30:00Z',
    details: 'Electronic excuse created and digitally signed',
  },
  {
    id: 'AUD002',
    excuseId: 'EXC001',
    action: 'Excuse Transmitted',
    performedBy: 'E-Excuses System',
    performedAt: '2024-01-15T09:30:15Z',
    details: 'Excuse securely transmitted to Lincoln Elementary School via encrypted channel',
  },
  {
    id: 'AUD003',
    excuseId: 'EXC001',
    action: 'Excuse Received',
    performedBy: 'Lincoln Elementary School',
    performedAt: '2024-01-15T09:30:30Z',
    details: 'Excuse received and logged in school system',
  },
  {
    id: 'AUD004',
    excuseId: 'EXC001',
    action: 'Excuse Verified',
    performedBy: 'Jane Smith, School Nurse',
    performedAt: '2024-01-15T10:15:00Z',
    details: 'Provider credentials verified, excuse approved',
  },
  {
    id: 'AUD005',
    excuseId: 'EXC002',
    action: 'Excuse Created',
    performedBy: 'Dr. Michael Thompson',
    performedAt: '2024-01-16T08:45:00Z',
    details: 'Electronic excuse created and digitally signed',
  },
  {
    id: 'AUD006',
    excuseId: 'EXC002',
    action: 'Excuse Transmitted',
    performedBy: 'E-Excuses System',
    performedAt: '2024-01-16T08:45:15Z',
    details: 'Excuse securely transmitted to Washington Middle School via encrypted channel',
  },
  {
    id: 'AUD007',
    excuseId: 'EXC002',
    action: 'Excuse Received',
    performedBy: 'Washington Middle School',
    performedAt: '2024-01-16T08:45:30Z',
    details: 'Excuse received and logged in school system',
  },
  {
    id: 'AUD008',
    excuseId: 'EXC003',
    action: 'Excuse Created',
    performedBy: 'Dr. Jennifer Lee',
    performedAt: '2024-01-17T14:20:00Z',
    details: 'Electronic excuse created and digitally signed',
  },
  {
    id: 'AUD009',
    excuseId: 'EXC003',
    action: 'Excuse Transmitted',
    performedBy: 'E-Excuses System',
    performedAt: '2024-01-17T14:20:15Z',
    details: 'Excuse securely transmitted to Roosevelt High School via encrypted channel',
  },
];

export const getStudentById = (id: string): Student | undefined => {
  return mockStudents.find((student) => student.id === id);
};

export const getDoctorById = (id: string): Doctor | undefined => {
  return mockDoctors.find((doctor) => doctor.id === id);
};

export const getSchoolById = (id: string): School | undefined => {
  return mockSchools.find((school) => school.id === id);
};

export const getExcuseById = (id: string): Excuse | undefined => {
  return mockExcuses.find((excuse) => excuse.id === id);
};

export const getAuditLogsByExcuseId = (excuseId: string): AuditLog[] => {
  return mockAuditLogs.filter((log) => log.excuseId === excuseId);
};