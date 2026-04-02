import { Fragment, useState } from "react";

function QuoationMarker() {
    const [openRowId, setOpenRowId] = useState(null);
    const [searchTerm, setSearchTerm] = useState("");
    const [rowsPerPage, setRowsPerPage] = useState(5);
    const [currentPage, setCurrentPage] = useState(1);
    const [showForm, setShowForm] = useState(false);
    const [showAdditionalContacts, setShowAdditionalContacts] = useState(false);
    const [additionalContacts, setAdditionalContacts] = useState([1]);
    const [leadSubmitted, setLeadSubmitted] = useState(false);

    const rows = [
        {
            id: 1,
            groupName: "STT PAYTECHS PVT LTD",
            leadName: "ITDC",
            contactPerson: "Mr. Pankaj Mittal",
            mobile: "8800261222",
            email: "pankajmittal@itdc.co.in",
            interest: "B2C & B2E",
            remarks: "",
            referedBy: "",
            createdBy: "Sneha Lakshmi",
            createdAt: "07/03/2026 17:44:12",
        },
        {
            id: 2,
            groupName: "STT PAYTECHS PVT LTD",
            leadName: "HAPPYFARES",
            contactPerson: "Mr. Ravikumar",
            mobile: "7896666666",
            email: "help@happyfares.in",
            interest: "B2B",
            remarks: "",
            referedBy: "",
            createdBy: "Sumith Admin",
            createdAt: "08/03/2026 10:12:45",
        },
        {
            id: 3,
            groupName: "STT PAYTECHS PVT LTD",
            leadName: "AIRFARES",
            contactPerson: "Ms. Divya",
            mobile: "9940151676",
            email: "divya@sttech.in",
            interest: "B2C",
            remarks: "",
            referedBy: "",
            createdBy: "Sumith Admin",
            createdAt: "09/03/2026 09:15:22",
        },
        {
            id: 4,
            groupName: "STT PAYTECHS PVT LTD",
            leadName: "TRAVEL HUB",
            contactPerson: "Mr. Ramesh",
            mobile: "9099090909",
            email: "ramesh@travelhub.in",
            interest: "B2B & B2C",
            remarks: "",
            referedBy: "",
            createdBy: "Sneha Lakshmi",
            createdAt: "09/03/2026 11:40:10",
        },
        {
            id: 5,
            groupName: "STT PAYTECHS PVT LTD",
            leadName: "SKYWAYS",
            contactPerson: "Ms. Priya",
            mobile: "8877665544",
            email: "priya@skyways.in",
            interest: "B2E",
            remarks: "",
            referedBy: "",
            createdBy: "Sumith Admin",
            createdAt: "10/03/2026 10:05:33",
        },
        {
            id: 6,
            groupName: "STT PAYTECHS PVT LTD",
            leadName: "JETLINE",
            contactPerson: "Mr. Arjun",
            mobile: "8887776665",
            email: "arjun@jetline.in",
            interest: "B2C & B2E",
            remarks: "",
            referedBy: "",
            createdBy: "Sneha Lakshmi",
            createdAt: "10/03/2026 14:21:50",
        },
        {
            id: 7,
            groupName: "STT PAYTECHS PVT LTD",
            leadName: "FLYHIGH",
            contactPerson: "Ms. Anu",
            mobile: "9998887776",
            email: "anu@flyhigh.in",
            interest: "B2B",
            remarks: "",
            referedBy: "",
            createdBy: "Sumith Admin",
            createdAt: "11/03/2026 09:48:05",
        },
        {
            id: 8,
            groupName: "STT PAYTECHS PVT LTD",
            leadName: "TRIPMATE",
            contactPerson: "Mr. Karthik",
            mobile: "9123456780",
            email: "karthik@tripmate.in",
            interest: "B2C",
            remarks: "",
            referedBy: "",
            createdBy: "Sneha Lakshmi",
            createdAt: "11/03/2026 12:30:40",
        },
        {
            id: 9,
            groupName: "STT PAYTECHS PVT LTD",
            leadName: "TRAVESCO",
            contactPerson: "Ms. Meena",
            mobile: "9012345678",
            email: "meena@travesco.in",
            interest: "B2B & B2C",
            remarks: "",
            referedBy: "",
            createdBy: "Sumith Admin",
            createdAt: "12/03/2026 10:18:12",
        },
        {
            id: 10,
            groupName: "STT PAYTECHS PVT LTD",
            leadName: "HOLIDAYX",
            contactPerson: "Mr. Suresh",
            mobile: "9345678901",
            email: "suresh@holidayx.in",
            interest: "B2E",
            remarks: "",
            referedBy: "",
            createdBy: "Sneha Lakshmi",
            createdAt: "12/03/2026 16:05:27",
        },
    ];

    const quotationRows = [
        {
            id: 1,
            quotationNo: "QUO-1001",
            businessModel: "B2C&B2E",
            calculatedPrice: "19,75,000",
            offeredPrice: "19,75,000",
            mgAmount: "B2C MG - 83000",
            airlinePerSegment: "35",
            remarks: "dcs",
            updatedBy: "7708722562",
            updatedDate: "09/03/2026 17:53:21",
        },
        {
            id: 2,
            quotationNo: "QUO-1002",
            businessModel: "B2B",
            calculatedPrice: "18,10,000",
            offeredPrice: "18,10,000",
            mgAmount: "B2B MG - 75000",
            airlinePerSegment: "25",
            remarks: "-",
            updatedBy: "7708722562",
            updatedDate: "10/03/2026 11:12:45",
        },
    ];

    const toggleRow = (rowId) => {
        setOpenRowId((prev) => (prev === rowId ? null : rowId));
    };

    const filteredRows = rows.filter((row) => {
        const haystack = [
            row.groupName,
            row.leadName,
            row.contactPerson,
            row.mobile,
            row.email,
            row.interest,
            row.remarks,
            row.referedBy,
            row.createdBy,
            row.createdAt,
        ]
            .join(" ")
            .toLowerCase();
        return haystack.includes(searchTerm.trim().toLowerCase());
    });

    const totalPages = Math.max(1, Math.ceil(filteredRows.length / rowsPerPage));
    const safePage = Math.min(currentPage, totalPages);
    const startIndex = (safePage - 1) * rowsPerPage;
    const endIndex = startIndex + rowsPerPage;
    const pagedRows = filteredRows.slice(startIndex, endIndex);

    const exportToCsv = () => {
        const headers = [
            "S.No",
            "Group Name",
            "Lead Name",
            "Contact Person",
            "Mobile",
            "Email",
            "Interest",
            "Remarks",
            "Refered By",
            "Created By",
            "Created At",
        ];

        const csvRows = [
            headers.join(","),
            ...filteredRows.map((row, index) =>
                [
                    index + 1,
                    row.groupName,
                    row.leadName,
                    row.contactPerson,
                    row.mobile,
                    row.email,
                    row.interest,
                    row.remarks || "-",
                    row.referedBy || "-",
                    row.createdBy,
                    row.createdAt,
                ]
                    .map((cell) => `"${String(cell).replace(/"/g, '""')}"`)
                    .join(",")
            ),
        ];

        const blob = new Blob([csvRows.join("\n")], { type: "text/csv;charset=utf-8;" });
        const url = URL.createObjectURL(blob);
        const link = document.createElement("a");
        link.href = url;
        link.download = "quotation-maker.csv";
        link.click();
        URL.revokeObjectURL(url);
    };

    return (

        <>
            <section className="common-top-padding">
                <div className="container-fluid">
                    <div className="row">
                        <div className="col-md-6 col-6 d-flex align-items-center gap-2">
                            <i className="bi bi-person-add increase-font-size" aria-hidden="true"></i>
                            <h5 className="user-admin-style mb-0">Quotation Maker</h5>
                        </div>
                        <div className="col-md-6 col-6 d-flex justify-content-end">
                            <button type="button" className="btn add-user-new-btn" onClick={() => setShowForm(true)}>
                                <i className="bi bi-person-plus me-2" aria-hidden="true"></i>
                                Add
                            </button>
                        </div>
                    </div>
                    {!showForm && (
                        <div className="custom-card-style mt-3">
                            <div className="table-toolbar mb-2">
                                <div className="d-flex align-items-center gap-2">
                                    <span>Show</span>
                                    <select
                                        className="form-control table-select partner-table-select"
                                        value={rowsPerPage}
                                        onChange={(e) => {
                                            setRowsPerPage(Number(e.target.value));
                                            setCurrentPage(1);
                                        }}
                                    >
                                        <option>5</option>
                                        <option>10</option>
                                        <option>25</option>
                                    </select>
                                    <span>entries</span>
                                    <button type="button" className="btn btn-light export-btn" onClick={exportToCsv}>
                                        Export to Excel
                                    </button>
                                </div>
                                <div className="table-search">
                                    <input
                                        type="text"
                                        className="form-control table-search-input"
                                        placeholder="Search..."
                                        value={searchTerm}
                                        onChange={(e) => {
                                            setSearchTerm(e.target.value);
                                            setCurrentPage(1);
                                        }}
                                    />
                                </div>
                            </div>
                            <div className="table-responsive">
                                <table className="table custom-table mb-0">
                                    <thead>
                                        <tr>
                                            <th>S.No</th>
                                            <th>Group Name</th>
                                            <th>Lead Name</th>
                                            <th>Contact Person</th>
                                            <th>Mobile</th>
                                            <th>Email</th>
                                            <th>Interest</th>
                                            <th>Remarks</th>
                                            <th>Refered By</th>
                                            <th>Created By</th>
                                            <th>Quotation</th>
                                        </tr>
                                    </thead>
                                    <tbody>
                                        {pagedRows.map((row, index) => (
                                            <Fragment key={row.id}>
                                                <tr key={row.id} onClick={() => toggleRow(row.id)}>
                                                    <td>{startIndex + index + 1}</td>
                                                    <td>{row.groupName}</td>
                                                    <td>{row.leadName}</td>
                                                    <td>{row.contactPerson}</td>
                                                    <td>{row.mobile}</td>
                                                    <td>{row.email}</td>
                                                    <td>{row.interest}</td>
                                                    <td>{row.remarks || "-"}</td>
                                                    <td>{row.referedBy || "-"}</td>
                                                    <td>
                                                        {row.createdBy}
                                                        <div className="small text-muted">{row.createdAt}</div>
                                                    </td>
                                                    <td>
                                                        <button
                                                            type="button"
                                                            className="btn btn-sm quotation-btn"
                                                            onClick={(e) => {
                                                                e.stopPropagation();
                                                                toggleRow(row.id);
                                                            }}
                                                        >
                                                            Quotations
                                                        </button>
                                                    </td>
                                                </tr>
                                                {openRowId === row.id && (
                                                    <tr>
                                                        <td colSpan={11}>
                                                            <div className="table-responsive">
                                                                <table className="table custom-table quotation-subtable mb-0">
                                                                    <thead>
                                                                        <tr>
                                                                            <th>Quotation No</th>
                                                                            <th>Business Model</th>
                                                                            <th>Calculated Price</th>
                                                                            <th>Offered Price</th>
                                                                            <th>MG Amount</th>
                                                                            <th>Airline Per Segment</th>
                                                                            <th>Remarks</th>
                                                                            <th>Updated By</th>
                                                                            <th>Updated Date</th>
                                                                            <th>Action</th>
                                                                        </tr>
                                                                    </thead>
                                                                    <tbody>
                                                                        {quotationRows.map((q) => (
                                                                            <tr key={`${row.id}-${q.id}`}>
                                                                                <td>{q.quotationNo}</td>
                                                                                <td>{q.businessModel}</td>
                                                                                <td>{q.calculatedPrice}</td>
                                                                                <td>{q.offeredPrice}</td>
                                                                                <td>{q.mgAmount}</td>
                                                                                <td>{q.airlinePerSegment}</td>
                                                                                <td>{q.remarks}</td>
                                                                                <td>{q.updatedBy}</td>
                                                                                <td>{q.updatedDate}</td>
                                                                                <td>
                                                                                    <div className="d-flex align-items-center gap-2">
                                                                                        <button
                                                                                            type="button"
                                                                                            className="btn btn-link p-0 text-primary"
                                                                                            aria-label="Edit quotation"
                                                                                        >
                                                                                            <i className="bi bi-pencil-square" aria-hidden="true"></i>
                                                                                        </button>
                                                                                        <button
                                                                                            type="button"
                                                                                            className="btn btn-link p-0 text-danger"
                                                                                            aria-label="Delete quotation"
                                                                                        >
                                                                                            <i className="bi bi-trash" aria-hidden="true"></i>
                                                                                        </button>
                                                                                    </div>
                                                                                </td>
                                                                            </tr>
                                                                        ))}
                                                                    </tbody>
                                                                </table>
                                                            </div>
                                                        </td>
                                                    </tr>
                                                )}
                                            </Fragment>
                                        ))}
                                    </tbody>
                                </table>
                            </div>
                            <div className="table-footer mt-2">
                                <div className="text-muted">
                                    Showing {filteredRows.length === 0 ? 0 : startIndex + 1} to{" "}
                                    {Math.min(endIndex, filteredRows.length)} of {filteredRows.length} entries
                                </div>
                                <div className="pagination-controls">
                                    <button
                                        type="button"
                                        className="btn btn-light btn-sm me-2"
                                        onClick={() => setCurrentPage((p) => Math.max(1, p - 1))}
                                        disabled={safePage === 1}
                                    >
                                        Previous
                                    </button>
                                    <button type="button" className="btn btn-primary btn-sm">
                                        {safePage}
                                    </button>
                                    <button
                                        type="button"
                                        className="btn btn-light btn-sm ms-2"
                                        onClick={() => setCurrentPage((p) => Math.min(totalPages, p + 1))}
                                        disabled={safePage === totalPages}
                                    >
                                        Next
                                    </button>
                                </div>
                            </div>
                        </div>
                    )}

                    {showForm && (
                        <div className="custom-card-style mt-3 lead-form-card">
                            <div className="lead-form-title">Lead Master Details</div>
                            <div className="row g-3 align-items-end">
                                <div className="col-lg-12 col-md-12 col-12">
                                    <label className="form-label custom-label">Lead <span className="text-danger">*</span></label>
                                    <div className="d-flex flex-wrap gap-2 align-items-center">
                                        <select className="form-control custom-input lead-select-wide">
                                            <option>Only Travel</option>
                                        </select>
                                        <button
                                            type="button"
                                            className="btn add-user-new-btn btn-sm"
                                            onClick={() => setLeadSubmitted(true)}
                                        >
                                            GET
                                        </button>
                                    </div>
                                </div>
                                {leadSubmitted && (
                                    <>
                                        <div className="col-lg-4 col-md-6 col-12">
                                            <label className="form-label custom-label">Group <span className="text-danger">*</span></label>
                                            <select className="form-control custom-input">
                                                <option>STT PAYTECHS PVT LTD</option>
                                            </select>
                                        </div>
                                        <div className="col-lg-4 col-md-6 col-12">
                                            <label className="form-label custom-label">Lead Name <span className="text-danger">*</span></label>
                                            <input type="text" className="form-control custom-input" placeholder="Lead Name" />
                                        </div>
                                        <div className="col-lg-4 col-md-6 col-12">
                                            <label className="form-label custom-label">Mobile No <span className="text-danger">*</span></label>
                                            <input type="text" className="form-control custom-input" placeholder="Mobile No" />
                                        </div>

                                        <div className="col-lg-4 col-md-6 col-12">
                                            <label className="form-label custom-label">Contact Person <span className="text-danger">*</span></label>
                                            <input type="text" className="form-control custom-input" placeholder="Contact Person" />
                                        </div>
                                        <div className="col-lg-4 col-md-6 col-12">
                                            <label className="form-label custom-label">Designation</label>
                                            <select className="form-control custom-input">
                                                <option>Chairman</option>
                                            </select>
                                        </div>
                                        <div className="col-lg-4 col-md-6 col-12">
                                            <label className="form-label custom-label">Email</label>
                                            <input type="email" className="form-control custom-input" placeholder="Email" />
                                        </div>

                                        <div className="col-lg-4 col-md-6 col-12">
                                            <label className="form-label custom-label">Interest <span className="text-danger">*</span></label>
                                            <select className="form-control custom-input">
                                                <option>B2B & B2C</option>
                                            </select>
                                        </div>
                                        <div className="col-lg-4 col-md-6 col-12">
                                            <label className="form-label custom-label">Points Discussed</label>
                                            <textarea className="form-control custom-input" rows={2} placeholder="Points Discussed"></textarea>
                                        </div>
                                        <div className="col-lg-4 col-md-6 col-12">
                                            <label className="form-label custom-label">Address</label>
                                            <input type="text" className="form-control custom-input" placeholder="Address" />
                                        </div>

                                        <div className="col-lg-4 col-md-6 col-12">
                                            <label className="form-label custom-label">Country</label>
                                            <input type="text" className="form-control custom-input" placeholder="Country" />
                                        </div>
                                        <div className="col-lg-4 col-md-6 col-12">
                                            <label className="form-label custom-label">State</label>
                                            <input type="text" className="form-control custom-input" placeholder="State" />
                                        </div>
                                        <div className="col-lg-4 col-md-6 col-12">
                                            <label className="form-label custom-label">City</label>
                                            <input type="text" className="form-control custom-input" placeholder="City" />
                                        </div>

                                        <div className="col-lg-4 col-md-6 col-12">
                                            <label className="form-label custom-label">Area</label>
                                            <input type="text" className="form-control custom-input" placeholder="Area" />
                                        </div>
                                        <div className="col-lg-4 col-md-6 col-12">
                                            <label className="form-label custom-label">Pincode</label>
                                            <input type="text" className="form-control custom-input" placeholder="Pincode" />
                                        </div>
                                        <div className="col-lg-4 col-md-6 col-12">
                                            <label className="form-label custom-label">Website</label>
                                            <input type="text" className="form-control custom-input" placeholder="Website" />
                                        </div>

                                        <div className="col-lg-4 col-md-6 col-12">
                                            <label className="form-label custom-label">PAN No</label>
                                            <input type="text" className="form-control custom-input" placeholder="PAN No" />
                                        </div>
                                        <div className="col-lg-4 col-md-6 col-12">
                                            <label className="form-label custom-label">Referred By</label>
                                            <input type="text" className="form-control custom-input" placeholder="Referred By" />
                                        </div>
                                        <div className="col-lg-4 col-md-6 col-12">
                                            <label className="form-label custom-label">GST Address</label>
                                            <textarea className="form-control custom-input" rows={2} placeholder="GST Address"></textarea>
                                        </div>

                                        <div className="col-lg-4 col-md-6 col-12">
                                            <label className="form-label custom-label">Interested</label>
                                            <select className="form-control custom-input">
                                                <option>COLD</option>
                                            </select>
                                        </div>
                                        <div className="col-lg-8 col-md-6 col-12">
                                            <label className="form-label custom-label">Remarks</label>
                                            <textarea className="form-control custom-input" rows={2} placeholder="Remarks"></textarea>
                                        </div>
                                    </>
                                )}
                            </div>

                            {leadSubmitted && (
                                <div className="mt-4">
                                    <div
                                        className="add-contact-toggle"
                                        role="button"
                                        tabIndex={0}
                                        onClick={() => setShowAdditionalContacts((prev) => !prev)}
                                        onKeyDown={(e) => {
                                            if (e.key === "Enter" || e.key === " ") {
                                                setShowAdditionalContacts((prev) => !prev);
                                            }
                                        }}
                                    >
                                        Additional Contact Details
                                        <i className="bi bi-person-plus ms-2" aria-hidden="true"></i>
                                    </div>

                                    {showAdditionalContacts && (
                                        <div className="mt-3">
                                            {additionalContacts.map((rowId, index) => (
                                                <div className="additional-contact-row d-flex flex-wrap gap-2 align-items-end" key={rowId}>
                                                    <div className="field-grow">
                                                        <label className="form-label custom-label">Contact Person</label>
                                                        <input type="text" className="form-control custom-input" placeholder="Contact Person" />
                                                    </div>
                                                    <div className="field-grow">
                                                        <label className="form-label custom-label">Designation</label>
                                                        <select className="form-control custom-input">
                                                            <option>Chairman</option>
                                                            <option>Manager</option>
                                                            <option>Staff</option>
                                                        </select>
                                                    </div>
                                                    <div className="field-grow">
                                                        <label className="form-label custom-label">Mobile</label>
                                                        <input type="text" className="form-control custom-input" placeholder="Mobile" />
                                                    </div>
                                                    <div className="field-grow">
                                                        <label className="form-label custom-label">Email</label>
                                                        <input type="email" className="form-control custom-input" placeholder="Email" />
                                                    </div>
                                                    <div className="action-col d-flex justify-content-end">
                                                        {index === 0 ? (
                                                            <button
                                                                type="button"
                                                                className="btn add-user-new-btn btn-sm"
                                                                onClick={() => setAdditionalContacts((prev) => [...prev, Date.now()])}
                                                            >
                                                                Add
                                                            </button>
                                                        ) : (
                                                            <button
                                                                type="button"
                                                                className="btn btn-link p-0 text-danger"
                                                                aria-label="Remove contact"
                                                                onClick={() =>
                                                                    setAdditionalContacts((prev) => prev.filter((item) => item !== rowId))
                                                                }
                                                            >
                                                                <i className="bi bi-dash-circle" aria-hidden="true"></i>
                                                            </button>
                                                        )}
                                                    </div>
                                                </div>
                                            ))}
                                        </div>
                                    )}
                                </div>
                            )}
                            <div className="d-flex justify-content-end gap-2 mt-3">
                                <button
                                    type="button"
                                    className="btn btn-light-new-style"
                                    onClick={() => setShowForm(false)}
                                >
                                    Back
                                </button>
                                <button type="button" className="btn add-user-new-btn">
                                    Create Proposal
                                </button>
                            </div>
                        </div>
                    )}
                </div>
            </section>
        </>
    )
}

export default QuoationMarker;
