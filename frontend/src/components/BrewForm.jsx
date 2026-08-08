function BrewForm({
  coffeeName,
  setCoffeeName,
  method,
  setMethod,
  rating,
  setRating,
  notes,
  setNotes,
  handleSubmit,
  editingId,
  error,
  handleCancelEdit,
}) {
  return (
    <form className="brew-form" onSubmit={handleSubmit}>
      <div className="form-group">
        <label>Coffee Name:</label>

        <input
          type="text"
          value={coffeeName}
          onChange={(event) => {
            setCoffeeName(event.target.value);
          }}
          placeholder="Enter coffee name"
        />
      </div>

      <div className="form-group">
        <label>Brewing Method:</label>

        <select
          value={method}
          onChange={(event) => setMethod(event.target.value)}
        >
          <option value="pour-over">Pour Over</option>
          <option value="french-press">French Press</option>
          <option value="espresso">Espresso</option>
          <option value="aeropress">AeroPress</option>
        </select>
      </div>

      <div className="form-group">
        <label>Rating:</label>

        <input
          type="number"
          min="1"
          max="5"
          value={rating}
          onChange={(event) => {
            setRating(event.target.value);
          }}
          placeholder="1 - 5"
        />
      </div>

      <div className="form-group">
        <label>Notes:</label>

        <textarea
          value={notes}
          onChange={(event) => {
            setNotes(event.target.value);
          }}
          placeholder="How did your coffee taste?"
        />
      </div>

      {error && <p className="error">{error}</p>}

      <div className="form-actions">
        <button type="submit">
          {editingId !== null ? "Update Brew" : "Save Brew"}
        </button>

        {editingId !== null && (
          <button type="button" onClick={handleCancelEdit}>
            Cancel
          </button>
        )}
      </div>
    </form>
  );
}

export default BrewForm;