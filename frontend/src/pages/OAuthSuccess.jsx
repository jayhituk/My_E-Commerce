import { useEffect } from 'react';
import { useNavigate, useSearchParams } from 'react-router-dom';

const OAuthSuccess = () => {
    const [searchParams] = useSearchParams();
    const navigate = useNavigate();

    useEffect(() => {
        const token = searchParams.get('token');
        if (token) {
            localStorage.setItem('token', token);
            const redirectPath = localStorage.getItem('postLoginRedirect') || '/';
            localStorage.removeItem('postLoginRedirect');
            window.location.href = redirectPath;
        } else {
            navigate('/login');
        }

    }, [searchParams, navigate]);

    return (
        <div className="min-h-screen bg-[#0b0908] text-[#f5f0e6] flex items-center justify-center">
            <p className="text-sm text-[#e8dec8] animate-pulse">
                Signing you in with Google...
            </p>
        </div>
    );
};

export default OAuthSuccess;
