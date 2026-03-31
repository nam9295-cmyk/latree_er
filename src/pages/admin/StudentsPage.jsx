import { useMemo, useState } from 'react';
import AdminPageHeader from '../../components/admin/AdminPageHeader';
import StudentForm from '../../components/admin/StudentForm';
import { useAcademy } from '../../context/AcademyContext';

function StudentsPage() {
  const { students, createStudent, updateStudent, deleteStudent } = useAcademy();
  const [query, setQuery] = useState('');
  const [editingStudent, setEditingStudent] = useState(null);
  const [message, setMessage] = useState('');
  const [error, setError] = useState('');

  const filteredStudents = useMemo(() => {
    const keyword = query.trim().toLowerCase();

    if (!keyword) {
      return students;
    }

    return students.filter((student) =>
      [student.name, student.displayName, student.grade, student.className]
        .filter(Boolean)
        .some((value) => value.toLowerCase().includes(keyword)),
    );
  }, [query, students]);

  const handleCreate = async (payload) => {
    setError('');
    await createStudent(payload);
    setMessage('학생이 등록되었습니다.');
  };

  const handleUpdate = async (payload) => {
    setError('');
    await updateStudent(editingStudent.id, payload);
    setEditingStudent(null);
    setMessage('학생 정보가 수정되었습니다.');
  };

  const handleDelete = async (studentId) => {
    if (!window.confirm('이 학생을 삭제할까요? 연결된 작품이 있으면 삭제되지 않습니다.')) {
      return;
    }

    try {
      setError('');
      await deleteStudent(studentId);
      setMessage('학생이 삭제되었습니다.');
      if (editingStudent?.id === studentId) {
        setEditingStudent(null);
      }
    } catch (deleteError) {
      setError(deleteError.message);
    }
  };

  return (
    <div className="space-y-6">
      <AdminPageHeader
        title="학생 관리"
        description="학생을 먼저 등록해 두면 작품 업로드 때 이름, 나이, 학년, 반 정보를 반복 입력하지 않아도 됩니다."
      />

      <div className="grid grid-cols-1 gap-6 xl:grid-cols-[420px_minmax(0,1fr)]">
        <div className="space-y-4">
          <StudentForm
            key={editingStudent?.id ?? 'new'}
            student={editingStudent}
            onSubmit={editingStudent ? handleUpdate : handleCreate}
            onCancel={editingStudent ? () => setEditingStudent(null) : undefined}
            submitLabel={editingStudent ? '학생 수정' : '학생 등록'}
          />
          {message ? <p className="text-sm text-primary">{message}</p> : null}
          {error ? <p className="text-sm text-red-600">{error}</p> : null}
        </div>

        <div className="space-y-4">
          <div className="admin-card p-4">
            <label className="admin-label" htmlFor="student-search">검색</label>
            <input
              id="student-search"
              className="admin-input"
              value={query}
              onChange={(event) => setQuery(event.target.value)}
              placeholder="이름, 학년, 반으로 찾기"
            />
          </div>

          <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
            {filteredStudents.map((student) => (
              <article key={student.id} className="admin-card p-5">
                <div className="flex items-start justify-between gap-4">
                  <div>
                    <p className="text-lg font-semibold tracking-tight text-on-surface">{student.name}</p>
                    <p className="mt-2 text-sm text-on-surface-variant">
                      {student.age}세 · {student.grade}
                    </p>
                    <p className="mt-1 text-sm text-on-surface-variant">{student.className}</p>
                  </div>
                  {student.displayName ? <span className="admin-chip">{student.displayName}</span> : null}
                </div>
                {student.memo ? <p className="mt-4 text-sm leading-7 text-on-surface-variant">{student.memo}</p> : null}
                <div className="mt-5 flex flex-wrap gap-3">
                  <button type="button" className="admin-button-secondary" onClick={() => setEditingStudent(student)}>
                    수정
                  </button>
                  <button type="button" className="admin-button-secondary" onClick={() => handleDelete(student.id)}>
                    삭제
                  </button>
                </div>
              </article>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

export default StudentsPage;
