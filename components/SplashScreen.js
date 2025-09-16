import { useEffect } from 'react';
import { Image, StyleSheet, View } from 'react-native';

const SplashScreen = ({ navigator }) => {
    useEffect (()=> {
        //define a duraçao do splash 4 seg
        const timer = setTimeout(() => {
            navigation.replace('Home'); //apos o tempo, navega para a tela home
        }, 4000);

        return () => clearTimeout (timer); //limpa o timer quando for desmontado
    },[navigation]);
    return (
        <View style={styles.splashContainer}>
            <Image source={{ uri: 'https://th.bing.com/th.id/OIP.mdQNJR3L9a-U7yk4X7QdwHaEK?rs=1&pid=ImgDetMain'}} style = {styles.splashImage}/>
        </View>
    );
};
const styles = StyleSheet.create({
    splashContainer: {
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center',
        backgroundColor: '#fff',
    },
    splashImage: {
        width: 150,
        height: 150,
        marginBottom:20, 
    },
    loader:{
        marginTop:20,
    },

},
);
export default SplashScreen