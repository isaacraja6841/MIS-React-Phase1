import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import logo from '../assets/img/logomid.png';

function Login() {
  const [showForgot, setShowForgot] = useState(false);
  const [showOtp, setShowOtp] = useState(false);
  const [showChange, setShowChange] = useState(false);
  const [showRemember, setShowRemember] = useState(false);
  const [otpSeconds, setOtpSeconds] = useState(17);
  const [captchaCode, setCaptchaCode] = useState('7 10 5 4 11 2');
  const navigate = useNavigate();

  useEffect(() => {
    if (!showOtp) {
      return undefined;
    }

    setOtpSeconds(17);
    const timerId = setInterval(() => {
      setOtpSeconds((prev) => (prev > 0 ? prev - 1 : 0));
    }, 1000);

    return () => clearInterval(timerId);
  }, [showOtp]);

  const otpTimeLabel = `00:${String(otpSeconds).padStart(2, '0')}`;

  const refreshCaptcha = () => {
    const next = Array.from({ length: 6 }, () => Math.floor(Math.random() * 10) + 1);
    setCaptchaCode(next.join(' '));
  };

  return (
    <div className="login-page">
      <div className="login-card">
        <section className="login-hero" aria-hidden="true">
          <div className="welcome-vertical">Welcome</div>
          <div className="device-illustration">
            <svg viewBox="0 0 420 260" role="img" aria-label="Dashboard illustration">
              <defs>
                <linearGradient id="screen" x1="0" y1="0" x2="1" y2="1">
                  <stop offset="0%" stopColor="#f3fdff" />
                  <stop offset="100%" stopColor="#d7f3f7" />
                </linearGradient>
                <linearGradient id="accent" x1="0" y1="0" x2="1" y2="1">
                  <stop offset="0%" stopColor="#4dd3d0" />
                  <stop offset="100%" stopColor="#2cb4b1" />
                </linearGradient>
              </defs>
              <g transform="translate(20 30)">
                <rect x="30" y="20" width="310" height="190" rx="18" fill="#ffffff" />
                <rect x="45" y="35" width="280" height="150" rx="14" fill="url(#screen)" />
                <rect x="80" y="65" width="110" height="70" rx="10" fill="#ffffff" />
                <rect x="205" y="65" width="90" height="18" rx="9" fill="#ffffff" />
                <rect x="205" y="95" width="70" height="12" rx="6" fill="#ffffff" />
                <rect x="80" y="145" width="210" height="10" rx="5" fill="#ffffff" />
                <rect x="80" y="163" width="170" height="10" rx="5" fill="#ffffff" />
                <rect x="80" y="181" width="140" height="10" rx="5" fill="#ffffff" />
                <g transform="translate(98 76)">
                  <rect x="0" y="38" width="12" height="20" rx="4" fill="url(#accent)" />
                  <rect x="20" y="26" width="12" height="32" rx="4" fill="url(#accent)" />
                  <rect x="40" y="16" width="12" height="42" rx="4" fill="url(#accent)" />
                </g>
                <rect x="0" y="212" width="370" height="22" rx="11" fill="#e9f6f8" />
              </g>
            </svg>
          </div>
        </section>

        <section className="login-form">
          <div className="login-logo">
            <img src={logo} alt="STTECH" />
          </div>
          {!showForgot && !showOtp && !showChange && !showRemember ? (
            <form>
              <label className="input-field">
                <span>Username</span>
                <div className="input-row">
                  <input type="text" placeholder="Enter username" onkeypress="return ForKeysPress(event,4,false);" maxLength={10} id="txtuserName" />
                  <svg viewBox="0 0 24 24" aria-hidden="true">
                    <path d="M12 12a4 4 0 1 0-4-4 4 4 0 0 0 4 4zm0 2c-4.4 0-8 2-8 4.5V20h16v-1.5C20 16 16.4 14 12 14z" />
                  </svg>
                </div>
              </label>

              <label className="input-field">
                <span>Password</span>
                <div className="input-row">
                  <input type="password" placeholder="Enter password" />
                  <svg viewBox="0 0 24 24" aria-hidden="true">
                    <path d="M17 9h-1V7a4 4 0 0 0-8 0v2H7a2 2 0 0 0-2 2v7a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2v-7a2 2 0 0 0-2-2zm-7-2a2 2 0 0 1 4 0v2h-4z" />
                  </svg>
                </div>
              </label>

              <button type="button" className="login-button" onClick={() => setShowOtp(true)}>Login</button>
              <div className="help-links">
                <button type="button" className="text-link" onClick={() => setShowForgot(true)}>Forgot Password</button>
              </div>
            </form>
          ) : showForgot ? (
            <form className="forgot-form">
              <h2>Forgot Password ?</h2>

              <label className="input-field">
                <span>Mobile Number</span>
                <div className="input-row">
                  <input type="text" placeholder="Mobile Number" />
                  <svg viewBox="0 0 24 24" aria-hidden="true">
                    <path d="M7 2h10a2 2 0 0 1 2 2v16a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2zm5 18a1.2 1.2 0 1 0-1.2-1.2A1.2 1.2 0 0 0 12 20z" />
                  </svg>
                </div>
              </label>

              <label className="input-field">
                <span>Email Address</span>
                <div className="input-row">
                  <input type="email" placeholder="Email Address" />
                  <svg viewBox="0 0 24 24" aria-hidden="true">
                    <path d="M4 6h16a2 2 0 0 1 2 2v8a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2zm0 2v.2l8 4.8 8-4.8V8z" />
                  </svg>
                </div>
              </label>

              <label className="input-field">
                <span>Captcha</span>
                <div className="captcha-row">
                  <input type="text" placeholder="Enter Captcha" />
                  <div className="captcha-code">{captchaCode}</div>
                  <button type="button" className="captcha-refresh" aria-label="Refresh captcha" onClick={refreshCaptcha}>
                    <svg viewBox="0 0 24 24" aria-hidden="true">
                      <path d="M17.65 6.35A7.95 7.95 0 0 0 12 4V1L7 6l5 5V7a5 5 0 1 1-5 5H5a7 7 0 1 0 12.65-4.65z" />
                    </svg>
                  </button>
                </div>
              </label>

              <div className="forgot-actions">
                <button type="button" className="btn-secondary" onClick={() => setShowForgot(false)}>Cancel</button>
                <button type="submit" className="btn-primary">Submit</button>
              </div>
            </form>
          ) : showOtp ? (
            <div className="otp-panel">
              <div className="otp-header">
                <h2>Login Authentication</h2>
              </div>
              <div className="otp-body">
                <div className="otp-icon" aria-hidden="true">
                  <svg viewBox="0 0 24 24">
                    <path d="M12 1a5 5 0 0 0-5 5v3H6a2 2 0 0 0-2 2v8a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-8a2 2 0 0 0-2-2h-1V6a5 5 0 0 0-5-5zm-3 8V6a3 3 0 0 1 6 0v3z" />
                  </svg>
                </div>
                <h3>Enter OTP to Login</h3>
                <p>
                  An OTP has been sent to your registered mobile number. Please enter the
                  received OTP to login.
                </p>
                <span className="otp-timer">Resend OTP in : {otpTimeLabel}</span>

                <label className="input-field otp-field">
                  <span>One Time Password (OTP)</span>
                  <div className="input-row">
                    <input type="text" placeholder="Enter OTP" />
                  </div>
                </label>
              </div>
              <div className="otp-actions">
                <button type="button" className="btn-secondary" onClick={() => setShowOtp(false)}>Back</button>
                <button
                  type="button"
                  className="btn-primary"
                  onClick={() => {
                    setShowOtp(false);
                    setShowChange(true);
                  }}
                >
                  Proceed
                </button>
              </div>
            </div>
          ) : showRemember ? (
            <div className="remember-panel">
              <div className="remember-body">
                <label className="remember-checkbox">
                  <input type="checkbox" defaultChecked />
                  <span>I want to remember this Device</span>
                </label>
                <p className="remember-note">
                  <strong>NOTE :</strong> If you do not remember this device, We will ask you for a One-Time
                  password next time you log in from this device.
                </p>
              </div>
              <div className="remember-actions">
                <button type="button" className="btn-primary" onClick={() => navigate('/dashboard')}>
                  Continue
                </button>
              </div>
            </div>
          ) : (
            <form className="change-form">
              <h2>Change Password</h2>

              <label className="input-field">
                <span>Old Password *</span>
                <div className="input-row">
                  <input type="password" placeholder="Old Password" className='' />
                </div>
              </label>

              <label className="input-field">
                <span>New Password *</span>
                <div className="input-row">
                  <input type="password" placeholder="New Password" />
                </div>
              </label>

              <label className="input-field">
                <span>Confirm Password *</span>
                <div className="input-row">
                  <input type="password" placeholder="Confirm Password" />
                </div>
              </label>

              <div className="forgot-actions">
                <button type="button" className="btn-secondary" onClick={() => setShowChange(false)}>Cancel</button>
                <button
                  type="button"
                  className="btn-primary"
                  onClick={() => {
                    setShowChange(false);
                    setShowRemember(true);
                  }}
                >
                  Submit
                </button>
              </div>

              <p className="policy-text">
                <span className='policy-textstyle'>Policy: </span> Password should be a combination of lowercase &amp; uppercase characters,
                numeric(0-9) and special characters and set minimum 8 to 20 characters.
              </p>
            </form>
          )}
        </section>
      </div>
    </div>
  );
}

export default Login;
