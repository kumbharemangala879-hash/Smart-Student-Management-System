import React, { useState } from 'react';
import { jsPDF } from 'jspdf';
import * as XLSX from 'xlsx';
import { motion } from 'framer-motion';
import { FileText, Table as TableIcon, Download } from 'lucide-react';
import api from '../utils/api';
import toast from 'react-hot-toast';

const Reports = () => {
  const [loadingPdf, setLoadingPdf] = useState(false);
  const [loadingExcel, setLoadingExcel] = useState(false);
  
  const generatePDF = async () => {
    setLoadingPdf(true);
    try {
      const res = await api.get('/students');
      const students = res.data?.data || [];
      
      if (students.length === 0) {
        toast.error('No agent data available to export');
        setLoadingPdf(false);
        return;
      }

      const doc = new jsPDF();
      doc.text("Academic Mission Control - Agent Report", 20, 10);
      let y = 20;
      students.forEach((student, i) => {
        if (y > 280) {
          doc.addPage();
          y = 20;
        }
        doc.text(`${i+1}. ${student.name} (${student.studentId}) - Dept: ${student.department}, Att: ${student.attendance || 0}%, GPA: ${student.gpa || 0}`, 20, y);
        y += 10;
      });
      doc.save("Mission_Report.pdf");
      toast.success('Mission PDF generated successfully');
    } catch (err) {
      console.error(err);
      toast.error('Failed to generate PDF');
    } finally {
      setLoadingPdf(false);
    }
  };

  const generateExcel = async () => {
    setLoadingExcel(true);
    try {
      const res = await api.get('/students');
      const students = res.data?.data || [];

      if (students.length === 0) {
        toast.error('No agent data available to export');
        setLoadingExcel(false);
        return;
      }

      const ws = XLSX.utils.json_to_sheet(students.map(s => ({
        ID: s.studentId,
        Name: s.name,
        Department: s.department,
        Semester: s.semester,
        Attendance: s.attendance || 0,
        GPA: s.gpa || 0
      })));
      const wb = XLSX.utils.book_new();
      XLSX.utils.book_append_sheet(wb, ws, "Agents");
      XLSX.writeFile(wb, "Mission_Report.xlsx");
      toast.success('Excel generated successfully');
    } catch (err) {
      console.error(err);
      toast.error('Failed to generate Excel');
    } finally {
      setLoadingExcel(false);
    }
  };

  return (
    <div className="attendance-page mission-control">
      <div className="page-header text-center">
        <h1 className="page-title">Mission Reports</h1>
        <p className="page-subtitle">Export Mission Data in PDF or Excel</p>
      </div>

      <div className="features-grid" style={{ gridTemplateColumns: '1fr 1fr', gap: '24px' }}>
        <motion.div className="glass-panel" style={{ padding: '32px', textAlign: 'center' }} whileHover={{ y: -5 }}>
          <FileText size={48} className="text-primary" style={{ margin: '0 auto 16px' }} />
          <h3>PDF Dossier</h3>
          <p style={{ color: 'var(--text-muted)', marginBottom: '24px' }}>Export a formatted document of all agent records.</p>
          <button className="btn primary-btn" onClick={generatePDF} disabled={loadingPdf} style={{ width: '100%', justifyContent: 'center' }}>
            <Download size={18} /> {loadingPdf ? 'Generating...' : 'Download PDF'}
          </button>
        </motion.div>

        <motion.div className="glass-panel" style={{ padding: '32px', textAlign: 'center' }} whileHover={{ y: -5 }}>
          <TableIcon size={48} className="text-accent" style={{ margin: '0 auto 16px' }} />
          <h3>Excel Data Archive</h3>
          <p style={{ color: 'var(--text-muted)', marginBottom: '24px' }}>Export raw data for further mission analysis.</p>
          <button className="btn primary-btn" onClick={generateExcel} disabled={loadingExcel} style={{ width: '100%', justifyContent: 'center', background: 'var(--accent)' }}>
            <Download size={18} /> {loadingExcel ? 'Generating...' : 'Download Excel'}
          </button>
        </motion.div>
      </div>
    </div>
  );
};

export default Reports;
