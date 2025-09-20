import React, { use } from 'react'
import "./App.css";
import {BrowserRouter,Routes,Route} from 'react-router-dom';
import Home from "./pages/home/Home"
import Header from './components/header/Header';
import Login from './pages/auth/Login';
import Register from './pages/auth/Register';
import Verify from './pages/auth/Verify';
import Footer from './components/footer/footer';
import About from './pages/about/About';
import Account from './pages/account/Account';
import { UserData } from './context/UserContext';
import Courses from './pages/courses/Courses';
import CourseDescription from './pages/coursedescription/CourseDescription';
import Lecture from './pages/lecture/Lecture';
import CourseStudy from './pages/coursestudy/CourseStudy';
import Dashbord from './pages/Dashbord/Dashbord';
import PaymentSucceess from './pages/paymentsuccess/PaymentSucceess';
import AdminDashboard from './admin/Dashboard/AdminDashboard';
import AdminCourses from './admin/Courses/AdminCourses';
import AdminUsers from './admin/Users/AdminUsers';

const App = () => {
  const {isAuth,user,loading}=UserData();
  return (
    <div>
      <BrowserRouter>
      <Header isAuth={isAuth}/>
      
      <Routes>
        <Route path='/' element={<Home/>}></Route>
        <Route path='/about' element={<About/>}></Route>
        <Route path='/courses' element={<Courses/>}></Route>
        <Route path="/account" element={isAuth? <Account user={user}/>:<Login/>}/>
        <Route path="/login" element={isAuth ? <Home /> : <Login />} />
        <Route path="/register" element={isAuth ? <Home /> : <Register />}/>
        <Route path="/verify" element={isAuth? <Home />:<Verify/> } />
        <Route
              path="/course/:id"
              element={<CourseDescription user={user} />}
            />
        <Route path='/:id/dashboard'element={<Dashbord/>}/>
        <Route path='/course/study/:id'element={<CourseStudy/>}/>
        <Route
              path="/lectures/:id"
              element={<Lecture user={user} />}
            />

        <Route path='/admin/dashboard' element={isAuth ? <AdminDashboard user={user}/>:<Login/>}/>
        <Route path='/admin/course' element={isAuth ? <AdminCourses user={user}/> : <Login/>}/>
        <Route path='/admin/users' element={isAuth ? <AdminUsers user={user}/> : <Login/>}/>
        
      </Routes>
      <Footer/>
      </BrowserRouter>
    </div>
  )
}

export default App


