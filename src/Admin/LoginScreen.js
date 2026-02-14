import React, { useState, useEffect } from 'react';
import { Button, TextField, Container, Typography, Tabs, Tab, Box, Grid, List, ListItem } from '@mui/material';
import { useNavigate } from 'react-router-dom';
import { useUser } from '../Context/UserProvider';
import { ToastContainer, toast } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';

const LoginScreen = () => {
    const navigate = useNavigate();
    const { setUser } = useUser(); // Get the setUser function from context

    const [tabValue, setTabValue] = useState(0);
    const [loginData, setLoginData] = useState({ email: '', password: '' });
    const [registerData, setRegisterData] = useState({
        workshopName: '',
        email: '',
        ownerNumber: '',
        registerNo: '',
        address: '',
        password: '',
        confirmPassword: '',
        image: null,  // Add this line
    });
    const [errors, setErrors] = useState({});
    const [registrations, setRegistrations] = useState([]);

    useEffect(() => {
        checkLoginCompany()
        fetchRegistrationData();

    }, []);

    const checkLoginCompany = () => {
        const COMPANYDETAIL = JSON.parse(sessionStorage.getItem('CompanyDetail'));
        setUser(COMPANYDETAIL);

        if (COMPANYDETAIL !== null) {
            navigate('/admin');
        }

    }

    const fetchRegistrationData = () => {
        const firebaseUrl = `${process.env.REACT_APP_MY_CAR_CARE_API}register.json`;

        fetch(firebaseUrl)
            .then((response) => response.json())
            .then((data) => {
                const formattedData = [];
                for (const key in data) {
                    formattedData.push({ id: key, ...data[key] });
                }
                setRegistrations(formattedData);
            })
            .catch((error) => {
                console.error('Error fetching data:', error);
            });
    };

    const handleTabChange = (event, newValue) => {
        setTabValue(newValue);
        setErrors({});
    };

    const handleLoginInputChange = (e) => {
        const { name, value } = e.target;
        setLoginData({ ...loginData, [name]: value });
    };

    const handleRegisterInputChange = (e) => {
        const { name, value } = e.target;
        setRegisterData({ ...registerData, [name]: value });
    };

    const validate = () => {
        let tempErrors = {};

        if (tabValue === 0) {
            if (!loginData.email) tempErrors.email = 'Email is required';
            else if (!/\S+@\S+\.\S+/.test(loginData.email)) tempErrors.email = 'Email is not valid';

            if (!loginData.password) tempErrors.password = 'Password is required';
            else if (!/(?=.*[a-zA-Z])(?=.*[0-9])(?=.*[!@#$%^&*])/.test(loginData.password))
                tempErrors.password = 'Password must include letter, number, and symbol';
        }

        if (tabValue === 1) {
            if (!registerData.workshopName) tempErrors.workshopName = 'Workshop Name is required';
            if (!registerData.email) tempErrors.email = 'Email is required';
            else if (!/\S+@\S+\.\S+/.test(registerData.email)) tempErrors.email = 'Email is not valid';
            if (!registerData.ownerNumber) tempErrors.ownerNumber = 'Owner Number is required';
            else if (!/^\d{10}$/.test(registerData.ownerNumber))
                tempErrors.ownerNumber = 'Owner Number must be 10 digits';
            if (!registerData.registerNo) tempErrors.registerNo = 'Register Number is required';
            if (!registerData.address) tempErrors.address = 'Address is required';
            if (!registerData.password) tempErrors.password = 'Password is required';
            else if (!/(?=.*[a-zA-Z])(?=.*[0-9])(?=.*[!@#$%^&*])/.test(registerData.password))
                tempErrors.password = 'Password must include letter, number, and symbol';
            if (!registerData.confirmPassword) tempErrors.confirmPassword = 'Confirm Password is required';
            else if (registerData.password !== registerData.confirmPassword)
                tempErrors.confirmPassword = 'Passwords do not match';
        }

        setErrors(tempErrors);
        return Object.keys(tempErrors).length === 0;
    };

    const handleSubmit = () => {
        if (validate()) {
            if (tabValue === 0) {
                validateLogin(loginData);
            } else {
                checkIfExistsAndSubmit(registerData);
            }
        }
    };

    const validateLogin = (data) => {
        const companyDetail = registrations.find(
            (reg) => reg.email === data.email && reg.password === data.password
        );

        if (companyDetail) {
            sessionStorage.setItem('CompanyDetail', JSON.stringify(companyDetail));
            const COMPANYDETAIL = JSON.parse(sessionStorage.getItem('CompanyDetail'));
            setUser(COMPANYDETAIL);
            navigate('/admin');
        } else {
            alert('Invalid email or password.');
        }
    };

    const checkIfExistsAndSubmit = (data) => {
        const exists = registrations.some(
            (reg) => reg.workshopName === data.workshopName || reg.email === data.email
        );

        if (exists) {

            alert('Workshop Name or Email already exists!');
            return;
        }
        else {
            if (registerData.image !== '') {
                sendRegisterDataToFirebase(data);
            } else {
                alert('please upload workshop logo')
            }

        }


    };
    const convertImageToBase64 = (file) => {
        return new Promise((resolve, reject) => {
            const reader = new FileReader();
            reader.onloadend = () => {
                resolve(reader.result);
            };
            reader.onerror = (error) => {
                reject(error);
            };
            reader.readAsDataURL(file);
        });
    };

    const sendRegisterDataToFirebase = async (data) => {
        const firebaseUrl = `${process.env.REACT_APP_MY_CAR_CARE_API}register.json`;

        try {
            let imageDataUrl = '';

            if (data.image) {
                // Convert image to base64
                imageDataUrl = await convertImageToBase64(data.image);
            }

            // Include the base64 image data in the data to be sent to Firebase
            const postData = {
                ...data,
                image: imageDataUrl, // Add base64 image data here
            };

            const response = await fetch(firebaseUrl, {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify(postData),
            });

            const result = await response.json();
            console.log('Success:', result);
            toast("Congratulation you have registered !");
            setTabValue(0)
            setRegisterData({
                workshopName: '',
                email: '',
                ownerNumber: '',
                registerNo: '',
                address: '',
                password: '',
                confirmPassword: '',
                image: null,
            });
            fetchRegistrationData(); // Refresh the registrations list after adding a new entry
        } catch (error) {
            console.error('Error:', error);
            alert('Registration failed. Please try again.');
        }
    };


    const backgroundImageStyle = {
        backgroundImage: `url(${require('../Image/loginBg.jpg')})`, // Use require() to resolve the image
        backgroundSize: 'cover',
        backgroundPosition: 'center',
        minHeight: '100vh',
        width: '100%',
        display: 'flex',
        justifyContent: 'center',
        alignItems: 'center',
        color: 'white',
    };

    const textFieldStyle = {
        input: { color: 'white', padding: '8px 10px' },
        label: { color: 'white' },
        fieldset: { borderColor: 'gray' },
    };

    return (
        <div style={backgroundImageStyle}>
            <Container maxWidth="md" sx={{ bgcolor: 'rgba(0, 0, 0, 0.7)', p: 4, borderRadius: 2 }}>
                <Typography variant="h4" align="center" fontFamily={'sans-serif'} gutterBottom>
                    Welcome to the Car Workshop
                </Typography>
                <Grid container spacing={2}>
                    <Grid item xs={12} md={6} sx={{ display: 'flex', justifyContent: 'center', alignItems: 'center' }}>
                        <img
                            src={require('../Image/loginForm.jpg')}
                            alt="Car Workshop"
                            style={{ maxWidth: '100%', height: 'auto', borderRadius: '8px' }}
                        />
                    </Grid>

                    <Grid item xs={12} md={6}>
                        <Box sx={{ borderBottom: 1, borderColor: 'divider' }}>
                            <Tabs value={tabValue} onChange={handleTabChange} centered>
                                <Tab label="Login" sx={{ fontFamily: 'sans-serif', color: 'white', '&.Mui-selected': { color: 'primary' }, }} />
                                <Tab label="Register" sx={{ fontFamily: 'sans-serif', color: 'white', '&.Mui-selected': { color: 'primary', } }} />
                            </Tabs>
                        </Box>

                        {tabValue === 0 && (
                            <Box sx={{ p: 3 }}>
                                <TextField
                                    label="Email"
                                    variant="outlined"
                                    fullWidth
                                    margin="normal"
                                    name="email"
                                    type="email"
                                    value={loginData.email}
                                    onChange={handleLoginInputChange}
                                    error={Boolean(errors.email)}
                                    helperText={errors.email}
                                    InputProps={{
                                        sx: {
                                            ...textFieldStyle.input,
                                            fontWeight: 400,
                                            fontFamily: 'sans-serif' // Font for the input value
                                        }
                                    }}
                                    InputLabelProps={{
                                        style: {
                                            fontFamily: 'sans-serif', // Font for the label
                                        }
                                    }}
                                    sx={{ ...textFieldStyle }}
                                />

                                <TextField
                                    label="Password"
                                    variant="outlined"
                                    fullWidth
                                    margin="normal"
                                    name="password"
                                    type="password"
                                    value={loginData.password}
                                    onChange={handleLoginInputChange}
                                    error={Boolean(errors.password)}
                                    helperText={errors.password}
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
                                    sx={{ ...textFieldStyle }}
                                />

                                <Button
                                    variant="contained"
                                    color="primary"
                                    fullWidth
                                    sx={{ mt: 2 }}
                                    onClick={handleSubmit}
                                    style={{fontWeight: '600', fontFamily: 'sans-serif', fontSize: '0.9rem',backgroundColor:"#004d99"}}
                                >
                                    Login
                                </Button>
                            </Box>
                        )}

                        {tabValue === 1 && (
                            <Box sx={{ p: 3 }}>
                                <TextField
                                    label="Workshop Name"
                                    variant="outlined"
                                    fullWidth
                                    margin="normal"
                                    name="workshopName"
                                    value={registerData.workshopName}
                                    onChange={handleRegisterInputChange}
                                    error={Boolean(errors.workshopName)}
                                    helperText={errors.workshopName}
                                    InputProps={{
                                        sx: {
                                            ...textFieldStyle.input,
                                            fontWeight: 400,
                                            fontFamily: 'sans-serif' // Font for the input value
                                        }
                                    }}
                                    InputLabelProps={{
                                        style: {
                                            fontFamily: 'sans-serif', // Font for the label
                                        }
                                    }}
                                    sx={{ ...textFieldStyle }}
                                />
                                <TextField
                                    label="Email"
                                    variant="outlined"
                                    fullWidth
                                    margin="normal"
                                    name="email"
                                    type="email"
                                    value={registerData.email}
                                    onChange={handleRegisterInputChange}
                                    error={Boolean(errors.email)}
                                    helperText={errors.email}
                                    InputProps={{
                                        sx: {
                                            ...textFieldStyle.input,
                                            fontWeight: 400,
                                            fontFamily: 'sans-serif' // Font for the input value
                                        }
                                    }}
                                    InputLabelProps={{
                                        style: {
                                            fontFamily: 'sans-serif', // Font for the label
                                        }
                                    }}
                                    sx={{ ...textFieldStyle }}
                                />
                                <TextField
                                    label="Owner Number"
                                    variant="outlined"
                                    fullWidth
                                    margin="normal"
                                    name="ownerNumber"
                                    type="tel"
                                    value={registerData.ownerNumber}
                                    onChange={handleRegisterInputChange}
                                    error={Boolean(errors.ownerNumber)}
                                    helperText={errors.ownerNumber}
                                    InputProps={{
                                        sx: {
                                            ...textFieldStyle.input,
                                            fontWeight: 400,
                                            fontFamily: 'sans-serif' // Font for the input value
                                        }
                                    }}
                                    InputLabelProps={{
                                        style: {
                                            fontFamily: 'sans-serif', // Font for the label
                                        }
                                    }}
                                    sx={{ ...textFieldStyle }}
                                />
                                <TextField
                                    label="Register No"
                                    variant="outlined"
                                    fullWidth
                                    margin="normal"
                                    name="registerNo"
                                    value={registerData.registerNo}
                                    onChange={handleRegisterInputChange}
                                    error={Boolean(errors.registerNo)}
                                    helperText={errors.registerNo}
                                    InputProps={{
                                        sx: {
                                            ...textFieldStyle.input,
                                            fontWeight: 400,
                                            fontFamily: 'sans-serif' // Font for the input value
                                        }
                                    }}
                                    InputLabelProps={{
                                        style: {
                                            fontFamily: 'sans-serif', // Font for the label
                                        }
                                    }}
                                    sx={{ ...textFieldStyle }}
                                />
                                <TextField
                                    label="Address"
                                    variant="outlined"
                                    fullWidth
                                    margin="normal"
                                    name="address"
                                    value={registerData.address}
                                    onChange={handleRegisterInputChange}
                                    error={Boolean(errors.address)}
                                    helperText={errors.address}
                                    InputProps={{
                                        sx: {
                                            ...textFieldStyle.input,
                                            fontWeight: 400,
                                            fontFamily: 'sans-serif' // Font for the input value
                                        }
                                    }}
                                    InputLabelProps={{
                                        style: {
                                            fontFamily: 'sans-serif', // Font for the label
                                        }
                                    }}
                                    sx={{ ...textFieldStyle }}
                                />
                                <TextField
                                    label="Password"
                                    variant="outlined"
                                    fullWidth
                                    margin="normal"
                                    name="password"
                                    type="password"
                                    value={registerData.password}
                                    onChange={handleRegisterInputChange}
                                    error={Boolean(errors.password)}
                                    helperText={errors.password}
                                    InputProps={{
                                        sx: {
                                            ...textFieldStyle.input,
                                            fontWeight: 400,
                                            fontFamily: 'sans-serif' // Font for the input value
                                        }
                                    }}
                                    InputLabelProps={{
                                        style: {
                                            fontFamily: 'sans-serif', // Font for the label
                                        }
                                    }}
                                    sx={{ ...textFieldStyle }}
                                />
                                <TextField
                                    label="Confirm Password"
                                    variant="outlined"
                                    fullWidth
                                    margin="normal"
                                    name="confirmPassword"
                                    type="password"
                                    value={registerData.confirmPassword}
                                    onChange={handleRegisterInputChange}
                                    error={Boolean(errors.confirmPassword)}
                                    helperText={errors.confirmPassword}
                                    InputProps={{
                                        sx: {
                                            ...textFieldStyle.input,
                                            fontWeight: 400,
                                            fontFamily: 'sans-serif' // Font for the input value
                                        }
                                    }}
                                    InputLabelProps={{
                                        style: {
                                            fontFamily: 'sans-serif', // Font for the label
                                        }
                                    }}
                                    sx={{ ...textFieldStyle }}
                                />
                                <p>Please Upload Workshop Logo</p>
                                <input
                                    type="file"
                                    accept="image/*"
                                    onChange={(e) => setRegisterData({ ...registerData, image: e.target.files[0] })}
                                />
                                <Button
                                    variant="contained"
                                    color="primary"
                                    fullWidth
                                    sx={{ mt: 2 }}
                                    onClick={handleSubmit}
                                    style={{fontWeight: '600', fontFamily: 'sans-serif', fontSize: '0.9rem',backgroundColor:"#004d99"}}
                                >
                                    Register
                                </Button>
                            </Box>
                        )}
                    </Grid>
                </Grid>

            </Container>
            <ToastContainer
                position="top-center"  // Show toast at the top center
                autoClose={1000}       // Auto close after 2 seconds
                hideProgressBar={true} // Hide the progress bar
                closeOnClick           // Close on click
                pauseOnHover           // Pause on hover
                draggable
            // Allow dragging to dismiss
            />

        </div>
    );
};

export default LoginScreen;
