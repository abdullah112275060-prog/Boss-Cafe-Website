import { Switch, Route, Router as WouterRouter, Redirect } from "wouter";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";
import { ThemeProvider } from "@/context/ThemeContext";
import { CartProvider } from "@/context/CartContext";
import { AdminProvider } from "@/context/AdminContext";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import AIChatbot from "@/components/AIChatbot";
import Home from "@/pages/Home";
import Menu from "@/pages/Menu";
import About from "@/pages/About";
import Contact from "@/pages/Contact";
import Order from "@/pages/Order";
import NotFound from "@/pages/not-found";
import AdminLogin from "@/pages/admin/AdminLogin";
import AdminLayout from "@/pages/admin/AdminLayout";
import AdminDashboard from "@/pages/admin/AdminDashboard";
import MenuManager from "@/pages/admin/MenuManager";
import ThemeSettings from "@/pages/admin/ThemeSettings";
import RestaurantInfo from "@/pages/admin/RestaurantInfo";
import OrdersPage from "@/pages/admin/OrdersPage";
import MessagesPage from "@/pages/admin/MessagesPage";
import ChangePassword from "@/pages/admin/ChangePassword";

const queryClient = new QueryClient();

function PublicLayout() {
  return (
    <div className="flex flex-col min-h-screen">
      <Navbar />
      <main className="flex-1">
        <Switch>
          <Route path="/" component={Home} />
          <Route path="/menu" component={Menu} />
          <Route path="/about" component={About} />
          <Route path="/contact" component={Contact} />
          <Route path="/order" component={Order} />
          <Route component={NotFound} />
        </Switch>
      </main>
      <Footer />
      <AIChatbot />
    </div>
  );
}

function AdminSection() {
  return (
    <Switch>
      <Route path="/admin/login" component={AdminLogin} />
      <Route path="/admin/dashboard"><AdminLayout><AdminDashboard /></AdminLayout></Route>
      <Route path="/admin/menu"><AdminLayout><MenuManager /></AdminLayout></Route>
      <Route path="/admin/themes"><AdminLayout><ThemeSettings /></AdminLayout></Route>
      <Route path="/admin/info"><AdminLayout><RestaurantInfo /></AdminLayout></Route>
      <Route path="/admin/orders"><AdminLayout><OrdersPage /></AdminLayout></Route>
      <Route path="/admin/messages"><AdminLayout><MessagesPage /></AdminLayout></Route>
      <Route path="/admin/security"><AdminLayout><ChangePassword /></AdminLayout></Route>
      <Route path="/admin"><Redirect to="/admin/login" /></Route>
    </Switch>
  );
}

function Router() {
  return (
    <Switch>
      <Route path="/admin/:rest*" component={AdminSection} />
      <Route path="/admin" component={AdminSection} />
      <Route component={PublicLayout} />
    </Switch>
  );
}

export default function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <ThemeProvider>
        <AdminProvider>
          <CartProvider>
            <TooltipProvider>
              <WouterRouter base={import.meta.env.BASE_URL.replace(/\/$/, "")}>
                <Router />
              </WouterRouter>
              <Toaster />
            </TooltipProvider>
          </CartProvider>
        </AdminProvider>
      </ThemeProvider>
    </QueryClientProvider>
  );
}
