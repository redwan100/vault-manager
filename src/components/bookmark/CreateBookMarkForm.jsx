import React from "react";
import { useState } from "react";
const initialFormData = {
  websiteUrl: "",
  faviconColor: "",
  category: "",
  username: "",
  password: "",
};
const CreateBookMarkForm = ({ onCreateBookmark }) => {
  const [formData, setFormData] = useState(initialFormData);
  const [errors, setErrors] = useState({});

  function validateForm(formData) {
    const errors = {};

    if (!formData.websiteUrl.trim()) {
      errors.websiteUrl = "Website URL is required.";
    } else {
      // Use the built-in URL constructor to check for a valid URL
      try {
        new URL(formData.websiteUrl.trim());
      } catch {
        errors.websiteUrl =
          "Please enter a valid URL (e.g., https://example.com)";
      }
    }
    if (!formData.faviconColor.trim()) {
      errors.faviconColor = "Favicon color is required";
    }
    if (!formData.category.trim()) {
      errors.category = "Category is required";
    }
    if (!formData.username.trim()) {
      errors.username = "Username is required";
    }
    if (!formData.password.trim()) {
      errors.password = "Password is required";
    }
    if (formData.password.trim().length && formData.password.length < 6) {
      errors.password = "Password must be at least 6 characters";
    }
    return errors;
  }
  function handleChange(e) {
    const { name, value } = e.target;

    setFormData((prevData) => ({ ...prevData, [name]: value }));

    if (errors[name]) {
      setErrors((prevErrors) => ({ ...prevErrors, [name]: null }));
    } else {
      setErrors((prevErrors) => ({ ...prevErrors, [name]: errors[name] }));
    }
  }
  function handleSubmit(e) {
    e.preventDefault();
    setErrors(validateForm(formData));
    const hasError = Object.keys(validateForm(formData)).length;
    if (!hasError) {
      onCreateBookmark({
        ...formData,
        id: crypto.randomUUID(),
        isPasswordReveal: false,
        date: new Date().toISOString(),
      });

      setFormData(initialFormData);
    }
  }
  function handleClear(e) {
    e.preventDefault();
    setFormData(initialFormData);
    setErrors({});
  }
  return (
    <div className="max-w-7xl mx-auto mt-8 px-4">
      <form className="mb-10 rounded-2xl border border-neutral-800 bg-gradient-to-br from-neutral-900/70 to-neutral-800/40 p-8 shadow-2xl shadow-black/40 backdrop-blur">
        <div className="mb-8 flex flex-col gap-3">
          <p className="text-xs font-semibold uppercase tracking-[0.3em] text-blue-400">
            New bookmark
          </p>
          <h2 className="text-2xl font-semibold">
            Store website credentials safely
          </h2>
          <p className="text-sm text-neutral-400">
            Fill the details below. Your brand color helps us render a matching
            favicon.
          </p>
        </div>

        <div className="space-y-6">
          <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
            <label className="flex flex-col gap-3 rounded-2xl border border-neutral-800 bg-neutral-900/60 p-5 text-sm transition focus-within:border-blue-500 focus-within:bg-neutral-900 focus-within:shadow-lg focus-within:shadow-blue-500/10">
              <span className="text-xs font-semibold uppercase tracking-wider text-neutral-400">
                Website URL
              </span>
              <input
                type="url"
                placeholder="https://example.com"
                className="w-full bg-transparent text-base text-white placeholder:text-neutral-500 focus:outline-none"
                value={formData.websiteUrl}
                onChange={handleChange}
                name="websiteUrl"
              />

              <span className="text-xs text-neutral-500">
                Include https:// for best results.
              </span>
              {errors.websiteUrl && (
                <p className="text-xs text-red-500">{errors.websiteUrl}</p>
              )}
            </label>

            <div className="rounded-2xl border border-neutral-800 bg-neutral-900/60 p-5 text-sm transition focus-within:border-blue-500 focus-within:bg-neutral-900 focus-within:shadow-lg focus-within:shadow-blue-500/10">
              <div className="flex items-start justify-between">
                <div>
                  <p className="text-xs font-semibold uppercase tracking-wider text-neutral-400">
                    Favicon color
                  </p>
                  <p className="text-xs text-neutral-500">
                    Select the accent color we should render.
                  </p>
                </div>
                <input
                  type="color"
                  value={formData.faviconColor}
                  onChange={handleChange}
                  name="faviconColor"
                  className="h-12 w-12 cursor-pointer rounded-full border border-neutral-700 bg-neutral-800 p-1 shadow-inner shadow-black/50"
                />
              </div>
              <div className="mt-5 flex items-center gap-3 text-xs text-neutral-500">
                <span className="inline-flex h-8 w-8 items-center justify-center rounded-full border border-neutral-700 bg-neutral-800/80 text-[10px] font-semibold uppercase text-neutral-400">
                  Hex
                </span>
                <span>Matches any brand primary color.</span>
              </div>
              {errors.faviconColor && (
                <p className="text-xs text-red-500">{errors.faviconColor}</p>
              )}
            </div>

            <label className="flex flex-col gap-3 rounded-2xl border border-neutral-800 bg-neutral-900/60 p-5 text-sm transition focus-within:border-blue-500 focus-within:bg-neutral-900 focus-within:shadow-lg focus-within:shadow-blue-500/10">
              <span className="text-xs font-semibold uppercase tracking-wider text-neutral-400">
                Category
              </span>
              <select
                className="w-full bg-transparent text-base text-white outline-none"
                value={formData.category}
                onChange={handleChange}
                name="category"
              >
                <option className="bg-neutral-900 text-white">
                  Select category
                </option>
                <option className="bg-neutral-900 text-white">Social</option>
                <option className="bg-neutral-900 text-white">Video</option>
                <option className="bg-neutral-900 text-white">Design</option>
                <option className="bg-neutral-900 text-white">Streaming</option>
                <option className="bg-neutral-900 text-white">
                  Productivity
                </option>
                <option className="bg-neutral-900 text-white">
                  Entertainment
                </option>
                <option className="bg-neutral-900 text-white">Shopping</option>
                <option className="bg-neutral-900 text-white">Music</option>
              </select>
              <span className="text-xs text-neutral-500">
                Helps you filter quicker later.
              </span>
              {errors.category && (
                <p className="text-xs text-red-500">{errors.category}</p>
              )}
            </label>
          </div>

          <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
            <label className="flex flex-col gap-3 rounded-2xl border border-neutral-800 bg-neutral-900/60 p-5 text-sm transition focus-within:border-blue-500 focus-within:bg-neutral-900 focus-within:shadow-lg focus-within:shadow-blue-500/10">
              <span className="text-xs font-semibold uppercase tracking-wider text-neutral-400">
                Username
              </span>
              <input
                type="text"
                placeholder="Enter username"
                className="w-full bg-transparent text-base text-white placeholder:text-neutral-500 focus:outline-none"
                value={formData.username}
                onChange={handleChange}
                name="username"
              />
              <span className="text-xs text-neutral-500">
                Use workspace or personal handle.
              </span>
              {errors.username && (
                <p className="text-xs text-red-500">{errors.username}</p>
              )}
            </label>

            <label className="flex flex-col gap-3 rounded-2xl border border-neutral-800 bg-neutral-900/60 p-5 text-sm transition focus-within:border-blue-500 focus-within:bg-neutral-900 focus-within:shadow-lg focus-within:shadow-blue-500/10">
              <span className="text-xs font-semibold uppercase tracking-wider text-neutral-400">
                Password
              </span>
              <input
                type="password"
                placeholder="Enter password"
                className="w-full bg-transparent text-base text-white placeholder:text-neutral-500 focus:outline-none"
                value={formData.password}
                onChange={handleChange}
                name="password"
              />
              <span className="text-xs text-neutral-500">
                Choose at least 6 characters.
              </span>
              {errors.password && (
                <p className="text-xs text-red-500">{errors.password}</p>
              )}
            </label>
          </div>
        </div>

        <div className="mt-10 flex flex-col gap-3 md:flex-row md:items-center md:justify-between">
          <div className="text-xs text-neutral-500">
            By submitting you confirm the entry is safe to store.
          </div>
          <div className="flex flex-1 justify-end gap-3">
            <button
              type="reset"
              className="w-full rounded-full border border-neutral-700 px-6 py-3 text-sm font-semibold text-neutral-200 transition hover:border-neutral-500 hover:text-white md:w-auto"
              onClick={handleClear}
            >
              Clear
            </button>
            <button
              type="submit"
              className="w-full rounded-full bg-blue-600 px-6 py-3 text-sm font-semibold text-white transition hover:bg-blue-500 md:w-auto"
              onClick={handleSubmit}
            >
              Add Bookmark
            </button>
          </div>
        </div>
      </form>
    </div>
  );
};

export default CreateBookMarkForm;
