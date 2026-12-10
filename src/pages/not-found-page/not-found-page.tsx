import {Link} from 'react-router-dom';
import {AppRoute} from '../../constants';

function NotFoundPage() {
  return (
    <main className="page__main">
      <h1>404 Not Found</h1>
      <Link to={AppRoute.Main}>Go to the main page</Link>
    </main>
  );
}

export default NotFoundPage;
