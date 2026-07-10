import React, { useEffect, useState } from "react";
import {
    Alert,
    Button,
    Image,
    ScrollView,
    StyleSheet,
    Text,
    TextInput,
    View,
} from "react-native";

import * as ImagePicker from "expo-image-picker";
import * as Location from "expo-location";

import { router, useLocalSearchParams } from "expo-router";

import { getDiaryById, updateDiary } from "./database/database";

type Diary = {
  id: number;
  title: string;
  content: string;
  image: string;
  locationName: string;
  latitude: string;
  longitude: string;
  date: string;
  time: string;
};

export default function EditMomen() {
  const { id } = useLocalSearchParams();

  const [title, setTitle] = useState("");
  const [content, setContent] = useState("");

  const [image, setImage] = useState("");

  const [locationName, setLocationName] = useState("");

  const [latitude, setLatitude] = useState("");

  const [longitude, setLongitude] = useState("");

  useEffect(() => {
    loadDiary();
  }, []);

  const loadDiary = () => {
    const data = getDiaryById(Number(id)) as Diary;

    if (!data) return;

    setTitle(data.title);
    setContent(data.content);
    setImage(data.image);
    setLocationName(data.locationName);
    setLatitude(data.latitude);
    setLongitude(data.longitude);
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

  const takePhoto = async () => {
    const permission = await ImagePicker.requestCameraPermissionsAsync();

    if (!permission.granted) {
      Alert.alert("Izin kamera ditolak");
      return;
    }

    const result = await ImagePicker.launchCameraAsync({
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

    const lat = location.coords.latitude.toString();
    const lng = location.coords.longitude.toString();

    setLatitude(lat);
    setLongitude(lng);

    const address = await Location.reverseGeocodeAsync({
      latitude: location.coords.latitude,
      longitude: location.coords.longitude,
    });

    if (address.length > 0) {
      const a = address[0];

      const lokasi = `${a.subregion ?? ""}, ${a.city ?? ""}`;

      setLocationName(lokasi);
    }
  };

  const saveUpdate = () => {
    if (title.trim() === "") {
      Alert.alert("Judul wajib diisi");
      return;
    }

    if (content.trim() === "") {
      Alert.alert("Isi momen wajib diisi");
      return;
    }

    const now = new Date();

    updateDiary(
      Number(id),
      title,
      content,
      image,
      locationName,
      latitude,
      longitude,
      now.toLocaleDateString("id-ID"),
      now.toLocaleTimeString("id-ID"),
    );

    Alert.alert("Berhasil", "Momen berhasil diperbarui", [
      {
        text: "OK",
        onPress: () => router.replace("/riwayat"),
      },
    ]);
  };

  return (
    <ScrollView style={styles.container}>
      <Text style={styles.title}>Edit Momen</Text>

      <TextInput
        placeholder="Judul Momen"
        value={title}
        onChangeText={setTitle}
        style={styles.input}
      />

      <TextInput
        placeholder="Isi Momen"
        value={content}
        onChangeText={setContent}
        multiline
        numberOfLines={5}
        style={[
          styles.input,
          {
            height: 120,
          },
        ]}
      />

      <Button title="📷 Ambil Foto Kamera" onPress={takePhoto} />

      <View style={{ height: 10 }} />

      <Button title="🖼 Pilih dari Galeri" onPress={pickImage} />

      {image !== "" && <Image source={{ uri: image }} style={styles.image} />}

      <View style={{ height: 15 }} />

      <Button title="📍 Perbarui Lokasi" onPress={getLocation} />

      <Text style={styles.locationName}>{locationName}</Text>

      <Text style={styles.location}>Latitude : {latitude}</Text>

      <Text style={styles.location}>Longitude : {longitude}</Text>

      <View style={{ height: 20 }} />

      <Button title="💾 Update Momen" onPress={saveUpdate} />
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#F5F5F5",
    padding: 20,
  },

  title: {
    fontSize: 28,
    fontWeight: "bold",
    textAlign: "center",
    marginTop: 20,
    marginBottom: 20,
  },

  input: {
    backgroundColor: "#FFFFFF",
    borderWidth: 1,
    borderColor: "#DDDDDD",
    borderRadius: 10,
    padding: 12,
    marginBottom: 15,
    fontSize: 16,
  },

  image: {
    width: "100%",
    height: 220,
    borderRadius: 10,
    marginTop: 15,
    marginBottom: 15,
    resizeMode: "cover",
  },

  locationName: {
    marginTop: 10,
    marginBottom: 10,
    fontSize: 15,
    fontWeight: "bold",
    color: "#2E7D32",
  },

  location: {
    fontSize: 14,
    color: "#555",
    marginBottom: 5,
  },
});
