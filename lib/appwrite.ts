import { CreateUserPrams, SignInParams } from "@/type";
import { Account, Avatars, Client, Databases, ID, Query } from 'react-native-appwrite';

export const appwritConfig = {
    endpoint: "https://fra.cloud.appwrite.io/v1",
    projectId: "69652548002b4834bd4d",
    platform: "com.jsm.foodordering",
    databaseId: "696527110025ccb5172b",
    userCollectionId: 'user'
}


export const client = new Client()

client
    .setEndpoint(appwritConfig.endpoint)
    .setProject(appwritConfig.projectId)
    .setPlatform(appwritConfig.platform)

export const account = new Account(client)
export const databases = new Databases(client)
export const avatars = new Avatars(client)


export const createUser = async ({email, password, name}: CreateUserPrams) => {
    try {
        const newAccount = await account.create(
            ID.unique(),
            email,
            password,
            name
        )

        if (!newAccount) throw new Error("Account not created")


        await signIn({email, password})

        const avatarUrl = avatars.getInitialsURL(name)

        return  await databases.createDocument(
            appwritConfig.databaseId,
            appwritConfig.userCollectionId,
            ID.unique(),
            {
                accountId : newAccount.$id,
                email,
                name,
                avatar :avatarUrl
            }
        )



    } catch (error) {
        throw new Error(error as string)
    }
}



export const signIn = async ({email, password}: SignInParams) => {

    try{
        const session = await account.createEmailPasswordSession(email, password)
    }catch (e){
        throw new Error(e as string)
    }
}


export const getCurrentUser = async() => {
    try {
        const currentAccount = await account.get()
        if(!currentAccount) throw new Error("No account found")

        const currentUser = await databases.listDocuments(
            appwritConfig.databaseId,
            appwritConfig.userCollectionId,
            [Query.equal('accountId', currentAccount.$id)]
        )
        if(!currentUser) throw new Error("No user found")
        return currentUser.documents[0]
    } catch (e: any) {
        console.log(e)
        throw new Error(e as string)
    }
}