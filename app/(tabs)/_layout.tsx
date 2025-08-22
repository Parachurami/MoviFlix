import { icons } from '@/constants/icons'
import { images } from '@/constants/images'
import { Tabs } from 'expo-router'
import React from 'react'
import { Image, ImageBackground, Text, View } from 'react-native'



const TabIcon = ({label, icon, focused}:{label:any, icon:any, focused:boolean}) =>{
    if(focused)
        return(
            <>
                <ImageBackground
                source={images.highlight}
                className='flex-row flex-1 min-w-[112px] min-h-16 mt-4 items-center justify-center overflow-hidden rounded-full'
                >
                    <Image source={icon} tintColor={'#151312'} className='size-5'/>
                    <Text className='text-secondary text-base font-semibold ml-2'>{label}</Text>
                </ImageBackground>
            </>
        );
    else{
        return <View className='size-full items-center justify-center mt-4 rounded-full'>
            <Image tintColor={'#A8B5DB'} source={icon} className='size-5'/>
        </View>
    }
}
const _layout = () => {
  return (
    <Tabs
    screenOptions={{
        tabBarShowLabel:false,
        tabBarItemStyle:{
            width:'100%',
            height:'100%',
            justifyContent:'center',
            alignItems:'center'
        },
        tabBarStyle:{
            backgroundColor:'#0f0D23',
            borderRadius:50,
            marginHorizontal:20,
            marginBottom:36,
            overflow:'hidden',
            height:52,
            position:'absolute',
            borderWidth:1,
            borderColor:'0f0D23'
        }
    }}
    >
        <Tabs.Screen
        name='index'
        options={{
            headerShown:false,
            title:'Home',
            // tabBarShowLabel:false,
            tabBarIcon: ({focused}) => (
                <TabIcon focused={focused} icon={icons.home} label={'Home'}/>
            ),
        }}
        />
        <Tabs.Screen
        name='search'
        options={{
            headerShown:false,
            title:'Search',
            tabBarIcon: ({focused}) => (
                <TabIcon focused={focused} icon={icons.search} label={'Search'}/>
            ),
        }}
        />
        <Tabs.Screen
        name='saved'
        options={{
            headerShown:false,
            title:'Saved',
            tabBarIcon: ({focused}) => (
                <TabIcon focused={focused} icon={icons.save} label={'Saved'}/>
            ),
        }}
        />
        <Tabs.Screen
        name='profile'
        options={{
            headerShown:false,
            title:'Profile',
            tabBarIcon: ({focused}) => (
                <TabIcon focused={focused} icon={icons.person} label={'Profile'}/>
            ),
        }}
        />
    </Tabs>
  )
}

export default _layout