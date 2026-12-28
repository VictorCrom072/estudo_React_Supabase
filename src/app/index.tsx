import { Text, View, StyleSheet } from "react-native";

export default function Login(){
    return(
        <View style={styles.conteiner}>
            <Text>Página Inicial</Text>
        </View>
    );
}

const styles = StyleSheet.create({
    conteiner:{
        flex: 1,
        justifyContent: 'center',
        alignContent: 'center',
    }
});