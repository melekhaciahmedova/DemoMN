import { useLocation, useNavigate } from 'react-router';

export const useChatZoom = () => {
    const navigate = useNavigate();
    const location = useLocation();

    const handleZoomClick = () => {
        const prev = sessionStorage.getItem('prevPath');
        if (prev && location.pathname === '/chat') {
            navigate(prev);
            sessionStorage.setItem('miniChatVisible', 'true');
        } else {
            sessionStorage.setItem('prevPath', location.pathname);
            navigate('/chat');
        }
    };
    return {
        handleZoomClick,
    };
};
