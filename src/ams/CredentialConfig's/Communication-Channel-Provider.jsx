import DataTable from 'react-data-table-component';
import { useMemo, useState } from 'react';
import * as XLSX from 'xlsx';

function CommunicationChannel() {
    const [selectedType, setSelectedType] = useState('');
    const [searchText, setSearchText] = useState('');
    const [showAddForm, setShowAddForm] = useState(false);

    const data = [
        {
            id: 1,
            type: 'S',
            providerCode: 'SINCH',
            providerName: 'SINCH',
            status: 'Active',
            updatedDate: '26/04/2024 11:14:20',
            createdBy: 'Admin',
        },
    ];

    const columns = [
        { name: 'S.No', selector: (row) => row.id, sortable: true, width: '70px' },
        { name: 'Type', selector: (row) => row.type, sortable: true, width: '80px' },
        { name: 'Provider Code', selector: (row) => row.providerCode, sortable: true },
        { name: 'Provider Name', selector: (row) => row.providerName, sortable: true },
        { name: 'Status', selector: (row) => row.status, sortable: true, width: '100px' },
        { name: 'Updated Date', selector: (row) => row.updatedDate, sortable: true, width: '180px' },
        { name: 'CreatedBy', selector: (row) => row.createdBy, sortable: true, width: '130px' },
        {
            name: 'Action',
            cell: () => (
                <a href="/" className="edit-link-icon text-decoration-none">
                    <i className="bi bi-pencil-square"></i>
                </a>
            ),
            sortable: false,
            width: '90px',
        },
    ];

    const filteredData = useMemo(() => {
        const text = searchText.toLowerCase();
        return data.filter((row) =>
            Object.values(row).some((value) => String(value).toLowerCase().includes(text))
        );
    }, [searchText, data]);

    const handleExport = () => {
        const exportRows = filteredData.map((row) => ({
            'S.No': row.id,
            Type: row.type,
            'Provider Code': row.providerCode,
            'Provider Name': row.providerName,
            Status: row.status,
            'Updated Date': row.updatedDate,
            CreatedBy: row.createdBy,
        }));
        const worksheet = XLSX.utils.json_to_sheet(exportRows);
        const workbook = XLSX.utils.book_new();
        XLSX.utils.book_append_sheet(workbook, worksheet, 'Channel Providers');
        XLSX.writeFile(workbook, 'communication-channel-providers.xlsx');
    };
    return (
        <>
            <section className="common-top-padding">
                <div className="container-fluid">
                    <div className="row">
                        <div className="col-md-12 col-12 d-flex align-items-center gap-2">
                            <i className="bi bi-broadcast increase-font-size" aria-hidden="true"></i>
                            <h4 className="user-admin-style mb-0">Communication Channel Provider</h4>
                        </div>
                    </div>
                    {!showAddForm && (
                        <>
                            <div className="custom-card-style mt-3">
                                <div className="row g-3 align-items-end">
                                    <div className="col-md-3 col-12 mt-2">
                                        <label className="form-label custom-label">Types</label>
                                        <select
                                            className="form-control custom-input"
                                            value={selectedType}
                                            onChange={(event) => setSelectedType(event.target.value)}
                                        >
                                            <option value="">Select Type</option>
                                            <option value="SMS">SMS</option>
                                            <option value="Email">Email</option>
                                            <option value="WhatsApp">WhatsApp</option>
                                        </select>
                                    </div>
                                    <div className="col-md-2 col-12 d-flex justify-content-md-start">
                                        <button
                                            type="button"
                                            className="btn add-user-new-btn px-4"
                                            onClick={() => setShowAddForm(true)}
                                        >
                                            Add Channel
                                        </button>
                                    </div>
                                </div>
                            </div>
                            {selectedType && (
                                <div className="custom-card-style mt-3">
                                    <div className="table-toolbar mt-0">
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
                        </>
                    )}
                    {showAddForm && (
                        <div className="custom-card-style mt-3">
                            <div className="row g-3 align-items-end">
                                <div className="col-md-3 col-12 mt-2">
                                    <label className="form-label custom-label">Provider Code</label>
                                    <input
                                        type="text"
                                        className="form-control custom-input"
                                        placeholder="Provider Code"
                                    />
                                </div>
                                <div className="col-md-3 col-12 mt-2">
                                    <label className="form-label custom-label">Provider Name</label>
                                    <input
                                        type="text"
                                        className="form-control custom-input"
                                        placeholder="Provider Name"
                                    />
                                </div>
                                <div className="col-md-3 col-12 mt-2">
                                    <label className="form-label custom-label">Status</label>
                                    <select className="form-control custom-input">
                                        <option value="Active">Active</option>
                                        <option value="Inactive">Inactive</option>
                                    </select>
                                </div>
                                <div className="col-md-auto col-12 mt-2 d-flex justify-content-md-end ms-md-auto action-col">
                                    <button
                                        type="button"
                                        className="btn btn-light-new-style action-btn"
                                        onClick={() => setShowAddForm(false)}
                                    >
                                        <i className="bi bi-arrow-left me-2" aria-hidden="true"></i>
                                        Back
                                    </button>
                                    <button type="button" className="btn add-user-new-btn action-btn">
                                        Create 
                                    </button>
                                </div>
                            </div>
                        </div>
                    )}
                </div>
            </section>
        </>

    )
}

export default CommunicationChannel;
