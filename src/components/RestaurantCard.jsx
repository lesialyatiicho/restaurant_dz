import PropTypes from "prop-types";

export default function RestaurantCard({
                                           name,
                                           address,
                                           rating,
                                           cuisine,
                                           images,
                                       }) {
    return (
        <div className="card">

            <div style={s.gallery}>
                {images.map((img, i) => (
                    <img key={i} src={img} alt="" style={s.img} />
                ))}
            </div>

            <div className="cardBody">
                <div style={s.top}>
                    <h2 style={s.title}>{name}</h2>
                    <span className="badge">★ {rating}</span>
                </div>

                <div className="row">
                    <span className="label">Address</span>
                    <b>{address}</b>
                </div>

                <div className="row">
                    <span className="label">Cuisine</span>
                    <b>{cuisine}</b>
                </div>
            </div>
        </div>
    );
}

RestaurantCard.propTypes = {
    name: PropTypes.string.isRequired,
    address: PropTypes.string.isRequired,
    rating: PropTypes.oneOfType([PropTypes.number, PropTypes.string]).isRequired,
    cuisine: PropTypes.string.isRequired,
    images: PropTypes.arrayOf(PropTypes.string).isRequired,
};

const s = {
    gallery: {
        display: "grid",
        gridTemplateColumns: "2fr 1fr 1fr",
        gap: 6,
        padding: 6,
    },
    img: {
        width: "100%",
        height: 160,
        objectFit: "cover",
        borderRadius: 12,
    },
    top: {
        display: "flex",
        justifyContent: "space-between",
        alignItems: "center",
        gap: 12,
    },
    title: { margin: 0 },
};
