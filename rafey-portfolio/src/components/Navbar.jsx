const links = ['Home', 'About', 'Skills', 'Projects', 'Contact']

export default function Navbar() {
  return (
    <nav className="navbar">
      <span className="logo">Rafey</span>
      <ul>
        {links.map((name) => (
          <li key={name}>
            <a href={name === 'Home' ? '#home' : `#${name.toLowerCase()}`}>{name}</a>
          </li>
        ))}
      </ul>
    </nav>
  )
}