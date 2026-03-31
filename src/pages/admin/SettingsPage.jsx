import { useMemo, useState } from 'react';
import AdminPageHeader from '../../components/admin/AdminPageHeader';
import { useAcademy } from '../../context/AcademyContext';
import { STUDENT_NAME_DISPLAY_OPTIONS } from '../../lib/constants';
import { fileToDataUrl, getPublicStudentMeta } from '../../lib/utils';

function SettingsForm({ settings, publicArtworks, onSave }) {
  const [form, setForm] = useState({
    academyName: settings.academyName,
    introduction: settings.introduction,
    address: settings.address,
    contact: settings.contact,
    instagramUrl: settings.instagramUrl,
    logoImageUrl: settings.logoImageUrl,
    logoImageFile: null,
    studentNameDisplayMode: settings.studentNameDisplayMode,
  });
  const [message, setMessage] = useState('');

  const previewArtwork = useMemo(() => publicArtworks[0], [publicArtworks]);

  const handleChange = async (event) => {
    const { name, value, type, files } = event.target;

    if (type === 'file') {
      const [file] = files ?? [];

      if (!file) {
        return;
      }

      const imageUrl = await fileToDataUrl(file);
      setForm((current) => ({ ...current, logoImageUrl: imageUrl, logoImageFile: file }));
      return;
    }

    setForm((current) => ({ ...current, [name]: value }));
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    await onSave(form);
    setMessage('설정이 저장되었습니다.');
  };

  const previewSettings = {
    ...settings,
    ...form,
  };

  return (
    <form className="grid grid-cols-1 gap-6 xl:grid-cols-[minmax(0,1fr)_340px]" onSubmit={handleSubmit}>
      <div className="admin-card p-5 md:p-6">
        <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
          <div>
            <label className="admin-label" htmlFor="settings-academyName">학원명</label>
            <input id="settings-academyName" name="academyName" className="admin-input" value={form.academyName} onChange={handleChange} required />
          </div>
          <div>
            <label className="admin-label" htmlFor="settings-contact">연락처</label>
            <input id="settings-contact" name="contact" className="admin-input" value={form.contact} onChange={handleChange} />
          </div>
        </div>

        <div className="mt-4">
          <label className="admin-label" htmlFor="settings-introduction">학원 소개 문구</label>
          <textarea id="settings-introduction" name="introduction" className="admin-textarea" value={form.introduction} onChange={handleChange} required />
        </div>

        <div className="mt-4 grid grid-cols-1 gap-4 md:grid-cols-2">
          <div>
            <label className="admin-label" htmlFor="settings-address">주소</label>
            <input id="settings-address" name="address" className="admin-input" value={form.address} onChange={handleChange} />
          </div>
          <div>
            <label className="admin-label" htmlFor="settings-instagramUrl">인스타그램 링크</label>
            <input id="settings-instagramUrl" name="instagramUrl" className="admin-input" value={form.instagramUrl} onChange={handleChange} />
          </div>
        </div>

        <div className="mt-4 grid grid-cols-1 gap-4 md:grid-cols-2">
          <div>
            <label className="admin-label" htmlFor="settings-logoImage">로고 또는 대표 이미지</label>
            <input
              id="settings-logoImage"
              name="logoImage"
              type="file"
              accept="image/*"
              className="admin-input file:mr-3 file:border-0 file:bg-surface-container file:px-3 file:py-2 file:text-sm"
              onChange={handleChange}
            />
          </div>
          <div>
            <label className="admin-label" htmlFor="settings-nameDisplay">학생 이름 공개 방식</label>
            <select
              id="settings-nameDisplay"
              name="studentNameDisplayMode"
              className="admin-input"
              value={form.studentNameDisplayMode}
              onChange={handleChange}
            >
              {STUDENT_NAME_DISPLAY_OPTIONS.map((option) => (
                <option key={option.value} value={option.value}>
                  {option.label}
                </option>
              ))}
            </select>
          </div>
        </div>

        <div className="mt-5">
          <button type="submit" className="admin-button">설정 저장</button>
        </div>
        {message ? <p className="mt-4 text-sm text-primary">{message}</p> : null}
      </div>

      <aside className="space-y-4">
        <div className="admin-card overflow-hidden">
          <div className="aspect-[4/3] bg-surface-container">
            {form.logoImageUrl ? (
              <img src={form.logoImageUrl} alt={form.academyName} className="h-full w-full object-cover" />
            ) : null}
          </div>
        </div>
        <div className="admin-card p-5">
          <p className="text-lg font-semibold tracking-tight text-on-surface">공개 페이지 미리보기</p>
          <div className="mt-4 space-y-3 text-sm leading-7 text-on-surface-variant">
            <p>{previewSettings.academyName}</p>
            <p>{previewSettings.introduction}</p>
            {previewArtwork ? (
              <p>작품 카드 학생 표기: {getPublicStudentMeta(previewArtwork, previewSettings)}</p>
            ) : null}
          </div>
        </div>
      </aside>
    </form>
  );
}

function SettingsPage() {
  const { bundle, publicArtworks, updateSettings } = useAcademy();

  return (
    <div className="space-y-6">
      <AdminPageHeader
        title="설정"
        description="학원 기본 정보와 학생 이름 공개 방식을 관리합니다. 저장하면 공개 페이지의 소개와 하단 정보에 바로 연결됩니다."
      />

      <SettingsForm
        key={bundle.settings.id || `${bundle.settings.academyId}-${bundle.settings.updatedAt || 'default'}`}
        settings={bundle.settings}
        publicArtworks={publicArtworks}
        onSave={updateSettings}
      />
    </div>
  );
}

export default SettingsPage;
