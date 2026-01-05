import { StyleSheet, Text, View } from "react-native";

export default function Profile(){
    return (
    <View style={styles.parent}><Text style={styles.text}>
            Settings Screen
        </Text></View>
    )
}


const styles = StyleSheet.create({
    parent : {
        justifyContent : "center",
        alignItems : "center",
       height : "100%"
    },
    text : {
        fontSize : 25,
        fontWeight : "bold"
    }
})