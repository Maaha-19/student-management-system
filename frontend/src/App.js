import React, { useState, useEffect } from 'react';
import StudentForm from './components/StudentForm';
import StudentList from './components/StudentList';
import { getAllStudents, createStudent, updateStudent, deleteStudent, searchStudents } from './services/studentService';

export default function App() {
  const [students, setStudents] = useState([]);
  const [editData, setEditData] = useState(null);
  const [search, setSearch] = useState('');
  const [msg, setMsg] = useState('');

  const load = () => getAllStudents().then(r => setStudents(r.data)).catch(() => setMsg('Start Spring Boot backend on port 8080'));
  useEffect(() => { load(); }, []);
  const flash = m => { setMsg(m); setTimeout(() => setMsg(''), 3000); };

  const handleSubmit = async (form) => {
    if (editData) { await updateStudent(editData.id, form); flash('Student updated!'); setEditData(null); }
    else { await createStudent(form); flash('Student added!'); }
    load();
  };
  const handleDelete = async (id) => { if(window.confirm('Delete?')) { await deleteStudent(id); load(); flash('Student deleted.'); } };
  const handleSearch = async e => {
    const v = e.target.value; setSearch(v);
    if (v.trim()) { const r = await searchStudents(v); setStudents(r.data); } else load();
  };

  return (
    <div style={{minHeight:'100vh',background:'#f0f4f8',fontFamily:'Arial,sans-serif'}}>
      <header style={{background:'linear-gradient(135deg,#1B6CA8,#0d4f8c)',color:'#fff',padding:'32px',textAlign:'center'}}>
        <h1 style={{margin:0,fontSize:'28px'}}>Student Management System</h1>
        <p style={{margin:'8px 0 0',opacity:0.8,fontSize:'14px'}}>Spring Boot + ReactJS</p>
      </header>
      <div style={{maxWidth:'800px',margin:'0 auto',padding:'32px 16px'}}>
        {msg && <div style={{background:'#e8f5e9',color:'#2e7d32',padding:'12px',borderRadius:'8px',marginBottom:'16px'}}>{msg}</div>}
        <StudentForm onSubmit={handleSubmit} editData={editData} onCancel={() => setEditData(null)} />
        <div style={{display:'flex',gap:'12px',alignItems:'center',marginBottom:'16px'}}>
          <input placeholder="Search by name..." value={search} onChange={handleSearch}
            style={{flex:1,padding:'10px 14px',border:'1px solid #dde',borderRadius:'8px',fontSize:'14px'}}/>
          <span style={{color:'#888',fontSize:'13px'}}>{students.length} student(s)</span>
        </div>
        <StudentList students={students} onEdit={setEditData} onDelete={handleDelete} />
      </div>
    </div>
  );
}
