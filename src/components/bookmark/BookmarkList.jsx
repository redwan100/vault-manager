import React from "react";
import BookmarkCard from "./BookmarkCard";
import NotAvailable from "../NotAvailable";

const BookmarkList = ({ bookmarkList, onRevealPassword }) => {
  return (
    <main className="p-8">
      <div className="max-w-7xl mx-auto space-y-10 px-4">
        {bookmarkList.length > 0 ? (
          <div className="grid grid-cols-1 gap-6 md:grid-cols-2 xl:grid-cols-3">
            {bookmarkList?.map((bookmark) => (
              <BookmarkCard
                key={bookmark.id}
                bookmark={bookmark}
                onRevealPassword={onRevealPassword}
              />
            ))}
          </div>
        ) : (
          <NotAvailable />
        )}
      </div>
    </main>
  );
};

export default BookmarkList;
