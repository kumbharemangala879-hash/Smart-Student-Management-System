import React, { useState, useEffect } from 'react';
import api from '../utils/api';
import toast from 'react-hot-toast';
import { motion, AnimatePresence } from 'framer-motion';
import { Upload, Search, Filter, Plus, Edit2, Trash2 } from 'lucide-react';
import './Students.css';

const StudentCard = ({ student, onUpdate, onEdit, onDelete }) => {
  const [isOpen, setIsOpen] = useState(false);

  const clampScore = (score) => Math.max(0, Math.min(100, score || 0));
  const successScore = Math.round(
    clampScore(student.attendance) * 0.30 +
    clampScore(student.gpa ? student.gpa * 10 : 80) * 0.35 +
    85 * 0.20 + 80 * 0.10 + 90 * 0.05
  );

  const riskLevel = successScore >= 80 ? { label: 'Low', color: 'text-success' } : successScore >= 60 ? { label: 'Medium', color: 'text-warning' } : { label: 'High', color: 'text-danger' };

  return (
    <>
      <motion.div 
        className="student-card-horizontal glass-panel"
        whileHover={{ scale: 1.02, borderColor: 'rgba(168, 85, 247, 0.5)' }}
        onClick={() => setIsOpen(true)}
      >
        <div className="horizontal-info-row" style={{ cursor: 'pointer' }}>
          <div className="student-photo-small">
            <img src={student.photo === 'default.jpg' ? 'https://ui-avatars.com/api/?name=' + student.name + '&background=7C3AED&color=fff' : student.photo} alt={student.name} />
          </div>
          <div className="info-cell name-cell">
            <h4>{student.name}</h4>
            <span className="label">Name</span>
          </div>
          <div className="info-cell">
            <h4>{student.studentId}</h4>
            <span className="label">Roll No</span>
          </div>
          <div className="info-cell">
            <h4>{student.department}</h4>
            <span className="label">Branch</span>
          </div>
          <div className="info-cell">
            <h4>{student.attendance || 0}%</h4>
            <span className="label">Attendance</span>
          </div>
          <div className="info-cell" style={{ display: 'flex', gap: '8px' }}>
            <button className="btn secondary-btn" style={{ padding: '6px', minWidth: 'auto' }} onClick={(e) => { e.stopPropagation(); onEdit(student); }}>
              <Edit2 size={14} />
            </button>
            <button className="btn secondary-btn" style={{ padding: '6px', minWidth: 'auto', color: 'var(--danger, #ef4444)' }} onClick={(e) => { e.stopPropagation(); onDelete(student._id); }}>
              <Trash2 size={14} />
            </button>
          </div>
        </div>
      </motion.div>

      <AnimatePresence>
        {isOpen && (
          <motion.div 
            className="modal-overlay"
            initial={{ opacity: 0, backdropFilter: 'blur(0px)' }}
            animate={{ opacity: 1, backdropFilter: 'blur(10px)' }}
            exit={{ opacity: 0, backdropFilter: 'blur(0px)' }}
            onClick={() => setIsOpen(false)}
            style={{ position: 'fixed', top: 0, left: 0, width: '100vw', height: '100vh', background: 'rgba(5, 8, 22, 0.9)', zIndex: 9999, display: 'flex', justifyContent: 'center', alignItems: 'center', perspective: '2000px' }}
          >
            <motion.div 
              className="glass-panel profile-modal-premium"
              initial={{ scale: 0.94, rotateY: 15, y: 30, opacity: 0 }}
              animate={{ scale: 1, rotateY: 0, y: 0, opacity: 1 }}
              exit={{ scale: 0.94, rotateY: -15, y: 30, opacity: 0 }}
              transition={{ type: "spring", damping: 25, stiffness: 300, duration: 0.4 }}
              onClick={(e) => e.stopPropagation()}
            >
              <button className="close-profile-premium" onClick={() => setIsOpen(false)}>×</button>
              
              <div className="profile-layout-split">
                <div className="profile-left-content">
                  <motion.div initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.2 }}>
                    <p className="intro-text">Hello there, I'm</p>
                    <h2 className="premium-name">{student.name}</h2>
                    <p className="premium-role">
                      {student.bio || `${student.department} Student. Focused on academic excellence, maintaining a ${student.attendance || 0}% attendance.`}
                    </p>
                    
                    <div className="academic-quick-info">
                      <div className="quick-stat">
                        <span className="stat-val text-primary">{successScore}%</span>
                        <span className="stat-lbl">Success</span>
                      </div>
                      <div className="quick-stat">
                        <span className={`stat-val ${riskLevel.color}`}>{riskLevel.label}</span>
                        <span className="stat-lbl">Risk</span>
                      </div>
                      <div className="quick-stat">
                        <span className="stat-val text-accent">{student.gpa || 'N/A'}</span>
                        <span className="stat-lbl">GPA</span>
                      </div>
                    </div>

                    <div className="premium-actions">
                      <button className="btn primary-btn glow-btn" onClick={() => { setIsOpen(false); onEdit(student); }}>Edit Student Profile</button>
                      <button className="btn secondary-btn">Message</button>
                    </div>
                  </motion.div>

                  <div className="bottom-info-strip">
                    <div className="info-strip-item">
                      <span className="icon">📍</span>
                      <span>{student.location || 'Campus Block A'}</span>
                    </div>
                    <div className="info-strip-item">
                      <span className="icon">✉️</span>
                      <span>{student.email || `${student.studentId ? student.studentId.toLowerCase() : 'student'}@edusmart.edu`}</span>
                    </div>
                    <div className="info-strip-item">
                      <span className="icon">📞</span>
                      <span>{student.phone || '+1 (555) 019-283'}</span>
                    </div>
                  </div>
                </div>

                <div className="profile-right-image">
                  <motion.div 
                    className="premium-image-frame"
                    initial={{ opacity: 0, scale: 0.9 }} 
                    animate={{ opacity: 1, scale: 1 }} 
                    transition={{ delay: 0.3 }}
                    whileHover={{ rotateY: -5, rotateX: 5 }}
                  >
                    <div className="neon-border-glow"></div>
                    <img 
                      src={student.photo === 'default.jpg' ? 'https://ui-avatars.com/api/?name=' + student.name + '&background=00c6ff&color=fff&size=512' : student.photo} 
                      alt={student.name} 
                    />
                  </motion.div>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};

const Students = () => {
  const [students, setStudents] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showImport, setShowImport] = useState(false);
  const [showAdd, setShowAdd] = useState(false);
  const [file, setFile] = useState(null);
  const [importing, setImporting] = useState(false);
  
  const [showEdit, setShowEdit] = useState(false);
  const [editingStudent, setEditingStudent] = useState(null);
  
  // New/Edit Student State
  const defaultStudentState = {
    name: '',
    studentId: '',
    email: '',
    phone: '',
    location: '',
    photo: '',
    bio: '',
    department: 'Computer Science',
    semester: 1,
    attendance: 100,
    gpa: 0
  };
  const [newStudent, setNewStudent] = useState(defaultStudentState);

  useEffect(() => {
    fetchStudents();
  }, []);

  const fetchStudents = async () => {
    try {
      const res = await api.get('/students');
      setStudents(res.data?.data || []);
    } catch (err) {
      console.error(err);
      toast.error('Failed to load students');
    } finally {
      setLoading(false);
    }
  };

  const handleFileUpload = async (e) => {
    e.preventDefault();
    if (!file) return;

    setImporting(true);
    const formData = new FormData();
    formData.append('file', file);

    try {
      await api.post('/import/upload', formData, {
        headers: { 'Content-Type': 'multipart/form-data' }
      });
      toast.success('Import successful!');
      setShowImport(false);
      fetchStudents();
    } catch (error) {
      toast.error('Import failed: ' + (error.response?.data?.message || error.message));
    } finally {
      setImporting(false);
      setFile(null);
    }
  };

  const handleAddStudent = async (e) => {
    e.preventDefault();
    setImporting(true);
    try {
      const email = newStudent.email || (newStudent.studentId ? newStudent.studentId.toLowerCase() + '@edusmart.edu' : 'user' + Date.now() + '@edusmart.edu');
      await api.post('/students', { ...newStudent, rollNumber: newStudent.studentId, email });
      toast.success('Student added successfully!');
      setShowAdd(false);
      fetchStudents();
      setNewStudent(defaultStudentState);
    } catch (error) {
      toast.error('Failed to add student: ' + (error.response?.data?.message || error.message));
    } finally {
      setImporting(false);
    }
  };

  const handleEditSave = async (e) => {
    e.preventDefault();
    setImporting(true);
    try {
      await api.put(`/students/${editingStudent._id}`, newStudent);
      toast.success('Student updated successfully!');
      setShowEdit(false);
      fetchStudents();
    } catch (error) {
      toast.error('Failed to update student: ' + (error.response?.data?.message || error.message));
    } finally {
      setImporting(false);
    }
  };

  const handleDelete = async (id) => {
    if (!window.confirm('Are you sure you want to delete this student?')) return;
    try {
      await api.delete(`/students/${id}`);
      toast.success('Student deleted');
      fetchStudents();
    } catch (error) {
      toast.error('Failed to delete student');
    }
  };

  const openEditModal = (student) => {
    setEditingStudent(student);
    setNewStudent({
      ...defaultStudentState,
      ...student,
      activities: student.activities?.join(', ') || '',
      projects: student.projects?.join(', ') || ''
    });
    setShowEdit(true);
  };

  return (
    <div className="students-page">
      <div className="page-header">
        <div>
          <h1 className="page-title">Student Directory</h1>
          <p className="page-subtitle">Manage all student records in one place</p>
        </div>
        <div className="header-actions">
          <button className="btn primary-btn" onClick={() => setShowImport(true)}>
            <Upload size={18} /> Import Data
          </button>
          <button className="btn secondary-btn" onClick={() => { setNewStudent(defaultStudentState); setShowAdd(true); }}>
            <Plus size={18} /> Add Student
          </button>
        </div>
      </div>

      <div className="toolbar glass-panel">
        <div className="search-box">
          <Search size={18} className="search-icon" />
          <input type="text" placeholder="Search by name, ID or department..." />
        </div>
        <button className="filter-btn">
          <Filter size={18} /> Filters
        </button>
      </div>

      <AnimatePresence>
        {showImport && (
          <motion.div 
            className="modal-overlay"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
          >
            <div className="modal-content glass-panel">
              <h2>Import Student Data</h2>
              <p>Upload a PDF, CSV, or Excel file to automatically extract and import student records.</p>
              
              <form onSubmit={handleFileUpload} className="upload-form">
                <div className="file-drop-area">
                  <Upload size={40} className="upload-icon" />
                  <p>Drag & Drop your file here or</p>
                  <input 
                    type="file" 
                    onChange={(e) => setFile(e.target.files[0])} 
                    accept=".csv, .xlsx, .xls, .json, .txt, .pdf"
                  />
                  <span className="file-name">{file ? file.name : 'No file chosen'}</span>
                </div>
                
                <div className="modal-actions">
                  <button type="button" className="btn secondary-btn" onClick={() => setShowImport(false)}>Cancel</button>
                  <button type="submit" className="btn primary-btn" disabled={!file || importing}>
                    {importing ? 'Importing...' : 'Upload & Import'}
                  </button>
                </div>
              </form>
            </div>
          </motion.div>
        )}

        {showAdd && (
          <motion.div 
            className="modal-overlay"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
          >
            <div className="modal-content glass-panel" style={{ maxWidth: '500px' }}>
              <h2>Add New Student</h2>
              <p>Enter the student's comprehensive profile information.</p>
              
              <form onSubmit={handleAddStudent} className="upload-form" style={{ marginTop: '20px' }}>
                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '16px', marginBottom: '20px', maxHeight: '50vh', overflowY: 'auto', paddingRight: '10px' }}>
                  <div style={{ gridColumn: 'span 2' }}>
                    <h4 style={{ margin: '0 0 10px 0', color: 'var(--primary)' }}>Personal Info</h4>
                  </div>
                  <input type="text" placeholder="Full Name" required value={newStudent.name} onChange={e => setNewStudent({...newStudent, name: e.target.value})} className="form-input" />
                  <input type="text" placeholder="Roll Number / ID" required value={newStudent.studentId} onChange={e => setNewStudent({...newStudent, studentId: e.target.value})} className="form-input" />
                  <input type="email" placeholder="Email Address" value={newStudent.email} onChange={e => setNewStudent({...newStudent, email: e.target.value})} className="form-input" />
                  <input type="tel" placeholder="Phone Number" value={newStudent.phone} onChange={e => setNewStudent({...newStudent, phone: e.target.value})} className="form-input" />
                  <input type="text" placeholder="Location" value={newStudent.location} onChange={e => setNewStudent({...newStudent, location: e.target.value})} className="form-input" />
                  <input type="text" placeholder="Profile Image URL" value={newStudent.photo} onChange={e => setNewStudent({...newStudent, photo: e.target.value})} className="form-input" />
                  <input type="text" placeholder="Short Bio" value={newStudent.bio} onChange={e => setNewStudent({...newStudent, bio: e.target.value})} className="form-input" style={{ gridColumn: 'span 2' }} />
                  <input type="text" placeholder="Department" required value={newStudent.department} onChange={e => setNewStudent({...newStudent, department: e.target.value})} className="form-input" />
                  <input type="number" placeholder="Semester" min="1" max="8" required value={newStudent.semester} onChange={e => setNewStudent({...newStudent, semester: e.target.value})} className="form-input" />
                  
                  <div style={{ gridColumn: 'span 2', marginTop: '10px' }}>
                    <h4 style={{ margin: '0 0 10px 0', color: 'var(--accent)' }}>Academic Performance</h4>
                  </div>
                  <input type="number" placeholder="Attendance %" min="0" max="100" required value={newStudent.attendance} onChange={e => setNewStudent({...newStudent, attendance: e.target.value})} className="form-input" />
                  <input type="number" placeholder="GPA (out of 10)" step="0.1" value={newStudent.gpa} onChange={e => setNewStudent({...newStudent, gpa: e.target.value})} className="form-input" />
                  
                  <div style={{ gridColumn: 'span 2', marginTop: '10px' }}>
                    <h4 style={{ margin: '0 0 10px 0', color: 'var(--primary)' }}>Extracurriculars (Comma Separated)</h4>
                  </div>
                  <input type="text" placeholder="Activities (e.g., Chess Club, Coding)" onChange={e => setNewStudent({...newStudent, activities: e.target.value.split(',').map(s=>s.trim())})} className="form-input" style={{ gridColumn: 'span 2' }} />
                  <input type="text" placeholder="Projects (e.g., Weather App)" onChange={e => setNewStudent({...newStudent, projects: e.target.value.split(',').map(s=>s.trim())})} className="form-input" style={{ gridColumn: 'span 2' }} />
                </div>
                
                <div className="modal-actions" style={{ borderTop: '1px solid rgba(255,255,255,0.1)', paddingTop: '16px' }}>
                  <button type="button" className="btn secondary-btn" onClick={() => setShowAdd(false)}>Cancel</button>
                  <button type="submit" className="btn primary-btn" disabled={importing}>
                    {importing ? 'Saving to Database...' : 'Add Student Record'}
                  </button>
                </div>
              </form>
            </div>
          </motion.div>
        )}

        {showEdit && (
          <motion.div 
            className="modal-overlay"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
          >
            <div className="modal-content glass-panel" style={{ maxWidth: '500px' }}>
              <h2>Edit Student Profile</h2>
              <p>Update personal and academic details for {editingStudent?.name}.</p>
              
              <form onSubmit={handleEditSave} className="upload-form" style={{ marginTop: '20px' }}>
                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '16px', marginBottom: '20px', maxHeight: '50vh', overflowY: 'auto', paddingRight: '10px' }}>
                  <div style={{ gridColumn: 'span 2' }}>
                    <h4 style={{ margin: '0 0 10px 0', color: 'var(--primary)' }}>Personal Info</h4>
                  </div>
                  <input type="text" placeholder="Full Name" required value={newStudent.name} onChange={e => setNewStudent({...newStudent, name: e.target.value})} className="form-input" />
                  <input type="text" placeholder="Roll Number / ID" required value={newStudent.studentId} onChange={e => setNewStudent({...newStudent, studentId: e.target.value})} className="form-input" />
                  <input type="email" placeholder="Email Address" value={newStudent.email} onChange={e => setNewStudent({...newStudent, email: e.target.value})} className="form-input" />
                  <input type="tel" placeholder="Phone Number" value={newStudent.phone} onChange={e => setNewStudent({...newStudent, phone: e.target.value})} className="form-input" />
                  <input type="text" placeholder="Location" value={newStudent.location} onChange={e => setNewStudent({...newStudent, location: e.target.value})} className="form-input" />
                  <input type="text" placeholder="Profile Image URL" value={newStudent.photo} onChange={e => setNewStudent({...newStudent, photo: e.target.value})} className="form-input" />
                  <input type="text" placeholder="Short Bio" value={newStudent.bio} onChange={e => setNewStudent({...newStudent, bio: e.target.value})} className="form-input" style={{ gridColumn: 'span 2' }} />
                  <input type="text" placeholder="Department" required value={newStudent.department} onChange={e => setNewStudent({...newStudent, department: e.target.value})} className="form-input" />
                  <input type="number" placeholder="Semester" min="1" max="8" required value={newStudent.semester} onChange={e => setNewStudent({...newStudent, semester: e.target.value})} className="form-input" />
                  
                  <div style={{ gridColumn: 'span 2', marginTop: '10px' }}>
                    <h4 style={{ margin: '0 0 10px 0', color: 'var(--accent)' }}>Academic Performance</h4>
                  </div>
                  <input type="number" placeholder="Attendance %" min="0" max="100" required value={newStudent.attendance} onChange={e => setNewStudent({...newStudent, attendance: e.target.value})} className="form-input" />
                  <input type="number" placeholder="GPA (out of 10)" step="0.1" value={newStudent.gpa} onChange={e => setNewStudent({...newStudent, gpa: e.target.value})} className="form-input" />
                  
                  <div style={{ gridColumn: 'span 2', marginTop: '10px' }}>
                    <h4 style={{ margin: '0 0 10px 0', color: 'var(--primary)' }}>Extracurriculars (Comma Separated)</h4>
                  </div>
                  <input type="text" placeholder="Activities" value={newStudent.activities || ''} onChange={e => setNewStudent({...newStudent, activities: e.target.value})} className="form-input" style={{ gridColumn: 'span 2' }} />
                  <input type="text" placeholder="Projects" value={newStudent.projects || ''} onChange={e => setNewStudent({...newStudent, projects: e.target.value})} className="form-input" style={{ gridColumn: 'span 2' }} />
                </div>
                
                <div className="modal-actions" style={{ borderTop: '1px solid rgba(255,255,255,0.1)', paddingTop: '16px' }}>
                  <button type="button" className="btn secondary-btn" onClick={() => setShowEdit(false)}>Cancel</button>
                  <button type="submit" className="btn primary-btn" disabled={importing}>
                    {importing ? 'Saving changes...' : 'Save Changes'}
                  </button>
                </div>
              </form>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      <div className="students-grid">
        {loading ? (
          <p>Loading students...</p>
        ) : students.length > 0 ? (
          students.map(student => (
            <StudentCard key={student._id} student={student} onUpdate={fetchStudents} onEdit={openEditModal} onDelete={handleDelete} />
          ))
        ) : (
          <div className="no-students">
            <p>No students found. Try importing some data or adding a student manually.</p>
          </div>
        )}
      </div>
    </div>
  );
};

export default Students;
