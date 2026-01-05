import { Suspense, lazy } from "react";
import { BrowserRouter, Route, Routes } from "react-router-dom";
import { QueryClientProvider } from "@tanstack/react-query";
import { queryClient } from "./api/queryClient"
import { Loader } from "./components/ui/Loader/Loader";
import { UserProvider } from "./contexts/UserContext";
import { Layout } from "./components/Layout/Layout";

const LazyAccountPage = lazy(() => import("./pages/AccountPage/AccountPage"))
const LazyFavoritesMovie = lazy(() => import("./components/FavoritesMovie/FavoritesMovie"))
const LazyAccountSetting = lazy(() => import("./components/AccountSetting/AccountSetting"))
const LazyHomePage = lazy(() => import("./pages/HomePage/HomePage"))
const LazyGenresPage = lazy(() => import("./pages/GenresPage/GenresPage"))
const LazyGenreMoviesPage = lazy(() => import("./pages/GenreMoviesPage/GenreMoviesPage"))
const LazyMoviePage = lazy(() => import("./pages/MoviePage/MoviePage"))

export const App = () => {
  return (

    <QueryClientProvider client={queryClient}>
      <UserProvider>
        <BrowserRouter>
          <Suspense fallback={<Loader />}>
            <Layout>
              <Routes>
                <Route path="/" element={<LazyHomePage />} />
                <Route path="profile" element={<LazyAccountPage />}>
                  <Route index element={<LazyFavoritesMovie />} />
                  <Route path="settings" element={<LazyAccountSetting />} />
                </Route>
                <Route path="genres" element={<LazyGenresPage />} />
                <Route path="movies" element={<LazyGenreMoviesPage />} />
                <Route path="movie/:id" element={<LazyMoviePage />} />
              </Routes>
            </Layout>
          </Suspense>
        </BrowserRouter>
      </UserProvider>
    </QueryClientProvider>
  )
}