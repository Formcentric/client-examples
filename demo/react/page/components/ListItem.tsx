type ListItemProps = {
  heading: string
  subheading: string
}

export const ListItem = ({ heading, subheading }: ListItemProps) => {
  return (
    <div className="list-item">
      <h3>{heading}</h3>
      <p>{subheading}</p>
    </div>
  )
}
