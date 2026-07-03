import { Navigate, Route, Routes } from "react-router-dom";

import MainLayout from "../layouts/MainLayout";

import DashboardPage from "../features/dashboard/DashboardPage";
import GoalsPage from "../features/goals/GoalsPage";
import StudyPage from "../features/study/StudyPage";
import PlannerPage from "../features/planner/PlannerPage";
import QuestsPage from "../features/quests/QuestsPage";
import XPPage from "../features/xp/XPPage";
import HabitsPage from "../features/habits/HabitsPage";
import JournalPage from "../features/journal/JournalPage";
import RewardsPage from "../features/rewards/RewardsPage";
import AnalyticsPage from "../features/analytics/AnalyticsPage";
import SettingsPage from "../features/settings/SettingsPage";

const AppRoutes = () => {
  return (
    <Routes>
      <Route element={<MainLayout />}>
        <Route path="/" element={<DashboardPage />} />
        <Route path="/goals" element={<GoalsPage />} />
        <Route path="/study" element={<StudyPage />} />
        <Route path="/planner" element={<PlannerPage />} />
        <Route path="/quests" element={<QuestsPage />} />
        <Route path="/xp" element={<XPPage />} />
        <Route path="/habits" element={<HabitsPage />} />
        <Route path="/journal" element={<JournalPage />} />
        <Route path="/rewards" element={<RewardsPage />} />
        <Route path="/analytics" element={<AnalyticsPage />} />
        <Route path="/settings" element={<SettingsPage />} />
      </Route>

      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  );
};

export default AppRoutes;
