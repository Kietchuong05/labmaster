import "./breadcrumb.css";

interface Item {
  label: string;
  href?: string;
}

interface BreadcrumbProps {
  items: Item[];
}

function Breadcrumb({ items }: BreadcrumbProps) {
  return (
    <div className="breadcrumb">

      {items.map((item, index) => (

        <span key={index}>

          {item.href ? (
            <a href={item.href}>{item.label}</a>
          ) : (
            <span>{item.label}</span>
          )}

          {index < items.length - 1 && (
            <span className="separator">
              /
            </span>
          )}

        </span>

      ))}

    </div>
  );
}

export default Breadcrumb;