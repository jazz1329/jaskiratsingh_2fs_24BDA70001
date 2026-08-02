import React from "react";
import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import DashboardLayout from "./layouts/DashboardLayout";

const DashboardPage = React.lazy(() => import("./pages/DashboardPage"));
const PostsPage = React.lazy(() => import("./pages/PostsPage"));
const AddPostPage = React.lazy(() => import("./pages/AddPostPage"));
const AnalyticsPage = React.lazy(() => import("./pages/AnalyticsPage"));
const OtherPages = React.lazy(() => import("./pages/OtherPages"));

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route element={<DashboardLayout />}>
          <Route path="/" element={<DashboardPage />} />
          <Route path="/posts" element={<PostsPage />} />
          <Route path="/add-post" element={<AddPostPage />} />
          <Route path="/categories" element={<OtherPages page="categories" />} />
          <Route path="/analytics" element={<AnalyticsPage />} />
          <Route path="/users" element={<OtherPages page="users" />} />
          <Route path="/favorites" element={<OtherPages page="favorites" />} />
          <Route path="/reports" element={<OtherPages page="reports" />} />
          <Route path="/notifications" element={<OtherPages page="notifications" />} />
          <Route path="/settings" element={<OtherPages page="settings" />} />
          <Route path="*" element={<Navigate to="/" replace />} />
        </Route>
      </Routes>
    </BrowserRouter>
  );
}

export default App;