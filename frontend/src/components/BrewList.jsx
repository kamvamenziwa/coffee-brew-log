function BrewList({ savedBrews, handleEdit, handleDelete }) {
  return (
    <div>
      <h2>Saved Brews</h2>

      {savedBrews.length === 0 ? (
        <p className="empty-message">No brews saved yet.</p>
      ) : (
        <div className="saved-brews">
          {savedBrews.map((brew) => (
            <div className="brew-card" key={brew.id}>
              <h3>{brew.coffeeName}</h3>

              <p>
                <strong>Brewing Method:</strong> {brew.method}
              </p>

              <p>
                <strong>Rating:</strong> {brew.rating}/5
              </p>

              <p>
                <strong>Notes:</strong> {brew.notes}
              </p>

              <div className="brew-actions">
                <button onClick={() => handleEdit(brew)}>
                  Edit
                </button>

                <button onClick={() => handleDelete(brew.id)}>
                  Delete
                </button>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

export default BrewList;