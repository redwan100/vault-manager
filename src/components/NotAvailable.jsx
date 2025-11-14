import React from "react";

const NotAvailable = () => {
  return (
    <div className="mx-auto w-full rounded-2xl border border-neutral-800 bg-gradient-to-br from-neutral-900/70 to-neutral-800/40 p-8 text-center shadow-2xl shadow-black/40 backdrop-blur md:p-12">
      <div className="flex flex-col items-center gap-6">
        {/* 1. Header Text: Matches your form's header style */}
        <p className="text-sm font-semibold uppercase tracking-[0.3em] text-blue-400">
          No Bookmarks Yet
        </p>

        {/* 2. Main Heading: Clear and simple */}
        <h2 className="text-3xl font-semibold text-white">
          Your List is Empty
        </h2>

        {/* 3. Description: Explains the state and next step */}
        <p className="max-w-md text-base text-neutral-400">
          It looks like you haven't saved any websites. Click the button below
          to add your first bookmark.
        </p>

        {/* 4. Call to Action: Matches your primary "Add Bookmark" button */}
        <a
          href="#" // <-- Link to your form page
          className="mt-2 w-full rounded-full bg-blue-600 px-6 py-3 text-sm font-semibold text-white transition hover:bg-blue-500 md:w-auto"
        >
          Add New Bookmark
        </a>
      </div>
    </div>
  );
};

export default NotAvailable;
