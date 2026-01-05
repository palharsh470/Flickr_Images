import { Tabs } from 'expo-router';
import { Gear, GooglePhotosLogo, House, Question, User } from 'phosphor-react-native';

export default function Layout(){
    return(
    <Tabs screenOptions={{
        tabBarActiveBackgroundColor :"lightblue",
        tabBarActiveTintColor : "black"
    }}>
        
        <Tabs.Screen name="home" options={{
            title : "Home",
            headerShown : false,
            tabBarIcon : ()=>{
                return (
                <House size={25} />)
            }
        }}>
          
        </Tabs.Screen>
        <Tabs.Screen name="index" options={{
            title : "Task1",
            headerShown : false,
            tabBarIcon : ()=>{
                return (
                <GooglePhotosLogo size={25} />)
            }
            
        }}></Tabs.Screen>
            <Tabs.Screen name="support" options={{
                title : "Support",
                headerShown : false,
                  tabBarIcon : ()=>{
                return (
                <Question size={25} />)
            }
            }}></Tabs.Screen>
        <Tabs.Screen name="profile" options={{
            title : "Profile",
            headerShown : false,
             tabBarIcon : ()=>{
                return (
                <User  size={25} />)
             }
        }}></Tabs.Screen>
        <Tabs.Screen name="settings" options={{
            title : "Settings",
            headerShown : false,
            tabBarIcon : ()=>{
                return (
                <Gear  size={25} />)
             },
             
        }}></Tabs.Screen>
    </Tabs> 

    
    )
}

