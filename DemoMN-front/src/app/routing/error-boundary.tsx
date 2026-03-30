import { useRouteError } from 'react-router';

const ErrorBoundary = () => {
    const error = useRouteError();
    return <div>Problem baş verdi</div>;
};

export default ErrorBoundary;
