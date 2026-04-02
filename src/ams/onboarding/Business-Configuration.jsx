import { useState } from "react";

function BusinessConfiguration() {
    const oneTimeTypes = ["B2C", "B2B", "B2E", "B2B&B2C", "B2C&B2E"];
    const oneTimeAmounts = ["50001", "60001", "70001", "80001", "90001"];
    const [oneTimeValues, setOneTimeValues] = useState(oneTimeAmounts);
    const [mgValues, setMgValues] = useState(["300007", "500007", "1000007", "7000007", "13000007"]);
    const [productValues, setProductValues] = useState(["100008", "120008", "150008", "200008", "250008"]);
    const [apiValues, setApiValues] = useState(["10009", "12009", "15009", "20009", "25009"]);

    return (
        <>
            <section className="common-top-padding">
                <div className="container-fluid">
                    <div className="row">
                        <div className="col-md-12 col-12 d-flex align-items-center gap-2">
                            <i className="bi bi-briefcase increase-font-size" aria-hidden="true"></i>
                            <h5 className="user-admin-style mb-0">Commercial Business Configuration</h5>
                        </div>
                    </div>
                    <div className="mt-3">
                        <div className="row g-3 business-config-row mt-2">
                            <div className="col-lg-6 col-12 mt-0">
                                <div className="business-config-card business-config-compact custom-card-style">
                                    <span className="business-config-badge">OneTime</span>
                                    <div className="table-responsive">
                                        <table className="table business-config-table onetime-table mb-0">
                                            <thead>
                                                <tr>
                                                    <th>Product</th>
                                                    <th>PaymentType</th>
                                                    <th>Amount</th>
                                                </tr>
                                            </thead>
                                            <tbody>
                                                {oneTimeValues.map((amount, index) => (
                                                    <tr key={`${amount}-${index}`}>
                                                        <td>BUSINESSMODEL</td>
                                                        <td className="onetime-value">{oneTimeTypes[index]}</td>
                                                        <td>
                                                            <input
                                                                type="number"
                                                                className="form-control form-control-sm custom-input onetime-amount"
                                                                value={amount}
                                                                onChange={(e) => {
                                                                    const next = [...oneTimeValues];
                                                                    next[index] = e.target.value;
                                                                    setOneTimeValues(next);
                                                                }}
                                                                placeholder="Amount"
                                                            />
                                                        </td>
                                                    </tr>
                                                ))}
                                            </tbody>
                                        </table>
                                    </div>
                                </div>
                                <div className="business-config-card business-config-compact custom-card-style mt-3">
                                    <span className="business-config-badge">Channel Cost</span>
                                    <div className="table-responsive">
                                        <table className="table business-config-table onetime-table mb-0">
                                            <thead>
                                                <tr>
                                                    <th>Channel</th>
                                                    <th>Channel Type</th>
                                                    <th>Amount</th>
                                                </tr>
                                            </thead>
                                            <tbody>
                                                {[
                                                    { type: "Supplier Login", amount: "100002" },
                                                    { type: "White Label Login", amount: "110002" },
                                                    { type: "RETAILER", amount: "120002" },
                                                    { type: "DISTRIBUTOR", amount: "130002" },
                                                    { type: "DISTRIBUTOR (SOS)", amount: "140002" },
                                                    { type: "SALES", amount: "150002" },
                                                    { type: "ADMIN", amount: "160002" },
                                                    { type: "ANDROID APP", amount: "170002" },
                                                    { type: "IOS APP", amount: "180002" },
                                                ].map((row) => (
                                                    <tr key={`channel-${row.type}`}>
                                                        <td>Channel</td>
                                                        <td className="onetime-value">{row.type}</td>
                                                        <td>
                                                            <input
                                                                type="number"
                                                                className="form-control form-control-sm custom-input"
                                                                defaultValue={row.amount}
                                                            />
                                                        </td>
                                                    </tr>
                                                ))}
                                            </tbody>
                                        </table>
                                    </div>
                                </div>
                                <div className="business-config-card business-config-compact custom-card-style mt-3">
                                    <span className="business-config-badge">Commercial Connector's Cost</span>
                                    <div className="table-responsive">
                                        <table className="table business-config-table onetime-table mb-0">
                                            <thead>
                                                <tr>
                                                    <th>Product</th>
                                                    <th>PaymentType</th>
                                                    <th>Amount</th>
                                                </tr>
                                            </thead>
                                            <tbody>
                                                {[
                                                    { product: "Airline", type: "API-IN", amount: "190003" },
                                                    { product: "Airline", type: "Direct API", amount: "200003" },
                                                    { product: "Airline", type: "OTA", amount: "210003" },
                                                    { product: "Airline", type: "STT API", amount: "220003" },
                                                    { product: "Airline", type: "Tech API", amount: "230003" },
                                                    { product: "Airline", type: "API-Out", amount: "240003" },
                                                    { product: "Airline", type: "B2B Pure White Label", amount: "250003" },
                                                    { product: "Airline", type: "Wallet White Label", amount: "260003" },
                                                    { product: "Bus", type: "API-Out", amount: "270003" },
                                                    { product: "PG", type: "PG", amount: "280003" },
                                                    { product: "Backoffice", type: "Backoffice", amount: "290003" },
                                                    { product: "WhatsAPP", type: "Ultra", amount: "300003" },
                                                    { product: "SMS", type: "SMS", amount: "310003" },
                                                    { product: "Server Charges", type: "Server Charges", amount: "320003" },
                                                    { product: "Customization Charges", type: "Customization Charges", amount: "330003" },
                                                ].map((row) => (
                                                    <tr key={`connector-${row.product}-${row.type}`}>
                                                        <td>{row.product}</td>
                                                        <td className="onetime-value">{row.type}</td>
                                                        <td>
                                                            <input
                                                                type="number"
                                                                className="form-control form-control-sm custom-input"
                                                                defaultValue={row.amount}
                                                            />
                                                        </td>
                                                    </tr>
                                                ))}
                                            </tbody>
                                        </table>
                                    </div>
                                </div>
                                <div className="custom-card-style mt-3">
                                    <div className="superuser-access">
                                        <div className="superuser-access-header">
                                            <h5 className="superuser-access-title mb-0">SuperUser Access</h5>
                                        </div>
                                        <div className="row g-3">
                                            <div className="col-md-6 col-12">
                                                <label className="form-label custom-label superuser-label">
                                                    Quotation 50 % Discount Super Users
                                                </label>
                                                <textarea
                                                    className="form-control custom-input superuser-textarea"
                                                    rows={3}
                                                    defaultValue="8148886841,6374573656,9976031548"
                                                />
                                            </div>
                                            <div className="col-md-6 col-12">
                                                <label className="form-label custom-label superuser-label">
                                                    Quotation Modify Super Users
                                                </label>
                                                <textarea
                                                    className="form-control custom-input superuser-textarea"
                                                    rows={3}
                                                    defaultValue="8148886841,9976031548"
                                                />
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            </div>
                            <div className="col-lg-6 col-12 mt-0">
                                <div className="business-config-card business-config-compact custom-card-style">
                                    <span className="business-config-badge">MMC Cost</span>
                                    <div className="table-responsive">
                                        <table className="table business-config-table mb-0">
                                            <thead>
                                                <tr>
                                                    <th>Business Model</th>
                                                    <th>MG Cost</th>
                                                    <th>Product Amount</th>
                                                    <th>API In Amount</th>
                                                </tr>
                                            </thead>
                                            <tbody>
                                                {["B2B", "B2C", "B2E", "B2B & B2C", "B2C & B2E"].map((type, index) => (
                                                    <tr key={type}>
                                                        <td>{type}</td>
                                                        <td>
                                                            <input
                                                                type="number"
                                                                className="form-control form-control-sm custom-input"
                                                                value={mgValues[index]}
                                                                onChange={(e) => {
                                                                    const next = [...mgValues];
                                                                    next[index] = e.target.value;
                                                                    setMgValues(next);
                                                                }}
                                                                placeholder="MG Cost"
                                                            />
                                                        </td>
                                                        <td>
                                                            <input
                                                                type="number"
                                                                className="form-control form-control-sm custom-input"
                                                                value={productValues[index]}
                                                                onChange={(e) => {
                                                                    const next = [...productValues];
                                                                    next[index] = e.target.value;
                                                                    setProductValues(next);
                                                                }}
                                                                placeholder="Product Amount"
                                                            />
                                                        </td>
                                                        <td>
                                                            <input
                                                                type="number"
                                                                className="form-control form-control-sm custom-input"
                                                                value={apiValues[index]}
                                                                onChange={(e) => {
                                                                    const next = [...apiValues];
                                                                    next[index] = e.target.value;
                                                                    setApiValues(next);
                                                                }}
                                                                placeholder="API In Amount"
                                                            />
                                                        </td>
                                                    </tr>
                                                ))}
                                            </tbody>
                                        </table>
                                    </div>
                                </div>
                                <div className="business-config-card business-config-compact custom-card-style mt-3">
                                    <span className="business-config-badge">Product Cost</span>
                                    <div className="table-responsive">
                                        <table className="table business-config-table mb-0">
                                            <thead>
                                                <tr>
                                                    <th>Product</th>
                                                    <th>Payment Type</th>
                                                    <th>Amount</th>
                                                </tr>
                                            </thead>
                                            <tbody>
                                                {[
                                                    { product: "Airline", amount: "340004" },
                                                    { product: "Bus", amount: "350004" },
                                                    { product: "Hotel", amount: "360004" },
                                                    { product: "Recharge", amount: "370004" },
                                                    { product: "Holiday Packages", amount: "380004" },
                                                    { product: "Visa", amount: "390004" },
                                                    { product: "IRCTC API", amount: "400004" },
                                                    { product: "Travel Insurance", amount: "410004" },
                                                    { product: "Air Insurance", amount: "420004" },
                                                    { product: "VAS", amount: "430004" },
                                                ].map((row) => (
                                                    <tr key={`prod-${row.product}`}>
                                                        <td>{row.product}</td>
                                                        <td className="onetime-value">Product</td>
                                                        <td>
                                                            <input
                                                                type="number"
                                                                className="form-control form-control-sm custom-input"
                                                                defaultValue={row.amount}
                                                                placeholder="Amount"
                                                            />
                                                        </td>
                                                    </tr>
                                                ))}
                                            </tbody>
                                        </table>
                                    </div>
                                </div>
                                <div className="business-config-card business-config-compact custom-card-style mt-3">
                                    <span className="business-config-badge">Segment Cost</span>
                                    <div className="table-responsive">
                                        <table className="table business-config-table mb-0">
                                            <thead>
                                                <tr>
                                                    <th>Business Model</th>
                                                    <th>Product</th>
                                                    <th>Payment Type</th>
                                                    <th>Amount</th>
                                                </tr>
                                            </thead>
                                            <tbody>
                                                {[
                                                    { model: "B2B", product: "Airline", amount: "120" },
                                                    { model: "B2B", product: "Bus", amount: "100" },
                                                    { model: "B2B", product: "Hotel", amount: "120" },
                                                    { model: "B2B", product: "Recharge", amount: "10123" },
                                                    { model: "B2B", product: "IRCTC API", amount: "50123" },
                                                    { model: "B2B", product: "All", amount: "100" },
                                                    { model: "B2C", product: "Airline", amount: "350" },
                                                    { model: "B2C", product: "Bus", amount: "100" },
                                                    { model: "B2C", product: "Hotel", amount: "350" },
                                                    { model: "B2C", product: "Recharge", amount: "10123" },
                                                    { model: "B2C", product: "IRCTC API", amount: "50123" },
                                                    { model: "B2C", product: "All", amount: "100" },
                                                    { model: "B2E", product: "Airline", amount: "150" },
                                                    { model: "B2E", product: "Bus", amount: "100" },
                                                    { model: "B2E", product: "Hotel", amount: "150" },
                                                    { model: "B2E", product: "Recharge", amount: "10123" },
                                                    { model: "B2E", product: "IRCTC API", amount: "50123" },
                                                    { model: "B2E", product: "All", amount: "100" },
                                                ].map((row) => (
                                                    <tr key={`segment-${row.model}-${row.product}`}>
                                                        <td>{row.model}</td>
                                                        <td>{row.product}</td>
                                                        <td className="onetime-value">Segment Fee</td>
                                                        <td>
                                                            <input
                                                                type="number"
                                                                className="form-control form-control-sm custom-input"
                                                                defaultValue={row.amount}
                                                            />
                                                        </td>
                                                    </tr>
                                                ))}
                                            </tbody>
                                        </table>
                                    </div>
                                </div>
                            </div>
                        </div>
                        <div className="row">
                            <div className="col-12 d-flex justify-content-center mt-3">
                                <button
                                    type="button"
                                    className="btn add-user-new-btn"
                                >
                                    Update
                                </button>
                            </div>
                        </div>
                    </div>
                </div>
            </section>
        </>
    )
}

export default BusinessConfiguration;
