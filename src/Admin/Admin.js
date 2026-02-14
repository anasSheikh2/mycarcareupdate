import React, { useEffect, useState } from 'react';
import { styled, useTheme } from '@mui/material/styles';
import Box from '@mui/material/Box';
import MuiDrawer from '@mui/material/Drawer';
import MuiAppBar from '@mui/material/AppBar';
import Toolbar from '@mui/material/Toolbar';
import List from '@mui/material/List';
import CssBaseline from '@mui/material/CssBaseline';
import Typography from '@mui/material/Typography';
import Divider from '@mui/material/Divider';
import IconButton from '@mui/material/IconButton';
import HomeIcon from '@mui/icons-material/GridView';
import StaffIcon from '@mui/icons-material/PeopleOutline';
import MenuIcon from '@mui/icons-material/Menu';
import BackupIcon from '@mui/icons-material/Backup';
import ChevronLeftIcon from '@mui/icons-material/ChevronLeft';
import ChevronRightIcon from '@mui/icons-material/ChevronRight';
import ListItem from '@mui/material/ListItem';
import ListItemButton from '@mui/material/ListItemButton';
import ListItemIcon from '@mui/material/ListItemIcon';
import ListItemText from '@mui/material/ListItemText';
import Parts from '@mui/icons-material/Settings';
import JobCard from '@mui/icons-material/ListAlt';
import PendingIcon from '@mui/icons-material/History';
import CompanyLogo from '@mui/icons-material/Feed';
import TransactionIcon from '@mui/icons-material/CurrencyRupee';
import LogoutIcon from '@mui/icons-material/Logout';
import Listicon from '@mui/icons-material/GradingSharp';
import ManageAccountsOutlinedIcon from '@mui/icons-material/ManageAccountsOutlined';
import JobCardForm from './JobCardForm';
import PartsForm from './PartsForm';
import JobCardsPenList from './JobCardsPenList';
import Stack from '@mui/material/Stack';
import { useNavigate } from 'react-router-dom';
import { PartsTab } from './PartsTab';
import JobCardsList from './JobCardList';
import { useUser } from '../Context/UserProvider';
import TransactionTabs from './TransactionTabs';
import { Dialog, DialogTitle, DialogContent, DialogActions, Button, CircularProgress, Container, Grid, Avatar } from '@mui/material';
import Home from './Home';
import { StaffTab } from './StaffTab';
import BackupButton from '../BackupComp/BackupData';
import CloseIcon from "@mui/icons-material/Close";
import Lottie from "lottie-react";
import groovyWalkAnimation from "../animation/Animation - 1728403468452 (1).json";
import Labour from './Labour';

const drawerWidth = 240;

const openedMixin = (theme) => ({
    width: drawerWidth,
    transition: theme.transitions.create('width', {
        easing: theme.transitions.easing.sharp,
        duration: theme.transitions.duration.enteringScreen,
    }),
    overflowX: 'hidden',
});

const closedMixin = (theme) => ({
    transition: theme.transitions.create('width', {
        easing: theme.transitions.easing.sharp,
        duration: theme.transitions.duration.leavingScreen,
    }),
    overflowX: 'hidden',
    width: `calc(${theme.spacing(7)} + 1px)`,
    [theme.breakpoints.up('sm')]: {
        width: `calc(${theme.spacing(8)} + 1px)`,
    },
});

const DrawerHeader = styled('div')(({ theme }) => ({
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'flex-end',
    padding: theme.spacing(0, 1),
    // necessary for content to be below app bar
    ...theme.mixins.toolbar,
}));

const AppBar = styled(MuiAppBar, {
    shouldForwardProp: (prop) => prop !== 'open',
})(({ theme, open }) => ({
    zIndex: theme.zIndex.drawer + 1,
    transition: theme.transitions.create(['width', 'margin'], {
        easing: theme.transitions.easing.sharp,
        duration: theme.transitions.duration.leavingScreen,
    }),
    ...(open && {
        marginLeft: drawerWidth,
        width: `calc(100% - ${drawerWidth}px)`,
        transition: theme.transitions.create(['width', 'margin'], {
            easing: theme.transitions.easing.sharp,
            duration: theme.transitions.duration.enteringScreen,
        }),
    }),
}));

const Drawer = styled(MuiDrawer, { shouldForwardProp: (prop) => prop !== 'open' })(
    ({ theme, open }) => ({
        width: drawerWidth,
        flexShrink: 0,
        whiteSpace: 'nowrap',
        boxSizing: 'border-box',
        ...(open && {
            ...openedMixin(theme),
            '& .MuiDrawer-paper': openedMixin(theme),
        }),
        ...(!open && {
            ...closedMixin(theme),
            '& .MuiDrawer-paper': closedMixin(theme),
        }),
    }),
);

export default function Admin() {
    const navigate = useNavigate();

    const { setUser, companyDetail } = useUser();

    const theme = useTheme();
    const [open, setOpen] = useState(false);
    const [selectedItem, setSelectedItem] = useState('Home');
    const [isLogout, setIsLogout] = useState(false);
    const [logOutSpinner, setLogOutSpinner] = useState(false);
    const [openProfile, setOpenProfile] = useState(false);
    const [editJobData, setEditJobData] = useState(null);
    // const [companyKey, setCompanyKey] = useState(process.env.REACT_APP_COMPANY_KEY);

    useEffect(() => {
        checkLogin();
        console.log('API URL:', process.env.REACT_APP_MY_CAR_CARE_API);
    }, [setUser]);


    useEffect(() => {
        if (companyDetail) {
            console.log('Updated companyDetail:', companyDetail);
        }
    }, [companyDetail]);



    const checkLogin = () => {
        const COMPANYDETAIL = JSON.parse(sessionStorage.getItem('CompanyDetail'));
        // Only update if COMPANYDETAIL is not null
        if (COMPANYDETAIL !== null) {
            console.log('COMPANY_KEY', COMPANYDETAIL);
            setUser(COMPANYDETAIL);
        }
        else {
            navigate('/');
        }
    }


    const handleDrawerOpen = () => {
        setOpen(true);
    };

    const handleDrawerClose = () => {
        setOpen(false);
    };

    const handleListItemClick = (item) => {
        item !== 'Logout' ? setSelectedItem(item) : setIsLogout(!isLogout);

    };

    // Define the handleClick function
    const handleClick = () => {
        // Your handleClick logic here
        console.log('handleClick function triggered');

    };

    const refreshLoginData = () => {
        try {
            sessionStorage.setItem('CompanyDetail', JSON.stringify(null));
            console.log('Logged out successfully');

            // After setting the session storage, you can directly call checkLogin
            setLogOutSpinner(true)
            setTimeout(() => {
                checkLogin();
            }, 1200);

        }
        catch (error) {
            console.error('Error during logout:', error);  // Better error logging
            alert('There was an issue logging out');
        }

    }
    const cellStyle = { fontWeight: '600', fontFamily: 'sans-serif', fontSize: '1.1rem' };

const openPage =(seemorePage)=>{
    handleListItemClick(seemorePage)
}
const openJob =(seemorePage,editJob)=>{
    handleListItemClick(seemorePage)
    setEditJobData(editJob)
}

    return (
        <Box sx={{ display: 'flex' }}>

            {/* Profile Dialog */}
            <Dialog open={openProfile} onClose={() => setOpenProfile(!openProfile)} maxWidth="sm" fullWidth>
                <DialogTitle>
                    Profile
                    <IconButton
                        edge="end"
                        color="inherit"
                        onClick={() => setOpenProfile(!openProfile)}
                        aria-label="close"
                        style={{ position: "absolute", right: 8, top: 8 }}
                    >
                        <CloseIcon />
                    </IconButton>
                </DialogTitle>
                <DialogContent>
                    <div style={{ display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", minHeight: "300px" }}>
                        <Avatar
                            alt="Profile Picture"
                            src={companyDetail && companyDetail.image ? companyDetail.image : ''} // Use your own profile image path
                            style={{ width: 100, height: 100, marginBottom: 20 }}
                        />
                        <Grid container spacing={2} justifyContent="center" alignItems="center">
                            {/* Workshop Name */}
                            <Grid item xs={4}>
                                <Typography style={cellStyle} variant="subtitle1" align="left">
                                    <strong>Workshop Name:</strong>
                                </Typography>
                            </Grid>
                            <Grid item xs={8}>
                                <Typography style={cellStyle} variant="subtitle1" align="center">
                                    {companyDetail ? companyDetail.workshopName : 'Loading...'}
                                </Typography>
                            </Grid>

                            {/* Email */}
                            <Grid item xs={4}>
                                <Typography style={cellStyle} variant="subtitle1" align="left">
                                    <strong>Email:</strong>
                                </Typography>
                            </Grid>
                            <Grid item xs={8}>
                                <Typography style={cellStyle} variant="subtitle1" align="center">
                                    {companyDetail ? companyDetail.email : 'Loading...'}
                                </Typography>
                            </Grid>

                            {/* Registration No */}
                            <Grid item xs={4}>
                                <Typography style={cellStyle} variant="subtitle1" align="left">
                                    <strong>Registration No:</strong>
                                </Typography>
                            </Grid>
                            <Grid item xs={8}>
                                <Typography style={cellStyle} variant="subtitle1" align="center">
                                    {companyDetail ? companyDetail.registerNo : 'Loading...'}
                                </Typography>
                            </Grid>

                            {/* Address */}
                            <Grid item xs={4}>
                                <Typography style={cellStyle} variant="subtitle1" align="left">
                                    <strong>Address:</strong>
                                </Typography>
                            </Grid>
                            <Grid item xs={8}>
                                <Typography style={cellStyle} variant="subtitle1" align="center">
                                    {companyDetail ? companyDetail.address : 'Loading...'}
                                </Typography>
                            </Grid>
                        </Grid>
                    </div>
                </DialogContent>
            </Dialog>



            <Dialog
                open={isLogout}
                onClose={isLogout}
                aria-labelledby="responsive-dialog-title"
            >
                <DialogTitle style={cellStyle} id="responsive-dialog-title">
                    {`Are you sure to want logout ?`}
                </DialogTitle>
                <DialogContent>

                </DialogContent>


                <DialogActions style={{ justifyContent: "center" }}>
                    {logOutSpinner ?
                        <CircularProgress style={{ alignSelf: "center" }} size={40} /> :
                        <div style={{ width: "100%", justifyContent: "space-around", display: "flex" }}>
                            <Button style={{ backgroundColor: "green", width: "40%", color: "white" }} onClick={refreshLoginData}>
                                Yes
                            </Button>
                            <Button style={{ backgroundColor: "red", width: "40%", color: "white" }} onClick={() => { setIsLogout(!isLogout) }} >
                                No
                            </Button>

                        </div>}
                </DialogActions>

            </Dialog>

            <CssBaseline />
            <AppBar position="fixed" style={{ paddingBottom: '0.4%',backgroundColor:"#004d99" }} open={open}>
                <Toolbar>
                    <IconButton
                        color="inherit"
                        aria-label="open drawer"
                        onClick={handleDrawerOpen} // Open drawer on hover
                        //   onMouseLeave={handleDrawerClose} // Close drawer when mouse leaves the button
                        edge="start"
                        sx={{
                            marginRight: 5,
                        }}
                    >
                        <MenuIcon />
                    </IconButton>
                    <img
                        src={companyDetail && companyDetail.image ? companyDetail.image : ''} // Check if companyDetail is defined
                        style={{ maxWidth: '2.5%', height: 'auto', borderRadius: '8px', marginRight: "1%" }}
                    />

                    <Typography style={{
                        fontFamily: 'sans-serif',
                        fontWeight: 700,
                    }} variant="h6" noWrap fontWeight={'bold'} component="div">
                        {companyDetail ? companyDetail.workshopName : 'Loading...'}
                    </Typography>
                    <CompanyLogo onClick={() => setOpenProfile(!openProfile)} style={{ marginLeft: "auto" }} />

                </Toolbar>
            </AppBar>
            <Drawer variant="permanent" open={open}>
                <DrawerHeader sx={{}}>
                    <Lottie animationData={groovyWalkAnimation} style={{ height: '90px', width: '200px' }} height={5} loop={true} />

                    <IconButton onClick={handleDrawerClose}>
                        {theme.direction === 'rtl' ? <ChevronRightIcon /> : <ChevronLeftIcon />}
                    </IconButton>
                </DrawerHeader>
                <Divider />
                <List
                    onMouseEnter={handleDrawerOpen}
                    onMouseLeave={handleDrawerClose}
                    sx={{ backgroundColor: '#004d99', height: "100%" }}
                >
                    {['Home', 'Parts', 'Job Card', 'Pending Jobcard', 'Jobcard List',"Labour collection", 'Transaction', 'Staff', 'Backup'].map((text) => (
                        <ListItem key={text} sx={{ display: 'block',height:50}}>
                            <ListItemButton
                                sx={{
                                    minHeight: 10,
                                    justifyContent: open ? 'initial' : 'center',
                                    borderRadius:2,
                                    px: 2.5,
                                    backgroundColor: selectedItem === text ? '#005fb3' : 'transparent', // Highlight item when selected
                                    '&:hover': {
                                        backgroundColor: '#005fb3', // Hover effect
                                    },
                                    // marginRight:10
                                }}
                                onClick={() => handleListItemClick(text)} // Update selectedItem
                            >
                                <ListItemIcon
                                    sx={{
                                        minWidth: 0,
                                        mr: open ? 3 : 'auto',
                                        justifyContent: 'center',
                                        marginRight:1
                                        
                                    }}
                                >
                                    {/* Conditionally change the icon color when selected */}
                                    {text === 'Home' && <HomeIcon style={{ color:  'white',fontSize:20 }} />}
                                    {text === 'Parts' && <Parts style={{ color: 'white',fontSize:20 }} />}
                                    {text === 'Job Card' && <JobCard style={{ color:  'white',fontSize:20 }} />}
                                    {text === 'Pending Jobcard' && <PendingIcon style={{ color:  'white',fontSize:20 }} />}
                                    {text === 'Jobcard List' && <Listicon style={{ color: 'white',fontSize:20 }} />}
                                    {text === 'Labour collection' && <ManageAccountsOutlinedIcon style={{ color: 'white',fontSize:20 }} />}
                                    {text === 'Transaction' && <TransactionIcon style={{ color:  'white',fontSize:20 }} />}
                                    {text === 'Staff' && <StaffIcon style={{ color: 'white',fontSize:20 }} />}
                   {text === 'Backup' && <BackupIcon style={{ color:  'white',fontSize:20 }} />}
                                </ListItemIcon>
                                <ListItemText
                                    primary={
                                        <Typography sx={{ opacity: open ? 1 : 0, color: 'white', fontWeight: 'bold' }}>
                                            {text}
                                        </Typography>
                                    }
                                />
                            </ListItemButton>
                        </ListItem>
                    ))}
                </List>
{/* 
                <Box sx={{ flexGrow: 1 }} />
                <Divider /> */}
                <List>
                    <ListItem disablePadding sx={{ display: 'block' }}>
                        <ListItemButton
                            sx={{
                                minHeight: 48,
                                justifyContent: open ? 'initial' : 'center',
                                px: 2.5,
                                backgroundColor: selectedItem === 'Logout' ? 'darkgray' : 'lightgray', // Highlight when selected
                                '&:hover': {
                                    backgroundColor: selectedItem === 'Logout' ? 'gray' : 'darkgray', // Change color on hover
                                },
                            }}
                            selected={selectedItem === 'Logout'} // Check if the item is selected
                            onClick={() => handleListItemClick('Logout')} // Handle click
                        >
                            <ListItemIcon
                                sx={{
                                    minWidth: 0,
                                    mr: open ? 3 : 'auto',
                                    justifyContent: 'center',
                                    
                                    marginLeft: "6%",
                                    color: selectedItem === 'Logout' ? 'red' : 'black', // Highlight icon when selected
                                }}
                            >
                                <LogoutIcon />
                            </ListItemIcon>
                            <ListItemText
                                style={{
                                    fontWeight: '600',
                                    fontFamily: 'sans-serif',
                                    fontSize: '1.1rem',
                                }}
                                primary="Logout"
                                sx={{
                                    opacity: open ? 1 : 0,
                                }}
                            />
                        </ListItemButton>
                    </ListItem>
                </List>


            </Drawer>
            <Box component="main" sx={{ flexGrow: 1, p: 3 }}>
                <DrawerHeader />
                {selectedItem === 'Home' && (
                    <div>
                        <Home openPage={openPage} handleClick={handleClick} />
                    </div>
                )}
                {selectedItem === 'Parts' && (
                    <div>
                        <PartsTab  handleClick={handleClick} />
                    </div>
                )}
                {selectedItem === 'Job Card' && (
                    <div>
                        <JobCardForm  editJob={editJobData} handleClick={handleClick} />
                    </div>
                )}
                {selectedItem === 'Pending Jobcard' && (
                    <div>
                        <JobCardsPenList handleClick={handleClick} />
                    </div>
                )}
                {selectedItem === 'Jobcard List' && (
                    <div>
                        <JobCardsList openJob={openJob}  handleClick={handleClick} />
                    </div>
                )}
                {selectedItem === 'Labour collection' && (
                    <div>
                        <Labour openJob={openJob}  handleClick={handleClick} />
                    </div>
                )}
                {selectedItem === 'Transaction' && (
                    <div>
                        <TransactionTabs handleClick={handleClick} />
                    </div>
                )}

                {selectedItem === 'Staff' && (
                    <div>
                        <StaffTab handleClick={handleClick} />
                    </div>
                )}
                {selectedItem === 'Backup' && (
                    <Container maxWidth="md" style={{ backgroundColor: "#e6f3ff", padding: "2%", borderRadius: 10, borderWidth: 1 }}>
                        <Grid item xs={12} md={2} sx={{ display: 'flex', justifyContent: 'center', alignItems: 'center' }}>
                            <img
                                src={require('../Image/backup.webp')}
                                alt="Car Workshop"
                                style={{ maxWidth: '46%', height: 'auto', borderRadius: '8px' }}
                            />
                        </Grid>
                        <Box sx={{ textAlign: 'center', marginTop: 4 }}>
                            <Typography variant="h4" fontWeight={'bold'} gutterBottom>
                                Backup Your Data
                            </Typography>
                            <Typography variant="body1" fontWeight={'bold'} paragraph>
                                Ensure the safety of your data by performing regular backups. Click the button below to start the backup process.
                            </Typography>
                            <BackupButton />
                        </Box>
                    </Container>
                )}

                {selectedItem === 'Logout' && (
                    <Typography paragraph>
                        This is the paragraph for Logout. Consequat mauris nunc congue nisi vitae suscipit. Fringilla est ullamcorper
                        eget nulla facilisi etiam dignissim diam. Pulvinar elementum integer enim
                        neque volutpat ac tincidunt. Ornare suspendisse sed nisi lacus sed viverra
                        tellus. Purus sit amet volutpat consequat mauris. Elementum eu facilisis
                        sed odio morbi. Euismod lacinia at quis risus sed vulputate odio. Morbi
                        tincidunt ornare massa eget egestas purus viverra accumsan in. In hendrerit
                        gravida rutrum quisque non tellus orci ac. Pellentesque nec nam aliquam sem
                        et tortor. Habitant morbi tristique senectus et. Adipiscing elit duis
                        tristique sollicitudin nibh sit. Ornare aenean euismod elementum nisi quis
                        eleifend. Commodo viverra maecenas accumsan lacus vel facilisis. Nulla
                        posuere sollicitudin aliquam ultrices sagittis orci a.
                    </Typography>
                )}
            </Box>
        </Box>
    );


}
