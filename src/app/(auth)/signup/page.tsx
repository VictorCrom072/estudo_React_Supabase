import { Text, View, StyleSheet } from "react-native";

export default function SignUp(){
    return(
        <View style={styles.conteiner}>
            <Text>Página Cadastro</Text>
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