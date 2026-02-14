import React, { useEffect, useState } from 'react';
import { Card, CardContent, Typography, Radio, RadioGroup, FormControlLabel, FormControl, Grid, Button } from '@mui/material';
import { useUser } from '../Context/UserProvider';

const Attendance = () => {
    const [mechanicsList, setMechanicsList] = useState([]);
    const [attendance, setAttendance] = useState([]);
    const { companyDetail } = useUser();

    useEffect(() => {
        fetchMechanics();
    }, [companyDetail]);

    // List of employees
    const fetchMechanics = async () => {
        try {
            const res = await fetch(`${process.env.REACT_APP_MY_CAR_CARE_API}${companyDetail.workshopName || ""}Staff/data.json`);
            if (!res.ok) throw new Error(`Error: ${res.status} ${res.statusText}`);
            const data = await res.json();
            setMechanicsList(data.reverse() || []);
        } catch (error) {
            console.error('Error fetching mechanics:', error.message);
        }
    };

    // Handle attendance change
    const handleAttendanceChange = (mobile, value) => {
        setAttendance((prev) => {
            // Check if there's already an entry for this mobile number
            const existingIndex = prev.findIndex((entry) => entry.mobile === mobile.mobile);

            if (existingIndex !== -1) {
                // Update existing entry's status
                const updatedAttendance = [...prev];
                updatedAttendance[existingIndex].status = value;
                return updatedAttendance;
            } else {
                // Add new entry if mobile number is not found
                return [...prev, { mobile, status: value }];
            }
        });
    };

    // Submit attendance (can be adapted for database or API call)
    const submitAttendance = () => {
        console.log("Attendance Submitted:", attendance);
        // Add submission logic here
    };

    return (
        <Grid container spacing={2}>
            {mechanicsList.map((employee) => (
                <Grid item sm={6} md={4} key={employee.mobile}>
                    <Card sx={{ textAlign: "center", backgroundColor: "#F8F8FF" }}>
                        <CardContent>
                            <Typography
                                variant="h1"
                                style={{ fontWeight: '600', fontFamily: 'sans-serif', fontSize: '1rem' }}
                            >
                                {employee.name
                                    .toLowerCase()
                                    .replace(/\b\w/g, (char) => char.toUpperCase())}
                            </Typography>
                            <FormControl component="fieldset">
                                <RadioGroup
                                    row
                                    value={(attendance.find(entry => entry.mobile === employee.mobile) || {}).status || ""}
                                    onChange={(e) => handleAttendanceChange(employee, e.target.value)}
                                    style={{ marginTop: "3%" }}
                                >
                                    <FormControlLabel
                                        value="Present"
                                        control={<Radio style={{ color: "green" }} />}
                                        label={
                                            <Typography sx={{ fontWeight: 'bold', fontFamily: 'sans-serif', fontSize: '0.9rem' }}>Present</Typography>
                                        }
                                    />
                                    <FormControlLabel
                                        value="Absent"
                                        control={<Radio style={{ color: "tomato" }} />}
                                        label={
                                            <Typography sx={{ fontWeight: 'bold', fontFamily: 'sans-serif', fontSize: '0.9rem' }}>Absent</Typography>
                                        }
                                    />
                                    <FormControlLabel
                                        value="Half-Day"
                                        control={<Radio style={{ color: "blue" }} />}
                                        label={
                                            <Typography sx={{ fontWeight: 'bold', fontFamily: 'sans-serif', fontSize: '0.9rem' }}>Half Day</Typography>
                                        }
                                    />
                                </RadioGroup>
                            </FormControl>
                        </CardContent>
                    </Card>
                </Grid>
            ))}
            <Grid item xs={12}>
                <Button variant="contained" color="primary" onClick={submitAttendance}>
                    Submit Attendance
                </Button>
            </Grid>
        </Grid>
    );
};

export default Attendance;
