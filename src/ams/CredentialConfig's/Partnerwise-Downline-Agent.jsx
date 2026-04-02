import DataTable from 'react-data-table-component';
import { useMemo, useState } from 'react';
import * as XLSX from 'xlsx';

function PartnerwiseDownline() {
    const data = [
        { id: 1, partnerId: 'PT-1001', company: 'STT PAYTECHS PVT LTD', mobile: '7708722562', email: 'admin@sttech.in', date: '18/11/2025' },
        { id: 2, partnerId: 'PT-1002', company: 'AARBEETRAVELS', mobile: '7708722562', email: 'info@aarbee.in', date: '18/11/2025' },
        { id: 3, partnerId: 'PT-1003', company: 'HAPPYFARES', mobile: '7708722562', email: 'help@happyfares.in', date: '18/11/2025' },
        { id: 4, partnerId: 'PT-1004', company: 'STT PAYTECHS PVT LTD', mobile: '7708722562', email: 'admin@sttech.in', date: '18/11/2025' },
        { id: 5, partnerId: 'PT-1005', company: 'AARBEETRAVELS', mobile: '7708722562', email: 'info@aarbee.in', date: '18/11/2025' },
        { id: 6, partnerId: 'PT-1006', company: 'HAPPYFARES', mobile: '7708722562', email: 'help@happyfares.in', date: '18/11/2025' },
    ];

    const columns = [
        { name: 'S.No', selector: (row) => row.id, sortable: true, width: '70px' },
        { name: 'ID', selector: (row) => row.partnerId, sortable: true, width: '110px' },
        { name: 'Company Name', selector: (row) => row.company, sortable: true },
        { name: 'Mobile', selector: (row) => row.mobile, sortable: true, width: '140px' },
        { name: 'Email ID', selector: (row) => row.email, sortable: true },
        { name: 'Registered Date', selector: (row) => row.date, sortable: true, width: '140px' },
    ];

    const [searchText, setSearchText] = useState('');
    const [showTable, setShowTable] = useState(false);

    const filteredData = useMemo(() => {
        const text = searchText.toLowerCase();
        return data.filter((row) =>
            Object.values(row).some((value) => String(value).toLowerCase().includes(text))
        );
    }, [searchText, data]);

    const handleExport = () => {
        const exportRows = filteredData.map((row) => ({
            'S.No': row.id,
            ID: row.partnerId,
            'Company Name': row.company,
            Mobile: row.mobile,
            'Email ID': row.email,
            'Registered Date': row.date,
        }));
        const worksheet = XLSX.utils.json_to_sheet(exportRows);
        const workbook = XLSX.utils.book_new();
        XLSX.utils.book_append_sheet(workbook, worksheet, 'Partnerwise');
        XLSX.writeFile(workbook, 'partnerwise-downline.xlsx');
    };
    return (
        <>
            <section className="common-top-padding">
                <div className="container-fluid">
                    <div className="row">
                        <div className="col-md-12 col-12 d-flex align-items-center gap-2">
                            <i className="bi bi-people-fill increase-font-size" aria-hidden="true"></i>
                            <h4 className="user-admin-style mb-0">Partner Onboard Registration</h4>
                        </div>
                    </div>
                    <div className="custom-card-style mt-3">
                        <div className="row g-3 align-items-end">
                            <div className="col-lg-3 col-md-6 col-12">
                                <label className="form-label custom-label">
                                    Clients <span className="text-danger">*</span>
                                </label>
                                <select className="form-control custom-input">
                                    <option value="">Select Client</option>
                                    <option value="AarbeeTravels">AARBEETRAVELS</option>
                                </select>
                            </div>
                            <div className="col-lg-3 col-md-6 col-12">
                                <label className="form-label custom-label">
                                    Partner Type <span className="text-danger">*</span>
                                </label>
                                <select className="form-control custom-input">
                                    <option value="">Select Partner Type</option>
                                    <option value="B2B">B2B</option>
                                    <option value="B2C">B2C</option>
                                </select>
                            </div>
                            <div className="col-lg-2 col-md-6 col-12">
                                <label className="form-label custom-label">
                                    From Date <span className="text-danger">*</span>
                                </label>
                                <input type="date" className="form-control custom-input" />
                            </div>
                            <div className="col-lg-2 col-md-6 col-12">
                                <label className="form-label custom-label">
                                    To Date <span className="text-danger">*</span>
                                </label>
                                <input type="date" className="form-control custom-input" />
                            </div>
                            <div className="col-lg-2 col-md-6 col-12 d-flex justify-content-lg-end">
                                <button
                                    type="button"
                                    className="btn add-user-new-btn w-100 w-lg-auto px-4"
                                    onClick={() => setShowTable(true)}
                                >
                                    SUBMIT
                                </button>
                            </div>
                        </div>
                    </div>
                    {showTable && (
                        <div className="custom-card-style mt-3">
                            <div className="table-toolbar">
                                <div className="toolbar-left">
                                    <button type="button" className="btn btn-light export-btn" onClick={handleExport}>
                                        Export to Excel
                                    </button>
                                </div>
                                <div className="toolbar-right">
                                    <div className="search-box">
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
                                paginationRowsPerPageOptions={[5, 10, 25]}
                                highlightOnHover
                                dense
                                responsive
                            />
                        </div>
                    )}
                </div>
            </section>
        </>
    )
}

export default PartnerwiseDownline;
