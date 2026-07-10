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

import { router } from "expo-router";

import { initDatabase, insertDiary } from "./database/database";

export default function TambahMomen() {
  const [title, setTitle] = useState("");
  const [content, setContent] = useState("");

  const [image, setImage] = useState("");

  const [locationName, setLocationName] = useState("");

  const [latitude, setLatitude] = useState("");

  const [longitude, setLongitude] = useState("");

  useEffect(() => {
    initDatabase();
    getLocation();
  }, []);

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

  const saveDiary = () => {
    if (title.trim() === "") {
      Alert.alert("Peringatan", "Judul momen wajib diisi");
      return;
    }

    if (content.trim() === "") {
      Alert.alert("Peringatan", "Isi momen wajib diisi");
      return;
    }

    const now = new Date();

    insertDiary(
      title,
      content,
      image,
      locationName,
      latitude,
      longitude,
      now.toLocaleDateString("id-ID"),
      now.toLocaleTimeString("id-ID"),
    );

    Alert.alert("Berhasil", "Momen berhasil disimpan", [
      {
        text: "OK",
        onPress: () => router.replace("/riwayat"),
      },
    ]);

    setTitle("");
    setContent("");
    setImage("");
    setLocationName("");
    setLatitude("");
    setLongitude("");
  };

  return (
    <ScrollView style={styles.container} showsVerticalScrollIndicator={false}>
      <Text style={styles.title}>Tambah Momen Baru</Text>

      <TextInput
        placeholder="Judul Momen"
        value={title}
        onChangeText={setTitle}
        style={styles.input}
      />

      <TextInput
        placeholder="Ceritakan momenmu..."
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

      <Button title="📷 Ambil Foto dari Kamera" onPress={takePhoto} />

      <View style={{ height: 10 }} />

      <Button title="🖼 Pilih Foto dari Galeri" onPress={pickImage} />

      {image !== "" && <Image source={{ uri: image }} style={styles.image} />}

      <Text style={styles.location}>📍 Lokasi :</Text>

      <Text style={styles.locationName}>{locationName}</Text>

      <Text style={styles.location}>Latitude : {latitude}</Text>

      <Text style={styles.location}>Longitude : {longitude}</Text>

      <View style={{ height: 20 }} />

      <Button title="💾 Simpan Momen" onPress={saveDiary} />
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
    marginBottom: 25,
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

  location: {
    marginTop: 8,
    fontSize: 14,
    color: "#444",
  },

  locationName: {
    marginTop: 5,
    marginBottom: 10,
    fontSize: 15,
    fontWeight: "600",
    color: "#2E7D32",
  },
});
