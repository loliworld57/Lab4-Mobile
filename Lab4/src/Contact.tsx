import React, { useEffect } from 'react';
import { View, Text, FlatList, Image, TouchableOpacity, ActivityIndicator } from 'react-native';
import { useSelector, useDispatch } from 'react-redux';
import { fetchContactsSuccess, mapContacts, MappedContact } from "./Store";
import type { RootState, AppDispatch } from "./Store";


const keyExtractor = (item: MappedContact) => item.id;

const fetchContacts = async () => {
    const response = await fetch('https://randomuser.me/api/?results=50');
    const data = await response.json();
    return data.results;
};
 const Contacts = ({ navigation }: { navigation: any }) => {
    const { contacts } = useSelector((state: RootState) => {
        console.log('Current state:', state);
        return state.contacts;
    });
    const dispatch = useDispatch();

    useEffect(() => {
        const loadContacts = async () => {
            try {
                console.log('Fetching contacts...');
                const data = await fetchContacts();
                console.log('Contacts received:', data.length);
                const mapped = data.map(mapContacts);
                console.log('Contacts mapped:', mapped.length);
                dispatch(fetchContactsSuccess(mapped));
            } catch (error) {
                console.error('Failed to fetch contacts:', error);
            }
        };

        loadContacts();
    }, [dispatch]);

    if (!contacts || !contacts.length) {
        console.log('No contacts available yet');
        return (
            <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center' }}>
                <ActivityIndicator size="large" color="#000" />
                <Text>Loading contacts...</Text>
                <TouchableOpacity 
                    onPress={() => {
                        console.log('Retry fetching...');
                        fetchContacts().then(data => {
                            const mapped = data.map(mapContacts);
                            dispatch(fetchContactsSuccess(mapped));
                        });
                    }}
                    style={{ marginTop: 20, padding: 10 }}
                >
                    <Text style={{ color: 'blue' }}>Retry Loading</Text>
                </TouchableOpacity>
            </View>
        );
    }

    return (
        <FlatList
            data={contacts}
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
                    </View>
                </TouchableOpacity>
            )}
        />
    );
};
export default Contacts;

