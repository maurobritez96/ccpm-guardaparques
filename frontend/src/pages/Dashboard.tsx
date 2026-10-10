import { Box } from '@mui/material'
import { Outlet } from 'react-router-dom'
import AppBar from '../components/layout/AppBar'

const Dashboard = () => {
  return (
    <Box sx={{ display: 'flex'}}>
      <AppBar />


      <Box component="main" sx={{ flexGrow: 1, p: 3, minHeight: '100vh'}}>
        <Outlet />
      </Box>
    </Box>
  )
}

export default Dashboard