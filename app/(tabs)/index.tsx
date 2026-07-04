import React, { useEffect, useState } from "react";

import {
  Alert,
  Button,
  FlatList,
  Image,
  Linking,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  View,
} from "react-native";

import AsyncStorage from "@react-native-async-storage/async-storage";
import * as ImagePicker from "expo-image-picker";
import * as Location from "expo-location";

type Diary = {
  id: string;
  title: string;
  content: string;
  image: string;
  latitude: string;
  longitude: string;
  date: string;
  time: string;
};

export default function HomeScreen() {
  const [title, setTitle] = useState("");
  const [content, setContent] = useState("");
  const [image, setImage] = useState("");
  const [latitude, setLatitude] = useState("");
  const [longitude, setLongitude] = useState("");
  const [diaries, setDiaries] = useState<Diary[]>([]);

  useEffect(() => {
    loadDiary();
  }, []);

  const loadDiary = async () => {
    try {
      const data = await AsyncStorage.getItem("diary");

      if (data) {
        setDiaries(JSON.parse(data));
      }
    } catch (error) {
      console.log(error);
    }
  };

  const pickImage = async () => {
    const permission = await ImagePicker.requestMediaLibraryPermissionsAsync();

    if (!permission.granted) {
      Alert.alert("Izin galeri ditolak");
      return;
    }

    const result = await ImagePicker.launchImageLibraryAsync({
      mediaTypes: ImagePicker.MediaTypeOptions.Images,
      allowsEditing: true,
      quality: 1,
    });

    if (!result.canceled) {
      setImage(result.assets[0].uri);
    }
  };

  const getLocation = async () => {
    const { status } = await Location.requestForegroundPermissionsAsync();

    if (status !== "granted") {
      Alert.alert("Izin lokasi ditolak");
      return;
    }

    const location = await Location.getCurrentPositionAsync({});

    setLatitude(location.coords.latitude.toString());

    setLongitude(location.coords.longitude.toString());
  };

  const saveDiary = async () => {
    if (title === "" || content === "") {
      Alert.alert("Judul dan isi diary wajib diisi");

      return;
    }

    const now = new Date();

    const newDiary: Diary = {
      id: Date.now().toString(),
      title,
      content,
      image,
      latitude,
      longitude,
      date: now.toLocaleDateString("id-ID"),
      time: now.toLocaleTimeString("id-ID"),
    };

    const newData = [newDiary, ...diaries];

    await AsyncStorage.setItem("diary", JSON.stringify(newData));

    setDiaries(newData);

    setTitle("");
    setContent("");
    setImage("");
    setLatitude("");
    setLongitude("");

    Alert.alert("Diary berhasil disimpan");
  };

  const deleteDiary = async (id: string) => {
    const newData = diaries.filter((item) => item.id !== id);

    setDiaries(newData);

    await AsyncStorage.setItem("diary", JSON.stringify(newData));
  };
  const openMaps = (lat: string, lng: string) => {
    const url = `https://www.google.com/maps?q=${lat},${lng}`;
    Linking.openURL(url);
  };

  return (
    <ScrollView style={styles.container}>
      <Text style={styles.title}>📖 DiaryQu</Text>

      <TextInput
        placeholder="Judul Diary"
        value={title}
        onChangeText={setTitle}
        style={styles.input}
      />

      <TextInput
        placeholder="Isi Diary"
        value={content}
        onChangeText={setContent}
        multiline
        numberOfLines={4}
        style={[
          styles.input,
          {
            height: 120,
          },
        ]}
      />

      <Button title="Pilih Foto" onPress={pickImage} />

      {image !== "" && <Image source={{ uri: image }} style={styles.image} />}

      <View style={{ height: 10 }} />

      <Button title="Ambil Lokasi" onPress={getLocation} />

      <Text style={styles.location}>Latitude : {latitude}</Text>

      <Text style={styles.location}>Longitude : {longitude}</Text>

      <View style={{ height: 10 }} />

      <Button title="Simpan Diary" onPress={saveDiary} />

      <Text style={styles.subtitle}>Daftar Diary</Text>

      <FlatList
        data={diaries}
        scrollEnabled={false}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => (
          <View style={styles.card}>
            <Text style={styles.cardTitle}>{item.title}</Text>

            <Text style={styles.cardContent}>{item.content}</Text>

            {item.image !== "" && (
              <Image source={{ uri: item.image }} style={styles.cardImage} />
            )}

            <Text style={styles.cardLocation}>Latitude : {item.latitude}</Text>

            <Text style={styles.cardLocation}>
              Longitude : {item.longitude}
            </Text>

            <Text style={styles.cardLocation}>Tanggal : {item.date}</Text>

            <Text style={styles.cardLocation}>Jam : {item.time}</Text>

            <View style={{ marginTop: 10, marginBottom: 10 }}>
              <Button
                title="Buka di Google Maps"
                onPress={() =>
                  Linking.openURL(
                    `https://www.google.com/maps?q=${item.latitude},${item.longitude}`,
                  )
                }
              />
            </View>

            <View style={{ marginTop: 10 }}>
              <Button
                title="Hapus"
                color="red"
                onPress={() => deleteDiary(item.id)}
              />
            </View>
            <View
              style={{
                height: 1,
                backgroundColor: "#ddd",
                marginTop: 15,
              }}
            />
          </View>
        )}
      />
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 20,
    backgroundColor: "#ffffff",
  },

  title: {
    fontSize: 28,
    fontWeight: "bold",
    textAlign: "center",
    marginTop: 20,
    marginBottom: 20,
  },

  subtitle: {
    fontSize: 22,
    fontWeight: "bold",
    marginTop: 30,
    marginBottom: 15,
  },

  input: {
    borderWidth: 1,
    borderColor: "#cccccc",
    borderRadius: 8,
    padding: 12,
    marginBottom: 15,
  },

  image: {
    width: "100%",
    height: 220,
    marginTop: 15,
    borderRadius: 10,
  },

  location: {
    marginTop: 10,
    fontSize: 14,
  },

  card: {
    backgroundColor: "#fff",
    padding: 15,
    borderRadius: 12,
    marginBottom: 15,
    elevation: 3,
  },

  cardTitle: {
    fontSize: 18,
    fontWeight: "bold",
    marginBottom: 8,
  },

  cardContent: {
    fontSize: 15,
    marginBottom: 10,
  },

  cardImage: {
    width: "100%",
    height: 200,
    borderRadius: 10,
    marginTop: 10,
    marginBottom: 10,
  },

  cardLocation: {
    fontSize: 13,
    color: "#555",
    marginTop: 3,
  },
});
