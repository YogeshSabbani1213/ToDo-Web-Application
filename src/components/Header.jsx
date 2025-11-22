
// Header For the WebPage
import React from 'react'

const Header = () => {
  const today = new Date();
  const formatted = today.toLocaleDateString("en-GB")
  return (
    <div>
      <div className="header">
        <h1>TO-DO App</h1>
        <p>{formatted}</p>
      </div>
    </div>
  )
}

export default Header