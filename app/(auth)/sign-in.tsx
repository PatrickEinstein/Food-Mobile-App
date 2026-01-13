import {Alert, Button, StyleSheet, Text, View} from 'react-native'
import React, {useState} from 'react'
import {Link, router} from "expo-router";
import CustomInput from "@/component/CustomInput";
import CustomButton from "@/component/CustomButton";
import {signIn} from "@/lib/appwrite";
import * as Sentry from "@sentry/react-native";

const SignIn = () => {

    const [isSubmitting, setIsSubmitting] = React.useState(false);
    const [form, setForm] = React.useState({
        email: "",
        password: "",
    })


    const submit = async () => {

        const {email, password} = form;
        if (!email || !password) {
            return Alert.alert("Error", 'Please fill out the fields');
        }

        setIsSubmitting(true);

        try {
            //     call appwrite sign function
            await signIn({email, password})
            router.replace("/");
        } catch (e: any) {
            Alert.alert("Error", e.message as string);
            Sentry.captureEvent(e)
        } finally {

            setIsSubmitting(false)
        }
    }

    const handleInputChange = (fieldName: string, value: string) => {
        setForm(prev => ({
            ...prev,
            [fieldName]: value
        }));
    };


    return (
        <View className="gap-10 bg-white rounded-lg p-5 mt-5">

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
                title="Sign In"
                isLoading={isSubmitting}
                onPress={submit}
            />

            <View className="flex justify-center mt-5 flex-row gap-2">
                <Text className="base-regular text-gray-100">
                    Dont have an account?
                </Text>
                <Link href="/sign-up" className="base-bold text-primary">Sign Up</Link>
            </View>
        </View>
    )
}
export default SignIn

