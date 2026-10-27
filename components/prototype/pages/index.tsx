import type { PageId } from "@/components/prototype/flows"
import { ApplicationsPage } from "@/components/prototype/pages/applications"
import {
  CheckoutPage,
  ChoosePlanPage,
  EmployerDashboardPage,
  JobApprovedPage,
  JobLivePage,
  JobSubmittedPage,
  PostJobPage,
} from "@/components/prototype/pages/employer-posting"
import {
  EmployerInboxPage,
  HireConfirmationPage,
  MessageThreadPage,
  WorkerProfilePage,
  WorkerSearchPage,
} from "@/components/prototype/pages/employer-hiring"
import { JobSearchPage } from "@/components/prototype/pages/job-search"
import {
  ApplicationSentPage,
  JobPostPage,
  MyApplicationsPage,
  SavedJobsPage,
} from "@/components/prototype/pages/jobseeker"
import {
  LandingPage,
  LoginPage,
  OnboardingProfilePage,
  SignupPage,
  WelcomePage,
} from "@/components/prototype/pages/public"
import { ForgotPasswordPage, VerifyEmailPage } from "@/components/prototype/pages/account"
import { HiredWorkersPage } from "@/components/prototype/pages/hired-workers"
import { WorkerInboxPage, WorkerThreadPage } from "@/components/prototype/pages/worker-messages"
import { NotFoundPage, OfflinePage, ServerErrorPage } from "@/components/prototype/pages/system"

/** Every prototype page. Each reads what it needs from `useProto()`. */
export const pageComponents: Record<PageId, React.ComponentType> = {
  landing: LandingPage,
  signup: SignupPage,
  login: LoginPage,
  "onboarding-profile": OnboardingProfilePage,
  welcome: WelcomePage,
  "employer-dashboard": EmployerDashboardPage,
  "post-job": PostJobPage,
  "job-submitted": JobSubmittedPage,
  "job-approved": JobApprovedPage,
  "choose-plan": ChoosePlanPage,
  checkout: CheckoutPage,
  "job-live": JobLivePage,
  applications: ApplicationsPage,
  "worker-search": WorkerSearchPage,
  "worker-profile": WorkerProfilePage,
  "employer-inbox": EmployerInboxPage,
  "message-thread": MessageThreadPage,
  "hire-confirmation": HireConfirmationPage,
  "job-search": JobSearchPage,
  "job-post": JobPostPage,
  "application-sent": ApplicationSentPage,
  "my-applications": MyApplicationsPage,
  "saved-jobs": SavedJobsPage,
  "worker-inbox": WorkerInboxPage,
  "worker-thread": WorkerThreadPage,
  "hired-workers": HiredWorkersPage,
  "forgot-password": ForgotPasswordPage,
  "verify-email": VerifyEmailPage,
  "not-found": NotFoundPage,
  "server-error": ServerErrorPage,
  offline: OfflinePage,
}
