import { useState } from "react";
import PropTypes from "prop-types";
import RestaurantCard from "./RestaurantCard";

export default function RestaurantEditor({ initialRestaurant }) {
    const [restaurant, setRestaurant] = useState(initialRestaurant);
    const [draft, setDraft] = useState(initialRestaurant);
    const [isEditing, setIsEditing] = useState(false);

    function startEdit() {
        setDraft(restaurant);
        setIsEditing(true);
    }

    function cancelEdit() {
        setDraft(restaurant);
        setIsEditing(false);
    }

    function saveEdit() {
        setRestaurant(draft);
        setIsEditing(false);
    }

    function handleChange(e) {
        const { name, value } = e.target;
        setDraft((prev) => ({ ...prev, [name]: value }));
    }

    return (
        <div className="card">
            <div className="cardHeader">
                <h3 className="cardTitle">Restaurant</h3>

                {!isEditing ? (
                    <button className="btn" onClick={startEdit}>Edit</button>
                ) : (
                    <div style={{ display: "flex", gap: 8 }}>
                        <button className="btn btnPrimary" onClick={saveEdit}>Save</button>
                        <button className="btn" onClick={cancelEdit}>Cancel</button>
                    </div>
                )}
            </div>

            <div className="cardBody" style={{ display: "grid", gap: 14 }}>
                <RestaurantCard {...restaurant} />

                <div className="card" style={{ boxShadow: "none" }}>
                    <div className="cardBody">
                        <div className="grid2">
                            <Field label="Name" name="name" value={draft.name} onChange={handleChange} disabled={!isEditing} />
                            <Field label="Rating" name="rating" value={draft.rating} onChange={handleChange} disabled={!isEditing} />
                            <Field label="Cuisine" name="cuisine" value={draft.cuisine} onChange={handleChange} disabled={!isEditing} />
                            <Field label="Address" name="address" value={draft.address} onChange={handleChange} disabled={!isEditing} />
                        </div>

                        <div style={{ marginTop: 12 }}>
                            <Field label="Image URL" name="imageUrl" value={draft.imageUrl} onChange={handleChange} disabled={!isEditing} />
                        </div>

                        {!isEditing && <p className="hint">Press “Edit” to change fields, then “Save”.</p>}
                    </div>
                </div>
            </div>
        </div>
    );
}

function Field({ label, ...props }) {
    return (
        <label className="field">
            <span className="label">{label}</span>
            <input className="input" {...props} />
        </label>
    );
}

Field.propTypes = {
    label: PropTypes.string.isRequired,
    name: PropTypes.string.isRequired,
    value: PropTypes.oneOfType([PropTypes.string, PropTypes.number]).isRequired,
    onChange: PropTypes.func.isRequired,
    disabled: PropTypes.bool,
};

RestaurantEditor.propTypes = {
    initialRestaurant: PropTypes.shape({
        name: PropTypes.string.isRequired,
        address: PropTypes.string.isRequired,
        rating: PropTypes.oneOfType([PropTypes.number, PropTypes.string]).isRequired,
        cuisine: PropTypes.string.isRequired,
        imageUrl: PropTypes.string.isRequired,
    }).isRequired,
};
