import { addDoc, collection, deleteDoc, doc, getDoc, getDocs, orderBy, query, updateDoc, where } from "firebase/firestore";
import { createContext, useState } from "react";
import { db } from "../firebaseConfig";

export const quotesContext = createContext();

export default function QuotesProvider({ children }) {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [user, setUser] = useState(null);

  // --- User functions ---
  async function createUser(userData) {
    try {
      await addDoc(collection(db, "Users"), userData);
      console.log("User created:", userData);
    } catch (err) {
      console.error("Error creating user:", err);
    }
  }

  async function signIn(emailInput, passwordInput) {
    try {
      const q = query(
        collection(db, "Users"),
        where("email", "==", emailInput),
        where("password", "==", passwordInput)
      );
      const querySnapshot = await getDocs(q);
      if (!querySnapshot.empty) {
        const loggedUser = querySnapshot.docs[0].data();
        setUser(loggedUser);
        setName(loggedUser.name);
        setEmail(loggedUser.email);
        setPassword(loggedUser.password);
        return { success: true, user: loggedUser };
      } else {
        return { success: false, error: "Invalid email or password" };
      }
    } catch (err) {
      console.error("SignIn error:", err);
      return { success: false, error: "Something went wrong" };
    }
  }

  function signOut() {
    setUser(null);
    setName("");
    setEmail("");
    setPassword("");
  }

  // --- Quote functions ---
  async function createQuote(quoteText) {
    if (!quoteText || quoteText.trim() === "") {
      throw new Error("Quote cannot be empty");
    }
    try {
      await addDoc(collection(db, "Quotes"), {
        text: quoteText,
        createdBy: user ? user.email : "Anonymous",
        createdAt: new Date(),
      });
      return { success: true };
    } catch (err) {
      console.error("Error creating quote:", err);
      return { success: false, error: err.message };
    }
  }

  async function getQuotes() {
    try {
      const q = query(collection(db, "Quotes"), orderBy("createdAt", "desc"));
      const querySnapshot = await getDocs(q);
      const quotesList = querySnapshot.docs.map(doc => ({ id: doc.id, ...doc.data() }));
      return { success: true, quotes: quotesList };
    } catch (err) {
      console.error("Error fetching quotes:", err);
      return { success: false, quotes: [], error: err.message };
    }
  }

  async function deleteQuote(quoteId) {
    try {
      await deleteDoc(doc(db, "Quotes", quoteId));
      return { success: true };
    } catch (err) {
      console.error("Error deleting quote:", err);
      return { success: false, error: err.message };
    }
  }

  async function editQuote(quoteId, newText) {
    if (!newText || newText.trim() === "") {
      return { success: false, error: "Quote cannot be empty" };
    }
    try {
      await updateDoc(doc(db, "Quotes", quoteId), { text: newText });
      return { success: true };
    } catch (err) {
      console.error("Error updating quote:", err);
      return { success: false, error: err.message };
    }
  }

  // --- Favorites functions ---
  async function getFavorites(userEmail) {
    try {
      const favSnapshot = await getDocs(
        query(collection(db, "Favorites"), where("userEmail", "==", userEmail))
      );
      const favList = favSnapshot.docs.map(doc => doc.data());

      const quotesPromises = favList.map(async (fav) => {
        const quoteDoc = await getDoc(doc(db, "Quotes", fav.quoteId));
        return quoteDoc.exists() ? { id: quoteDoc.id, ...quoteDoc.data() } : null;
      });

      const quotes = await Promise.all(quotesPromises);
      const filteredQuotes = quotes.filter(Boolean);
      return { success: true, favorites: filteredQuotes };
    } catch (err) {
      console.error("Error fetching favorites:", err);
      return { success: false, favorites: [], error: err.message };
    }
  }

  async function addFavorite(quoteId) {
    if (!user) return { success: false, error: "Not logged in" };
    try {
      await addDoc(collection(db, "Favorites"), {
        quoteId,
        userEmail: user.email,
        createdAt: new Date(),
      });
      return { success: true };
    } catch (err) {
      console.error("Error adding favorite:", err);
      return { success: false, error: err.message };
    }
  }

  // --- NEW: Remove quote from favorites ---
  async function removeFavorite(userEmail, quoteId) {
    try {
      const favQuery = query(
        collection(db, "Favorites"),
        where("userEmail", "==", userEmail),
        where("quoteId", "==", quoteId)
      );
      const favSnapshot = await getDocs(favQuery);
      if (!favSnapshot.empty) {
        const docId = favSnapshot.docs[0].id;
        await deleteDoc(doc(db, "Favorites", docId));
        return { success: true };
      } else {
        return { success: false, error: "Favorite not found" };
      }
    } catch (err) {
      console.error("Error removing favorite:", err);
      return { success: false, error: err.message };
    }
  }

  return (
    <quotesContext.Provider
      value={{
        name,
        email,
        password,
        user,
        createUser,
        signIn,
        signOut,
        createQuote,
        getQuotes,
        deleteQuote,
        editQuote,
        getFavorites,
        addFavorite,
        removeFavorite, // <-- added here
      }}
    >
      {children}
    </quotesContext.Provider>
  );
}
