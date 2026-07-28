import { Routes, Route } from "react-router-dom";

import MainLayout from "../layouts/MainLayout";

import DashboardPage from "../pages/Dashboard/DashboardPage";
import ProcessPage from "../pages/Processes/ProcessPage";
import SettingsPage from "../pages/Settings/SettingsPage";

export default function AppRouter() {
    return (
        <Routes>
            <Route element={<MainLayout />}>
                <Route
                    path="/"
                    element={<DashboardPage />}
                />

                <Route
                    path="/processes"
                    element={<ProcessPage />}
                />

                <Route
                    path="/settings"
                    element={<SettingsPage />}
                />
            </Route>
        </Routes>
    );
}