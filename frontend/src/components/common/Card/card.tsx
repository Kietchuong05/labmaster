import "./card.css";

interface CardProps {
  image: string;
  title: string;
  description?: string;
  children?: React.ReactNode;
}

function Card({
  image,
  title,
  description,
  children,
}: CardProps) {
  return (
    <div className="card">

      <div className="card-image">

        <img src={image} alt={title} />

      </div>

      <div className="card-body">

        <h3>{title}</h3>

        {description && <p>{description}</p>}

        <div className="card-footer">
          {children}
        </div>

      </div>

    </div>
  );
}

export default Card;