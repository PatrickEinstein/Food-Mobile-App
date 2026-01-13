import {Tabs} from 'expo-router'
import React from 'react'
import {TabBarIconProps} from "@/type";
import {Image, Text, View} from "react-native";
import {images} from "@/constants";
import cn from "clsx";


const TabBarIcon = ({focused, icon, title}: TabBarIconProps) => (
    <View className="tab-icon">
        <Image
            source={icon}
            resizeMode="contain"
            className="size-7 "
            tintColor={focused ? '#FE8C00' : '#5D5F6D'}
        />
        <Text className={cn('text-sm', focused ? 'text-primary' : 'text-gray-200')}>{title}</Text>
    </View>
)


const TabLayout = () => {
    return (
        <Tabs
            screenOptions={{
                headerShown: false, // removes that home label on the page heading
                tabBarShowLabel: false, // removes the duplicate home label below the icon at the screen bottom
                tabBarStyle: {
                    borderTopLeftRadius: 50,
                    borderTopRightRadius: 50,
                    borderBottomLeftRadius: 50,
                    borderBottomRightRadius: 50,
                    marginHorizontal: 20,
                    height: 80,
                    position: "absolute",
                    bottom: 50,
                    backgroundColor: "white",
                    shadowColor: "#1a1a1a",
                    shadowOffset: {width: 0, height: 2},
                    shadowOpacity: 0.2,
                    shadowRadius: 4,
                    elevation: 5
                }
            }}
        >
            <Tabs.Screen
                name="index"
                options={{
                    title: 'Home',
                    tabBarIcon: ({focused}) => (
                        <TabBarIcon focused={focused} title="Home" icon={images.home}/>
                    )
                }}
            />
            <Tabs.Screen
                name="search"
                options={{
                    title: 'Search',
                    tabBarIcon: ({focused}) => (
                        <TabBarIcon focused={focused} title="Search" icon={images.search}/>
                    )
                }}
            /> <Tabs.Screen
            name="cart"
            options={{
                title: 'cart',
                tabBarIcon: ({focused}) => (
                    <TabBarIcon focused={focused} title="Cart" icon={images.bag}/>
                )
            }}
        /> <Tabs.Screen
            name="profile"
            options={{
                title: 'Profile',
                tabBarIcon: ({focused}) => (
                    <TabBarIcon focused={focused} title="Profile" icon={images.person}/>
                )
            }}
        />
        </Tabs>
    )
}
export default TabLayout
