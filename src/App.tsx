import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import Home from "./pages/Home";
import About from "./pages/About";
import Works from "./pages/Works";
import Team from "./pages/Team";
import Contact from "./pages/Contact";
import Instagram from "./pages/Instagram";
import NotFound from "./pages/NotFound";
import HousesPage from "./pages/works/Houses";
import OfficesPage from "./pages/works/Offices";
import ApartmentsPage from "./pages/works/Apartments";
import MasterPlansPage from "./pages/works/MasterPlans";
import HouseDetail from "./pages/works/HouseDetail";
import OfficeDetail from "./pages/works/OfficeDetail";
import ApartmentDetail from "./pages/works/ApartmentDetail";
import MasterPlanDetail from "./pages/works/MasterPlanDetail";

const queryClient = new QueryClient();

const App = () => (
  <QueryClientProvider client={queryClient}>
    <TooltipProvider>
      <Toaster />
      <Sonner />
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/about" element={<About />} />
          <Route path="/works" element={<Works />} />
          <Route path="/works/houses" element={<HousesPage />} />
          <Route path="/works/houses/:id" element={<HouseDetail />} />
          <Route path="/works/offices" element={<OfficesPage />} />
          <Route path="/works/offices/:id" element={<OfficeDetail />} />
          <Route path="/works/apartments" element={<ApartmentsPage />} />
          <Route path="/works/apartments/:id" element={<ApartmentDetail />} />
          <Route path="/works/masterplans" element={<MasterPlansPage />} />
          <Route path="/works/masterplans/:id" element={<MasterPlanDetail />} />
          <Route path="/works/:category/:id" element={<HouseDetail />} />
          <Route path="/works/project/:id" element={<HouseDetail />} />
          <Route path="/team" element={<Team />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="/instagram" element={<Instagram />} />
          {/* ADD ALL CUSTOM ROUTES ABOVE THE CATCH-ALL "*" ROUTE */}
          <Route path="*" element={<NotFound />} />
        </Routes>
      </BrowserRouter>
    </TooltipProvider>
  </QueryClientProvider>
);

export default App;
