import React from 'react'
import Nav from '../Nav/nav'
import { NavLink } from 'react-router-dom'

function Collage() {
  return (
    <div>
      <Nav />
      <h1>Collage Page</h1>

      <ul>
        <li>
          <NavLink to="/collage/collagehome" > Go to Collage Home Page </NavLink>
        </li>
      </ul>
    </div>
  )
}

export default Collage
