import React, { useState } from 'react';
import DatePicker from 'react-datepicker';
import 'react-datepicker/dist/react-datepicker.css';
import {
    TextField,
    Button,
    Typography,
    Paper,
    Grid,
    Tabs,
    Tab,
} from '@mui/material';
import { styled } from '@mui/material/styles';
import { useUser } from '../Context/UserProvider';
import { ToastContainer, toast } from 'react-toastify';

// Styled components
const FormContainer = styled(Paper)(({ theme }) => ({
    padding: theme.spacing(4),
    margin: theme.spacing(2),
    backgroundColor: '#f5f5f5',
    borderRadius: '8px',
    boxShadow: '0 3px 6px rgba(0, 0, 0, 0.1)',
}));

const DatePickerStyled = styled(DatePicker)(() => ({
    width: '100%',
    padding: '10px',
    border: '1px solid #ccc',
    borderRadius: '4px',
    marginTop: '16px',
}));

const SubmitButton = styled(Button)(() => ({
    marginTop: '16px',
    width: '100%',
}));

const StaffForm = ({ setValue }) => {
    const [mechanicName, setMechanicName] = useState('');
    const [mobileNumber, setMobileNumber] = useState('');
    const [address, setAddress] = useState('');
    const [joinDate, setJoinDate] = useState(null);
    const [activeTab, setActiveTab] = useState(0); // 0 for form, 1 for list
    const { companyDetail } = useUser();

    const handleTabChange = (event, newValue) => {
        setActiveTab(newValue);
    };

    const handleSubmit = async (e) => {
        e.preventDefault();

        if (!mechanicName || mobileNumber.length !== 10 || !address || !joinDate) {
            alert('Please fill in all fields, including selecting a Join Date.');
            return;
        }

        const date = new Date();
        const year = date.getFullYear();
        const month = date.getMonth() + 1;
        const day = date.getDate();
        const minutes = date.getMinutes();
        const seconds = date.getSeconds();

        const data = {
            name: mechanicName,
            mobile: mobileNumber,
            address: address,
            joinDate: joinDate,
            id: `${year}${month}${day}${minutes}${seconds}`,
        };

        try {
            const res = await fetch(`${process.env.REACT_APP_MY_CAR_CARE_API}${companyDetail.workshopName || ""}Staff/data.json`);
            const existingData = (await res.json()) || [];

            existingData.push(data);

            const updateRes = await fetch(`${process.env.REACT_APP_MY_CAR_CARE_API}${companyDetail.workshopName || ""}Staff/data.json`, {
                method: "PUT",
                headers: {
                    'Content-Type': 'application/json'
                },
                body: JSON.stringify(existingData),
            });

            if (updateRes.ok) {
                // Reset form after successful submission
                setMechanicName('');
                setMobileNumber('');
                setAddress('');
                setJoinDate(null);
                toast("Machenic Entry Saved");

                setTimeout(() => {
                    setValue(0);

                }, 1800);
            } else {
                throw new Error('Failed to save entry');
            }
        } catch (error) {
            alert('Entry Not Saved');
            console.error('Error:', error);
        }
    };
    const textFieldStyle = {
        input: { color: 'black' },
        label: { color: 'white' },
        fieldset: { borderColor: 'gray' },
    };

    return (
        <>
        
        <Grid container justifyContent="center">
            <Grid item xs={12} sm={8} md={6} >
                <FormContainer elevation={7} style={{ backgroundColor: "#f0f8ff", elevation: 7 }}>
                    <Typography style={{fontWeight: '600', fontFamily: 'sans-serif', fontSize: '1.3rem'}} variant="h5" align="center" gutterBottom>
                        Mechanic Entry
                    </Typography>

                    {activeTab === 0 && (
                        <form onSubmit={handleSubmit}>
                            <TextField
                                label="Mechanic Name"
                                variant="outlined"
                                value={mechanicName}
                                onChange={(e) => setMechanicName(e.target.value)}
                                fullWidth
                                required
                                margin="normal"
                                InputProps={{ 
                                    sx: { 
                                      ...textFieldStyle.input, 
                                      fontFamily: 'sans-serif'  // Font for the input value
                                    } 
                                  }}
                                  InputLabelProps={{
                                    style: { 
                                      fontFamily: 'sans-serif', // Font for the label
                                    }
                                  }}
                            />
                            <TextField
                                label="Mobile Number"
                                variant="outlined"
                                value={mobileNumber}
                                onChange={(e) => setMobileNumber(e.target.value)}
                                fullWidth
                                type="number"
                                required
                                margin="normal"
                                InputProps={{ 
                                    sx: { 
                                      ...textFieldStyle.input, 
                                      fontFamily: 'sans-serif'  // Font for the input value
                                    } 
                                  }}
                                  InputLabelProps={{
                                    style: { 
                                      fontFamily: 'sans-serif', // Font for the label
                                    }
                                  }}
                            />
                            <TextField
                                label="Address"
                                variant="outlined"
                                value={address}
                                onChange={(e) => setAddress(e.target.value)}
                                fullWidth
                                required
                                margin="normal"
                                InputProps={{ 
                                    sx: { 
                                      ...textFieldStyle.input, 
                                      fontFamily: 'sans-serif'  // Font for the input value
                                    } 
                                  }}
                                  InputLabelProps={{
                                    style: { 
                                      fontFamily: 'sans-serif', // Font for the label
                                    }
                                  }}
                            />
                            <label style={{ marginTop: '16px' }}>Join Date:</label>
                            <DatePickerStyled
                                selected={joinDate}
                                onChange={(date) => setJoinDate(date)}
                                placeholderText="Select Join Date"
                                required
                            />
                            <SubmitButton
                                type="submit"
                                variant="contained"
                                color="primary"
                                style={{fontWeight: '600',fontFamily:'sans-serif',backgroundColor:"#004d99"}}
                            >
                                
                                Save
                            </SubmitButton>
                        </form>
                    )}

                </FormContainer>
            </Grid>
        </Grid>
            <ToastContainer
            position="top-center"  // Show toast at the top center
            autoClose={1500}       // Auto close after 2 seconds
            hideProgressBar={true} // Hide the progress bar
            closeOnClick           // Close on click
            pauseOnHover           // Pause on hover
            draggable
        // Allow dragging to dismiss
        />
        </>
    );
};

export default StaffForm;
