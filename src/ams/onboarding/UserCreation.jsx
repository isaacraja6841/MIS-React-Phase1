import DataTable from 'react-data-table-component';
import { useMemo, useRef, useState } from 'react';
import { LocalizationProvider } from '@mui/x-date-pickers/LocalizationProvider';
import { AdapterDayjs } from '@mui/x-date-pickers/AdapterDayjs';
import { TimeClock } from '@mui/x-date-pickers/TimeClock';
import Popover from '@mui/material/Popover';
import dayjs from 'dayjs';
import * as XLSX from 'xlsx';

function UserCreation() {
    const data = [
        { id: 1, firstName: 'Giridhar', lastName: 'STT', mobile: '7396614869', email: 'giridhar@sttech.in', role: 'Finance', department: 'Finance', status: 'Active' },
        { id: 2, firstName: 'Divya', lastName: 'STT', mobile: '9940151676', email: 'divya.s@sttech.in', role: 'STT Admin', department: 'Technical', status: 'Active' },
        { id: 3, firstName: 'Thomas', lastName: 'R', mobile: '9940388222', email: 'thomas.r@gretail.com', role: 'DC TEAM', department: 'Technical', status: 'Active' },
        { id: 4, firstName: 'Priya', lastName: 'K', mobile: '9894112233', email: 'priya.k@sttech.in', role: 'Support', department: 'Support', status: 'Active' },
        { id: 5, firstName: 'Karthik', lastName: 'M', mobile: '9840012345', email: 'karthik.m@sttech.in', role: 'Finance', department: 'Finance', status: 'Active' },
        { id: 6, firstName: 'Nisha', lastName: 'S', mobile: '9876543210', email: 'nisha.s@sttech.in', role: 'HR', department: 'HR', status: 'Active' },
        { id: 7, firstName: 'Arun', lastName: 'P', mobile: '9123456780', email: 'arun.p@sttech.in', role: 'DevOps', department: 'Technical', status: 'Active' },
        { id: 8, firstName: 'Meena', lastName: 'R', mobile: '9001122334', email: 'meena.r@sttech.in', role: 'QA', department: 'Technical', status: 'Active' },
        { id: 9, firstName: 'Vikram', lastName: 'N', mobile: '9080706050', email: 'vikram.n@sttech.in', role: 'Sales', department: 'Sales', status: 'Active' },
        { id: 10, firstName: 'Sathish', lastName: 'G', mobile: '9797979797', email: 'sathish.g@sttech.in', role: 'Support', department: 'Support', status: 'Active' },
        { id: 11, firstName: 'Janani', lastName: 'L', mobile: '9654321098', email: 'janani.l@sttech.in', role: 'Product', department: 'Product', status: 'Active' },
        { id: 12, firstName: 'Rakesh', lastName: 'T', mobile: '9988776655', email: 'rakesh.t@sttech.in', role: 'Admin', department: 'Operations', status: 'Active' },
    ];

    const columns = [
        { name: 'S.No', selector: (row) => row.id, sortable: true, width: '70px' },
        { name: 'First Name', selector: (row) => row.firstName, sortable: true },
        { name: 'Last Name', selector: (row) => row.lastName, sortable: true },
        { name: 'Mobile Number', selector: (row) => row.mobile, sortable: true },
        { name: 'Email Address', selector: (row) => row.email, sortable: true },
        { name: 'Role', selector: (row) => row.role, sortable: true },
        { name: 'Department', selector: (row) => row.department, sortable: true },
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
                <a href="/usercreation" className="edit-link-icon text-decoration-none">
                    <i className="bi bi-pencil-square"></i>
                </a>
            ),
            sortable: false,
            width: '80px',
        },
    ];

    const [searchText, setSearchText] = useState('');
    const [showForm, setShowForm] = useState(false);
    const [timeValues, setTimeValues] = useState({
        mondayFrom: null,
        mondayTo: null,
        tuesdayFrom: null,
        tuesdayTo: null,
        wednesdayFrom: null,
        wednesdayTo: null,
        thursdayFrom: null,
        thursdayTo: null,
        fridayFrom: null,
        fridayTo: null,
        saturdayFrom: null,
        saturdayTo: null,
        sundayFrom: null,
        sundayTo: null,
    });

    const [timeAnchorEl, setTimeAnchorEl] = useState(null);
    const [openTimeId, setOpenTimeId] = useState(null);
    const [timeView, setTimeView] = useState('hours');
    const [timeAnchorPos, setTimeAnchorPos] = useState({ top: 0, left: 0 });
    const timeRefs = useRef({});

    const handleOpenTime = (event, id) => {
        const anchor = timeRefs.current[id];
        setTimeAnchorEl(anchor);
        if (anchor) {
            const rect = anchor.getBoundingClientRect();
            setTimeAnchorPos({
                top: rect.top,
                left: rect.left,
            });
        }
        setOpenTimeId(id);
        setTimeView('hours');
    };

    const handleCloseTime = () => {
        setTimeAnchorEl(null);
        setOpenTimeId(null);
    };

    const TimeInput = ({ id, value, onChange, placeholder }) => (
        <>
            <div className="time-input-group">
                <input
                    type="text"
                    className="form-control custom-input time-input"
                    placeholder={placeholder}
                    value={value ? dayjs(value).format('HH:mm') : ''}
                    ref={(node) => {
                        if (node) {
                            timeRefs.current[id] = node;
                        }
                    }}
                    onClick={(event) => handleOpenTime(event, id)}
                    readOnly
                />
                <button
                    type="button"
                    className="time-input-icon"
                    onClick={(event) => handleOpenTime(event, id)}
                    aria-label="Open time picker"
                >
                    <i className="bi bi-clock" aria-hidden="true"></i>
                </button>
            </div>
            <Popover
                open={openTimeId === id}
                anchorReference="anchorPosition"
                anchorPosition={timeAnchorPos}
                onClose={handleCloseTime}
                anchorOrigin={{ vertical: 'top', horizontal: 'left' }}
                transformOrigin={{ vertical: 'bottom', horizontal: 'left' }}
            >
                <TimeClock
                    value={value}
                    onChange={(newValue) => {
                        onChange(newValue);
                        if (timeView === 'minutes') {
                            handleCloseTime();
                        } else {
                            setTimeView('minutes');
                        }
                    }}
                    view={timeView}
                    onViewChange={(view) => setTimeView(view)}
                    ampm={false}
                />
            </Popover>
        </>
    );
    const filteredData = useMemo(() => {
        const text = searchText.toLowerCase();
        return data.filter((row) =>
            Object.values(row).some((value) => String(value).toLowerCase().includes(text))
        );
    }, [searchText, data]);

    const handleExport = () => {
        const exportRows = filteredData.map((row) => ({
            'S.No': row.id,
            'First Name': row.firstName,
            'Last Name': row.lastName,
            'Mobile Number': row.mobile,
            'Email Address': row.email,
            'Role': row.role,
            'Department': row.department,
            Status: row.status,
        }));
        const worksheet = XLSX.utils.json_to_sheet(exportRows);
        const workbook = XLSX.utils.book_new();
        XLSX.utils.book_append_sheet(workbook, worksheet, 'Users');
        XLSX.writeFile(workbook, 'users.xlsx');
    };
    return (

        <>
            <section className="common-top-padding">
                <div className="container-fluid">
                    <div className="row">
                        <div className="col-md-6 col-6 d-flex align-items-center gap-2">
                            <i className="bi bi-person-add increase-font-size" aria-hidden="true"></i>
                            <h5 className="user-admin-style mb-0">Admin User</h5>
                        </div>
                        <div className="col-md-6 col-6 d-flex justify-content-end">
                            <button
                                type="button"
                                className="btn add-user-new-btn"
                                onClick={() => setShowForm(true)}
                            >
                                <i className="bi bi-person-plus me-2" aria-hidden="true"></i>
                                Add User
                            </button>
                        </div>
                    </div>
                    {!showForm && (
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
                                highlightOnHover
                                striped
                                dense
                            />
                        </div>
                    )}

                    {showForm && (
                        <>
                            <div className="custom-card-style mt-3">
                                <div className="row g-3">
                                    <div className="col-12">
                                        <div className="company-group-row">
                                            <span className="company-group-text">Company Group <span className='star-name-new'>*</span></span>
                                            <span className="company-group-underline" aria-hidden="true"></span>
                                        </div>
                                        <div className="company-group-options">
                                            <label className="company-group-option">
                                                <span>STT PAYTECHS PVT LTD</span>
                                                <input type="checkbox" className="company-group-checkbox" />
                                            </label>
                                            <label className="company-group-option">
                                                <span>EduPoint</span>
                                                <input type="checkbox" className="company-group-checkbox" />
                                            </label>
                                        </div>
                                    </div>
                                    <div className="col-md-3 col-12">
                                        <label className="form-label custom-label">Mobile <span className='star-name-new'>*</span></label>
                                        <input type="text" className="form-control custom-input" placeholder="First Name" />
                                    </div>
                                    <div className="col-md-3 col-12">
                                        <label className="form-label custom-label">Password <span className='star-name-new'>*</span></label>
                                        <input type="text" className="form-control custom-input" placeholder="Last Name" />
                                    </div>
                                    <div className="col-md-3 col-12">
                                        <label className="form-label custom-label">First Name <span className='star-name-new'>*</span></label>
                                        <input type="text" className="form-control custom-input" placeholder="Mobile Number" />
                                    </div>
                                    <div className="col-md-3 col-12">
                                        <label className="form-label custom-label">Last Name  <span className='star-name-new'>*</span></label>
                                        <input type="text" className="form-control custom-input" placeholder="Email Address" />
                                    </div>
                                    <div className="col-md-3 col-12">
                                        <label className="form-label custom-label">Phone</label>
                                        <input type="text" className="form-control custom-input" placeholder="Email Address" />
                                    </div>
                                    <div className="col-md-3 col-12">
                                        <label className="form-label custom-label">E-Mail Id   <span className='star-name-new'>*</span></label>
                                        <input type="text" className="form-control custom-input" placeholder="Email Address" />
                                    </div>
                                    <div className="col-md-3 col-12">
                                        <label className="form-label custom-label">Fax</label>
                                        <input type="text" className="form-control custom-input" placeholder="Email Address" />
                                    </div>
                                    <div className="col-md-3 col-12">
                                        <label className="form-label custom-label">Role <span className='star-name-new'>*</span></label>
                                        <select className="form-control custom-input">
                                            <option value="">Select Last Name</option>
                                            <option value="STT">STT</option>
                                            <option value="K">K</option>
                                            <option value="R">R</option>
                                        </select>
                                    </div>
                                    <div className="col-md-3 col-12">
                                        <label className="form-label custom-label">Department <span className='star-name-new'>*</span></label>
                                        <select className="form-control custom-input">
                                            <option value="">Select Last Name</option>
                                            <option value="STT">STT</option>
                                            <option value="K">K</option>
                                            <option value="R">R</option>
                                        </select>
                                    </div>
                                    <div className="col-md-3 col-12">
                                        <div className="show-bassword-topalign">
                                            <label className="company-group-option">
                                                <span>Show Dashboard</span>
                                                <input type="checkbox" className="company-group-checkbox" />
                                            </label>
                                        </div>
                                    </div>
                                </div>
                            </div>
                            <div className='row mt-3'>
                                <div className='col-md-12'>
                                    <h5 className="user-admin-style mb-0"><i className="bi bi bi-gear increase-font-size" aria-hidden="true"></i> Advance Settings</h5>
                                </div>
                            </div>
                            <div className="custom-card-style mt-3">
                                <div className='row'>
                                    <div className="col-md-12 col-12 mb-2">
                                        <div className="">
                                            <label className="company-group-option">
                                                <span>Mask Password</span>
                                                <input type="checkbox" className="company-group-checkbox" />
                                            </label>
                                        </div>
                                    </div>
                                </div>
                                <div className='row'>
                                    <div className='col-md-6 col-12'>
                                        <label className="form-label custom-label mb-1">Restrict by IP Address</label>
                                        <textarea class="form-control" id="exampleFormControlTextarea1" rows="1"></textarea>
                                        <p className='note-style-text'>Note : <span className='ipstyle-text'>WAN IP - 216.119.143.50,226.159.145.57 </span></p>
                                    </div>
                                    <div className='col-md-6 col-12'>
                                        <label className="form-label custom-label">Restrict by Action</label>
                                        <div className="mt-2">
                                            <label className="company-group-option">
                                                <span>Restrict ADD </span>
                                                <input type="checkbox" className="company-group-checkbox" />
                                            </label>
                                            <label className="company-group-option ms-3">
                                                <span>Restrict Edit </span>
                                                <input type="checkbox" className="company-group-checkbox" />
                                            </label>
                                            <label className="company-group-option ms-3">
                                                <span>Restrict Delete </span>
                                                <input type="checkbox" className="company-group-checkbox" />
                                            </label>
                                        </div>
                                    </div>
                                </div>
                                <div className='row'>
                                    <div className='col-md-12 col-12'>
                                        <h5 className='user-admin-style'>Restrict by Time</h5>
                                    </div>
                                </div>
                                <LocalizationProvider dateAdapter={AdapterDayjs}>
                                    <div className="table-responsive restrict-time-wrap">
                                        <table className="table restrict-time-table">
                                            <thead>
                                                <tr>
                                                    <th>Monday</th>
                                                    <th>Tuesday</th>
                                                    <th>Wednesday</th>
                                                    <th>Thursday</th>
                                                    <th>Friday</th>
                                                    <th>Saturday</th>
                                                    <th>Sunday</th>
                                                </tr>
                                            </thead>
                                            <tbody>
                                                <tr>
                                                    <td data-day="Monday">
                                                        <label className="form-label custom-label">From Time:</label>
                                                        <TimeInput
                                                            id="mondayFrom"
                                                            value={timeValues.mondayFrom}
                                                            onChange={(value) => setTimeValues((prev) => ({ ...prev, mondayFrom: value }))}
                                                            placeholder="00:00"
                                                        />
                                                        <label className="form-label custom-label mt-2">To Time:</label>
                                                        <TimeInput
                                                            id="mondayTo"
                                                            value={timeValues.mondayTo}
                                                            onChange={(value) => setTimeValues((prev) => ({ ...prev, mondayTo: value }))}
                                                            placeholder="24:00"
                                                        />
                                                    </td>
                                                    <td data-day="Tuesday">
                                                        <label className="form-label custom-label">From Time:</label>
                                                        <TimeInput
                                                            id="tuesdayFrom"
                                                            value={timeValues.tuesdayFrom}
                                                            onChange={(value) => setTimeValues((prev) => ({ ...prev, tuesdayFrom: value }))}
                                                            placeholder="00:00"
                                                        />
                                                        <label className="form-label custom-label mt-2">To Time:</label>
                                                        <TimeInput
                                                            id="tuesdayTo"
                                                            value={timeValues.tuesdayTo}
                                                            onChange={(value) => setTimeValues((prev) => ({ ...prev, tuesdayTo: value }))}
                                                            placeholder="24:00"
                                                        />
                                                    </td>
                                                    <td data-day="Wednesday">
                                                        <label className="form-label custom-label">From Time:</label>
                                                        <TimeInput
                                                            id="wednesdayFrom"
                                                            value={timeValues.wednesdayFrom}
                                                            onChange={(value) => setTimeValues((prev) => ({ ...prev, wednesdayFrom: value }))}
                                                            placeholder="00:00"
                                                        />
                                                        <label className="form-label custom-label mt-2">To Time:</label>
                                                        <TimeInput
                                                            id="wednesdayTo"
                                                            value={timeValues.wednesdayTo}
                                                            onChange={(value) => setTimeValues((prev) => ({ ...prev, wednesdayTo: value }))}
                                                            placeholder="24:00"
                                                        />
                                                    </td>
                                                    <td data-day="Thursday">
                                                        <label className="form-label custom-label">From Time:</label>
                                                        <TimeInput
                                                            id="thursdayFrom"
                                                            value={timeValues.thursdayFrom}
                                                            onChange={(value) => setTimeValues((prev) => ({ ...prev, thursdayFrom: value }))}
                                                            placeholder="00:00"
                                                        />
                                                        <label className="form-label custom-label mt-2">To Time:</label>
                                                        <TimeInput
                                                            id="thursdayTo"
                                                            value={timeValues.thursdayTo}
                                                            onChange={(value) => setTimeValues((prev) => ({ ...prev, thursdayTo: value }))}
                                                            placeholder="24:00"
                                                        />
                                                    </td>
                                                    <td data-day="Friday">
                                                        <label className="form-label custom-label">From Time:</label>
                                                        <TimeInput
                                                            id="fridayFrom"
                                                            value={timeValues.fridayFrom}
                                                            onChange={(value) => setTimeValues((prev) => ({ ...prev, fridayFrom: value }))}
                                                            placeholder="00:00"
                                                        />
                                                        <label className="form-label custom-label mt-2">To Time:</label>
                                                        <TimeInput
                                                            id="fridayTo"
                                                            value={timeValues.fridayTo}
                                                            onChange={(value) => setTimeValues((prev) => ({ ...prev, fridayTo: value }))}
                                                            placeholder="24:00"
                                                        />
                                                    </td>
                                                    <td data-day="Saturday">
                                                        <label className="form-label custom-label">From Time:</label>
                                                        <TimeInput
                                                            id="saturdayFrom"
                                                            value={timeValues.saturdayFrom}
                                                            onChange={(value) => setTimeValues((prev) => ({ ...prev, saturdayFrom: value }))}
                                                            placeholder="00:00"
                                                        />
                                                        <label className="form-label custom-label mt-2">To Time:</label>
                                                        <TimeInput
                                                            id="saturdayTo"
                                                            value={timeValues.saturdayTo}
                                                            onChange={(value) => setTimeValues((prev) => ({ ...prev, saturdayTo: value }))}
                                                            placeholder="24:00"
                                                        />
                                                    </td>
                                                    <td data-day="Sunday">
                                                        <label className="form-label custom-label">From Time:</label>
                                                        <TimeInput
                                                            id="sundayFrom"
                                                            value={timeValues.sundayFrom}
                                                            onChange={(value) => setTimeValues((prev) => ({ ...prev, sundayFrom: value }))}
                                                            placeholder="00:00"
                                                        />
                                                        <label className="form-label custom-label mt-2">To Time:</label>
                                                        <TimeInput
                                                            id="sundayTo"
                                                            value={timeValues.sundayTo}
                                                            onChange={(value) => setTimeValues((prev) => ({ ...prev, sundayTo: value }))}
                                                            placeholder="24:00"
                                                        />
                                                    </td>
                                                </tr>
                                            </tbody>
                                        </table>
                                    </div>
                                </LocalizationProvider>
                                <div className="d-flex justify-content-between gap-2 mt-4 policy-actions">
                                    <div className="policy-text">
                                        <p className='note-style-text'>POLICY: <span className='ipstyle-text'>Password should be a combination of lowercase & uppercase characters, numeric(0-9) and special characters and Set 8 to 20 Characters.</span></p>
                                    </div>
                                    <div className="policy-buttons">
                                        <button type="button" className="btn btn-light-new-style me-3" onClick={() => setShowForm(false)}>
                                            Back to List
                                        </button>
                                        <button type="button" className="btn add-user-new-btn">
                                            Create
                                        </button>
                                    </div>
                                </div>
                            </div>
                        </>
                    )}
                </div>
            </section>
        </>
    )
}

export default UserCreation;
