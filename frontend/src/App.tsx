import "./App.scss"
import { BrowserRouter, Route, Routes } from "react-router-dom"
import NotFound from "@/pages/NotFound/NotFound"
import Home from "@/pages/Home/Home"
import TopicPage from "@/pages/TopicPage/TopicPage"
import TheoryPage from "@/pages/TheoryPage/TheoryPage"
import PracticePage from "@/pages/PracticePage/PracticePage"
import WelcomePage from "@/pages/WelcomePage/WelcomePage"
import AdminPage from "@/pages/admin/AdminPage/AdminPage"
import AdminTopicCreatePage from "@/pages/admin/AdminTopicCreatePage/AdminTopicCreatePage"
import AdminTopicPage from "@/pages/admin/AdminTopicPage/AdminTopicPage"
import AdminChoiceQuestionsPage from "@/pages/admin/AdminChoiceQuestionsPage/AdminChoiceQuestionsPage"
import AdminInputQuestionsPage from "@/pages/admin/AdminInputQuestionsPage/AdminInputQuestionsPage"
import AdminChoiceQuestionCreatePage from "@/pages/admin/AdminChoiceQuestionCreatePage/AdminChoiceQuestionCreatePage"
import AdminDefaultOptionsCreatePage from "@/pages/admin/AdminDefaultOptionsCreatePage/AdminDefaultOptionsCreatePage"
import AdminTheoryCreatePage from "@/pages/admin/AdminTheoryCreatePage/AdminTheoryCreatePage"
import LoadingSpinner from "@/components/LoadingSpinner/LoadingSpinner"
import LanguageSelection from "@/components/LanguageSelection/LanguageSelection"
import { useState } from "react"
import { useTelegramColors } from "@/hooks/telegram/useTelegramColors"
import { useRegisterUserQuery } from "@/hooks/useRegisterUserQuery"
import { useSyncLanguage } from "@/hooks/useSyncLanguage"
import { getTelegramUserData } from "@/utils/telegram"

function detectTelegramWebApp(): boolean {
  return !!window.Telegram?.WebApp?.initData
}

function App() {
  const [isTelegramWebApp] = useState(detectTelegramWebApp)
  const { initData } = getTelegramUserData()
  const { data: registration, isLoading } = useRegisterUserQuery(initData)

  useTelegramColors()
  useSyncLanguage(registration?.language_code)

  if (!isTelegramWebApp) {
    return <WelcomePage />
  }

  // Wait for the user so the first screen is already in their language
  if (isLoading) {
    return <LoadingSpinner />
  }

  if (registration && registration.language_code === null) {
    return <LanguageSelection />
  }

  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/topics/:slug" element={<TopicPage />} />
        <Route path="/topics/:slug/theory" element={<TheoryPage />} />
        <Route path="/topics/:slug/practice" element={<PracticePage />} />
        <Route path="/admin" element={<AdminPage />} />
        <Route path="/admin/topics/new" element={<AdminTopicCreatePage />} />
        <Route path="/admin/topics/:topicId" element={<AdminTopicPage />} />
        <Route path="/admin/topics/:topicId/default-options/new" element={<AdminDefaultOptionsCreatePage />} />
        <Route path="/admin/topics/:topicId/theory/new" element={<AdminTheoryCreatePage />} />
        <Route path="/admin/topics/:topicId/:purpose/choice" element={<AdminChoiceQuestionsPage />} />
        <Route path="/admin/topics/:topicId/:purpose/choice/new" element={<AdminChoiceQuestionCreatePage />} />
        <Route path="/admin/topics/:topicId/:purpose/input" element={<AdminInputQuestionsPage />} />

        <Route path="*" element={<NotFound />} />
      </Routes>
    </BrowserRouter>
  )
}

export default App
