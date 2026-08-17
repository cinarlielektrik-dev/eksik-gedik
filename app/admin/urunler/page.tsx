"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { products as initialProducts, Product } from "@/lib/products";

type AdminProduct = Product & {
  stock: number;
};

export default function AdminProductsPage() {
  const [productList, setProductList] = useState<AdminProduct[]>(
    []
  );

  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("Tümü");

  const [showAddForm, setShowAddForm] = useState(false);

  const [editingId, setEditingId] = useState<number | null>(
    null
  );

  const [form, setForm] = useState({
    name: "",
    description: "",
    price: "",
    oldPrice: "",
    emoji: "📦",
    category: "Temel Gıda",
    stock: "10",
  });

  useEffect(() => {
    const saved = localStorage.getItem(
      "eksikgedik_products"
    );

    if (saved) {
      try {
        setProductList(JSON.parse(saved));
        return;
      } catch {
        localStorage.removeItem(
          "eksikgedik_products"
        );
      }
    }

    const preparedProducts: AdminProduct[] =
      initialProducts.map((product) => ({
        ...product,
        stock: 10,
      }));

    setProductList(preparedProducts);
  }, []);

  const saveProducts = (list: AdminProduct[]) => {
    setProductList(list);

    localStorage.setItem(
      "eksikgedik_products",
      JSON.stringify(list)
    );
  };

  const categories = [
    "Tümü",
    ...Array.from(
      new Set(productList.map((product) => product.category))
    ),
  ];

  const filteredProducts = productList.filter((product) => {
    const matchesSearch =
      product.name
        .toLowerCase()
        .includes(search.toLowerCase()) ||
      product.description
        .toLowerCase()
        .includes(search.toLowerCase());

    const matchesCategory =
      category === "Tümü" ||
      product.category === category;

    return matchesSearch && matchesCategory;
  });

  const resetForm = () => {
    setForm({
      name: "",
      description: "",
      price: "",
      oldPrice: "",
      emoji: "📦",
      category: "Temel Gıda",
      stock: "10",
    });

    setEditingId(null);
  };

  const handleAddProduct = () => {
    if (!form.name.trim()) {
      alert("Ürün adı girin.");
      return;
    }

    if (!form.price) {
      alert("Ürün fiyatını girin.");
      return;
    }

    const newId =
      productList.length > 0
        ? Math.max(
            ...productList.map((product) => product.id)
          ) + 1
        : 1;

    const newProduct: AdminProduct = {
      id: newId,
      name: form.name.trim(),
      description:
        form.description.trim() ||
        "Kaliteli ürün",
      price: Number(form.price),
      oldPrice: form.oldPrice
        ? Number(form.oldPrice)
        : undefined,
      emoji: form.emoji || "📦",
      category: form.category,
      stock: Number(form.stock) || 0,
    };

    saveProducts([...productList, newProduct]);

    resetForm();
    setShowAddForm(false);
  };

  const handleEditProduct = (
    product: AdminProduct
  ) => {
    setEditingId(product.id);

    setForm({
      name: product.name,
      description: product.description,
      price: String(product.price),
      oldPrice: product.oldPrice
        ? String(product.oldPrice)
        : "",
      emoji: product.emoji,
      category: product.category,
      stock: String(product.stock),
    });

    setShowAddForm(true);

    window.scrollTo({
      top: 0,
      behavior: "smooth",
    });
  };

  const handleUpdateProduct = () => {
    if (editingId === null) {
      return;
    }

    if (!form.name.trim()) {
      alert("Ürün adı girin.");
      return;
    }

    if (!form.price) {
      alert("Ürün fiyatını girin.");
      return;
    }

    const updated = productList.map((product) => {
      if (product.id !== editingId) {
        return product;
      }

      return {
        ...product,
        name: form.name.trim(),
        description:
          form.description.trim() ||
          "Kaliteli ürün",
        price: Number(form.price),
        oldPrice: form.oldPrice
          ? Number(form.oldPrice)
          : undefined,
        emoji: form.emoji || "📦",
        category: form.category,
        stock: Number(form.stock) || 0,
      };
    });

    saveProducts(updated);

    resetForm();
    setShowAddForm(false);
  };

  const handleDeleteProduct = (id: number) => {
    const product = productList.find(
      (item) => item.id === id
    );

    if (!product) {
      return;
    }

    const confirmed = window.confirm(
      `"${product.name}" ürününü silmek istediğinize emin misiniz?`
    );

    if (!confirmed) {
      return;
    }

    const updated = productList.filter(
      (item) => item.id !== id
    );

    saveProducts(updated);
  };

  return (
    <main className="min-h-screen bg-gray-100 text-gray-900">
      {/* HEADER */}
      <header className="border-b bg-gray-950 text-white">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-5">
          <div>
            <Link href="/admin">
              <h1 className="text-2xl font-black">
                EKSİK GEDİK
              </h1>
            </Link>

            <p className="mt-1 text-xs text-gray-400">
              Yönetim Paneli
            </p>
          </div>

          <div className="flex gap-2">
            <Link
              href="/admin"
              className="rounded-xl border border-gray-700 px-4 py-3 text-sm font-bold hover:bg-gray-800"
            >
              ← Dashboard
            </Link>

            <Link
              href="/"
              className="rounded-xl bg-purple-700 px-4 py-3 text-sm font-bold hover:bg-purple-800"
            >
              Siteye Git
            </Link>
          </div>
        </div>
      </header>

      {/* CONTENT */}
      <section className="mx-auto max-w-7xl px-4 py-8">
        {/* TITLE */}
        <div className="flex flex-col justify-between gap-4 md:flex-row md:items-center">
          <div>
            <p className="text-sm font-bold text-purple-700">
              ÜRÜN YÖNETİMİ
            </p>

            <h2 className="mt-1 text-3xl font-black">
              Ürünler
            </h2>

            <p className="mt-2 text-gray-500">
              Mağazanızdaki ürünleri buradan yönetin.
            </p>
          </div>

          <button
            type="button"
            onClick={() => {
              resetForm();
              setShowAddForm(!showAddForm);
            }}
            className="rounded-xl bg-purple-700 px-6 py-4 font-black text-white hover:bg-purple-800"
          >
            {showAddForm
              ? "✕ Formu Kapat"
              : "+ Yeni Ürün"}
          </button>
        </div>

        {/* ADD / EDIT FORM */}
        {showAddForm && (
          <div className="mt-8 rounded-3xl bg-white p-6 shadow-sm">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-bold text-purple-700">
                  {editingId
                    ? "ÜRÜN DÜZENLE"
                    : "YENİ ÜRÜN"}
                </p>

                <h3 className="mt-1 text-2xl font-black">
                  {editingId
                    ? "Ürünü Düzenle"
                    : "Yeni Ürün Ekle"}
                </h3>
              </div>

              <div className="text-4xl">
                {form.emoji}
              </div>
            </div>

            <div className="mt-6 grid gap-5 md:grid-cols-2">
              {/* NAME */}
              <div>
                <label className="mb-2 block text-sm font-bold">
                  Ürün Adı
                </label>

                <input
                  value={form.name}
                  onChange={(e) =>
                    setForm({
                      ...form,
                      name: e.target.value,
                    })
                  }
                  placeholder="Örn: Çay 500 g"
                  className="w-full rounded-xl border border-gray-200 px-4 py-3 outline-none focus:border-purple-700"
                />
              </div>

              {/* CATEGORY */}
              <div>
                <label className="mb-2 block text-sm font-bold">
                  Kategori
                </label>

                <input
                  value={form.category}
                  onChange={(e) =>
                    setForm({
                      ...form,
                      category: e.target.value,
                    })
                  }
                  placeholder="Örn: İçecek"
                  className="w-full rounded-xl border border-gray-200 px-4 py-3 outline-none focus:border-purple-700"
                />
              </div>

              {/* DESCRIPTION */}
              <div className="md:col-span-2">
                <label className="mb-2 block text-sm font-bold">
                  Açıklama
                </label>

                <textarea
                  value={form.description}
                  onChange={(e) =>
                    setForm({
                      ...form,
                      description: e.target.value,
                    })
                  }
                  placeholder="Ürün açıklaması"
                  rows={3}
                  className="w-full resize-none rounded-xl border border-gray-200 px-4 py-3 outline-none focus:border-purple-700"
                />
              </div>

              {/* PRICE */}
              <div>
                <label className="mb-2 block text-sm font-bold">
                  Satış Fiyatı
                </label>

                <input
                  type="number"
                  step="0.01"
                  value={form.price}
                  onChange={(e) =>
                    setForm({
                      ...form,
                      price: e.target.value,
                    })
                  }
                  placeholder="49.90"
                  className="w-full rounded-xl border border-gray-200 px-4 py-3 outline-none focus:border-purple-700"
                />
              </div>

              {/* OLD PRICE */}
              <div>
                <label className="mb-2 block text-sm font-bold">
                  Eski Fiyat
                </label>

                <input
                  type="number"
                  step="0.01"
                  value={form.oldPrice}
                  onChange={(e) =>
                    setForm({
                      ...form,
                      oldPrice: e.target.value,
                    })
                  }
                  placeholder="59.90"
                  className="w-full rounded-xl border border-gray-200 px-4 py-3 outline-none focus:border-purple-700"
                />
              </div>

              {/* EMOJI */}
              <div>
                <label className="mb-2 block text-sm font-bold">
                  Ürün İkonu
                </label>

                <input
                  value={form.emoji}
                  onChange={(e) =>
                    setForm({
                      ...form,
                      emoji: e.target.value,
                    })
                  }
                  placeholder="🥛"
                  className="w-full rounded-xl border border-gray-200 px-4 py-3 text-2xl outline-none focus:border-purple-700"
                />
              </div>

              {/* STOCK */}
              <div>
                <label className="mb-2 block text-sm font-bold">
                  Stok
                </label>

                <input
                  type="number"
                  min="0"
                  value={form.stock}
                  onChange={(e) =>
                    setForm({
                      ...form,
                      stock: e.target.value,
                    })
                  }
                  placeholder="10"
                  className="w-full rounded-xl border border-gray-200 px-4 py-3 outline-none focus:border-purple-700"
                />
              </div>
            </div>

            <div className="mt-6 flex flex-wrap gap-3">
              <button
                type="button"
                onClick={
                  editingId
                    ? handleUpdateProduct
                    : handleAddProduct
                }
                className="rounded-xl bg-green-600 px-6 py-3 font-black text-white hover:bg-green-700"
              >
                {editingId
                  ? "✓ Değişiklikleri Kaydet"
                  : "+ Ürünü Ekle"}
              </button>

              <button
                type="button"
                onClick={() => {
                  resetForm();
                  setShowAddForm(false);
                }}
                className="rounded-xl border border-gray-200 px-6 py-3 font-bold hover:bg-gray-100"
              >
                İptal
              </button>
            </div>
          </div>
        )}

        {/* SEARCH / FILTER */}
        <div className="mt-8 rounded-3xl bg-white p-5 shadow-sm">
          <div className="grid gap-4 md:grid-cols-[1fr_250px]">
            <div className="relative">
              <span className="absolute left-4 top-1/2 -translate-y-1/2">
                🔎
              </span>

              <input
                value={search}
                onChange={(e) =>
                  setSearch(e.target.value)
                }
                placeholder="Ürün ara..."
                className="w-full rounded-xl border border-gray-200 py-3 pl-11 pr-4 outline-none focus:border-purple-700"
              />
            </div>

            <select
              value={category}
              onChange={(e) =>
                setCategory(e.target.value)
              }
              className="rounded-xl border border-gray-200 px-4 py-3 outline-none focus:border-purple-700"
            >
              {categories.map((item) => (
                <option key={item} value={item}>
                  {item}
                </option>
              ))}
            </select>
          </div>
        </div>

        {/* PRODUCT COUNT */}
        <div className="mt-6 flex items-center justify-between">
          <p className="text-sm font-bold text-gray-500">
            {filteredProducts.length} ürün gösteriliyor
          </p>
        </div>

        {/* PRODUCTS */}
        <div className="mt-4 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {filteredProducts.map((product) => (
            <div
              key={product.id}
              className="rounded-3xl bg-white p-5 shadow-sm"
            >
              <div className="flex items-start justify-between">
                <div className="flex h-20 w-20 items-center justify-center rounded-2xl bg-gray-100 text-5xl">
                  {product.emoji}
                </div>

                <span
                  className={`rounded-full px-3 py-1 text-xs font-bold ${
                    product.stock > 0
                      ? "bg-green-50 text-green-700"
                      : "bg-red-50 text-red-700"
                  }`}
                >
                  {product.stock > 0
                    ? `${product.stock} stok`
                    : "Stok Yok"}
                </span>
              </div>

              <p className="mt-5 text-xs font-bold text-purple-700">
                {product.category}
              </p>

              <h3 className="mt-1 text-xl font-black">
                {product.name}
              </h3>

              <p className="mt-2 line-clamp-2 text-sm text-gray-500">
                {product.description}
              </p>

              <div className="mt-5 flex items-end justify-between">
                <div>
                  {product.oldPrice && (
                    <p className="text-sm text-gray-400 line-through">
                      {product.oldPrice
                        .toFixed(2)
                        .replace(".", ",")}{" "}
                      TL
                    </p>
                  )}

                  <p className="text-2xl font-black text-purple-700">
                    {product.price
                      .toFixed(2)
                      .replace(".", ",")}{" "}
                    TL
                  </p>
                </div>

                <span className="rounded-lg bg-gray-100 px-2 py-1 text-xs font-bold text-gray-500">
                  #{product.id}
                </span>
              </div>

              <div className="mt-5 grid grid-cols-2 gap-2">
                <button
                  type="button"
                  onClick={() =>
                    handleEditProduct(product)
                  }
                  className="rounded-xl border border-gray-200 py-3 font-bold hover:bg-gray-100"
                >
                  ✏️ Düzenle
                </button>

                <button
                  type="button"
                  onClick={() =>
                    handleDeleteProduct(product.id)
                  }
                  className="rounded-xl bg-red-50 py-3 font-bold text-red-600 hover:bg-red-100"
                >
                  🗑️ Sil
                </button>
              </div>
            </div>
          ))}
        </div>

        {/* NO RESULT */}
        {filteredProducts.length === 0 && (
          <div className="mt-4 rounded-3xl bg-white p-12 text-center shadow-sm">
            <div className="text-5xl">🔎</div>

            <h3 className="mt-4 text-xl font-black">
              Ürün bulunamadı
            </h3>

            <p className="mt-2 text-gray-500">
              Arama veya kategori filtresini
              değiştirmeyi deneyin.
            </p>
          </div>
        )}
      </section>
    </main>
  );
}