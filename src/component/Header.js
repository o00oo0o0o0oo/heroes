import React from 'react'
import logo from '../assets/images/logo.svg'
function Header() {
  return (
    <>
      <header>
        <h1><img src={logo} alt='모두투어 입/출력 리스트'/></h1>
      </header>
    </>
  )
}

export default Header