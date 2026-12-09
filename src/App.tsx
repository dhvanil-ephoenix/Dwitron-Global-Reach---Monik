import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import { HelmetProvider } from "react-helmet-async";
import ScrollToTop from "./components/ScrollToTop";
import Header from "./components/Header";
import Footer from "./components/Footer";
import WhatsAppButton from "./components/WhatsAppButton";
import Index from "./pages/Index";
import About from "./pages/About";
import Products from "./pages/Products";
import PPRope from "./pages/products/PPRope";
import HDPERope from "./pages/products/HDPERope";
import GreenNet from "./pages/products/GreenNet";

import Quality from "./pages/Quality";
import Applications from "./pages/Applications";
import Gallery from "./pages/Gallery";
import Infrastructure from "./pages/Infrastructure";
import ExportPage from "./pages/Export";
import Blog from "./pages/Blog";
import BlogPost from "./pages/BlogPost";
import Contact from "./pages/Contact";
import NotFound from "./pages/NotFound";

const queryClient = new QueryClient();

const App = () => (
  <HelmetProvider>
    <QueryClientProvider client={queryClient}>
      <TooltipProvider>
        <Toaster />
        <Sonner />
        <BrowserRouter>
          <ScrollToTop />
          <Header />
          <main>
            <Routes>
              <Route path="/" element={<Index />} />
              <Route path="/about" element={<About />} />
              <Route path="/products" element={<Products />} />
              <Route path="/products/pp-rope" element={<PPRope />} />
              <Route path="/products/hdpe-rope" element={<HDPERope />} />
              <Route path="/products/green-net" element={<GreenNet />} />
              <Route path="/products/green-shade-net" element={<Navigate to="/products/green-net" replace />} />
              <Route path="/products/tarpaulin" element={<Navigate to="/products" replace />} />
              <Route path="/products/hdpe-tarpaulin" element={<Navigate to="/products" replace />} />

              {/* Discontinued product routes → redirect to products */}
              <Route path="/products/hdpe-pipe" element={<Navigate to="/products" replace />} />
              <Route path="/products/mulching-film" element={<Navigate to="/products" replace />} />
              <Route path="/products/crop-cover" element={<Navigate to="/products" replace />} />
              <Route path="/products/non-woven-fabric" element={<Navigate to="/products" replace />} />
              <Route path="/products/oils-lubricants" element={<Navigate to="/products" replace />} />

              <Route path="/applications" element={<Applications />} />
              <Route path="/gallery" element={<Gallery />} />
              <Route path="/infrastructure" element={<Infrastructure />} />
              <Route path="/export" element={<ExportPage />} />
              <Route path="/quality" element={<Quality />} />
              <Route path="/blog" element={<Blog />} />
              <Route path="/blog/:slug" element={<BlogPost />} />
              <Route path="/contact" element={<Contact />} />
              <Route path="*" element={<NotFound />} />
            </Routes>
          </main>
          <Footer />
          <WhatsAppButton />
        </BrowserRouter>
      </TooltipProvider>
    </QueryClientProvider>
  </HelmetProvider>
);

export default App;
