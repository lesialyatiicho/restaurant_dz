import RestaurantEditor from "./components/RestaurantEditor";
import CredentialsForm from "./components/CredentialsForm";

export default function App() {
    const restaurantData = {
        name: "Green Basil",
        address: "12 Oxford Street, London",
        rating: 4.6,
        cuisine: "Italian",

        images: [
            "https://images.unsplash.com/photo-1528605248644-14dd04022da1?w=1200&q=80",
            "https://images.unsplash.com/photo-1555396273-367ea4eb4db5?w=1200&q=80",
            "https://images.unsplash.com/photo-1414235077428-338989a2e8c0?w=1200&q=80",
        ],
    };

    return (
        <div className="container">
            <RestaurantEditor initialRestaurant={restaurantData} />
            <CredentialsForm title="Login & Password" initialLogin="lesia" />
        </div>
    );
}
