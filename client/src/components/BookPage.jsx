import React, { useEffect, useState } from "react";

const BookPage = () => {
  const [book, setBook] = useState([]);
  const [loading, setLoading] = useState(false);
  const [sort, setSort] = useState("default");
  const [category, setCategory] = useState("All");
  const [currentPage, setCurrentPage] = useState(1);
  const [searchTerm, setSearchTerm] = useState("");
  const [error, setError] = useState(null);
  const [totalPages, setTotalPages] = useState(1);
  const [dobounce, setDebounce] = useState("");
  const [formData, setFormData] = useState({
    title: "",
    author: "",
    price: "",
    category: "other",
    inStock: true,
  });
  const [editingId, setEditingId] = useState(null);

  const fetchData = async () => {
    try {
      setLoading(true);
      const params = new URLSearchParams({ page: currentPage });
      if (dobounce.trim()) params.append("search", dobounce.trim());
      if (category !== "All") params.append("category", category);
      if (sort !== "default") params.append("sort", sort);
      const data = await fetch(
        `http://localhost:8000/api/v1/book?${params.toString()}`,
      );
      if (!data.ok) {
        return setError("Something went wrong while fetching data");
      }
      const json = await data.json();
      setBook(json.data);
      setTotalPages(json.pagination.totalPages);
      setError("");
    } catch (error) {
      console.error("Failed to fetch Data", error.message);
      setError(error.message);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchData();
  }, [currentPage, dobounce, category, sort]);

  useEffect(() => {
    const timer = setTimeout(() => {
      setDebounce(searchTerm);
      setCurrentPage(1);
    }, 400);
    return () => {
      clearTimeout(timer);
    };
  }, [searchTerm]);

  const handlePrev = () => {
    setCurrentPage((prev) => prev - 1);
  };
  const handleNext = () => {
    setCurrentPage((prev) => prev + 1);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const url = editingId
        ? `http://localhost:8000/api/v1/book/${editingId}`
        : "http://localhost:8000/api/v1/book";
      const method = editingId ? "PATCH" : "POST";

      const res = await fetch(url, {
        method,
        headers: { "content-type": "application/json" },
        body: JSON.stringify({ ...formData, price: Number(formData.price) }),
      });

      const json = await res.json();
      if (!res.ok) {
        return setError(json.message || "Failed To Save Book");
      }
      setFormData({
        title: "",
        author: "",
        price: "",
        category: "other",
        inStock: true,
      });
      setEditingId(null);
      fetchData();
    } catch (error) {
      setError(error.message);
    }
  };

  const handleEdit = (item) => {
    setEditingId(item._id);
    setFormData({
      title: item.title,
      author: item.author,
      price: item.price,
      category: item.category,
      inStock: item.inStock,
    });
  };

  const handleDelete = async (id) => {
    try {
      const res = await fetch(`http://localhost:8000/api/v1/book/${id}`, {
        method: "DELETE",
      });
      if (!res.ok) {
        return setError("Failed to delete Book");
    }
    fetchData();
    } catch (error) {
      setError(error.message);
    }
  };

  return (
    <div className="min-h-screen bg-slate-50 py-8 px-4">
      <div className="max-w-4xl mx-auto">
        <h1 className="text-2xl font-bold text-slate-800 mb-6 text-center">
          Book You want to Read
        </h1>

        <form
          onSubmit={handleSubmit}
          className="bg-white border border-slate-200 rounded-xl p-4 mb-6 shadow-sm flex flex-wrap gap-3 items-center"
        >
          <input
            type="text"
            placeholder="title"
            required
            value={formData.title}
            onChange={(e) =>
              setFormData({ ...formData, title: e.target.value })
            }
            className="border border-slate-300 rounded-lg px-3 py-2 text-sm flex-1 min-w-[140px]"
          />

          <input
            type="text"
            placeholder="Author"
            required
            value={formData.author}
            onChange={(e) =>
              setFormData({ ...formData, author: e.target.value })
            }
            className="border border-slate-300 rounded-lg px-3 py-2 text-sm flex-1 min-w-[140px]"
          />

          <input
            type="number"
            value={formData.price}
            placeholder="Amount"
            required
            min="0"
            onChange={(e) =>
              setFormData({ ...formData, price: e.target.value })
            }
            className="border border-slate-300 rounded-lg px-3 py-2 text-sm w-24"
          />

          <select
            value={formData.category}
            onChange={(e) =>
              setFormData({ ...formData, category: e.target.value })
            }
            className="border border-slate-300 rounded-lg px-3 py-2 text-sm"
          >
            <option value="fiction">Fiction</option>
            <option value="tech">Tech</option>
            <option value="science">Science</option>
            <option value="other">Other</option>
          </select>

          <label className="flex items-center gap-1.5 text-sm text-slate-700">
            <input
              type="checkbox"
              checked={formData.inStock}
              onChange={(e) =>
                setFormData({ ...formData, inStock: e.target.checked })
              }
            />
            In Stock
          </label>

          <button
            type="submit"
            className="bg-blue-600 text-white px-4 py-2 rounded-lg text-sm font-medium hover:bg-blue-700 cursor-pointer"
          >
            {editingId ? "Update Book" : "Add Book"}
          </button>

          {editingId && (
            <button
              type="button"
              onClick={() => {
                setEditingId(null);
                setFormData({
                  title: "",
                  author: "",
                  price: "",
                  category: "other",
                  inStock: true,
                });
              }}
              className="bg-slate-200 text-slate-700 px-3 py-2 rounded-lg text-sm hover:bg-slate-300 cursor-pointer"
            >
              Cancel
            </button>
          )}
        </form>

        <div>
          <input
            type="text"
            className="w-full rounded-lg border border-slate-300 bg-white px-4 py-2.5 mb-4 text-slate-700 shadow-sm focus:border-blue-500 focus:outline-none"
            placeholder="Search for Book..."
            value={searchTerm}
            onChange={(e) => {
              setSearchTerm(e.target.value);
            }}
          />

          <div className="flex flex-wrap gap-4 justify-between items-center mb-6">
            <div className="flex items-center gap-3">
              <button
                onClick={handlePrev}
                className="bg-slate-800 text-white px-4 py-1.5 rounded-lg text-sm font-medium hover:bg-slate-700 disabled:opacity-40 cursor-pointer disabled:cursor-not-allowed"
                disabled={currentPage <= 1}
              >
                Prev
              </button>
              <p className="text-sm font-medium text-slate-600">
                {`page ${currentPage} of ${totalPages}`}
              </p>
              <button
                onClick={handleNext}
                className="bg-slate-800 text-white px-4 py-1.5 rounded-lg text-sm font-medium hover:bg-slate-700 disabled:opacity-40 cursor-pointer disabled:cursor-not-allowed"
                disabled={currentPage >= totalPages}
              >
                Next
              </button>
            </div>

            <div className="flex gap-3">
              <select
                className="rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm text-slate-700 shadow-sm focus:outline-none"
                value={category}
                onChange={(e) => {
                  setCategory(e.target.value);
                  setCurrentPage(1);
                }}
              >
                <option value="All">All</option>
                <option value="fiction">Fiction</option>
                <option value="tech">Tech</option>
                <option value="science">Science</option>
                <option value="other">Other</option>
              </select>

              <select
                className="rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm text-slate-700 shadow-sm focus:outline-none"
                value={sort}
                onChange={(e) => {
                  setSort(e.target.value);
                  setCurrentPage(1);
                }}
              >
                <option value="default">Default</option>
                <option value="-price">High-to-Low</option>
                <option value="price">Low-to-High</option>
              </select>
            </div>
          </div>

          <span>
            {loading && (
              <p className="text-center text-slate-500 py-6">
                Product is Loading...
              </p>
            )}
            {error && <p className="text-center text-red-600 py-4">{error}</p>}
            {!loading && !error && book.length === 0 && (
              <p className="text-center text-slate-500 py-6">
                No matching product found
              </p>
            )}
          </span>

          <div className="grid gap-3">
            {book.map((item) => (
              <div
                key={item._id}
                className="flex flex-wrap items-center justify-between gap-2 rounded-xl border border-slate-200 bg-white p-4 shadow-sm text-slate-700"
              >
                <span className="font-semibold text-slate-900">
                  {item.title}
                </span>
                <span className="text-sm text-slate-500">{item.author}</span>
                <span className="font-semibold text-emerald-700">
                  ${item.price}
                </span>
                <span className="rounded-full bg-slate-100 px-3 py-0.5 text-xs uppercase tracking-wide text-slate-600">
                  {item.category}
                </span>
                <span
                  className={`text-xs font-medium ${item.inStock ? "text-emerald-600" : "text-rose-600"}`}
                >
                  {item.inStock ? "In stock" : "Out of stock"}
                </span>

                <div className="flex gap-2">
                  <button
                    onClick={() => handleEdit(item)}
                    className="bg-amber-500 text-white px-3 py-1 rounded-lg text-xs font-medium hover:bg-amber-600 cursor-pointer"
                  >
                    Edit
                  </button>
                  <button
                    onClick={() => handleDelete(item._id)}
                    className="bg-rose-600 text-white px-3 py-1 rounded-lg text-xs font-medium hover:bg-rose-700 cursor-pointer"
                  >
                    Delete
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default BookPage;
