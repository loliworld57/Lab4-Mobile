import React from 'react';
import { View, Text, Image, StyleSheet, ScrollView, TouchableOpacity } from 'react-native';
import { useDispatch, useSelector } from 'react-redux';
import { RootState, toggleFavorite } from './Store';

const ContactDetail = ({ route }: { route: any }) => {
  const { contact } = route.params || {};
  const dispatch = useDispatch();

  // Select the latest contact from Redux
  const updatedContact = useSelector((state: RootState) =>
    state.contacts.contacts.find(c => c.id === contact.id)
  );

  if (!updatedContact) {
    return (
      <View style={styles.container}>
        <Text>No contact data found.</Text>
      </View>
    );
  }

  const handleToggleFavorite = () => {
    dispatch(toggleFavorite(updatedContact.id));
  };

  return (
    <ScrollView contentContainerStyle={styles.container}>
      <Image source={{ uri: updatedContact.picture }} style={styles.avatar} />
      <Text style={styles.name}>{updatedContact.name}</Text>

      <TouchableOpacity
        style={[styles.favoriteButton, updatedContact.favorite && styles.favoriteActive]}
        onPress={handleToggleFavorite}
      >
        <Text style={styles.favoriteText}>
          {updatedContact.favorite ? '★ Favorited' : '☆ Add to Favorite'}
        </Text>
      </TouchableOpacity>

      <View style={styles.row}>
        <Text style={styles.label}>Phone: </Text>
        <Text>{updatedContact.phone}</Text>
      </View>
      <View style={styles.row}>
        <Text style={styles.label}>Cell: </Text>
        <Text>{updatedContact.cell}</Text>
      </View>
      <View style={styles.row}>
        <Text style={styles.label}>Email: </Text>
        <Text>{updatedContact.email}</Text>
      </View>
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  container: {
    padding: 20,
    alignItems: 'center',
    backgroundColor: '#84a5ecff',
  },
  avatar: {
    width: 140,
    height: 140,
    borderRadius: 70,
    marginBottom: 16,
  },
  name: {
    fontSize: 20,
    fontWeight: '600',
    marginBottom: 12,
  },
  favoriteButton: {
    backgroundColor: '#e0e0e0',
    paddingVertical: 8,
    paddingHorizontal: 16,
    borderRadius: 20,
    marginBottom: 16,
  },
  favoriteActive: {
    backgroundColor: '#FFD700',
  },
  favoriteText: {
    fontSize: 16,
    fontWeight: '600',
  },
  row: {
    flexDirection: 'row',
    marginBottom: 8,
    alignSelf: 'flex-start',
  },
  label: {
    fontWeight: '600',
  },
});

export default ContactDetail;
