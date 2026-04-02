import { useState } from 'react';

function Partnerwise() {
    const [commercialRows, setCommercialRows] = useState([1]);
    const [docRows, setDocRows] = useState([]);
    const [segmentRows, setSegmentRows] = useState([1]);
    return (
        <>
            <section className="common-top-padding">
                <div className="container-fluid">
                    <div className="custom-card-style mt-3">
                        <div className="row">
                            <div className="col-md-4 col-12">
                                <label className="form-label custom-label">Clients <span className="text-danger">*</span></label>
                                <select className="form-control custom-input">
                                    <option value="">Select Bill Type</option>
                                    <option value="prepaid">Prepaid</option>
                                    <option value="postpaid">Postpaid</option>
                                </select>
                            </div>
                        </div>
                        <h4 className="company-config mt-3 mb-0">Company Configuration</h4>
                        <div className="border-bottom-line"></div>
                        <div className="whitelabel-card mt-2">
                            <div className="accordion" id="pwBusinessAccordion">
                                <div className="accordion-item">
                                    <h2 className="accordion-header" id="pwBusinessHeading">
                                        <button
                                            className="accordion-button"
                                            type="button"
                                            data-bs-toggle="collapse"
                                            data-bs-target="#pwBusinessCollapse"
                                            aria-expanded="true"
                                            aria-controls="pwBusinessCollapse"
                                        >
                                            Business Model
                                        </button>
                                    </h2>
                                    <div
                                        id="pwBusinessCollapse"
                                        className="accordion-collapse collapse show"
                                        aria-labelledby="pwBusinessHeading"
                                    >
                                        <div className="accordion-body">
                                            <div className="row">
                                                <div className="col-md-12 mt-2">
                                                    <div className="business-model-row d-flex gap-3 mt-2">
                                                        <div className="form-check">
                                                            <input className="form-check-input" type="checkbox" id="bm-b2b" />
                                                            <label className="form-check-label" htmlFor="bm-b2b">B2B</label>
                                                        </div>
                                                        <div className="form-check">
                                                            <input className="form-check-input" type="checkbox" id="bm-b2c" />
                                                            <label className="form-check-label" htmlFor="bm-b2c">B2C</label>
                                                        </div>
                                                        <div className="form-check">
                                                            <input className="form-check-input" type="checkbox" id="bm-b2e" />
                                                            <label className="form-check-label" htmlFor="bm-b2e">B2E</label>
                                                        </div>
                                                        <div className="form-check">
                                                            <input className="form-check-input" type="checkbox" id="bm-b2b-b2c" />
                                                            <label className="form-check-label" htmlFor="bm-b2b-b2c">B2B &amp; B2C</label>
                                                        </div>
                                                        <div className="form-check">
                                                            <input className="form-check-input" type="checkbox" id="bm-b2c-b2e" />
                                                            <label className="form-check-label" htmlFor="bm-b2c-b2e">B2C &amp; B2E</label>
                                                        </div>
                                                    </div>
                                                </div>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            </div>
                            <div className="accordion mt-3" id="pwLoginAccordion">
                                <div className="accordion-item">
                                    <h2 className="accordion-header" id="pwLoginHeading">
                                        <button
                                            className="accordion-button collapsed"
                                            type="button"
                                            data-bs-toggle="collapse"
                                            data-bs-target="#pwLoginCollapse"
                                            aria-expanded="false"
                                            aria-controls="pwLoginCollapse"
                                        >
                                            Login
                                        </button>
                                    </h2>
                                    <div
                                        id="pwLoginCollapse"
                                        className="accordion-collapse collapse"
                                        aria-labelledby="pwLoginHeading"
                                    >
                                        <div className="accordion-body">
                                            <div className="row">
                                                <div className="col-md-12 mt-2">
                                                    <div className="business-model-row d-flex gap-3 mt-2">
                                                        <div className="form-check">
                                                            <input className="form-check-input" type="checkbox" id="retailer" />
                                                            <label className="form-check-label" htmlFor="retailer">RETAILER </label>
                                                        </div>
                                                        <div className="form-check">
                                                            <input className="form-check-input" type="checkbox" id="distriputer" />
                                                            <label className="form-check-label" htmlFor="distriputer">DISTRIBUTOR </label>
                                                        </div>
                                                        <div className="form-check">
                                                            <input className="form-check-input" type="checkbox" id="supplier" />
                                                            <label className="form-check-label" htmlFor="supplier">SUPPLIER </label>
                                                        </div>
                                                        <div className="form-check">
                                                            <input className="form-check-input" type="checkbox" id="sales" />
                                                            <label className="form-check-label" htmlFor="sales">SALES </label>
                                                        </div>
                                                        <div className="form-check">
                                                            <input className="form-check-input" type="checkbox" id="whitelabel" />
                                                            <label className="form-check-label" htmlFor="whitelabel">WhiteLabel</label>
                                                        </div>
                                                        <div className="form-check">
                                                            <input className="form-check-input" type="checkbox" id="admin" />
                                                            <label className="form-check-label" htmlFor="admin">ADMIN</label>
                                                        </div>
                                                        <div className="form-check">
                                                            <input className="form-check-input" type="checkbox" id="bot" />
                                                            <label className="form-check-label" htmlFor="bot">BOT</label>
                                                        </div>
                                                        <div className="form-check">
                                                            <input className="form-check-input" type="checkbox" id="androoid" />
                                                            <label className="form-check-label" htmlFor="androoid">ANDROID APP</label>
                                                        </div>
                                                        <div className="form-check">
                                                            <input className="form-check-input" type="checkbox" id="iosapp" />
                                                            <label className="form-check-label" htmlFor="iosapp">IOS APP </label>
                                                        </div>
                                                    </div>
                                                </div>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            </div>
                            <div className="accordion mt-3" id="pwProductAccordion">
                                <div className="accordion-item">
                                    <h2 className="accordion-header" id="pwProductHeading">
                                        <button
                                            className="accordion-button collapsed"
                                            type="button"
                                            data-bs-toggle="collapse"
                                            data-bs-target="#pwProductCollapse"
                                            aria-expanded="false"
                                            aria-controls="pwProductCollapse"
                                        >
                                            Product
                                        </button>
                                    </h2>
                                    <div
                                        id="pwProductCollapse"
                                        className="accordion-collapse collapse"
                                        aria-labelledby="pwProductHeading"
                                    >
                                        <div className="accordion-body">
                                            <div className="row">
                                                <div className="col-md-12 mt-2">
                                                    <div className="product-row d-flex gap-3 mt-2">
                                                        <div className="form-check">
                                                            <input className="form-check-input" type="checkbox" id="airline" />
                                                            <label className="form-check-label" htmlFor="airline">Airline </label>
                                                        </div>
                                                        <div className="form-check">
                                                            <input className="form-check-input" type="checkbox" id="bus" />
                                                            <label className="form-check-label" htmlFor="bus">Bus </label>
                                                        </div>
                                                        <div className="form-check">
                                                            <input className="form-check-input" type="checkbox" id="hotel" />
                                                            <label className="form-check-label" htmlFor="hotel">Hotel </label>
                                                        </div>
                                                        <div className="form-check">
                                                            <input className="form-check-input" type="checkbox" id="insurance" />
                                                            <label className="form-check-label" htmlFor="insurance"> Air Insurance </label>
                                                        </div>
                                                        <div className="form-check">
                                                            <input className="form-check-input" type="checkbox" id="travel-insurance" />
                                                            <label className="form-check-label" htmlFor="travel-insurance">Travel Insurance</label>
                                                        </div>
                                                        <div className="form-check">
                                                            <input className="form-check-input" type="checkbox" id="visa" />
                                                            <label className="form-check-label" htmlFor="visa">Visa</label>
                                                        </div>
                                                        <div className="form-check">
                                                            <input className="form-check-input" type="checkbox" id="vas" />
                                                            <label className="form-check-label" htmlFor="vas">VAS</label>
                                                        </div>
                                                        <div className="form-check">
                                                            <input className="form-check-input" type="checkbox" id="holiday" />
                                                            <label className="form-check-label" htmlFor="holiday">Holiday Packages</label>
                                                        </div>
                                                        <div className="form-check">
                                                            <input className="form-check-input" type="checkbox" id="irtcapi" />
                                                            <label className="form-check-label" htmlFor="irtcapi">IRCTC API</label>
                                                        </div>
                                                        <div className="form-check">
                                                            <input className="form-check-input" type="checkbox" id="irtcics" />
                                                            <label className="form-check-label" htmlFor="irtcics"> IRCTC ICS</label>
                                                        </div>
                                                        <div className="form-check">
                                                            <input className="form-check-input" type="checkbox" id="billpayment" />
                                                            <label className="form-check-label" htmlFor="billpayment"> BillPayment</label>
                                                        </div>
                                                        <div className="form-check">
                                                            <input className="form-check-input" type="checkbox" id="recharge" />
                                                            <label className="form-check-label" htmlFor="recharge"> Recharge</label>
                                                        </div>
                                                        <div className="form-check">
                                                            <input className="form-check-input" type="checkbox" id="fundtransfer" />
                                                            <label className="form-check-label" htmlFor="fundtransfer"> FundTransfer</label>
                                                        </div>
                                                        <div className="form-check">
                                                            <input className="form-check-input" type="checkbox" id="money-transfer" />
                                                            <label className="form-check-label" htmlFor="money-transfer"> Money Transfer</label>
                                                        </div>
                                                        <div className="form-check">
                                                            <input className="form-check-input" type="checkbox" id="aeps" />
                                                            <label className="form-check-label" htmlFor="aeps"> AEPS</label>
                                                        </div>
                                                        <div className="form-check">
                                                            <input className="form-check-input" type="checkbox" id="aepspayout" />
                                                            <label className="form-check-label" htmlFor="aepspayout"> AEPS PAYOUT</label>
                                                        </div>
                                                        <div className="form-check">
                                                            <input className="form-check-input" type="checkbox" id="adharpay" />
                                                            <label className="form-check-label" htmlFor="adharpay"> AadharPay</label>
                                                        </div>
                                                        <div className="form-check">
                                                            <input className="form-check-input" type="checkbox" id="transfer" />
                                                            <label className="form-check-label" htmlFor="transfer">Transfer</label>
                                                        </div>
                                                        <div className="form-check">
                                                            <input className="form-check-input" type="checkbox" id="cab" />
                                                            <label className="form-check-label" htmlFor="cab">CAB</label>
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
                        <div className="row">
                            <div className="col-12">
                                <div className="d-flex justify-content-end">
                                    <button
                                        type="button"
                                        className="btn add-user-new-btn"
                                        onClick={() => setCommercialRows((prev) => [...prev, Date.now()])}
                                    >
                                        Add Commercial
                                    </button>
                                </div>
                            </div>
                        </div>

                        <div className="mt-2 partnerwise-commercial">
                            {commercialRows.map((rowId) => (
                                <div className="row g-3 align-items-end" key={rowId}>
                                    <div className="col-lg-2 col-md-4 col-12">
                                        <label className="form-label custom-label">Commercial Type</label>
                                        <select className="form-control custom-input">
                                            <option value="">Select</option>
                                            <option value="api-in">API-IN</option>
                                            <option value="api-out">API-OUT</option>
                                        </select>
                                    </div>
                                    <div className="col-lg-2 col-md-4 col-12">
                                        <label className="form-label custom-label">Product</label>
                                        <select className="form-control custom-input">
                                            <option value="">Select</option>
                                            <option value="airline">Airline</option>
                                            <option value="bus">Bus</option>
                                            <option value="hotel">Hotel</option>
                                        </select>
                                    </div>
                                    <div className="col-lg-2 col-md-4 col-12">
                                        <label className="form-label custom-label">Type</label>
                                        <select className="form-control custom-input">
                                            <option value="">Select</option>
                                            <option value="all">All</option>
                                            <option value="domestic">Domestic</option>
                                            <option value="international">International</option>
                                        </select>
                                    </div>
                                    <div className="col-lg-1 col-md-3 col-12">
                                        <label className="form-label custom-label">Count</label>
                                        <input type="number" className="form-control custom-input" placeholder="0" />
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
                                    {docRows.includes(rowId) ? (
                                        <>
                                            <div className="col-lg-2 col-md-3 col-12">
                                                <label className="form-label custom-label">DOC</label>
                                                <input type="file" className="form-control custom-input" />
                                            </div>
                                            <div className="col-lg-2 col-md-3 col-12">
                                                <label className="form-label custom-label">Remarks</label>
                                                <textarea className="form-control custom-input" rows={2} placeholder="Remarks"></textarea>
                                            </div>
                                        </>
                                    ) : (
                                        <div className="col-lg-2 col-md-3 col-12 mt-0">
                                            <label className="form-label custom-label">Remarks</label>
                                            <textarea className="form-control custom-input" rows={2} placeholder="Remarks"></textarea>
                                        </div>
                                    )}
                                    <div className="col-lg-1 col-md-2 col-12 d-flex">
                                        <button
                                            type="button"
                                            className="btn btn-link p-0 text-danger"
                                            aria-label="Remove row"
                                            onClick={() => {
                                                setCommercialRows((prev) => prev.filter((item) => item !== rowId));
                                                setDocRows((prev) => prev.filter((item) => item !== rowId));
                                            }}
                                        >
                                            <i className="bi bi-dash-circle" aria-hidden="true"></i>
                                        </button>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>
                    <div className="custom-card-style mt-3">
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

                        <div className="mt-3">
                            {segmentRows.map((rowId) => (
                                <div className="row g-3 align-items-end segment-row" key={rowId}>
                                    <div className="col-lg-2 col-md-4 col-12 mt-0">
                                        <label className="form-label custom-label">Payment Type</label>
                                        <select className="form-control custom-input">
                                            <option value="">Select</option>
                                            <option value="server-charges">Server Charges</option>
                                            <option value="gateway">Gateway</option>
                                        </select>
                                    </div>
                                    <div className="col-lg-2 col-md-4 col-12 mt-0">
                                        <label className="form-label custom-label">Sub Type</label>
                                        <select className="form-control custom-input">
                                            <option value="">--Select--</option>
                                            <option value="default">Default</option>
                                            <option value="special">Special</option>
                                        </select>
                                    </div>
                                    <div className="col-lg-2 col-md-4 col-12 mt-0">
                                        <label className="form-label custom-label">Product</label>
                                        <select className="form-control custom-input">
                                            <option value="">Select</option>
                                            <option value="airline">Airline</option>
                                            <option value="bus">Bus</option>
                                            <option value="hotel">Hotel</option>
                                        </select>
                                    </div>
                                    <div className="col-lg-1 col-md-3 col-12 mt-0">
                                        <label className="form-label custom-label">From Count</label>
                                        <input type="number" className="form-control custom-input" placeholder="1" />
                                    </div>
                                    <div className="col-lg-1 col-md-3 col-12 mt-0">
                                        <label className="form-label custom-label">To Count</label>
                                        <input type="number" className="form-control custom-input" placeholder="100000" />
                                    </div>
                                    <div className="col-lg-2 col-md-3 col-12 mt-0">
                                        <label className="form-label custom-label">Marginal Gross</label>
                                        <input type="number" className="form-control custom-input" placeholder="40000" />
                                    </div>
                                    <div className="col-lg-2 col-md-3 col-12 mt-0">
                                        <label className="form-label custom-label">Amount</label>
                                        <input type="number" className="form-control custom-input" placeholder="1" />
                                    </div>
                                    <div className="col-lg-3 col-md-6 col-12 mt-0">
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
                        <div>
                            <div className="col-lg-12 col-md-12 col-12">
                                <label className="form-label custom-label">Remarks</label>
                                <textarea className="form-control" rows={3} placeholder="Remarks"></textarea>
                            </div>
                            <div className="d-flex justify-content-end mt-3">
                                <button
                                    type="button"
                                    className="btn add-user-new-btn"
                                >
                                    Save
                                </button>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

        </>
    )
}

export default Partnerwise;
