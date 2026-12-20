import { Routes, Route } from 'react-router-dom'
import { AppProvider } from '@/contexts/AppProvider'
import { LegalProvider } from '@/components/Legal'
import { CookieBanner } from '@/components/CookieBanner'
import { MetrikaTracker } from '@/components/MetrikaTracker'
import { ScrollToTop } from '@/components/ScrollToTop'
import App from './App.tsx'
import { BlogIndex } from './pages/BlogIndex.tsx'
import { BlogPost } from './pages/BlogPost.tsx'
import { ProjectPage } from './pages/ProjectPage.tsx'
import { ServicePage } from './pages/ServicePage.tsx'
import { ContactsPage } from './pages/Contacts.tsx'
import { NotFound } from './pages/NotFound.tsx'

export function Site() {
  return (
    <AppProvider>
      <LegalProvider>
        <ScrollToTop />
        <MetrikaTracker />
        <Routes>
          <Route path="/" element={<App />} />
          <Route path="/blog" element={<BlogIndex />} />
          <Route path="/blog/:slug" element={<BlogPost />} />
          <Route path="/projects/:slug" element={<ProjectPage />} />
          <Route path="/services/:slug" element={<ServicePage />} />
          <Route path="/contacts" element={<ContactsPage />} />
          <Route path="*" element={<NotFound />} />
        </Routes>
        <CookieBanner />
      </LegalProvider>
    </AppProvider>
  )
}
