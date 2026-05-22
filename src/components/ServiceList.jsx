import { useEffect, useRef } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { Link } from 'react-router-dom';
import { fetchServices, retryFetchServices } from '../store/actions';
import ErrorRetry from './ErrorRetry';

function ServiceList() {
  const dispatch = useDispatch();
  const { items, loading, error } = useSelector((state) => state.services);
  const hasFetched = useRef(false);

  useEffect(() => {
    if (!hasFetched.current) {
      hasFetched.current = true;
      dispatch(fetchServices());
    }
  }, [dispatch]);

  if (loading) {
    return (
      <div className="loading-container">
        <div className="spinner"></div>
        <p>Загрузка услуг...</p>
      </div>
    );
  }

  if (error) {
    return (
      <ErrorRetry 
        message={error} 
        onRetry={() => {
            dispatch(retryFetchServices());
        }} 
      />
    );
  }

  if (items.length === 0 && !loading) {
    return <div className="loading-container">Обновите страницу</div>;
  }

  return (
    <div className="services-list">
      <h1>Услуги</h1>
      <ul>
        {items.map((service) => (
          <li key={service.id}>
            <Link to={`/${service.id}/details`}>
              {service.name} - {service.price}
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default ServiceList;