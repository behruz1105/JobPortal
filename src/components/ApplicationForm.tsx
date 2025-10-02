import React, { useState } from 'react';
import { ArrowLeft, Upload, FileText, X, CheckCircle } from 'lucide-react';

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

interface ApplicationFormProps {
  job: Job;
  onSubmit: (data: any) => void;
  onBack: () => void;
}

interface Document {
  name: string;
  size: number;
  type: string;
}

const ApplicationForm: React.FC<ApplicationFormProps> = ({ job, onSubmit, onBack }) => {
  const [formData, setFormData] = useState({
    fullName: '',
    email: '',
    phone: '',
    experience: '',
    education: '',
    skills: '',
    coverLetter: ''
  });

  const [documents, setDocuments] = useState({
    cv: null as Document | null,
    coverLetter: null as Document | null,
    certificates: [] as Document[]
  });

  const [errors, setErrors] = useState<Record<string, string>>({});

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
    
    // Clear error when user starts typing
    if (errors[name]) {
      setErrors(prev => ({
        ...prev,
        [name]: ''
      }));
    }
  };

  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>, type: string) => {
    const files = e.target.files;
    if (!files || files.length === 0) return;

    const file = files[0];
    const document: Document = {
      name: file.name,
      size: file.size,
      type: file.type
    };

    if (type === 'certificates') {
      setDocuments(prev => ({
        ...prev,
        certificates: [...prev.certificates, document]
      }));
    } else {
      setDocuments(prev => ({
        ...prev,
        [type]: document
      }));
    }
  };

  const removeCertificate = (index: number) => {
    setDocuments(prev => ({
      ...prev,
      certificates: prev.certificates.filter((_, i) => i !== index)
    }));
  };

  const formatFileSize = (bytes: number) => {
    if (bytes === 0) return '0 Bytes';
    const k = 1024;
    const sizes = ['Bytes', 'KB', 'MB', 'GB'];
    const i = Math.floor(Math.log(bytes) / Math.log(k));
    return parseFloat((bytes / Math.pow(k, i)).toFixed(2)) + ' ' + sizes[i];
  };

  const validateForm = () => {
    const newErrors: Record<string, string> = {};

    if (!formData.fullName.trim()) {
      newErrors.fullName = 'To\'liq ismni kiriting';
    }

    if (!formData.email.trim()) {
      newErrors.email = 'Email manzilni kiriting';
    } else if (!/\S+@\S+\.\S+/.test(formData.email)) {
      newErrors.email = 'Noto\'g\'ri email format';
    }

    if (!formData.phone.trim()) {
      newErrors.phone = 'Telefon raqamni kiriting';
    } else if (!/^[\+]?[\d\s\-\(\)]+$/.test(formData.phone)) {
      newErrors.phone = 'Noto\'g\'ri telefon format';
    }

    if (!formData.experience.trim()) {
      newErrors.experience = 'Tajriba haqida ma\'lumot kiriting';
    }

    if (!formData.education.trim()) {
      newErrors.education = 'Ta\'lim haqida ma\'lumot kiriting';
    }

    if (!documents.cv) {
      newErrors.cv = 'CV/Resume yuklash majburiy';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    if (validateForm()) {
      onSubmit({
        ...formData,
        documents: {
          cv: documents.cv?.name || '',
          coverLetter: documents.coverLetter?.name || '',
          certificates: documents.certificates.map(doc => doc.name)
        }
      });
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-green-50 py-8">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="mb-6">
          <button
            onClick={onBack}
            className="flex items-center space-x-2 text-gray-600 hover:text-gray-900 transition-colors"
          >
            <ArrowLeft className="w-5 h-5" />
            <span>Orqaga qaytish</span>
          </button>
        </div>

        <div className="bg-white/80 backdrop-blur-md rounded-xl shadow-lg border border-gray-200 p-8">
          <div className="mb-8">
            <h1 className="text-3xl font-bold text-gray-900 mb-2">Ariza berish</h1>
            <div className="bg-blue-50 p-4 rounded-lg border border-blue-200">
              <h2 className="text-xl font-semibold text-blue-900">{job.title}</h2>
              <p className="text-blue-700">{job.company} • {job.location}</p>
            </div>
          </div>

          <form onSubmit={handleSubmit} className="space-y-6">
            {/* Personal Information */}
            <div className="bg-gray-50 p-6 rounded-lg">
              <h3 className="text-lg font-semibold text-gray-900 mb-4">Shaxsiy ma'lumotlar</h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <label htmlFor="fullName" className="block text-sm font-medium text-gray-700 mb-2">
                    To'liq ism <span className="text-red-500">*</span>
                  </label>
                  <input
                    type="text"
                    id="fullName"
                    name="fullName"
                    value={formData.fullName}
                    onChange={handleInputChange}
                    className={`w-full px-4 py-3 border rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-200 ${
                      errors.fullName ? 'border-red-500' : 'border-gray-300'
                    }`}
                    placeholder="Familiya Ism Sharif"
                  />
                  {errors.fullName && (
                    <p className="text-red-500 text-sm mt-1">{errors.fullName}</p>
                  )}
                </div>

                <div>
                  <label htmlFor="email" className="block text-sm font-medium text-gray-700 mb-2">
                    Email manzil <span className="text-red-500">*</span>
                  </label>
                  <input
                    type="email"
                    id="email"
                    name="email"
                    value={formData.email}
                    onChange={handleInputChange}
                    className={`w-full px-4 py-3 border rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-200 ${
                      errors.email ? 'border-red-500' : 'border-gray-300'
                    }`}
                    placeholder="example@email.com"
                  />
                  {errors.email && (
                    <p className="text-red-500 text-sm mt-1">{errors.email}</p>
                  )}
                </div>

                <div>
                  <label htmlFor="phone" className="block text-sm font-medium text-gray-700 mb-2">
                    Telefon raqam <span className="text-red-500">*</span>
                  </label>
                  <input
                    type="tel"
                    id="phone"
                    name="phone"
                    value={formData.phone}
                    onChange={handleInputChange}
                    className={`w-full px-4 py-3 border rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-200 ${
                      errors.phone ? 'border-red-500' : 'border-gray-300'
                    }`}
                    placeholder="+998 90 123 45 67"
                  />
                  {errors.phone && (
                    <p className="text-red-500 text-sm mt-1">{errors.phone}</p>
                  )}
                </div>
              </div>
            </div>

            {/* Professional Information */}
            <div className="bg-gray-50 p-6 rounded-lg">
              <h3 className="text-lg font-semibold text-gray-900 mb-4">Professional ma'lumotlar</h3>
              <div className="space-y-6">
                <div>
                  <label htmlFor="experience" className="block text-sm font-medium text-gray-700 mb-2">
                    Ish tajribasi <span className="text-red-500">*</span>
                  </label>
                  <textarea
                    id="experience"
                    name="experience"
                    rows={4}
                    value={formData.experience}
                    onChange={handleInputChange}
                    className={`w-full px-4 py-3 border rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-200 ${
                      errors.experience ? 'border-red-500' : 'border-gray-300'
                    }`}
                    placeholder="Oldingi ish joylari, lavozimlar va yutuqlar haqida batafsil yozing..."
                  />
                  {errors.experience && (
                    <p className="text-red-500 text-sm mt-1">{errors.experience}</p>
                  )}
                </div>

                <div>
                  <label htmlFor="education" className="block text-sm font-medium text-gray-700 mb-2">
                    Ta'lim <span className="text-red-500">*</span>
                  </label>
                  <textarea
                    id="education"
                    name="education"
                    rows={3}
                    value={formData.education}
                    onChange={handleInputChange}
                    className={`w-full px-4 py-3 border rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-200 ${
                      errors.education ? 'border-red-500' : 'border-gray-300'
                    }`}
                    placeholder="Ta'lim muassasalari, mutaxassislik va bitirgan yillar..."
                  />
                  {errors.education && (
                    <p className="text-red-500 text-sm mt-1">{errors.education}</p>
                  )}
                </div>

                <div>
                  <label htmlFor="skills" className="block text-sm font-medium text-gray-700 mb-2">
                    Ko'nikmalar va texnologiyalar
                  </label>
                  <textarea
                    id="skills"
                    name="skills"
                    rows={3}
                    value={formData.skills}
                    onChange={handleInputChange}
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-200"
                    placeholder="Dasturlash tillari, framework'lar, soft skills..."
                  />
                </div>

                <div>
                  <label htmlFor="coverLetter" className="block text-sm font-medium text-gray-700 mb-2">
                    Motivatsion maktub
                  </label>
                  <textarea
                    id="coverLetter"
                    name="coverLetter"
                    rows={4}
                    value={formData.coverLetter}
                    onChange={handleInputChange}
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-200"
                    placeholder="Nima uchun siz bu lavozim uchun ideal nomzod ekanligingizni yozing..."
                  />
                </div>
              </div>
            </div>

            {/* Document Upload */}
            <div className="bg-gray-50 p-6 rounded-lg">
              <h3 className="text-lg font-semibold text-gray-900 mb-4">Hujjatlar yuklash</h3>
              <div className="space-y-6">
                {/* CV Upload */}
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    CV/Resume <span className="text-red-500">*</span>
                  </label>
                  <div className="border-2 border-dashed border-gray-300 rounded-lg p-6 hover:border-blue-400 transition-colors">
                    {documents.cv ? (
                      <div className="flex items-center justify-between bg-white p-3 rounded-lg border">
                        <div className="flex items-center space-x-3">
                          <FileText className="w-6 h-6 text-blue-500" />
                          <div>
                            <p className="font-medium text-gray-900">{documents.cv.name}</p>
                            <p className="text-sm text-gray-500">{formatFileSize(documents.cv.size)}</p>
                          </div>
                        </div>
                        <div className="flex items-center space-x-2">
                          <CheckCircle className="w-5 h-5 text-green-500" />
                          <button
                            type="button"
                            onClick={() => setDocuments(prev => ({ ...prev, cv: null }))}
                            className="text-red-500 hover:text-red-700"
                          >
                            <X className="w-4 h-4" />
                          </button>
                        </div>
                      </div>
                    ) : (
                      <label className="cursor-pointer">
                        <div className="text-center">
                          <Upload className="w-8 h-8 text-gray-400 mx-auto mb-2" />
                          <p className="text-sm text-gray-600">CV faylni yuklash uchun bosing</p>
                          <p className="text-xs text-gray-400">PDF, DOC, DOCX (max 10MB)</p>
                        </div>
                        <input
                          type="file"
                          className="hidden"
                          accept=".pdf,.doc,.docx"
                          onChange={(e) => handleFileUpload(e, 'cv')}
                        />
                      </label>
                    )}
                  </div>
                  {errors.cv && (
                    <p className="text-red-500 text-sm mt-1">{errors.cv}</p>
                  )}
                </div>

                {/* Cover Letter Upload */}
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Motivatsion maktub (fayl)
                  </label>
                  <div className="border-2 border-dashed border-gray-300 rounded-lg p-6 hover:border-blue-400 transition-colors">
                    {documents.coverLetter ? (
                      <div className="flex items-center justify-between bg-white p-3 rounded-lg border">
                        <div className="flex items-center space-x-3">
                          <FileText className="w-6 h-6 text-blue-500" />
                          <div>
                            <p className="font-medium text-gray-900">{documents.coverLetter.name}</p>
                            <p className="text-sm text-gray-500">{formatFileSize(documents.coverLetter.size)}</p>
                          </div>
                        </div>
                        <div className="flex items-center space-x-2">
                          <CheckCircle className="w-5 h-5 text-green-500" />
                          <button
                            type="button"
                            onClick={() => setDocuments(prev => ({ ...prev, coverLetter: null }))}
                            className="text-red-500 hover:text-red-700"
                          >
                            <X className="w-4 h-4" />
                          </button>
                        </div>
                      </div>
                    ) : (
                      <label className="cursor-pointer">
                        <div className="text-center">
                          <Upload className="w-8 h-8 text-gray-400 mx-auto mb-2" />
                          <p className="text-sm text-gray-600">Motivatsion maktubni yuklash uchun bosing</p>
                          <p className="text-xs text-gray-400">PDF, DOC, DOCX (max 10MB)</p>
                        </div>
                        <input
                          type="file"
                          className="hidden"
                          accept=".pdf,.doc,.docx"
                          onChange={(e) => handleFileUpload(e, 'coverLetter')}
                        />
                      </label>
                    )}
                  </div>
                </div>

                {/* Certificates Upload */}
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Sertifikatlar va diplom
                  </label>
                  <div className="border-2 border-dashed border-gray-300 rounded-lg p-6 hover:border-blue-400 transition-colors">
                    <label className="cursor-pointer">
                      <div className="text-center mb-4">
                        <Upload className="w-8 h-8 text-gray-400 mx-auto mb-2" />
                        <p className="text-sm text-gray-600">Sertifikatlarni yuklash uchun bosing</p>
                        <p className="text-xs text-gray-400">PDF, JPG, PNG (max 10MB har biri)</p>
                      </div>
                      <input
                        type="file"
                        className="hidden"
                        accept=".pdf,.jpg,.jpeg,.png"
                        multiple
                        onChange={(e) => handleFileUpload(e, 'certificates')}
                      />
                    </label>

                    {documents.certificates.length > 0 && (
                      <div className="space-y-2 mt-4">
                        {documents.certificates.map((doc, index) => (
                          <div key={index} className="flex items-center justify-between bg-white p-3 rounded-lg border">
                            <div className="flex items-center space-x-3">
                              <FileText className="w-5 h-5 text-green-500" />
                              <div>
                                <p className="text-sm font-medium text-gray-900">{doc.name}</p>
                                <p className="text-xs text-gray-500">{formatFileSize(doc.size)}</p>
                              </div>
                            </div>
                            <button
                              type="button"
                              onClick={() => removeCertificate(index)}
                              className="text-red-500 hover:text-red-700"
                            >
                              <X className="w-4 h-4" />
                            </button>
                          </div>
                        ))}
                      </div>
                    )}
                  </div>
                </div>
              </div>
            </div>

            {/* Submit Button */}
            <div className="flex items-center justify-end space-x-4 pt-6 border-t border-gray-200">
              <button
                type="button"
                onClick={onBack}
                className="px-6 py-3 border border-gray-300 rounded-lg text-gray-700 hover:bg-gray-50 transition-all duration-200"
              >
                Bekor qilish
              </button>
              <button
                type="submit"
                className="px-8 py-3 bg-gradient-to-r from-blue-600 to-green-600 text-white rounded-lg hover:from-blue-700 hover:to-green-700 transition-all duration-200 transform hover:scale-105 font-medium"
              >
                Ariza yuborish
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
};

export default ApplicationForm;