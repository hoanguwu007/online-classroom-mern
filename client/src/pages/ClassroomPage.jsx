import React, { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import API from '../services/api';
import { useAuth } from '../context/AuthContext';
import {
  BookOpen,
  FileText,
  PlayCircle,
  Download,
  Upload,
  CheckCircle2,
  Clock,
  Award,
  MessageSquare,
  AlertCircle,
  ArrowLeft,
  ChevronRight,
} from 'lucide-react';

const ClassroomPage = () => {
  const { id: courseId } = useParams();
  const { user } = useAuth();

  const [course, setCourse] = useState(null);
  const [lessons, setLessons] = useState([]);
  const [assignments, setAssignments] = useState([]);
  const [activeTab, setActiveTab] = useState('lessons'); // 'lessons' | 'assignments'
  const [selectedLesson, setSelectedLesson] = useState(null);
  const [selectedAssignment, setSelectedAssignment] = useState(null);
  const [mySubmission, setMySubmission] = useState(null);

  const [submissionText, setSubmissionText] = useState('');
  const [submissionFile, setSubmissionFile] = useState(null);
  const [submitting, setSubmitting] = useState(false);
  const [submitMessage, setSubmitMessage] = useState('');
  const [submitError, setSubmitError] = useState('');
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchClassroomData();
  }, [courseId]);

  const fetchClassroomData = async () => {
    try {
      setLoading(true);
      const [resCourse, resLessons, resAssignments] = await Promise.all([
        API.get(`/courses/${courseId}`),
        API.get(`/lessons/course/${courseId}`),
        API.get(`/assignments/course/${courseId}`),
      ]);

      if (resCourse.data.success) setCourse(resCourse.data.course);
      if (resLessons.data.success) {
        setLessons(resLessons.data.lessons);
        if (resLessons.data.lessons.length > 0) {
          setSelectedLesson(resLessons.data.lessons[0]);
        }
      }
      if (resAssignments.data.success) {
        setAssignments(resAssignments.data.assignments);
      }
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const handleSelectAssignment = async (assignment) => {
    setSelectedAssignment(assignment);
    setSelectedLesson(null);
    setSubmitMessage('');
    setSubmitError('');

    try {
      const res = await API.get(`/submissions/my/${assignment._id}`);
      if (res.data.success && res.data.submission) {
        setMySubmission(res.data.submission);
        setSubmissionText(res.data.submission.submissionText || '');
      } else {
        setMySubmission(null);
        setSubmissionText('');
      }
    } catch (err) {
      console.error(err);
      setMySubmission(null);
    }
  };

  const handleSelectLesson = (lesson) => {
    setSelectedLesson(lesson);
    setSelectedAssignment(null);
  };

  const handleSubmitAssignment = async (e) => {
    e.preventDefault();
    if (!selectedAssignment) return;

    try {
      setSubmitting(true);
      setSubmitError('');
      setSubmitMessage('');

      const formData = new FormData();
      formData.append('assignmentId', selectedAssignment._id);
      formData.append('submissionText', submissionText);
      if (submissionFile) {
        formData.append('file', submissionFile);
      }

      const res = await API.post('/submissions', formData, {
        headers: { 'Content-Type': 'multipart/form-data' },
      });

      if (res.data.success) {
        setSubmitMessage('Nộp bài tập thành công!');
        setMySubmission(res.data.submission);
        setSubmissionFile(null);
      }
    } catch (err) {
      setSubmitError(err.response?.data?.message || 'Có lỗi xảy ra khi nộp bài');
    } finally {
      setSubmitting(false);
    }
  };

  // Trợ giúp parse video YouTube sang dạng embed
  const getEmbedVideoUrl = (url) => {
    if (!url) return '';
    if (url.includes('youtube.com/watch?v=')) {
      const videoId = url.split('v=')[1]?.split('&')[0];
      return `https://www.youtube.com/embed/${videoId}`;
    }
    if (url.includes('youtu.be/')) {
      const videoId = url.split('youtu.be/')[1]?.split('?')[0];
      return `https://www.youtube.com/embed/${videoId}`;
    }
    return url;
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-[70vh]">
        <div className="animate-spin rounded-full h-10 w-10 border-b-2 border-indigo-600"></div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-slate-100 flex flex-col">
      {/* Top Bar Navigation */}
      <div className="bg-white border-b border-slate-200 px-4 py-3 sm:px-6 flex items-center justify-between">
        <div className="flex items-center space-x-3">
          <Link
            to={`/courses/${courseId}`}
            className="p-1.5 rounded-lg text-slate-500 hover:text-slate-800 hover:bg-slate-100 transition"
            title="Quay lại khóa học"
          >
            <ArrowLeft className="h-5 w-5" />
          </Link>
          <div>
            <h1 className="font-bold text-slate-900 text-sm sm:text-base leading-tight">
              {course?.title}
            </h1>
            <p className="text-xs text-slate-500">Giảng viên: {course?.teacher?.name}</p>
          </div>
        </div>

        <div className="flex items-center space-x-2">
          <button
            onClick={() => {
              setActiveTab('lessons');
              if (lessons.length > 0) handleSelectLesson(lessons[0]);
            }}
            className={`px-3 py-1.5 text-xs font-semibold rounded-lg transition ${
              activeTab === 'lessons'
                ? 'bg-indigo-600 text-white shadow-xs'
                : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
            }`}
          >
            Bài giảng ({lessons.length})
          </button>
          <button
            onClick={() => {
              setActiveTab('assignments');
              if (assignments.length > 0) handleSelectAssignment(assignments[0]);
            }}
            className={`px-3 py-1.5 text-xs font-semibold rounded-lg transition ${
              activeTab === 'assignments'
                ? 'bg-indigo-600 text-white shadow-xs'
                : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
            }`}
          >
            Bài tập ({assignments.length})
          </button>
        </div>
      </div>

      {/* Classroom Main View: Left Sidebar + Right Content */}
      <div className="flex-1 max-w-7xl w-full mx-auto p-4 sm:p-6 grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        {/* Left Syllabus / Assignments List */}
        <div className="lg:col-span-4 bg-white rounded-2xl border border-slate-200 shadow-xs overflow-hidden">
          <div className="p-4 border-b border-slate-100 bg-slate-50/50">
            <h3 className="font-bold text-slate-800 text-sm flex items-center space-x-2">
              {activeTab === 'lessons' ? (
                <>
                  <BookOpen className="h-4 w-4 text-indigo-600" />
                  <span>Danh mục Bài học</span>
                </>
              ) : (
                <>
                  <FileText className="h-4 w-4 text-indigo-600" />
                  <span>Danh sách Bài tập</span>
                </>
              )}
            </h3>
          </div>

          <div className="divide-y divide-slate-100 max-h-[70vh] overflow-y-auto">
            {activeTab === 'lessons' ? (
              lessons.length === 0 ? (
                <p className="p-4 text-xs text-slate-500 italic">Chưa có bài học</p>
              ) : (
                lessons.map((lesson, idx) => (
                  <button
                    key={lesson._id}
                    onClick={() => handleSelectLesson(lesson)}
                    className={`w-full text-left p-3.5 flex items-start space-x-3 transition ${
                      selectedLesson?._id === lesson._id
                        ? 'bg-indigo-50/70 border-l-4 border-indigo-600 text-indigo-900'
                        : 'hover:bg-slate-50 text-slate-700'
                    }`}
                  >
                    <div className="bg-slate-200 text-slate-700 h-6 w-6 rounded-md flex items-center justify-center text-xs font-bold shrink-0 mt-0.5">
                      {idx + 1}
                    </div>
                    <div className="flex-1 min-w-0">
                      <p className="text-xs font-semibold truncate">{lesson.title}</p>
                      {lesson.videoUrl && (
                        <span className="text-[10px] text-indigo-600 flex items-center space-x-1 mt-0.5">
                          <PlayCircle className="h-3 w-3" />
                          <span>Video bài giảng</span>
                        </span>
                      )}
                    </div>
                  </button>
                ))
              )
            ) : assignments.length === 0 ? (
              <p className="p-4 text-xs text-slate-500 italic">Chưa có bài tập</p>
            ) : (
              assignments.map((assignment, idx) => (
                <button
                  key={assignment._id}
                  onClick={() => handleSelectAssignment(assignment)}
                  className={`w-full text-left p-3.5 flex items-start space-x-3 transition ${
                    selectedAssignment?._id === assignment._id
                      ? 'bg-indigo-50/70 border-l-4 border-indigo-600 text-indigo-900'
                      : 'hover:bg-slate-50 text-slate-700'
                  }`}
                >
                  <div className="bg-indigo-100 text-indigo-700 h-6 w-6 rounded-md flex items-center justify-center text-xs font-bold shrink-0 mt-0.5">
                    #{idx + 1}
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="text-xs font-semibold truncate">{assignment.title}</p>
                    <p className="text-[10px] text-slate-500 mt-0.5">
                      Hạn: {new Date(assignment.dueDate).toLocaleDateString('vi-VN')}
                    </p>
                  </div>
                </button>
              ))
            )}
          </div>
        </div>

        {/* Right Content Area */}
        <div className="lg:col-span-8 bg-white rounded-2xl border border-slate-200 shadow-xs p-6 space-y-6">
          {/* LESSON VIEW */}
          {selectedLesson && (
            <div className="space-y-6">
              <div>
                <span className="text-xs font-semibold text-indigo-600 uppercase tracking-wider">
                  Bài học #{selectedLesson.order || 1}
                </span>
                <h2 className="text-xl sm:text-2xl font-bold text-slate-900 mt-1">
                  {selectedLesson.title}
                </h2>
              </div>

              {/* Video Player */}
              {selectedLesson.videoUrl && (
                <div className="aspect-video w-full rounded-xl overflow-hidden bg-black shadow-md">
                  <iframe
                    src={getEmbedVideoUrl(selectedLesson.videoUrl)}
                    title={selectedLesson.title}
                    className="w-full h-full border-0"
                    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                    allowFullScreen
                  ></iframe>
                </div>
              )}

              {/* Lesson Text Content */}
              <div className="prose max-w-none text-slate-700 text-sm leading-relaxed whitespace-pre-line bg-slate-50/60 p-5 rounded-xl border border-slate-100">
                {selectedLesson.content || 'Nội dung bài học đang được cập nhật.'}
              </div>

              {/* Downloadable Attachment */}
              {selectedLesson.fileAttachment && (
                <div className="p-4 rounded-xl border border-indigo-100 bg-indigo-50/50 flex items-center justify-between">
                  <div className="flex items-center space-x-3">
                    <div className="p-2.5 bg-indigo-600 text-white rounded-lg">
                      <FileText className="h-5 w-5" />
                    </div>
                    <div>
                      <p className="text-xs font-bold text-slate-800">
                        {selectedLesson.fileName || 'Tài liệu đính kèm bài học'}
                      </p>
                      <p className="text-[11px] text-slate-500">Tải về để xem nội dung chi tiết</p>
                    </div>
                  </div>
                  <a
                    href={`http://localhost:5000${selectedLesson.fileAttachment}`}
                    target="_blank"
                    rel="noreferrer"
                    className="px-4 py-2 bg-indigo-600 hover:bg-indigo-700 text-white text-xs font-semibold rounded-lg shadow-xs transition flex items-center space-x-1.5"
                  >
                    <Download className="h-4 w-4" />
                    <span>Tải về</span>
                  </a>
                </div>
              )}
            </div>
          )}

          {/* ASSIGNMENT VIEW */}
          {selectedAssignment && (
            <div className="space-y-6">
              <div className="border-b border-slate-100 pb-4">
                <span className="text-xs font-semibold text-indigo-600 uppercase tracking-wider">
                  Bài tập môn học
                </span>
                <h2 className="text-xl sm:text-2xl font-bold text-slate-900 mt-1">
                  {selectedAssignment.title}
                </h2>
                <div className="flex flex-wrap gap-4 mt-2 text-xs text-slate-500">
                  <span className="flex items-center space-x-1">
                    <Clock className="h-4 w-4 text-rose-500" />
                    <span>Hạn nộp: {new Date(selectedAssignment.dueDate).toLocaleString('vi-VN')}</span>
                  </span>
                  <span className="flex items-center space-x-1 font-semibold text-indigo-600">
                    <Award className="h-4 w-4" />
                    <span>Điểm tối đa: {selectedAssignment.maxScore}</span>
                  </span>
                </div>
              </div>

              {/* Assignment Prompt */}
              <div className="bg-slate-50 p-4 rounded-xl border border-slate-200 text-sm text-slate-700 leading-relaxed whitespace-pre-line">
                <h4 className="font-bold text-xs text-slate-900 uppercase tracking-wider mb-2">
                  Yêu cầu bài tập:
                </h4>
                {selectedAssignment.description}
              </div>

              {/* Student Submission & Graded Feedback */}
              <div className="pt-2">
                <h3 className="font-bold text-slate-900 text-base mb-4 flex items-center space-x-2">
                  <Upload className="h-5 w-5 text-indigo-600" />
                  <span>Bài nộp của bạn</span>
                </h3>

                {/* If Graded */}
                {mySubmission && mySubmission.status === 'graded' && (
                  <div className="mb-6 p-5 rounded-2xl bg-emerald-50 border border-emerald-200 space-y-3">
                    <div className="flex items-center justify-between">
                      <div className="flex items-center space-x-2 text-emerald-800 font-bold text-sm">
                        <CheckCircle2 className="h-5 w-5 text-emerald-600" />
                        <span>Bài làm đã được chấm điểm!</span>
                      </div>
                      <div className="text-xl font-extrabold text-emerald-700 bg-white px-3.5 py-1 rounded-xl shadow-xs border border-emerald-100">
                        {mySubmission.score} / {selectedAssignment.maxScore} điểm
                      </div>
                    </div>

                    {mySubmission.feedback && (
                      <div className="pt-2 border-t border-emerald-200/60 text-xs text-emerald-900">
                        <span className="font-semibold block mb-1">Nhận xét của giảng viên:</span>
                        <p className="italic bg-white/60 p-2.5 rounded-lg border border-emerald-100">
                          "{mySubmission.feedback}"
                        </p>
                      </div>
                    )}
                  </div>
                )}

                {/* Status Messages */}
                {submitMessage && (
                  <div className="mb-4 p-3 rounded-xl bg-emerald-50 border border-emerald-200 text-emerald-700 text-xs flex items-center space-x-2">
                    <CheckCircle2 className="h-4 w-4 shrink-0" />
                    <span>{submitMessage}</span>
                  </div>
                )}
                {submitError && (
                  <div className="mb-4 p-3 rounded-xl bg-rose-50 border border-rose-200 text-rose-700 text-xs flex items-center space-x-2">
                    <AlertCircle className="h-4 w-4 shrink-0" />
                    <span>{submitError}</span>
                  </div>
                )}

                {/* Submission Form */}
                <form onSubmit={handleSubmitAssignment} className="space-y-4">
                  <div>
                    <label className="block text-xs font-semibold text-slate-700 mb-1">
                      Nội dung báo cáo / Link GitHub / Ghi chú nộp bài
                    </label>
                    <textarea
                      rows={4}
                      value={submissionText}
                      onChange={(e) => setSubmissionText(e.target.value)}
                      placeholder="Nhập nội dung bài nộp, mô tả hoặc đường dẫn GitHub repository..."
                      className="w-full p-3 border border-slate-200 rounded-xl text-xs sm:text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500"
                    ></textarea>
                  </div>

                  <div>
                    <label className="block text-xs font-semibold text-slate-700 mb-1">
                      Đính kèm tệp nộp bài (PDF, DOCX, ZIP, Ảnh...)
                    </label>
                    <input
                      type="file"
                      onChange={(e) => setSubmissionFile(e.target.files[0])}
                      className="block w-full text-xs text-slate-500 file:mr-4 file:py-2 file:px-4 file:rounded-xl file:border-0 file:text-xs file:font-semibold file:bg-indigo-50 file:text-indigo-700 hover:file:bg-indigo-100 cursor-pointer"
                    />
                  </div>

                  {mySubmission && mySubmission.fileUrl && (
                    <div className="text-xs text-slate-600 flex items-center space-x-2 bg-slate-50 p-2.5 rounded-lg border border-slate-200">
                      <span>Tệp đã nộp gần nhất:</span>
                      <a
                        href={`http://localhost:5000${mySubmission.fileUrl}`}
                        target="_blank"
                        rel="noreferrer"
                        className="font-semibold text-indigo-600 hover:underline"
                      >
                        {mySubmission.fileName || 'Tải file đã nộp'}
                      </a>
                    </div>
                  )}

                  <button
                    type="submit"
                    disabled={submitting}
                    className="py-2.5 px-5 bg-indigo-600 hover:bg-indigo-700 text-white text-xs sm:text-sm font-semibold rounded-xl shadow-xs transition flex items-center space-x-2 disabled:opacity-50"
                  >
                    {submitting ? (
                      <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-white"></div>
                    ) : (
                      <>
                        <Upload className="h-4 w-4" />
                        <span>{mySubmission ? 'Cập nhật bài nộp' : 'Nộp bài tập'}</span>
                      </>
                    )}
                  </button>
                </form>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default ClassroomPage;
