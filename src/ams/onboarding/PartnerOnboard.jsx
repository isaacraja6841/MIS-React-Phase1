import DataTable from 'react-data-table-component';
import { useMemo, useState } from 'react';
import * as XLSX from 'xlsx';

function Partneronboarding() {
    const data = [
        {
            id: 1,
            groupName: 'STT PAYTECHS PVT LTD',
            clientName: 'HAPPYFARES',
            primaryMobile: '7896666666',
            supportMobile: '7896666666',
            supportEmail: 'help@happyfares.in',
            remarks: 'Sneha STT',
            updatedBy: '7708722562',
            updatedDate: '18/11/2025 13:00:26',
        },
        {
            id: 2,
            groupName: 'STT PAYTECHS PVT LTD',
            clientName: 'HAPPYFARES',
            primaryMobile: '7896666666',
            supportMobile: '7896666666',
            supportEmail: 'help@happyfares.in',
            remarks: 'Sneha STT',
            updatedBy: '7708722562',
            updatedDate: '18/11/2025 13:00:26',
        },
        {
            id: 3,
            groupName: 'STT PAYTECHS PVT LTD',
            clientName: 'HAPPYFARES',
            primaryMobile: '7896666666',
            supportMobile: '7896666666',
            supportEmail: 'help@happyfares.in',
            remarks: 'Sneha STT',
            updatedBy: '7708722562',
            updatedDate: '18/11/2025 13:00:26',
        },
        {
            id: 4,
            groupName: 'STT PAYTECHS PVT LTD',
            clientName: 'HAPPYFARES',
            primaryMobile: '7896666666',
            supportMobile: '7896666666',
            supportEmail: 'help@happyfares.in',
            remarks: 'Sneha STT',
            updatedBy: '7708722562',
            updatedDate: '18/11/2025 13:00:26',
        },
        {
            id: 5,
            groupName: 'STT PAYTECHS PVT LTD',
            clientName: 'HAPPYFARES',
            primaryMobile: '7896666666',
            supportMobile: '7896666666',
            supportEmail: 'help@happyfares.in',
            remarks: 'Sneha STT',
            updatedBy: '7708722562',
            updatedDate: '18/11/2025 13:00:26',
        },
    ];

    const columns = [
        { name: 'S.No', selector: (row) => row.id, sortable: true, width: '70px' },
        { name: 'GroupName', selector: (row) => row.groupName, sortable: true },
        { name: 'Client Name', selector: (row) => row.clientName, sortable: true },
        { name: 'Primary Mobile NO', selector: (row) => row.primaryMobile, sortable: true },
        { name: 'Support Mobile NO', selector: (row) => row.supportMobile, sortable: true },
        { name: 'Support EmailID', selector: (row) => row.supportEmail, sortable: true },
        { name: 'Remarks', selector: (row) => row.remarks, sortable: true },
        { name: 'UpdatedBy', selector: (row) => row.updatedBy, sortable: true },
        { name: 'UpdatedDate', selector: (row) => row.updatedDate, sortable: true },
        {
            name: 'Action',
            cell: () => (
                <button type="button" className="btn btn-link p-0 edit-link-icon" aria-label="Edit">
                    <i className="bi bi-pencil-square" aria-hidden="true"></i>
                </button>
            ),
            sortable: false,
            width: '80px',
        },
    ];

    const [searchText, setSearchText] = useState('');
    const [showForm, setShowForm] = useState(false);
    const [documents, setDocuments] = useState([1]);
    const filteredData = useMemo(() => {
        const text = searchText.toLowerCase();
        return data.filter((row) =>
            Object.values(row).some((value) => String(value).toLowerCase().includes(text))
        );
    }, [searchText, data]);

    const handleExport = () => {
        const exportRows = filteredData.map((row) => ({
            'S.No': row.id,
            GroupName: row.groupName,
            'Client Name': row.clientName,
            'Primary Mobile NO': row.primaryMobile,
            'Support Mobile NO': row.supportMobile,
            'Support EmailID': row.supportEmail,
            Remarks: row.remarks,
            UpdatedBy: row.updatedBy,
            UpdatedDate: row.updatedDate,
        }));
        const worksheet = XLSX.utils.json_to_sheet(exportRows);
        const workbook = XLSX.utils.book_new();
        XLSX.utils.book_append_sheet(workbook, worksheet, 'Clients');
        XLSX.writeFile(workbook, 'clients.xlsx');
    };

    return (
        <>
            <section className="common-top-padding">
                <div className="container-fluid">
                    <div className="row">
                        <div className="col-md-6 col-6 d-flex align-items-center gap-2">
                            <i className="bi bi-person-add increase-font-size" aria-hidden="true"></i>
                            <h5 className="user-admin-style mb-0">Client Master</h5>
                        </div>
                        <div className="col-md-6 col-6 d-flex justify-content-end">
                            <button type="button" className="btn add-user-new-btn" onClick={() => setShowForm(true)}>
                                <i className="bi bi-person-plus me-2" aria-hidden="true"></i>
                                Add Client
                            </button>
                        </div>
                    </div>
                    <div className="custom-card-style mt-3">
                        {!showForm && (
                            <div className="partner-card mt-3">
                                <div className="partner-toolbar">
                                    <div className="partner-toolbar-left">
                                        <button type="button" className="btn btn-light partner-export-btn" onClick={handleExport}>
                                            Export to Excel
                                        </button>
                                    </div>
                                    <div className="partner-toolbar-right">
                                        <div className="partner-search-box">
                                            <i className="bi bi-search" aria-hidden="true"></i>
                                            <input
                                                type="text"
                                                className="form-control form-control-sm"
                                                placeholder="Search..."
                                                value={searchText}
                                                onChange={(e) => setSearchText(e.target.value)}
                                            />
                                        </div>
                                    </div>
                                </div>
                                <DataTable
                                    columns={columns}
                                    data={filteredData}
                                    pagination
                                    paginationPerPage={5}
                                    paginationRowsPerPageOptions={[5, 10, 25, 100]}
                                    highlightOnHover
                                    striped
                                    dense
                                />
                            </div>
                        )}

                        {showForm && (
                            <div className="partner-card mt-3">
                                <div className="accordion" id="partnerClientAccordion">
                                    <div className="accordion-item">
                                        <h2 className="accordion-header" id="partnerClientHeading">
                                            <button
                                                className="accordion-button"
                                                type="button"
                                                data-bs-toggle="collapse"
                                                data-bs-target="#partnerClientCollapse"
                                                aria-expanded="true"
                                                aria-controls="partnerClientCollapse"
                                            >
                                                Add Client Details
                                            </button>
                                        </h2>
                                        <div
                                            id="partnerClientCollapse"
                                            className="accordion-collapse collapse show"
                                            aria-labelledby="partnerClientHeading"
                                        >
                                            <div className="accordion-body">
                                                <div className="row g-3">
                                                    <div className="col-lg-3 col-md-6 col-12">
                                                        <label className="form-label custom-label">
                                                            Bill Type <span className="text-danger">*</span>
                                                        </label>
                                                        <select className="form-control custom-input">
                                                            <option value="">Select Bill Type</option>
                                                            <option value="prepaid">Prepaid</option>
                                                            <option value="postpaid">Postpaid</option>
                                                        </select>
                                                    </div>
                                                    <div className="col-lg-3 col-md-6 col-12">
                                                        <label className="form-label custom-label">
                                                            Group<span className="text-danger">*</span>
                                                        </label>
                                                        <select className="form-control custom-input">
                                                            <option value="">Select Bill Type</option>
                                                            <option value="prepaid">Prepaid</option>
                                                            <option value="postpaid">Postpaid</option>
                                                        </select>
                                                    </div>
                                                    <div className="col-lg-3 col-md-6 col-12">
                                                        <label className="form-label custom-label">Primary Mobile No <span className="text-danger">*</span></label>
                                                        <input type="text" className="form-control custom-input" placeholder="Primary Mobile" />
                                                    </div>
                                                    <div className="col-lg-3 col-md-6 col-12">
                                                        <label className="form-label custom-label">
                                                            Status<span className="text-danger">*</span>
                                                        </label>
                                                        <select className="form-control custom-input">
                                                            <option value="">Select Bill Type</option>
                                                            <option value="prepaid">Prepaid</option>
                                                            <option value="postpaid">Postpaid</option>
                                                        </select>
                                                    </div>
                                                    <div className="col-lg-3 col-md-6 col-12">
                                                        <label className="form-label custom-label">Partner Name <span className="text-danger">*</span></label>
                                                        <input type="text" className="form-control custom-input" placeholder="Partner Name" />
                                                    </div>
                                                    <div className="col-lg-3 col-md-6 col-12">
                                                        <label className="form-label custom-label">Support Mobile No <span className="text-danger">*</span></label>
                                                        <input type="text" className="form-control custom-input" placeholder="Support Mobile No" />
                                                    </div>
                                                    <div className="col-lg-3 col-md-6 col-12">
                                                        <label className="form-label custom-label">Invoice Company Name <span className="text-danger">*</span></label>
                                                        <input type="text" className="form-control custom-input" placeholder="Invoice Company Name" />
                                                    </div>
                                                    <div className="col-lg-3 col-md-6 col-12">
                                                        <label className="form-label custom-label">Support Email <span className="text-danger">*</span></label>
                                                        <input type="text" className="form-control custom-input" placeholder="Support Email" />
                                                    </div>
                                                </div>

                                            </div>
                                        </div>
                                    </div>
                                </div>

                                <div className="accordion mt-4" id="partnerAddressAccordion">
                                    <div className="accordion-item">
                                        <h2 className="accordion-header" id="partnerAddressHeading">
                                            <button
                                                className="accordion-button collapsed"
                                                type="button"
                                                data-bs-toggle="collapse"
                                                data-bs-target="#partnerAddressCollapse"
                                                aria-expanded="false"
                                                aria-controls="partnerAddressCollapse"
                                            >
                                                Address Details
                                            </button>
                                        </h2>
                                        <div
                                            id="partnerAddressCollapse"
                                            className="accordion-collapse collapse"
                                            aria-labelledby="partnerAddressHeading"
                                        >
                                            <div className="accordion-body">
                                                <div className="row g-3">
                                                    <div className="col-lg-3 col-md-6 col-12">
                                                        <label className="form-label custom-label">
                                                            Address
                                                        </label>
                                                        <textarea
                                                            className="form-control custom-input"
                                                            rows={2}
                                                            placeholder="Address"
                                                        ></textarea>
                                                    </div>
                                                    <div className="col-lg-3 col-md-6 col-12">
                                                        <label className="form-label custom-label">
                                                            State<span className="text-danger">*</span>
                                                        </label>
                                                        <select className="form-control custom-input">
                                                            <option value="">Select Bill Type</option>
                                                            <option value="prepaid">Prepaid</option>
                                                            <option value="postpaid">Postpaid</option>
                                                        </select>
                                                    </div>
                                                    <div className="col-lg-3 col-md-6 col-12">
                                                        <label className="form-label custom-label">Area</label>
                                                        <input type="text" className="form-control custom-input" placeholder="Area" />
                                                    </div>
                                                    <div className="col-lg-3 col-md-6 col-12">
                                                        <label className="form-label custom-label"> Fax</label>
                                                        <input type="text" className="form-control custom-input" placeholder="Fax" />
                                                    </div>
                                                    <div className="col-lg-3 col-md-6 col-12">
                                                        <label className="form-label custom-label">
                                                            City <span className="text-danger">*</span>
                                                        </label>
                                                        <select className="form-control custom-input">
                                                            <option value="">Select Bill Type</option>
                                                            <option value="prepaid">Prepaid</option>
                                                            <option value="postpaid">Postpaid</option>
                                                        </select>
                                                    </div>
                                                    <div className="col-lg-3 col-md-6 col-12">
                                                        <label className="form-label custom-label">Pincode <span className="text-danger">*</span></label>
                                                        <input type="text" className="form-control custom-input" placeholder="Pincode" />
                                                    </div>
                                                    <div className="col-lg-3 col-md-6 col-12">
                                                        <label className="form-label custom-label">Country <span className="text-danger">*</span></label>
                                                        <select className="form-control custom-input">
                                                            <option value="">Select Bill Type</option>
                                                            <option value="prepaid">Prepaid</option>
                                                            <option value="postpaid">Postpaid</option>
                                                        </select>
                                                    </div>
                                                </div>

                                            </div>
                                        </div>
                                    </div>
                                </div>

                                <div className="accordion mt-4" id="partnerOtherAccordion">
                                    <div className="accordion-item">
                                        <h2 className="accordion-header" id="partnerOtherHeading">
                                            <button
                                                className="accordion-button collapsed"
                                                type="button"
                                                data-bs-toggle="collapse"
                                                data-bs-target="#partnerOtherCollapse"
                                                aria-expanded="false"
                                                aria-controls="partnerOtherCollapse"
                                            >
                                                PAN/GST Details
                                            </button>
                                        </h2>
                                        <div
                                            id="partnerOtherCollapse"
                                            className="accordion-collapse collapse"
                                            aria-labelledby="partnerOtherHeading"
                                        >
                                            <div className="accordion-body">
                                                <div className="row g-3">
                                                    <div className="col-lg-3 col-md-6 col-12">
                                                        <label className="form-label custom-label">
                                                            Website
                                                        </label>
                                                        <input type="text" className="form-control custom-input" placeholder="Website" />
                                                    </div>
                                                    <div className="col-lg-3 col-md-6 col-12">
                                                        <label className="form-label custom-label">
                                                            GST Address
                                                        </label>
                                                        <textarea
                                                            className="form-control custom-input"
                                                            rows={2}
                                                            placeholder="Address"
                                                        ></textarea>
                                                    </div>
                                                    <div className="col-lg-3 col-md-6 col-12">
                                                        <label className="form-label custom-label">PAN No <span className="text-danger">*</span></label>
                                                        <input type="text" className="form-control custom-input" placeholder="PAN No" />
                                                    </div>
                                                    <div className="col-lg-3 col-md-6 col-12">
                                                        <label className="form-label custom-label">Payment Req Email</label>
                                                        <input type="text" className="form-control custom-input" placeholder="Payment Req Email" />
                                                    </div>
                                                    <div className="col-lg-3 col-md-6 col-12">
                                                        <label className="form-label custom-label">GST No <span className="text-danger">*</span></label>
                                                        <input type="text" className="form-control custom-input" placeholder="GST No " />
                                                    </div>
                                                </div>
                                            </div>
                                        </div>
                                    </div>
                                </div>

                                <div className="accordion mt-4" id="partnerFourthAccordion">
                                    <div className="accordion-item">
                                        <h2 className="accordion-header" id="partnerFourthHeading">
                                            <button
                                                className="accordion-button collapsed"
                                                type="button"
                                                data-bs-toggle="collapse"
                                                data-bs-target="#partnerFourthCollapse"
                                                aria-expanded="false"
                                                aria-controls="partnerFourthCollapse"
                                            >
                                                Contact Person Details
                                            </button>
                                        </h2>
                                        <div
                                            id="partnerFourthCollapse"
                                            className="accordion-collapse collapse"
                                            aria-labelledby="partnerFourthHeading"
                                        >
                                            <div className="accordion-body">
                                                <div className="row g-3">
                                                    <div className="col-lg-3 col-md-6 col-12">
                                                        <label className="form-label custom-label">Name </label>
                                                        <input type="text" className="form-control custom-input" placeholder="Name" />
                                                    </div>
                                                    <div className="col-lg-3 col-md-6 col-12">
                                                        <label className="form-label custom-label">
                                                            Designation
                                                        </label>
                                                        <select className="form-control custom-input">
                                                            <option value="">Select Bill Type</option>
                                                            <option value="prepaid">Prepaid</option>
                                                            <option value="postpaid">Postpaid</option>
                                                        </select>
                                                    </div>
                                                    <div className="col-lg-3 col-md-6 col-12">
                                                        <label className="form-label custom-label">Mobile </label>
                                                        <input type="text" className="form-control custom-input" placeholder="Mobile" />
                                                    </div>
                                                    <div className="col-lg-3 col-md-6 col-12">
                                                        <label className="form-label custom-label">Email</label>
                                                        <input type="text" className="form-control custom-input" placeholder="Email" />
                                                    </div>
                                                </div>
                                            </div>
                                        </div>
                                    </div>
                                </div>

                                <div className="accordion mt-4" id="partnerDocumentAccordion">
                                    <div className="accordion-item">
                                        <h2 className="accordion-header" id="partnerDocumentHeading">
                                            <button
                                                className="accordion-button collapsed"
                                                type="button"
                                                data-bs-toggle="collapse"
                                                data-bs-target="#partnerDocumentCollapse"
                                                aria-expanded="false"
                                                aria-controls="partnerDocumentCollapse"
                                            >
                                                Document Upload
                                            </button>
                                        </h2>
                                        <div
                                            id="partnerDocumentCollapse"
                                            className="accordion-collapse collapse"
                                            aria-labelledby="partnerDocumentHeading"
                                        >
                                            <div className="accordion-body">
                                                {documents.map((docId, index) => (
                                                    <div className="row g-3 align-items-end doc-row" key={docId}>
                                                        <div className="col-lg-3 col-md-6 col-12">
                                                            <label className="form-label custom-label">
                                                                Document Type
                                                            </label>
                                                            <select className="form-control custom-input">
                                                                <option value="">Select Document Type</option>
                                                                <option value="aadhaar">Aadhaar</option>
                                                                <option value="pan">PAN</option>
                                                                <option value="passport">Passport</option>
                                                                <option value="other">Other</option>
                                                            </select>
                                                        </div>
                                                        <div className="col-lg-3 col-md-6 col-12">
                                                            <label className="form-label custom-label">
                                                                DOC File
                                                            </label>
                                                            <input type="file" className="form-control custom-input" />
                                                        </div>
                                                        {index === 0 && (
                                                            <div className="col-lg-3 col-md-6 col-12">
                                                                <button
                                                                    type="button"
                                                                    className="btn add-user-new-btn"
                                                                    onClick={() => setDocuments((prev) => [...prev, Date.now()])}
                                                                >
                                                                    Add
                                                                </button>
                                                            </div>
                                                        )}
                                                        {index > 0 && (
                                                            <div className="col-lg-3 col-md-6 col-12 d-flex">
                                                                <button
                                                                    type="button"
                                                                    className="btn btn-link p-0 text-danger"
                                                                    aria-label="Remove Document"
                                                                    onClick={() =>
                                                                        setDocuments((prev) => prev.filter((item) => item !== docId))
                                                                    }
                                                                >
                                                                    <i className="bi bi-trash" aria-hidden="true"></i>
                                                                </button>
                                                            </div>
                                                        )}
                                                    </div>
                                                ))}
                                            </div>
                                        </div>
                                    </div>
                                </div>

                                <div className="accordion mt-4" id="partnerServerAccordion">
                                    <div className="accordion-item">
                                        <h2 className="accordion-header" id="partnerServerHeading">
                                            <button
                                                className="accordion-button collapsed"
                                                type="button"
                                                data-bs-toggle="collapse"
                                                data-bs-target="#partnerServerCollapse"
                                                aria-expanded="false"
                                                aria-controls="partnerServerCollapse"
                                            >
                                                Server Details / Marginal Gross
                                            </button>
                                        </h2>
                                        <div
                                            id="partnerServerCollapse"
                                            className="accordion-collapse collapse"
                                            aria-labelledby="partnerServerHeading"
                                        >
                                            <div className="accordion-body">
                                                <div className="row g-3">
                                                    <div className="col-lg-3 col-md-6 col-12">
                                                        <label className="form-label custom-label">Elastic Server IP</label>
                                                        <input
                                                            type="text"
                                                            className="form-control custom-input"
                                                            placeholder="Elastic Server IP"
                                                        />
                                                    </div>
                                                    <div className="col-lg-3 col-md-6 col-12">
                                                        <label className="form-label custom-label">Elastic Server Index Name</label>
                                                        <input
                                                            type="text"
                                                            className="form-control custom-input"
                                                            placeholder="Elastic Server Index Name"
                                                        />
                                                    </div>
                                                    <div className="col-lg-3 col-md-6 col-12">
                                                        <label className="form-label custom-label">Database IPAddress</label>
                                                        <input
                                                            type="text"
                                                            className="form-control custom-input"
                                                            placeholder="Database IPAddress"
                                                        />
                                                    </div>
                                                    <div className="col-lg-3 col-md-6 col-12">
                                                        <label className="form-label custom-label">Database Name</label>
                                                        <input
                                                            type="text"
                                                            className="form-control custom-input"
                                                            placeholder="Database Name"
                                                        />
                                                    </div>
                                                    <div className="col-lg-3 col-md-6 col-12">
                                                        <label className="form-label custom-label">Database UserName</label>
                                                        <input
                                                            type="text"
                                                            className="form-control custom-input"
                                                            placeholder="Database UserName"
                                                        />
                                                    </div>
                                                    <div className="col-lg-3 col-md-6 col-12">
                                                        <label className="form-label custom-label">Database Password</label>
                                                        <input
                                                            type="text"
                                                            className="form-control custom-input"
                                                            placeholder="Database Password"
                                                        />
                                                    </div>
                                                    <div className="col-lg-3 col-md-6 col-12">
                                                        <label className="form-label custom-label">Airline Host URL</label>
                                                        <input
                                                            type="text"
                                                            className="form-control custom-input"
                                                            placeholder="Airline Host URL"
                                                        />
                                                    </div>
                                                    <div className="col-lg-3 col-md-6 col-12">
                                                        <label className="form-label custom-label">Key Store Elastic Server IP</label>
                                                        <input
                                                            type="text"
                                                            className="form-control custom-input"
                                                            placeholder="Key Store Elastic Server IP"
                                                        />
                                                    </div>
                                                </div>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                                <div className='row mt-3'>
                                    <div className='col-12'>
                                         <label className="form-label custom-label">Remarks <span className="text-danger">*</span></label>
                                        <textarea
                                            className="form-control"
                                            rows={3}
                                            placeholder="Address"
                                        ></textarea>
                                    </div>
                                </div>
                                <div className="d-flex justify-content-end gap-2 mt-4">
                                    <button
                                        type="button"
                                        className="btn btn-light-new-style"
                                        onClick={() => setShowForm(false)}
                                    >
                                        Back to List
                                    </button>
                                    <button type="button" className="btn add-user-new-btn">
                                        Submit
                                    </button>
                                </div>
                            </div>
                        )}
                    </div>
                </div>
            </section>
        </>
    );
}

export default Partneronboarding;
