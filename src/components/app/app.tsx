import {BrowserRouter, Navigate, Route, Routes, useLocation} from 'react-router-dom';
import {useSelector} from 'react-redux';
import FavoritesPage from '../../pages/favorites-page/favorites-page';
import LoginPage from '../../pages/login-page/login-page';
import MainPage from '../../pages/main-page/main-page';
import NotFoundPage from '../../pages/not-found-page/not-found-page';
import OfferPage from '../../pages/offer-page/offer-page';
import Header from '../header/header';
import PrivateRoute from '../private-route/private-route';
import type {RootState} from '../../store';
import {
  selectAuthorizationStatus,
  selectFavoriteOffers,
  selectFavoritesError,
  selectFavoritesLoading,
} from '../../store/selectors';
import {AuthorizationStatus} from '../../store/authorization-status';
import {AppRoute} from '../../constants';

function getPageClassName(pathname: string, isFavoritesEmpty: boolean): string {
  if (pathname === AppRoute.Main) {
    return 'page page--gray page--main';
  }

  if (pathname === AppRoute.Login) {
    return 'page page--gray page--login';
  }

  if (pathname === AppRoute.Favorites && isFavoritesEmpty) {
    return 'page page--favorites-empty';
  }

  return 'page';
}

function AppRoutes() {
  const {pathname} = useLocation();
  const authorizationStatus = useSelector((state: RootState) => selectAuthorizationStatus(state));
  const favoriteOffers = useSelector((state: RootState) => selectFavoriteOffers(state));
  const isFavoritesLoading = useSelector((state: RootState) => selectFavoritesLoading(state));
  const favoritesError = useSelector((state: RootState) => selectFavoritesError(state));
  const isFavoritesEmpty = authorizationStatus === AuthorizationStatus.Auth
    && !isFavoritesLoading
    && !favoritesError
    && favoriteOffers.length === 0;
  const pageClassName = getPageClassName(pathname, isFavoritesEmpty);

  return (
    <div className={pageClassName}>
      <Header />
      <Routes>
        <Route path={AppRoute.Main} element={<MainPage />} />
        <Route path={AppRoute.Login} element={<LoginPage />} />
        <Route path={AppRoute.Favorites} element={<PrivateRoute><FavoritesPage /></PrivateRoute>} />
        <Route path={`${AppRoute.Offer}/:id`} element={<OfferPage />} />
        <Route path={AppRoute.NotFound} element={<NotFoundPage />} />
        <Route path={AppRoute.Unknown} element={<Navigate to={AppRoute.NotFound} replace />} />
      </Routes>
    </div>
  );
}

function App() {
  return (
    <BrowserRouter>
      <AppRoutes />
    </BrowserRouter>
  );
}

export {AppRoutes};
export default App;
