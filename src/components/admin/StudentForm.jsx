import { useState } from 'react';

const EMPTY_STUDENT = {
  name: '',
  displayName: '',
  age: '',
  grade: '',
  className: '',
  memo: '',
};

function StudentForm({ student, onSubmit, onCancel, submitLabel = '저장' }) {
  const [form, setForm] = useState(
    student
      ? {
          name: student.name ?? '',
          displayName: student.displayName ?? '',
          age: student.age ?? '',
          grade: student.grade ?? '',
          className: student.className ?? '',
          memo: student.memo ?? '',
        }
      : EMPTY_STUDENT,
  );

  const handleChange = (event) => {
    const { name, value } = event.target;
    setForm((current) => ({ ...current, [name]: value }));
  };

  const handleSubmit = async (event) => {
    event.preventDefault();

    await onSubmit({
      ...form,
      age: Number(form.age),
    });

    if (!student) {
      setForm(EMPTY_STUDENT);
    }
  };

  return (
    <form className="admin-card p-5 md:p-6" onSubmit={handleSubmit}>
      <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
        <div>
          <label className="admin-label" htmlFor="student-name">학생 이름</label>
          <input id="student-name" name="name" className="admin-input" value={form.name} onChange={handleChange} required />
        </div>
        <div>
          <label className="admin-label" htmlFor="student-displayName">공개용 이름</label>
          <input
            id="student-displayName"
            name="displayName"
            className="admin-input"
            value={form.displayName}
            onChange={handleChange}
            placeholder="닉네임 또는 별칭"
          />
        </div>
        <div>
          <label className="admin-label" htmlFor="student-age">나이</label>
          <input
            id="student-age"
            name="age"
            type="number"
            min="1"
            className="admin-input"
            value={form.age}
            onChange={handleChange}
            required
          />
        </div>
        <div>
          <label className="admin-label" htmlFor="student-grade">학년</label>
          <input
            id="student-grade"
            name="grade"
            className="admin-input"
            value={form.grade}
            onChange={handleChange}
            placeholder="예: 초등 2학년"
            required
          />
        </div>
        <div>
          <label className="admin-label" htmlFor="student-className">반</label>
          <input
            id="student-className"
            name="className"
            className="admin-input"
            value={form.className}
            onChange={handleChange}
            placeholder="예: 드로잉반"
            required
          />
        </div>
      </div>

      <div className="mt-4">
        <label className="admin-label" htmlFor="student-memo">메모</label>
        <textarea id="student-memo" name="memo" className="admin-textarea" value={form.memo} onChange={handleChange} />
      </div>

      <div className="mt-5 flex flex-wrap gap-3">
        <button type="submit" className="admin-button">{submitLabel}</button>
        {onCancel ? (
          <button type="button" className="admin-button-secondary" onClick={onCancel}>
            취소
          </button>
        ) : null}
      </div>
    </form>
  );
}

export default StudentForm;
