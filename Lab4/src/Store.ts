import 'react-native-get-random-values'
import { v4 as uuid } from 'uuid'
import { createSlice, configureStore, PayloadAction } from "@reduxjs/toolkit";

interface Contact {
    name: { first: string; last: string };
    picture: { large: string };
    phone: string;
    cell: string;
    email: string;
}
export interface MappedContact {
    id: string;
    name: string;
    picture: string;
    phone: string;
    cell: string;
    email: string;
    favorite: boolean;
}

export const mapContacts = (contact: Contact): MappedContact => {
    const { name, picture, phone, cell, email } = contact;
    return {
        id: uuid(),
        name: `${name.first} ${name.last}`,
        picture: picture.large,
        phone,
        cell,
        email,
        favorite: Math.random() < 0.1 ? true : false,
    };
}
interface ContactsState {
    contacts: MappedContact[];
}

const initialState: ContactsState = {
    contacts: [],
};
const contactSlices = createSlice({
    name: "contacts",
    initialState,
    reducers: {
        fetchContactsSuccess: (state, action: PayloadAction<MappedContact[]>) => {
            console.log('Updating state with contacts:', action.payload.length);
            state.contacts = action.payload;
        },
        toggleFavorite: (state, action: PayloadAction<string>) => {
            const contact = state.contacts.find(c => c.id === action.payload);
            if (contact) {
                contact.favorite = !contact.favorite;
            }
        },
    }
});

export const { fetchContactsSuccess,toggleFavorite } = contactSlices.actions;
const store = configureStore({
    reducer: {
        contacts: contactSlices.reducer,
    },
});

export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;
export default store;