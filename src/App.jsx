import React from "react";
import Header from "./components/Header";
import CreateBookMarkForm from "./components/bookmark/CreateBookMarkForm";
import Footer from "./components/Footer";
import BookmarkList from "./components/bookmark/BookmarkList";
import BookmarkSearch from "./components/bookmark/BookmarkSearch";
import { useState } from "react";
import NotAvailable from "./components/NotAvailable";

const App = () => {
  const [bookmarkList, setBookmarkList] = useState([]);

  const [searchTerm, setSearchTerm] = useState("");

  function handleCreateBookMark(bookmark) {
    setBookmarkList((prevData) => [...prevData, bookmark]);
  }

  function handleRevealPassword(id) {
    const indexNumber = bookmarkList.findIndex((book) => book.id === id);
    const newBookmark = [...bookmarkList];
    newBookmark[indexNumber].isPasswordReveal =
      !newBookmark[indexNumber].isPasswordReveal;
    setBookmarkList(newBookmark);
  }

  function handleSearch(e) {
    setSearchTerm(e.target.value);
  }

  const filteredBookmark = bookmarkList.filter((book) => {
    const username = book.username.toLowerCase();
    const website = book.websiteUrl.toLowerCase();
    const category = book.category.toLowerCase();
    const searchText = searchTerm.toLowerCase();
    return (
      username.includes(searchText.toLowerCase()) ||
      website.includes(searchText.toLowerCase) ||
      category.includes(searchText)
    );
  });

  function handleSort(name) {
    let sortedData;
    if (name === "username asc") {
      sortedData = [...bookmarkList].sort((a, b) =>
        a.username.localeCompare(b.username)
      );
    }
    if (name === "username desc") {
      sortedData = [...bookmarkList].sort((a, b) =>
        b.username.localeCompare(a.username)
      );
    }
    if (name === "date asc") {
      sortedData = [...bookmarkList].sort(
        (a, b) => new Date(a.date) - new Date(b.date)
      );
    }
    if (name === "date desc") {
      sortedData = [...bookmarkList].sort(
        (a, b) => new Date(b.date) - new Date(a.date)
      );
    }

    setBookmarkList(sortedData);
  }

  return (
    <div className="">
      <Header />
      <CreateBookMarkForm onCreateBookmark={handleCreateBookMark} />
      <div className="max-w-7xl mx-auto px-4">
        <BookmarkSearch
          onHandleSearch={handleSearch}
          searchTerm={searchTerm}
          onHandleSort={handleSort}
        />
      </div>
      <BookmarkList
        bookmarkList={filteredBookmark}
        onRevealPassword={handleRevealPassword}
      />

      <Footer />
    </div>
  );
};

export default App;
