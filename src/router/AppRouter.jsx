import {
  lazy,
  Suspense,
} from "react";

import {
  BrowserRouter,
  Route,
  Routes,
} from "react-router";

import MainLayout from "@/components/layout/MainLayout";
import PageLoader from "@/components/common/PageLoader";

import HomePage from "@/pages/HomePage";

import useScrollToTop from "@/hooks/useScrollToTop";

const AboutPage =
  lazy(() =>
    import(
      "@/pages/AboutPage"
    )
  );

const ServicesPage =
  lazy(() =>
    import(
      "@/pages/ServicesPage"
    )
  );

const ServiceDetailsPage =
  lazy(() =>
    import(
      "@/pages/ServiceDetailsPage"
    )
  );

const NetworkPage =
  lazy(() =>
    import(
      "@/pages/NetworkPage"
    )
  );

const ContactPage =
  lazy(() =>
    import(
      "@/pages/ContactPage"
    )
  );

const NotFoundPage =
  lazy(() =>
    import(
      "@/pages/NotFoundPage"
    )
  );

const LazyPage = ({
  children,
}) => {
  return (
    <Suspense
      fallback={
        <PageLoader />
      }
    >
      {children}
    </Suspense>
  );
};

const RouteEffects = () => {
  useScrollToTop();

  return null;
};

const AppRouter = () => {
  return (
    <BrowserRouter>
      <RouteEffects />

      <Routes>
        <Route
          element={
            <MainLayout />
          }
        >
          <Route
            index
            element={
              <HomePage />
            }
          />

          <Route
            path="a-propos"
            element={
              <LazyPage>
                <AboutPage />
              </LazyPage>
            }
          />

          <Route
            path="services"
            element={
              <LazyPage>
                <ServicesPage />
              </LazyPage>
            }
          />

          <Route
            path="services/:slug"
            element={
              <LazyPage>
                <ServiceDetailsPage />
              </LazyPage>
            }
          />

          <Route
            path="notre-reseau"
            element={
              <LazyPage>
                <NetworkPage />
              </LazyPage>
            }
          />

          <Route
            path="contact"
            element={
              <LazyPage>
                <ContactPage />
              </LazyPage>
            }
          />

          <Route
            path="*"
            element={
              <LazyPage>
                <NotFoundPage />
              </LazyPage>
            }
          />
        </Route>
      </Routes>
    </BrowserRouter>
  );
};

export default AppRouter;