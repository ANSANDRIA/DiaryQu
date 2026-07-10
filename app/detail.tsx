import React, { useEffect, useState } from "react";
import {
    Alert,
    Image,
    Linking,
    ScrollView,
    StyleSheet,
    Text,
    TouchableOpacity,
    View,
} from "react-native";

import { router, useLocalSearchParams } from "expo-router";

import { deleteDiary, getDiaryById } from "./database/database";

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

export default function Detail() {
  const { id } = useLocalSearchParams();

  const [diary, setDiary] = useState<Diary | null>(null);

  useEffect(() => {
    loadDiary();
  }, []);

  const loadDiary = () => {
    const data = getDiaryById(Number(id)) as Diary;
    setDiary(data);
  };

  const openMaps = () => {
    if (!diary) return;

    Linking.openURL(
      `https://www.google.com/maps?q=${diary.latitude},${diary.longitude}`,
    );
  };

  const hapusDiary = () => {
    Alert.alert("Hapus Momen", "Yakin ingin menghapus momen ini?", [
      {
        text: "Batal",
        style: "cancel",
      },
      {
        text: "Hapus",
        style: "destructive",
        onPress: () => {
          deleteDiary(Number(id));
          router.replace("/riwayat");
        },
      },
    ]);
  };

  if (!diary) {
    return (
      <View style={styles.loading}>
        <Text>Memuat data...</Text>
      </View>
    );
  }

  return (
    <ScrollView style={styles.container}>
      {diary.image !== "" && (
        <Image source={{ uri: diary.image }} style={styles.image} />
      )}

      <Text style={styles.title}>{diary.title}</Text>

      <Text style={styles.content}>{diary.content}</Text>

      <Text style={styles.info}>📅 {diary.date}</Text>

      <Text style={styles.info}>🕒 {diary.time}</Text>

      <Text style={styles.info}>📍 {diary.locationName}</Text>

      <Text style={styles.info}>Latitude : {diary.latitude}</Text>

      <Text style={styles.info}>Longitude : {diary.longitude}</Text>

      <View style={{ height: 20 }} />

      <TouchableOpacity style={styles.mapButton} onPress={openMaps}>
        <Text style={styles.buttonText}>📍 Buka di Google Maps</Text>
      </TouchableOpacity>

      <View style={{ height: 10 }} />

      <TouchableOpacity
        style={styles.editButton}
        onPress={() =>
          router.push({
            pathname: "/edit",
            params: {
              id: diary.id.toString(),
            },
          })
        }
      >
        <Text style={styles.buttonText}>✏️ Edit Momen</Text>
      </TouchableOpacity>

      <View style={{ height: 10 }} />

      <TouchableOpacity style={styles.deleteButton} onPress={hapusDiary}>
        <Text style={styles.buttonText}>🗑 Hapus Momen</Text>
      </TouchableOpacity>

      <View style={{ height: 30 }} />
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#F5F5F5",
    padding: 20,
  },

  loading: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
  },

  image: {
    width: "100%",
    height: 250,
    borderRadius: 12,
    marginBottom: 20,
    resizeMode: "cover",
  },

  title: {
    fontSize: 24,
    fontWeight: "bold",
    marginBottom: 15,
  },

  content: {
    fontSize: 16,
    lineHeight: 24,
    color: "#444",
    marginBottom: 20,
  },

  info: {
    fontSize: 15,
    color: "#555",
    marginBottom: 8,
  },

  mapButton: {
    backgroundColor: "#1976D2",
    padding: 14,
    borderRadius: 10,
    alignItems: "center",
  },

  editButton: {
    backgroundColor: "#F9A825",
    padding: 14,
    borderRadius: 10,
    alignItems: "center",
  },

  deleteButton: {
    backgroundColor: "#D32F2F",
    padding: 14,
    borderRadius: 10,
    alignItems: "center",
  },

  buttonText: {
    color: "#FFFFFF",
    fontWeight: "bold",
    fontSize: 16,
  },
});
