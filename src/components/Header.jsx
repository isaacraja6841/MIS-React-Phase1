import { useEffect, useMemo, useRef, useState } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import logo from '../assets/img/logomid.png';

function Header() {
  const location = useLocation();
  const [open, setOpen] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [deviceOpen, setDeviceOpen] = useState(false);
  const [sideAmsOpen, setSideAmsOpen] = useState(false);
  const [sideOnboardingOpen, setSideOnboardingOpen] = useState(false);
  const [sideCredentialOpen, setSideCredentialOpen] = useState(false);
  const menuRef = useRef(null);
  const deviceRef = useRef(null);

  const lastLogin = useMemo(() => {
    const now = new Date();
    const pad = (num) => String(num).padStart(2, '0');
    const date = `${pad(now.getDate())}/${pad(now.getMonth() + 1)}/${now.getFullYear()}`;
    const time = `${pad(now.getHours())}:${pad(now.getMinutes())}:${pad(now.getSeconds())}`;
    return `Last Login Date : ${date} ${time}`;
  }, []);

  useEffect(() => {
    if (!open) {
      return undefined;
    }

    const handleClick = (event) => {
      if (menuRef.current && !menuRef.current.contains(event.target)) {
        setOpen(false);
      }
    };

    document.addEventListener('mousedown', handleClick);
    return () => document.removeEventListener('mousedown', handleClick);
  }, [open]);

  useEffect(() => {
    if (!deviceOpen) {
      return undefined;
    }

    const handleClick = (event) => {
      if (deviceRef.current && !deviceRef.current.contains(event.target)) {
        setDeviceOpen(false);
      }
    };

    document.addEventListener('mousedown', handleClick);
    return () => document.removeEventListener('mousedown', handleClick);
  }, [deviceOpen]);

  return (
    <>
      <header className="dashboard-header">
        <div className="container-fluid">
          <div className="row align-items-center">
            <div className="col-md-5 col-6">
              <div className="brand log-top-size">
                <Link to="/dashboard" aria-label="Go to Dashboard">
                  <img src={logo} alt="STTECH" />
                </Link>
              </div>
            </div>
            <div className="col-md-7 col-6 d-flex justify-content-end align-items-center flex-nowrap gap-4 header-right-items">
              <span className="last-login">{lastLogin}</span>
              <div className="device-wrap" ref={deviceRef}>
                <button
                  type="button"
                  className="device-trigger"
                  aria-haspopup="menu"
                  aria-expanded={deviceOpen}
                  onClick={() => setDeviceOpen((prev) => !prev)}
                >
                  Device INFO
                  <span className="caret bi bi-caret-down-fill" aria-hidden="true" />
                </button>
                <div className={`device-dropdown${deviceOpen ? ' open' : ''}`} role="menu">
                  <button type="button" className="dropdown-item" role="menuitem">Device A</button>
                  <button type="button" className="dropdown-item" role="menuitem">Device B</button>
                </div>
              </div>
              <div className="user-menu" ref={menuRef}>
                <button
                  type="button"
                  className="user-trigger"
                  aria-haspopup="menu"
                  aria-expanded={open}
                  onClick={() => setOpen((prev) => !prev)}
                >
                  <span className="user-icon material-icons" aria-hidden="true">person</span>
                  <span className="user-name">Sumith Admin</span>
                  <span className="caret bi bi-caret-down-fill" aria-hidden="true" />
                </button>
                <div className={`user-dropdown${open ? ' open' : ''}`} role="menu">
                  <button type="button" className="dropdown-item" role="menuitem">
                    <span className="item-icon" aria-hidden="true">
                      <span className="material-icons">account_circle</span>
                    </span>
                    <span className="item-text">Username</span>
                  </button>
                  <button type="button" className="dropdown-item" role="menuitem">
                    <span className="item-icon" aria-hidden="true">
                      <span className="material-icons">logout</span>
                    </span>
                    <span className="item-text">Logout</span>
                  </button>
                </div>
              </div>
              <button
                type="button"
                className="nav-toggle"
                aria-label="Open navigation menu"
                onClick={() => setMenuOpen(true)}
              >
                <span />
                <span />
                <span />
              </button>
            </div>
          </div>
        </div>
      </header>

      <div className="sub-header">
        <div className="container-fluid">
          <nav className="sub-nav">
            <NavLink to="/dashboard" className="sub-item icon-only" aria-label="Dashboard">
              <i className="bi bi-speedometer2" aria-hidden="true"></i>
            </NavLink>

            <div className={`sub-item has-sub${location.pathname.startsWith('/usercreation') ? ' active' : ''}`}>
              <span>AMS <i className="bi bi-chevron-down" aria-hidden="true"></i></span>
              <div className="sub-menu">
                <div className="sub-item has-sub">
                  <span className="sub-label">Onboarding <i className="bi bi-chevron-right" aria-hidden="true"></i></span>
                  <div className="sub-menu">
                    <NavLink to="/usercreation">User Creation</NavLink>
                    <NavLink to="/rolecreationupdation">Role Creation and Updation</NavLink>
                    <NavLink to="/partneronboard">Partner Onboard</NavLink>
                    <NavLink to="/partnerwisecommercial">Partnerwise Commercial Configuration</NavLink>
                    <NavLink to="/whitelabelcommercial">Whitelable - API Commercial Configuration</NavLink>
                    <NavLink to="/quotationmarker">Quoation-Marker</NavLink>
                    <NavLink to="/commercialbusiness">Commercial Business Configuration</NavLink>               
                    </div>
                </div>
                <div className="sub-item has-sub">
                  <span className="sub-label">Credential Config's <i className="bi bi-chevron-right" aria-hidden="true"></i></span>
                  <div className="sub-menu">
                    <NavLink to="/partnerwise-downline">Partnerwise Downline Agent</NavLink>
                    <NavLink to="/communicationchannel">Communication Channel Provider</NavLink>
                    <NavLink to="/channelcredentials">Channel Credentials</NavLink>
                  </div>
                </div>
              </div>
            </div>

            <div className="sub-item has-sub">
              <span>Master <i className="bi bi-chevron-down" aria-hidden="true"></i></span>
              <div className="sub-menu">
                <div className="sub-item has-sub">
                  <span className="sub-label">Onboarding <i className="bi bi-chevron-right" aria-hidden="true"></i></span>
                  <div className="sub-menu">
                    <NavLink to="/">User Creation</NavLink>
                    <NavLink to="/rolecreationupdation">Role Creation and Updation</NavLink>
                  </div>
                </div>
                <div className="sub-item has-sub">
                  <span className="sub-label">Credential Config's <i className="bi bi-chevron-right" aria-hidden="true"></i></span>
                  <div className="sub-menu">
                    <NavLink to="/">User Creation</NavLink>
                    <NavLink to="/">Communication Channel Provider</NavLink>
                  </div>
                </div>
              </div>
            </div>

            <div className="sub-item has-sub">
              <span>Billing <i className="bi bi-chevron-down" aria-hidden="true"></i></span>
              <div className="sub-menu">
                <div className="sub-item has-sub">
                  <span className="sub-label">Onboarding <i className="bi bi-chevron-right" aria-hidden="true"></i></span>
                  <div className="sub-menu">
                    <NavLink to="/">User Creation</NavLink>
                    <NavLink to="/rolecreationupdation">Role Creation and Updation</NavLink>
                  </div>
                </div>
                <div className="sub-item has-sub">
                  <span className="sub-label">Credential Config's <i className="bi bi-chevron-right" aria-hidden="true"></i></span>
                  <div className="sub-menu">
                    <NavLink to="/">User Creation</NavLink>
                    <NavLink to="/">Communication Channel Provider</NavLink>
                  </div>
                </div>
              </div>
            </div>
            <div className="sub-item has-sub">
              <span>Analytics <i className="bi bi-chevron-down" aria-hidden="true"></i></span>
              <div className="sub-menu">
                <div className="sub-item has-sub">
                  <span className="sub-label">Onboarding <i className="bi bi-chevron-right" aria-hidden="true"></i></span>
                  <div className="sub-menu">
                    <NavLink to="/">User Creation</NavLink>
                    <NavLink to="/rolecreationupdation">Role Creation and Updation</NavLink>
                  </div>
                </div>
                <div className="sub-item has-sub">
                  <span className="sub-label">Credential Config's <i className="bi bi-chevron-right" aria-hidden="true"></i></span>
                  <div className="sub-menu">
                    <NavLink to="/">User Creation</NavLink>
                    <NavLink to="/">Communication Channel Provider</NavLink>
                  </div>
                </div>
              </div>
            </div>
            <div className="sub-item has-sub">
              <span>Cache <i className="bi bi-chevron-down" aria-hidden="true"></i></span>
              <div className="sub-menu">
                <div className="sub-item has-sub">
                  <span className="sub-label">Onboarding <i className="bi bi-chevron-right" aria-hidden="true"></i></span>
                  <div className="sub-menu">
                    <NavLink to="/">User Creation</NavLink>
                    <NavLink to="/rolecreationupdation">Role Creation and Updation</NavLink>
                  </div>
                </div>
                <div className="sub-item has-sub">
                  <span className="sub-label">Credential Config's <i className="bi bi-chevron-right" aria-hidden="true"></i></span>
                  <div className="sub-menu">
                    <NavLink to="/">User Creation</NavLink>
                    <NavLink to="/">Communication Channel Provider</NavLink>
                  </div>
                </div>
              </div>
            </div>
            <div className="sub-item has-sub">
              <span>Support <i className="bi bi-chevron-down" aria-hidden="true"></i></span>
              <div className="sub-menu">
                <div className="sub-item has-sub">
                  <span className="sub-label">Onboarding <i className="bi bi-chevron-right" aria-hidden="true"></i></span>
                  <div className="sub-menu">
                    <NavLink to="/">User Creation</NavLink>
                    <NavLink to="/rolecreationupdation">Role Creation and Updation</NavLink>
                  </div>
                </div>
                <div className="sub-item has-sub">
                  <span className="sub-label">Credential Config's <i className="bi bi-chevron-right" aria-hidden="true"></i></span>
                  <div className="sub-menu">
                    <NavLink to="/">User Creation</NavLink>
                    <NavLink to="/">Communication Channel Provider</NavLink>
                  </div>
                </div>
              </div>
            </div>
            <div className="sub-item has-sub">
              <span>Patch Update <i className="bi bi-chevron-down" aria-hidden="true"></i></span>
              <div className="sub-menu">
                <div className="sub-item has-sub">
                  <span className="sub-label">Patch Update  <i className="bi bi-chevron-right" aria-hidden="true"></i></span>
                  <div className="sub-menu">
                    <Link to="/">User Creation</Link>
                    <Link to="/">Role Creation and Updation</Link>
                  </div>
                </div>
                <div className="sub-item has-sub">
                  <span className="sub-label">Credential Config's <i className="bi bi-chevron-right" aria-hidden="true"></i></span>
                  <div className="sub-menu">
                    <Link to="/">User Creation</Link>
                    <Link to="/">Communication Channel Provider</Link>
                  </div>
                </div>
              </div>
            </div>
          </nav>
        </div>
      </div>

      <div className={`side-menu${menuOpen ? ' open' : ''}`}>
        <button type="button" className="side-close" onClick={() => setMenuOpen(false)}>
          <span className="material-icons" aria-hidden="true">close</span>
        </button>
        <nav className="side-nav">
          <NavLink to="/dashboard" onClick={() => setMenuOpen(false)}>Dashboard</NavLink>

          <div className="side-item">
            <button
              type="button"
              className={`side-toggle${sideAmsOpen ? ' open' : ''}`}
              onClick={() => setSideAmsOpen((prev) => !prev)}
            >
              AMS <i className="bi bi-chevron-down" aria-hidden="true"></i>
            </button>
            <div className={`side-sub${sideAmsOpen ? ' open' : ''}`}>
              <div className="side-item">
                <button
                  type="button"
                  className={`side-toggle${sideOnboardingOpen ? ' open' : ''}`}
                  onClick={() => setSideOnboardingOpen((prev) => !prev)}
                >
                  Onboarding <i className="bi bi-chevron-right" aria-hidden="true"></i>
                </button>
                <div className={`side-sub${sideOnboardingOpen ? ' open' : ''}`}>
                  <NavLink to="/usercreation" onClick={() => setMenuOpen(false)}>User Creation</NavLink>
                  <NavLink to="/rolecreationupdation" onClick={() => setMenuOpen(false)}>Role Creation and Updation</NavLink>
                  <NavLink to="/partneronboard" onClick={() => setMenuOpen(false)}>Partner Onboard</NavLink>
                </div>
              </div>
              <div className="side-item">
                <button
                  type="button"
                  className={`side-toggle${sideCredentialOpen ? ' open' : ''}`}
                  onClick={() => setSideCredentialOpen((prev) => !prev)}
                >
                  Credential Config's <i className="bi bi-chevron-right" aria-hidden="true"></i>
                </button>
                <div className={`side-sub${sideCredentialOpen ? ' open' : ''}`}>
                  <NavLink to="/" onClick={() => setMenuOpen(false)}>User Creation</NavLink>
                  <NavLink to="/" onClick={() => setMenuOpen(false)}>Communication Channel Provider</NavLink>
                  <Link to="/" onClick={() => setMenuOpen(false)}>Communication Channel Provider</Link>
                </div>
              </div>
            </div>
          </div>
          <button type="button" className="side-toggle">
            Master <i className="bi bi-chevron-down" aria-hidden="true"></i>
          </button>
          <button type="button" className="side-toggle">
            Billing <i className="bi bi-chevron-down" aria-hidden="true"></i>
          </button>
          <button type="button" className="side-toggle">
            Analytics <i className="bi bi-chevron-down" aria-hidden="true"></i>
          </button>
          <button type="button" className="side-toggle">
            Cache <i className="bi bi-chevron-down" aria-hidden="true"></i>
          </button>
          <button type="button" className="side-toggle">
            Support <i className="bi bi-chevron-down" aria-hidden="true"></i>
          </button>
          <button type="button" className="side-toggle">
            Patch Update <i className="bi bi-chevron-down" aria-hidden="true"></i>
          </button>
        </nav>
      </div>
      {menuOpen && <button type="button" className="side-overlay" onClick={() => setMenuOpen(false)} />}
    </>
  );
}

export default Header;


