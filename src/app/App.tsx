import { Route, Routes } from 'react-router-dom';

import DashboardPage from 'src/pages/DashboardPage/DashboardPage';
import { PageRoutes } from 'src/shared/constants';
import WrappedSvgSprite from 'src/shared/hocks/WrappedSvgSprite/WrappedSvgSprite';
import RootPage from 'src/pages/RootPage/RootPage';
import { lazy, Suspense } from 'react';
import dayjs from 'dayjs';

const TransactionsPage = lazy(() => import('src/pages/TransactionsPage/TransactionsPage'));
const CategoriesPage = lazy(() => import('src/pages/CategoriesPage/CategoriesPage'));
const PlanningPage = lazy(() => import('src/pages/PlanningPage/PlanningPage'));
const AccountsPage = lazy(() => import('src/pages/AccountsPage/AccountsPage'));

dayjs.locale('ru');

function App() {
  return (
    <>
      <Routes>
        <Route path={PageRoutes.Index} element={<RootPage />}>
          <Route index element={<DashboardPage />} />
          <Route
            element={
              <Suspense fallback={<>...</>}>
                <TransactionsPage />
              </Suspense>
            }
            path={PageRoutes.Transactions}
          />
          <Route
            element={
              <Suspense fallback={<>...</>}>
                <CategoriesPage />
              </Suspense>
            }
            path={PageRoutes.Categories}
          />
          <Route
            element={
              <Suspense fallback={<>...</>}>
                <AccountsPage />
              </Suspense>
            }
            path={PageRoutes.Accounts}
          />
          <Route
            path={PageRoutes.Planning}
            element={
              <Suspense fallback={<>...</>}>
                <PlanningPage />
              </Suspense>
            }
          />
        </Route>
      </Routes>
      <WrappedSvgSprite />
    </>
  );
}

export default App;
