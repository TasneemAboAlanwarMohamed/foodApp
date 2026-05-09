

export default function AuthHeader({title, subtitle}) {
  return <>
  <div className="title">
        <h3 className="h4">{title}</h3>
        <span className="text-secondary">
          {subtitle}
        </span>
      </div>
  </>
}
