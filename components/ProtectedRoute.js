import {useEffect} from 'react';
import {useRouter} from 'next/navigation';
import {useAuth} from '../context/AuthContext';

export default function ProtectedRoute({children}) {
  const {user, loading, isAuthenticated} = useAuth();
  const router = useRouter();

  useEffect(() => {
    if (!loading && !isAuthenticated) {
        router.push('/login');
    }
    }, [loading, isAuthenticated, router]);

    if (loading) {
    return (
      <div className="flex h-screen items-center justify-center">
        <div className="h-8 w-8 animate-spin rounded-full border-4 border-blue-500 border-t-transparent"></div>
      </div>
    );
  }
  if (!isAuthenticated) {
    return null;
  }

  if (allowedRoles && !allowedRoles.includes(user?.role)) {
    return (
      <div className="flex min-h-[60vh] flex-col items-center justify-center text-center">
        <h1 className="text-4xl font-extrabold text-red-600">403 - Access Denied</h1>
        <p className="mt-2 text-slate-600">Bu səhifəni görmək üçün admin səlahiyyətiniz yoxdur.</p>
      </div>
    );
  }
    return children;    
}
