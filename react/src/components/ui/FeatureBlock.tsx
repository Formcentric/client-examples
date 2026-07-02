type FeatureBlockProps = {
  icon: string
  heading: string
  subheading: string
}

export const FeatureBlock = ({ icon, heading, subheading }: FeatureBlockProps) => {
  return (
    <div className="feature-block">
      <div className="feature-icon" aria-hidden>
        {icon}
      </div>
      <h3>{heading}</h3>
      <p>{subheading}</p>
    </div>
  )
}
