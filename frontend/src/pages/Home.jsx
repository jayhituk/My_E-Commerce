import { useEffect, useMemo, useState } from "react";
import API from "../api/axios";
import HeroSection from "../components/home/HeroSection";
import CollectionSection from "../components/home/CollectionSection";
import EditorialIntro from "../components/home/EditorialIntro";
import HowItWorks from "../components/home/HowItWorks";
import FaqSection from "../components/home/FaqSection";
import CustomOrdersSection from "../components/home/CustomOrdersSection";
import WhatsAppButton from "../components/home/WhatsAppButton";
import Footer from "../components/Footer";
import { useNavigate } from "react-router-dom";

const Home = () => {
  const navigate = useNavigate();
  const [products, setProducts] = useState([]);
  const [categories, setCategories] = useState([]);
  const [selectedCategory, setSelectedCategory] = useState("all");
  const [selectedOccasion, setSelectedOccasion] = useState("all");
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    Promise.all([
      API.get("/products").catch(() => ({ data: [] })),
      API.get("/categories").catch(() => ({ data: [] })),
    ]).then(([prodRes, catRes]) => {
      const prodList = Array.isArray(prodRes.data)
        ? prodRes.data
        : prodRes.data?.products || prodRes.data?.data || [];
      const catList = Array.isArray(catRes.data)
        ? catRes.data
        : catRes.data?.categories || catRes.data?.data || [];

      setProducts(prodList);
      setCategories(catList);
      setLoading(false);
    });
  }, []);

  const occasions = useMemo(() => {
    const set = new Set();
    products.forEach((p) => (p.occasions || []).forEach((o) => set.add(o)));
    return Array.from(set);
  }, [products]);
  const handleDeleteProduct = async (product) => {
    const confirmed = window.confirm(
      `"${product.name}" aur iski saari photos permanently delete karni hain?`,
    );
    if (!confirmed) return;

    try {
      const adminToken = localStorage.getItem("adminToken");
      await API.delete(`/products/${product._id}`, {
        headers: { Authorization: `Bearer ${adminToken}` },
      });

      setProducts((prev) => prev.filter((p) => p._id !== product._id));
    } catch (err) {
      alert(
        err.response?.data?.message || "Product delete karne me error aaya.",
      );
    }
  };

  const filteredProducts = useMemo(() => {
    return products.filter((p) => {
      const catId =
        typeof p.category === "object" ? p.category?._id : p.category;
      const matchCat = selectedCategory === "all" || catId === selectedCategory;
      const matchOcc =
        selectedOccasion === "all" ||
        (p.occasions || []).includes(selectedOccasion);
      return matchCat && matchOcc;
    });
  }, [products, selectedCategory, selectedOccasion]);
  const savedUser = (() => {
    try {
      return JSON.parse(localStorage.getItem("user") || "null");
    } catch {
      return null;
    }
  })();

  const isAdmin = Boolean(localStorage.getItem("adminToken"));

  return (
    <div className="min-h-screen bg-black text-[#f5f0e6]">
      <HeroSection featuredProduct={products[0]} />

      <CollectionSection
        products={products}
        categories={categories}
        occasions={occasions}
        filteredProducts={filteredProducts}
        selectedCategory={selectedCategory}
        setSelectedCategory={setSelectedCategory}
        selectedOccasion={selectedOccasion}
        setSelectedOccasion={setSelectedOccasion}
        loading={loading}
        isAdmin={isAdmin}
        onEdit={(product) => navigate(`/admin/products/edit/${product._id}`)}
        onDelete={handleDeleteProduct}
      />

      <div className="bg-[#efe9dc] text-[#2a2118]">
        <CustomOrdersSection />
        <EditorialIntro />
        <HowItWorks />
        <FaqSection />
      </div>

      <WhatsAppButton phone={import.meta.env.VITE_STORE_PHONE} />
      <Footer />
    </div>
  );
};

export default Home;
//console.log(Object.keys(localStorage), localStorage.getItem('user'), localStorage.getItem('adminToken'));
