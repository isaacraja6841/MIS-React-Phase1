
import { useState } from "react";

function WhitelabelCommercial() {
    const [commercialRows, setCommercialRows] = useState([1]);
    const [docRows, setDocRows] = useState([]);
    const [segmentRows, setSegmentRows] = useState([1]);

    return (
        <>
            <section className="common-top-padding">
                <div className="container-fluid">
                    <div className="row">
                        <div className="col-md-12">
                            <h4 className="user-admin-style mb-0">WHITELABEL - API Commercial Configuration</h4>
                        </div>
                    </div>

                    <div className="custom-card-style mt-3">
                        <div className="row g-3 align-items-end">
                            <div className="col-lg-4 col-md-3 col-12">
                                <label className="form-label custom-label">
                                    Clients <span className="text-danger">*</span>
                                </label>
                                <select className="form-control custom-input">
                                    <option value="">Select Bill Type</option>
                                    <option value="prepaid">Prepaid</option>
                                    <option value="postpaid">Postpaid</option>
                                </select>
                            </div>
                            <div className="col-lg-4 col-md-3 col-12">
                                <label className="form-label custom-label">
                                    Type <span className="text-danger">*</span>
                                </label>
                                <select className="form-control custom-input">
                                    <option value="">Select Bill Type</option>
                                    <option value="prepaid">Prepaid</option>
                                    <option value="postpaid">Postpaid</option>
                                </select>
                            </div>
                            <div className="col-lg-3 col-md-3 col-12">
                                <label className="form-label custom-label">
                                    Partner <span className="text-danger">*</span>
                                </label>
                                <select className="form-control custom-input">
                                    <option value="">Select Bill Type</option>
                                    <option value="prepaid">Prepaid</option>
                                    <option value="postpaid">Postpaid</option>
                                </select>
                            </div>
                            <div className="col-lg-1 col-md-2 col-12 d-flex justify-content-lg-end">
                                <button type="button" className="btn add-user-new-btn w-100">
                                    Submit
                                </button>
                            </div>
                        </div>
                    </div>

                    <div className="custom-card-style mt-3">
                        <div className="whitelabel-card">
                            <h4 class="company-config">Company Configuration</h4>
                            <div className="accordion" id="wlBusinessAccordion">
                                <div className="accordion-item">
                                    <h2 className="accordion-header" id="wlBusinessHeading">
                                        <button
                                            className="accordion-button"
                                            type="button"
                                            data-bs-toggle="collapse"
                                            data-bs-target="#wlBusinessCollapse"
                                            aria-expanded="true"
                                            aria-controls="wlBusinessCollapse"
                                        >
                                            Business Model
                                        </button>
                                    </h2>
                                    <div
                                        id="wlBusinessCollapse"
                                        className="accordion-collapse collapse show"
                                        aria-labelledby="wlBusinessHeading"
                                    >
                                        <div className="accordion-body">
                                            <div className="row">
                                                <div className="col-md-12">
                                                    <div className="business-model-row d-flex gap-3 mt-2">
                                                        <div className="form-check">
                                                            <input className="form-check-input" type="checkbox" id="wl-bm-b2b" />
                                                            <label className="form-check-label" htmlFor="wl-bm-b2b">B2B</label>
                                                        </div>
                                                        <div className="form-check">
                                                            <input className="form-check-input" type="checkbox" id="wl-bm-b2c" />
                                                            <label className="form-check-label" htmlFor="wl-bm-b2c">B2C</label>
                                                        </div>
                                                        <div className="form-check">
                                                            <input className="form-check-input" type="checkbox" id="wl-bm-b2e" />
                                                            <label className="form-check-label" htmlFor="wl-bm-b2e">B2E</label>
                                                        </div>
                                                        <div className="form-check">
                                                            <input className="form-check-input" type="checkbox" id="wl-bm-b2b-b2c" />
                                                            <label className="form-check-label" htmlFor="wl-bm-b2b-b2c">B2B &amp; B2C</label>
                                                        </div>
                                                        <div className="form-check">
                                                            <input className="form-check-input" type="checkbox" id="wl-bm-b2c-b2e" />
                                                            <label className="form-check-label" htmlFor="wl-bm-b2c-b2e">B2C &amp; B2E</label>
                                                        </div>
                                                    </div>
                                                </div>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            </div>
                            <div className="accordion mt-3" id="wlLoginAccordion">
                                <div className="accordion-item">
                                    <h2 className="accordion-header" id="wlLoginHeading">
                                        <button
                                            className="accordion-button collapsed"
                                            type="button"
                                            data-bs-toggle="collapse"
                                            data-bs-target="#wlLoginCollapse"
                                            aria-expanded="false"
                                            aria-controls="wlLoginCollapse"
                                        >
                                            Login
                                        </button>
                                    </h2>
                                    <div
                                        id="wlLoginCollapse"
                                        className="accordion-collapse collapse"
                                        aria-labelledby="wlLoginHeading"
                                    >
                                        <div className="accordion-body">
                                            <div className="row">
                                                <div className="col-md-12">
                                                    <div className="business-model-row d-flex gap-3 mt-2">
                                                        <div className="form-check">
                                                            <input className="form-check-input" type="checkbox" id="wl-login-retailer" />
                                                            <label className="form-check-label" htmlFor="wl-login-retailer">RETAILER</label>
                                                        </div>
                                                        <div className="form-check">
                                                            <input className="form-check-input" type="checkbox" id="wl-login-distributor" />
                                                            <label className="form-check-label" htmlFor="wl-login-distributor">DISTRIBUTOR</label>
                                                        </div>
                                                        <div className="form-check">
                                                            <input className="form-check-input" type="checkbox" id="wl-login-supplier" />
                                                            <label className="form-check-label" htmlFor="wl-login-supplier">SUPPLIER</label>
                                                        </div>
                                                        <div className="form-check">
                                                            <input className="form-check-input" type="checkbox" id="wl-login-sales" />
                                                            <label className="form-check-label" htmlFor="wl-login-sales">SALES</label>
                                                        </div>
                                                        <div className="form-check">
                                                            <input className="form-check-input" type="checkbox" id="wl-login-whitelabel" />
                                                            <label className="form-check-label" htmlFor="wl-login-whitelabel">WhiteLabel</label>
                                                        </div>
                                                        <div className="form-check">
                                                            <input className="form-check-input" type="checkbox" id="wl-login-admin" />
                                                            <label className="form-check-label" htmlFor="wl-login-admin">ADMIN</label>
                                                        </div>
                                                        <div className="form-check">
                                                            <input className="form-check-input" type="checkbox" id="wl-login-bot" />
                                                            <label className="form-check-label" htmlFor="wl-login-bot">BOT</label>
                                                        </div>
                                                        <div className="form-check">
                                                            <input className="form-check-input" type="checkbox" id="wl-login-android" />
                                                            <label className="form-check-label" htmlFor="wl-login-android">ANDROID APP</label>
                                                        </div>
                                                        <div className="form-check">
                                                            <input className="form-check-input" type="checkbox" id="wl-login-ios" />
                                                            <label className="form-check-label" htmlFor="wl-login-ios">IOS APP</label>
                                                        </div>
                                                    </div>
                                                </div>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            </div>
                            <div className="accordion mt-3" id="wlProductAccordion">
                                <div className="accordion-item">
                                    <h2 className="accordion-header" id="wlProductHeading">
                                        <button
                                            className="accordion-button collapsed"
                                            type="button"
                                            data-bs-toggle="collapse"
                                            data-bs-target="#wlProductCollapse"
                                            aria-expanded="false"
                                            aria-controls="wlProductCollapse"
                                        >
                                            Product
                                        </button>
                                    </h2>
                                    <div
                                        id="wlProductCollapse"
                                        className="accordion-collapse collapse"
                                        aria-labelledby="wlProductHeading"
                                    >
                                        <div className="accordion-body">
                                            <div className="row">
                                                <div className="col-md-12">
                                                    <div className="product-row d-flex gap-3 mt-2">
                                                        <div className="form-check">
                                                            <input className="form-check-input" type="checkbox" id="wl-prod-airline" />
                                                            <label className="form-check-label" htmlFor="wl-prod-airline">Airline</label>
                                                        </div>
                                                        <div className="form-check">
                                                            <input className="form-check-input" type="checkbox" id="wl-prod-bus" />
                                                            <label className="form-check-label" htmlFor="wl-prod-bus">Bus</label>
                                                        </div>
                                                        <div className="form-check">
                                                            <input className="form-check-input" type="checkbox" id="wl-prod-hotel" />
                                                            <label className="form-check-label" htmlFor="wl-prod-hotel">Hotel</label>
                                                        </div>
                                                        <div className="form-check">
                                                            <input className="form-check-input" type="checkbox" id="wl-prod-air-ins" />
                                                            <label className="form-check-label" htmlFor="wl-prod-air-ins">Air Insurance</label>
                                                        </div>
                                                        <div className="form-check">
                                                            <input className="form-check-input" type="checkbox" id="wl-prod-travel-ins" />
                                                            <label className="form-check-label" htmlFor="wl-prod-travel-ins">Travel Insurance</label>
                                                        </div>
                                                        <div className="form-check">
                                                            <input className="form-check-input" type="checkbox" id="wl-prod-visa" />
                                                            <label className="form-check-label" htmlFor="wl-prod-visa">Visa</label>
                                                        </div>
                                                        <div className="form-check">
                                                            <input className="form-check-input" type="checkbox" id="wl-prod-vas" />
                                                            <label className="form-check-label" htmlFor="wl-prod-vas">VAS</label>
                                                        </div>
                                                        <div className="form-check">
                                                            <input className="form-check-input" type="checkbox" id="wl-prod-holiday" />
                                                            <label className="form-check-label" htmlFor="wl-prod-holiday">Holiday Packages</label>
                                                        </div>
                                                        <div className="form-check">
                                                            <input className="form-check-input" type="checkbox" id="wl-prod-irctc-api" />
                                                            <label className="form-check-label" htmlFor="wl-prod-irctc-api">IRCTC API</label>
                                                        </div>
                                                        <div className="form-check">
                                                            <input className="form-check-input" type="checkbox" id="wl-prod-irctc-ics" />
                                                            <label className="form-check-label" htmlFor="wl-prod-irctc-ics">IRCTC ICS</label>
                                                        </div>
                                                        <div className="form-check">
                                                            <input className="form-check-input" type="checkbox" id="wl-prod-billpay" />
                                                            <label className="form-check-label" htmlFor="wl-prod-billpay">BillPayment</label>
                                                        </div>
                                                        <div className="form-check">
                                                            <input className="form-check-input" type="checkbox" id="wl-prod-recharge" />
                                                            <label className="form-check-label" htmlFor="wl-prod-recharge">Recharge</label>
                                                        </div>
                                                        <div className="form-check">
                                                            <input className="form-check-input" type="checkbox" id="wl-prod-fundtransfer" />
                                                            <label className="form-check-label" htmlFor="wl-prod-fundtransfer">FundTransfer</label>
                                                        </div>
                                                        <div className="form-check">
                                                            <input className="form-check-input" type="checkbox" id="wl-prod-moneytransfer" />
                                                            <label className="form-check-label" htmlFor="wl-prod-moneytransfer">Money Transfer</label>
                                                        </div>
                                                        <div className="form-check">
                                                            <input className="form-check-input" type="checkbox" id="wl-prod-aeps" />
                                                            <label className="form-check-label" htmlFor="wl-prod-aeps">AEPS</label>
                                                        </div>
                                                        <div className="form-check">
                                                            <input className="form-check-input" type="checkbox" id="wl-prod-aepspayout" />
                                                            <label className="form-check-label" htmlFor="wl-prod-aepspayout">AEPS PAYOUT</label>
                                                        </div>
                                                        <div className="form-check">
                                                            <input className="form-check-input" type="checkbox" id="wl-prod-aadharpay" />
                                                            <label className="form-check-label" htmlFor="wl-prod-aadharpay">AadharPay</label>
                                                        </div>
                                                        <div className="form-check">
                                                            <input className="form-check-input" type="checkbox" id="wl-prod-transfer" />
                                                            <label className="form-check-label" htmlFor="wl-prod-transfer">Transfer</label>
                                                        </div>
                                                        <div className="form-check">
                                                            <input className="form-check-input" type="checkbox" id="wl-prod-cab" />
                                                            <label className="form-check-label" htmlFor="wl-prod-cab">CAB</label>
                                                        </div>
                                                    </div>
                                                </div>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                    <div className="custom-card-style mt-3">
                        <div className="whitelabel-card">
                            <div className="row">
                                <div className="col-12 d-flex align-items-center">
                                    <button
                                        type="button"
                                        className="btn add-user-new-btn ms-auto"
                                        onClick={() => setCommercialRows((prev) => [...prev, Date.now()])}
                                    >
                                        Add Commercial
                                    </button>
                                </div>
                            </div>
                            <div className="">
                                {commercialRows.map((rowId) => (
                                    <div className="row align-items-end" key={rowId}>
                                        <div className="col-lg-2 col-md-4 col-12">
                                            <label className="form-label custom-label">Commercial Type</label>
                                            <select className="form-control custom-input">
                                                <option value="">Select</option>
                                                <option value="one-time">One Time</option>
                                                <option value="recurring">Recurring</option>
                                            </select>
                                        </div>
                                        <div className="col-lg-2 col-md-3 col-12">
                                            <label className="form-label custom-label">Amount</label>
                                            <input type="number" className="form-control custom-input" placeholder="Amount" />
                                        </div>
                                        <div className="col-lg-2 col-md-3 col-12">
                                            <label className="form-label custom-label d-flex align-items-center justify-content-between">
                                                <span>Dis Amt</span>
                                                <button
                                                    type="button"
                                                    className="btn btn-link p-0 edit-link-icon"
                                                    aria-label="Attach DOC"
                                                    onClick={() =>
                                                        setDocRows((prev) =>
                                                            prev.includes(rowId)
                                                                ? prev.filter((item) => item !== rowId)
                                                                : [...prev, rowId]
                                                        )
                                                    }
                                                >
                                                    <i className="bi bi-pencil-square" aria-hidden="true"></i>
                                                </button>
                                            </label>
                                            <input type="number" className="form-control custom-input" placeholder="Discount Amt" />
                                        </div>
                                        {docRows.includes(rowId) && (
                                            <div className="col-lg-2 col-md-3 col-12">
                                                <label className="form-label custom-label">DOC</label>
                                                <input type="file" className="form-control custom-input" />
                                            </div>
                                        )}
                                        <div className="col-lg-3 col-md-6 col-12">
                                            <label className="form-label custom-label">Remarks</label>
                                            <textarea className="form-control custom-input" rows={2} placeholder="Remarks"></textarea>
                                        </div>
                                        <div className="col-lg-1 col-md-2 col-12 d-flex">
                                            <button
                                                type="button"
                                                className="btn btn-link p-0 text-danger"
                                                aria-label="Remove row"
                                                onClick={() =>
                                                    setCommercialRows((prev) => prev.filter((item) => item !== rowId))
                                                }
                                            >
                                                <i className="bi bi-dash-circle" aria-hidden="true"></i>
                                            </button>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </div>
                    </div>

                    <div className="custom-card-style mt-3">
                        <div className="whitelabel-card">
                            <div className="row">
                                <div className="col-12 d-flex align-items-center">
                                    <button
                                        type="button"
                                        className="btn add-user-new-btn ms-auto"
                                        onClick={() => setSegmentRows((prev) => [...prev, Date.now()])}
                                    >
                                        Add Segment/ Cancellation Fee
                                    </button>
                                </div>
                            </div>
                            <div className="mt-2">
                                {segmentRows.map((rowId) => (
                                    <div className="row align-items-end" key={rowId}>
                                        <div className="col-lg-2 col-md-4 col-12">
                                            <label className="form-label custom-label">Payment Type</label>
                                            <select className="form-control custom-input">
                                                <option value="">--Select--</option>
                                                <option value="server-charges">Server Charges</option>
                                                <option value="gateway">Gateway</option>
                                            </select>
                                        </div>
                                        <div className="col-lg-2 col-md-4 col-12">
                                            <label className="form-label custom-label">Sub Type</label>
                                            <select className="form-control custom-input">
                                                <option value="">--Select--</option>
                                                <option value="default">Default</option>
                                                <option value="special">Special</option>
                                            </select>
                                        </div>
                                        <div className="col-lg-2 col-md-4 col-12">
                                            <label className="form-label custom-label">Product</label>
                                            <select className="form-control custom-input">
                                                <option value="">--Select--</option>
                                                <option value="airline">Airline</option>
                                                <option value="bus">Bus</option>
                                                <option value="hotel">Hotel</option>
                                            </select>
                                        </div>
                                        <div className="col-lg-2 col-md-4 col-12">
                                            <label className="form-label custom-label">From Count</label>
                                            <input type="number" className="form-control custom-input" placeholder="From Count" />
                                        </div>
                                        <div className="col-lg-2 col-md-4 col-12">
                                            <label className="form-label custom-label">To Count</label>
                                            <input type="number" className="form-control custom-input" placeholder="To Count" />
                                        </div>
                                        <div className="col-lg-2 col-md-3 col-12">
                                            <label className="form-label custom-label">Marginal Gross</label>
                                            <input type="number" className="form-control custom-input" placeholder="Marginal Gross" />
                                        </div>
                                        <div className="col-lg-2 col-md-3 col-12">
                                            <label className="form-label custom-label">Amount</label>
                                            <input type="number" className="form-control custom-input" placeholder="Amount" />
                                        </div>
                                        <div className="col-lg-3 col-md-6 col-12">
                                            <label className="form-label custom-label">Remarks</label>
                                            <textarea className="form-control custom-input" rows={2} placeholder="Remarks"></textarea>
                                        </div>
                                        <div className="col-lg-1 col-md-2 col-12 d-flex">
                                            <button
                                                type="button"
                                                className="btn btn-link p-0 text-danger"
                                                aria-label="Remove row"
                                                onClick={() =>
                                                    setSegmentRows((prev) => prev.filter((item) => item !== rowId))
                                                }
                                            >
                                                <i className="bi bi-dash-circle" aria-hidden="true"></i>
                                            </button>
                                        </div>
                                    </div>
                                ))}
                            </div>
                            <div className="row mt-3">
                                <div className="col-12">
                                    <label className="form-label custom-label">Remarks</label>
                                    <textarea className="form-control" rows={3} placeholder="Remarks"></textarea>
                                </div>
                            </div>
                            <div className="d-flex justify-content-end mt-3">
                                <button type="button" className="btn add-user-new-btn">
                                    Save
                                </button>
                            </div>
                        </div>
                    </div>
                </div>
            </section>
        </>
    );
}

export default WhitelabelCommercial;
