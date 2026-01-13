import {Alert, Button, StyleSheet, Text, View} from 'react-native'
import React, {useEffect, useState} from 'react'
import {Link, router} from "expo-router";
import CustomInput from "@/component/CustomInput";
import CustomButton from "@/component/CustomButton";
import {sub} from "ob1";
import {createUser} from "@/lib/appwrite";

const SignUp = () => {

    const [isSubmitting, setIsSubmitting] = React.useState(false);
    const [form, setForm] = React.useState({
        name: "",
        email: "",
        password: "",
    })

    useEffect(() => {
        console.log(`form ==>`,form)
    },[form])


    const submit = async () => {
        if (!form.email || !form.password || !form.name) {
           return  Alert.alert("Error", 'Please fill out the fields');
        }

        setIsSubmitting(true);

        try {
            // call appwrite sign up function
                await createUser({
                    email: form.email,
                    password : form.password,
                    name : form.name,
                })
            router.replace("/");
        } catch (e : any) {
            Alert.alert("Error", e.message);
        } finally {
            setIsSubmitting(false)
        }
    }

    const handleInputChange = (fieldName: string, value: string) => {
        console.log("handleInputChange", fieldName, value)
        setForm(prev => ({
            ...prev,
            [fieldName]: value
        }));
    };

    return (
        <View className="gap-10 bg-white rounded-lg p-5 mt-5">

            <CustomInput
                placeholder="Enter your full name"
                value={form.name}
                name="name"
                onChange={handleInputChange}
                label="Full name"
            />

            <CustomInput
                placeholder="Enter email"
                value={form.email}
                name="email"
                onChange={handleInputChange}
                label="Email"
                keyboardType="email-address"
            />
            <CustomInput
                placeholder="Enter your password"
                value={form.password}
                name="password"
                onChange={handleInputChange}
                label="Password"
                secureTextEntry={true}
            />
            <CustomButton
                title="Sign Up"
                isLoading={isSubmitting}
                onPress={submit}
            />

            <View className="flex justify-center mt-5 flex-row gap-2">
                <Text className="base-regular text-gray-100">
                    Already have an account?
                </Text>
                <Link href="/sign-in" className="base-bold text-primary">Sign In</Link>
            </View>
        </View>
    )
}
export default SignUp

