import "./index.css";
import Brand_Logo from "../../assets/img/pink-logo-login.png";
import { NavLink, useLocation } from "react-router-dom";
import { useState } from "react";

function Navbar() {
  const location = useLocation();
  const [isCollapsed, setIsCollapsed] = useState(true);

  const handleToggle = () => {
    setIsCollapsed(!isCollapsed);
  };

  return (
    <>
      <nav className="navbar navbar-expand-lg navbar-main-container sticky-top">
        <div className="container container-fluid">
          <div className="navbar-img">
            <NavLink className="navbar-brand" to={"/"}>
              <img src={Brand_Logo} alt="Brand-Logo" className="navbar-logo" />
            </NavLink>
          </div>
          <button
            className={`navbar-toggle ${isCollapsed ? "collapsed" : "x"}`}
            type="button"
            onClick={handleToggle}
            // data-bs-toggle="collapse"
            // data-bs-target="#navbarNav"
            // aria-controls="navbarNav"
            aria-expanded={!isCollapsed}
            aria-label="Toggle navigation"
          >
            <span className="icon-bar"></span>
            <span className="icon-bar"></span>
            <span className="icon-bar"></span>
          </button>
          <div className={`collapse navbar-collapse ${!isCollapsed ? "show" : ""}`} id="navbarNav">
            <ul className="navbar-nav ms-auto gap-3 navbar-links">
              <li className="nav-item">
                <NavLink
                  to="/"
                  end
                  className={({ isActive }) =>
                    `nav-item-alter-1 ${isActive ? "active-nav" : ""}`
                  }
                >
                  <span className="nav-link nav-item-alter">Home</span>
                </NavLink>
              </li>

              <li className="nav-item">
                <NavLink
                  to={"/about-us"}
                  className={({ isActive }) =>
                    `nav-item-alter-1 ${isActive ? "active-nav" : ""}`
                  } 
                >
                  <span className="nav-link nav-item-alter">About Us</span>
                </NavLink>
              </li>
              <li className="nav-item">
                <NavLink
                  to={"/celebrity-pink"}
                  className={({ isActive }) =>
                    `nav-item-alter-1 ${isActive ? "active-nav" : ""}`
                  }
                >
                  <span className="nav-link nav-item-alter">
                    Pink Celebrity
                  </span>
                </NavLink>
              </li>
              <li className="nav-item">
                <NavLink
                  to={"/ads-pink"}
                  className={({ isActive }) =>
                    `nav-item-alter-1 ${isActive ? "active-nav" : ""}`
                  }
                >
                  <span className="nav-link nav-item-alter">Pink Ads</span>
                </NavLink>
              </li>
              <li className="nav-item">
                <NavLink
                  to={"/healthcare-pink"}
                  className={({ isActive }) =>
                    `nav-item-alter-1 ${isActive ? "active-nav" : ""}`
                  }
                >
                  <span className="nav-link nav-item-alter">
                    Pink Healthcare
                  </span>
                </NavLink>
              </li>
              <li className="navbar-dropdown nav-item">
                <NavLink
                  to="#"
                  className={`nav-item-alter-1 ${
                    location.pathname.startsWith("/gallery") ? "active-nav" : ""
                  }`}
                >
                  <span className="nav-link nav-item-alter">
                    Gallery{" "}
                    <i
                      className="fa-solid fa-chevron-down"
                      style={{ fontSize: "12px" }}
                    ></i>
                  </span>
                </NavLink>

                <div className="dropdown">
                  <NavLink
                    to="/gallery/photo"
                    className={({ isActive }) =>
                      `gallery-drop ${isActive ? "active-nav" : ""}`
                    }
                  >
                    <i className="fa-solid fa-image"></i> <span>Photo</span>
                  </NavLink>

                  <NavLink
                    to="/gallery/video"
                    className={({ isActive }) =>
                      `gallery-drop ${isActive ? "active-nav" : ""}`
                    }
                  >
                    <i className="fa-solid fa-video"></i> <span>Videos</span>
                  </NavLink>

                  <NavLink
                    to="/gallery/media"
                    className={({ isActive }) =>
                      `gallery-drop ${isActive ? "active-nav" : ""}`
                    }
                  >
                    <i className="fa-brands fa-medium"></i>{" "}
                    <span>Media Releases</span>
                  </NavLink>
                </div>
              </li>

              <li className="nav-item">
                <NavLink
                  to={"/contact-us"}
                  className={({ isActive }) =>
                    `nav-item-alter-1 ${isActive ? "active-nav" : ""}`
                  }
                >
                  <span className="nav-link nav-item-alter">Contact Us</span>
                </NavLink>
              </li>
            </ul>
          </div>
        </div>
      </nav>
    </>
  );
}

export default Navbar;
