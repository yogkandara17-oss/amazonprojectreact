import React from 'react'

const Navbar = () => {
  return (
    <div>


      

      <div style={{height:600,width:1470,backgroundColor:"white",margin:30,borderRadius:30}} >
       
<nav style={{borderRadius:30,backgroundColor:"white"}} className="navbar sm:navbar-expand bg-1 fg-2">
        <div style={{borderRadius:30}} className="container-fluid">
          <a className="navbar-brand" href="#">
            Home
          </a>
          <button
            className="btn-icon navbar-toggler"
            type="button"
            data-bs-toggle="drawer"
            data-bs-target="#navbarNav"
            aria-controls="navbarNav"
            aria-label="Toggle navigation"
          >
            <span className="navbar-toggler-icon" aria-hidden="true" />
          </button>
          <dialog
            className="drawer drawer-end"
            id="navbarNav"
            aria-labelledby="navbarNavLabel"
          >
            <div className="drawer-header">
              <h5 className="drawer-title" id="navbarNavLabel">
                Buycourse
              </h5>
              <button
                type="button"
                className="btn-close"
                data-bs-dismiss="drawer"
                aria-label="Close"
              />
            </div>
            <div className="drawer-body">
              <ul className="navbar-nav">
                <li className="nav-item">
                  <a className="nav-link active" aria-current="page" href="#">
                    Category
                  </a>
                </li>
                <li className="nav-item">
                  <a className="nav-link" href="#">
                    Community
                  </a>
                </li>
                <li className="nav-item">
                  <a className="nav-link" href="#">
                    Price
                  </a>
                </li>
                <li className="nav-item">
                  <a className="nav-link disabled" aria-disabled="true">
                    Contact us
                  </a>
                </li>
              </ul>
            </div>
          </dialog>
          <div>
            <ul>
              <li className="nav-item">
                <a className="nav-link disabled" aria-disabled="true">
                  <img style={{ height: 50, width: 50, paddingRight: 10 }}
                   src="https://cdn-icons-png.flaticon.com/128/16366/16366145.png" alt="" /> 
                   <h2 style={{ paddingTop: 10, color: "lavender" }}>BRIGHTMINDS</h2>

                </a>
              </li>
            </ul>
          </div>
        </div>
      </nav>


      </div>


    </div>
  )
}

export default Navbar
