export function createId(prefix) {
  return `${prefix}_${Math.random().toString(36).slice(2, 10)}`;
}

export function cloneData(value) {
  return JSON.parse(JSON.stringify(value));
}

export function sortByCreatedAtDesc(items) {
  return [...items].sort(
    (left, right) => new Date(right.createdAt).getTime() - new Date(left.createdAt).getTime(),
  );
}

export function fileToDataUrl(file) {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => resolve(reader.result);
    reader.onerror = () => reject(reader.error);
    reader.readAsDataURL(file);
  });
}

export function formatDate(value) {
  if (!value) {
    return '';
  }

  return new Intl.DateTimeFormat('ko-KR', {
    year: 'numeric',
    month: 'long',
    day: 'numeric',
  }).format(new Date(value));
}

export function toDateInputValue(value) {
  if (!value) {
    return '';
  }

  return new Date(value).toISOString().slice(0, 10);
}

export function startCaseDate(value) {
  if (!value) {
    return '';
  }

  return new Intl.DateTimeFormat('en-US', {
    month: 'short',
    year: 'numeric',
  })
    .format(new Date(value))
    .toUpperCase();
}

export function buildMaskedName(name) {
  if (!name) {
    return '익명';
  }

  if (name.length === 1) {
    return `${name}○`;
  }

  return `${name[0]}${'○'.repeat(name.length - 1)}`;
}

export function getPublicStudentName(artwork, settings) {
  const mode = settings?.studentNameDisplayMode ?? 'nameAge';
  const sourceName = artwork.displayNameSnapshot?.trim() || artwork.studentNameSnapshot?.trim() || '익명';

  if (mode === 'displayName') {
    return artwork.displayNameSnapshot?.trim() || buildMaskedName(sourceName);
  }

  if (mode === 'masked') {
    return buildMaskedName(sourceName);
  }

  return sourceName;
}

export function getPublicStudentMeta(artwork, settings) {
  const publicName = getPublicStudentName(artwork, settings);

  if (settings?.studentNameDisplayMode === 'nameAge') {
    return `${publicName} · 만 ${artwork.ageSnapshot}세`;
  }

  const parts = [publicName];

  if (artwork.gradeSnapshot) {
    parts.push(artwork.gradeSnapshot);
  }

  if (artwork.classNameSnapshot) {
    parts.push(artwork.classNameSnapshot);
  }

  return parts.join(' · ');
}

export function getCurrentExhibition(exhibitions) {
  const published = exhibitions.filter((item) => item.isPublished);
  const today = new Date().setHours(0, 0, 0, 0);

  const active = published
    .filter((item) => {
      const start = item.startDate ? new Date(item.startDate).getTime() : Number.NEGATIVE_INFINITY;
      const end = item.endDate ? new Date(item.endDate).getTime() : Number.POSITIVE_INFINITY;
      return start <= today && end >= today;
    })
    .sort((left, right) => new Date(right.startDate).getTime() - new Date(left.startDate).getTime());

  if (active.length > 0) {
    return active[0];
  }

  return published.sort((left, right) => new Date(right.startDate).getTime() - new Date(left.startDate).getTime())[0] ?? null;
}

export function getExhibitionDateRange(exhibition) {
  if (!exhibition?.startDate && !exhibition?.endDate) {
    return '상시 전시';
  }

  if (!exhibition?.endDate) {
    return `${formatDate(exhibition.startDate)} 시작`;
  }

  return `${formatDate(exhibition.startDate)} - ${formatDate(exhibition.endDate)}`;
}
