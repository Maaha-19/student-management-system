import React from 'react';
export default function StudentList({ students, onEdit, onDelete }) {
  if (!students.length) return <p style={{color:'#888',textAlign:'center'}}>No students found.</p>;
  return (
    <div style={{display:'flex',flexDirection:'column',gap:'12px'}}>
      {students.map(s => (
        <div key={s.id} style={styles.card}>
          <div style={styles.avatar}>{s.name[0].toUpperCase()}</div>
          <div style={{flex:1}}>
            <h4 style={styles.name}>{s.name}</h4>
            <p style={styles.detail}>Email: {s.email}</p>
            <p style={styles.detail}>{s.department} — Semester {s.semester} — GPA: {s.gpa}</p>
          </div>
          <div style={{display:'flex',gap:'8px'}}>
            <button onClick={() => onEdit(s)} style={styles.editBtn}>Edit</button>
            <button onClick={() => onDelete(s.id)} style={styles.delBtn}>Delete</button>
          </div>
        </div>
      ))}
    </div>
  );
}
const styles = {
  card:{ display:'flex',alignItems:'center',background:'#fff',padding:'16px',borderRadius:'12px',boxShadow:'0 2px 8px rgba(0,0,0,0.06)',gap:'16px' },
  avatar:{ width:'48px',height:'48px',borderRadius:'50%',background:'#1B6CA8',color:'#fff',display:'flex',alignItems:'center',justifyContent:'center',fontSize:'22px',fontWeight:'bold',flexShrink:0 },
  name:{ margin:'0 0 4px',color:'#1a1a2e' },
  detail:{ margin:'2px 0',color:'#666',fontSize:'13px' },
  editBtn:{ padding:'6px 14px',background:'#e8f0fe',color:'#1B6CA8',border:'none',borderRadius:'6px',cursor:'pointer',fontWeight:'bold' },
  delBtn:{ padding:'6px 14px',background:'#fdecea',color:'#c0392b',border:'none',borderRadius:'6px',cursor:'pointer',fontWeight:'bold' },
};
