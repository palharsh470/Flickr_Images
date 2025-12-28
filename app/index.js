import AsyncStorage from "@react-native-async-storage/async-storage";
import { useEffect, useState } from "react";
import { FlatList, Image, StyleSheet, View } from "react-native";

export default function Homepage() {

    const [images, setimages] = useState([])

    const fetchImages = async () => {
        let parsedImages = []
        const cachedImages = await AsyncStorage.getItem("cachedImages")
        if (cachedImages) {
             parsedImages = JSON.parse(cachedImages)
            setimages(parsedImages)
        }

        try {

            const data = await fetch("https://api.flickr.com/services/rest/?method=flickr.photos.getRecent&per_page=20&page=1&api_key=6f102c62f41998d151e5a1b48713cf13&format=json&nojsoncallback=1&extras=url_s")

            const response = await data.json()
            const updatedImages = response?.photos?.photo
            if (JSON.stringify(parsedImages) !== JSON.stringify(updatedImages)) {
                setimages(updatedImages)
                AsyncStorage.setItem("cachedImages", JSON.stringify(updatedImages))
            }
        }
        catch (err) {
            console.log("API fetch failed")
        }


    }
    useEffect(() => {
        fetchImages()
    }, [])



    return (
        <View style={styles.container}>

            <FlatList
                data={images}
                renderItem={({ item }) => {

                    return (
                        <View>
                            <Image style={styles.imageStyle} source={{ uri: item?.url_s }}></Image>
                        </View>)
                }}

                contentContainerStyle={styles.contentContainer}
                keyExtractor={(item) => item?.id}


            ></FlatList>
        </View>
    )
}

const styles = StyleSheet.create({
    container: {
        height: "100%",
        backgroundColor: "red",
        padding: 10

    },
    imageStyle: {
        height: 127,
        aspectRatio: 1,

    },
    contentContainer: {
        flexDirection: "row",
        flexWrap: 'wrap',
        gap: 5,

    }
})