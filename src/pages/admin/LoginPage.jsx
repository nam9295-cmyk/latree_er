import { useState } from 'react';
import { Navigate, useLocation, useNavigate } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';

function LoginPage() {
  const navigate = useNavigate();
  const location = useLocation();
  const { isAuthenticated, login } = useAuth();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');

  if (isAuthenticated) {
    return <Navigate to="/admin" replace />;
  }

  const handleSubmit = (event) => {
    event.preventDefault();
    setError('');

    login({ email, password })
      .then(() => {
        const nextPath = location.state?.from?.pathname || '/admin';
        navigate(nextPath, { replace: true });
      })
      .catch((loginError) => {
        setError(loginError.message);
      });
  };

  return (
    <div className="flex min-h-screen items-center justify-center bg-[#f4f1eb] px-4 py-10">
      <div className="w-full max-w-[420px] border border-outline-variant bg-background p-6 md:p-8">
        <p className="text-lg font-semibold tracking-tight text-on-surface">Latree:er 관리자 로그인</p>
        <p className="mt-3 text-sm leading-7 text-on-surface-variant">
          Appwrite 이메일/비밀번호 세션 로그인으로 관리자 접근을 보호합니다.
        </p>

        <form className="mt-8 space-y-4" onSubmit={handleSubmit}>
          <div>
            <label className="admin-label" htmlFor="login-email">이메일</label>
            <input
              id="login-email"
              className="admin-input"
              value={email}
              onChange={(event) => setEmail(event.target.value)}
              placeholder="teacher@latreeer.kr"
              required
            />
          </div>
          <div>
            <label className="admin-label" htmlFor="login-password">비밀번호</label>
            <input
              id="login-password"
              type="password"
              className="admin-input"
              value={password}
              onChange={(event) => setPassword(event.target.value)}
              placeholder="비밀번호 입력"
              required
            />
          </div>

          {error ? <p className="text-sm text-red-600">{error}</p> : null}

          <button type="submit" className="admin-button w-full">로그인</button>
        </form>
      </div>
    </div>
  );
}

export default LoginPage;
