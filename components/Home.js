import { useEffect, useState } from 'react';
import { Alert, FlatList, StyleSheet, TouchableOpacity, View } from 'react-native';
import { Card, IconButton, Text } from 'react-native-paper';
import { deleteEstoque, fetchEstoque } from './Api';

export default function Home({ navigation }) {
    const [registro, setRegistro] = useState([]);

    useEffect(() => {
        fetchEstoque(setEstoque);
    }, []);

    const handleDelete = (id) => {
        Alert.alert(
            'Confirmação',
            'Tem certeza de que deseja deletar este item?',
            [
                { text: 'Cancelar', style: 'cancel' },
                {
                    text: 'Deletar',
                    onPress: () => deleteEstoque(id, setRegistros),
                },
            ]
        );
    };
    return (
        <View style={StyleSheet.container}>
            <FlatList
                data={registro}
                keyExtractor={(item) => item.id.toString()}
                renderItem={({ item }) => (
                    <Card style={StyleSheet.card}>
                        <View style={styles.cardContent}>
                            {/*Coluna da esquerda: Texto*/}
                            <View style={styles.infoColumn}>
                                <text style={styles.title}>Código:{item.id}</text>
                                <Text>Produto:{item.produto}</Text>
                                <Text>Marca:{item.marca}</Text>
                                <Text>Valor:{item.valor}</Text>
                            </View>

                            {/* Coluna da direita: botões */}
                            <View style={styles.actionsColumn}>
                                <IconButton
                                    icon="pencil"
                                    size={24}
                                    iconColor="#3498db"
                                    onPress={() => navigation.navigate('Alterar', { Estoque: item })}
                                />
                                <IconButton
                                    icon="delete"
                                    size={24}
                                    iconCOlor="#e74c3c"
                                    onPress={() => handleDelete(item.id)}
                                />
                            </View>
                        </View>
                    </Card>
                )}
            />

            <TouchableOpacity
                style={styles.floatingButton}
                onPress={() => navigation.navigate('Cadastro')}
            >
                <Text style={styles.plusIcon}>+</Text>
            </TouchableOpacity>
        </View>
    );
}

const styles = StyleSheet.create({
    container: {
        flex:1,
        padding:10,
    },
    card: {
        marginBotton: 5,
        elevation: 3,
        borderRadius: 8,
        backgroundColor:'#fff',
    },
    cardContent: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        padding: 5,
    },
    infoColumn: {
        flex:1,
        justifyContent:'center',
    },
    actionsColumn: {
        justifyContent:'space-around',
        alignItems:'center',
    },
    title: {
        fontWeight:'bold',
        marginBottom:4,
    },
    floatingButton: {
        position:'absolute',
        bottom:20,
        alignSelf:'center',
        backgroundColor:'#27ae60',
        width:60,
        height:60,
        borderRadius:30,
        justifyContent:'center',
        alignItems:'center',
        elevation:5,
    },
    plusIcon:{
        color:'#fff',
        fontSize: 32,
        lineHeight: 36,
        marginBottom: 2,
    },
});