import { useEffect, useRef, useState } from 'react';
import { DayPicker } from 'react-day-picker';
import 'react-day-picker/dist/style.css';

function Dashboard() {
  const [activeTab, setActiveTab] = useState('Consolidated Sales');
  const [fromDate, setFromDate] = useState();
  const [toDate, setToDate] = useState();
  const [showFromPicker, setShowFromPicker] = useState(false);
  const [showToPicker, setShowToPicker] = useState(false);
  const fromRef = useRef(null);
  const toRef = useRef(null);

  useEffect(() => {
    const handleClick = (event) => {
      if (fromRef.current && !fromRef.current.contains(event.target)) {
        setShowFromPicker(false);
      }
      if (toRef.current && !toRef.current.contains(event.target)) {
        setShowToPicker(false);
      }
    };

    document.addEventListener('mousedown', handleClick);
    return () => document.removeEventListener('mousedown', handleClick);
  }, []);
  return (
    <>
      <section className="common-top-padding">
        <div className="container-fluid">
          <div className="row tabs-row">
            <div className="col-md-3">
              <div className='tab-sidebar'>
                <div className="tab-list">
                  {[
                    'Consolidated Sales',
                    'Current Day Sales',
                    'Billing',
                    'L2B',
                    'Partner Onboarding',
                    'Monthwise Transaction',
                    'Monthwise API IN / OUT',
                    'APIwise Booking',
                    'AIR Reprice',
                    'Air Meta Analytics',
                  ].map((label) => (
                    <button
                      key={label}
                      type="button"
                      className={`tab-item${activeTab === label ? ' active' : ''}`}
                      onClick={() => setActiveTab(label)}
                    >
                      <span>{label}</span>
                    </button>
                  ))}
                </div>
              </div>
            </div>
            <div className="col-md-9">
              <div className='tab-content-panel'>
                <div className={`tab-panel${activeTab === 'Consolidated Sales' ? ' active' : ''}`}>
                  <div className='form-section'>
                    <div className="row align-items-end">
                      <div className="col-md-3">
                        <label className="form-label custom-label">Clients</label>
                        <select className="form-control custom-input">
                          <option>All</option>
                        </select>
                      </div>
                      <div className="col-md-3">
                        <label className="form-label custom-label">Products</label>
                        <select className="form-control custom-input">
                          <option>Airline</option>
                        </select>
                      </div>
                      <div className="col-md-2">
                        <label className="form-label custom-label">From Date</label>
                        <div className="date-field" ref={fromRef}>
                          <span className="date-icon bi bi-calendar-event" aria-hidden="true"></span>
                          <input
                            type="text"
                            readOnly
                            className="form-control custom-input"
                            placeholder="Select date"
                            value={fromDate ? fromDate.toLocaleDateString() : ''}
                            onClick={() => setShowFromPicker((prev) => !prev)}
                          />
                          {showFromPicker && (
                            <div className="date-popover">
                              <DayPicker mode="single" selected={fromDate} onSelect={(date) => {
                                setFromDate(date);
                                setShowFromPicker(false);
                              }} />
                            </div>
                          )}
                        </div>
                      </div>

                      <div className="col-md-2">
                        <label className="form-label custom-label">To Date</label>
                        <div className="date-field" ref={toRef}>
                          <span className="date-icon bi bi-calendar-event" aria-hidden="true"></span>
                          <input
                            type="text"
                            readOnly
                            className="form-control custom-input"
                            placeholder="Select date"
                            value={toDate ? toDate.toLocaleDateString() : ''}
                            onClick={() => setShowToPicker((prev) => !prev)}
                          />
                          {showToPicker && (
                            <div className="date-popover">
                              <DayPicker mode="single" selected={toDate} onSelect={(date) => {
                                setToDate(date);
                                setShowToPicker(false);
                              }} />
                            </div>
                          )}
                        </div>
                      </div>
                      <div className="col-md-2">
                        <button className="btn custom-submit-btn w-100" type="button">Submit</button>
                      </div>
                    </div>
                  </div>
                </div>

                <div className={`tab-panel${activeTab === 'Current Day Sales' ? ' active' : ''}`}>
                  <div className='form-section'>
                    <div className="row align-items-end">
                      <div className="col-md-3">
                        <label className="form-label custom-label">Clients</label>
                        <select className="form-control custom-input">
                          <option>All</option>
                        </select>
                      </div>
                      <div className="col-md-2">
                        <button className="btn custom-submit-btn w-100" type="button">Submit</button>
                      </div>
                    </div>
                  </div>
                  <div className='form-section'>
                    <div className='row'>
                      <div className="col-md-6 col-12">
                        <h4>Graph1</h4>
                      </div>
                      <div className="col-md-6 col-12">
                        <h4>Graph2</h4>
                      </div>
                    </div>
                  </div>
                </div>

                <div className={`tab-panel${activeTab === 'Billing' ? ' active' : ''}`}>
                  <div className='form-section'>
                    <div className="row align-items-end">
                      <div className="col-md-3">
                        <label className="form-label custom-label">Clients</label>
                        <select className="form-control custom-input">
                          <option>All</option>
                        </select>
                      </div>
                      <div className="col-md-3">
                        <label className="form-label custom-label">Month</label>
                        <select className="form-control custom-input">
                          <option>Airline</option>
                          <option>Airline</option>
                        </select>
                      </div>
                      <div className="col-md-3">
                        <label className="form-label custom-label">Year</label>
                        <select className="form-control custom-input">
                          <option>Airline</option>
                        </select>
                      </div>
                      <div className="col-md-2">
                        <button className="btn custom-submit-btn w-100" type="button">Submit</button>
                      </div>
                    </div>
                  </div>
                </div>

                <div className={`tab-panel${activeTab === 'L2B' ? ' active' : ''}`}>
                  <div className='form-section'>
                    <div className="row align-items-end">
                      <div className="col-md-3">
                        <label className="form-label custom-label">Clients</label>
                        <select className="form-control custom-input">
                          <option>All</option>
                        </select>
                      </div>
                      <div className="col-md-3">
                        <label className="form-label custom-label">Date</label>
                        <div className="date-field" ref={fromRef}>
                          <span className="date-icon bi bi-calendar-event" aria-hidden="true"></span>
                          <input
                            type="text"
                            readOnly
                            className="form-control custom-input"
                            placeholder="Select date"
                            value={fromDate ? fromDate.toLocaleDateString() : ''}
                            onClick={() => setShowFromPicker((prev) => !prev)}
                          />
                          {showFromPicker && (
                            <div className="date-popover">
                              <DayPicker mode="single" selected={fromDate} onSelect={(date) => {
                                setFromDate(date);
                                setShowFromPicker(false);
                              }} />
                            </div>
                          )}
                        </div>
                      </div>
                      <div className="col-md-2">
                        <button className="btn custom-submit-btn w-100" type="button">Submit</button>
                      </div>
                    </div>
                  </div>
                </div>

                <div className={`tab-panel${activeTab === 'Partner Onboarding' ? ' active' : ''}`}>
                  <div className='form-section'>
                    <div className="row align-items-end">
                      <div className="col-md-3">
                        <label className="form-label custom-label">Clients</label>
                        <select className="form-control custom-input">
                          <option>All</option>
                        </select>
                      </div>
                      <div className="col-md-3">
                        <label className="form-label custom-label">Month</label>
                        <select className="form-control custom-input">
                          <option>Airline</option>
                          <option>Airline</option>
                        </select>
                      </div>
                      <div className="col-md-3">
                        <label className="form-label custom-label">Year</label>
                        <select className="form-control custom-input">
                          <option>Airline</option>
                        </select>
                      </div>
                      <div className="col-md-2">
                        <button className="btn custom-submit-btn w-100" type="button">Submit</button>
                      </div>
                    </div>
                  </div>
                  <div className='form-section'>
                    <div className='row'>
                      <div className='col-md-12'>
                        <div className="graph-card">
                          <div className="graph-toolbar">
                            <i className="bi bi-plus" aria-hidden="true"></i>
                            <i className="bi bi-dash" aria-hidden="true"></i>
                            <i className="bi bi-zoom-in" aria-hidden="true"></i>
                            <i className="bi bi-zoom-out" aria-hidden="true"></i>
                            <i className="bi bi-hand-index" aria-hidden="true"></i>
                            <i className="bi bi-house" aria-hidden="true"></i>
                          </div>
                          <div className="graph-body">
                            <span className="y-title">Monthwise Partner Onboard</span>
                            <svg viewBox="0 0 900 260" className="graph-svg" aria-hidden="true">
                              <g className="grid">
                                <line x1="60" y1="20" x2="860" y2="20" />
                                <line x1="60" y1="70" x2="860" y2="70" />
                                <line x1="60" y1="120" x2="860" y2="120" />
                                <line x1="60" y1="170" x2="860" y2="170" />
                                <line x1="60" y1="220" x2="860" y2="220" />
                              </g>
                              <g className="axis">
                                <line x1="60" y1="20" x2="60" y2="220" />
                                <line x1="60" y1="220" x2="860" y2="220" />
                              </g>
                              <g className="line">
                                <path d="M120 220 L220 220 L320 220 L420 220 L520 220 L620 220 L720 220 L820 220" />
                              </g>
                              <g className="points">
                                <rect x="112" y="212" width="16" height="16" rx="4" />
                                <rect x="212" y="212" width="16" height="16" rx="4" />
                                <rect x="312" y="212" width="16" height="16" rx="4" />
                                <rect x="412" y="212" width="16" height="16" rx="4" />
                                <rect x="512" y="212" width="16" height="16" rx="4" />
                                <rect x="612" y="212" width="16" height="16" rx="4" />
                                <rect x="712" y="212" width="16" height="16" rx="4" />
                                <rect x="812" y="212" width="16" height="16" rx="4" />
                              </g>
                              <g className="labels">
                                <text x="108" y="248">Retailer</text>
                                <text x="198" y="248">Distributor</text>
                                <text x="316" y="248">API</text>
                                <text x="392" y="248">Pure Whitelabel</text>
                                <text x="522" y="248">Whitelabel</text>
                                <text x="612" y="248">Pure White DL</text>
                                <text x="732" y="248">White DL</text>
                              </g>
                            </svg>
                            <div className="graph-legend">
                              <span><i className="bi bi-circle-fill"></i> Onboard Partner's</span>
                              <span><i className="bi bi-circle-fill green"></i> Business Partner's</span>
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>

                <div className={`tab-panel${activeTab === 'Monthwise Transaction' ? ' active' : ''}`}>
                  <div className='form-section'>
                    <div className="row align-items-end">
                      <div className="col-md-3">
                        <label className="form-label custom-label">Clients</label>
                        <select className="form-control custom-input">
                          <option>All</option>
                        </select>
                      </div>
                      <div className="col-md-3">
                        <label className="form-label custom-label">Products</label>
                        <select className="form-control custom-input">
                          <option>Products</option>
                        </select>
                      </div>
                      <div className="col-md-2">
                        <label className="form-label custom-label">Month</label>
                        <select className="form-control custom-input">
                          <option>Month</option>
                        </select>
                      </div>
                      <div className="col-md-2">
                        <label className="form-label custom-label">Year</label>
                        <select className="form-control custom-input">
                          <option>Month</option>
                        </select>
                      </div>
                      <div className="col-md-2">
                        <button className="btn custom-submit-btn w-100" type="button">Submit</button>
                      </div>
                    </div>
                  </div>
                </div>

                <div className={`tab-panel${activeTab === 'Monthwise API IN / OUT' ? ' active' : ''}`}>
                  <div className='form-section'>
                    <div className="row align-items-end">
                      <div className="col-md-4">
                        <label className="form-label custom-label">Clients</label>
                        <select className="form-control custom-input">
                          <option>All</option>
                        </select>
                      </div>
                      <div className="col-md-3">
                        <label className="form-label custom-label">Month</label>
                        <select className="form-control custom-input">
                          <option>Airline</option>
                          <option>Airline</option>
                        </select>
                      </div>
                      <div className="col-md-3">
                        <label className="form-label custom-label">Year</label>
                        <select className="form-control custom-input">
                          <option>Airline</option>
                        </select>
                      </div>
                      <div className="col-md-2">
                        <button className="btn custom-submit-btn w-100" type="button">Submit</button>
                      </div>
                    </div>
                  </div>
                </div>

                <div className={`tab-panel${activeTab === 'APIwise Booking' ? ' active' : ''}`}>
                  <div className='form-section'>
                    <div className="row align-items-end">
                      <div className="col-md-3">
                        <label className="form-label custom-label">Clients</label>
                        <select className="form-control custom-input">
                          <option>All</option>
                        </select>
                      </div>
                      <div className="col-md-3">
                        <label className="form-label custom-label">Products</label>
                        <select className="form-control custom-input">
                          <option>Airline</option>
                        </select>
                      </div>
                      <div className="col-md-2">
                        <label className="form-label custom-label">From Date</label>
                        <div className="date-field" ref={fromRef}>
                          <span className="date-icon bi bi-calendar-event" aria-hidden="true"></span>
                          <input
                            type="text"
                            readOnly
                            className="form-control custom-input"
                            placeholder="Select date"
                            value={fromDate ? fromDate.toLocaleDateString() : ''}
                            onClick={() => setShowFromPicker((prev) => !prev)}
                          />
                          {showFromPicker && (
                            <div className="date-popover">
                              <DayPicker mode="single" selected={fromDate} onSelect={(date) => {
                                setFromDate(date);
                                setShowFromPicker(false);
                              }} />
                            </div>
                          )}
                        </div>
                      </div>

                      <div className="col-md-2">
                        <label className="form-label custom-label">To Date</label>
                        <div className="date-field" ref={toRef}>
                          <span className="date-icon bi bi-calendar-event" aria-hidden="true"></span>
                          <input
                            type="text"
                            readOnly
                            className="form-control custom-input"
                            placeholder="Select date"
                            value={toDate ? toDate.toLocaleDateString() : ''}
                            onClick={() => setShowToPicker((prev) => !prev)}
                          />
                          {showToPicker && (
                            <div className="date-popover">
                              <DayPicker mode="single" selected={toDate} onSelect={(date) => {
                                setToDate(date);
                                setShowToPicker(false);
                              }} />
                            </div>
                          )}
                        </div>
                      </div>
                      <div className="col-md-2">
                        <button className="btn custom-submit-btn w-100" type="button">Submit</button>
                      </div>
                    </div>
                  </div>
                </div>

                <div className={`tab-panel${activeTab === 'AIR Reprice' ? ' active' : ''}`}>
                  <div className='form-section'>
                    <div className="row align-items-end">
                      <div className="col-md-3">
                        <label className="form-label custom-label">Clients</label>
                        <select className="form-control custom-input">
                          <option>All</option>
                        </select>
                      </div>
                      <div className="col-md-3">
                        <label className="form-label custom-label">Partner</label>
                        <input type="text" className="form-control custom-input" placeholder="Enter air price" />
                      </div>
                      <div className="col-md-2">
                        <label className="form-label custom-label">From Date</label>
                        <div className="date-field" ref={fromRef}>
                          <span className="date-icon bi bi-calendar-event" aria-hidden="true"></span>
                          <input
                            type="text"
                            readOnly
                            className="form-control custom-input"
                            placeholder="Select date"
                            value={fromDate ? fromDate.toLocaleDateString() : ''}
                            onClick={() => setShowFromPicker((prev) => !prev)}
                          />
                          {showFromPicker && (
                            <div className="date-popover">
                              <DayPicker mode="single" selected={fromDate} onSelect={(date) => {
                                setFromDate(date);
                                setShowFromPicker(false);
                              }} />
                            </div>
                          )}
                        </div>
                      </div>

                      <div className="col-md-2">
                        <label className="form-label custom-label">To Date</label>
                        <div className="date-field" ref={toRef}>
                          <span className="date-icon bi bi-calendar-event" aria-hidden="true"></span>
                          <input
                            type="text"
                            readOnly
                            className="form-control custom-input"
                            placeholder="Select date"
                            value={toDate ? toDate.toLocaleDateString() : ''}
                            onClick={() => setShowToPicker((prev) => !prev)}
                          />
                          {showToPicker && (
                            <div className="date-popover">
                              <DayPicker mode="single" selected={toDate} onSelect={(date) => {
                                setToDate(date);
                                setShowToPicker(false);
                              }} />
                            </div>
                          )}
                        </div>
                      </div>
                      <div className="col-md-2">
                        <button className="btn custom-submit-btn w-100" type="button">Submit</button>
                      </div>
                    </div>
                  </div>
                </div>
                <div className={`tab-panel${activeTab === 'Air Meta Analytics' ? ' active' : ''}`}>
                  <div className='form-section'>
                    <div className="row align-items-end">
                      <div className="col-md-3">
                        <label className="form-label custom-label">Clients</label>
                        <select className="form-control custom-input">
                          <option>All</option>
                        </select>
                      </div>
                      <div className="col-md-2">
                        <button className="btn custom-submit-btn w-100" type="button">Submit</button>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
      <div>
      </div>
    </>
  );
}

export default Dashboard;
