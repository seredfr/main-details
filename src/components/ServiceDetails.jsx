import { useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import { fetchServiceDetails, retryFetchDetails } from '../store/actions';
import ErrorRetry from './ErrorRetry';

function ServiceDetails() {
  const { id } = useParams();
  const dispatch = useDispatch();
  const { item, loading, error } = useSelector((state) => state.details);

  useEffect(() => {
    dispatch(fetchServiceDetails(Number(id)));
  }, [dispatch, id]);

  if (loading) {
    return (
      <div className="loading-container">
        <div className="spinner"></div>
        <p>Загрузка деталей...</p>
      </div>
    );
  }

  if (error) {
    return (
      <ErrorRetry 
        message={error} 
        onRetry={() => dispatch(retryFetchDetails(Number(id)))} 
      />
    );
  }

  if (!item) return null;

  return (
    <div className="service-details">
      <Link to="/" className="back-link">Назад к списку</Link>
      <h1>{item.name}</h1>
      <p className="price">Цена: {item.price} ₽</p>
      <p className="description">{item.content}</p>
    </div>
  );
}

export default ServiceDetails;