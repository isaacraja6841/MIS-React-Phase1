import DataTable from 'react-data-table-component';
import { useMemo, useState } from 'react';

function RoleCreationUpdation() {
    const data = [
        { id: 1, consoleName: 'Admin', roleName: 'Operations', status: 'Active' },
        { id: 2, consoleName: 'Finance', roleName: 'Finance', status: 'Active' },
        { id: 3, consoleName: 'Support', roleName: 'Support', status: 'Inactive' },
        { id: 4, consoleName: 'HR', roleName: 'HR', status: 'Active' },
        { id: 5, consoleName: 'QA', roleName: 'QA', status: 'Inactive' },
    ];

    const columns = [
        { name: 'S.No', selector: (row) => row.id, sortable: true, width: '70px' },
        { name: 'Console Name', selector: (row) => row.consoleName, sortable: true },
        { name: 'Role Name', selector: (row) => row.roleName, sortable: true },
        {
            name: 'Status',
            selector: (row) => row.status,
            cell: (row) => (
                <i
                    className={`bi ${row.status === 'Active' ? 'bi-check-circle-fill text-success' : 'bi-x-circle-fill text-danger'}`}
                    aria-label={row.status}
                    title={row.status}
                ></i>
            ),
            sortable: false,
            width: '90px',
        },
        {
            name: 'Action',
            cell: () => (
                <button type="button" className="btn btn-link p-0 role-edit-btn" aria-label="Edit role">
                    <i className="bi bi-pencil-square" aria-hidden="true"></i>
                </button>
            ),
            sortable: false,
            width: '90px',
        },
    ];

    const [searchText, setSearchText] = useState('');
    const [showForm, setShowForm] = useState(false);
    const filteredData = useMemo(() => {
        const text = searchText.toLowerCase();
        return data.filter((row) =>
            Object.values(row).some((value) => String(value).toLowerCase().includes(text))
        );
    }, [searchText, data]);

    return (
        <>
            <section className="common-top-padding">
                <div className="container-fluid">
                    <div className="row">
                        <div className="col-md-6 col-6 d-flex align-items-center gap-2">
                            <i className="bi bi-person-add increase-font-size" aria-hidden="true"></i>
                            <h5 className="user-admin-style mb-0">Admin Role New/Existing</h5>
                        </div>
                        <div className="col-md-6 col-6 d-flex justify-content-end">
                            <button
                                type="button"
                                className="btn add-user-new-btn"
                                onClick={() => setShowForm(true)}
                            >
                                <i className="bi bi-person-plus me-2" aria-hidden="true"></i>
                                Add new role
                            </button>
                        </div>
                    </div>
                    {!showForm && (
                        <div className="custom-card-style mt-3">
                            <div className="table-toolbar">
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
                                highlightOnHover
                                striped
                                dense
                            />
                        </div>
                    )}

                    {showForm && (
                        <div className="custom-card-style mt-3">
                            <div className="row g-3">
                                <div className="col-md-3 col-12">
                                    <label className="form-label custom-label">Console</label>
                                    <select className="form-control custom-input">
                                        <option value="">Select</option>
                                        <option value="Admin">Admin</option>
                                        <option value="Finance">Finance</option>
                                        <option value="Support">Support</option>
                                    </select>
                                </div>
                                <div className="col-md-3 col-12">
                                    <label className="form-label custom-label">Role Name</label>
                                    <input type="text" className="form-control custom-input" placeholder="Enter Role Name" />
                                </div>
                            </div>
                            <div className="table-responsive mt-3">
                                <table className="table table-bordered role-matrix-table">
                                    <thead>
                                        <tr>
                                            <th className='text-center' style={{ width: '160px' }}>
                                                <label className="d-flex align-items-center gap-2 mb-0 justify-content-center">
                                                    <input type="checkbox" />
                                                    <span>Select All</span>
                                                </label>
                                            </th>
                                            <th style={{ width: '420px' }}>
                                                <div className="module-header-row">
                                                    <span>Module <span className="text-danger">*</span></span>
                                                    <select className="form-control form-control-sm role-module-select">
                                                        <option value="">Select</option>
                                                        <option value="Onboarding">Onboarding</option>
                                                        <option value="Credential">Credential Config's</option>
                                                    </select>
                                                </div>
                                            </th>
                                            <th className='text-center'>SubModule</th>
                                        </tr>
                                    </thead>
                                    <tbody>
                                        <tr>
                                            <td className="text-center">
                                                <input type="checkbox" />
                                            </td>
                                            <td className="text-center">Onboarding</td>
                                            <td className="text-center">User Creation</td>
                                        </tr>
                                    </tbody>
                                </table>
                            </div>
                            <div className="d-flex justify-content-end gap-2 mt-4">
                                <button type="button" className="btn btn-light-new-style" onClick={() => setShowForm(false)}>
                                    Back to List
                                </button>
                                <button type="button" className="btn add-user-new-btn">
                                    Save
                                </button>
                            </div>
                        </div>
                    )}
                </div>
            </section>
        </>
    );
}

export default RoleCreationUpdation;
