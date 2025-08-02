import React, { useEffect, useRef, useState } from "react";
import api from "../api";
import Note from "../components/Note";
import "../styles/Home.css";

const Home = () => {
  const [notes, setNotes] = useState([]);
  const [title, setTitle] = useState("");
  const [content, setContent] = useState("");
  const titleRef = useRef(null);
  const contentRef = useRef(null);

  useEffect(() => {
    getNotes();
  }, []);

  const getNotes = () => {
    api
      .get("api/notes/")
      .then((res) => res.data)
      .then((data) => {
        setNotes(data);
        console.log(data);
      })
      .catch((err) => alert(err));
  };

  const createNote = (e) => {
    e.preventDefault();
    api
      .post("api/notes/", { title, content })
      .then(() => {
        getNotes();
      })
      .catch((err) => {
        alert(err);
      });
  };

  const deleteNotes = (id) => {
    api
      .delete(`api/notes/delete/${id}/`)
      .then((res) => {
        if (res.status === 204) {
          alert("Note was Deleted.");
        } else {
          alert("Failed to delete.");
        }
        getNotes();
      })
      .catch((err) => alert(err));
  };

  return (
    <>
      <div className="">
        <h3>Notes</h3>
        {notes.map((note) => (
          <Note note={note} onDelete={deleteNotes} key={note.id} />
        ))}
      </div>
      <br />
      <h4>Create Note</h4>
      <form action="" onSubmit={createNote}>
        <label htmlFor="title">Title:</label>
        <input
          type="text"
          id="title"
          value={title}
          required
          onChange={(e) => {
            setTitle(e.target.value);
          }}
        />
        <br />
        <label htmlFor="content">Content:</label>
        <textarea
          name="content"
          id="content"
          value={content}
          required
          onChange={(e) => {
            setContent(e.target.value);
          }}
        ></textarea>
        <br />
        <input type="submit" value="Submit" />
      </form>
    </>
  );
};

export default Home;
