import DataTable from 'react-data-table-component';
import { useMemo, useState } from 'react';
import * as XLSX from 'xlsx';

function ChannelCredentials() {
    const [selectedClient, setSelectedClient] = useState('');
    const [selectedType, setSelectedType] = useState('');
    const [showTable, setShowTable] = useState(false);
    const [showAddForm, setShowAddForm] = useState(false);
    const [searchText, setSearchText] = useState('');

    const data = [
        {
            id: 1,
            type: 'S',
            provider: 'SINCH',
            mobile: 'sttpayalt',
            url: 'https://push1.aclgatewa.../messages.json',
            username: '6CAB6A55F049466F385815152710EBOC',
            password: 'D1915CADF8FEAE49C8AC9E43CB2BE96BB',
            address: 'TKTALT',
            status: 'Active',
            createdBy: '8148886841',
            createdDate: '2024-11-19T16:15:29.2',
        },
    ];

    const columns = [
        { name: 'S.No', selector: (row) => row.id, sortable: true, width: '70px' },
        { name: 'Type', selector: (row) => row.type, sortable: true, width: '90px' },
        { name: 'SMS Provider', selector: (row) => row.provider, sortable: true, wrap: true, grow: 1 },
        { name: 'SMS Mobile', selector: (row) => row.mobile, sortable: true, wrap: true, grow: 1 },
        { name: 'SMS URL', selector: (row) => row.url, sortable: true, wrap: true, grow: 2 },
        { name: 'SMS UserName', selector: (row) => row.username, sortable: true, wrap: true, grow: 2 },
        { name: 'SMS Password', selector: (row) => row.password, sortable: true, wrap: true, grow: 2 },
        { name: 'SMS Address', selector: (row) => row.address, sortable: true, wrap: true, grow: 1 },
        { name: 'Status', selector: (row) => row.status, sortable: true, width: '110px' },
        { name: 'CreatedBy', selector: (row) => row.createdBy, sortable: true, width: '130px' },
        { name: 'Created Date', selector: (row) => row.createdDate, sortable: true, width: '160px' },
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
            'SMS Provider': row.provider,
            'SMS Mobile': row.mobile,
            'SMS URL': row.url,
            'SMS UserName': row.username,
            'SMS Password': row.password,
            'SMS Address': row.address,
            Status: row.status,
            CreatedBy: row.createdBy,
            'Created Date': row.createdDate,
        }));
        const worksheet = XLSX.utils.json_to_sheet(exportRows);
        const workbook = XLSX.utils.book_new();
        XLSX.utils.book_append_sheet(workbook, worksheet, 'Channel Credentials');
        XLSX.writeFile(workbook, 'channel-credentials.xlsx');
    };
    return (
        <>
            <section className="common-top-padding">
                <div className="container-fluid">
                    <div className="row">
                        <div className="col-md-12 col-12 d-flex align-items-center gap-2">
                            <i className="bi bi-broadcast increase-font-size" aria-hidden="true"></i>
                            <h4 className="user-admin-style mb-0">Channel</h4>
                        </div>
                    </div>
                    {!showAddForm && (
                        <>
                            <div className="custom-card-style mt-3">
                                <div className="row g-3 align-items-end">
                                    <div className="col-md-4 col-12 mt-2">
                                        <label className="form-label custom-label">Clients</label>
                                        <select
                                            className="form-control custom-input"
                                            value={selectedClient}
                                            onChange={(event) => setSelectedClient(event.target.value)}
                                        >
                                            <option value="">--Select--</option>
                                            <option value="AARBEETRAVELS">AARBEETRAVELS</option>
                                        </select>
                                    </div>
                                    <div className="col-md-4 col-12 mt-2">
                                        <label className="form-label custom-label">Type</label>
                                        <select
                                            className="form-control custom-input"
                                            value={selectedType}
                                            onChange={(event) => setSelectedType(event.target.value)}
                                        >
                                            <option value="">--Select--</option>
                                            <option value="SMS">SMS</option>
                                            <option value="Email">Email</option>
                                            <option value="WhatsApp">WhatsApp</option>
                                        </select>
                                    </div>
                                    <div className="col-md-2 col-12 d-flex justify-content-md-end mt-2">
                                        <button
                                            type="button"
                                            className="btn add-user-new-btn w-100 w-md-auto px-4"
                                            onClick={() => {
                                                if (selectedClient && selectedType) {
                                                    setShowTable(true);
                                                }
                                            }}
                                        >
                                            SUBMIT
                                        </button>
                                    </div>
                                    <div className="col-md-2 col-12 d-flex justify-content-md-start">
                                        <button
                                            type="button"
                                            className="btn add-user-new-btn w-100 w-md-auto px-4"
                                            onClick={() => setShowAddForm(true)}
                                        >
                                            <i className="bi bi-plus-lg me-2" aria-hidden="true"></i>
                                            ADD CHANNEL
                                        </button>
                                    </div>
                                </div>
                            </div>
                            {showTable && (
                                <div className="custom-card-style mt-3">
                                    <div className="table-toolbar mt-1">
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
                                    <div className="channel-credentials-fit">
                                        <DataTable
                                            className="channel-credentials-table"
                                            columns={columns}
                                            data={filteredData}
                                            pagination
                                            paginationPerPage={5}
                                            paginationRowsPerPageOptions={[5, 10, 25]}
                                            highlightOnHover
                                            dense
                                        />
                                    </div>
                                </div>
                            )}
                        </>
                    )}
                    {showAddForm && (
                        <div className="custom-card-style mt-3">
                            <div className="d-flex flex-wrap  gap-2 mb-3">
                                <div className="custom-label">
                                    Client: <span className="text-danger">{selectedClient || 'BALAJITOURANDTRAVELS'}</span>
                                </div>
                                <div className="custom-label ms-4">
                                    Type: <span className="text-danger">{selectedType || 'SMS'}</span>
                                </div>
                            </div>
                            <div className="row g-3 align-items-end">
                                <div className="col-md-2 col-12">
                                    <label className="form-label custom-label">
                                        SMS Provider <span className="text-danger">*</span>
                                    </label>
                                    <select className="form-control custom-input">
                                        <option value="">--Select--</option>
                                        <option value="SINCH">SINCH</option>
                                    </select>
                                </div>
                                <div className="col-md-2 col-12">
                                    <label className="form-label custom-label">
                                        SMS Mobile <span className="text-danger">*</span>
                                    </label>
                                    <input type="text" className="form-control custom-input" placeholder="SMS Mobile" />
                                </div>
                                <div className="col-md-2 col-12">
                                    <label className="form-label custom-label">
                                        SMS URL <span className="text-danger">*</span>
                                    </label>
                                    <input type="text" className="form-control custom-input" placeholder="SMS URL" />
                                </div>
                                <div className="col-md-2 col-12">
                                    <label className="form-label custom-label">
                                        SMS UserName <span className="text-danger">*</span>
                                    </label>
                                    <input type="text" className="form-control custom-input" placeholder="SMS UserName" />
                                </div>
                                <div className="col-md-2 col-12">
                                    <label className="form-label custom-label">
                                        SMS Password <span className="text-danger">*</span>
                                    </label>
                                    <input type="text" className="form-control custom-input" placeholder="SMS Password" />
                                </div>
                                <div className="col-md-2 col-12">
                                    <label className="form-label custom-label">
                                        SMS Address <span className="text-danger">*</span>
                                    </label>
                                    <input type="text" className="form-control custom-input" placeholder="SMS Address" />
                                </div>
                            </div>
                            <div className="d-flex justify-content-center gap-2 mt-3 form-action-row">
                                <button
                                    type="button"
                                    className="btn btn-light-new-style"
                                    onClick={() => setShowAddForm(false)}
                                >
                                    <i className="bi bi-arrow-left me-2" aria-hidden="true"></i>
                                    Back
                                </button>
                                <button type="button" className="btn add-user-new-btn">
                                    Create
                                </button>
                            </div>
                        </div>
                    )}
                </div>
            </section>
        </>
    )
}
export default ChannelCredentials;
