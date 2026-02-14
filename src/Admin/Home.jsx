import React, { useState, useEffect } from 'react';
import { useUser } from '../Context/UserProvider';
import { Grid, Card, CardMedia, CardContent, Typography, Button, CardActions,Box } from '@mui/material';
import { useNavigate } from 'react-router-dom';
// Odometer Component
const Odometer = ({ startValue, endValue, duration }) => {

    const [currentValue, setCurrentValue] = useState(startValue);

    useEffect(() => {
        let startTimestamp = null;
        const incrementValue = endValue - startValue;

        const step = (timestamp) => {
            if (!startTimestamp) startTimestamp = timestamp;
            const progress = Math.min((timestamp - startTimestamp) / duration, 1);
            const newValue = Math.round(startValue + progress * incrementValue);
            setCurrentValue(newValue);

            if (progress < 1) {
                requestAnimationFrame(step);
            }
        };

        requestAnimationFrame(step);
    }, [startValue, endValue, duration]);

    return (
        <Typography
            variant="h5"
            align="center"
            sx={{ fontFamily: 'monospace', letterSpacing: '0.1rem', fontWeight: 700, color: "white" }}
        >
            {currentValue.toString().padStart(1, '0')}
        </Typography>
    );
};
const newFunction = (title, count, image, subtitle) => {
  return (
    <Card
      sx={{
        height: "100%",
        borderRadius: 2,
        boxShadow: "0 4px 10px rgba(0,0,0,0.08)",
        transition: "0.3s",
        cursor: "pointer",
        "&:hover": {
          transform: "translateY(-4px)",
          boxShadow: "0 8px 18px rgba(0,0,0,0.15)",
        },
      }}
    >
      <CardContent>
        <Box sx={{ display: "flex", alignItems: "center", gap: 2 }}>
          <img
            src={image}
            alt={title}
            style={{
              width: 48,
              height: 48,
              objectFit: "contain",
            }}
          />

          <Box>
            <Typography
              sx={{ fontSize: "0.85rem", fontWeight: 600, color: "#555" }}
            >
              {title}
            </Typography>

            <Typography
              sx={{ fontSize: "1.6rem", fontWeight: 800, color: "#1976d2" }}
            >
              {count}
            </Typography>

            <Typography
              sx={{ fontSize: "0.7rem", color: "#888" }}
            >
              {subtitle}
            </Typography>
          </Box>
        </Box>
      </CardContent>
    </Card>
  );
};
const Dashboard = ({ openPage }) => {
    const { companyDetail } = useUser();
    const [List, setList] = useState([]);
    const [spinner, setSpinner] = useState(false);
    const [getParts, setGetParts] = useState(0);
    const [getPartsCell, setGetPartsCell] = useState(0);
    const [isShow, setIsshow] = useState(false);
    const [pendingJob, setPendingJob] = useState([]);
    const navigate = useNavigate();

    useEffect(() => {
        const fetchData = async () => {
            await getJob();
            await getPart();
            await getPenJob();
            setIsshow(true); // Show only after data is fetched
        };

        fetchData();
    }, []);

    const getJob = async () => {
        try {
            setSpinner(true);
            const response = await fetch(
                `${process.env.REACT_APP_MY_CAR_CARE_API}${companyDetail.workshopName !== null ? companyDetail.workshopName : ""}jobCardList.json`
            );
            const res = await response.json();

            if (res && res.data) {
                setList(res.data.reverse());

                const totalPartsQty = res.data.reduce((total, job) => {
                    // Safely check if parts exist and is an array
                    if (job && Array.isArray(job.parts)) {
                        return total + job.parts.reduce((jobTotal, part) => {
                            return jobTotal + (part && part.qty ? part.qty : 0); // Ensure part exists and qty is valid
                        }, 0);
                    }
                    return total; // Skip jobs without valid parts
                }, 0);

                setGetPartsCell(totalPartsQty);
            }
        } catch (err) {
            console.error("Error fetching job list:", err);
        } finally {
            setSpinner(false);
        }
    };

    const getPart = async () => {
        try {
            const res = await fetch(`${process.env.REACT_APP_MY_CAR_CARE_API}${companyDetail.workshopName || ""}parts/data.json`);
            const data = await res.json();
            console.log("Fetched Parts Data:", data); // Log fetched data

            if (data) {
                const totalQty = data.reduce((sum, entry) =>
                    sum + entry.partsEntry.reduce((subSum, part) => subSum + Number(part.unit), 0), 0);

                setGetParts(totalQty);

                console.log('totalParts', totalQty)
            }
        } catch (error) {
            console.error('Unable to fetch data', error);
        }
    };

    const getPenJob = () => {
        const storedJobCards = JSON.parse(localStorage.getItem(`${companyDetail.workshopName}jobCardsData`)) || [];
        if (storedJobCards !== null) {
            setPendingJob(storedJobCards);
            console.log('pendingData', storedJobCards)

        }
    }

    const seeMoreFun = (seemorePage) => {
        console.log('seemorePage', seemorePage)

        openPage(seemorePage)

    }

    var filteredList = List.filter(item => {
        if (!item || !item.outTimeDate) {
            return false; // Skip null/undefined items or items without `outTimeDate`
        }
        else {
            return true;
        }

        // const datee = dayjs(item.outTimeDate);

        // const inTimeValid = inTime ? datee.isAfter(inTime) || datee.isSame(inTime, 'day') : true;
        // const toTimeValid = toTime ? datee.isBefore(toTime) || datee.isSame(toTime, 'day') : true;
        // const jobNum = jobNoo ? item.jobNo?.toLowerCase().includes(jobNoo.toLowerCase()) : true;
        // const cName = cusName ? item.customerName?.toLowerCase().includes(cusName.toLowerCase()) : true;

        // return inTimeValid && toTimeValid && jobNum && cName;
    });



    return (
<Grid
  container
  spacing={2}
  sx={{
    padding: 2,
    justifyContent: "center",
  }}
>
  {/* Cards */}
  <Grid item xs={12} sm={6} md={3}>
    {newFunction(
      "Submit Job Card",
      filteredList.length,
      "pngtree-3d-checklist-with-green-circle-icon-tilt-to-the-right-png-image_4386119-removebg-preview.png",
      "Jobcard List"
    )}
  </Grid>

  <Grid item xs={12} sm={6} md={3}>
    {newFunction(
      "Available Parts",
      getParts,
      "availParts-removebg-preview.png",
      "Parts"
    )}
  </Grid>

  <Grid item xs={12} sm={6} md={3}>
    {newFunction(
      "Pending Job Card",
      pendingJob.length,
      "pending-removebg-preview.png",
      "Pending Jobcard"
    )}
  </Grid>

  <Grid item xs={12} sm={6} md={3}>
    {newFunction(
      "Installed Parts",
      getPartsCell,
      "parts-of-a-car-scaled-e1690526772201-1568x980-removebg-preview.png",
      "Jobcard List"
    )}
  </Grid>

  {/* Auto-Running Workshop Video */}
<Grid item xs={12}>
  <Box
    sx={{
      width: "100%",
      height: { xs: 100, md: 500 },
      borderRadius: 2,
      overflow: "hidden",
      boxShadow: "0 4px 12px rgba(0,0,0,0.12)",
      mt: 1,
      display: "flex",
      justifyContent: "center",
      alignItems: "center",
    }}
  >
    <img
     src={require('../Image/ezgif.com-video-to-gif-converter.gif')}
  alt="Car Workshop GIF"
      style={{
        width: "100%",
        height: "100%",
        objectFit: "cover",
      }}
    />
  </Box>
</Grid>

</Grid>




    );

    // function newFunction(field, label) {
    //     return <Card sx={{ display: 'flex', flexDirection: 'column', alignItems: 'center', padding: '10px', background: 'linear-gradient(120deg, #008ae6 20%, #80ccff 100%)' }}>
    //         <CardContent >
    //             <Typography style={{
    //                 fontFamily: 'sans-serif',
    //             }} variant="h5" fontWeight={'bold'} color={'white'} align="center" letterSpacing={2}>{field}</Typography>
    //         </CardContent>
    //     </Card>


    //         ;
    // }



    function newFunction(field, label, img, pageName) {
        return (
            <Grid style={{ margin: '5px', width: "250" }}>
                <Card sx={{ height: '100%', flexDirection: 'column', backgroundColor: '#005fb3', width: "100%" }}>
                    <CardMedia
                        component="img"
                        height="80"
                        image={require(`../components/headerSec/images/${img}`)} // Dynamic image passed
                        alt={`${field} Logo`}
                        sx={{ objectFit: 'contain' }}  // Adjust object fit to show the full image
                    />
                    <CardContent sx={{ flexGrow: 1 }}>
                        <Typography
                            gutterBottom
                            variant="h6"
                            component="div"
                            sx={{ textAlign: "center", fontWeight: '600', fontFamily: 'sans-serif', color: 'white', alignSelf: "center" }}
                        >
                            {field}
                        </Typography>
                        <Odometer startValue={1} endValue={label} duration={2000} />
                    </CardContent>

                    {/* Add "See More" button here */}
                    <CardActions sx={{ justifyContent: 'center' }}>
                        <Button
                            size="small"
                            sx={{
                                fontWeight: '600', fontFamily: 'sans-serif',
                                color: '#005fb3', // Text color matching the card background
                                backgroundColor: '#b3dbff', // Light blue button background
                                fontWeight: 'bold',
                                width: "70%",
                                '&:hover': {
                                    backgroundColor: '#9bc4ff', // Darker shade on hover
                                }
                            }}
                            onClick={() => seeMoreFun(pageName)}
                        >
                            See More
                        </Button>
                    </CardActions>

                </Card>
            </Grid>


        );
    }

};

export default Dashboard;




