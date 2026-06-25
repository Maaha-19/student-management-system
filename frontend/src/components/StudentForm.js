import React, { useState, useEffect } from 'react';
const EMPTY = { name:'', email:'', department:'', semester:1, gpa:0.0 };
export default function StudentForm({ onSubmit, editData, onCancel }) {
  const [form, setForm] = useState(EMPTY);
  useEffect(() => { setForm(editData || EMPTY); }, [editData]);
  const handle = e => setForm({ ...form, [e.target.name]: e.target.value });
  const submit = e => { e.preventDefault(); onSubmit(form); setForm(EMPTY); };
  return (
    <form onSubmit={submit} style={styles.form}>
      <h3 style={styles.title}>{editData ? 'Edit Student' : 'Add New Student'}</h3>
      {['name','email','department'].map(f => (
        <input key={f} name={f} placeholder={f.charAt(0).toUpperCase()+f.slice(1)}
          value={form[f]} onChange={handle} required style={styles.input}/>
      ))}
      <input name="semester" type="number" min="1" max="8" placeholder="Semester"
        value={form.semester} onChange={handle} required style={styles.input}/>
      <input name="gpa" type="number" step="0.01" min="0" max="4.0" placeholder="GPA"
        value={form.gpa} onChange={handle} style={styles.input}/>
      <div style={styles.btnRow}>
        <button type="submit" style={styles.btnPrimary}>{editData ? 'Update' : 'Add Student'}</button>
        {editData && <button type="button" onClick={onCancel} style={styles.btnSecondary}>Cancel</button>}
      </div>
    </form>
  );
}
const styles = {
  form:{ background:'#fff',padding:'24px',borderRadius:'12px',boxShadow:'0 2px 12px rgba(0,0,0,0.08)',marginBottom:'24px' },
  title:{ margin:'0 0 16px',color:'#1B6CA8',fontSize:'18px' },
  input:{ display:'block',width:'100%',padding:'10px 12px',margin:'8px 0',border:'1px solid #dde',borderRadius:'8px',fontSize:'14px',boxSizing:'border-box' },
  btnRow:{ display:'flex',gap:'10px',marginTop:'12px' },
  btnPrimary:{ padding:'10px 20px',background:'#1B6CA8',color:'#fff',border:'none',borderRadius:'8px',cursor:'pointer',fontWeight:'bold' },
  btnSecondary:{ padding:'10px 20px',background:'#eee',color:'#333',border:'none',borderRadius:'8px',cursor:'pointer' },
};
