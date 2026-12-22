
import "./FeatureItem.css";

export default function FeatureItem({ icon, title, description }) {
    return (
        <div className="feature-item">
            <div className="feature-icon">{icon}</div>

            <h3>{title}</h3>

            <p>{description}</p>
        </div>
    )
}
