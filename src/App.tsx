import React, { useState, useEffect } from 'react';
import { 
  Briefcase, 
  Users, 
  FileText, 
  Upload, 
  User, 
  LogIn, 
  LogOut, 
  Settings, 
  Search, 
  MapPin, 
  Calendar,
  Eye,
  Download,
  CheckCircle,
  Clock,
  XCircle
} from 'lucide-react';
import JobCard from './components/JobCard';
import ApplicationForm from './components/ApplicationForm';
import AdminPanel from './components/AdminPanel';
import AuthForm from './components/AuthForm';

interface Job {
  id: string;
  title: string;
  company: string;
  location: string;
  type: string;
  salary: string;
  description: string;
  requirements: string[];
  postedDate: string;
  deadline: string;
}

interface Application {
  id: string;
  jobId: string;
  jobTitle: string;
  applicantName: string;
  applicantEmail: string;
  phone: string;
  status: 'pending' | 'reviewed' | 'accepted' | 'rejected';
  submittedDate: string;
  documents: {
    cv: string;
    coverLetter: string;
    certificates: string[];
  };
}

interface User {
  id: string;
  name: string;
  email: string;
  role: 'applicant' | 'admin';
}

function App() {
  const [currentPage, setCurrentPage] = useState('home');
  const [selectedJob, setSelectedJob] = useState<Job | null>(null);
  const [user, setUser] = useState<User | null>(null);
  const [searchTerm, setSearchTerm] = useState('');
  const [filterLocation, setFilterLocation] = useState('');

  const [jobs, setJobs] = useState<Job[]>([
    {
      id: '1',
      title: 'Frontend Developer',
      company: 'TechUz',
      location: 'Toshkent',
      type: 'To\'liq vaqt',
      salary: '8,000,000 - 15,000,000 so\'m',
      description: 'Zamonaviy web ilovalar yaratish uchun tajribali Frontend Developer qidiramiz. React, TypeScript va modern CSS framework\'lar bilan ishlash tajribasi talab qilinadi.',
      requirements: [
        'React va TypeScript bilan 2+ yil tajriba',
        'Tailwind CSS yoki boshqa CSS framework\'lar bilimi',
        'Git va version control tizimlarini bilish',
        'Responsive web design tamoyillarini bilish',
        'REST API bilan ishlash tajribasi'
      ],
      postedDate: '2025-01-15',
      deadline: '2025-02-15'
    },
    {
      id: '2',
      title: 'Backend Developer',
      company: 'DataSoft',
      location: 'Samarqand',
      type: 'To\'liq vaqt',
      salary: '10,000,000 - 18,000,000 so\'m',
      description: 'Katta ma\'lumotlar bilan ishlaydigan backend tizimlar yaratish uchun Backend Developer talab qilinadi. Node.js, Python yoki Java bilan tajriba muhim.',
      requirements: [
        'Node.js, Python yoki Java bilan 3+ yil tajriba',
        'Ma\'lumotlar bazasi bilan ishlash (PostgreSQL, MongoDB)',
        'API yaratish va integratsiya tajribasi',
        'Cloud platformalar bilimi (AWS, Azure)',
        'Microservices arxitekturasi tushunchasi'
      ],
      postedDate: '2025-01-14',
      deadline: '2025-02-20'
    },
    {
      id: '3',
      title: 'UI/UX Designer',
      company: 'DesignHub',
      location: 'Buxoro',
      type: 'Yarim vaqt',
      salary: '5,000,000 - 10,000,000 so\'m',
      description: 'Foydalanuvchi tajribasini yaxshilash va chiroyli interfeys yaratish uchun kreativ UI/UX Designer qidiramiz.',
      requirements: [
        'Figma, Adobe XD yoki Sketch bilan ishlash',
        'User research va testing tajribasi',
        'Prototyping va wireframing ko\'nikmalari',
        'Design system yaratish tajribasi',
        'Mobile-first dizayn yondoshuvi'
      ],
      postedDate: '2025-01-12',
      deadline: '2025-02-10'
    },
    {
      id: '4',
      title: 'DevOps Engineer',
      company: 'CloudTech',
      location: 'Namangan',
      type: 'To\'liq vaqt',
      salary: '12,000,000 - 20,000,000 so\'m',
      description: 'CI/CD pipeline\'larni sozlash va cloud infratuzilmasini boshqarish uchun DevOps Engineer kerak.',
      requirements: [
        'Docker va Kubernetes bilan tajriba',
        'AWS yoki Azure cloud platformalar bilimi',
        'CI/CD pipeline\'lar yaratish',
        'Linux server administratsiya',
        'Infrastructure as Code (Terraform, Ansible)'
      ],
      postedDate: '2025-01-10',
      deadline: '2025-02-25'
    }
  ]);

  const [applications, setApplications] = useState<Application[]>([]);

  const filteredJobs = jobs.filter(job => {
    const matchesSearch = job.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         job.company.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesLocation = filterLocation === '' || job.location === filterLocation;
    return matchesSearch && matchesLocation;
  });

  const uniqueLocations = [...new Set(jobs.map(job => job.location))];

  const handleLogin = (userData: User) => {
    setUser(userData);
    setCurrentPage('home');
  };

  const handleLogout = () => {
    setUser(null);
    setCurrentPage('home');
  };

  const handleApplicationSubmit = (applicationData: any) => {
    const newApplication: Application = {
      id: Date.now().toString(),
      jobId: selectedJob!.id,
      jobTitle: selectedJob!.title,
      applicantName: applicationData.fullName,
      applicantEmail: applicationData.email,
      phone: applicationData.phone,
      status: 'pending',
      submittedDate: new Date().toISOString().split('T')[0],
      documents: applicationData.documents
    };
    
    setApplications([...applications, newApplication]);
    setCurrentPage('home');
    setSelectedJob(null);
  };

  const handleJobCreate = (jobData: Omit<Job, 'id'>) => {
    const newJob: Job = {
      ...jobData,
      id: Date.now().toString()
    };
    setJobs([...jobs, newJob]);
  };

  const handleJobUpdate = (jobId: string, jobData: Omit<Job, 'id'>) => {
    setJobs(jobs.map(job => 
      job.id === jobId ? { ...jobData, id: jobId } : job
    ));
  };

  const handleJobDelete = (jobId: string) => {
    setJobs(jobs.filter(job => job.id !== jobId));
    // Also remove related applications
    setApplications(applications.filter(app => app.jobId !== jobId));
  };

  const handleApplicationDelete = (applicationId: string) => {
    setApplications(applications.filter(app => app.id !== applicationId));
  };

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'pending':
        return <Clock className="w-4 h-4 text-yellow-500" />;
      case 'reviewed':
        return <Eye className="w-4 h-4 text-blue-500" />;
      case 'accepted':
        return <CheckCircle className="w-4 h-4 text-green-500" />;
      case 'rejected':
        return <XCircle className="w-4 h-4 text-red-500" />;
      default:
        return null;
    }
  };

  const getStatusText = (status: string) => {
    switch (status) {
      case 'pending':
        return 'Kutilmoqda';
      case 'reviewed':
        return 'Ko\'rib chiqilmoqda';
      case 'accepted':
        return 'Qabul qilindi';
      case 'rejected':
        return 'Rad etildi';
      default:
        return status;
    }
  };

  if (currentPage === 'login') {
    return <AuthForm onLogin={handleLogin} onBack={() => setCurrentPage('home')} />;
  }

  if (currentPage === 'apply' && selectedJob) {
    return (
      <ApplicationForm 
        job={selectedJob} 
        onSubmit={handleApplicationSubmit}
        onBack={() => setCurrentPage('home')}
      />
    );
  }

  if (currentPage === 'admin' && user?.role === 'admin') {
    return (
      <AdminPanel 
        applications={applications}
        jobs={jobs}
        onBack={() => setCurrentPage('home')}
        onUpdateApplication={(id, updates) => {
          setApplications(apps => apps.map(app => 
            app.id === id ? { ...app, ...updates } : app
          ));
        }}
        onJobCreate={handleJobCreate}
        onJobUpdate={handleJobUpdate}
        onJobDelete={handleJobDelete}
        onApplicationDelete={handleApplicationDelete}
      />
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-green-50">
      {/* Header */}
      <header className="bg-white/80 backdrop-blur-md shadow-lg border-b border-gray-200 sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            <div className="flex items-center space-x-3">
              <div className="bg-gradient-to-r from-blue-600 to-green-600 p-2 rounded-lg">
                <Briefcase className="w-6 h-6 text-white" />
              </div>
              <div>
                <h1 className="text-xl font-bold bg-gradient-to-r from-blue-600 to-green-600 bg-clip-text text-transparent">
                  JobPortal
                </h1>
                <p className="text-xs text-gray-500">Elektron hujjat yuborish tizimi</p>
              </div>
            </div>

            <nav className="hidden md:flex items-center space-x-6">
              <button 
                onClick={() => setCurrentPage('home')}
                className={`px-4 py-2 rounded-lg transition-all duration-200 ${
                  currentPage === 'home' 
                    ? 'bg-blue-100 text-blue-700 font-semibold' 
                    : 'text-gray-600 hover:text-blue-600 hover:bg-gray-50'
                }`}
              >
                Bosh sahifa
              </button>
              
              {user && (
                <button 
                  onClick={() => setCurrentPage('applications')}
                  className={`px-4 py-2 rounded-lg transition-all duration-200 ${
                    currentPage === 'applications' 
                      ? 'bg-blue-100 text-blue-700 font-semibold' 
                      : 'text-gray-600 hover:text-blue-600 hover:bg-gray-50'
                  }`}
                >
                  Mening arizalarim
                </button>
              )}

              {user?.role === 'admin' && (
                <button 
                  onClick={() => setCurrentPage('admin')}
                  className="px-4 py-2 rounded-lg bg-gradient-to-r from-blue-600 to-green-600 text-white hover:from-blue-700 hover:to-green-700 transition-all duration-200 transform hover:scale-105"
                >
                  <Settings className="w-4 h-4 inline mr-2" />
                  Admin Panel
                </button>
              )}
            </nav>

            <div className="flex items-center space-x-4">
              {user ? (
                <div className="flex items-center space-x-3">
                  <div className="flex items-center space-x-2 bg-gray-50 px-3 py-2 rounded-lg">
                    <User className="w-4 h-4 text-gray-600" />
                    <span className="text-sm font-medium text-gray-700">{user.name}</span>
                  </div>
                  <button 
                    onClick={handleLogout}
                    className="p-2 rounded-lg text-gray-600 hover:text-red-600 hover:bg-red-50 transition-all duration-200"
                  >
                    <LogOut className="w-5 h-5" />
                  </button>
                </div>
              ) : (
                <button 
                  onClick={() => setCurrentPage('login')}
                  className="flex items-center space-x-2 bg-gradient-to-r from-blue-600 to-green-600 text-white px-4 py-2 rounded-lg hover:from-blue-700 hover:to-green-700 transition-all duration-200 transform hover:scale-105"
                >
                  <LogIn className="w-4 h-4" />
                  <span>Kirish</span>
                </button>
              )}
            </div>
          </div>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {currentPage === 'home' && (
          <>
            {/* Hero Section */}
            <div className="text-center mb-12">
              <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
                <span className="bg-gradient-to-r from-blue-600 to-green-600 bg-clip-text text-transparent">
                  Orzuingizdagi ishni
                </span>
                <br />
                toping
              </h2>
              <p className="text-xl text-gray-600 max-w-3xl mx-auto mb-8">
                Eng yaxshi kompaniyalar bilan bog'laning va karerangizni rivojlantiring. 
                Hujjatlaringizni elektron shaklda osongina yuboring.
              </p>
              
              {/* Search and Filter */}
              <div className="max-w-4xl mx-auto mb-8">
                <div className="flex flex-col md:flex-row gap-4 bg-white/80 backdrop-blur-md p-6 rounded-2xl shadow-lg border border-gray-200">
                  <div className="flex-1 relative">
                    <Search className="w-5 h-5 absolute left-3 top-3.5 text-gray-400" />
                    <input
                      type="text"
                      placeholder="Lavozim yoki kompaniya nomi..."
                      value={searchTerm}
                      onChange={(e) => setSearchTerm(e.target.value)}
                      className="w-full pl-10 pr-4 py-3 border border-gray-200 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-200"
                    />
                  </div>
                  
                  <div className="relative">
                    <MapPin className="w-5 h-5 absolute left-3 top-3.5 text-gray-400" />
                    <select
                      value={filterLocation}
                      onChange={(e) => setFilterLocation(e.target.value)}
                      className="pl-10 pr-8 py-3 border border-gray-200 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-200 min-w-[180px]"
                    >
                      <option value="">Barcha hududlar</option>
                      {uniqueLocations.map(location => (
                        <option key={location} value={location}>{location}</option>
                      ))}
                    </select>
                  </div>
                </div>
              </div>
            </div>

            {/* Stats */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12">
              <div className="bg-white/80 backdrop-blur-md p-6 rounded-xl shadow-lg border border-gray-200 hover:shadow-xl transition-all duration-300">
                <div className="flex items-center space-x-4">
                  <div className="bg-blue-100 p-3 rounded-lg">
                    <Briefcase className="w-6 h-6 text-blue-600" />
                  </div>
                  <div>
                    <p className="text-2xl font-bold text-gray-900">{jobs.length}</p>
                    <p className="text-gray-600">Faol vakansiyalar</p>
                  </div>
                </div>
              </div>

              <div className="bg-white/80 backdrop-blur-md p-6 rounded-xl shadow-lg border border-gray-200 hover:shadow-xl transition-all duration-300">
                <div className="flex items-center space-x-4">
                  <div className="bg-green-100 p-3 rounded-lg">
                    <Users className="w-6 h-6 text-green-600" />
                  </div>
                  <div>
                    <p className="text-2xl font-bold text-gray-900">{applications.length}</p>
                    <p className="text-gray-600">Yuborilgan arizalar</p>
                  </div>
                </div>
              </div>

              <div className="bg-white/80 backdrop-blur-md p-6 rounded-xl shadow-lg border border-gray-200 hover:shadow-xl transition-all duration-300">
                <div className="flex items-center space-x-4">
                  <div className="bg-purple-100 p-3 rounded-lg">
                    <FileText className="w-6 h-6 text-purple-600" />
                  </div>
                  <div>
                    <p className="text-2xl font-bold text-gray-900">{uniqueLocations.length}</p>
                    <p className="text-gray-600">Shahar va viloyatlar</p>
                  </div>
                </div>
              </div>
            </div>

            {/* Jobs Grid */}
            <div className="grid gap-6 lg:grid-cols-2">
              {filteredJobs.map(job => (
                <JobCard
                  key={job.id}
                  job={job}
                  onApply={() => {
                    if (user) {
                      setSelectedJob(job);
                      setCurrentPage('apply');
                    } else {
                      setCurrentPage('login');
                    }
                  }}
                />
              ))}
            </div>

            {filteredJobs.length === 0 && (
              <div className="text-center py-12">
                <Search className="w-16 h-16 text-gray-300 mx-auto mb-4" />
                <h3 className="text-xl font-semibold text-gray-700 mb-2">Vakansiya topilmadi</h3>
                <p className="text-gray-500">Qidiruv parametrlarini o'zgartiring yoki keyinroq qarang</p>
              </div>
            )}
          </>
        )}

        {currentPage === 'applications' && user && (
          <div>
            <h2 className="text-3xl font-bold text-gray-900 mb-8">Mening arizalarim</h2>
            
            {applications.filter(app => app.applicantEmail === user.email).length === 0 ? (
              <div className="text-center py-12">
                <FileText className="w-16 h-16 text-gray-300 mx-auto mb-4" />
                <h3 className="text-xl font-semibold text-gray-700 mb-2">Hali ariza yuborilmagan</h3>
                <p className="text-gray-500 mb-6">Vakansiyalarga ariza yuborishni boshlang</p>
                <button
                  onClick={() => setCurrentPage('home')}
                  className="bg-gradient-to-r from-blue-600 to-green-600 text-white px-6 py-3 rounded-lg hover:from-blue-700 hover:to-green-700 transition-all duration-200"
                >
                  Vakansiyalarni ko'rish
                </button>
              </div>
            ) : (
              <div className="grid gap-6">
                {applications
                  .filter(app => app.applicantEmail === user.email)
                  .map(application => (
                    <div key={application.id} className="bg-white/80 backdrop-blur-md rounded-xl shadow-lg border border-gray-200 p-6 hover:shadow-xl transition-all duration-300">
                      <div className="flex items-start justify-between mb-4">
                        <div>
                          <h3 className="text-xl font-semibold text-gray-900 mb-2">{application.jobTitle}</h3>
                          <div className="flex items-center space-x-4 text-sm text-gray-600">
                            <span className="flex items-center space-x-1">
                              <Calendar className="w-4 h-4" />
                              <span>Yuborildi: {application.submittedDate}</span>
                            </span>
                          </div>
                        </div>
                        
                        <div className="flex items-center space-x-2 bg-gray-50 px-3 py-2 rounded-lg">
                          {getStatusIcon(application.status)}
                          <span className="text-sm font-medium">
                            {getStatusText(application.status)}
                          </span>
                        </div>
                      </div>

                      <div className="border-t border-gray-200 pt-4">
                        <h4 className="font-medium text-gray-900 mb-3">Yuborilgan hujjatlar:</h4>
                        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                          <div className="flex items-center space-x-2 text-sm text-gray-600">
                            <FileText className="w-4 h-4" />
                            <span>CV/Resume</span>
                          </div>
                          <div className="flex items-center space-x-2 text-sm text-gray-600">
                            <FileText className="w-4 h-4" />
                            <span>Motivatsion maktub</span>
                          </div>
                          <div className="flex items-center space-x-2 text-sm text-gray-600">
                            <FileText className="w-4 h-4" />
                            <span>Sertifikatlar ({application.documents.certificates.length})</span>
                          </div>
                        </div>
                      </div>
                    </div>
                  ))}
              </div>
            )}
          </div>
        )}
      </main>

      {/* Footer */}
      <footer className="bg-gray-900 text-white mt-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            <div>
              <div className="flex items-center space-x-3 mb-4">
                <div className="bg-gradient-to-r from-blue-600 to-green-600 p-2 rounded-lg">
                  <Briefcase className="w-6 h-6 text-white" />
                </div>
                <h3 className="text-xl font-bold">JobPortal</h3>
              </div>
              <p className="text-gray-400">
                O'zbekiston bo'ylab eng yaxshi vakansiyalarni toping va 
                elektron hujjat yuborish orqali osongina ariza bering.
              </p>
            </div>

            <div>
              <h4 className="text-lg font-semibold mb-4">Tez havolalar</h4>
              <ul className="space-y-2 text-gray-400">
                <li><a href="#" className="hover:text-white transition-colors">Vakansiyalar</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Kompaniyalar</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Yo'riqnoma</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Blog</a></li>
              </ul>
            </div>

            <div>
              <h4 className="text-lg font-semibold mb-4">Yordam</h4>
              <ul className="space-y-2 text-gray-400">
                <li><a href="#" className="hover:text-white transition-colors">FAQ</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Qo'llab-quvvatlash</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Bog'lanish</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Maxfiylik</a></li>
              </ul>
            </div>

            <div>
              <h4 className="text-lg font-semibold mb-4">Bog'lanish</h4>
              <ul className="space-y-2 text-gray-400">
                <li>Email: info@jobportal.uz</li>
                <li>Telefon: +998 71 123 45 67</li>
                <li>Manzil: Toshkent, O'zbekiston</li>
              </ul>
            </div>
          </div>

          <div className="border-t border-gray-800 mt-8 pt-8 text-center text-gray-400">
            <p>&copy; 2025 JobPortal. Barcha huquqlar himoyalangan.</p>
          </div>
        </div>
      </footer>
    </div>
  );
}

export default App;