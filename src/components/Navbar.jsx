import React from 'react'

const Navbar = ({setCategory}) => {
  return (
      <nav className="navbar navbar-expand-lg bg-body-tertiary" data-bs-theme="dark">
        <div className="container-fluid">
          <a className="navbar-brand" href="/">NBC NEWS</a>
          <button className="navbar-toggler" type="button" data-bs-toggle="collapse" data-bs-target="#navbarNav" aria-controls="navbarNav" aria-expanded="false" aria-label="Toggle navigation">
            <span className="navbar-toggler-icon"></span>
          </button>
          <div className="collapse navbar-collapse" id="navbarNav">
            <ul className="navbar-nav">

              <li className="btn nav-item">
                <div className="nav-link active" aria-current="page" onClick={()=> setCategory("bussines")}>Bussines</div>
              </li>
              
              <li className="btn nav-item">
                <div className="nav-link active" aria-current="page" onClick={()=> setCategory("technology")}>Technology</div>
              </li>

              
              <li className="btn nav-item">
                <div className="nav-link active" aria-current="page" onClick={()=> setCategory("health")}>Health</div>
              </li>

              
              <li className="btn nav-item">
                <div className="nav-link active" aria-current="page" onClick={()=> setCategory("sports")}>Sports</div>
              </li>

              
              <li className="btn nav-item">
                <div className="nav-link active" aria-current="page" onClick={()=> setCategory("entertinment")}>Entertinment</div>
              </li>
              
            </ul>
          </div>
        </div>
      </nav>
  )
}

export default Navbar
