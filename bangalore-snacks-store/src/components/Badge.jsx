import "../App.css"

export const Badge = ({ badge }) => {
    return (
        <span className={`productBadge ${badge === "Best Seller" ? "bestSeller" : "newBadge"}`}>
            {badge}
        </span>
    );
};