import React, { useState } from 'react';
import { ArrowLeft, Eye, Download, CheckCircle, XCircle, Clock, Users, FileText, Briefcase, Search, Filter, Plus, CreditCard as Edit, Trash2, Save, X } from 'lucide-react';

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

interface AdminPanelProps {
  applications: Application[];
  jobs: Job[];
  onBack: () => void;
  onUpdateApplication: (id: string, updates: Partial<Application>) => void;
  onJobCreate: (jobData: Omit<Job, 'id'>) => void;
  onJobUpdate: (jobId: string, jobData: Omit<Job, 'id'>) => void;
  onJobDelete: (jobId: string) => void;
  onApplicationDelete: (applicationId: string) => void;
}

const AdminPanel: React.FC<AdminPanelProps> = ({ 
  applications, 
  jobs, 
  onBack, 
  onUpdateApplication,
  onJobCreate,
  onJobUpdate,
  onJobDelete,
  onApplicationDelete
}) => {
  const [activeTab, setActiveTab] = useState('applications');
  const [selectedApplication, setSelectedApplication] = useState<Application | null>(null);
  const [editingJob, setEditingJob] = useState<Job | null>(null);
  const [showJobForm, setShowJobForm] = useState(false);
  const [jobFormData, setJobFormData] = useState<Omit<Job, 'id'>>({
    title: '',
    company: '',
    location: '',
    type: '',
    salary: '',
    description: '',
    requirements: [],
    postedDate: new Date().toISOString().split('T')[0],
    deadline: ''
  });
  const [searchTerm, setSearchTerm] = useState('');
  const [statusFilter, setStatusFilter] = useState('all');
  const [editingApplication, setEditingApplication] = useState<Application | null>(null);
  const [showApplicationForm, setShowApplicationForm] = useState(false);
  const [applicationFormData, setApplicationFormData] = useState({
    applicantName: '',
    applicantEmail: '',
    phone: '',
    status: 'pending' as 'pending' | 'reviewed' | 'accepted' | 'rejected'
  });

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

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'pending':
        return 'bg-yellow-100 text-yellow-800 border-yellow-200';
      case 'reviewed':
        return 'bg-blue-100 text-blue-800 border-blue-200';
      case 'accepted':
        return 'bg-green-100 text-green-800 border-green-200';
      case 'rejected':
        return 'bg-red-100 text-red-800 border-red-200';
      default:
        return 'bg-gray-100 text-gray-800 border-gray-200';
    }
  };

  const filteredApplications = applications.filter(app => {
    const matchesSearch = app.applicantName.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         app.jobTitle.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         app.applicantEmail.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesStatus = statusFilter === 'all' || app.status === statusFilter;
    return matchesSearch && matchesStatus;
  });

  const handleJobFormSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    if (editingJob) {
      onJobUpdate(editingJob.id, jobFormData);
      setEditingJob(null);
    } else {
      onJobCreate(jobFormData);
    }
    
    setShowJobForm(false);
    resetJobForm();
  };

  const resetJobForm = () => {
    setJobFormData({
      title: '',
      company: '',
      location: '',
      type: '',
      salary: '',
      description: '',
      requirements: [],
      postedDate: new Date().toISOString().split('T')[0],
      deadline: ''
    });
  };

  const handleEditJob = (job: Job) => {
    setEditingJob(job);
    setJobFormData({
      title: job.title,
      company: job.company,
      location: job.location,
      type: job.type,
      salary: job.salary,
      description: job.description,
      requirements: job.requirements,
      postedDate: job.postedDate,
      deadline: job.deadline
    });
    setShowJobForm(true);
  };

  const handleDeleteJob = (jobId: string) => {
    if (window.confirm('Bu vakansiyani o\'chirishni xohlaysizmi? Bu amal qaytarilmaydi va barcha bog\'liq arizalar ham o\'chiriladi.')) {
      onJobDelete(jobId);
    }
  };

  const handleRequirementChange = (index: number, value: string) => {
    const newRequirements = [...jobFormData.requirements];
    newRequirements[index] = value;
    setJobFormData(prev => ({ ...prev, requirements: newRequirements }));
  };

  const addRequirement = () => {
    setJobFormData(prev => ({ 
      ...prev, 
      requirements: [...prev.requirements, ''] 
    }));
  };

  const removeRequirement = (index: number) => {
    setJobFormData(prev => ({ 
      ...prev, 
      requirements: prev.requirements.filter((_, i) => i !== index) 
    }));
  };

  const handleQuickStatusUpdate = (id: string, status: 'pending' | 'reviewed' | 'accepted' | 'rejected') => {
    onUpdateApplication(id, { status });
  };

  const handleEditApplication = (application: Application) => {
    setEditingApplication(application);
    setApplicationFormData({
      applicantName: application.applicantName,
      applicantEmail: application.applicantEmail,
      phone: application.phone,
      status: application.status
    });
    setShowApplicationForm(true);
  };

  const handleDeleteApplication = (applicationId: string) => {
    if (window.confirm('Bu arizani o\'chirishni xohlaysizmi? Bu amal qaytarilmaydi.')) {
      onApplicationDelete(applicationId);
    }
  };

  const handleApplicationFormSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    if (editingApplication) {
      onUpdateApplication(editingApplication.id, applicationFormData);
      setEditingApplication(null);
    }
    
    setShowApplicationForm(false);
    resetApplicationForm();
  };

  const resetApplicationForm = () => {
    setApplicationFormData({
      applicantName: '',
      applicantEmail: '',
      phone: '',
      status: 'pending'
    });
  };

  const stats = {
    total: applications.length,
    pending: applications.filter(app => app.status === 'pending').length,
    reviewed: applications.filter(app => app.status === 'reviewed').length,
    accepted: applications.filter(app => app.status === 'accepted').length,
    rejected: applications.filter(app => app.status === 'rejected').length
  };

  if (selectedApplication) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-green-50 py-8">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="mb-6">
            <button
              onClick={() => setSelectedApplication(null)}
              className="flex items-center space-x-2 text-gray-600 hover:text-gray-900 transition-colors"
            >
              <ArrowLeft className="w-5 h-5" />
              <span>Ro'yxatga qaytish</span>
            </button>
          </div>

          <div className="bg-white/80 backdrop-blur-md rounded-xl shadow-lg border border-gray-200 p-8">
            <div className="flex items-start justify-between mb-6">
              <div>
                <h1 className="text-2xl font-bold text-gray-900 mb-2">Ariza tafsilotlari</h1>
                <p className="text-gray-600">{selectedApplication.jobTitle}</p>
              </div>
              <div className={`px-4 py-2 rounded-lg border ${getStatusColor(selectedApplication.status)}`}>
                <div className="flex items-center space-x-2">
                  {getStatusIcon(selectedApplication.status)}
                  <span className="font-medium">{getStatusText(selectedApplication.status)}</span>
                </div>
              </div>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
              <div className="space-y-6">
                <div className="bg-gray-50 p-4 rounded-lg">
                  <h3 className="font-semibold text-gray-900 mb-3">Ariza beruvchi ma'lumotlari</h3>
                  <div className="space-y-2">
                    <p><span className="font-medium">Ism:</span> {selectedApplication.applicantName}</p>
                    <p><span className="font-medium">Email:</span> {selectedApplication.applicantEmail}</p>
                    <p><span className="font-medium">Telefon:</span> {selectedApplication.phone}</p>
                    <p><span className="font-medium">Sana:</span> {selectedApplication.submittedDate}</p>
                  </div>
                </div>

                <div className="bg-gray-50 p-4 rounded-lg">
                  <h3 className="font-semibold text-gray-900 mb-3">Yuborilgan hujjatlar</h3>
                  <div className="space-y-3">
                    <div className="flex items-center justify-between">
                      <div className="flex items-center space-x-2">
                        <FileText className="w-4 h-4 text-blue-500" />
                        <span>CV/Resume</span>
                      </div>
                      <button className="text-blue-600 hover:text-blue-800 text-sm">
                        <Download className="w-4 h-4 inline mr-1" />
                        Yuklash
                      </button>
                    </div>

                    {selectedApplication.documents.coverLetter && (
                      <div className="flex items-center justify-between">
                        <div className="flex items-center space-x-2">
                          <FileText className="w-4 h-4 text-green-500" />
                          <span>Motivatsion maktub</span>
                        </div>
                        <button className="text-blue-600 hover:text-blue-800 text-sm">
                          <Download className="w-4 h-4 inline mr-1" />
                          Yuklash
                        </button>
                      </div>
                    )}

                    {selectedApplication.documents.certificates.map((cert, index) => (
                      <div key={index} className="flex items-center justify-between">
                        <div className="flex items-center space-x-2">
                          <FileText className="w-4 h-4 text-purple-500" />
                          <span>Sertifikat {index + 1}</span>
                        </div>
                        <button className="text-blue-600 hover:text-blue-800 text-sm">
                          <Download className="w-4 h-4 inline mr-1" />
                          Yuklash
                        </button>
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              <div className="space-y-6">
                <div className="bg-gray-50 p-4 rounded-lg">
                  <h3 className="font-semibold text-gray-900 mb-3">Ariza statusini o'zgartirish</h3>
                  <div className="space-y-3">
                    <button
                      onClick={() => onUpdateApplication(selectedApplication.id, { status: 'reviewed' })}
                      className="w-full flex items-center justify-center space-x-2 bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 transition-colors"
                      disabled={selectedApplication.status === 'reviewed'}
                    >
                      <Eye className="w-4 h-4" />
                      <span>Ko'rib chiqilmoqda deb belgilash</span>
                    </button>

                    <button
                      onClick={() => onUpdateApplication(selectedApplication.id, { status: 'accepted' })}
                      className="w-full flex items-center justify-center space-x-2 bg-green-600 text-white px-4 py-2 rounded-lg hover:bg-green-700 transition-colors"
                      disabled={selectedApplication.status === 'accepted'}
                    >
                      <CheckCircle className="w-4 h-4" />
                      <span>Qabul qilish</span>
                    </button>

                    <button
                      onClick={() => onUpdateApplication(selectedApplication.id, { status: 'rejected' })}
                      className="w-full flex items-center justify-center space-x-2 bg-red-600 text-white px-4 py-2 rounded-lg hover:bg-red-700 transition-colors"
                      disabled={selectedApplication.status === 'rejected'}
                    >
                      <XCircle className="w-4 h-4" />
                      <span>Rad etish</span>
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-green-50 py-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="mb-6">
          <button
            onClick={onBack}
            className="flex items-center space-x-2 text-gray-600 hover:text-gray-900 transition-colors"
          >
            <ArrowLeft className="w-5 h-5" />
            <span>Bosh sahifaga qaytish</span>
          </button>
        </div>

        <div className="bg-white/80 backdrop-blur-md rounded-xl shadow-lg border border-gray-200 p-8">
          <div className="mb-8">
            <h1 className="text-3xl font-bold text-gray-900 mb-2">Admin Panel</h1>
            <p className="text-gray-600">Arizalar va vakansiyalarni boshqarish</p>
          </div>

          {/* Tabs */}
          <div className="border-b border-gray-200 mb-8">
            <nav className="-mb-px flex space-x-8">
              <button
                onClick={() => setActiveTab('applications')}
                className={`pb-4 px-1 border-b-2 font-medium text-sm ${
                  activeTab === 'applications'
                    ? 'border-blue-500 text-blue-600'
                    : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
                }`}
              >
                Arizalar ({applications.length})
              </button>
              <button
                onClick={() => setActiveTab('jobs')}
                className={`pb-4 px-1 border-b-2 font-medium text-sm ${
                  activeTab === 'jobs'
                    ? 'border-blue-500 text-blue-600'
                    : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
                }`}
              >
                Vakansiyalar ({jobs.length})
              </button>
            </nav>
          </div>

          {activeTab === 'applications' && (
            <>
              {showApplicationForm && editingApplication ? (
                <div className="bg-gray-50 rounded-lg p-6 mb-6">
                  <div className="flex items-center justify-between mb-6">
                    <h3 className="text-lg font-semibold text-gray-900">
                      Arizani tahrirlash
                    </h3>
                    <button
                      onClick={() => {
                        setShowApplicationForm(false);
                        setEditingApplication(null);
                        resetApplicationForm();
                      }}
                      className="text-gray-500 hover:text-gray-700"
                    >
                      <X className="w-5 h-5" />
                    </button>
                  </div>

                  <form onSubmit={handleApplicationFormSubmit} className="space-y-6">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">
                          Ariza beruvchi ismi *
                        </label>
                        <input
                          type="text"
                          required
                          value={applicationFormData.applicantName}
                          onChange={(e) => setApplicationFormData(prev => ({ ...prev, applicantName: e.target.value }))}
                          className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                        />
                      </div>

                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">
                          Email manzil *
                        </label>
                        <input
                          type="email"
                          required
                          value={applicationFormData.applicantEmail}
                          onChange={(e) => setApplicationFormData(prev => ({ ...prev, applicantEmail: e.target.value }))}
                          className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                        />
                      </div>

                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">
                          Telefon raqam *
                        </label>
                        <input
                          type="tel"
                          required
                          value={applicationFormData.phone}
                          onChange={(e) => setApplicationFormData(prev => ({ ...prev, phone: e.target.value }))}
                          className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                        />
                      </div>

                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">
                          Status *
                        </label>
                        <select
                          required
                          value={applicationFormData.status}
                          onChange={(e) => setApplicationFormData(prev => ({ ...prev, status: e.target.value as any }))}
                          className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                        >
                          <option value="pending">Kutilmoqda</option>
                          <option value="reviewed">Ko'rib chiqilmoqda</option>
                          <option value="accepted">Qabul qilindi</option>
                          <option value="rejected">Rad etildi</option>
                        </select>
                      </div>
                    </div>

                    <div className="flex items-center justify-end space-x-3 pt-4 border-t border-gray-200">
                      <button
                        type="button"
                        onClick={() => {
                          setShowApplicationForm(false);
                          setEditingApplication(null);
                          resetApplicationForm();
                        }}
                        className="px-4 py-2 border border-gray-300 rounded-lg text-gray-700 hover:bg-gray-50 transition-colors"
                      >
                        Bekor qilish
                      </button>
                      <button
                        type="submit"
                        className="px-6 py-2 bg-gradient-to-r from-blue-600 to-green-600 text-white rounded-lg hover:from-blue-700 hover:to-green-700 transition-all duration-200 flex items-center space-x-2"
                      >
                        <Save className="w-4 h-4" />
                        <span>Saqlash</span>
                      </button>
                    </div>
                  </form>
                </div>
              ) : null}

              {/* Stats */}
              <div className="grid grid-cols-1 md:grid-cols-5 gap-4 mb-8">
                <div className="bg-gray-50 p-4 rounded-lg text-center">
                  <p className="text-2xl font-bold text-gray-900">{stats.total}</p>
                  <p className="text-sm text-gray-600">Jami</p>
                </div>
                <div className="bg-yellow-50 p-4 rounded-lg text-center border border-yellow-200">
                  <p className="text-2xl font-bold text-yellow-700">{stats.pending}</p>
                  <p className="text-sm text-yellow-600">Kutilmoqda</p>
                </div>
                <div className="bg-blue-50 p-4 rounded-lg text-center border border-blue-200">
                  <p className="text-2xl font-bold text-blue-700">{stats.reviewed}</p>
                  <p className="text-sm text-blue-600">Ko'rilmoqda</p>
                </div>
                <div className="bg-green-50 p-4 rounded-lg text-center border border-green-200">
                  <p className="text-2xl font-bold text-green-700">{stats.accepted}</p>
                  <p className="text-sm text-green-600">Qabul</p>
                </div>
                <div className="bg-red-50 p-4 rounded-lg text-center border border-red-200">
                  <p className="text-2xl font-bold text-red-700">{stats.rejected}</p>
                  <p className="text-sm text-red-600">Rad</p>
                </div>
              </div>

              {/* Filters */}
              <div className="flex flex-col md:flex-row gap-4 mb-6">
                <div className="flex-1 relative">
                  <Search className="w-5 h-5 absolute left-3 top-3 text-gray-400" />
                  <input
                    type="text"
                    placeholder="Ism, lavozim yoki email bo'yicha qidirish..."
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                    className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  />
                </div>
                <div className="relative">
                  <Filter className="w-5 h-5 absolute left-3 top-3 text-gray-400" />
                  <select
                    value={statusFilter}
                    onChange={(e) => setStatusFilter(e.target.value)}
                    className="pl-10 pr-8 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  >
                    <option value="all">Barcha statuslar</option>
                    <option value="pending">Kutilmoqda</option>
                    <option value="reviewed">Ko'rib chiqilmoqda</option>
                    <option value="accepted">Qabul qilindi</option>
                    <option value="rejected">Rad etildi</option>
                  </select>
                </div>
              </div>

              {/* Applications Table */}
              <div className="overflow-x-auto">
                <table className="w-full">
                  <thead className="bg-gray-50 border-b border-gray-200">
                    <tr>
                      <th className="px-4 py-3 text-left text-sm font-semibold text-gray-900">Ariza beruvchi</th>
                      <th className="px-4 py-3 text-left text-sm font-semibold text-gray-900">Lavozim</th>
                      <th className="px-4 py-3 text-left text-sm font-semibold text-gray-900">Sana</th>
                      <th className="px-4 py-3 text-left text-sm font-semibold text-gray-900">Status</th>
                      <th className="px-4 py-3 text-left text-sm font-semibold text-gray-900">Tez amallar</th>
                      <th className="px-4 py-3 text-left text-sm font-semibold text-gray-900">Amallar</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-gray-200">
                    {filteredApplications.map(application => (
                      <tr key={application.id} className="hover:bg-gray-50">
                        <td className="px-4 py-4">
                          <div>
                            <p className="font-medium text-gray-900">{application.applicantName}</p>
                            <p className="text-sm text-gray-600">{application.applicantEmail}</p>
                          </div>
                        </td>
                        <td className="px-4 py-4 text-sm text-gray-900">
                          {application.jobTitle}
                        </td>
                        <td className="px-4 py-4 text-sm text-gray-600">
                          {application.submittedDate}
                        </td>
                        <td className="px-4 py-4">
                          <div className={`inline-flex items-center space-x-2 px-3 py-1 rounded-lg border ${getStatusColor(application.status)}`}>
                            {getStatusIcon(application.status)}
                            <span className="text-sm font-medium">{getStatusText(application.status)}</span>
                          </div>
                        </td>
                        <td className="px-4 py-4">
                          <div className="flex items-center space-x-2">
                            <button
                              onClick={() => handleQuickStatusUpdate(application.id, 'accepted')}
                              className="p-1 text-green-600 hover:text-green-800 hover:bg-green-50 rounded transition-colors"
                              title="Qabul qilish"
                              disabled={application.status === 'accepted'}
                            >
                              <CheckCircle className="w-4 h-4" />
                            </button>
                            <button
                              onClick={() => handleQuickStatusUpdate(application.id, 'rejected')}
                              className="p-1 text-red-600 hover:text-red-800 hover:bg-red-50 rounded transition-colors"
                              title="Rad etish"
                              disabled={application.status === 'rejected'}
                            >
                              <XCircle className="w-4 h-4" />
                            </button>
                            <button
                              onClick={() => handleQuickStatusUpdate(application.id, 'reviewed')}
                              className="p-1 text-blue-600 hover:text-blue-800 hover:bg-blue-50 rounded transition-colors"
                              title="Ko'rib chiqilmoqda"
                              disabled={application.status === 'reviewed'}
                            >
                              <Eye className="w-4 h-4" />
                            </button>
                          </div>
                        </td>
                        <td className="px-4 py-4">
                          <div className="flex items-center space-x-3">
                            <button
                              onClick={() => setSelectedApplication(application)}
                              className="text-blue-600 hover:text-blue-800 text-sm"
                              title="Batafsil ko'rish"
                            >
                              <Eye className="w-4 h-4" />
                            </button>
                            <button
                              onClick={() => handleEditApplication(application)}
                              className="text-green-600 hover:text-green-800 text-sm"
                              title="Tahrirlash"
                            >
                              <Edit className="w-4 h-4" />
                            </button>
                            <button
                              onClick={() => handleDeleteApplication(application.id)}
                              className="text-red-600 hover:text-red-800 text-sm"
                              title="O'chirish"
                            >
                              <Trash2 className="w-4 h-4" />
                            </button>
                          </div>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>

                {filteredApplications.length === 0 && (
                  <div className="text-center py-12">
                    <Users className="w-16 h-16 text-gray-300 mx-auto mb-4" />
                    <h3 className="text-lg font-semibold text-gray-700 mb-2">Hech qanday ariza topilmadi</h3>
                    <p className="text-gray-500">Qidiruv parametrlarini o'zgartiring</p>
                  </div>
                )}
              </div>
            </>
          )}

          {activeTab === 'jobs' && (
            <>
              {showJobForm ? (
                <div className="bg-gray-50 rounded-lg p-6 mb-6">
                  <div className="flex items-center justify-between mb-6">
                    <h3 className="text-lg font-semibold text-gray-900">
                      {editingJob ? 'Vakansiyani tahrirlash' : 'Yangi vakansiya yaratish'}
                    </h3>
                    <button
                      onClick={() => {
                        setShowJobForm(false);
                        setEditingJob(null);
                        resetJobForm();
                      }}
                      className="text-gray-500 hover:text-gray-700"
                    >
                      <X className="w-5 h-5" />
                    </button>
                  </div>

                  <form onSubmit={handleJobFormSubmit} className="space-y-6">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">
                          Lavozim nomi *
                        </label>
                        <input
                          type="text"
                          required
                          value={jobFormData.title}
                          onChange={(e) => setJobFormData(prev => ({ ...prev, title: e.target.value }))}
                          className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                          placeholder="Masalan: Frontend Developer"
                        />
                      </div>

                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">
                          Kompaniya nomi *
                        </label>
                        <input
                          type="text"
                          required
                          value={jobFormData.company}
                          onChange={(e) => setJobFormData(prev => ({ ...prev, company: e.target.value }))}
                          className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                          placeholder="Masalan: TechUz"
                        />
                      </div>

                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">
                          Joylashuv *
                        </label>
                        <input
                          type="text"
                          required
                          value={jobFormData.location}
                          onChange={(e) => setJobFormData(prev => ({ ...prev, location: e.target.value }))}
                          className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                          placeholder="Masalan: Toshkent"
                        />
                      </div>

                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">
                          Ish turi *
                        </label>
                        <select
                          required
                          value={jobFormData.type}
                          onChange={(e) => setJobFormData(prev => ({ ...prev, type: e.target.value }))}
                          className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                        >
                          <option value="">Tanlang</option>
                          <option value="To'liq vaqt">To'liq vaqt</option>
                          <option value="Yarim vaqt">Yarim vaqt</option>
                          <option value="Masofaviy">Masofaviy</option>
                          <option value="Freelance">Freelance</option>
                        </select>
                      </div>

                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">
                          Maosh *
                        </label>
                        <input
                          type="text"
                          required
                          value={jobFormData.salary}
                          onChange={(e) => setJobFormData(prev => ({ ...prev, salary: e.target.value }))}
                          className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                          placeholder="Masalan: 8,000,000 - 15,000,000 so'm"
                        />
                      </div>

                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">
                          Ariza berish muddati *
                        </label>
                        <input
                          type="date"
                          required
                          value={jobFormData.deadline}
                          onChange={(e) => setJobFormData(prev => ({ ...prev, deadline: e.target.value }))}
                          className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                        />
                      </div>
                    </div>

                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">
                        Ish tavsifi *
                      </label>
                      <textarea
                        required
                        rows={4}
                        value={jobFormData.description}
                        onChange={(e) => setJobFormData(prev => ({ ...prev, description: e.target.value }))}
                        className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                        placeholder="Ish haqida batafsil ma'lumot..."
                      />
                    </div>

                    <div>
                      <div className="flex items-center justify-between mb-3">
                        <label className="block text-sm font-medium text-gray-700">
                          Talablar
                        </label>
                        <button
                          type="button"
                          onClick={addRequirement}
                          className="text-blue-600 hover:text-blue-800 text-sm flex items-center space-x-1"
                        >
                          <Plus className="w-4 h-4" />
                          <span>Talab qo'shish</span>
                        </button>
                      </div>
                      <div className="space-y-2">
                        {jobFormData.requirements.map((req, index) => (
                          <div key={index} className="flex items-center space-x-2">
                            <input
                              type="text"
                              value={req}
                              onChange={(e) => handleRequirementChange(index, e.target.value)}
                              className="flex-1 px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                              placeholder={`Talab ${index + 1}`}
                            />
                            <button
                              type="button"
                              onClick={() => removeRequirement(index)}
                              className="text-red-600 hover:text-red-800"
                            >
                              <Trash2 className="w-4 h-4" />
                            </button>
                          </div>
                        ))}
                      </div>
                    </div>

                    <div className="flex items-center justify-end space-x-3 pt-4 border-t border-gray-200">
                      <button
                        type="button"
                        onClick={() => {
                          setShowJobForm(false);
                          setEditingJob(null);
                          resetJobForm();
                        }}
                        className="px-4 py-2 border border-gray-300 rounded-lg text-gray-700 hover:bg-gray-50 transition-colors"
                      >
                        Bekor qilish
                      </button>
                      <button
                        type="submit"
                        className="px-6 py-2 bg-gradient-to-r from-blue-600 to-green-600 text-white rounded-lg hover:from-blue-700 hover:to-green-700 transition-all duration-200 flex items-center space-x-2"
                      >
                        <Save className="w-4 h-4" />
                        <span>{editingJob ? 'Saqlash' : 'Yaratish'}</span>
                      </button>
                    </div>
                  </form>
                </div>
              ) : (
              <div className="flex items-center justify-between mb-6">
                <h2 className="text-xl font-semibold text-gray-900">Faol vakansiyalar</h2>
                <button
                  onClick={() => setShowJobForm(true)}
                  className="bg-gradient-to-r from-blue-600 to-green-600 text-white px-4 py-2 rounded-lg hover:from-blue-700 hover:to-green-700 transition-all duration-200"
                >
                  <Plus className="w-4 h-4 inline mr-2" />
                  Yangi vakansiya
                </button>
              </div>
              )}

              <div className="grid gap-6">
                {jobs.map(job => (
                  <div key={job.id} className="bg-gray-50 rounded-lg p-6 border border-gray-200">
                    <div className="flex items-start justify-between mb-4">
                      <div>
                        <h3 className="text-lg font-semibold text-gray-900">{job.title}</h3>
                        <p className="text-gray-600">{job.company} • {job.location}</p>
                      </div>
                      <div className="flex items-center space-x-2">
                        <span className="text-sm text-gray-500">
                          Arizalar: {applications.filter(app => app.jobId === job.id).length}
                        </span>
                      </div>
                    </div>
                    
                    <div className="flex items-center space-x-4 text-sm text-gray-600 mb-4">
                      <span>{job.type}</span>
                      <span>•</span>
                      <span>{job.salary}</span>
                      <span>•</span>
                      <span>Muddat: {job.deadline}</span>
                    </div>

                    <p className="text-gray-700 text-sm mb-4 line-clamp-2">
                      {job.description}
                    </p>

                    <div className="flex items-center justify-end space-x-3">
                      <button
                        onClick={() => handleEditJob(job)}
                        className="text-blue-600 hover:text-blue-800 text-sm"
                      >
                        <Edit className="w-4 h-4 inline mr-1" />
                        Tahrirlash
                      </button>
                      <button
                        onClick={() => handleDeleteJob(job.id)}
                        className="text-red-600 hover:text-red-800 text-sm"
                      >
                        <Trash2 className="w-4 h-4 inline mr-1" />
                        O'chirish
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </>
          )}
        </div>
      </div>
    </div>
  );
};

export default AdminPanel;