import express from "express";
import bodyParser from "body-parser";

const app = express();
const port = 3000;

app.use(express.static("public"));
app.use(bodyParser.urlencoded({ extended: true }));

app.get("/", (req, res) => {
  const searchTerm = req.query.search;
  const subToFilter = req.query.subject;

  let notesToShow = trackNotes;

  if (searchTerm) {
    notesToShow = trackNotes.filter(
      (element) =>
        element.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
        element.subject.toLowerCase().includes(searchTerm.toLowerCase()) ||
        element.content.toLowerCase().includes(searchTerm.toLowerCase()),
    );
  }

  if (subToFilter) {
    notesToShow = notesToShow.filter((element) => {
      return element.subject === subToFilter;
    });
  }

  res.render("pages/home.ejs", {
    notesToShow,
  });
});

app.get("/about", (req, res) => {
  res.render("pages/about.ejs");
});

app.get("/contact-us", (req, res) => {
  res.render("pages/contact-us.ejs");
});

app.get("/create-note", (req, res) => {
  res.render("pages/create-note.ejs");
});

const trackNotes = [];
let id = 1;

app.post("/", (req, res) => {
  const title = req.body["input-title"];
  const subject = req.body["subjects"];
  const content = req.body["content"];

  const notesObj = {
    id: id++,
    title,
    subject,
    content,
  };

  trackNotes.push(notesObj);

  res.redirect("/");
});

app.get("/delete/:id", (req, res) => {
  const idToDelete = Number(req.params.id);

  trackNotes.forEach((note, index) => {
    if (note.id === idToDelete) {
      trackNotes.splice(index, 1);
    }
  });

  res.redirect("/");
});

app.get("/edit/:id", (req, res) => {
  const idToEdit = Number(req.params.id);
  const note = trackNotes.find((element) => element.id === idToEdit);
  console.log(note);
  res.render("pages/edit-note.ejs", note);
});

app.post("/edit/:id", (req, res) => {
  const idToEdit = Number(req.params.id);

  const title = req.body["input-title"];
  const subject = req.body["subjects"];
  const content = req.body["content"];

  const updatedNote = trackNotes.find((element) => element.id === idToEdit);

  updatedNote.title = title;
  updatedNote.subject = subject;
  updatedNote.content = content;

  res.redirect("/");
});

app.listen(port, () => {
  console.log(`Server running on port ${port}`);
});
