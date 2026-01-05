import { Drawer } from 'expo-router/drawer';
import { Gear, GooglePhotosLogo, House, Question, User } from 'phosphor-react-native';
export default function Layout(){
    return(
        
        <Drawer screenOptions={{
        drawerActiveBackgroundColor :"lightblue",
        drawerActiveTintColor : "black"
    }}>
        
        <Drawer.Screen name="home" options={{
            title : "Home",
    
            drawerIcon : ()=>{
                return (
                <House size={25} />)
            }
        }}>
          
        </Drawer.Screen>
        <Drawer.Screen name="(tabs)" options={{
            title : "Task1",
    
            drawerIcon : ()=>{
                return (
                <GooglePhotosLogo size={25} />)
            }
            
        }}></Drawer.Screen>
            <Drawer.Screen name="support" options={{
                title : "Support",
        
                  drawerIcon : ()=>{
                return (
                <Question size={25} />)
            }
            }}></Drawer.Screen>
        <Drawer.Screen name="profile" options={{
            title : "Profile",
    
             drawerIcon : ()=>{
                return (
                <User  size={25} />)
             }
        }}></Drawer.Screen>
        <Drawer.Screen name="settings" options={{
            title : "Settings",
    
            drawerIcon : ()=>{
                return (
                <Gear  size={25} />)
             },
             
        }}></Drawer.Screen>
    </Drawer> 

    
    )
}

