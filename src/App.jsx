import React, { useState } from 'react';
import {
  LayoutDashboard,
  Calendar,
  Users,
  LineChart,
  PlusCircle,
  List,
  Bell,
  AlertTriangle,
  CheckCircle,
  XCircle,
  Search,
  ArrowLeft,
  Sparkles,
  DollarSign,
  HeartPulse,
  FileText,
  CalendarClock,
  Menu,
  X,
  ChevronDown,
  User,
  Clock,
  Mail,
  Phone,
  ArrowUp,
  ArrowDown,
  TrendingUp,
  MoreVertical,
  Activity,
  Droplet,
  Thermometer
} from 'lucide-react';
import { 
  BarChart, 
  Bar, 
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip, 
  Legend, 
  ResponsiveContainer, 
  PieChart, 
  Pie, 
  Cell,
  Sector 
} from 'recharts';

// --- Enhanced Mock Data ---

const MOCK_DOCTORS = [
  { id: 'dr_aris', name: 'Dr. Aris', specialty: 'General' },
  { id: 'dr_bates', name: 'Dr. Bates', specialty: 'Cardiology' },
  { id: 'dr_chen', name: 'Dr. Chen', specialty: 'Pediatrics' },
];

const MOCK_APPOINTMENTS = [
  { id: 1, time: '09:00 AM', patient: 'John Doe', doctorId: 'dr_aris', type: 'Annual Checkup', status: 'confirmed' },
  { id: 2, time: '09:30 AM', patient: 'Sarah Connor', doctorId: 'dr_aris', type: 'Follow-up', status: 'confirmed' },
  { id: 3, time: '10:00 AM', patient: 'Kyle Reese', doctorId: 'dr_bates', type: 'New Patient', status: 'pending' },
  { id: 4, time: '10:00 AM', patient: 'Marcus Wright', doctorId: 'dr_aris', type: 'Consultation', status: 'confirmed' },
  { id: 5, time: '11:00 AM', patient: 'Kate Brewster', doctorId: 'dr_chen', type: 'Sick Visit', status: 'cancelled' },
  { id: 6, time: '01:00 PM', patient: 'Patient A', doctorId: 'dr_aris', type: 'Follow-up', status: 'confirmed' },
  { id: 7, time: '02:30 PM', patient: 'Patient B', doctorId: 'dr_bates', type: 'Echocardiogram', status: 'confirmed' },
];

const MOCK_ALERTS = [
  { id: 1, type: 'lab', text: 'New lab results for Sarah Connor.', priority: 'high', time: '10m ago' },
  { id: 2, type: 'rx', text: 'Pending prescription for John Doe.', priority: 'medium', time: '45m ago' },
  { id: 3, type: 'system', text: 'Referral for Kyle Reese is ready.', priority: 'low', time: '2h ago' },
];

const MOCK_PATIENTS = [
  { 
    id: 101, 
    name: 'Sarah Connor', 
    dob: '1984-05-13', 
    nextAppointment: '2025-11-15', 
    avatar: 'SC', 
    email: 's.connor@test.com', 
    phone: '(555) 123-4567', 
    lastVisit: '2025-06-15',
    pcp: 'Dr. Aris',
    address: '123 Main St, Los Angeles, CA 90001',
    insurance: { provider: 'BlueCross', memberId: 'XG123456789' },
    emergencyContact: { name: 'John Connor', phone: '(555) 987-6543', relation: 'Son' },
    allergies: ['Penicillin'],
    currentMedications: [
      { name: 'Lisinopril', dosage: '10mg Daily' }
    ]
  },
  { 
    id: 102, 
    name: 'John Doe', 
    dob: '1990-01-20', 
    nextAppointment: '2025-11-10', 
    avatar: 'JD', 
    email: 'j.doe@test.com', 
    phone: '(555) 234-5678', 
    lastVisit: '2025-09-02',
    pcp: 'Dr. Bates',
    address: '456 Oak Ave, New York, NY 10001',
    insurance: { provider: 'Aetna', memberId: 'AET987654321' },
    emergencyContact: { name: 'Jane Doe', phone: '(555) 876-5432', relation: 'Spouse' },
    allergies: ['None reported'],
    currentMedications: []
  },
  { 
    id: 103, 
    name: 'Kyle Reese', 
    dob: '1981-03-15', 
    nextAppointment: null, 
    avatar: 'KR', 
    email: 'k.reese@test.com', 
    phone: '(555) 345-6789', 
    lastVisit: '2025-10-01',
    pcp: 'Dr. Chen',
    address: '789 Pine Ln, Chicago, IL 60601',
    insurance: { provider: 'Cigna', memberId: 'CGN456789123' },
    emergencyContact: { name: 'Sarah Connor', phone: '(555) 123-4567', relation: 'Acquaintance' },
    allergies: ['Shellfish', 'Aspirin'],
    currentMedications: [
      { name: 'Metformin', dosage: '500mg Twice Daily' },
      { name: 'Atorvastatin', dosage: '20mg Daily' }
    ]
  },
  { 
    id: 104, 
    name: 'Kate Brewster', 
    dob: '1985-07-29', 
    nextAppointment: '2025-12-01', 
    avatar: 'KB', 
    email: 'k.brewster@test.com', 
    phone: '(555) 456-7890', 
    lastVisit: '2025-08-19',
    pcp: 'Dr. Aris',
    address: '321 Elm Blvd, Miami, FL 33101',
    insurance: { provider: 'UnitedHealthcare', memberId: 'UHC789123456' },
    emergencyContact: { name: 'John Connor', phone: '(555) 987-6543', relation: 'Husband' },
    allergies: ['None reported'],
    currentMedications: [
      { name: 'Albuterol Inhaler', dosage: 'As needed' }
    ]
  },
  { 
    id: 105, 
    name: 'Marcus Wright', 
    dob: '1975-11-22', 
    nextAppointment: null, 
    avatar: 'MW', 
    email: 'm.wright@test.com', 
    phone: '(555) 567-8901', 
    lastVisit: '2025-10-05',
    pcp: 'Dr. Bates',
    address: '654 Maple Dr, Austin, TX 78701',
    insurance: { provider: 'Humana', memberId: 'HUM159357' },
    emergencyContact: { name: 'Dr. Serena Kogan', phone: '(555) 111-2222', relation: 'Physician' },
    allergies: ['Peanuts'],
    currentMedications: []
  },
];

const MOCK_PATIENT_HISTORY = [
  { id: 1, date: '2025-06-15', note: 'Annual checkup. All vitals normal. Discussed preventative care.', doctor: 'Dr. Aris', tags: ['Checkup', 'Preventative'] },
  { id: 2, date: '2025-01-10', note: 'Follow-up for flu symptoms. Prescribed rest and fluids.', doctor: 'Dr. Aris', tags: ['Sick Visit', 'Flu'] },
  { id: 3, date: '2024-11-05', note: 'Initial consultation. Full medical history taken.', doctor: 'Dr. Chen', tags: ['New Patient'] },
];

const MOCK_VITALS = [
  { id: 1, name: 'Blood Pressure', value: '120/80', unit: 'mmHg', icon: <HeartPulse className="text-red-500" />, trend: 'stable' },
  { id: 2, name: 'Heart Rate', value: '72', unit: 'bpm', icon: <Activity className="text-blue-500" />, trend: 'up' },
  { id: 3, name: 'Blood Glucose', value: '95', unit: 'mg/dL', icon: <Droplet className="text-yellow-500" />, trend: 'stable' },
  { id: 4, name: 'Temperature', value: '98.6', unit: '°F', icon: <Thermometer className="text-orange-500" />, trend: 'down' },
];

const MOCK_LABS = [
  { id: 1, name: 'Complete Blood Count (CBC)', date: '2025-06-15', status: 'Results Ready' },
  { id: 2, name: 'Lipid Panel', date: '2025-06-15', status: 'Results Ready' },
  { id: 3, name: 'Thyroid Panel', date: '2025-01-10', status: 'Results Ready' },
];

const MOCK_BILLING = [
  { id: 1, date: '2025-06-15', service: 'Annual Checkup', amount: '$250.00', status: 'Paid' },
  { id: 2, date: '2025-01-10', service: 'Sick Visit', amount: '$120.00', status: 'Paid' },
  { id: 3, date: '2024-11-05', service: 'New Patient Consultation', amount: '$300.00', status: 'Pending' },
];

// --- New Mock Data for Analytics ---
const MOCK_APPOINTMENT_VOLUME = [
  { name: 'May', Appointments: 180 },
  { name: 'Jun', Appointments: 220 },
  { name: 'Jul', Appointments: 200 },
  { name: 'Aug', Appointments: 250 },
  { name: 'Sep', Appointments: 230 },
  { name: 'Oct', Appointments: 270 },
];

const MOCK_REVENUE_DATA = [
  { name: 'Consultations', value: 45000 },
  { name: 'Annual Checkups', value: 25000 },
  { name: 'Specialty Visits', value: 20000 },
  { name: 'Lab Work', value: 10000 },
];
const REVENUE_COLORS = ['#0088FE', '#00C49F', '#FFBB28', '#FF8042'];

const MOCK_APPT_TYPE_DATA = [
  { name: 'Annual Checkup', value: 400 },
  { name: 'Follow-up', value: 300 },
  { name: 'New Patient', value: 200 },
  { name: 'Sick Visit', value: 100 },
];
const APPT_TYPE_COLORS = ['#8884d8', '#82ca9d', '#FFBB28', '#FF8042'];


// --- Main App Component ---

export default function App() {
  const [activeTab, setActiveTab] = useState('Dashboard');
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  const renderActiveTab = () => {
    switch (activeTab) {
      case 'Dashboard':
        return <Dashboard />;
      case 'Calendar':
        return <CalendarView />;
      case 'Patients':
        return <PatientManagement />;
      case 'Analytics':
        return <Analytics />;
      default:
        return <Dashboard />;
    }
  };

  return (
    <div className="flex h-screen min-h-screen w-full bg-gray-50 font-inter">
      {/* --- Sidebar (Desktop) --- */}
      <aside className="hidden md:flex md:flex-col w-64 bg-white border-r border-gray-200">
        <div className="flex items-center justify-center h-16 border-b">
          <h1 className="text-2xl font-bold text-blue-600">DOC DOC</h1>
        </div>
        <nav className="flex-1 p-4 space-y-2">
          <NavItem
            icon={<LayoutDashboard size={20} />}
            label="Dashboard"
            isActive={activeTab === 'Dashboard'}
            onClick={() => setActiveTab('Dashboard')}
          />
          <NavItem
            icon={<Calendar size={20} />}
            label="Calendar"
            isActive={activeTab === 'Calendar'}
            onClick={() => setActiveTab('Calendar')}
          />
          <NavItem
            icon={<Users size={20} />}
            label="Patients"
            isActive={activeTab === 'Patients'}
            onClick={() => setActiveTab('Patients')}
          />
          <NavItem
            icon={<LineChart size={20} />}
            label="Analytics"
            isActive={activeTab === 'Analytics'}
            onClick={() => setActiveTab('Analytics')}
          />
        </nav>
        <div className="p-4 border-t border-gray-200">
          <UserMenu />
        </div>
      </aside>
      
      {/* --- Mobile Menu (Overlay) --- */}
      {isMobileMenuOpen && (
        <div
          className="fixed inset-0 z-40 bg-black/50 backdrop-blur-sm md:hidden"
          onClick={() => setIsMobileMenuOpen(false)}
        >
          <aside className="fixed top-0 left-0 w-64 h-full bg-white border-r border-gray-200 z-50 flex flex-col">
            <div className="flex items-center justify-between h-16 border-b px-4">
              <h1 className="text-2xl font-bold text-blue-600">Clinic OS</h1>
              <button onClick={() => setIsMobileMenuOpen(false)} className="text-gray-500">
                <X size={24} />
              </button>
            </div>
            <nav className="flex-1 p-4 space-y-2">
              <NavItem
                icon={<LayoutDashboard size={20} />}
                label="Dashboard"
                isActive={activeTab === 'Dashboard'}
                onClick={() => { setActiveTab('Dashboard'); setIsMobileMenuOpen(false); }}
              />
              <NavItem
                icon={<Calendar size={20} />}
                label="Calendar"
                isActive={activeTab === 'Calendar'}
                onClick={() => { setActiveTab('Calendar'); setIsMobileMenuOpen(false); }}
              />
              <NavItem
                icon={<Users size={20} />}
                label="Patients"
                isActive={activeTab === 'Patients'}
                onClick={() => { setActiveTab('Patients'); setIsMobileMenuOpen(false); }}
              />
              <NavItem
                icon={<LineChart size={20} />}
                label="Analytics"
                isActive={activeTab === 'Analytics'}
                onClick={() => { setActiveTab('Analytics'); setIsMobileMenuOpen(false); }}
              />
            </nav>
            <div className="p-4 border-t">
              <UserMenu />
            </div>
          </aside>
        </div>
      )}

      {/* --- Main Content Area --- */}
      <div className="flex-1 flex flex-col overflow-hidden">
        {/* --- Top Header (Mobile) --- */}
        <header className="md:hidden flex items-center justify-between h-16 bg-white border-b px-4">
          <button onClick={() => setIsMobileMenuOpen(true)} className="text-gray-600">
            <Menu size={24} />
          </button>
          <h2 className="text-xl font-semibold text-gray-800">{activeTab}</h2>
          <div className="w-8"></div> {/* Spacer */}
        </header>

        {/* --- Page Content --- */}
        <main className="flex-1 overflow-y-auto p-4 md:p-8 bg-gray-50">
          {renderActiveTab()}
        </main>
      </div>
    </div>
  );
}

// --- Navigation Components ---

function NavItem({ icon, label, isActive, onClick }) {
  return (
    <button
      onClick={onClick}
      className={`flex items-center w-full px-4 py-2.5 rounded-lg text-left text-sm font-medium transition-all duration-200
        ${isActive
          ? 'bg-blue-50 text-blue-600'
          : 'text-gray-600 hover:bg-gray-100 hover:text-gray-900'
        }
      `}
    >
      {React.cloneElement(icon, { className: 'w-5 h-5' })}
      <span className="ml-3">{label}</span>
    </button>
  );
}

function UserMenu() {
  return (
    <div className="flex items-center justify-between">
      <div className="flex items-center space-x-3">
        <div className="w-10 h-10 rounded-full bg-blue-600 text-white flex items-center justify-center font-semibold">
          DA
        </div>
        <div>
          <p className="text-sm font-semibold text-gray-900">Dr. Aris</p>
          <p className="text-xs text-gray-500">Clinician</p>
        </div>
      </div>
      <button className="text-gray-400 hover:text-gray-600">
        <ChevronDown size={16} />
      </button>
    </div>
  );
}

// --- Dashboard Screen ---

function Dashboard() {
  const today = new Date().toLocaleDateString('en-US', {
    weekday: 'long',
    month: 'long',
    day: 'numeric'
  });

  return (
    <div className="space-y-6">
      <h2 className="text-3xl font-bold text-gray-900">Dashboard</h2>
      
      {/* Quick Action Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <ActionCard
          icon={<PlusCircle className="text-blue-500" />}
          title="Book New Visit"
          color="blue"
        />
        <ActionCard
          icon={<List className="text-green-500" />}
          title="View Waitlist"
          color="green"
        />
        <ActionCard
          icon={<Bell className="text-yellow-500" />}
          title="Send Notification"
          color="yellow"
        />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Today's Timeline */}
        <div className="lg:col-span-2 bg-white p-6 rounded-lg shadow-sm border border-gray-200">
          <div className="flex justify-between items-center mb-4">
            <h3 className="text-xl font-semibold text-gray-900">Today's Timeline</h3>
            <span className="text-sm font-medium text-gray-500">{today}</span>
          </div>
          <div className="space-y-4 max-h-[400px] overflow-y-auto pr-2">
            {MOCK_APPOINTMENTS.map(appt => (
              <AppointmentItem key={appt.id} appt={appt} />
            ))}
          </div>
        </div>

        {/* System Alerts */}
        <div className="bg-white p-6 rounded-lg shadow-sm border border-gray-200">
          <h3 className="text-xl font-semibold text-gray-900 mb-4">System Alerts</h3>
          <div className="space-y-4">
            {MOCK_ALERTS.map(alert => (
              <AlertItem key={alert.id} alert={alert} />
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

function ActionCard({ icon, title, color }) {
  // Note: We need to ensure Tailwind JIT compiler picks up these dynamic classes.
  // In a real app, you might map colors to full class names.
  // For this environment, we'll construct them, but be aware of purging.
  const colorClasses = {
    blue: 'bg-blue-100',
    green: 'bg-green-100',
    yellow: 'bg-yellow-100',
  };
  
  return (
    <button className={`flex items-center p-5 bg-white rounded-lg shadow-sm border border-gray-200 hover:shadow-md hover:border-gray-300 transition-all`}>
      <div className={`p-3 rounded-full ${colorClasses[color]}`}>
        {React.cloneElement(icon, { size: 24 })}
      </div>
      <span className="ml-4 text-lg font-semibold text-gray-800">{title}</span>
    </button>
  );
}

function AppointmentItem({ appt }) {
  const patient = MOCK_PATIENTS.find(p => p.name === appt.patient);
  const doctor = MOCK_DOCTORS.find(d => d.id === appt.doctorId);

  const statusColors = {
    confirmed: 'border-l-green-500',
    pending: 'border-l-yellow-500',
    cancelled: 'border-l-red-500',
  };

  return (
    <div className={`flex items-center space-x-4 p-4 rounded-lg bg-gray-50 border border-l-4 ${statusColors[appt.status]}`}>
      <div className="w-16 text-sm font-semibold text-gray-700">{appt.time}</div>
      <div className="flex-shrink-0 w-10 h-10 rounded-full bg-blue-100 text-blue-600 flex items-center justify-center font-semibold">
        {patient?.avatar || 'P'}
      </div>
      <div className="flex-1 min-w-0">
        <p className="text-sm text-gray-900 font-semibold truncate">{appt.patient}</p>
        <p className="text-xs text-gray-500 truncate">{appt.type} with {doctor?.name}</p>
      </div>
      <div className={`hidden md:block text-xs font-semibold px-2.5 py-0.5 rounded-full capitalize 
        ${appt.status === 'confirmed' ? 'bg-green-100 text-green-700' :
          appt.status === 'pending' ? 'bg-yellow-100 text-yellow-700' :
          'bg-red-100 text-red-700'}`}>
        {appt.status}
      </div>
      <button className="text-gray-400 hover:text-gray-600">
        <MoreVertical size={16} />
      </button>
    </div>
  );
}

function AlertItem({ alert }) {
  const alertColors = {
    high: 'bg-red-50 border-red-200 text-red-800',
    medium: 'bg-yellow-50 border-yellow-200 text-yellow-800',
    low: 'bg-blue-50 border-blue-200 text-blue-800',
  };
  const alertIcons = {
    high: <AlertTriangle className="text-red-500" size={20} />,
    medium: <Bell className="text-yellow-500" size={20} />,
    low: <CheckCircle className="text-blue-500" size={20} />,
  };

  return (
    <div className={`flex items-start space-x-3 p-3 border rounded-lg ${alertColors[alert.priority]}`}>
      <div className="flex-shrink-0 mt-0.5">
        {alertIcons[alert.priority]}
      </div>
      <div className="flex-1">
        <p className="text-sm font-medium">{alert.text}</p>
        <p className="text-xs opacity-80">{alert.time}</p>
      </div>
    </div>
  );
}

// --- Calendar Screen ---

function CalendarView() {
  const [viewMode, setViewMode] = useState('Week');
  const [groupDoctors, setGroupDoctors] = useState(true);

  // Simple time slots for demonstration
  const timeSlots = ['09:00 AM', '10:00 AM', '11:00 AM', '12:00 PM', '01:00 PM', '02:00 PM', '03:00 PM', '04:00 PM'];

  return (
    <div className="space-y-6">
      <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
        <h2 className="text-3xl font-bold text-gray-900">Calendar</h2>
        
        {/* View Modes */}
        <div className="flex items-center space-x-2 bg-gray-200 p-1 rounded-lg">
          {['Day', 'Week', 'Month'].map(mode => (
            <button
              key={mode}
              onClick={() => setViewMode(mode)}
              className={`px-4 py-1.5 rounded-md text-sm font-medium transition-all
                ${viewMode === mode ? 'bg-white shadow-sm text-blue-600' : 'text-gray-600 hover:text-gray-800'}
              `}
            >
              {mode}
            </button>
          ))}
        </div>
      </div>
      
      {/* Calendar Grid */}
      <div className="bg-white rounded-lg shadow-sm border border-gray-200 overflow-hidden">
        {/* Calendar Header */}
        <div className="flex items-center justify-between p-4 border-b border-gray-200">
          <h3 className="text-xl font-semibold">Week View</h3>
          <div className="flex items-center space-x-3">
            <span className="text-sm font-medium text-gray-700">
              Group by Doctor
            </span>
            <button
              onClick={() => setGroupDoctors(!groupDoctors)}
              className={`relative inline-flex items-center h-6 rounded-full w-11 transition-colors
                ${groupDoctors ? 'bg-blue-600' : 'bg-gray-300'}
              `}
            >
              <span className={`inline-block w-4 h-4 transform bg-white rounded-full transition-transform ${groupDoctors ? 'translate-x-6' : 'translate-x-1'}`} />
            </button>
          </div>
        </div>

        {/* Calendar Body */}
        <div className="flex flex-col">
          {/* Doctor Headers */}
          <div className="flex border-b border-gray-200">
            <div className="w-20 flex-shrink-0 p-3 text-xs font-medium text-gray-500">TIME</div>
            {groupDoctors ? (
              MOCK_DOCTORS.map(doc => (
                <div key={doc.id} className="flex-1 p-3 text-center font-semibold text-gray-800 border-l border-gray-200">
                  {doc.name}
                </div>
              ))
            ) : (
              <div className="flex-1 p-3 text-center font-semibold text-gray-800 border-l border-gray-200">All Appointments</div>
            )}
          </div>

          {/* Time Slots */}
          <div className="flex-1 overflow-x-auto">
            {timeSlots.map(time => (
              <div key={time} className="flex min-h-[100px] border-b border-gray-200">
                <div className="w-20 flex-shrink-0 p-3 text-xs font-medium text-gray-500 border-r border-gray-200">{time}</div>
                {groupDoctors ? (
                  MOCK_DOCTORS.map(doc => {
                    const appt = MOCK_APPOINTMENTS.find(a => a.time === time && a.doctorId === doc.id && a.status !== 'cancelled');
                    return (
                      <div key={doc.id} className="flex-1 p-2 border-l border-gray-200">
                        {appt && <CalendarAppointment appt={appt} />}
                      </div>
                    );
                  })
                ) : (
                  <div className="flex-1 p-2 border-l border-gray-200 space-y-2">
                    {MOCK_APPOINTMENTS.filter(a => a.time === time && a.status !== 'cancelled').map(appt => (
                      <CalendarAppointment key={appt.id} appt={appt} />
                    ))}
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

function CalendarAppointment({ appt }) {
  const statusColors = {
    confirmed: 'bg-green-100 border-green-500 text-green-800',
    pending: 'bg-yellow-100 border-yellow-500 text-yellow-800',
  };
  return (
    <button className={`w-full text-left p-2 rounded-lg border ${statusColors[appt.status]} hover:shadow-md transition-all`}>
      <p className="text-sm font-semibold">{appt.patient}</p>
      <p className="text-xs opacity-90">{appt.type}</p>
    </button>
  );
}

// --- Patient Management Screen ---

function PatientManagement() {
  const [selectedPatient, setSelectedPatient] = useState(null);
  const [searchTerm, setSearchTerm] = useState('');

  const filteredPatients = MOCK_PATIENTS.filter(p =>
    p.name.toLowerCase().includes(searchTerm.toLowerCase())
  );

  if (selectedPatient) {
    return (
      <PatientProfile
        patient={selectedPatient}
        onBack={() => setSelectedPatient(null)}
      />
    );
  }

  return (
    <div className="space-y-6">
      <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
        <h2 className="text-3xl font-bold text-gray-900">Patient Management</h2>
        <button className="flex items-center gap-2 px-4 py-2 bg-blue-600 text-white rounded-lg text-sm font-medium hover:bg-blue-700 shadow-sm">
          <PlusCircle size={18} />
          Add New Patient
        </button>
      </div>
      
      {/* Search Bar */}
      <div className="relative">
        <input
          type="text"
          placeholder="Search patients by name, email, or phone..."
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          className="w-full p-3 pl-10 border border-gray-300 rounded-lg shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
        />
        <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" size={20} />
      </div>

      {/* Patient List */}
      <div className="bg-white rounded-lg shadow-sm border border-gray-200">
        <div className="divide-y divide-gray-200">
          {filteredPatients.map(patient => (
            <div
              key={patient.id}
              onClick={() => setSelectedPatient(patient)}
              className="flex items-center space-x-4 p-4 hover:bg-gray-50 cursor-pointer"
            >
              <div className="w-10 h-10 rounded-full bg-sky-100 text-sky-600 flex items-center justify-center font-semibold">
                {patient.avatar}
              </div>
              <div className="flex-1 grid grid-cols-2 md:grid-cols-5 gap-4 items-center">
                <div>
                  <p className="text-sm font-semibold text-blue-600">{patient.name}</p>
                  <p className="text-xs text-gray-500">DOB: {patient.dob}</p>
                </div>
                <div className="hidden md:block">
                  <p className="text-sm text-gray-700">{patient.email}</p>
                  <p className="text-xs text-gray-500">Email</p>
                </div>
                <div className="hidden md:block">
                  <p className="text-sm text-gray-700">{patient.phone}</p>
                  <p className="text-xs text-gray-500">Phone</p>
                </div>
                <div className="hidden md:block">
                  <p className="text-sm text-gray-700">{patient.lastVisit}</p>
                  <p className="text-xs text-gray-500">Last Visit</p>
                </div>
                <div className="text-right">
                  <p className="text-sm font-medium text-gray-800">
                    {patient.nextAppointment || 'N/A'}
                  </p>
                  <p className="text-xs text-gray-500">Next Visit</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

// --- Patient Profile Sub-Screen ---

function PatientProfile({ patient, onBack }) {
  const [activeTab, setActiveTab] = useState('Overview');

  const tabs = [
    { name: 'Overview', icon: <User size={18} /> },
    { name: 'History & Notes', icon: <FileText size={18} /> },
    { name: 'Vitals & Labs', icon: <HeartPulse size={18} /> },
    { name: 'Billing', icon: <DollarSign size={18} /> },
    { name: 'Upcoming Appointments', icon: <CalendarClock size={18} /> },
  ];

  const renderTabContent = () => {
    switch (activeTab) {
      case 'Overview':
        return <PatientOverviewTab patient={patient} />;
      case 'History & Notes':
        return <PatientHistoryTab />;
      case 'Vitals & Labs':
        return <PatientVitalsTab />;
      case 'Billing':
        return <PatientBillingTab />;
      case 'Upcoming Appointments':
        return <PatientAppointmentsTab />;
      default:
        return null;
    }
  };

  return (
    <div className="space-y-6">
      {/* Back Button & Header */}
      <div className="flex items-center space-x-3 mb-4">
        <button onClick={onBack} className="p-2 rounded-full hover:bg-gray-200 transition-colors">
          <ArrowLeft size={20} className="text-gray-700" />
        </button>
        <h2 className="text-3xl font-bold text-gray-900">{patient.name}</h2>
      </div>

      {/* Patient Info Header */}
      <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6 flex flex-col md:flex-row items-start md:items-center gap-6">
        <div className="w-20 h-20 rounded-full bg-sky-600 text-white flex items-center justify-center font-bold text-3xl flex-shrink-0">
          {patient.avatar}
        </div>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-x-8 gap-y-4 flex-1">
          <div>
            <p className="text-xs text-gray-500 font-medium uppercase">Date of Birth</p>
            <p className="text-sm font-semibold text-gray-800">{patient.dob}</p>
          </div>
          <div>
            <p className="text-xs text-gray-500 font-medium uppercase">Email</p>
            <p className="text-sm font-semibold text-gray-800">{patient.email}</p>
          </div>
          <div>
            <p className="text-xs text-gray-500 font-medium uppercase">Phone</p>
            <p className="text-sm font-semibold text-gray-800">{patient.phone}</p>
          </div>
          <div>
            <p className="text-xs text-gray-500 font-medium uppercase">Last Visit</p>
            <p className="text-sm font-semibold text-gray-800">{patient.lastVisit}</p>
          </div>
          <div>
            <p className="text-xs text-gray-500 font-medium uppercase">PCP</p>
            <p className="text-sm font-semibold text-gray-800">{patient.pcp}</p>
          </div>
        </div>
      </div>

      <div className="bg-white rounded-lg shadow-sm border border-gray-200">
        {/* Profile Tabs */}
        <div className="border-b border-gray-200">
          <nav className="flex flex-wrap -mb-px px-4" aria-label="Tabs">
            {tabs.map(tab => (
              <button
                key={tab.name}
                onClick={() => setActiveTab(tab.name)}
                className={`flex items-center gap-2 py-4 px-5 text-sm font-medium border-b-2
                  ${activeTab === tab.name
                    ? 'border-blue-500 text-blue-600'
                    : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'}
                `}
              >
                {tab.icon}
                {tab.name}
              </button>
            ))}
          </nav>
        </div>

        {/* Tab Content */}
        <div>
          {renderTabContent()}
        </div>
      </div>
    </div>
  );
}

function PatientOverviewTab({ patient }) {
  return (
    <div className="p-6 grid grid-cols-1 md:grid-cols-2 gap-6">
      {/* Column 1 */}
      <div className="space-y-6">
        {/* Allergies */}
        <InfoCard icon={<HeartPulse size={20} className="text-red-500" />} title="Allergies">
          {patient.allergies.length > 0 ? (
            <ul className="list-disc list-inside space-y-1">
              {patient.allergies.map(allergy => (
                <li key={allergy} className="text-sm text-gray-700">{allergy}</li>
              ))}
            </ul>
          ) : (
            <p className="text-sm text-gray-500">None reported</p>
          )}
        </InfoCard>

        {/* Current Medications */}
        <InfoCard icon={<List size={20} className="text-blue-500" />} title="Current Medications">
          {patient.currentMedications.length > 0 ? (
            <ul className="space-y-2">
              {patient.currentMedications.map(med => (
                <li key={med.name} className="text-sm">
                  <span className="font-semibold text-gray-800">{med.name}</span>
                  <span className="text-gray-600"> - {med.dosage}</span>
                </li>
              ))}
            </ul>
          ) : (
            <p className="text-sm text-gray-500">None reported</p>
          )}
        </InfoCard>
      </div>

      {/* Column 2 */}
      <div className="space-y-6">
        {/* Emergency Contact */}
        <InfoCard icon={<AlertTriangle size={20} className="text-yellow-500" />} title="Emergency Contact">
          <p className="text-sm font-semibold text-gray-800">{patient.emergencyContact.name}</p>
          <p className="text-sm text-gray-600">{patient.emergencyContact.relation}</p>
          <p className="text-sm text-gray-600">{patient.emergencyContact.phone}</p>
        </InfoCard>

        {/* Insurance */}
        <InfoCard icon={<DollarSign size={20} className="text-green-500" />} title="Insurance">
          <p className="text-sm font-semibold text-gray-800">{patient.insurance.provider}</p>
          <p className="text-sm text-gray-600">ID: {patient.insurance.memberId}</p>
        </InfoCard>
        
        {/* Address */}
        <InfoCard icon={<User size={20} className="text-gray-500" />} title="Address">
          <p className="text-sm text-gray-600">{patient.address}</p>
        </InfoCard>
      </div>
    </div>
  );
}

function InfoCard({ icon, title, children }) {
  return (
    <div className="bg-gray-50 border border-gray-200 rounded-lg p-4">
      <div className="flex items-center gap-3 mb-3">
        <div className="flex-shrink-0 w-8 h-8 rounded-full bg-white border border-gray-200 flex items-center justify-center">
          {icon}
        </div>
        <h3 className="text-md font-semibold text-gray-900">{title}</h3>
      </div>
      <div>
        {children}
      </div>
    </div>
  );
}

function PatientHistoryTab() {
  return (
    <div className="p-6 space-y-6">
      <div className="flex justify-end">
        <button className="flex items-center gap-2 px-4 py-2 bg-gradient-to-r from-blue-500 to-indigo-600 text-white rounded-lg text-sm font-medium hover:from-blue-600 hover:to-indigo-700 shadow-md transition-all">
          <Sparkles size={16} />
          Summarize History
        </button>
      </div>
      <div className="space-y-4">
        {MOCK_PATIENT_HISTORY.map(entry => (
          <div key={entry.id} className="p-4 border border-gray-200 rounded-lg shadow-sm bg-gray-50">
            <div className="flex justify-between items-center mb-2">
              <p className="text-sm font-semibold text-gray-800">{entry.date}</p>
              <p className="text-xs text-gray-500">with {entry.doctor}</p>
            </div>
            <p className="mt-1 text-sm text-gray-700">{entry.note}</p>
            <div className="mt-3 flex gap-2">
              {entry.tags.map(tag => (
                <span key={tag} className="px-2 py-0.5 bg-blue-100 text-blue-700 rounded-full text-xs font-medium">{tag}</span>
              ))}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

function PatientVitalsTab() {
  return (
    <div className="p-6">
      <h3 className="text-lg font-semibold text-gray-900 mb-4">Vitals</h3>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
        {MOCK_VITALS.map(vital => (
          <div key={vital.id} className="p-4 border border-gray-200 rounded-lg bg-white shadow-sm">
            <div className="flex items-center justify-between mb-2">
              <span className="text-sm font-medium text-gray-600">{vital.name}</span>
              <div className="p-1.5 bg-gray-100 rounded-full">{React.cloneElement(vital.icon, { size: 18 })}</div>
            </div>
            <p className="text-2xl font-bold text-gray-900">{vital.value} <span className="text-base font-normal text-gray-500">{vital.unit}</span></p>
          </div>
        ))}
      </div>
      
      <h3 className="text-lg font-semibold text-gray-900 mb-4">Lab Results</h3>
      <div className="divide-y divide-gray-200 border border-gray-200 rounded-lg">
        {MOCK_LABS.map(lab => (
          <div key={lab.id} className="flex items-center justify-between p-4">
            <div>
              <p className="text-sm font-medium text-gray-800">{lab.name}</p>
              <p className="text-xs text-gray-500">{lab.date}</p>
            </div>
            <button className="text-sm font-medium text-blue-600 hover:underline">
              View Results
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}

function PatientBillingTab() {
  return (
    <div className="p-6">
      <div className="flow-root">
        <div className="-mx-4 -my-2 overflow-x-auto sm:-mx-6 lg:-mx-8">
          <div className="inline-block min-w-full py-2 align-middle sm:px-6 lg:px-8">
            <table className="min-w-full divide-y divide-gray-300">
              <thead>
                <tr>
                  <th scope="col" className="py-3.5 pl-4 pr-3 text-left text-sm font-semibold text-gray-900 sm:pl-0">Date</th>
                  <th scope="col" className="px-3 py-3.5 text-left text-sm font-semibold text-gray-900">Service</th>
                  <th scope="col" className="px-3 py-3.5 text-left text-sm font-semibold text-gray-900">Amount</th>
                  <th scope="col" className="px-3 py-3.5 text-left text-sm font-semibold text-gray-900">Status</th>
                  <th scope="col" className="relative py-3.5 pl-3 pr-4 sm:pr-0"><span className="sr-only">Action</span></th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-200">
                {MOCK_BILLING.map((invoice) => (
                  <tr key={invoice.id}>
                    <td className="whitespace-nowrap py-4 pl-4 pr-3 text-sm font-medium text-gray-900 sm:pl-0">{invoice.date}</td>
                    <td className="whitespace-nowrap px-3 py-4 text-sm text-gray-500">{invoice.service}</td>
                    <td className="whitespace-nowrap px-3 py-4 text-sm text-gray-500">{invoice.amount}</td>
                    <td className="whitespace-nowrap px-3 py-4 text-sm">
                      <span className={`px-2.5 py-0.5 rounded-full text-xs font-medium ${invoice.status === 'Paid' ? 'bg-green-100 text-green-700' : 'bg-yellow-100 text-yellow-700'}`}>
                        {invoice.status}
                      </span>
                    </td>
                    <td className="relative whitespace-nowrap py-4 pl-3 pr-4 text-right text-sm font-medium sm:pr-0">
                      <a href="#" className="text-blue-600 hover:text-blue-900">
                        View
                      </a>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  );
}


function PatientAppointmentsTab() {
  return (
    <div className="p-6 space-y-4">
      <div className="p-4 bg-blue-50 border border-blue-200 rounded-lg">
        <h3 className="text-lg font-semibold text-gray-900">Upcoming: Nov 15, 2025 at 10:30 AM</h3>
        <p className="text-sm text-gray-600 mt-1">Annual Physical with Dr. Aris</p>
        <div className="flex gap-4 mt-4">
          <button className="flex items-center gap-2 px-4 py-2 bg-white border border-gray-300 rounded-lg text-sm font-medium hover:bg-gray-50 shadow-sm">
            Reschedule
          </button>
          <button className="flex items-center gap-2 px-4 py-2 bg-gradient-to-r from-amber-400 to-orange-500 text-white rounded-lg text-sm font-medium hover:from-amber-500 hover:to-orange-600 shadow-md transition-all">
            <Sparkles size={16} />
            Draft AI Reminder
          </button>
        </div>
      </div>
    </div>
  );
}

// --- Analytics Screen ---

function Analytics() {
  const [dateRange, setDateRange] = useState('Last 6 Months');

  return (
    <div className="space-y-6">
      <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
        <h2 className="text-3xl font-bold text-gray-900">Analytics</h2>
        
        {/* Date Range Filter */}
        <div className="flex items-center space-x-2 bg-gray-200 p-1 rounded-lg">
          {['Last 30 Days', 'Last 6 Months', 'All Time'].map(range => (
            <button
              key={range}
              onClick={() => setDateRange(range)}
              className={`px-4 py-1.5 rounded-md text-sm font-medium transition-all
                ${dateRange === range ? 'bg-white shadow-sm text-blue-600' : 'text-gray-600 hover:text-gray-800'}
              `}
            >
              {range}
            </button>
          ))}
        </div>
      </div>
      
      {/* KPI Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        <KpiCard title="Appointment Volume" value="1,204" change="+5.2%" isUp={true} />
        <KpiCard title="Total Revenue" value="$80,500" change="+8.1%" isUp={true} />
        <KpiCard title="No-Show Rate" value="8.3%" change="-1.1%" isUp={false} />
        <KpiCard title="Avg. Wait Time" value="12 min" change="+2 min" isUp={false} isTime={true} />
      </div>

      {/* Charts */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Bar Chart: Appointment Volume */}
        <div className="bg-white p-6 rounded-lg shadow-sm border border-gray-200">
          <h3 className="text-lg font-semibold text-gray-900 mb-4">Appointment Volume ({dateRange})</h3>
          <div className="h-80">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart
                data={MOCK_APPOINTMENT_VOLUME}
                margin={{
                  top: 5,
                  right: 0,
                  left: -20, // Adjust left margin to pull Y-axis labels closer
                  bottom: 5,
                }}
              >
                <CartesianGrid strokeDasharray="3 3" vertical={false} />
                <XAxis dataKey="name" fontSize={12} />
                <YAxis fontSize={12} />
                <Tooltip
                  contentStyle={{ backgroundColor: 'white', borderRadius: '8px', boxShadow: '0 4px 12px rgba(0,0,0,0.1)' }}
                  cursor={{ fill: 'rgba(239, 246, 255, 0.5)' }} // light-blue-50 with opacity
                />
                <Bar dataKey="Appointments" fill="#3B82F6" radius={[4, 4, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>
        
        {/* Pie Chart: Revenue by Service */}
        <div className="bg-white p-6 rounded-lg shadow-sm border border-gray-200">
          <h3 className="text-lg font-semibold text-gray-900 mb-4">Revenue by Service ({dateRange})</h3>
          <div className="h-80">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={MOCK_REVENUE_DATA}
                  cx="50%"
                  cy="50%"
                  innerRadius={60}
                  outerRadius={100}
                  fill="#8884d8"
                  paddingAngle={5}
                  dataKey="value"
                >
                  {MOCK_REVENUE_DATA.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={REVENUE_COLORS[index % REVENUE_COLORS.length]} />
                  ))}
                </Pie>
                <Tooltip
                  formatter={(value) => `$${value.toLocaleString()}`}
                  contentStyle={{ backgroundColor: 'white', borderRadius: '8px', boxShadow: '0 4px 12px rgba(0,0,0,0.1)' }}
                />
                <Legend iconType="circle" />
              </PieChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Pie Chart: Appointments by Type */}
        <div className="bg-white p-6 rounded-lg shadow-sm border border-gray-200">
          <h3 className="text-lg font-semibold text-gray-900 mb-4">Appointments by Type ({dateRange})</h3>
          <div className="h-80">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={MOCK_APPT_TYPE_DATA}
                  cx="50%"
                  cy="50%"
                  outerRadius={100}
                  fill="#8884d8"
                  dataKey="value"
                  label={({ name, percent }) => `${name} (${(percent * 100).toFixed(0)}%)`}
                >
                  {MOCK_APPT_TYPE_DATA.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={APPT_TYPE_COLORS[index % APPT_TYPE_COLORS.length]} />
                  ))}
                </Pie>
                <Tooltip
                  formatter={(value) => `${value.toLocaleString()} appointments`}
                  contentStyle={{ backgroundColor: 'white', borderRadius: '8px', boxShadow: '0 4px 12px rgba(0,0,0,0.1)' }}
                />
              </PieChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Placeholder for another chart */}
        <div className="bg-white p-6 rounded-lg shadow-sm border border-gray-200 flex items-center justify-center">
          <div className="text-center">
            <LineChart size={48} className="text-gray-300 mx-auto" />
            <h3 className="text-lg font-semibold text-gray-900 mt-4">Patient Satisfaction</h3>
            <p className="text-sm text-gray-500 mt-1">Data coming soon</p>
          </div>
        </div>
      </div>
    </div>
  );
}

function KpiCard({ title, value, change, isUp, isTime = false }) {
  // Need to ensure JIT compiler picks these up.
  const bgClass = isUp ? 'bg-green-100' : 'bg-red-100';
  const textClass = isUp ? 'text-green-600' : 'text-red-600';
  
  // For Avg. Wait Time, "up" is bad (red), "down" is good (green)
  // But we pass isUp={false} for +2 min, which correctly makes it red.
  // If we passed isUp={true} for -1 min, it would be green.
  // The logic holds.

  return (
    <div className="bg-white p-6 rounded-lg shadow-sm border border-gray-200">
      <div className="flex items-center justify-between">
        <p className="text-sm font-medium text-gray-500">{title}</p>
        <span className={`p-1.5 ${bgClass} rounded-full`}>
          {isUp ? <TrendingUp size={16} className={textClass} /> : <ArrowDown size={16} className={textClass} />}
        </span>
      </div>
      <p className="text-3xl font-bold text-gray-900 mt-2">{value}</p>
      <p className={`text-sm font-medium mt-1 ${textClass}`}>
        {change} vs. last month
      </p>
    </div>
  );
}

// Remove old mock chart functions
/*
function MockBarChart() {
...
}

function MockDonutChart() {
...
}
*/


