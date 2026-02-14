import React, { useEffect, useState } from 'react';
import {
    Grid,
    Card,
    CardContent,
    CardHeader,
    CardActions,
    Typography,
    TextField,
    InputAdornment,
    IconButton,
    Snackbar,
    Avatar,
    Button,
    Dialog,
    DialogActions,
    DialogContent,
    DialogContentText,
    DialogTitle,
    Box
} from '@mui/material';
import { useUser } from '../Context/UserProvider';
import PhoneIcon from '@mui/icons-material/Phone';
import LocationOnIcon from '@mui/icons-material/LocationOn';
import SearchIcon from '@mui/icons-material/Search';
import MuiAlert from '@mui/material/Alert';

const StaffList = () => {
    const [mechanicsList, setMechanicsList] = useState([]);
    const [searchTerm, setSearchTerm] = useState('');
    const [filteredList, setFilteredList] = useState([]);
    const [openSnackbar, setOpenSnackbar] = useState(false);
    const [editMechanic, setEditMechanic] = useState(null);
    const [deleteDialogOpen, setDeleteDialogOpen] = useState(false);
    const [deleteId, setDeleteId] = useState('');
    const { companyDetail } = useUser();

    const fetchMechanics = async () => {
        try {
            const res = await fetch(`${process.env.REACT_APP_MY_CAR_CARE_API}${companyDetail.workshopName || ""}Staff/data.json`);
            if (!res.ok) throw new Error(`Error: ${res.status} ${res.statusText}`);
            const data = await res.json();
            setMechanicsList(data.reverse() || []);
            setFilteredList(data || []);
        } catch (error) {
            console.error('Error fetching mechanics:', error.message);

        }
    };

    useEffect(() => {
        fetchMechanics();
    }, [companyDetail]);

    const handleSearchChange = (e) => {
        const value = e.target.value;
        setSearchTerm(value);

        const filtered = mechanicsList.filter(mechanic =>
            mechanic.name.toLowerCase().includes(value.toLowerCase())
        );
        setFilteredList(filtered);
    };

    const handleSnackbarClose = () => {
        setOpenSnackbar(false);
    };

    const handleEditClick = (mechanic) => {
        setEditMechanic(mechanic);
    };

    const handleEditChange = (e) => {
        const { name, value } = e.target;
        setEditMechanic(prev => ({
            ...prev,
            [name]: value
        }));
    };
    const handleSaveEdit = async () => {
        try {
            // Check if editMechanic.index is defined
            if (editMechanic.index !== undefined) {
                const res = await fetch(`${process.env.REACT_APP_MY_CAR_CARE_API}${companyDetail.workshopName || ""}Staff/data/${editMechanic.index}.json`, {
                    method: 'PUT',
                    body: JSON.stringify(editMechanic)
                });

                if (!res.ok) throw new Error(`Error: ${res.status} ${res.statusText}`);

                // Reload the list after updating
                fetchMechanics();

                // Close the edit form
                setEditMechanic(null);
            } else {
                // Throw error if index is undefined
                throw new Error('Index is undefined. Cannot update mechanic.');
            }
        } catch (error) {
            console.error('Error saving mechanic:', error.message);
            setOpenSnackbar(true); // Show error snackbar on save failure
        }
    };


    const handleDeleteClick = (mechanic) => {
        setDeleteId(mechanic);
        setDeleteDialogOpen(true);
        console.log('id', mechanic)

    };


    const handleConfirmDelete = async () => {

        try {


            const finalData = mechanicsList.filter((item) => {
                return item.id !== deleteId.id
            })

            const updateRes = await fetch(`${process.env.REACT_APP_MY_CAR_CARE_API}${companyDetail.workshopName || ""}Staff/data.json`, {
                method: "PUT",
                headers: {
                    'Content-Type': 'application/json'
                },
                body: JSON.stringify(finalData),
            });

            if (updateRes.ok) {
                fetchMechanics()
                setDeleteDialogOpen(false);

            } else {
                throw new Error('Failed to save entry');
            }
        } catch (error) {
            alert('Entry Not Saved');
            console.error('Error:', error);
        }
    };



    const handleCancelDelete = () => {
        setDeleteDialogOpen(false);
        setDeleteId('');
    };

    return (
        <div>
            <TextField
                variant="outlined"
                placeholder="Search by Name"
                value={searchTerm}
                onChange={handleSearchChange}
                fullWidth
                
                InputProps={{
                    style: { fontWeight: '600', fontFamily: 'sans-serif', fontSize: 14 }
                  }}
                margin="normal"
            />
            <Grid container spacing={2}>
                {filteredList.length === 0 ? (
                    <Box sx={{ flex: 1, justifyContent: "center", marginTop: "10%", alignItems: "center" }}>
                        <h3 style={{ marginLeft: "43%" }}>No List Found</h3>
                    </Box>
                ) : (
                    filteredList.map((mechanic) => (
                        <Grid item xs={12} sm={6} md={4} key={mechanic.id}>
                            <Card style={{ elevation: 5, backgroundColor: "#e6f3ff" }}>
                                <CardHeader
                                    avatar={
                                        <Avatar
                                            alt={mechanic.name}
                                            src={require('../Image/blank-profile-picture-973460_960_720.webp')}
                                            sx={{ width: 56, height: 56 }}
                                        />
                                    }
                                    title={<strong style={{ fontSize: 18, fontFamily: 'sans-serif',fontWeight:800 }}>{mechanic.name}</strong>}
                                    subheader={<strong style={{ fontSize: 12.5, fontFamily: 'sans-serif',fontWeight:500 }}>Join on - {new Date(mechanic.joinDate).toLocaleDateString()}</strong>
                                    }
                                />
                                <CardContent>
                                    <Typography variant="body2" color="textSecondary">
                                        <IconButton size="small">
                                            <PhoneIcon fontSize="small" />
                                        </IconButton>
                                        <strong style={{ fontSize: 14, fontFamily: 'sans-serif',fontWeight:600 }}>{mechanic.mobile}</strong>
                                    </Typography>
                                    <Typography variant="body2" color="textSecondary">
                                        <IconButton size="small">
                                            <LocationOnIcon fontSize="small" />
                                        </IconButton>
                                        <strong style={{ fontSize: 14, fontFamily: 'sans-serif',fontWeight:600 }}>  {mechanic.address}</strong>


                                    </Typography>
                                </CardContent>
                                <CardActions>
                                    <Button size="small" color="primary" disabled={true} onClick={() => handleEditClick(mechanic)}>
                                        <strong style={{ fontSize: 14, fontFamily: 'sans-serif',fontWeight:600  }}>Edit</strong>

                                    </Button>
                                    <Button size="small" color="secondary" onClick={() => { handleDeleteClick(mechanic) }}>
                                        <strong color='red' style={{ fontSize: 14, fontFamily: 'sans-serif',fontWeight:600  }}>Delete</strong>
                                    </Button>
                                </CardActions>
                            </Card>
                        </Grid>
                    ))
                )}
            </Grid>

            {/* Edit Dialog */}
            {editMechanic && (
                <Dialog open={!!editMechanic} onClose={() => setEditMechanic(null)}>
                    <DialogTitle>Edit Mechanic</DialogTitle>
                    <DialogContent>
                        <TextField
                            label="Name"
                            name="name"
                            value={editMechanic.name}
                            onChange={handleEditChange}
                            fullWidth
                            margin="normal"
                        />
                        <TextField
                            label="Mobile"
                            name="mobile"
                            value={editMechanic.mobile}
                            onChange={handleEditChange}
                            fullWidth
                            margin="normal"
                        />
                        <TextField
                            label="Address"
                            name="address"
                            value={editMechanic.address}
                            onChange={handleEditChange}
                            fullWidth
                            margin="normal"
                        />
                    </DialogContent>
                    <DialogActions>
                        <Button onClick={() => setEditMechanic(null)} color="primary">
                            Cancel
                        </Button>
                        <Button onClick={handleSaveEdit} color="primary">
                            Save
                        </Button>
                    </DialogActions>
                </Dialog>
            )}

            {/* Delete Confirmation Dialog */}
            <Dialog
                open={deleteDialogOpen}
                onClose={handleCancelDelete}
            >
                <DialogTitle style={{fontFamily: 'sans-serif',fontWeight:500}}>Confirm Delete</DialogTitle>
                <DialogContent>
                    <DialogContentText style={{fontFamily: 'sans-serif',fontWeight:500}}>
                        Are you sure you want to delete {deleteId.name}?
                    </DialogContentText>
                </DialogContent>
                <DialogActions>
                    <Button style={{fontFamily: 'sans-serif',fontWeight:500}} onClick={handleCancelDelete} color="primary">
                        Cancel
                    </Button>
                    <Button style={{fontFamily: 'sans-serif',fontWeight:500}} onClick={handleConfirmDelete} color="secondary">
                        Delete
                    </Button>
                </DialogActions>
            </Dialog>

            <Snackbar open={openSnackbar} autoHideDuration={6000} onClose={handleSnackbarClose}>
                <MuiAlert onClose={handleSnackbarClose} severity="error" elevation={6} variant="filled">
                    Error fetching mechanics data!
                </MuiAlert>
            </Snackbar>
        </div>
    );
};

export default StaffList;
