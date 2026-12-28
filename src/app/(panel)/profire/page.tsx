import { Text, View, StyleSheet } from "react-native";

export default function Profire(){
    return(
        <View style={styles.conteiner}>
            <Text>Página Painel Profire</Text>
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