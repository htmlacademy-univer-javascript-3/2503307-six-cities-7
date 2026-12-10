import {useEffect, useMemo} from 'react';
import {Link} from 'react-router-dom';
import {useDispatch, useSelector} from 'react-redux';
import PlaceCard from '../../components/place-card/place-card';
import type {Offer} from '../../types/offer';
import type {AppDispatch, RootState} from '../../store';
import Spinner from '../../components/spinner/spinner';
import {AppRoute, getCityUrl} from '../../constants';
import {fetchFavoriteOffers} from '../../store/action';
import {AuthorizationStatus} from '../../store/authorization-status';
import {
  selectAuthorizationStatus,
  selectFavoriteOffers,
  selectFavoritesError,
  selectFavoritesLoading,
} from '../../store/selectors';

function FavoritesPage() {
  const dispatch = useDispatch<AppDispatch>();
  const authorizationStatus = useSelector((state: RootState) => selectAuthorizationStatus(state));
  const favoriteOffers = useSelector((state: RootState) => selectFavoriteOffers(state));
  const isFavoritesLoading = useSelector((state: RootState) => selectFavoritesLoading(state));
  const favoritesError = useSelector((state: RootState) => selectFavoritesError(state));
  const isEmpty = !isFavoritesLoading && !favoritesError && favoriteOffers.length === 0;

  useEffect(() => {
    if (authorizationStatus === AuthorizationStatus.Auth) {
      void dispatch(fetchFavoriteOffers());
    }
  }, [authorizationStatus, dispatch]);

  const favoriteOffersByCity = useMemo(() => favoriteOffers.reduce((cityGroups, offer) => {
    const cityOffers = cityGroups.get(offer.city) ?? [];
    cityOffers.push(offer);
    cityGroups.set(offer.city, cityOffers);
    return cityGroups;
  }, new Map<string, Offer[]>()), [favoriteOffers]);

  return (
    <>
      <main className={`page__main page__main--favorites${isEmpty ? ' page__main--favorites-empty' : ''}`}>
        <div className="page__favorites-container container">
          {isFavoritesLoading && <Spinner />}
          {!isFavoritesLoading && favoritesError && <p role="alert">{favoritesError}</p>}
          {isEmpty && (
            <section className="favorites favorites--empty">
              <h1 className="visually-hidden">Favorites (empty)</h1>
              <div className="favorites__status-wrapper">
                <b className="favorites__status">Nothing yet saved.</b>
                <p className="favorites__status-description">Save properties to narrow down search or plan your future trips.</p>
              </div>
            </section>
          )}
          {!isFavoritesLoading && !favoritesError && favoriteOffers.length > 0 && (
            <section className="favorites">
              <h1 className="favorites__title">Saved listing</h1>
              <ul className="favorites__list">
                {Array.from(favoriteOffersByCity, ([city, cityOffers]) => (
                  <li className="favorites__locations-items" key={city}>
                    <div className="favorites__locations locations locations--current">
                      <div className="locations__item">
                        <Link className="locations__item-link" to={getCityUrl(city)}><span>{city}</span></Link>
                      </div>
                    </div>
                    <div className="favorites__places">
                      {cityOffers.map((offer) => (
                        <PlaceCard
                          offer={offer}
                          cardClassName="favorites__card"
                          imageWrapperClassName="favorites__image-wrapper"
                          infoClassName="favorites__card-info place-card__info"
                          key={offer.id}
                        />
                      ))}
                    </div>
                  </li>
                ))}
              </ul>
            </section>
          )}
        </div>
      </main>
      {!isFavoritesLoading && !favoritesError && (
        <footer className={`footer${favoriteOffers.length > 0 ? ' container' : ''}`}>
          <Link className="footer__logo-link" to={AppRoute.Main}><img className="footer__logo" src="/img/logo.svg" alt="6 cities logo" width="64" height="33" /></Link>
        </footer>
      )}
    </>
  );
}

export default FavoritesPage;
