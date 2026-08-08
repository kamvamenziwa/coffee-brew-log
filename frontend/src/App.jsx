import { useEffect, useState } from "react";
import "./App.css";

function App() {
  const [coffeeName, setCoffeeName] = useState("");
  const [method, setMethod] = useState("pour-over");
  const [rating, setRating] = useState("");
  const [notes, setNotes] = useState("");

  const [savedBrews, setSavedBrews] = useState([]);
  const [editingId, setEditingId] = useState(null);

  const [message, setMessage] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  // Load saved brews when the application opens
  useEffect(() => {
    fetchBrews();
  }, []);

  // GET all brews
  async function fetchBrews() {
    try {
      setError("");

      const response = await fetch(
        "http://localhost:5000/api/brews"
      );

      if (!response.ok) {
        throw new Error("Failed to load brews.");
      }

      const data = await response.json();

      setSavedBrews(data);
    } catch (error) {
      console.error(error);
      setError(
        "Could not connect to the backend. Make sure the backend is running."
      );
    }
  }

  // CREATE or UPDATE a brew
  async function handleSubmit(event) {
    event.preventDefault();

    setMessage("");
    setError("");

    // Validation
    if (!coffeeName.trim()) {
      setError("Please enter a coffee name.");
      return;
    }

    if (!rating || Number(rating) < 1 || Number(rating) > 5) {
      setError("Please enter a rating between 1 and 5.");
      return;
    }

    const brew = {
      coffeeName: coffeeName.trim(),
      method,
      rating: Number(rating),
      notes: notes.trim(),
    };

    try {
      setLoading(true);

      const url = editingId
        ? `http://localhost:5000/api/brews/${editingId}`
        : "http://localhost:5000/api/brews";

      const response = await fetch(url, {
        method: editingId ? "PUT" : "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(brew),
      });

      if (!response.ok) {
        throw new Error("Failed to save brew.");
      }

      const savedBrew = await response.json();

      if (editingId) {
        setSavedBrews((previousBrews) =>
          previousBrews.map((item) =>
            item.id === editingId ? savedBrew : item
          )
        );

        setMessage("Brew updated successfully!");
      } else {
        setSavedBrews((previousBrews) => [
          savedBrew,
          ...previousBrews,
        ]);

        setMessage("Brew saved successfully!");
      }

      // Clear form
      setCoffeeName("");
      setMethod("pour-over");
      setRating("");
      setNotes("");
      setEditingId(null);
    } catch (error) {
      console.error(error);
      setError(
        "Something went wrong. Please make sure the backend is running."
      );
    } finally {
      setLoading(false);
    }
  }

  // Start editing a brew
  function startEditing(brew) {
    setEditingId(brew.id);
    setCoffeeName(brew.coffee_name);
    setMethod(brew.method);
    setRating(brew.rating);
    setNotes(brew.notes);

    setMessage("You are editing this brew.");
    setError("");

    window.scrollTo({
      top: 0,
      behavior: "smooth",
    });
  }

  // Cancel editing
  function cancelEditing() {
    setEditingId(null);
    setCoffeeName("");
    setMethod("pour-over");
    setRating("");
    setNotes("");
    setMessage("");
    setError("");
  }

  // DELETE a brew
  async function deleteBrew(id) {
    const confirmed = window.confirm(
      "Are you sure you want to delete this brew?"
    );

    if (!confirmed) {
      return;
    }

    try {
      setError("");
      setMessage("");

      const response = await fetch(
        `http://localhost:5000/api/brews/${id}`,
        {
          method: "DELETE",
        }
      );

      if (!response.ok) {
        throw new Error("Failed to delete brew.");
      }

      setSavedBrews((previousBrews) =>
        previousBrews.filter((brew) => brew.id !== id)
      );

      setMessage("Brew deleted successfully.");
    } catch (error) {
      console.error(error);
      setError("Could not delete the brew.");
    }
  }

  return (
    <div className="app">

      {/* HEADER */}
      <header className="header">
        <h1>Coffee Brew Log ☕</h1>

        <p>
          Record and track your coffee brewing journey.
        </p>
      </header>

      {/* FORM */}
      <div className="form-card">

        <h2>
          {editingId
            ? "Edit Your Brew"
            : "Record a New Brew"}
        </h2>

        <form onSubmit={handleSubmit}>

          {/* Coffee Name */}
          <div className="form-group">
            <label htmlFor="coffeeName">
              Coffee Name
            </label>

            <input
              id="coffeeName"
              type="text"
              placeholder="e.g. Ethiopian Coffee"
              value={coffeeName}
              onChange={(event) =>
                setCoffeeName(event.target.value)
              }
            />
          </div>

          {/* Brewing Method */}
          <div className="form-group">
            <label htmlFor="method">
              Brewing Method
            </label>

            <select
              id="method"
              value={method}
              onChange={(event) =>
                setMethod(event.target.value)
              }
            >
              <option value="pour-over">
                Pour Over
              </option>

              <option value="french-press">
                French Press
              </option>

              <option value="espresso">
                Espresso
              </option>

              <option value="aeropress">
                AeroPress
              </option>
            </select>
          </div>

          {/* Rating */}
          <div className="form-group">
            <label htmlFor="rating">
              Rating (1-5)
            </label>

            <input
              id="rating"
              type="number"
              min="1"
              max="5"
              placeholder="5"
              value={rating}
              onChange={(event) =>
                setRating(event.target.value)
              }
            />
          </div>

          {/* Notes */}
          <div className="form-group">
            <label htmlFor="notes">
              Notes
            </label>

            <textarea
              id="notes"
              placeholder="Describe the taste, aroma, strength, etc."
              value={notes}
              onChange={(event) =>
                setNotes(event.target.value)
              }
            />
          </div>

          {/* Buttons */}
          <button
            className="save-button"
            type="submit"
            disabled={loading}
          >
            {loading
              ? "Saving..."
              : editingId
              ? "Update Brew"
              : "Save Brew"}
          </button>

          {editingId && (
            <button
              className="cancel-button"
              type="button"
              onClick={cancelEditing}
            >
              Cancel Editing
            </button>
          )}

        </form>

        {/* Messages */}
        {message && (
          <p className="message">
            {message}
          </p>
        )}

        {error && (
          <p className="message error">
            {error}
          </p>
        )}

      </div>

      {/* SAVED BREWS */}
      <section className="saved-section">

        <h2>Saved Brews</h2>

        {savedBrews.length === 0 ? (

          <p className="empty-message">
            No brews saved yet. Add your first coffee above!
          </p>

        ) : (

          <div className="brews-grid">

            {savedBrews.map((brew) => (

              <div
                className="brew-card"
                key={brew.id}
              >

                <h3>
                  {brew.coffee_name}
                </h3>

                <p>
                  <strong>Method:</strong>{" "}
                  {brew.method}
                </p>

                <p>
                  <strong>Rating:</strong>{" "}
                  {brew.rating}/5 ⭐
                </p>

                <p>
                  <strong>Notes:</strong>{" "}
                  {brew.notes}
                </p>

                <div className="card-buttons">

                  <button
                    className="edit-button"
                    onClick={() =>
                      startEditing(brew)
                    }
                  >
                    Edit
                  </button>

                  <button
                    className="delete-button"
                    onClick={() =>
                      deleteBrew(brew.id)
                    }
                  >
                    Delete
                  </button>

                </div>

              </div>

            ))}

          </div>

        )}

      </section>

    </div>
  );
}

export default App;