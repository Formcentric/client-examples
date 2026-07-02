type ResourceLinkProps = {
  icon: string
  url: string
  heading: string
  subheading: string
}

export const ResourceLink = ({ icon, url, heading, subheading }: ResourceLinkProps) => {
  return (
    <a className="resource-link" href={url} target={url.startsWith('http') ? '_blank' : undefined} rel="noreferrer">
      <span>{icon}</span>
      <div>
        <h3>{heading}</h3>
        <p>{subheading}</p>
      </div>
    </a>
  )
}
