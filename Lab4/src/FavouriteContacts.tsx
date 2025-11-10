import React from 'react';
import { View, Text, FlatList, Image, TouchableOpacity } from 'react-native';
import { useSelector } from 'react-redux';
import type { RootState } from "./Store";
import { MappedContact } from "./Store";

const keyExtractor = (item: MappedContact) => item.id;

const FavoriteContacts = ({ navigation }: { navigation: any }) => {
    const { contacts } = useSelector((state: RootState) => state.contacts);
    const favoriteContacts = contacts.filter(contact => contact.favorite);

    if (!favoriteContacts.length) {
        return (
            <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center' }}>
                <Text>No favorite contacts yet</Text>
            </View>
        );
    }

    return (
        <FlatList
            data={favoriteContacts}
            keyExtractor={keyExtractor}
            renderItem={({ item }) => (
                <TouchableOpacity
                    style={{
                        flexDirection: 'row',
                        alignItems: 'center',
                        padding: 10,
                        borderBottomWidth: 1,
                        borderColor: '#ccc',
                    }}
                    onPress={() => navigation.navigate('ContactDetail', { contact: item })}
                >
                    <Image
                        source={{ uri: item.picture }}
                        style={{ width: 60, height: 60, borderRadius: 30, marginRight: 15 }}
                    />
                    <View>
                        <Text style={{ fontWeight: 'bold', fontSize: 16 }}>{item.name}</Text>
                        <Text>{item.phone}</Text>
                        <Text>{item.email}</Text>
                    </View>
                </TouchableOpacity>
            )}
        />
    );
};

export default FavoriteContacts;
