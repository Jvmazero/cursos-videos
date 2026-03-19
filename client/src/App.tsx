import { Toaster } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import NotFound from "@/pages/NotFound";
import Home from "@/pages/Home";
import CoursePage from "@/pages/CoursePage";
import LessonPage from "@/pages/LessonPage";
import LoginPage from "@/pages/LoginPage";
import RegisterPage from "@/pages/RegisterPage";
import CheckoutPage from "@/pages/CheckoutPage";
import ReviewsPage from "@/pages/ReviewsPage";
import { Route, Switch } from "wouter";
import ErrorBoundary from "./components/ErrorBoundary";
import { ThemeProvider } from "./contexts/ThemeContext";


function Router() {
  return (
    <Switch>
      <Route path={"/"} component={Home} />      <Route path={"/login"} component={LoginPage} />
      <Route path={"/register"} component={RegisterPage} />
      <Route path={"/course/:courseId"} component={CoursePage} />
      <Route path={"/course/:courseId/lesson/:lessonId"} component={LessonPage} />
      <Route path={"/course/:courseId/checkout"} component={CheckoutPage} />
      <Route path={"/course/:courseId/reviews"} component={ReviewsPage} />
      <Route path={"/404"} component={NotFound} />
      {/* Final fallback route */}
      <Route component={NotFound} />
    </Switch>
  );
}

/**
 * Design System: Dark Elegant with Gold Accents
 * - Primary Color: #D4A574 (Gold)
 * - Background: #0F0F0F (Deep Black)
 * - Foreground: #F5F5F5 (Off White)
 * - Card: #1A1A1A (Dark Gray)
 * - Typography: Playfair Display (titles), Lato (body)
 */
function App() {
  return (
    <ErrorBoundary>
      <ThemeProvider
        defaultTheme="dark"
      >
        <TooltipProvider>
          <Toaster />
          <Router />
        </TooltipProvider>
      </ThemeProvider>
    </ErrorBoundary>
  );
}

export default App;
